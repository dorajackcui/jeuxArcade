/*! Three.js
The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
(()=>{var Tu=0,Hc=1,Au=2;var ws=1,Eu=2,cr=3,Di=0,vn=1,Wn=2,xi=0,Ss=1,Wc=2,Xc=3,Qc=4,wu=5;var Ki=100,Cu=101,Ru=102,Iu=103,Pu=104,Lu=200,Du=201,Nu=202,Uu=203,Xa=204,Qa=205,Fu=206,Ou=207,Bu=208,ku=209,zu=210,Vu=211,Gu=212,Hu=213,Wu=214,qa=0,Za=1,Ya=2,bs=3,Ja=4,$a=5,Ka=6,ja=7,qc=0,Xu=1,Qu=2,ei=0,Zc=1,Yc=2,Jc=3,$c=4,Kc=5,jc=6,eh=7;var th=300,ss=301,Cs=302,Do=303,No=304,Kr=306,eo=1e3,ui=1001,to=1002,rn=1003,qu=1004;var jr=1005;var Kt=1006,Uo=1007;var rs=1008;var Cn=1009,nh=1010,ih=1011,hr=1012,Fo=1013,ti=1014,ni=1015,_i=1016,Oo=1017,Bo=1018,ur=1020,sh=35902,rh=35899,ah=1021,oh=1022,Xn=1023,fi=1026,as=1027,lh=1028,ko=1029,os=1030,zo=1031;var Vo=1033,ea=33776,ta=33777,na=33778,ia=33779,Go=35840,Ho=35841,Wo=35842,Xo=35843,Qo=36196,qo=37492,Zo=37496,Yo=37488,Jo=37489,sa=37490,$o=37491,Ko=37808,jo=37809,el=37810,tl=37811,nl=37812,il=37813,sl=37814,rl=37815,al=37816,ol=37817,ll=37818,cl=37819,hl=37820,ul=37821,fl=36492,dl=36494,pl=36495,ml=36283,gl=36284,ra=36285,xl=36286;var Rr=2300,no=2301,Wa=2302,Rc=2303,Ic=2400,Pc=2401,Lc=2402;var Zu=3200;var _l=0,Yu=1,Oi="",qt="srgb",Ir="srgb-linear",Pr="linear",wt="srgb";var ys=7680;var Dc=519,Ju=512,$u=513,Ku=514,vl=515,ju=516,ef=517,yl=518,tf=519,Nc=35044;var ch="300 es",$n=2e3,Ks=2001;function Fd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Od(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nf(){let i=Lr("canvas");return i.style.display="block",i}var Kh={},js=null;function hh(...i){let e="THREE."+i.shift();js?js("log",e,...i):console.log(e,...i)}function sf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function nt(...i){i=sf(i);let e="THREE."+i.shift();if(js)js("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function st(...i){i=sf(i);let e="THREE."+i.shift();if(js)js("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function io(...i){let e=i.join(" ");e in Kh||(Kh[e]=!0,nt(...i))}function rf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var af={[qa]:Za,[Ya]:Ka,[Ja]:ja,[bs]:$a,[Za]:qa,[Ka]:Ya,[ja]:Ja,[$a]:bs},di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nc=Math.PI/180,so=180/Math.PI;function fr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function mt(i,e,t){return Math.max(e,Math.min(t,i))}function Bd(i,e){return(i%e+e)%e}function ic(i,e,t){return(1-t)*i+t*e}function Mr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function En(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ee=class i{static{i.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],m=r[a+2],v=r[a+3];if(u!==v||l!==f||c!==d||h!==m){let p=l*f+c*d+h*m+u*v;p<0&&(f=-f,d=-d,m=-m,v=-v,p=-p);let g=1-o;if(p<.9995){let S=Math.acos(p),T=Math.sin(S);g=Math.sin(g*S)/T,o=Math.sin(o*S)/T,l=l*g+f*o,c=c*g+d*o,h=h*g+m*o,u=u*g+v*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+m*o,u=u*g+v*o;let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+h*u+l*d-c*f,e[t+1]=l*m+h*f+c*u-o*d,e[t+2]=c*m+h*d+o*f-l*u,e[t+3]=h*m-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{static{i.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sc.copy(this).projectOnVector(e),this.sub(sc)}reflect(e){return this.sub(sc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sc=new H,jh=new pi,lt=class i{static{i.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],v=s[0],p=s[3],g=s[6],S=s[1],T=s[4],A=s[7],P=s[2],E=s[5],F=s[8];return r[0]=a*v+o*S+l*P,r[3]=a*p+o*T+l*E,r[6]=a*g+o*A+l*F,r[1]=c*v+h*S+u*P,r[4]=c*p+h*T+u*E,r[7]=c*g+h*A+u*F,r[2]=f*v+d*S+m*P,r[5]=f*p+d*T+m*E,r[8]=f*g+d*A+m*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,m=t*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(rc.makeScale(e,t)),this}rotate(e){return this.premultiply(rc.makeRotation(-e)),this}translate(e,t){return this.premultiply(rc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},rc=new lt,eu=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tu=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kd(){let i={enabled:!0,workingColorSpace:Ir,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===wt&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(s.r=$s(s.r),s.g=$s(s.g),s.b=$s(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Oi?Pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return io("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return io("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ir]:{primaries:e,whitePoint:n,transfer:Pr,toXYZ:eu,fromXYZ:tu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:eu,fromXYZ:tu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}}),i}var xt=kd();function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ks,ro=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ks===void 0&&(ks=Lr("canvas")),ks.width=e.width,ks.height=e.height;let s=ks.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ks}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Lr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Li(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Li(t[n]/255)*255):t[n]=Li(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},zd=0,er=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=fr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ac(s[a].image)):r.push(ac(s[a]))}else r=ac(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ac(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ro.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var Vd=0,oc=new H,xn=class i extends di{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ui,s=ui,r=Kt,a=rs,o=Xn,l=Cn,c=i.DEFAULT_ANISOTROPY,h=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=fr(),this.name="",this.source=new er(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(oc).x}get height(){return this.source.getSize(oc).y}get depth(){return this.source.getSize(oc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==th)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case eo:e.x=e.x-Math.floor(e.x);break;case ui:e.x=e.x<0?0:1;break;case to:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case eo:e.y=e.y-Math.floor(e.y);break;case ui:e.y=e.y<0?0:1;break;case to:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=th;xn.DEFAULT_ANISOTROPY=1;var kt=class i{static{i.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],v=l[2],p=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,A=(d+1)/2,P=(g+1)/2,E=(h+f)/4,F=(u+v)/4,y=(m+p)/4;return T>A&&T>P?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=E/n,r=F/n):A>P?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=E/s,r=y/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=F/r,s=y/r),this.set(n,s,r,t),this}let S=Math.sqrt((p-m)*(p-m)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(p-m)/S,this.y=(u-v)/S,this.z=(f-h)/S,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ao=class extends di{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new xn(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new er(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends ao{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Dr=class extends xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var oo=class extends xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bt=class i{static{i.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,u,f,d,m,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,d,m,v,p)}set(e,t,n,s,r,a,o,l,c,h,u,f,d,m,v,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,s=1/zs.setFromMatrixColumn(e,0).length(),r=1/zs.setFromMatrixColumn(e,1).length(),a=1/zs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,m=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+m*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=m+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,m=c*h,v=c*u;t[0]=f+v*o,t[4]=m*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-m,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,m=c*h,v=c*u;t[0]=f-v*o,t[4]=-a*u,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,m=o*h,v=o*u;t[0]=l*h,t[4]=m*c-d,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=d*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,m=o*l,v=o*c;t[0]=l*h,t[4]=v-f*u,t[8]=m*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+m,t[10]=f-v*u}else if(e.order==="XZY"){let f=a*l,d=a*c,m=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=a*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=o*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gd,e,Hd)}lookAt(e,t,n){let s=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Xi.crossVectors(n,Ln),Xi.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Xi.crossVectors(n,Ln)),Xi.normalize(),Sa.crossVectors(Ln,Xi),s[0]=Xi.x,s[4]=Sa.x,s[8]=Ln.x,s[1]=Xi.y,s[5]=Sa.y,s[9]=Ln.y,s[2]=Xi.z,s[6]=Sa.z,s[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],v=n[6],p=n[10],g=n[14],S=n[3],T=n[7],A=n[11],P=n[15],E=s[0],F=s[4],y=s[8],R=s[12],I=s[1],w=s[5],V=s[9],W=s[13],X=s[2],U=s[6],k=s[10],D=s[14],J=s[3],ne=s[7],ue=s[11],fe=s[15];return r[0]=a*E+o*I+l*X+c*J,r[4]=a*F+o*w+l*U+c*ne,r[8]=a*y+o*V+l*k+c*ue,r[12]=a*R+o*W+l*D+c*fe,r[1]=h*E+u*I+f*X+d*J,r[5]=h*F+u*w+f*U+d*ne,r[9]=h*y+u*V+f*k+d*ue,r[13]=h*R+u*W+f*D+d*fe,r[2]=m*E+v*I+p*X+g*J,r[6]=m*F+v*w+p*U+g*ne,r[10]=m*y+v*V+p*k+g*ue,r[14]=m*R+v*W+p*D+g*fe,r[3]=S*E+T*I+A*X+P*J,r[7]=S*F+T*w+A*U+P*ne,r[11]=S*y+T*V+A*k+P*ue,r[15]=S*R+T*W+A*D+P*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],v=e[7],p=e[11],g=e[15],S=l*d-c*f,T=o*d-c*u,A=o*f-l*u,P=a*d-c*h,E=a*f-l*h,F=a*u-o*h;return t*(v*S-p*T+g*A)-n*(m*S-p*P+g*E)+s*(m*T-v*P+g*F)-r*(m*A-v*E+p*F)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],v=e[13],p=e[14],g=e[15],S=t*o-n*a,T=t*l-s*a,A=t*c-r*a,P=n*l-s*o,E=n*c-r*o,F=s*c-r*l,y=h*v-u*m,R=h*p-f*m,I=h*g-d*m,w=u*p-f*v,V=u*g-d*v,W=f*g-d*p,X=S*W-T*V+A*w+P*I-E*R+F*y;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/X;return e[0]=(o*W-l*V+c*w)*U,e[1]=(s*V-n*W-r*w)*U,e[2]=(v*F-p*E+g*P)*U,e[3]=(f*E-u*F-d*P)*U,e[4]=(l*I-a*W-c*R)*U,e[5]=(t*W-s*I+r*R)*U,e[6]=(p*A-m*F-g*T)*U,e[7]=(h*F-f*A+d*T)*U,e[8]=(a*V-o*I+c*y)*U,e[9]=(n*I-t*V-r*y)*U,e[10]=(m*E-v*A+g*S)*U,e[11]=(u*A-h*E-d*S)*U,e[12]=(o*R-a*w-l*y)*U,e[13]=(t*w-n*R+s*y)*U,e[14]=(v*T-m*P-p*S)*U,e[15]=(h*P-u*T+f*S)*U,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,m=r*u,v=a*h,p=a*u,g=o*u,S=l*c,T=l*h,A=l*u,P=n.x,E=n.y,F=n.z;return s[0]=(1-(v+g))*P,s[1]=(d+A)*P,s[2]=(m-T)*P,s[3]=0,s[4]=(d-A)*E,s[5]=(1-(f+g))*E,s[6]=(p+S)*E,s[7]=0,s[8]=(m+T)*F,s[9]=(p-S)*F,s[10]=(1-(f+v))*F,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinant();if(r===0)return n.set(1,1,1),t.identity(),this;let a=zs.set(s[0],s[1],s[2]).length(),o=zs.set(s[4],s[5],s[6]).length(),l=zs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Zn.copy(this);let c=1/a,h=1/o,u=1/l;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=u,Zn.elements[9]*=u,Zn.elements[10]*=u,t.setFromRotationMatrix(Zn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=$n,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===$n)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ks)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=$n,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===$n)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ks)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},zs=new H,Zn=new Bt,Gd=new H(0,0,0),Hd=new H(1,1,1),Xi=new H,Sa=new H,Ln=new H,nu=new Bt,iu=new pi,Ni=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return nu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return iu.setFromEuler(this),this.setFromQuaternion(iu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ni.DEFAULT_ORDER="XYZ";var Nr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Wd=0,su=new H,Vs=new pi,wi=new Bt,ba=new H,Sr=new H,Xd=new H,Qd=new pi,ru=new H(1,0,0),au=new H(0,1,0),ou=new H(0,0,1),lu={type:"added"},qd={type:"removed"},Gs={type:"childadded",child:null},lc={type:"childremoved",child:null},_n=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new Ni,n=new pi,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Bt},normalMatrix:{value:new lt}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.premultiply(Vs),this}rotateX(e){return this.rotateOnAxis(ru,e)}rotateY(e){return this.rotateOnAxis(au,e)}rotateZ(e){return this.rotateOnAxis(ou,e)}translateOnAxis(e,t){return su.copy(e).applyQuaternion(this.quaternion),this.position.add(su.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ru,e)}translateY(e){return this.translateOnAxis(au,e)}translateZ(e){return this.translateOnAxis(ou,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ba.copy(e):ba.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Sr,ba,this.up):wi.lookAt(ba,Sr,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),Vs.setFromRotationMatrix(wi),this.quaternion.premultiply(Vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lu),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qd),lc.child=e,this.dispatchEvent(lc),lc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lu),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,e,Xd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,Qd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};_n.DEFAULT_UP=new H(0,1,0);_n.DEFAULT_MATRIX_AUTO_UPDATE=!0;_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zd={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),g=this._getHandJoint(c,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Kn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},Ta={h:0,s:0,l:0};function cc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var yt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=xt.workingColorSpace){if(e=Bd(e,1),t=mt(t,0,1),n=mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=cc(a,r,e+1/3),this.g=cc(a,r,e),this.b=cc(a,r,e-1/3)}return xt.colorSpaceToWorking(this,s),this}setStyle(e,t=qt){function n(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){let n=of[e.toLowerCase()];return n!==void 0?this.setHex(n,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Li(e.r),this.g=Li(e.g),this.b=Li(e.b),this}copyLinearToSRGB(e){return this.r=$s(e.r),this.g=$s(e.g),this.b=$s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return xt.workingToColorSpace(cn.copy(this),e),Math.round(mt(cn.r*255,0,255))*65536+Math.round(mt(cn.g*255,0,255))*256+Math.round(mt(cn.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(cn.copy(this),t);let n=cn.r,s=cn.g,r=cn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=qt){xt.workingToColorSpace(cn.copy(this),e);let t=cn.r,n=cn.g,s=cn.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Qi),this.setHSL(Qi.h+e,Qi.s+t,Qi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qi),e.getHSL(Ta);let n=ic(Qi.h,Ta.h,t),s=ic(Qi.s,Ta.s,t),r=ic(Qi.l,Ta.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new yt;yt.NAMES=of;var Ur=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Yn=new H,Ci=new H,hc=new H,Ri=new H,Hs=new H,Ws=new H,cu=new H,uc=new H,fc=new H,dc=new H,pc=new kt,mc=new kt,gc=new kt,$i=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Yn.subVectors(e,t),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Yn.subVectors(s,t),Ci.subVectors(n,t),hc.subVectors(e,t);let a=Yn.dot(Yn),o=Yn.dot(Ci),l=Yn.dot(hc),c=Ci.dot(Ci),h=Ci.dot(hc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,m=(a*h-o*l)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ri.x),l.addScaledVector(a,Ri.y),l.addScaledVector(o,Ri.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return pc.setScalar(0),mc.setScalar(0),gc.setScalar(0),pc.fromBufferAttribute(e,t),mc.fromBufferAttribute(e,n),gc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(pc,r.x),a.addScaledVector(mc,r.y),a.addScaledVector(gc,r.z),a}static isFrontFacing(e,t,n,s){return Yn.subVectors(n,t),Ci.subVectors(e,t),Yn.cross(Ci).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Yn.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Hs.subVectors(s,n),Ws.subVectors(r,n),uc.subVectors(e,n);let l=Hs.dot(uc),c=Ws.dot(uc);if(l<=0&&c<=0)return t.copy(n);fc.subVectors(e,s);let h=Hs.dot(fc),u=Ws.dot(fc);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Hs,a);dc.subVectors(e,r);let d=Hs.dot(dc),m=Ws.dot(dc);if(m>=0&&d<=m)return t.copy(r);let v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Ws,o);let p=h*m-d*u;if(p<=0&&u-h>=0&&d-m>=0)return cu.subVectors(r,s),o=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(cu,o);let g=1/(p+v+f);return a=v*g,o=f*g,t.copy(n).addScaledVector(Hs,a).addScaledVector(Ws,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ji=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Jn):Jn.fromBufferAttribute(r,a),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Aa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Aa.copy(n.boundingBox)),Aa.applyMatrix4(e.matrixWorld),this.union(Aa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(br),Ea.subVectors(this.max,br),Xs.subVectors(e.a,br),Qs.subVectors(e.b,br),qs.subVectors(e.c,br),qi.subVectors(Qs,Xs),Zi.subVectors(qs,Qs),gs.subVectors(Xs,qs);let t=[0,-qi.z,qi.y,0,-Zi.z,Zi.y,0,-gs.z,gs.y,qi.z,0,-qi.x,Zi.z,0,-Zi.x,gs.z,0,-gs.x,-qi.y,qi.x,0,-Zi.y,Zi.x,0,-gs.y,gs.x,0];return!xc(t,Xs,Qs,qs,Ea)||(t=[1,0,0,0,1,0,0,0,1],!xc(t,Xs,Qs,qs,Ea))?!1:(wa.crossVectors(qi,Zi),t=[wa.x,wa.y,wa.z],xc(t,Xs,Qs,qs,Ea))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ii=[new H,new H,new H,new H,new H,new H,new H,new H],Jn=new H,Aa=new ji,Xs=new H,Qs=new H,qs=new H,qi=new H,Zi=new H,gs=new H,br=new H,Ea=new H,wa=new H,xs=new H;function xc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){xs.fromArray(i,r);let o=s.x*Math.abs(xs.x)+s.y*Math.abs(xs.y)+s.z*Math.abs(xs.z),l=e.dot(xs),c=t.dot(xs),h=n.dot(xs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Qt=new H,Ca=new Ee,Yd=0,Nn=class extends di{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Nc,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix3(e),this.setXY(t,Ca.x,Ca.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Mr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=En(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Mr(t,this.array)),t}setX(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Mr(t,this.array)),t}setY(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Mr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Mr(t,this.array)),t}setW(e,t){return this.normalized&&(t=En(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=En(t,this.array),n=En(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=En(t,this.array),n=En(n,this.array),s=En(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=En(t,this.array),n=En(n,this.array),s=En(s,this.array),r=En(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Nc&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}};var Fr=class extends Nn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Or=class extends Nn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var wn=class extends Nn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Jd=new ji,Tr=new H,_c=new H,nr=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Jd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tr.subVectors(e,this.center);let t=Tr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Tr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_c.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tr.copy(e.center).add(_c)),this.expandByPoint(Tr.copy(e.center).sub(_c))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},$d=0,Vn=new Bt,vc=new _n,Zs=new H,Dn=new ji,Ar=new ji,sn=new H,jn=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fd(e)?Or:Fr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new lt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,n){return Vn.makeTranslation(e,t,n),this.applyMatrix4(Vn),this}scale(e,t,n){return Vn.makeScale(e,t,n),this.applyMatrix4(Vn),this}lookAt(e){return vc.lookAt(e),vc.updateMatrix(),this.applyMatrix4(vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new wn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ar.setFromBufferAttribute(o),this.morphTargetsRelative?(sn.addVectors(Dn.min,Ar.min),Dn.expandByPoint(sn),sn.addVectors(Dn.max,Ar.max),Dn.expandByPoint(sn)):(Dn.expandByPoint(Ar.min),Dn.expandByPoint(Ar.max))}Dn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)sn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(sn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)sn.fromBufferAttribute(o,c),l&&(Zs.fromBufferAttribute(e,c),sn.add(Zs)),s=Math.max(s,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let y=0;y<n.count;y++)o[y]=new H,l[y]=new H;let c=new H,h=new H,u=new H,f=new Ee,d=new Ee,m=new Ee,v=new H,p=new H;function g(y,R,I){c.fromBufferAttribute(n,y),h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,I),f.fromBufferAttribute(r,y),d.fromBufferAttribute(r,R),m.fromBufferAttribute(r,I),h.sub(c),u.sub(c),d.sub(f),m.sub(f);let w=1/(d.x*m.y-m.x*d.y);isFinite(w)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(w),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(w),o[y].add(v),o[R].add(v),o[I].add(v),l[y].add(p),l[R].add(p),l[I].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let y=0,R=S.length;y<R;++y){let I=S[y],w=I.start,V=I.count;for(let W=w,X=w+V;W<X;W+=3)g(e.getX(W+0),e.getX(W+1),e.getX(W+2))}let T=new H,A=new H,P=new H,E=new H;function F(y){P.fromBufferAttribute(s,y),E.copy(P);let R=o[y];T.copy(R),T.sub(P.multiplyScalar(P.dot(R))).normalize(),A.crossVectors(E,R);let w=A.dot(l[y])<0?-1:1;a.setXYZW(y,T.x,T.y,T.z,w)}for(let y=0,R=S.length;y<R;++y){let I=S[y],w=I.start,V=I.count;for(let W=w,X=w+V;W<X;W+=3)F(e.getX(W+0)),F(e.getX(W+1)),F(e.getX(W+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Nn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,h=new H,u=new H;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),v=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let g=0;g<h;g++)f[m++]=c[d++]}return new Nn(f,h,u)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Kd=0,es=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=fr(),this.name="",this.type="Material",this.blending=Ss,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xa,this.blendDst=Qa,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ys,this.stencilZFail=ys,this.stencilZPass=ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ss&&(n.blending=this.blending),this.side!==Di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xa&&(n.blendSrc=this.blendSrc),this.blendDst!==Qa&&(n.blendDst=this.blendDst),this.blendEquation!==Ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ys&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ys&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ys&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Pi=new H,yc=new H,Ra=new H,Yi=new H,Mc=new H,Ia=new H,Sc=new H,lo=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pi.copy(this.origin).addScaledVector(this.direction,t),Pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){yc.copy(e).add(t).multiplyScalar(.5),Ra.copy(t).sub(e).normalize(),Yi.copy(this.origin).sub(yc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ra),o=Yi.dot(this.direction),l=-Yi.dot(Ra),c=Yi.lengthSq(),h=Math.abs(1-a*a),u,f,d,m;if(h>0)if(u=a*l-o,f=a*o-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(yc).addScaledVector(Ra,f),d}intersectSphere(e,t){Pi.subVectors(e.center,this.origin);let n=Pi.dot(this.direction),s=Pi.dot(Pi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Pi)!==null}intersectTriangle(e,t,n,s,r){Mc.subVectors(t,e),Ia.subVectors(n,e),Sc.crossVectors(Mc,Ia);let a=this.direction.dot(Sc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Yi.subVectors(this.origin,e);let l=o*this.direction.dot(Ia.crossVectors(Yi,Ia));if(l<0)return null;let c=o*this.direction.dot(Mc.cross(Yi));if(c<0||l+c>a)return null;let h=-o*Yi.dot(Sc);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ts=class extends es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hu=new Bt,_s=new lo,Pa=new nr,uu=new H,La=new H,Da=new H,Na=new H,bc=new H,Ua=new H,fu=new H,Fa=new H,Vt=class extends _n{constructor(e=new jn,t=new Ts){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ua.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(bc.fromBufferAttribute(u,e),a?Ua.addScaledVector(bc,h):Ua.addScaledVector(bc.sub(t),h))}t.add(Ua)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(r),_s.copy(e.ray).recast(e.near),!(Pa.containsPoint(_s.origin)===!1&&(_s.intersectSphere(Pa,uu)===null||_s.origin.distanceToSquared(uu)>(e.far-e.near)**2))&&(hu.copy(r).invert(),_s.copy(e.ray).applyMatrix4(hu),!(n.boundingBox!==null&&_s.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_s)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){let p=f[m],g=a[p.materialIndex],S=Math.max(p.start,d.start),T=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let A=S,P=T;A<P;A+=3){let E=o.getX(A),F=o.getX(A+1),y=o.getX(A+2);s=Oa(this,g,e,n,c,h,u,E,F,y),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let p=m,g=v;p<g;p+=3){let S=o.getX(p),T=o.getX(p+1),A=o.getX(p+2);s=Oa(this,a,e,n,c,h,u,S,T,A),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){let p=f[m],g=a[p.materialIndex],S=Math.max(p.start,d.start),T=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let A=S,P=T;A<P;A+=3){let E=A,F=A+1,y=A+2;s=Oa(this,g,e,n,c,h,u,E,F,y),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let p=m,g=v;p<g;p+=3){let S=p,T=p+1,A=p+2;s=Oa(this,a,e,n,c,h,u,S,T,A),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function jd(i,e,t,n,s,r,a,o){let l;if(e.side===vn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Di,o),l===null)return null;Fa.copy(o),Fa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Fa);return c<t.near||c>t.far?null:{distance:c,point:Fa.clone(),object:i}}function Oa(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,La),i.getVertexPosition(l,Da),i.getVertexPosition(c,Na);let h=jd(i,e,t,n,La,Da,Na,fu);if(h){let u=new H;$i.getBarycoord(fu,La,Da,Na,u),s&&(h.uv=$i.getInterpolatedAttribute(s,o,l,c,u,new Ee)),r&&(h.uv1=$i.getInterpolatedAttribute(r,o,l,c,u,new Ee)),a&&(h.normal=$i.getInterpolatedAttribute(a,o,l,c,u,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new H,materialIndex:0};$i.getNormal(La,Da,Na,f.normal),h.face=f,h.barycoord=u}return h}var co=class extends xn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=rn,h=rn,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tc=new H,ep=new H,tp=new lt,Gn=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Tc.subVectors(n,t).cross(ep.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Tc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||tp.getNormalMatrix(e),s=this.coplanarPoint(Tc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},vs=new nr,np=new Ee(.5,.5),Ba=new H,ir=class{constructor(e=new Gn,t=new Gn,n=new Gn,s=new Gn,r=new Gn,a=new Gn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$n,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],v=r[9],p=r[10],g=r[11],S=r[12],T=r[13],A=r[14],P=r[15];if(s[0].setComponents(c-a,d-h,g-m,P-S).normalize(),s[1].setComponents(c+a,d+h,g+m,P+S).normalize(),s[2].setComponents(c+o,d+u,g+v,P+T).normalize(),s[3].setComponents(c-o,d-u,g-v,P-T).normalize(),n)s[4].setComponents(l,f,p,A).normalize(),s[5].setComponents(c-l,d-f,g-p,P-A).normalize();else if(s[4].setComponents(c-l,d-f,g-p,P-A).normalize(),t===$n)s[5].setComponents(c+l,d+f,g+p,P+A).normalize();else if(t===Ks)s[5].setComponents(l,f,p,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(e){vs.center.set(0,0,0);let t=np.distanceTo(e.center);return vs.radius=.7071067811865476+t,vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ba.x=s.normal.x>0?e.max.x:e.min.x,Ba.y=s.normal.y>0?e.max.y:e.min.y,Ba.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Br=class extends xn{constructor(e=[],t=ss,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},mi=class extends xn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ui=class extends xn{constructor(e,t,n=ti,s,r,a,o=rn,l=rn,c,h=fi,u=1){if(h!==fi&&h!==as)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new er(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ho=class extends Ui{constructor(e,t=ti,n=ss,s,r,a=rn,o=rn,l,c=fi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},kr=class extends xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Hn=class i extends jn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new wn(c,3)),this.setAttribute("normal",new wn(h,3)),this.setAttribute("uv",new wn(u,2));function m(v,p,g,S,T,A,P,E,F,y,R){let I=A/F,w=P/y,V=A/2,W=P/2,X=E/2,U=F+1,k=y+1,D=0,J=0,ne=new H;for(let ue=0;ue<k;ue++){let fe=ue*w-W;for(let Te=0;Te<U;Te++){let We=Te*I-V;ne[v]=We*S,ne[p]=fe*T,ne[g]=X,c.push(ne.x,ne.y,ne.z),ne[v]=0,ne[p]=0,ne[g]=E>0?1:-1,h.push(ne.x,ne.y,ne.z),u.push(Te/F),u.push(1-ue/y),D+=1}}for(let ue=0;ue<y;ue++)for(let fe=0;fe<F;fe++){let Te=f+fe+U*ue,We=f+fe+U*(ue+1),rt=f+(fe+1)+U*(ue+1),Qe=f+(fe+1)+U*ue;l.push(Te,We,Qe),l.push(We,rt,Qe),J+=6}o.addGroup(d,J,R),d+=J,f+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ee:new H);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,s=[],r=[],a=[],o=new H,l=new Bt;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new H)}r[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(mt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(mt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},sr=class extends Fn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ee){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},uo=class extends sr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function uh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var du=new H,pu=new H,Ac=new uh,Ec=new uh,wc=new uh,fo=class extends Fn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(pu.subVectors(s[0],s[1]).add(s[0]),c=pu);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(du.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=du),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),m<1e-4&&(m=v),p<1e-4&&(p=v),Ac.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,v,p),Ec.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,v,p),wc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,v,p)}else this.curveType==="catmullrom"&&(Ac.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Ec.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),wc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Ac.calc(l),Ec.calc(l),wc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function mu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function ip(i,e){let t=1-i;return t*t*e}function sp(i,e){return 2*(1-i)*i*e}function rp(i,e){return i*i*e}function wr(i,e,t,n){return ip(i,e)+sp(i,t)+rp(i,n)}function ap(i,e){let t=1-i;return t*t*t*e}function op(i,e){let t=1-i;return 3*t*t*i*e}function lp(i,e){return 3*(1-i)*i*i*e}function cp(i,e){return i*i*i*e}function Cr(i,e,t,n,s){return ap(i,e)+op(i,t)+lp(i,n)+cp(i,s)}var zr=class extends Fn{constructor(e=new Ee,t=new Ee,n=new Ee,s=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Cr(e,s.x,r.x,a.x,o.x),Cr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},po=class extends Fn{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Cr(e,s.x,r.x,a.x,o.x),Cr(e,s.y,r.y,a.y,o.y),Cr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vr=class extends Fn{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mo=class extends Fn{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gr=class extends Fn{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(wr(e,s.x,r.x,a.x),wr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},go=class extends Fn{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(wr(e,s.x,r.x,a.x),wr(e,s.y,r.y,a.y),wr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hr=class extends Fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(mu(o,l.x,c.x,h.x,u.x),mu(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ee().fromArray(s))}return this}},Uc=Object.freeze({__proto__:null,ArcCurve:uo,CatmullRomCurve3:fo,CubicBezierCurve:zr,CubicBezierCurve3:po,EllipseCurve:sr,LineCurve:Vr,LineCurve3:mo,QuadraticBezierCurve:Gr,QuadraticBezierCurve3:go,SplineCurve:Hr}),xo=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Uc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Uc[s.type]().fromJSON(s))}return this}},As=class extends xo{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Vr(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Gr(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new zr(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s),new Ee(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Hr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new sr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},rr=class extends As{constructor(e){super(e),this.uuid=fr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new As().fromJSON(s))}return this}};function hp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=lf(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=mp(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let f=t;f<s;f+=t){let d=i[f],m=i[f+1];d<o&&(o=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Wr(r,a,t,o,l,c,0),a}function lf(i,e,t,n,s){let r;if(s===Ep(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=gu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=gu(a/n|0,i[a],i[a+1],r);return r&&ar(r,r.next)&&(Qr(r),r=r.next),r}function Es(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ar(t,t.next)||Ot(t.prev,t,t.next)===0)){if(Qr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Wr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&yp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?fp(i,n,s,r):up(i)){e.push(l.i,i.i,c.i),Qr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=dp(Es(i),e),Wr(i,e,t,n,s,r,2)):a===2&&pp(i,e,t,n,s,r):Wr(Es(i),e,t,n,s,r,1);break}}}function up(i){let e=i.prev,t=i,n=i.next;if(Ot(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Er(s,o,r,l,a,c,m.x,m.y)&&Ot(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function fp(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Ot(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),m=Math.min(h,u,f),v=Math.max(o,l,c),p=Math.max(h,u,f),g=Fc(d,m,e,t,n),S=Fc(v,p,e,t,n),T=i.prevZ,A=i.nextZ;for(;T&&T.z>=g&&A&&A.z<=S;){if(T.x>=d&&T.x<=v&&T.y>=m&&T.y<=p&&T!==s&&T!==a&&Er(o,h,l,u,c,f,T.x,T.y)&&Ot(T.prev,T,T.next)>=0||(T=T.prevZ,A.x>=d&&A.x<=v&&A.y>=m&&A.y<=p&&A!==s&&A!==a&&Er(o,h,l,u,c,f,A.x,A.y)&&Ot(A.prev,A,A.next)>=0))return!1;A=A.nextZ}for(;T&&T.z>=g;){if(T.x>=d&&T.x<=v&&T.y>=m&&T.y<=p&&T!==s&&T!==a&&Er(o,h,l,u,c,f,T.x,T.y)&&Ot(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;A&&A.z<=S;){if(A.x>=d&&A.x<=v&&A.y>=m&&A.y<=p&&A!==s&&A!==a&&Er(o,h,l,u,c,f,A.x,A.y)&&Ot(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function dp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ar(n,s)&&hf(n,t,t.next,s)&&Xr(n,s)&&Xr(s,n)&&(e.push(n.i,t.i,s.i),Qr(t),Qr(t.next),t=i=s),t=t.next}while(t!==i);return Es(t)}function pp(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&bp(a,o)){let l=uf(a,o);a=Es(a,a.next),l=Es(l,l.next),Wr(a,e,t,n,s,r,0),Wr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function mp(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=lf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Sp(c))}s.sort(gp);for(let r=0;r<s.length;r++)t=xp(s[r],t);return t}function gp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function xp(i,e){let t=_p(i,e);if(!t)return e;let n=uf(t,i);return Es(n,n.next),Es(t,t.next)}function _p(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(ar(i,t))return t;do{if(ar(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&cf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Xr(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&vp(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function vp(i,e){return Ot(i.prev,i,e.prev)<0&&Ot(e.next,i,i.next)<0}function yp(i,e,t,n){let s=i;do s.z===0&&(s.z=Fc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Mp(s)}function Mp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Fc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Sp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function cf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Er(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&cf(i,e,t,n,s,r,a,o)}function bp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Tp(i,e)&&(Xr(i,e)&&Xr(e,i)&&Ap(i,e)&&(Ot(i.prev,i,e.prev)||Ot(i,e.prev,e))||ar(i,e)&&Ot(i.prev,i,i.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ar(i,e){return i.x===e.x&&i.y===e.y}function hf(i,e,t,n){let s=za(Ot(i,e,t)),r=za(Ot(i,e,n)),a=za(Ot(t,n,i)),o=za(Ot(t,n,e));return!!(s!==r&&a!==o||s===0&&ka(i,t,e)||r===0&&ka(i,n,e)||a===0&&ka(t,i,n)||o===0&&ka(t,e,n))}function ka(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function za(i){return i>0?1:i<0?-1:0}function Tp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&hf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Xr(i,e){return Ot(i.prev,i,i.next)<0?Ot(i,e,i.next)>=0&&Ot(i,i.prev,e)>=0:Ot(i,e,i.prev)<0||Ot(i,i.next,e)<0}function Ap(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function uf(i,e){let t=Oc(i.i,i.x,i.y),n=Oc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function gu(i,e,t,n){let s=Oc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Qr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Oc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ep(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Bc=class{static triangulate(e,t,n=2){return hp(e,t,n)}},Ms=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];xu(e),_u(n,e);let a=e.length;t.forEach(xu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,_u(n,t[l]);let o=Bc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function xu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function _u(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var qr=class i extends jn{constructor(e=new rr([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new wn(s,3)),this.setAttribute("uv",new wn(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:wp,T,A=!1,P,E,F,y;if(g){T=g.getSpacedPoints(h),A=!0,f=!1;let re=g.isCatmullRomCurve3?g.closed:!1;P=g.computeFrenetFrames(h,re),E=new H,F=new H,y=new H}f||(p=0,d=0,m=0,v=0);let R=o.extractPoints(c),I=R.shape,w=R.holes;if(!Ms.isClockWise(I)){I=I.reverse();for(let re=0,he=w.length;re<he;re++){let oe=w[re];Ms.isClockWise(oe)&&(w[re]=oe.reverse())}}function W(re){let oe=10000000000000001e-36,Se=re[0];for(let _e=1;_e<=re.length;_e++){let et=_e%re.length,L=re[et],at=L.x-Se.x,Ve=L.y-Se.y,tt=at*at+Ve*Ve,ge=Math.max(Math.abs(L.x),Math.abs(L.y),Math.abs(Se.x),Math.abs(Se.y)),vt=oe*ge*ge;if(tt<=vt){re.splice(et,1),_e--;continue}Se=L}}W(I),w.forEach(W);let X=w.length,U=I;for(let re=0;re<X;re++){let he=w[re];I=I.concat(he)}function k(re,he,oe){return he||st("ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(he,oe)}let D=I.length;function J(re,he,oe){let Se,_e,et,L=re.x-he.x,at=re.y-he.y,Ve=oe.x-re.x,tt=oe.y-re.y,ge=L*L+at*at,vt=L*tt-at*Ve;if(Math.abs(vt)>Number.EPSILON){let b=Math.sqrt(ge),x=Math.sqrt(Ve*Ve+tt*tt),N=he.x-at/b,$=he.y+L/b,se=oe.x-tt/x,le=oe.y+Ve/x,pe=((se-N)*tt-(le-$)*Ve)/(L*tt-at*Ve);Se=N+L*pe-re.x,_e=$+at*pe-re.y;let j=Se*Se+_e*_e;if(j<=2)return new Ee(Se,_e);et=Math.sqrt(j/2)}else{let b=!1;L>Number.EPSILON?Ve>Number.EPSILON&&(b=!0):L<-Number.EPSILON?Ve<-Number.EPSILON&&(b=!0):Math.sign(at)===Math.sign(tt)&&(b=!0),b?(Se=-at,_e=L,et=Math.sqrt(ge)):(Se=L,_e=at,et=Math.sqrt(ge/2))}return new Ee(Se/et,_e/et)}let ne=[];for(let re=0,he=U.length,oe=he-1,Se=re+1;re<he;re++,oe++,Se++)oe===he&&(oe=0),Se===he&&(Se=0),ne[re]=J(U[re],U[oe],U[Se]);let ue=[],fe,Te=ne.concat();for(let re=0,he=X;re<he;re++){let oe=w[re];fe=[];for(let Se=0,_e=oe.length,et=_e-1,L=Se+1;Se<_e;Se++,et++,L++)et===_e&&(et=0),L===_e&&(L=0),fe[Se]=J(oe[Se],oe[et],oe[L]);ue.push(fe),Te=Te.concat(fe)}let We;if(p===0)We=Ms.triangulateShape(U,w);else{let re=[],he=[];for(let oe=0;oe<p;oe++){let Se=oe/p,_e=d*Math.cos(Se*Math.PI/2),et=m*Math.sin(Se*Math.PI/2)+v;for(let L=0,at=U.length;L<at;L++){let Ve=k(U[L],ne[L],et);Re(Ve.x,Ve.y,-_e),Se===0&&re.push(Ve)}for(let L=0,at=X;L<at;L++){let Ve=w[L];fe=ue[L];let tt=[];for(let ge=0,vt=Ve.length;ge<vt;ge++){let b=k(Ve[ge],fe[ge],et);Re(b.x,b.y,-_e),Se===0&&tt.push(b)}Se===0&&he.push(tt)}}We=Ms.triangulateShape(re,he)}let rt=We.length,Qe=m+v;for(let re=0;re<D;re++){let he=f?k(I[re],Te[re],Qe):I[re];A?(F.copy(P.normals[0]).multiplyScalar(he.x),E.copy(P.binormals[0]).multiplyScalar(he.y),y.copy(T[0]).add(F).add(E),Re(y.x,y.y,y.z)):Re(he.x,he.y,0)}for(let re=1;re<=h;re++)for(let he=0;he<D;he++){let oe=f?k(I[he],Te[he],Qe):I[he];A?(F.copy(P.normals[re]).multiplyScalar(oe.x),E.copy(P.binormals[re]).multiplyScalar(oe.y),y.copy(T[re]).add(F).add(E),Re(y.x,y.y,y.z)):Re(oe.x,oe.y,u/h*re)}for(let re=p-1;re>=0;re--){let he=re/p,oe=d*Math.cos(he*Math.PI/2),Se=m*Math.sin(he*Math.PI/2)+v;for(let _e=0,et=U.length;_e<et;_e++){let L=k(U[_e],ne[_e],Se);Re(L.x,L.y,u+oe)}for(let _e=0,et=w.length;_e<et;_e++){let L=w[_e];fe=ue[_e];for(let at=0,Ve=L.length;at<Ve;at++){let tt=k(L[at],fe[at],Se);A?Re(tt.x,tt.y+T[h-1].y,T[h-1].x+oe):Re(tt.x,tt.y,u+oe)}}}ee(),ve();function ee(){let re=s.length/3;if(f){let he=0,oe=D*he;for(let Se=0;Se<rt;Se++){let _e=We[Se];ke(_e[2]+oe,_e[1]+oe,_e[0]+oe)}he=h+p*2,oe=D*he;for(let Se=0;Se<rt;Se++){let _e=We[Se];ke(_e[0]+oe,_e[1]+oe,_e[2]+oe)}}else{for(let he=0;he<rt;he++){let oe=We[he];ke(oe[2],oe[1],oe[0])}for(let he=0;he<rt;he++){let oe=We[he];ke(oe[0]+D*h,oe[1]+D*h,oe[2]+D*h)}}n.addGroup(re,s.length/3-re,0)}function ve(){let re=s.length/3,he=0;ce(U,he),he+=U.length;for(let oe=0,Se=w.length;oe<Se;oe++){let _e=w[oe];ce(_e,he),he+=_e.length}n.addGroup(re,s.length/3-re,1)}function ce(re,he){let oe=re.length;for(;--oe>=0;){let Se=oe,_e=oe-1;_e<0&&(_e=re.length-1);for(let et=0,L=h+p*2;et<L;et++){let at=D*et,Ve=D*(et+1),tt=he+Se+at,ge=he+_e+at,vt=he+_e+Ve,b=he+Se+Ve;Ye(tt,ge,vt,b)}}}function Re(re,he,oe){l.push(re),l.push(he),l.push(oe)}function ke(re,he,oe){gt(re),gt(he),gt(oe);let Se=s.length/3,_e=S.generateTopUV(n,s,Se-3,Se-2,Se-1);it(_e[0]),it(_e[1]),it(_e[2])}function Ye(re,he,oe,Se){gt(re),gt(he),gt(Se),gt(he),gt(oe),gt(Se);let _e=s.length/3,et=S.generateSideWallUV(n,s,_e-6,_e-3,_e-2,_e-1);it(et[0]),it(et[1]),it(et[3]),it(et[1]),it(et[2]),it(et[3])}function gt(re){s.push(l[re*3+0]),s.push(l[re*3+1]),s.push(l[re*3+2])}function it(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Cp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Uc[s.type]().fromJSON(s)),new i(n,e.options)}},wp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Ee(r,a),new Ee(o,l),new Ee(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],v=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Ee(a,1-l),new Ee(c,1-u),new Ee(f,1-m),new Ee(v,1-g)]:[new Ee(o,1-l),new Ee(h,1-u),new Ee(d,1-m),new Ee(p,1-g)]}};function Cp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Fi=class i extends jn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],m=[],v=[],p=[];for(let g=0;g<h;g++){let S=g*f-a;for(let T=0;T<c;T++){let A=T*u-r;m.push(A,-S,0),v.push(0,0,1),p.push(T/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<o;S++){let T=S+c*g,A=S+c*(g+1),P=S+1+c*(g+1),E=S+1+c*g;d.push(T,A,E),d.push(A,P,E)}this.setIndex(d),this.setAttribute("position",new wn(m,3)),this.setAttribute("normal",new wn(v,3)),this.setAttribute("uv",new wn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Rs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(vu(s))s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(vu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function un(i){let e={};for(let t=0;t<i.length;t++){let n=Rs(i[t]);for(let s in n)e[s]=n[s]}return e}function vu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Rp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function fh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var ff={clone:Rs,merge:un},Ip=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,On=class extends es{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ip,this.fragmentShader=Pp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rs(e.uniforms),this.uniformsGroups=Rp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},_o=class extends On{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},gi=class extends es{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_l,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var vo=class extends es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yo=class extends es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Va(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}var ts=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Mo=class extends ts{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ic,endingEnd:Ic}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pc:r=e,o=2*t-n;break;case Lc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Pc:a=e,l=2*n-t;break;case Lc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),v=m*m,p=v*m,g=-f*p+2*f*v-f*m,S=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*m+1,T=(-1-d)*p+(1.5+d)*v+.5*m,A=d*p-d*v;for(let P=0;P!==o;++P)r[P]=g*a[h+P]+S*a[c+P]+T*a[l+P]+A*a[u+P];return r}},So=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},bo=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},To=class extends ts{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.settings||this.DefaultSettings_,u=h.inTangents,f=h.outTangents;if(!u||!f){let v=(n-t)/(s-t),p=1-v;for(let g=0;g!==o;++g)r[g]=a[c+g]*p+a[l+g]*v;return r}let d=o*2,m=e-1;for(let v=0;v!==o;++v){let p=a[c+v],g=a[l+v],S=m*d+v*2,T=f[S],A=f[S+1],P=e*d+v*2,E=u[P],F=u[P+1],y=(n-t)/(s-t),R,I,w,V,W;for(let X=0;X<8;X++){R=y*y,I=R*y,w=1-y,V=w*w,W=V*w;let k=W*t+3*V*y*T+3*w*R*E+I*s-n;if(Math.abs(k)<1e-10)break;let D=3*V*(T-t)+6*w*y*(E-T)+3*R*(s-E);if(Math.abs(D)<1e-10)break;y=y-k/D,y=Math.max(0,Math.min(1,y))}r[v]=W*p+3*V*y*A+3*w*R*F+I*g}return r}},Bn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Va(t,this.TimeBufferType),this.values=Va(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Va(e.times,Array),values:Va(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new So(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new To(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case Rr:t=this.InterpolantFactoryMethodDiscrete;break;case no:t=this.InterpolantFactoryMethodLinear;break;case Wa:t=this.InterpolantFactoryMethodSmooth;break;case Rc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rr;case this.InterpolantFactoryMethodLinear:return no;case this.InterpolantFactoryMethodSmooth:return Wa;case this.InterpolantFactoryMethodBezier:return Rc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){st("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){st("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Od(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){st("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let v=t[u+m];if(v!==t[f+m]||v!==t[d+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=no;var ns=class extends Bn{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Rr;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Ao=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};Ao.prototype.ValueTypeName="color";var Eo=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};Eo.prototype.ValueTypeName="number";var wo=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)pi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Zr=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new wo(this.times,this.values,this.getValueSize(),e)}};Zr.prototype.ValueTypeName="quaternion";Zr.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends Bn{constructor(e,t,n){super(e,t,n)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Rr;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Co=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};Co.prototype.ValueTypeName="vector";var Ro=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},df=new Ro,Io=class{constructor(e){this.manager=e!==void 0?e:df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Io.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yr=class extends _n{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Cc=new Bt,yu=new H,Mu=new H,kc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ir,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;yu.setFromMatrixPosition(e.matrixWorld),t.position.copy(yu),Mu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mu),t.updateMatrixWorld(),Cc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cc,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Ks||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Cc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ga=new H,Ha=new pi,hi=new H,Jr=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ga,Ha,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ga,Ha,hi.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(Ga,Ha,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ga,Ha,hi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ji=new H,Su=new Ee,bu=new Ee,hn=class extends Jr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=so*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return so*2*Math.atan(Math.tan(nc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z)}getViewSize(e,t){return this.getViewBounds(e,Su,bu),t.subVectors(bu,Su)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var or=class extends Jr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zc=class extends kc{constructor(){super(new or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lr=class extends Yr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new zc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},$r=class extends Yr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ys=-90,Js=1,Po=class extends _n{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(Ys,Js,e,t);s.layers=this.layers,this.add(s);let r=new hn(Ys,Js,e,t);r.layers=this.layers,this.add(r);let a=new hn(Ys,Js,e,t);a.layers=this.layers,this.add(a);let o=new hn(Ys,Js,e,t);o.layers=this.layers,this.add(o);let l=new hn(Ys,Js,e,t);l.layers=this.layers,this.add(l);let c=new hn(Ys,Js,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===$n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Lo=class extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var dh="\\[\\]\\.:\\/",Lp=new RegExp("["+dh+"]","g"),ph="[^"+dh+"]",Dp="[^"+dh.replace("\\.","")+"]",Np=/((?:WC+[\/:])*)/.source.replace("WC",ph),Up=/(WCOD+)?/.source.replace("WCOD",Dp),Fp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ph),Op=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ph),Bp=new RegExp("^"+Np+Up+Fp+Op+"$"),kp=["material","materials","bones","map"],Vc=class{constructor(e,t,n){let s=n||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Nt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Lp,"")}static parseTrackName(e){let t=Bp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);kp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;st("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=Vc;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var L_=new Float32Array(1);var Gc=class i{static{i.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function mh(i,e,t,n){let s=zp(n);switch(t){case ah:return i*e;case lh:return i*e/s.components*s.byteLength;case ko:return i*e/s.components*s.byteLength;case os:return i*e*2/s.components*s.byteLength;case zo:return i*e*2/s.components*s.byteLength;case oh:return i*e*3/s.components*s.byteLength;case Xn:return i*e*4/s.components*s.byteLength;case Vo:return i*e*4/s.components*s.byteLength;case ea:case ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case na:case ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ho:case Xo:return Math.max(i,16)*Math.max(e,8)/4;case Go:case Wo:return Math.max(i,8)*Math.max(e,8)/2;case Qo:case qo:case Yo:case Jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zo:case sa:case $o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case el:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case tl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case sl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case rl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ol:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ll:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ul:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case fl:case dl:case pl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ml:case gl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ra:case xl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zp(i){switch(i){case Cn:case nh:return{byteLength:1,components:1};case hr:case ih:case _i:return{byteLength:2,components:1};case Oo:case Bo:return{byteLength:2,components:4};case ti:case Fo:case ni:return{byteLength:4,components:1};case sh:case rh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"184"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="184");function Ff(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Gp(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],v=u[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let v=u[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Hp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wp=`#ifdef USE_ALPHAHASH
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
#endif`,Xp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Jp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$p=`#ifdef USE_BATCHING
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
#endif`,Kp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,em=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nm=`#ifdef USE_IRIDESCENCE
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
#endif`,im=`#ifdef USE_BUMPMAP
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
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,fm=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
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
} // validated`,dm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,pm=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,mm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_m=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vm="gl_FragColor = linearToOutputTexel( gl_FragColor );",ym=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,bm=`#ifdef USE_ENVMAP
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
#endif`,Tm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Am=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Em=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Im=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Pm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,Um=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Fm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,Vm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Gm=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Hm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Wm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xm=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$m=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Km=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jm=`#if defined( USE_POINTS_UV )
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
#endif`,e0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,t0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,i0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,s0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r0=`#ifdef USE_MORPHTARGETS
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
#endif`,a0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,l0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,c0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,f0=`#ifdef USE_NORMALMAP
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
#endif`,d0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,m0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,v0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,y0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,S0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,b0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,E0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,w0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,C0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
}`,R0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I0=`#ifdef USE_SKINNING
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
#endif`,P0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L0=`#ifdef USE_SKINNING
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
#endif`,D0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,U0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,F0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,O0=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,B0=`#ifdef USE_TRANSMISSION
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
#endif`,k0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,H0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,W0=`uniform sampler2D t2D;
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
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y0=`#include <common>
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
}`,J0=`#if DEPTH_PACKING == 3200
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
}`,$0=`#define DISTANCE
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
}`,K0=`#define DISTANCE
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
void main () {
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
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,eg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tg=`uniform float scale;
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
}`,ng=`uniform vec3 diffuse;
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
}`,ig=`#include <common>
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
}`,sg=`uniform vec3 diffuse;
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
}`,rg=`#define LAMBERT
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
}`,ag=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,og=`#define MATCAP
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
}`,lg=`#define MATCAP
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
}`,cg=`#define NORMAL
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
}`,hg=`#define NORMAL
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
}`,ug=`#define PHONG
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
}`,fg=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,dg=`#define STANDARD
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
}`,pg=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <cube_uv_reflection_fragment>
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
}`,mg=`#define TOON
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
}`,gg=`#define TOON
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
}`,xg=`uniform float size;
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
}`,_g=`uniform vec3 diffuse;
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
}`,vg=`#include <common>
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
}`,yg=`uniform vec3 color;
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
}`,Mg=`uniform float rotation;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:Hp,alphahash_pars_fragment:Wp,alphamap_fragment:Xp,alphamap_pars_fragment:Qp,alphatest_fragment:qp,alphatest_pars_fragment:Zp,aomap_fragment:Yp,aomap_pars_fragment:Jp,batching_pars_vertex:$p,batching_vertex:Kp,begin_vertex:jp,beginnormal_vertex:em,bsdfs:tm,iridescence_fragment:nm,bumpmap_pars_fragment:im,clipping_planes_fragment:sm,clipping_planes_pars_fragment:rm,clipping_planes_pars_vertex:am,clipping_planes_vertex:om,color_fragment:lm,color_pars_fragment:cm,color_pars_vertex:hm,color_vertex:um,common:fm,cube_uv_reflection_fragment:dm,defaultnormal_vertex:pm,displacementmap_pars_vertex:mm,displacementmap_vertex:gm,emissivemap_fragment:xm,emissivemap_pars_fragment:_m,colorspace_fragment:vm,colorspace_pars_fragment:ym,envmap_fragment:Mm,envmap_common_pars_fragment:Sm,envmap_pars_fragment:bm,envmap_pars_vertex:Tm,envmap_physical_pars_fragment:Um,envmap_vertex:Am,fog_vertex:Em,fog_pars_vertex:wm,fog_fragment:Cm,fog_pars_fragment:Rm,gradientmap_pars_fragment:Im,lightmap_pars_fragment:Pm,lights_lambert_fragment:Lm,lights_lambert_pars_fragment:Dm,lights_pars_begin:Nm,lights_toon_fragment:Fm,lights_toon_pars_fragment:Om,lights_phong_fragment:Bm,lights_phong_pars_fragment:km,lights_physical_fragment:zm,lights_physical_pars_fragment:Vm,lights_fragment_begin:Gm,lights_fragment_maps:Hm,lights_fragment_end:Wm,lightprobes_pars_fragment:Xm,logdepthbuf_fragment:Qm,logdepthbuf_pars_fragment:qm,logdepthbuf_pars_vertex:Zm,logdepthbuf_vertex:Ym,map_fragment:Jm,map_pars_fragment:$m,map_particle_fragment:Km,map_particle_pars_fragment:jm,metalnessmap_fragment:e0,metalnessmap_pars_fragment:t0,morphinstance_vertex:n0,morphcolor_vertex:i0,morphnormal_vertex:s0,morphtarget_pars_vertex:r0,morphtarget_vertex:a0,normal_fragment_begin:o0,normal_fragment_maps:l0,normal_pars_fragment:c0,normal_pars_vertex:h0,normal_vertex:u0,normalmap_pars_fragment:f0,clearcoat_normal_fragment_begin:d0,clearcoat_normal_fragment_maps:p0,clearcoat_pars_fragment:m0,iridescence_pars_fragment:g0,opaque_fragment:x0,packing:_0,premultiplied_alpha_fragment:v0,project_vertex:y0,dithering_fragment:M0,dithering_pars_fragment:S0,roughnessmap_fragment:b0,roughnessmap_pars_fragment:T0,shadowmap_pars_fragment:A0,shadowmap_pars_vertex:E0,shadowmap_vertex:w0,shadowmask_pars_fragment:C0,skinbase_vertex:R0,skinning_pars_vertex:I0,skinning_vertex:P0,skinnormal_vertex:L0,specularmap_fragment:D0,specularmap_pars_fragment:N0,tonemapping_fragment:U0,tonemapping_pars_fragment:F0,transmission_fragment:O0,transmission_pars_fragment:B0,uv_pars_fragment:k0,uv_pars_vertex:z0,uv_vertex:V0,worldpos_vertex:G0,background_vert:H0,background_frag:W0,backgroundCube_vert:X0,backgroundCube_frag:Q0,cube_vert:q0,cube_frag:Z0,depth_vert:Y0,depth_frag:J0,distance_vert:$0,distance_frag:K0,equirect_vert:j0,equirect_frag:eg,linedashed_vert:tg,linedashed_frag:ng,meshbasic_vert:ig,meshbasic_frag:sg,meshlambert_vert:rg,meshlambert_frag:ag,meshmatcap_vert:og,meshmatcap_frag:lg,meshnormal_vert:cg,meshnormal_frag:hg,meshphong_vert:ug,meshphong_frag:fg,meshphysical_vert:dg,meshphysical_frag:pg,meshtoon_vert:mg,meshtoon_frag:gg,points_vert:xg,points_frag:_g,shadow_vert:vg,shadow_frag:yg,sprite_vert:Mg,sprite_frag:Sg},we={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new H},probesMax:{value:new H},probesResolution:{value:new H}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},yi={basic:{uniforms:un([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:un([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new yt(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:un([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:un([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:un([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new yt(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:un([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:un([we.points,we.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:un([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:un([we.common,we.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:un([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:un([we.sprite,we.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:un([we.common,we.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:un([we.lights,we.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};yi.physical={uniforms:un([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var Ml={r:0,b:0,g:0},bg=new Bt,Of=new lt;Of.set(-1,0,0,0,1,0,0,0,1);function Tg(i,e,t,n,s,r){let a=new yt(0),o=s===!0?0:1,l,c,h=null,u=0,f=null;function d(S){let T=S.isScene===!0?S.background:null;if(T&&T.isTexture){let A=S.backgroundBlurriness>0;T=e.get(T,A)}return T}function m(S){let T=!1,A=d(S);A===null?p(a,o):A&&A.isColor&&(p(A,1),T=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?t.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(S,T){let A=d(T);A&&(A.isCubeTexture||A.mapping===Kr)?(c===void 0&&(c=new Vt(new Hn(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:Rs(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,E,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=A,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(bg.makeRotationFromEuler(T.backgroundRotation)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Of),c.material.toneMapped=xt.getTransfer(A.colorSpace)!==wt,(h!==A||u!==A.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=A,u=A.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Vt(new Fi(2,2),new On({name:"BackgroundMaterial",uniforms:Rs(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=xt.getTransfer(A.colorSpace)!==wt,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||u!==A.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=A,u=A.version,f=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,T){S.getRGB(Ml,fh(i)),t.buffers.color.setClear(Ml.r,Ml.g,Ml.b,T,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,T=1){a.set(S),o=T,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,p(a,o)},render:m,addToRenderList:v,dispose:g}}function Ag(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(w,V,W,X,U){let k=!1,D=u(w,X,W,V);r!==D&&(r=D,c(r.object)),k=d(w,X,W,U),k&&m(w,X,W,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,A(w,V,W,X),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function u(w,V,W,X){let U=X.wireframe===!0,k=n[V.id];k===void 0&&(k={},n[V.id]=k);let D=w.isInstancedMesh===!0?w.id:0,J=k[D];J===void 0&&(J={},k[D]=J);let ne=J[W.id];ne===void 0&&(ne={},J[W.id]=ne);let ue=ne[U];return ue===void 0&&(ue=f(l()),ne[U]=ue),ue}function f(w){let V=[],W=[],X=[];for(let U=0;U<t;U++)V[U]=0,W[U]=0,X[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:W,attributeDivisors:X,object:w,attributes:{},index:null}}function d(w,V,W,X){let U=r.attributes,k=V.attributes,D=0,J=W.getAttributes();for(let ne in J)if(J[ne].location>=0){let fe=U[ne],Te=k[ne];if(Te===void 0&&(ne==="instanceMatrix"&&w.instanceMatrix&&(Te=w.instanceMatrix),ne==="instanceColor"&&w.instanceColor&&(Te=w.instanceColor)),fe===void 0||fe.attribute!==Te||Te&&fe.data!==Te.data)return!0;D++}return r.attributesNum!==D||r.index!==X}function m(w,V,W,X){let U={},k=V.attributes,D=0,J=W.getAttributes();for(let ne in J)if(J[ne].location>=0){let fe=k[ne];fe===void 0&&(ne==="instanceMatrix"&&w.instanceMatrix&&(fe=w.instanceMatrix),ne==="instanceColor"&&w.instanceColor&&(fe=w.instanceColor));let Te={};Te.attribute=fe,fe&&fe.data&&(Te.data=fe.data),U[ne]=Te,D++}r.attributes=U,r.attributesNum=D,r.index=X}function v(){let w=r.newAttributes;for(let V=0,W=w.length;V<W;V++)w[V]=0}function p(w){g(w,0)}function g(w,V){let W=r.newAttributes,X=r.enabledAttributes,U=r.attributeDivisors;W[w]=1,X[w]===0&&(i.enableVertexAttribArray(w),X[w]=1),U[w]!==V&&(i.vertexAttribDivisor(w,V),U[w]=V)}function S(){let w=r.newAttributes,V=r.enabledAttributes;for(let W=0,X=V.length;W<X;W++)V[W]!==w[W]&&(i.disableVertexAttribArray(W),V[W]=0)}function T(w,V,W,X,U,k,D){D===!0?i.vertexAttribIPointer(w,V,W,U,k):i.vertexAttribPointer(w,V,W,X,U,k)}function A(w,V,W,X){v();let U=X.attributes,k=W.getAttributes(),D=V.defaultAttributeValues;for(let J in k){let ne=k[J];if(ne.location>=0){let ue=U[J];if(ue===void 0&&(J==="instanceMatrix"&&w.instanceMatrix&&(ue=w.instanceMatrix),J==="instanceColor"&&w.instanceColor&&(ue=w.instanceColor)),ue!==void 0){let fe=ue.normalized,Te=ue.itemSize,We=e.get(ue);if(We===void 0)continue;let rt=We.buffer,Qe=We.type,ee=We.bytesPerElement,ve=Qe===i.INT||Qe===i.UNSIGNED_INT||ue.gpuType===Fo;if(ue.isInterleavedBufferAttribute){let ce=ue.data,Re=ce.stride,ke=ue.offset;if(ce.isInstancedInterleavedBuffer){for(let Ye=0;Ye<ne.locationSize;Ye++)g(ne.location+Ye,ce.meshPerAttribute);w.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Ye=0;Ye<ne.locationSize;Ye++)p(ne.location+Ye);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let Ye=0;Ye<ne.locationSize;Ye++)T(ne.location+Ye,Te/ne.locationSize,Qe,fe,Re*ee,(ke+Te/ne.locationSize*Ye)*ee,ve)}else{if(ue.isInstancedBufferAttribute){for(let ce=0;ce<ne.locationSize;ce++)g(ne.location+ce,ue.meshPerAttribute);w.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let ce=0;ce<ne.locationSize;ce++)p(ne.location+ce);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let ce=0;ce<ne.locationSize;ce++)T(ne.location+ce,Te/ne.locationSize,Qe,fe,Te*ee,Te/ne.locationSize*ce*ee,ve)}}else if(D!==void 0){let fe=D[J];if(fe!==void 0)switch(fe.length){case 2:i.vertexAttrib2fv(ne.location,fe);break;case 3:i.vertexAttrib3fv(ne.location,fe);break;case 4:i.vertexAttrib4fv(ne.location,fe);break;default:i.vertexAttrib1fv(ne.location,fe)}}}}S()}function P(){R();for(let w in n){let V=n[w];for(let W in V){let X=V[W];for(let U in X){let k=X[U];for(let D in k)h(k[D].object),delete k[D];delete X[U]}}delete n[w]}}function E(w){if(n[w.id]===void 0)return;let V=n[w.id];for(let W in V){let X=V[W];for(let U in X){let k=X[U];for(let D in k)h(k[D].object),delete k[D];delete X[U]}}delete n[w.id]}function F(w){for(let V in n){let W=n[V];for(let X in W){let U=W[X];if(U[w.id]===void 0)continue;let k=U[w.id];for(let D in k)h(k[D].object),delete k[D];delete U[w.id]}}}function y(w){for(let V in n){let W=n[V],X=w.isInstancedMesh===!0?w.id:0,U=W[X];if(U!==void 0){for(let k in U){let D=U[k];for(let J in D)h(D[J].object),delete D[J];delete U[k]}delete W[X],Object.keys(W).length===0&&delete n[V]}}}function R(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:I,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfObject:y,releaseStatesOfProgram:F,initAttributes:v,enableAttribute:p,disableUnusedAttributes:S}}function Eg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function wg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let F=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(F){return!(F!==Xn&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(F){let y=F===_i&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(F!==Cn&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==ni&&!y)}function l(F){if(F==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(nt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&f===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:A,maxSamples:P,samples:E}}function Cg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Gn,o=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let S=r?0:n,T=S*4,A=g.clippingState||null;l.value=A,A=h(m,f,T,d);for(let P=0;P!==T;++P)A[P]=t[P];g.clippingState=A,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=l.value,m!==!0||p===null){let g=d+v*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<g)&&(p=new Float32Array(g));for(let T=0,A=d;T!==v;++T,A+=4)a.copy(u[T]).applyMatrix4(S,o),a.normal.toArray(p,A),p[A+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var ls=4,pf=[.125,.215,.35,.446,.526,.582],Is=20,Rg=256,aa=new or,mf=new yt,gh=null,xh=0,_h=0,vh=!1,Ig=new H,bl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Ig}=r;gh=this._renderer.getRenderTarget(),xh=this._renderer.getActiveCubeFace(),_h=this._renderer.getActiveMipmapLevel(),vh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_f(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(gh,xh,_h),this._renderer.xr.enabled=vh,e.scissorTest=!1,dr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ss||e.mapping===Cs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),gh=this._renderer.getRenderTarget(),xh=this._renderer.getActiveCubeFace(),_h=this._renderer.getActiveMipmapLevel(),vh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Kt,minFilter:Kt,generateMipmaps:!1,type:_i,format:Xn,colorSpace:Ir,depthBuffer:!1},s=gf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gf(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Pg(r)),this._blurMaterial=Dg(r,e,t),this._ggxMaterial=Lg(r,e,t)}return s}_compileMaterial(e){let t=new Vt(new jn,e);this._renderer.compile(t,aa)}_sceneToCubeUV(e,t,n,s,r){let l=new hn(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(mf),u.toneMapping=ei,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Vt(new Hn,new Ts({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1})));let v=this._backgroundBox,p=v.material,g=!1,S=e.background;S?S.isColor&&(p.color.copy(S),e.background=null,g=!0):(p.color.copy(mf),g=!0);for(let T=0;T<6;T++){let A=T%3;A===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[T],r.y,r.z)):A===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[T]));let P=this._cubeSize;dr(s,A*P,T>2?P:0,P,P),u.setRenderTarget(s),g&&u.render(v,l),u.render(e,l)}u.toneMapping=d,u.autoClear=f,e.background=S}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ss||e.mapping===Cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_f()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;dr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,aa)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),f=0+c*1.25,d=u*f,{_lodMax:m}=this,v=this._sizeLods[n],p=3*v*(n>m-ls?n-m+ls:0),g=4*(this._cubeSize-v);l.envMap.value=e.texture,l.roughness.value=d,l.mipInt.value=m-t,dr(r,p,g,3*v,2*v),s.setRenderTarget(r),s.render(o,aa),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=m-n,dr(e,p,g,3*v,2*v),s.setRenderTarget(e),s.render(o,aa)}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&st("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[s];u.material=c;let f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Is-1),v=r/m,p=isFinite(r)?1+Math.floor(h*v):Is;p>Is&&nt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Is}`);let g=[],S=0;for(let F=0;F<Is;++F){let y=F/v,R=Math.exp(-y*y/2);g.push(R),F===0?S+=R:F<p&&(S+=2*R)}for(let F=0;F<g.length;F++)g[F]=g[F]/S;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=g,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:T}=this;f.dTheta.value=m,f.mipInt.value=T-n;let A=this._sizeLods[s],P=3*A*(s>T-ls?s-T+ls:0),E=4*(this._cubeSize-A);dr(t,P,E,3*A,2*A),l.setRenderTarget(t),l.render(u,aa)}};function Pg(i){let e=[],t=[],n=[],s=i,r=i-ls+1+pf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-ls?l=pf[a-i+ls-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,v=3,p=2,g=1,S=new Float32Array(v*m*d),T=new Float32Array(p*m*d),A=new Float32Array(g*m*d);for(let E=0;E<d;E++){let F=E%3*2/3-1,y=E>2?0:-1,R=[F,y,0,F+2/3,y,0,F+2/3,y+1,0,F,y,0,F+2/3,y+1,0,F,y+1,0];S.set(R,v*m*E),T.set(f,p*m*E);let I=[E,E,E,E,E,E];A.set(I,g*m*E)}let P=new jn;P.setAttribute("position",new Nn(S,v)),P.setAttribute("uv",new Nn(T,p)),P.setAttribute("faceIndex",new Nn(A,g)),n.push(new Vt(P,null)),s>ls&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function gf(i,e,t){let n=new Un(i,e,t);return n.texture.mapping=Kr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function dr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Lg(i,e,t){return new On({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Rg,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:El(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Dg(i,e,t){let n=new Float32Array(Is),s=new H(0,1,0);return new On({name:"SphericalGaussianBlur",defines:{n:Is,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:El(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function xf(){return new On({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:El(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function _f(){return new On({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:El(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function El(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var Tl=class extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Br(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Hn(5,5,5),r=new On({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:xi});r.uniforms.tEquirect.value=t;let a=new Vt(s,r),o=t.minFilter;return t.minFilter===rs&&(t.minFilter=Kt),new Po(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};function Ng(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Do||d===No)if(e.has(f)){let m=e.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let v=new Tl(m.height);return v.fromEquirectangularTexture(i,f),e.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture){let d=f.mapping,m=d===Do||d===No,v=d===ss||d===Cs;if(m||v){let p=t.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new bl(i)),p=m?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let S=f.image;return m&&S&&S.height>0||v&&S&&l(S)?(n===null&&(n=new bl(i)),p=m?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,d){return d===Do?f.mapping=ss:d===No&&(f.mapping=Cs),f}function l(f){let d=0,m=6;for(let v=0;v<m;v++)f[v]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Ug(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&io("WebGLRenderer: "+n+" extension not supported."),s}}}function Fg(i,e,t,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,m=u.attributes.position,v=0;if(m===void 0)return;if(d!==null){let S=d.array;v=d.version;for(let T=0,A=S.length;T<A;T+=3){let P=S[T+0],E=S[T+1],F=S[T+2];f.push(P,E,E,F,F,P)}}else{let S=m.array;v=m.version;for(let T=0,A=S.length/3-1;T<A;T+=3){let P=T+0,E=T+1,F=T+2;f.push(P,E,E,F,F,P)}}let p=new(m.count>=65535?Or:Fr)(f,1);p.version=v;let g=r.get(u);g&&e.remove(g),r.set(u,p)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Og(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let v=0;for(let p=0;p<d;p++)v+=f[p];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Bg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:st("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function kg(i,e,t){let n=new WeakMap,s=new kt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let R=function(){F.dispose(),n.delete(o),o.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],T=0;d===!0&&(T=1),m===!0&&(T=2),v===!0&&(T=3);let A=o.attributes.position.count*T,P=1;A>e.maxTextureSize&&(P=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let E=new Float32Array(A*P*4*u),F=new Dr(E,A,P,u);F.type=ni,F.needsUpdate=!0;let y=T*4;for(let I=0;I<u;I++){let w=p[I],V=g[I],W=S[I],X=A*P*4*I;for(let U=0;U<w.count;U++){let k=U*y;d===!0&&(s.fromBufferAttribute(w,U),E[X+k+0]=s.x,E[X+k+1]=s.y,E[X+k+2]=s.z,E[X+k+3]=0),m===!0&&(s.fromBufferAttribute(V,U),E[X+k+4]=s.x,E[X+k+5]=s.y,E[X+k+6]=s.z,E[X+k+7]=0),v===!0&&(s.fromBufferAttribute(W,U),E[X+k+8]=s.x,E[X+k+9]=s.y,E[X+k+10]=s.z,E[X+k+11]=W.itemSize===4?s.w:1)}}f={count:u,texture:F,size:new Ee(A,P)},n.set(o,f),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function zg(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Vg={[Zc]:"LINEAR_TONE_MAPPING",[Yc]:"REINHARD_TONE_MAPPING",[Jc]:"CINEON_TONE_MAPPING",[$c]:"ACES_FILMIC_TONE_MAPPING",[jc]:"AGX_TONE_MAPPING",[eh]:"NEUTRAL_TONE_MAPPING",[Kc]:"CUSTOM_TONE_MAPPING"};function Gg(i,e,t,n,s){let r=new Un(e,t,{type:i,depthBuffer:n,stencilBuffer:s,depthTexture:n?new Ui(e,t):void 0}),a=new Un(e,t,{type:_i,depthBuffer:!1,stencilBuffer:!1}),o=new jn;o.setAttribute("position",new wn([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new wn([0,2,0,0,2,0],2));let l=new _o({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Vt(o,l),h=new or(-1,1,1,-1,0,1),u=null,f=null,d=!1,m,v=null,p=[],g=!1;this.setSize=function(S,T){r.setSize(S,T),a.setSize(S,T);for(let A=0;A<p.length;A++){let P=p[A];P.setSize&&P.setSize(S,T)}},this.setEffects=function(S){p=S,g=p.length>0&&p[0].isRenderPass===!0;let T=r.width,A=r.height;for(let P=0;P<p.length;P++){let E=p[P];E.setSize&&E.setSize(T,A)}},this.begin=function(S,T){if(d||S.toneMapping===ei&&p.length===0)return!1;if(v=T,T!==null){let A=T.width,P=T.height;(r.width!==A||r.height!==P)&&this.setSize(A,P)}return g===!1&&S.setRenderTarget(r),m=S.toneMapping,S.toneMapping=ei,!0},this.hasRenderPass=function(){return g},this.end=function(S,T){S.toneMapping=m,d=!0;let A=r,P=a;for(let E=0;E<p.length;E++){let F=p[E];if(F.enabled!==!1&&(F.render(S,P,A,T),F.needsSwap!==!1)){let y=A;A=P,P=y}}if(u!==S.outputColorSpace||f!==S.toneMapping){u=S.outputColorSpace,f=S.toneMapping,l.defines={},xt.getTransfer(u)===wt&&(l.defines.SRGB_TRANSFER="");let E=Vg[f];E&&(l.defines[E]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=A.texture,S.setRenderTarget(v),S.render(c,h),v=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){r.depthTexture&&r.depthTexture.dispose(),r.dispose(),a.dispose(),o.dispose(),l.dispose()}}var Bf=new xn,Sh=new Ui(1,1),kf=new Dr,zf=new oo,Vf=new Br,vf=[],yf=[],Mf=new Float32Array(16),Sf=new Float32Array(9),bf=new Float32Array(4);function mr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=vf[s];if(r===void 0&&(r=new Float32Array(s),vf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function en(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function wl(i,e){let t=yf[e];t===void 0&&(t=new Int32Array(e),yf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Hg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2fv(this.addr,e),en(t,e)}}function Xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;i.uniform3fv(this.addr,e),en(t,e)}}function Qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4fv(this.addr,e),en(t,e)}}function qg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(jt(t,n))return;bf.set(n),i.uniformMatrix2fv(this.addr,!1,bf),en(t,n)}}function Zg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(jt(t,n))return;Sf.set(n),i.uniformMatrix3fv(this.addr,!1,Sf),en(t,n)}}function Yg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(jt(t,n))return;Mf.set(n),i.uniformMatrix4fv(this.addr,!1,Mf),en(t,n)}}function Jg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function $g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2iv(this.addr,e),en(t,e)}}function Kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3iv(this.addr,e),en(t,e)}}function jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4iv(this.addr,e),en(t,e)}}function e1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function t1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2uiv(this.addr,e),en(t,e)}}function n1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3uiv(this.addr,e),en(t,e)}}function i1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4uiv(this.addr,e),en(t,e)}}function s1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Sh.compareFunction=t.isReversedDepthBuffer()?yl:vl,r=Sh):r=Bf,t.setTexture2D(e||r,s)}function r1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||zf,s)}function a1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Vf,s)}function o1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||kf,s)}function l1(i){switch(i){case 5126:return Hg;case 35664:return Wg;case 35665:return Xg;case 35666:return Qg;case 35674:return qg;case 35675:return Zg;case 35676:return Yg;case 5124:case 35670:return Jg;case 35667:case 35671:return $g;case 35668:case 35672:return Kg;case 35669:case 35673:return jg;case 5125:return e1;case 36294:return t1;case 36295:return n1;case 36296:return i1;case 35678:case 36198:case 36298:case 36306:case 35682:return s1;case 35679:case 36299:case 36307:return r1;case 35680:case 36300:case 36308:case 36293:return a1;case 36289:case 36303:case 36311:case 36292:return o1}}function c1(i,e){i.uniform1fv(this.addr,e)}function h1(i,e){let t=mr(e,this.size,2);i.uniform2fv(this.addr,t)}function u1(i,e){let t=mr(e,this.size,3);i.uniform3fv(this.addr,t)}function f1(i,e){let t=mr(e,this.size,4);i.uniform4fv(this.addr,t)}function d1(i,e){let t=mr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function p1(i,e){let t=mr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function m1(i,e){let t=mr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function g1(i,e){i.uniform1iv(this.addr,e)}function x1(i,e){i.uniform2iv(this.addr,e)}function _1(i,e){i.uniform3iv(this.addr,e)}function v1(i,e){i.uniform4iv(this.addr,e)}function y1(i,e){i.uniform1uiv(this.addr,e)}function M1(i,e){i.uniform2uiv(this.addr,e)}function S1(i,e){i.uniform3uiv(this.addr,e)}function b1(i,e){i.uniform4uiv(this.addr,e)}function T1(i,e,t){let n=this.cache,s=e.length,r=wl(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Sh:a=Bf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function A1(i,e,t){let n=this.cache,s=e.length,r=wl(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||zf,r[a])}function E1(i,e,t){let n=this.cache,s=e.length,r=wl(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Vf,r[a])}function w1(i,e,t){let n=this.cache,s=e.length,r=wl(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||kf,r[a])}function C1(i){switch(i){case 5126:return c1;case 35664:return h1;case 35665:return u1;case 35666:return f1;case 35674:return d1;case 35675:return p1;case 35676:return m1;case 5124:case 35670:return g1;case 35667:case 35671:return x1;case 35668:case 35672:return _1;case 35669:case 35673:return v1;case 5125:return y1;case 36294:return M1;case 36295:return S1;case 36296:return b1;case 35678:case 36198:case 36298:case 36306:case 35682:return T1;case 35679:case 36299:case 36307:return A1;case 35680:case 36300:case 36308:case 36293:return E1;case 36289:case 36303:case 36311:case 36292:return w1}}var bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=l1(t.type)}},Th=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=C1(t.type)}},Ah=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},yh=/(\w+)(\])?(\[|\.)?/g;function Tf(i,e){i.seq.push(e),i.map[e.id]=e}function R1(i,e,t){let n=i.name,s=n.length;for(yh.lastIndex=0;;){let r=yh.exec(n),a=yh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Tf(t,c===void 0?new bh(o,i,e):new Th(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Ah(o),Tf(t,u)),t=u}}}var pr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);R1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Af(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var I1=37297,P1=0;function L1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ef=new lt;function D1(i){xt._getMatrix(Ef,xt.workingColorSpace,i);let e=`mat3( ${Ef.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(i)){case Pr:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function wf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+L1(i.getShaderSource(e),o)}else return r}function N1(i,e){let t=D1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var U1={[Zc]:"Linear",[Yc]:"Reinhard",[Jc]:"Cineon",[$c]:"ACESFilmic",[jc]:"AgX",[eh]:"Neutral",[Kc]:"Custom"};function F1(i,e){let t=U1[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Sl=new H;function O1(){xt.getLuminanceCoefficients(Sl);let i=Sl.x.toFixed(4),e=Sl.y.toFixed(4),t=Sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(la).join(`
`)}function k1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function z1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function la(i){return i!==""}function Cf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Rf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var V1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eh(i){return i.replace(V1,H1)}var G1=new Map;function H1(i,e){let t=ft[e];if(t===void 0){let n=G1.get(e);if(n!==void 0)t=ft[n],nt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Eh(t)}var W1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function If(i){return i.replace(W1,X1)}function X1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Q1={[ws]:"SHADOWMAP_TYPE_PCF",[cr]:"SHADOWMAP_TYPE_VSM"};function q1(i){return Q1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Z1={[ss]:"ENVMAP_TYPE_CUBE",[Cs]:"ENVMAP_TYPE_CUBE",[Kr]:"ENVMAP_TYPE_CUBE_UV"};function Y1(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Z1[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var J1={[Cs]:"ENVMAP_MODE_REFRACTION"};function $1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":J1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var K1={[qc]:"ENVMAP_BLENDING_MULTIPLY",[Xu]:"ENVMAP_BLENDING_MIX",[Qu]:"ENVMAP_BLENDING_ADD"};function j1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":K1[i.combine]||"ENVMAP_BLENDING_NONE"}function ex(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function tx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=q1(t),c=Y1(t),h=$1(t),u=j1(t),f=ex(t),d=B1(t),m=k1(r),v=s.createProgram(),p,g,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(la).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(la).join(`
`),g.length>0&&(g+=`
`)):(p=[Pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(la).join(`
`),g=[Pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ei?"#define TONE_MAPPING":"",t.toneMapping!==ei?ft.tonemapping_pars_fragment:"",t.toneMapping!==ei?F1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,N1("linearToOutputTexel",t.outputColorSpace),O1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(la).join(`
`)),a=Eh(a),a=Cf(a,t),a=Rf(a,t),o=Eh(o),o=Cf(o,t),o=Rf(o,t),a=If(a),o=If(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",t.glslVersion===ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let T=S+p+a,A=S+g+o,P=Af(s,s.VERTEX_SHADER,T),E=Af(s,s.FRAGMENT_SHADER,A);s.attachShader(v,P),s.attachShader(v,E),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function F(w){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(v)||"",W=s.getShaderInfoLog(P)||"",X=s.getShaderInfoLog(E)||"",U=V.trim(),k=W.trim(),D=X.trim(),J=!0,ne=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,P,E);else{let ue=wf(s,P,"vertex"),fe=wf(s,E,"fragment");st("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+U+`
`+ue+`
`+fe)}else U!==""?nt("WebGLProgram: Program Info Log:",U):(k===""||D==="")&&(ne=!1);ne&&(w.diagnostics={runnable:J,programLog:U,vertexShader:{log:k,prefix:p},fragmentShader:{log:D,prefix:g}})}s.deleteShader(P),s.deleteShader(E),y=new pr(s,v),R=z1(s,v)}let y;this.getUniforms=function(){return y===void 0&&F(this),y};let R;this.getAttributes=function(){return R===void 0&&F(this),R};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(v,I1)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=P1++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=E,this}var nx=0,wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ch(e),t.set(e,n)),n}},Ch=class{constructor(e){this.id=nx++,this.code=e,this.usedTimes=0}};function ix(i){return i===os||i===sa||i===ra}function sx(i,e,t,n,s,r){let a=new Nr,o=new wh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f=n.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return l.add(y),y===0?"uv":`uv${y}`}function v(y,R,I,w,V,W){let X=w.fog,U=V.geometry,k=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?w.environment:null,D=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,J=e.get(y.envMap||k,D),ne=J&&J.mapping===Kr?J.image.height:null,ue=d[y.type];y.precision!==null&&(f=n.getMaxPrecision(y.precision),f!==y.precision&&nt("WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let fe=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Te=fe!==void 0?fe.length:0,We=0;U.morphAttributes.position!==void 0&&(We=1),U.morphAttributes.normal!==void 0&&(We=2),U.morphAttributes.color!==void 0&&(We=3);let rt,Qe,ee,ve;if(ue){let ct=yi[ue];rt=ct.vertexShader,Qe=ct.fragmentShader}else rt=y.vertexShader,Qe=y.fragmentShader,o.update(y),ee=o.getVertexShaderID(y),ve=o.getFragmentShaderID(y);let ce=i.getRenderTarget(),Re=i.state.buffers.depth.getReversed(),ke=V.isInstancedMesh===!0,Ye=V.isBatchedMesh===!0,gt=!!y.map,it=!!y.matcap,re=!!J,he=!!y.aoMap,oe=!!y.lightMap,Se=!!y.bumpMap,_e=!!y.normalMap,et=!!y.displacementMap,L=!!y.emissiveMap,at=!!y.metalnessMap,Ve=!!y.roughnessMap,tt=y.anisotropy>0,ge=y.clearcoat>0,vt=y.dispersion>0,b=y.iridescence>0,x=y.sheen>0,N=y.transmission>0,$=tt&&!!y.anisotropyMap,se=ge&&!!y.clearcoatMap,le=ge&&!!y.clearcoatNormalMap,pe=ge&&!!y.clearcoatRoughnessMap,j=b&&!!y.iridescenceMap,ie=b&&!!y.iridescenceThicknessMap,Ae=x&&!!y.sheenColorMap,Le=x&&!!y.sheenRoughnessMap,ye=!!y.specularMap,ae=!!y.specularColorMap,Ue=!!y.specularIntensityMap,Ke=N&&!!y.transmissionMap,ut=N&&!!y.thicknessMap,O=!!y.gradientMap,Me=!!y.alphaMap,te=y.alphaTest>0,De=!!y.alphaHash,be=!!y.extensions,de=ei;y.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(de=i.toneMapping);let Xe={shaderID:ue,shaderType:y.type,shaderName:y.name,vertexShader:rt,fragmentShader:Qe,defines:y.defines,customVertexShaderID:ee,customFragmentShaderID:ve,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Ye,batchingColor:Ye&&V._colorsTexture!==null,instancing:ke,instancingColor:ke&&V.instanceColor!==null,instancingMorph:ke&&V.morphTexture!==null,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:gt,matcap:it,envMap:re,envMapMode:re&&J.mapping,envMapCubeUVHeight:ne,aoMap:he,lightMap:oe,bumpMap:Se,normalMap:_e,displacementMap:et,emissiveMap:L,normalMapObjectSpace:_e&&y.normalMapType===Yu,normalMapTangentSpace:_e&&y.normalMapType===_l,packedNormalMap:_e&&y.normalMapType===_l&&ix(y.normalMap.format),metalnessMap:at,roughnessMap:Ve,anisotropy:tt,anisotropyMap:$,clearcoat:ge,clearcoatMap:se,clearcoatNormalMap:le,clearcoatRoughnessMap:pe,dispersion:vt,iridescence:b,iridescenceMap:j,iridescenceThicknessMap:ie,sheen:x,sheenColorMap:Ae,sheenRoughnessMap:Le,specularMap:ye,specularColorMap:ae,specularIntensityMap:Ue,transmission:N,transmissionMap:Ke,thicknessMap:ut,gradientMap:O,opaque:y.transparent===!1&&y.blending===Ss&&y.alphaToCoverage===!1,alphaMap:Me,alphaTest:te,alphaHash:De,combine:y.combine,mapUv:gt&&m(y.map.channel),aoMapUv:he&&m(y.aoMap.channel),lightMapUv:oe&&m(y.lightMap.channel),bumpMapUv:Se&&m(y.bumpMap.channel),normalMapUv:_e&&m(y.normalMap.channel),displacementMapUv:et&&m(y.displacementMap.channel),emissiveMapUv:L&&m(y.emissiveMap.channel),metalnessMapUv:at&&m(y.metalnessMap.channel),roughnessMapUv:Ve&&m(y.roughnessMap.channel),anisotropyMapUv:$&&m(y.anisotropyMap.channel),clearcoatMapUv:se&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:le&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&m(y.clearcoatRoughnessMap.channel),iridescenceMapUv:j&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:Le&&m(y.sheenRoughnessMap.channel),specularMapUv:ye&&m(y.specularMap.channel),specularColorMapUv:ae&&m(y.specularColorMap.channel),specularIntensityMapUv:Ue&&m(y.specularIntensityMap.channel),transmissionMapUv:Ke&&m(y.transmissionMap.channel),thicknessMapUv:ut&&m(y.thicknessMap.channel),alphaMapUv:Me&&m(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(_e||tt),vertexNormals:!!U.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!U.attributes.uv&&(gt||Me),fog:!!X,useFog:y.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||U.attributes.normal===void 0&&_e===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Re,skinning:V.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:We,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:W.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:gt&&y.map.isVideoTexture===!0&&xt.getTransfer(y.map.colorSpace)===wt,decodeVideoTextureEmissive:L&&y.emissiveMap.isVideoTexture===!0&&xt.getTransfer(y.emissiveMap.colorSpace)===wt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Wn,flipSided:y.side===vn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:be&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&y.extensions.multiDraw===!0||Ye)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function p(y){let R=[];if(y.shaderID?R.push(y.shaderID):(R.push(y.customVertexShaderID),R.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)R.push(I),R.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(g(R,y),S(R,y),R.push(i.outputColorSpace)),R.push(y.customProgramCacheKey),R.join()}function g(y,R){y.push(R.precision),y.push(R.outputColorSpace),y.push(R.envMapMode),y.push(R.envMapCubeUVHeight),y.push(R.mapUv),y.push(R.alphaMapUv),y.push(R.lightMapUv),y.push(R.aoMapUv),y.push(R.bumpMapUv),y.push(R.normalMapUv),y.push(R.displacementMapUv),y.push(R.emissiveMapUv),y.push(R.metalnessMapUv),y.push(R.roughnessMapUv),y.push(R.anisotropyMapUv),y.push(R.clearcoatMapUv),y.push(R.clearcoatNormalMapUv),y.push(R.clearcoatRoughnessMapUv),y.push(R.iridescenceMapUv),y.push(R.iridescenceThicknessMapUv),y.push(R.sheenColorMapUv),y.push(R.sheenRoughnessMapUv),y.push(R.specularMapUv),y.push(R.specularColorMapUv),y.push(R.specularIntensityMapUv),y.push(R.transmissionMapUv),y.push(R.thicknessMapUv),y.push(R.combine),y.push(R.fogExp2),y.push(R.sizeAttenuation),y.push(R.morphTargetsCount),y.push(R.morphAttributeCount),y.push(R.numDirLights),y.push(R.numPointLights),y.push(R.numSpotLights),y.push(R.numSpotLightMaps),y.push(R.numHemiLights),y.push(R.numRectAreaLights),y.push(R.numDirLightShadows),y.push(R.numPointLightShadows),y.push(R.numSpotLightShadows),y.push(R.numSpotLightShadowsWithMaps),y.push(R.numLightProbes),y.push(R.shadowMapType),y.push(R.toneMapping),y.push(R.numClippingPlanes),y.push(R.numClipIntersection),y.push(R.depthPacking)}function S(y,R){a.disableAll(),R.instancing&&a.enable(0),R.instancingColor&&a.enable(1),R.instancingMorph&&a.enable(2),R.matcap&&a.enable(3),R.envMap&&a.enable(4),R.normalMapObjectSpace&&a.enable(5),R.normalMapTangentSpace&&a.enable(6),R.clearcoat&&a.enable(7),R.iridescence&&a.enable(8),R.alphaTest&&a.enable(9),R.vertexColors&&a.enable(10),R.vertexAlphas&&a.enable(11),R.vertexUv1s&&a.enable(12),R.vertexUv2s&&a.enable(13),R.vertexUv3s&&a.enable(14),R.vertexTangents&&a.enable(15),R.anisotropy&&a.enable(16),R.alphaHash&&a.enable(17),R.batching&&a.enable(18),R.dispersion&&a.enable(19),R.batchingColor&&a.enable(20),R.gradientMap&&a.enable(21),R.packedNormalMap&&a.enable(22),R.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.reversedDepthBuffer&&a.enable(4),R.skinning&&a.enable(5),R.morphTargets&&a.enable(6),R.morphNormals&&a.enable(7),R.morphColors&&a.enable(8),R.premultipliedAlpha&&a.enable(9),R.shadowMapEnabled&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.decodeVideoTextureEmissive&&a.enable(20),R.alphaToCoverage&&a.enable(21),R.numLightProbeGrids>0&&a.enable(22),y.push(a.mask)}function T(y){let R=d[y.type],I;if(R){let w=yi[R];I=ff.clone(w.uniforms)}else I=y.uniforms;return I}function A(y,R){let I=h.get(R);return I!==void 0?++I.usedTimes:(I=new tx(i,R,y,s),c.push(I),h.set(R,I)),I}function P(y){if(--y.usedTimes===0){let R=c.indexOf(y);c[R]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function E(y){o.remove(y)}function F(){o.dispose()}return{getParameters:v,getProgramCacheKey:p,getUniforms:T,acquireProgram:A,releaseProgram:P,releaseShaderCache:E,programs:c,dispose:F}}function rx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ax(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Lf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Df(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,m,v,p,g){let S=i[e];return S===void 0?(S={id:f.id,object:f,geometry:d,material:m,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:p,group:g},i[e]=S):(S.id=f.id,S.object=f,S.geometry=d,S.material=m,S.materialVariant=a(f),S.groupOrder=v,S.renderOrder=f.renderOrder,S.z=p,S.group=g),e++,S}function l(f,d,m,v,p,g){let S=o(f,d,m,v,p,g);m.transmission>0?n.push(S):m.transparent===!0?s.push(S):t.push(S)}function c(f,d,m,v,p,g){let S=o(f,d,m,v,p,g);m.transmission>0?n.unshift(S):m.transparent===!0?s.unshift(S):t.unshift(S)}function h(f,d){t.length>1&&t.sort(f||ax),n.length>1&&n.sort(d||Lf),s.length>1&&s.sort(d||Lf)}function u(){for(let f=e,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function ox(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Df,i.set(n,[a])):s>=r.length?(a=new Df,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function lx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new yt};break;case"SpotLight":t={position:new H,direction:new H,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new yt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":t={color:new yt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function cx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var hx=0;function ux(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function fx(i){let e=new lx,t=cx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);let s=new H,r=new Bt,a=new Bt;function o(c){let h=0,u=0,f=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let d=0,m=0,v=0,p=0,g=0,S=0,T=0,A=0,P=0,E=0,F=0;c.sort(ux);for(let R=0,I=c.length;R<I;R++){let w=c[R],V=w.color,W=w.intensity,X=w.distance,U=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===os?U=w.shadow.map.texture:U=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)h+=V.r*W,u+=V.g*W,f+=V.b*W;else if(w.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(w.sh.coefficients[k],W);F++}else if(w.isDirectionalLight){let k=e.get(w);if(k.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let D=w.shadow,J=t.get(w);J.shadowIntensity=D.intensity,J.shadowBias=D.bias,J.shadowNormalBias=D.normalBias,J.shadowRadius=D.radius,J.shadowMapSize=D.mapSize,n.directionalShadow[d]=J,n.directionalShadowMap[d]=U,n.directionalShadowMatrix[d]=w.shadow.matrix,S++}n.directional[d]=k,d++}else if(w.isSpotLight){let k=e.get(w);k.position.setFromMatrixPosition(w.matrixWorld),k.color.copy(V).multiplyScalar(W),k.distance=X,k.coneCos=Math.cos(w.angle),k.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),k.decay=w.decay,n.spot[v]=k;let D=w.shadow;if(w.map&&(n.spotLightMap[P]=w.map,P++,D.updateMatrices(w),w.castShadow&&E++),n.spotLightMatrix[v]=D.matrix,w.castShadow){let J=t.get(w);J.shadowIntensity=D.intensity,J.shadowBias=D.bias,J.shadowNormalBias=D.normalBias,J.shadowRadius=D.radius,J.shadowMapSize=D.mapSize,n.spotShadow[v]=J,n.spotShadowMap[v]=U,A++}v++}else if(w.isRectAreaLight){let k=e.get(w);k.color.copy(V).multiplyScalar(W),k.halfWidth.set(w.width*.5,0,0),k.halfHeight.set(0,w.height*.5,0),n.rectArea[p]=k,p++}else if(w.isPointLight){let k=e.get(w);if(k.color.copy(w.color).multiplyScalar(w.intensity),k.distance=w.distance,k.decay=w.decay,w.castShadow){let D=w.shadow,J=t.get(w);J.shadowIntensity=D.intensity,J.shadowBias=D.bias,J.shadowNormalBias=D.normalBias,J.shadowRadius=D.radius,J.shadowMapSize=D.mapSize,J.shadowCameraNear=D.camera.near,J.shadowCameraFar=D.camera.far,n.pointShadow[m]=J,n.pointShadowMap[m]=U,n.pointShadowMatrix[m]=w.shadow.matrix,T++}n.point[m]=k,m++}else if(w.isHemisphereLight){let k=e.get(w);k.skyColor.copy(w.color).multiplyScalar(W),k.groundColor.copy(w.groundColor).multiplyScalar(W),n.hemi[g]=k,g++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let y=n.hash;(y.directionalLength!==d||y.pointLength!==m||y.spotLength!==v||y.rectAreaLength!==p||y.hemiLength!==g||y.numDirectionalShadows!==S||y.numPointShadows!==T||y.numSpotShadows!==A||y.numSpotMaps!==P||y.numLightProbes!==F)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=p,n.point.length=m,n.hemi.length=g,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=A,n.spotShadowMap.length=A,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=A+P-E,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=F,y.directionalLength=d,y.pointLength=m,y.spotLength=v,y.rectAreaLength=p,y.hemiLength=g,y.numDirectionalShadows=S,y.numPointShadows=T,y.numSpotShadows=A,y.numSpotMaps=P,y.numLightProbes=F,n.version=hx++)}function l(c,h){let u=0,f=0,d=0,m=0,v=0,p=h.matrixWorldInverse;for(let g=0,S=c.length;g<S;g++){let T=c[g];if(T.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),u++}else if(T.isSpotLight){let A=n.spot[d];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),d++}else if(T.isRectAreaLight){let A=n.rectArea[m];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(T.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(T.width*.5,0,0),A.halfHeight.set(0,T.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),m++}else if(T.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(p),f++}else if(T.isHemisphereLight){let A=n.hemi[v];A.direction.setFromMatrixPosition(T.matrixWorld),A.direction.transformDirection(p),v++}}}return{setup:o,setupView:l,state:n}}function Nf(i){let e=new fx(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function a(f){t.push(f)}function o(f){n.push(f)}function l(f){s.push(f)}function c(){e.setup(t)}function h(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function dx(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Nf(i),e.set(s,[o])):r>=a.length?(o=new Nf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var px=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mx=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,gx=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],xx=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Uf=new Bt,oa=new H,Mh=new H;function _x(i,e,t){let n=new ir,s=new Ee,r=new Ee,a=new kt,o=new vo,l=new yo,c={},h=t.maxTextureSize,u={[Di]:vn,[vn]:Di,[Wn]:Wn},f=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:px,fragmentShader:mx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new jn;m.setAttribute("position",new Nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Vt(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ws;let g=this.type;this.render=function(E,F,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===Eu&&(nt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=ws);let R=i.getRenderTarget(),I=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),V=i.state;V.setBlending(xi),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let W=g!==this.type;W&&F.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(U=>U.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,U=E.length;X<U;X++){let k=E[X],D=k.shadow;if(D===void 0){nt("WebGLShadowMap:",k,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let J=D.getFrameExtents();s.multiply(J),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,D.mapSize.y=r.y));let ne=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=ne,D.map===null||W===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===cr){if(k.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Un(s.x,s.y,{format:os,type:_i,minFilter:Kt,magFilter:Kt,generateMipmaps:!1}),D.map.texture.name=k.name+".shadowMap",D.map.depthTexture=new Ui(s.x,s.y,ni),D.map.depthTexture.name=k.name+".shadowMapDepth",D.map.depthTexture.format=fi,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=rn,D.map.depthTexture.magFilter=rn}else k.isPointLight?(D.map=new Tl(s.x),D.map.depthTexture=new ho(s.x,ti)):(D.map=new Un(s.x,s.y),D.map.depthTexture=new Ui(s.x,s.y,ti)),D.map.depthTexture.name=k.name+".shadowMap",D.map.depthTexture.format=fi,this.type===ws?(D.map.depthTexture.compareFunction=ne?yl:vl,D.map.depthTexture.minFilter=Kt,D.map.depthTexture.magFilter=Kt):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=rn,D.map.depthTexture.magFilter=rn);D.camera.updateProjectionMatrix()}let ue=D.map.isWebGLCubeRenderTarget?6:1;for(let fe=0;fe<ue;fe++){if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,fe),i.clear();else{fe===0&&(i.setRenderTarget(D.map),i.clear());let Te=D.getViewport(fe);a.set(r.x*Te.x,r.y*Te.y,r.x*Te.z,r.y*Te.w),V.viewport(a)}if(k.isPointLight){let Te=D.camera,We=D.matrix,rt=k.distance||Te.far;rt!==Te.far&&(Te.far=rt,Te.updateProjectionMatrix()),oa.setFromMatrixPosition(k.matrixWorld),Te.position.copy(oa),Mh.copy(Te.position),Mh.add(gx[fe]),Te.up.copy(xx[fe]),Te.lookAt(Mh),Te.updateMatrixWorld(),We.makeTranslation(-oa.x,-oa.y,-oa.z),Uf.multiplyMatrices(Te.projectionMatrix,Te.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Uf,Te.coordinateSystem,Te.reversedDepth)}else D.updateMatrices(k);n=D.getFrustum(),A(F,y,D.camera,k,this.type)}D.isPointLightShadow!==!0&&this.type===cr&&S(D,y),D.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(R,I,w)};function S(E,F){let y=e.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Un(s.x,s.y,{format:os,type:_i})),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(F,null,y,f,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(F,null,y,d,v,null)}function T(E,F,y,R){let I=null,w=y.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(w!==void 0)I=w;else if(I=y.isPointLight===!0?l:o,i.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0||F.alphaToCoverage===!0){let V=I.uuid,W=F.uuid,X=c[V];X===void 0&&(X={},c[V]=X);let U=X[W];U===void 0&&(U=I.clone(),X[W]=U,F.addEventListener("dispose",P)),I=U}if(I.visible=F.visible,I.wireframe=F.wireframe,R===cr?I.side=F.shadowSide!==null?F.shadowSide:F.side:I.side=F.shadowSide!==null?F.shadowSide:u[F.side],I.alphaMap=F.alphaMap,I.alphaTest=F.alphaToCoverage===!0?.5:F.alphaTest,I.map=F.map,I.clipShadows=F.clipShadows,I.clippingPlanes=F.clippingPlanes,I.clipIntersection=F.clipIntersection,I.displacementMap=F.displacementMap,I.displacementScale=F.displacementScale,I.displacementBias=F.displacementBias,I.wireframeLinewidth=F.wireframeLinewidth,I.linewidth=F.linewidth,y.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let V=i.properties.get(I);V.light=y}return I}function A(E,F,y,R,I){if(E.visible===!1)return;if(E.layers.test(F.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&I===cr)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,E.matrixWorld);let W=e.update(E),X=E.material;if(Array.isArray(X)){let U=W.groups;for(let k=0,D=U.length;k<D;k++){let J=U[k],ne=X[J.materialIndex];if(ne&&ne.visible){let ue=T(E,ne,R,I);E.onBeforeShadow(i,E,F,y,W,ue,J),i.renderBufferDirect(y,null,W,ue,E,J),E.onAfterShadow(i,E,F,y,W,ue,J)}}}else if(X.visible){let U=T(E,X,R,I);E.onBeforeShadow(i,E,F,y,W,U,null),i.renderBufferDirect(y,null,W,U,E,null),E.onAfterShadow(i,E,F,y,W,U,null)}}let V=E.children;for(let W=0,X=V.length;W<X;W++)A(V[W],F,y,R,I)}function P(E){E.target.removeEventListener("dispose",P);for(let y in c){let R=c[y],I=E.target.uuid;I in R&&(R[I].dispose(),delete R[I])}}}function vx(i,e){function t(){let O=!1,Me=new kt,te=null,De=new kt(0,0,0,0);return{setMask:function(be){te!==be&&!O&&(i.colorMask(be,be,be,be),te=be)},setLocked:function(be){O=be},setClear:function(be,de,Xe,ct,Gt){Gt===!0&&(be*=ct,de*=ct,Xe*=ct),Me.set(be,de,Xe,ct),De.equals(Me)===!1&&(i.clearColor(be,de,Xe,ct),De.copy(Me))},reset:function(){O=!1,te=null,De.set(-1,0,0,0)}}}function n(){let O=!1,Me=!1,te=null,De=null,be=null;return{setReversed:function(de){if(Me!==de){let Xe=e.get("EXT_clip_control");de?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),Me=de;let ct=be;be=null,this.setClear(ct)}},getReversed:function(){return Me},setTest:function(de){de?ce(i.DEPTH_TEST):Re(i.DEPTH_TEST)},setMask:function(de){te!==de&&!O&&(i.depthMask(de),te=de)},setFunc:function(de){if(Me&&(de=af[de]),De!==de){switch(de){case qa:i.depthFunc(i.NEVER);break;case Za:i.depthFunc(i.ALWAYS);break;case Ya:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case Ja:i.depthFunc(i.EQUAL);break;case $a:i.depthFunc(i.GEQUAL);break;case Ka:i.depthFunc(i.GREATER);break;case ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}De=de}},setLocked:function(de){O=de},setClear:function(de){be!==de&&(be=de,Me&&(de=1-de),i.clearDepth(de))},reset:function(){O=!1,te=null,De=null,be=null,Me=!1}}}function s(){let O=!1,Me=null,te=null,De=null,be=null,de=null,Xe=null,ct=null,Gt=null;return{setTest:function(Rt){O||(Rt?ce(i.STENCIL_TEST):Re(i.STENCIL_TEST))},setMask:function(Rt){Me!==Rt&&!O&&(i.stencilMask(Rt),Me=Rt)},setFunc:function(Rt,Ei,li){(te!==Rt||De!==Ei||be!==li)&&(i.stencilFunc(Rt,Ei,li),te=Rt,De=Ei,be=li)},setOp:function(Rt,Ei,li){(de!==Rt||Xe!==Ei||ct!==li)&&(i.stencilOp(Rt,Ei,li),de=Rt,Xe=Ei,ct=li)},setLocked:function(Rt){O=Rt},setClear:function(Rt){Gt!==Rt&&(i.clearStencil(Rt),Gt=Rt)},reset:function(){O=!1,Me=null,te=null,De=null,be=null,de=null,Xe=null,ct=null,Gt=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],v=null,p=!1,g=null,S=null,T=null,A=null,P=null,E=null,F=null,y=new yt(0,0,0),R=0,I=!1,w=null,V=null,W=null,X=null,U=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,J=0,ne=i.getParameter(i.VERSION);ne.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(ne)[1]),D=J>=1):ne.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),D=J>=2);let ue=null,fe={},Te=i.getParameter(i.SCISSOR_BOX),We=i.getParameter(i.VIEWPORT),rt=new kt().fromArray(Te),Qe=new kt().fromArray(We);function ee(O,Me,te,De){let be=new Uint8Array(4),de=i.createTexture();i.bindTexture(O,de),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<te;Xe++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(Me,0,i.RGBA,1,1,De,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(Me+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return de}let ve={};ve[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),ve[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ve[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(i.DEPTH_TEST),a.setFunc(bs),Se(!1),_e(Hc),ce(i.CULL_FACE),he(xi);function ce(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function Re(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function ke(O,Me){return f[O]!==Me?(i.bindFramebuffer(O,Me),f[O]=Me,O===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Me),O===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Me),!0):!1}function Ye(O,Me){let te=m,De=!1;if(O){te=d.get(Me),te===void 0&&(te=[],d.set(Me,te));let be=O.textures;if(te.length!==be.length||te[0]!==i.COLOR_ATTACHMENT0){for(let de=0,Xe=be.length;de<Xe;de++)te[de]=i.COLOR_ATTACHMENT0+de;te.length=be.length,De=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,De=!0);De&&i.drawBuffers(te)}function gt(O){return v!==O?(i.useProgram(O),v=O,!0):!1}let it={[Ki]:i.FUNC_ADD,[Cu]:i.FUNC_SUBTRACT,[Ru]:i.FUNC_REVERSE_SUBTRACT};it[Iu]=i.MIN,it[Pu]=i.MAX;let re={[Lu]:i.ZERO,[Du]:i.ONE,[Nu]:i.SRC_COLOR,[Xa]:i.SRC_ALPHA,[zu]:i.SRC_ALPHA_SATURATE,[Bu]:i.DST_COLOR,[Fu]:i.DST_ALPHA,[Uu]:i.ONE_MINUS_SRC_COLOR,[Qa]:i.ONE_MINUS_SRC_ALPHA,[ku]:i.ONE_MINUS_DST_COLOR,[Ou]:i.ONE_MINUS_DST_ALPHA,[Vu]:i.CONSTANT_COLOR,[Gu]:i.ONE_MINUS_CONSTANT_COLOR,[Hu]:i.CONSTANT_ALPHA,[Wu]:i.ONE_MINUS_CONSTANT_ALPHA};function he(O,Me,te,De,be,de,Xe,ct,Gt,Rt){if(O===xi){p===!0&&(Re(i.BLEND),p=!1);return}if(p===!1&&(ce(i.BLEND),p=!0),O!==wu){if(O!==g||Rt!==I){if((S!==Ki||P!==Ki)&&(i.blendEquation(i.FUNC_ADD),S=Ki,P=Ki),Rt)switch(O){case Ss:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wc:i.blendFunc(i.ONE,i.ONE);break;case Xc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:st("WebGLState: Invalid blending: ",O);break}else switch(O){case Ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xc:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qc:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",O);break}T=null,A=null,E=null,F=null,y.set(0,0,0),R=0,g=O,I=Rt}return}be=be||Me,de=de||te,Xe=Xe||De,(Me!==S||be!==P)&&(i.blendEquationSeparate(it[Me],it[be]),S=Me,P=be),(te!==T||De!==A||de!==E||Xe!==F)&&(i.blendFuncSeparate(re[te],re[De],re[de],re[Xe]),T=te,A=De,E=de,F=Xe),(ct.equals(y)===!1||Gt!==R)&&(i.blendColor(ct.r,ct.g,ct.b,Gt),y.copy(ct),R=Gt),g=O,I=!1}function oe(O,Me){O.side===Wn?Re(i.CULL_FACE):ce(i.CULL_FACE);let te=O.side===vn;Me&&(te=!te),Se(te),O.blending===Ss&&O.transparent===!1?he(xi):he(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let De=O.stencilWrite;o.setTest(De),De&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),L(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):Re(i.SAMPLE_ALPHA_TO_COVERAGE)}function Se(O){w!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),w=O)}function _e(O){O!==Tu?(ce(i.CULL_FACE),O!==V&&(O===Hc?i.cullFace(i.BACK):O===Au?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Re(i.CULL_FACE),V=O}function et(O){O!==W&&(D&&i.lineWidth(O),W=O)}function L(O,Me,te){O?(ce(i.POLYGON_OFFSET_FILL),(X!==Me||U!==te)&&(X=Me,U=te,a.getReversed()&&(Me=-Me),i.polygonOffset(Me,te))):Re(i.POLYGON_OFFSET_FILL)}function at(O){O?ce(i.SCISSOR_TEST):Re(i.SCISSOR_TEST)}function Ve(O){O===void 0&&(O=i.TEXTURE0+k-1),ue!==O&&(i.activeTexture(O),ue=O)}function tt(O,Me,te){te===void 0&&(ue===null?te=i.TEXTURE0+k-1:te=ue);let De=fe[te];De===void 0&&(De={type:void 0,texture:void 0},fe[te]=De),(De.type!==O||De.texture!==Me)&&(ue!==te&&(i.activeTexture(te),ue=te),i.bindTexture(O,Me||ve[O]),De.type=O,De.texture=Me)}function ge(){let O=fe[ue];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function vt(){try{i.compressedTexImage2D(...arguments)}catch(O){st("WebGLState:",O)}}function b(){try{i.compressedTexImage3D(...arguments)}catch(O){st("WebGLState:",O)}}function x(){try{i.texSubImage2D(...arguments)}catch(O){st("WebGLState:",O)}}function N(){try{i.texSubImage3D(...arguments)}catch(O){st("WebGLState:",O)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(O){st("WebGLState:",O)}}function se(){try{i.compressedTexSubImage3D(...arguments)}catch(O){st("WebGLState:",O)}}function le(){try{i.texStorage2D(...arguments)}catch(O){st("WebGLState:",O)}}function pe(){try{i.texStorage3D(...arguments)}catch(O){st("WebGLState:",O)}}function j(){try{i.texImage2D(...arguments)}catch(O){st("WebGLState:",O)}}function ie(){try{i.texImage3D(...arguments)}catch(O){st("WebGLState:",O)}}function Ae(O){return u[O]!==void 0?u[O]:i.getParameter(O)}function Le(O,Me){u[O]!==Me&&(i.pixelStorei(O,Me),u[O]=Me)}function ye(O){rt.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),rt.copy(O))}function ae(O){Qe.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Qe.copy(O))}function Ue(O,Me){let te=c.get(Me);te===void 0&&(te=new WeakMap,c.set(Me,te));let De=te.get(O);De===void 0&&(De=i.getUniformBlockIndex(Me,O.name),te.set(O,De))}function Ke(O,Me){let De=c.get(Me).get(O);l.get(Me)!==De&&(i.uniformBlockBinding(Me,De,O.__bindingPointIndex),l.set(Me,De))}function ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},ue=null,fe={},f={},d=new WeakMap,m=[],v=null,p=!1,g=null,S=null,T=null,A=null,P=null,E=null,F=null,y=new yt(0,0,0),R=0,I=!1,w=null,V=null,W=null,X=null,U=null,rt.set(0,0,i.canvas.width,i.canvas.height),Qe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:Re,bindFramebuffer:ke,drawBuffers:Ye,useProgram:gt,setBlending:he,setMaterial:oe,setFlipSided:Se,setCullFace:_e,setLineWidth:et,setPolygonOffset:L,setScissorTest:at,activeTexture:Ve,bindTexture:tt,unbindTexture:ge,compressedTexImage2D:vt,compressedTexImage3D:b,texImage2D:j,texImage3D:ie,pixelStorei:Le,getParameter:Ae,updateUBOMapping:Ue,uniformBlockBinding:Ke,texStorage2D:le,texStorage3D:pe,texSubImage2D:x,texSubImage3D:N,compressedTexSubImage2D:$,compressedTexSubImage3D:se,scissor:ye,viewport:ae,reset:ut}}function yx(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,h=new WeakMap,u=new Set,f,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(b,x){return m?new OffscreenCanvas(b,x):Lr("canvas")}function p(b,x,N){let $=1,se=vt(b);if((se.width>N||se.height>N)&&($=N/Math.max(se.width,se.height)),$<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let le=Math.floor($*se.width),pe=Math.floor($*se.height);f===void 0&&(f=v(le,pe));let j=x?v(le,pe):f;return j.width=le,j.height=pe,j.getContext("2d").drawImage(b,0,0,le,pe),nt("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+le+"x"+pe+")."),j}else return"data"in b&&nt("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),b;return b}function g(b){return b.generateMipmaps}function S(b){i.generateMipmap(b)}function T(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(b,x,N,$,se,le=!1){if(b!==null){if(i[b]!==void 0)return i[b];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let pe;$&&(pe=e.get("EXT_texture_norm16"),pe||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=x;if(x===i.RED&&(N===i.FLOAT&&(j=i.R32F),N===i.HALF_FLOAT&&(j=i.R16F),N===i.UNSIGNED_BYTE&&(j=i.R8),N===i.UNSIGNED_SHORT&&pe&&(j=pe.R16_EXT),N===i.SHORT&&pe&&(j=pe.R16_SNORM_EXT)),x===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(j=i.R8UI),N===i.UNSIGNED_SHORT&&(j=i.R16UI),N===i.UNSIGNED_INT&&(j=i.R32UI),N===i.BYTE&&(j=i.R8I),N===i.SHORT&&(j=i.R16I),N===i.INT&&(j=i.R32I)),x===i.RG&&(N===i.FLOAT&&(j=i.RG32F),N===i.HALF_FLOAT&&(j=i.RG16F),N===i.UNSIGNED_BYTE&&(j=i.RG8),N===i.UNSIGNED_SHORT&&pe&&(j=pe.RG16_EXT),N===i.SHORT&&pe&&(j=pe.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(j=i.RG8UI),N===i.UNSIGNED_SHORT&&(j=i.RG16UI),N===i.UNSIGNED_INT&&(j=i.RG32UI),N===i.BYTE&&(j=i.RG8I),N===i.SHORT&&(j=i.RG16I),N===i.INT&&(j=i.RG32I)),x===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(j=i.RGB8UI),N===i.UNSIGNED_SHORT&&(j=i.RGB16UI),N===i.UNSIGNED_INT&&(j=i.RGB32UI),N===i.BYTE&&(j=i.RGB8I),N===i.SHORT&&(j=i.RGB16I),N===i.INT&&(j=i.RGB32I)),x===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),N===i.UNSIGNED_INT&&(j=i.RGBA32UI),N===i.BYTE&&(j=i.RGBA8I),N===i.SHORT&&(j=i.RGBA16I),N===i.INT&&(j=i.RGBA32I)),x===i.RGB&&(N===i.UNSIGNED_SHORT&&pe&&(j=pe.RGB16_EXT),N===i.SHORT&&pe&&(j=pe.RGB16_SNORM_EXT),N===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),x===i.RGBA){let ie=le?Pr:xt.getTransfer(se);N===i.FLOAT&&(j=i.RGBA32F),N===i.HALF_FLOAT&&(j=i.RGBA16F),N===i.UNSIGNED_BYTE&&(j=ie===wt?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT&&pe&&(j=pe.RGBA16_EXT),N===i.SHORT&&pe&&(j=pe.RGBA16_SNORM_EXT),N===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function P(b,x){let N;return b?x===null||x===ti||x===ur?N=i.DEPTH24_STENCIL8:x===ni?N=i.DEPTH32F_STENCIL8:x===hr&&(N=i.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ti||x===ur?N=i.DEPTH_COMPONENT24:x===ni?N=i.DEPTH_COMPONENT32F:x===hr&&(N=i.DEPTH_COMPONENT16),N}function E(b,x){return g(b)===!0||b.isFramebufferTexture&&b.minFilter!==rn&&b.minFilter!==Kt?Math.log2(Math.max(x.width,x.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?x.mipmaps.length:1}function F(b){let x=b.target;x.removeEventListener("dispose",F),R(x),x.isVideoTexture&&h.delete(x),x.isHTMLTexture&&u.delete(x)}function y(b){let x=b.target;x.removeEventListener("dispose",y),w(x)}function R(b){let x=n.get(b);if(x.__webglInit===void 0)return;let N=b.source,$=d.get(N);if($){let se=$[x.__cacheKey];se.usedTimes--,se.usedTimes===0&&I(b),Object.keys($).length===0&&d.delete(N)}n.remove(b)}function I(b){let x=n.get(b);i.deleteTexture(x.__webglTexture);let N=b.source,$=d.get(N);delete $[x.__cacheKey],a.memory.textures--}function w(b){let x=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(x.__webglFramebuffer[$]))for(let se=0;se<x.__webglFramebuffer[$].length;se++)i.deleteFramebuffer(x.__webglFramebuffer[$][se]);else i.deleteFramebuffer(x.__webglFramebuffer[$]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[$])}else{if(Array.isArray(x.__webglFramebuffer))for(let $=0;$<x.__webglFramebuffer.length;$++)i.deleteFramebuffer(x.__webglFramebuffer[$]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let $=0;$<x.__webglColorRenderbuffer.length;$++)x.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[$]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let N=b.textures;for(let $=0,se=N.length;$<se;$++){let le=n.get(N[$]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),a.memory.textures--),n.remove(N[$])}n.remove(b)}let V=0;function W(){V=0}function X(){return V}function U(b){V=b}function k(){let b=V;return b>=s.maxTextures&&nt("WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),V+=1,b}function D(b){let x=[];return x.push(b.wrapS),x.push(b.wrapT),x.push(b.wrapR||0),x.push(b.magFilter),x.push(b.minFilter),x.push(b.anisotropy),x.push(b.internalFormat),x.push(b.format),x.push(b.type),x.push(b.generateMipmaps),x.push(b.premultiplyAlpha),x.push(b.flipY),x.push(b.unpackAlignment),x.push(b.colorSpace),x.join()}function J(b,x){let N=n.get(b);if(b.isVideoTexture&&tt(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&N.__version!==b.version){let $=b.image;if($===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{Re(N,b,x);return}}else b.isExternalTexture&&(N.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+x)}function ne(b,x){let N=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&N.__version!==b.version){Re(N,b,x);return}else b.isExternalTexture&&(N.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+x)}function ue(b,x){let N=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&N.__version!==b.version){Re(N,b,x);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+x)}function fe(b,x){let N=n.get(b);if(b.isCubeDepthTexture!==!0&&b.version>0&&N.__version!==b.version){ke(N,b,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+x)}let Te={[eo]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[to]:i.MIRRORED_REPEAT},We={[rn]:i.NEAREST,[qu]:i.NEAREST_MIPMAP_NEAREST,[jr]:i.NEAREST_MIPMAP_LINEAR,[Kt]:i.LINEAR,[Uo]:i.LINEAR_MIPMAP_NEAREST,[rs]:i.LINEAR_MIPMAP_LINEAR},rt={[Ju]:i.NEVER,[tf]:i.ALWAYS,[$u]:i.LESS,[vl]:i.LEQUAL,[Ku]:i.EQUAL,[yl]:i.GEQUAL,[ju]:i.GREATER,[ef]:i.NOTEQUAL};function Qe(b,x){if(x.type===ni&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Kt||x.magFilter===Uo||x.magFilter===jr||x.magFilter===rs||x.minFilter===Kt||x.minFilter===Uo||x.minFilter===jr||x.minFilter===rs)&&nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,Te[x.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,Te[x.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,Te[x.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,We[x.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,We[x.minFilter]),x.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,rt[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===rn||x.minFilter!==jr&&x.minFilter!==rs||x.type===ni&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ee(b,x){let N=!1;b.__webglInit===void 0&&(b.__webglInit=!0,x.addEventListener("dispose",F));let $=x.source,se=d.get($);se===void 0&&(se={},d.set($,se));let le=D(x);if(le!==b.__cacheKey){se[le]===void 0&&(se[le]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),se[le].usedTimes++;let pe=se[b.__cacheKey];pe!==void 0&&(se[b.__cacheKey].usedTimes--,pe.usedTimes===0&&I(x)),b.__cacheKey=le,b.__webglTexture=se[le].texture}return N}function ve(b,x,N){return Math.floor(Math.floor(b/N)/x)}function ce(b,x,N,$){let le=b.updateRanges;if(le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,N,$,x.data);else{le.sort((Le,ye)=>Le.start-ye.start);let pe=0;for(let Le=1;Le<le.length;Le++){let ye=le[pe],ae=le[Le],Ue=ye.start+ye.count,Ke=ve(ae.start,x.width,4),ut=ve(ye.start,x.width,4);ae.start<=Ue+1&&Ke===ut&&ve(ae.start+ae.count-1,x.width,4)===Ke?ye.count=Math.max(ye.count,ae.start+ae.count-ye.start):(++pe,le[pe]=ae)}le.length=pe+1;let j=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),Ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Le=0,ye=le.length;Le<ye;Le++){let ae=le[Le],Ue=Math.floor(ae.start/4),Ke=Math.ceil(ae.count/4),ut=Ue%x.width,O=Math.floor(Ue/x.width),Me=Ke,te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),t.pixelStorei(i.UNPACK_SKIP_ROWS,O),t.texSubImage2D(i.TEXTURE_2D,0,ut,O,Me,te,N,$,x.data)}b.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function Re(b,x,N){let $=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&($=i.TEXTURE_3D);let se=ee(b,x),le=x.source;t.bindTexture($,b.__webglTexture,i.TEXTURE0+N);let pe=n.get(le);if(le.version!==pe.__version||se===!0){if(t.activeTexture(i.TEXTURE0+N),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let te=xt.getPrimaries(xt.workingColorSpace),De=x.colorSpace===Oi?null:xt.getPrimaries(x.colorSpace),be=x.colorSpace===Oi||te===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let ie=p(x.image,!1,s.maxTextureSize);ie=ge(x,ie);let Ae=r.convert(x.format,x.colorSpace),Le=r.convert(x.type),ye=A(x.internalFormat,Ae,Le,x.normalized,x.colorSpace,x.isVideoTexture);Qe($,x);let ae,Ue=x.mipmaps,Ke=x.isVideoTexture!==!0,ut=pe.__version===void 0||se===!0,O=le.dataReady,Me=E(x,ie);if(x.isDepthTexture)ye=P(x.format===as,x.type),ut&&(Ke?t.texStorage2D(i.TEXTURE_2D,1,ye,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,ye,ie.width,ie.height,0,Ae,Le,null));else if(x.isDataTexture)if(Ue.length>0){Ke&&ut&&t.texStorage2D(i.TEXTURE_2D,Me,ye,Ue[0].width,Ue[0].height);for(let te=0,De=Ue.length;te<De;te++)ae=Ue[te],Ke?O&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ae.width,ae.height,Ae,Le,ae.data):t.texImage2D(i.TEXTURE_2D,te,ye,ae.width,ae.height,0,Ae,Le,ae.data);x.generateMipmaps=!1}else Ke?(ut&&t.texStorage2D(i.TEXTURE_2D,Me,ye,ie.width,ie.height),O&&ce(x,ie,Ae,Le)):t.texImage2D(i.TEXTURE_2D,0,ye,ie.width,ie.height,0,Ae,Le,ie.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Ke&&ut&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,ye,Ue[0].width,Ue[0].height,ie.depth);for(let te=0,De=Ue.length;te<De;te++)if(ae=Ue[te],x.format!==Xn)if(Ae!==null)if(Ke){if(O)if(x.layerUpdates.size>0){let be=mh(ae.width,ae.height,x.format,x.type);for(let de of x.layerUpdates){let Xe=ae.data.subarray(de*be/ae.data.BYTES_PER_ELEMENT,(de+1)*be/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,de,ae.width,ae.height,1,Ae,Xe)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,ae.width,ae.height,ie.depth,Ae,ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,ye,ae.width,ae.height,ie.depth,0,ae.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ke?O&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,ae.width,ae.height,ie.depth,Ae,Le,ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,ye,ae.width,ae.height,ie.depth,0,Ae,Le,ae.data)}else{Ke&&ut&&t.texStorage2D(i.TEXTURE_2D,Me,ye,Ue[0].width,Ue[0].height);for(let te=0,De=Ue.length;te<De;te++)ae=Ue[te],x.format!==Xn?Ae!==null?Ke?O&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,ae.width,ae.height,Ae,ae.data):t.compressedTexImage2D(i.TEXTURE_2D,te,ye,ae.width,ae.height,0,ae.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ke?O&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ae.width,ae.height,Ae,Le,ae.data):t.texImage2D(i.TEXTURE_2D,te,ye,ae.width,ae.height,0,Ae,Le,ae.data)}else if(x.isDataArrayTexture)if(Ke){if(ut&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,ye,ie.width,ie.height,ie.depth),O)if(x.layerUpdates.size>0){let te=mh(ie.width,ie.height,x.format,x.type);for(let De of x.layerUpdates){let be=ie.data.subarray(De*te/ie.data.BYTES_PER_ELEMENT,(De+1)*te/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,De,ie.width,ie.height,1,Ae,Le,be)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,Ae,Le,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ye,ie.width,ie.height,ie.depth,0,Ae,Le,ie.data);else if(x.isData3DTexture)Ke?(ut&&t.texStorage3D(i.TEXTURE_3D,Me,ye,ie.width,ie.height,ie.depth),O&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,Ae,Le,ie.data)):t.texImage3D(i.TEXTURE_3D,0,ye,ie.width,ie.height,ie.depth,0,Ae,Le,ie.data);else if(x.isFramebufferTexture){if(ut)if(Ke)t.texStorage2D(i.TEXTURE_2D,Me,ye,ie.width,ie.height);else{let te=ie.width,De=ie.height;for(let be=0;be<Me;be++)t.texImage2D(i.TEXTURE_2D,be,ye,te,De,0,Ae,Le,null),te>>=1,De>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){let te=i.canvas;if(te.hasAttribute("layoutsubtree")||te.setAttribute("layoutsubtree","true"),ie.parentNode!==te){te.appendChild(ie),u.add(x),te.onpaint=ct=>{let Gt=ct.changedElements;for(let Rt of u)Gt.includes(Rt.image)&&(Rt.needsUpdate=!0)},te.requestPaint();return}let De=0,be=i.RGBA,de=i.RGBA,Xe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,De,be,de,Xe,ie),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ue.length>0){if(Ke&&ut){let te=vt(Ue[0]);t.texStorage2D(i.TEXTURE_2D,Me,ye,te.width,te.height)}for(let te=0,De=Ue.length;te<De;te++)ae=Ue[te],Ke?O&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,Ae,Le,ae):t.texImage2D(i.TEXTURE_2D,te,ye,Ae,Le,ae);x.generateMipmaps=!1}else if(Ke){if(ut){let te=vt(ie);t.texStorage2D(i.TEXTURE_2D,Me,ye,te.width,te.height)}O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,Le,ie)}else t.texImage2D(i.TEXTURE_2D,0,ye,Ae,Le,ie);g(x)&&S($),pe.__version=le.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function ke(b,x,N){if(x.image.length!==6)return;let $=ee(b,x),se=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+N);let le=n.get(se);if(se.version!==le.__version||$===!0){t.activeTexture(i.TEXTURE0+N);let pe=xt.getPrimaries(xt.workingColorSpace),j=x.colorSpace===Oi?null:xt.getPrimaries(x.colorSpace),ie=x.colorSpace===Oi||pe===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let Ae=x.isCompressedTexture||x.image[0].isCompressedTexture,Le=x.image[0]&&x.image[0].isDataTexture,ye=[];for(let de=0;de<6;de++)!Ae&&!Le?ye[de]=p(x.image[de],!0,s.maxCubemapSize):ye[de]=Le?x.image[de].image:x.image[de],ye[de]=ge(x,ye[de]);let ae=ye[0],Ue=r.convert(x.format,x.colorSpace),Ke=r.convert(x.type),ut=A(x.internalFormat,Ue,Ke,x.normalized,x.colorSpace),O=x.isVideoTexture!==!0,Me=le.__version===void 0||$===!0,te=se.dataReady,De=E(x,ae);Qe(i.TEXTURE_CUBE_MAP,x);let be;if(Ae){O&&Me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,De,ut,ae.width,ae.height);for(let de=0;de<6;de++){be=ye[de].mipmaps;for(let Xe=0;Xe<be.length;Xe++){let ct=be[Xe];x.format!==Xn?Ue!==null?O?te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Xe,0,0,ct.width,ct.height,Ue,ct.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Xe,ut,ct.width,ct.height,0,ct.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Xe,0,0,ct.width,ct.height,Ue,Ke,ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Xe,ut,ct.width,ct.height,0,Ue,Ke,ct.data)}}}else{if(be=x.mipmaps,O&&Me){be.length>0&&De++;let de=vt(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,De,ut,de.width,de.height)}for(let de=0;de<6;de++)if(Le){O?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,ye[de].width,ye[de].height,Ue,Ke,ye[de].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,ut,ye[de].width,ye[de].height,0,Ue,Ke,ye[de].data);for(let Xe=0;Xe<be.length;Xe++){let Gt=be[Xe].image[de].image;O?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Xe+1,0,0,Gt.width,Gt.height,Ue,Ke,Gt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Xe+1,ut,Gt.width,Gt.height,0,Ue,Ke,Gt.data)}}else{O?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Ue,Ke,ye[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,ut,Ue,Ke,ye[de]);for(let Xe=0;Xe<be.length;Xe++){let ct=be[Xe];O?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Xe+1,0,0,Ue,Ke,ct.image[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Xe+1,ut,Ue,Ke,ct.image[de])}}}g(x)&&S(i.TEXTURE_CUBE_MAP),le.__version=se.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function Ye(b,x,N,$,se,le){let pe=r.convert(N.format,N.colorSpace),j=r.convert(N.type),ie=A(N.internalFormat,pe,j,N.normalized,N.colorSpace),Ae=n.get(x),Le=n.get(N);if(Le.__renderTarget=x,!Ae.__hasExternalTextures){let ye=Math.max(1,x.width>>le),ae=Math.max(1,x.height>>le);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,le,ie,ye,ae,x.depth,0,pe,j,null):t.texImage2D(se,le,ie,ye,ae,0,pe,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),Ve(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,se,Le.__webglTexture,0,at(x)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,se,Le.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(b,x,N){if(i.bindRenderbuffer(i.RENDERBUFFER,b),x.depthBuffer){let $=x.depthTexture,se=$&&$.isDepthTexture?$.type:null,le=P(x.stencilBuffer,se),pe=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ve(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at(x),le,x.width,x.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,at(x),le,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,le,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,b)}else{let $=x.textures;for(let se=0;se<$.length;se++){let le=$[se],pe=r.convert(le.format,le.colorSpace),j=r.convert(le.type),ie=A(le.internalFormat,pe,j,le.normalized,le.colorSpace);Ve(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at(x),ie,x.width,x.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,at(x),ie,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ie,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function it(b,x,N){let $=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let se=n.get(x.depthTexture);if(se.__renderTarget=x,(!se.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),$){if(se.__webglInit===void 0&&(se.__webglInit=!0,x.depthTexture.addEventListener("dispose",F)),se.__webglTexture===void 0){se.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),Qe(i.TEXTURE_CUBE_MAP,x.depthTexture);let Ae=r.convert(x.depthTexture.format),Le=r.convert(x.depthTexture.type),ye;x.depthTexture.format===fi?ye=i.DEPTH_COMPONENT24:x.depthTexture.format===as&&(ye=i.DEPTH24_STENCIL8);for(let ae=0;ae<6;ae++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,ye,x.width,x.height,0,Ae,Le,null)}}else J(x.depthTexture,0);let le=se.__webglTexture,pe=at(x),j=$?i.TEXTURE_CUBE_MAP_POSITIVE_X+N:i.TEXTURE_2D,ie=x.depthTexture.format===as?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===fi)Ve(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,j,le,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,ie,j,le,0);else if(x.depthTexture.format===as)Ve(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,j,le,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,ie,j,le,0);else throw new Error("Unknown depthTexture format")}function re(b){let x=n.get(b),N=b.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==b.depthTexture){let $=b.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),$){let se=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,$.removeEventListener("dispose",se)};$.addEventListener("dispose",se),x.__depthDisposeCallback=se}x.__boundDepthTexture=$}if(b.depthTexture&&!x.__autoAllocateDepthBuffer)if(N)for(let $=0;$<6;$++)it(x.__webglFramebuffer[$],b,$);else{let $=b.texture.mipmaps;$&&$.length>0?it(x.__webglFramebuffer[0],b,0):it(x.__webglFramebuffer,b,0)}else if(N){x.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[$]),x.__webglDepthbuffer[$]===void 0)x.__webglDepthbuffer[$]=i.createRenderbuffer(),gt(x.__webglDepthbuffer[$],b,!1);else{let se=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=x.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,le)}}else{let $=b.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),gt(x.__webglDepthbuffer,b,!1);else{let se=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,le)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(b,x,N){let $=n.get(b);x!==void 0&&Ye($.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&re(b)}function oe(b){let x=b.texture,N=n.get(b),$=n.get(x);b.addEventListener("dispose",y);let se=b.textures,le=b.isWebGLCubeRenderTarget===!0,pe=se.length>1;if(pe||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=x.version,a.memory.textures++),le){N.__webglFramebuffer=[];for(let j=0;j<6;j++)if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer[j]=[];for(let ie=0;ie<x.mipmaps.length;ie++)N.__webglFramebuffer[j][ie]=i.createFramebuffer()}else N.__webglFramebuffer[j]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer=[];for(let j=0;j<x.mipmaps.length;j++)N.__webglFramebuffer[j]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(pe)for(let j=0,ie=se.length;j<ie;j++){let Ae=n.get(se[j]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&Ve(b)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let j=0;j<se.length;j++){let ie=se[j];N.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[j]);let Ae=r.convert(ie.format,ie.colorSpace),Le=r.convert(ie.type),ye=A(ie.internalFormat,Ae,Le,ie.normalized,ie.colorSpace,b.isXRRenderTarget===!0),ae=at(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,ye,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,N.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),gt(N.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Qe(i.TEXTURE_CUBE_MAP,x);for(let j=0;j<6;j++)if(x.mipmaps&&x.mipmaps.length>0)for(let ie=0;ie<x.mipmaps.length;ie++)Ye(N.__webglFramebuffer[j][ie],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ie);else Ye(N.__webglFramebuffer[j],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);g(x)&&S(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(pe){for(let j=0,ie=se.length;j<ie;j++){let Ae=se[j],Le=n.get(Ae),ye=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ye=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,Le.__webglTexture),Qe(ye,Ae),Ye(N.__webglFramebuffer,b,Ae,i.COLOR_ATTACHMENT0+j,ye,0),g(Ae)&&S(ye)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(j=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,$.__webglTexture),Qe(j,x),x.mipmaps&&x.mipmaps.length>0)for(let ie=0;ie<x.mipmaps.length;ie++)Ye(N.__webglFramebuffer[ie],b,x,i.COLOR_ATTACHMENT0,j,ie);else Ye(N.__webglFramebuffer,b,x,i.COLOR_ATTACHMENT0,j,0);g(x)&&S(j),t.unbindTexture()}b.depthBuffer&&re(b)}function Se(b){let x=b.textures;for(let N=0,$=x.length;N<$;N++){let se=x[N];if(g(se)){let le=T(b),pe=n.get(se).__webglTexture;t.bindTexture(le,pe),S(le),t.unbindTexture()}}}let _e=[],et=[];function L(b){if(b.samples>0){if(Ve(b)===!1){let x=b.textures,N=b.width,$=b.height,se=i.COLOR_BUFFER_BIT,le=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=n.get(b),j=x.length>1;if(j)for(let Ae=0;Ae<x.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer);let ie=b.texture.mipmaps;ie&&ie.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let Ae=0;Ae<x.length;Ae++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pe.__webglColorRenderbuffer[Ae]);let Le=n.get(x[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Le,0)}i.blitFramebuffer(0,0,N,$,0,0,N,$,se,i.NEAREST),l===!0&&(_e.length=0,et.length=0,_e.push(i.COLOR_ATTACHMENT0+Ae),b.depthBuffer&&b.resolveDepthBuffer===!1&&(_e.push(le),et.push(le),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,et)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_e))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let Ae=0;Ae<x.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,pe.__webglColorRenderbuffer[Ae]);let Le=n.get(x[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,Le,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){let x=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function at(b){return Math.min(s.maxSamples,b.samples)}function Ve(b){let x=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function tt(b){let x=a.render.frame;h.get(b)!==x&&(h.set(b,x),b.update())}function ge(b,x){let N=b.colorSpace,$=b.format,se=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||N!==Ir&&N!==Oi&&(xt.getTransfer(N)===wt?($!==Xn||se!==Cn)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",N)),x}function vt(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=W,this.getTextureUnits=X,this.setTextureUnits=U,this.setTexture2D=J,this.setTexture2DArray=ne,this.setTexture3D=ue,this.setTextureCube=fe,this.rebindTextures=he,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=Se,this.updateMultisampleRenderTarget=L,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=Ye,this.useMultisampledRTT=Ve,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Mx(i,e){function t(n,s=Oi){let r,a=xt.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===Oo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===rh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nh)return i.BYTE;if(n===ih)return i.SHORT;if(n===hr)return i.UNSIGNED_SHORT;if(n===Fo)return i.INT;if(n===ti)return i.UNSIGNED_INT;if(n===ni)return i.FLOAT;if(n===_i)return i.HALF_FLOAT;if(n===ah)return i.ALPHA;if(n===oh)return i.RGB;if(n===Xn)return i.RGBA;if(n===fi)return i.DEPTH_COMPONENT;if(n===as)return i.DEPTH_STENCIL;if(n===lh)return i.RED;if(n===ko)return i.RED_INTEGER;if(n===os)return i.RG;if(n===zo)return i.RG_INTEGER;if(n===Vo)return i.RGBA_INTEGER;if(n===ea||n===ta||n===na||n===ia)if(a===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Go||n===Ho||n===Wo||n===Xo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Go)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qo||n===qo||n===Zo||n===Yo||n===Jo||n===sa||n===$o)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Qo||n===qo)return a===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zo)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Yo)return r.COMPRESSED_R11_EAC;if(n===Jo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===sa)return r.COMPRESSED_RG11_EAC;if(n===$o)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ko||n===jo||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===hl||n===ul)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ko)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jo)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===el)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===il)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===rl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===al)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ol)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ll)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ul)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fl||n===dl||n===pl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===fl)return a===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ml||n===gl||n===ra||n===xl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ml)return r.COMPRESSED_RED_RGTC1_EXT;if(n===gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ur?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Sx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bx=`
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

}`,Rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new kr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new On({vertexShader:Sx,fragmentShader:bx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Vt(new Fi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ih=class extends di{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,v=typeof XRWebGLBinding<"u",p=new Rh,g={},S=t.getContextAttributes(),T=null,A=null,P=[],E=[],F=new Ee,y=null,R=new hn;R.viewport=new kt;let I=new hn;I.viewport=new kt;let w=[R,I],V=new Lo,W=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let ve=P[ee];return ve===void 0&&(ve=new tr,P[ee]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(ee){let ve=P[ee];return ve===void 0&&(ve=new tr,P[ee]=ve),ve.getGripSpace()},this.getHand=function(ee){let ve=P[ee];return ve===void 0&&(ve=new tr,P[ee]=ve),ve.getHandSpace()};function U(ee){let ve=E.indexOf(ee.inputSource);if(ve===-1)return;let ce=P[ve];ce!==void 0&&(ce.update(ee.inputSource,ee.frame,c||a),ce.dispatchEvent({type:ee.type,data:ee.inputSource}))}function k(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",D);for(let ee=0;ee<P.length;ee++){let ve=E[ee];ve!==null&&(E[ee]=null,P[ee].disconnect(ve))}W=null,X=null,p.reset();for(let ee in g)delete g[ee];e.setRenderTarget(T),d=null,f=null,u=null,s=null,A=null,Qe.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,n.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",k),s.addEventListener("inputsourceschange",D),S.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(F),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,Re=null,ke=null;S.depth&&(ke=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=S.stencil?as:fi,Re=S.stencil?ur:ti);let Ye={colorFormat:t.RGBA8,depthFormat:ke,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ye),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),A=new Un(f.textureWidth,f.textureHeight,{format:Xn,type:Cn,depthTexture:new Ui(f.textureWidth,f.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ce={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),A=new Un(d.framebufferWidth,d.framebufferHeight,{format:Xn,type:Cn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Qe.setContext(s),Qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function D(ee){for(let ve=0;ve<ee.removed.length;ve++){let ce=ee.removed[ve],Re=E.indexOf(ce);Re>=0&&(E[Re]=null,P[Re].disconnect(ce))}for(let ve=0;ve<ee.added.length;ve++){let ce=ee.added[ve],Re=E.indexOf(ce);if(Re===-1){for(let Ye=0;Ye<P.length;Ye++)if(Ye>=E.length){E.push(ce),Re=Ye;break}else if(E[Ye]===null){E[Ye]=ce,Re=Ye;break}if(Re===-1)break}let ke=P[Re];ke&&ke.connect(ce)}}let J=new H,ne=new H;function ue(ee,ve,ce){J.setFromMatrixPosition(ve.matrixWorld),ne.setFromMatrixPosition(ce.matrixWorld);let Re=J.distanceTo(ne),ke=ve.projectionMatrix.elements,Ye=ce.projectionMatrix.elements,gt=ke[14]/(ke[10]-1),it=ke[14]/(ke[10]+1),re=(ke[9]+1)/ke[5],he=(ke[9]-1)/ke[5],oe=(ke[8]-1)/ke[0],Se=(Ye[8]+1)/Ye[0],_e=gt*oe,et=gt*Se,L=Re/(-oe+Se),at=L*-oe;if(ve.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(at),ee.translateZ(L),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),ke[10]===-1)ee.projectionMatrix.copy(ve.projectionMatrix),ee.projectionMatrixInverse.copy(ve.projectionMatrixInverse);else{let Ve=gt+L,tt=it+L,ge=_e-at,vt=et+(Re-at),b=re*it/tt*Ve,x=he*it/tt*Ve;ee.projectionMatrix.makePerspective(ge,vt,b,x,Ve,tt),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function fe(ee,ve){ve===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(ve.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let ve=ee.near,ce=ee.far;p.texture!==null&&(p.depthNear>0&&(ve=p.depthNear),p.depthFar>0&&(ce=p.depthFar)),V.near=I.near=R.near=ve,V.far=I.far=R.far=ce,(W!==V.near||X!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),W=V.near,X=V.far),V.layers.mask=ee.layers.mask|6,R.layers.mask=V.layers.mask&-5,I.layers.mask=V.layers.mask&-3;let Re=ee.parent,ke=V.cameras;fe(V,Re);for(let Ye=0;Ye<ke.length;Ye++)fe(ke[Ye],Re);ke.length===2?ue(V,R,I):V.projectionMatrix.copy(R.projectionMatrix),Te(ee,V,Re)};function Te(ee,ve,ce){ce===null?ee.matrix.copy(ve.matrixWorld):(ee.matrix.copy(ce.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(ve.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(ve.projectionMatrix),ee.projectionMatrixInverse.copy(ve.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=so*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(ee){l=ee,f!==null&&(f.fixedFoveation=ee),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ee)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(V)},this.getCameraTexture=function(ee){return g[ee]};let We=null;function rt(ee,ve){if(h=ve.getViewerPose(c||a),m=ve,h!==null){let ce=h.views;d!==null&&(e.setRenderTargetFramebuffer(A,d.framebuffer),e.setRenderTarget(A));let Re=!1;ce.length!==V.cameras.length&&(V.cameras.length=0,Re=!0);for(let it=0;it<ce.length;it++){let re=ce[it],he=null;if(d!==null)he=d.getViewport(re);else{let Se=u.getViewSubImage(f,re);he=Se.viewport,it===0&&(e.setRenderTargetTextures(A,Se.colorTexture,Se.depthStencilTexture),e.setRenderTarget(A))}let oe=w[it];oe===void 0&&(oe=new hn,oe.layers.enable(it),oe.viewport=new kt,w[it]=oe),oe.matrix.fromArray(re.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(re.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(he.x,he.y,he.width,he.height),it===0&&(V.matrix.copy(oe.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Re===!0&&V.cameras.push(oe)}let ke=s.enabledFeatures;if(ke&&ke.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let it=u.getDepthInformation(ce[0]);it&&it.isValid&&it.texture&&p.init(it,s.renderState)}if(ke&&ke.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let it=0;it<ce.length;it++){let re=ce[it].camera;if(re){let he=g[re];he||(he=new kr,g[re]=he);let oe=u.getCameraImage(re);he.sourceTexture=oe}}}}for(let ce=0;ce<P.length;ce++){let Re=E[ce],ke=P[ce];Re!==null&&ke!==void 0&&ke.update(Re,ve,c||a)}We&&We(ee,ve),ve.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ve}),m=null}let Qe=new Ff;Qe.setAnimationLoop(rt),this.setAnimationLoop=function(ee){We=ee},this.dispose=function(){}}},Tx=new Bt,Gf=new lt;Gf.set(-1,0,0,0,1,0,0,0,1);function Ax(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,fh(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,S,T,A){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,A)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),v(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,S,T):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===vn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===vn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let S=e.get(g),T=S.envMap,A=S.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(Tx.makeRotationFromEuler(A)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Gf),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,S,T){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*S,p.scale.value=T*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,S){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===vn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){let S=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ex(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,T){let A=T.program;n.uniformBlockBinding(S,A)}function c(S,T){let A=s[S.id];A===void 0&&(m(S),A=h(S),s[S.id]=A,S.addEventListener("dispose",p));let P=T.program;n.updateUBOMapping(S,P);let E=e.render.frame;r[S.id]!==E&&(f(S),r[S.id]=E)}function h(S){let T=u();S.__bindingPointIndex=T;let A=i.createBuffer(),P=S.__size,E=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,P,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,A),A}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return st("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let T=s[S.id],A=S.uniforms,P=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let E=0,F=A.length;E<F;E++){let y=Array.isArray(A[E])?A[E]:[A[E]];for(let R=0,I=y.length;R<I;R++){let w=y[R];if(d(w,E,R,P)===!0){let V=w.__offset,W=Array.isArray(w.value)?w.value:[w.value],X=0;for(let U=0;U<W.length;U++){let k=W[U],D=v(k);typeof k=="number"||typeof k=="boolean"?(w.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,V+X,w.__data)):k.isMatrix3?(w.__data[0]=k.elements[0],w.__data[1]=k.elements[1],w.__data[2]=k.elements[2],w.__data[3]=0,w.__data[4]=k.elements[3],w.__data[5]=k.elements[4],w.__data[6]=k.elements[5],w.__data[7]=0,w.__data[8]=k.elements[6],w.__data[9]=k.elements[7],w.__data[10]=k.elements[8],w.__data[11]=0):ArrayBuffer.isView(k)?w.__data.set(new k.constructor(k.buffer,k.byteOffset,w.__data.length)):(k.toArray(w.__data,X),X+=D.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,T,A,P){let E=S.value,F=T+"_"+A;if(P[F]===void 0)return typeof E=="number"||typeof E=="boolean"?P[F]=E:ArrayBuffer.isView(E)?P[F]=E.slice():P[F]=E.clone(),!0;{let y=P[F];if(typeof E=="number"||typeof E=="boolean"){if(y!==E)return P[F]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(y.equals(E)===!1)return y.copy(E),!0}}return!1}function m(S){let T=S.uniforms,A=0,P=16;for(let F=0,y=T.length;F<y;F++){let R=Array.isArray(T[F])?T[F]:[T[F]];for(let I=0,w=R.length;I<w;I++){let V=R[I],W=Array.isArray(V.value)?V.value:[V.value];for(let X=0,U=W.length;X<U;X++){let k=W[X],D=v(k),J=A%P,ne=J%D.boundary,ue=J+ne;A+=ne,ue!==0&&P-ue<D.storage&&(A+=P-ue),V.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=A,A+=D.storage}}}let E=A%P;return E>0&&(A+=P-E),S.__size=A,S.__cache={},this}function v(S){let T={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(T.boundary=4,T.storage=4):S.isVector2?(T.boundary=8,T.storage=8):S.isVector3||S.isColor?(T.boundary=16,T.storage=12):S.isVector4?(T.boundary=16,T.storage=16):S.isMatrix3?(T.boundary=48,T.storage=48):S.isMatrix4?(T.boundary=64,T.storage=64):S.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(T.boundary=16,T.storage=S.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",S),T}function p(S){let T=S.target;T.removeEventListener("dispose",p);let A=a.indexOf(T.__bindingPointIndex);a.splice(A,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:l,update:c,dispose:g}}var wx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function Cx(){return vi===null&&(vi=new co(wx,16,16,os,_i),vi.name="DFG_LUT",vi.minFilter=Kt,vi.magFilter=Kt,vi.wrapS=ui,vi.wrapT=ui,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var Al=class{constructor(e={}){let{canvas:t=nf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Cn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let v=d,p=new Set([Vo,zo,ko]),g=new Set([Cn,ti,hr,ur,Oo,Bo]),S=new Uint32Array(4),T=new Int32Array(4),A=new H,P=null,E=null,F=[],y=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,w=!1,V=null;this._outputColorSpace=qt;let W=0,X=0,U=null,k=-1,D=null,J=new kt,ne=new kt,ue=null,fe=new yt(0),Te=0,We=t.width,rt=t.height,Qe=1,ee=null,ve=null,ce=new kt(0,0,We,rt),Re=new kt(0,0,We,rt),ke=!1,Ye=new ir,gt=!1,it=!1,re=new Bt,he=new H,oe=new kt,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function et(){return U===null?Qe:1}let L=n;function at(M,G){return t.getContext(M,G)}try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"184"}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",ct,!1),L===null){let G="webgl2";if(L=at(G,M),L===null)throw at(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw st("WebGLRenderer: "+M.message),M}let Ve,tt,ge,vt,b,x,N,$,se,le,pe,j,ie,Ae,Le,ye,ae,Ue,Ke,ut,O,Me,te;function De(){Ve=new Ug(L),Ve.init(),O=new Mx(L,Ve),tt=new wg(L,Ve,e,O),ge=new vx(L,Ve),tt.reversedDepthBuffer&&f&&ge.buffers.depth.setReversed(!0),vt=new Bg(L),b=new rx,x=new yx(L,Ve,ge,b,tt,O,vt),N=new Ng(I),$=new Gp(L),Me=new Ag(L,$),se=new Fg(L,$,vt,Me),le=new zg(L,se,$,Me,vt),Ue=new kg(L,tt,x),Le=new Cg(b),pe=new sx(I,N,Ve,tt,Me,Le),j=new Ax(I,b),ie=new ox,Ae=new dx(Ve),ae=new Tg(I,N,ge,le,m,l),ye=new _x(I,le,tt),te=new Ex(L,vt,tt,ge),Ke=new Eg(L,Ve,vt),ut=new Og(L,Ve,vt),vt.programs=pe.programs,I.capabilities=tt,I.extensions=Ve,I.properties=b,I.renderLists=ie,I.shadowMap=ye,I.state=ge,I.info=vt}De(),v!==Cn&&(R=new Gg(v,t.width,t.height,s,r));let be=new Ih(I,L);this.xr=be,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let M=Ve.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Ve.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Qe},this.setPixelRatio=function(M){M!==void 0&&(Qe=M,this.setSize(We,rt,!1))},this.getSize=function(M){return M.set(We,rt)},this.setSize=function(M,G,Y=!0){if(be.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}We=M,rt=G,t.width=Math.floor(M*Qe),t.height=Math.floor(G*Qe),Y===!0&&(t.style.width=M+"px",t.style.height=G+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,M,G)},this.getDrawingBufferSize=function(M){return M.set(We*Qe,rt*Qe).floor()},this.setDrawingBufferSize=function(M,G,Y){We=M,rt=G,Qe=Y,t.width=Math.floor(M*Y),t.height=Math.floor(G*Y),this.setViewport(0,0,M,G)},this.setEffects=function(M){if(v===Cn){st("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let G=0;G<M.length;G++)if(M[G].isOutputPass===!0){nt("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(J)},this.getViewport=function(M){return M.copy(ce)},this.setViewport=function(M,G,Y,Q){M.isVector4?ce.set(M.x,M.y,M.z,M.w):ce.set(M,G,Y,Q),ge.viewport(J.copy(ce).multiplyScalar(Qe).round())},this.getScissor=function(M){return M.copy(Re)},this.setScissor=function(M,G,Y,Q){M.isVector4?Re.set(M.x,M.y,M.z,M.w):Re.set(M,G,Y,Q),ge.scissor(ne.copy(Re).multiplyScalar(Qe).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(M){ge.setScissorTest(ke=M)},this.setOpaqueSort=function(M){ee=M},this.setTransparentSort=function(M){ve=M},this.getClearColor=function(M){return M.copy(ae.getClearColor())},this.setClearColor=function(){ae.setClearColor(...arguments)},this.getClearAlpha=function(){return ae.getClearAlpha()},this.setClearAlpha=function(){ae.setClearAlpha(...arguments)},this.clear=function(M=!0,G=!0,Y=!0){let Q=0;if(M){let Z=!1;if(U!==null){let Pe=U.texture.format;Z=p.has(Pe)}if(Z){let Pe=U.texture.type,ze=g.has(Pe),Ie=ae.getClearColor(),He=ae.getClearAlpha(),qe=Ie.r,ht=Ie.g,dt=Ie.b;ze?(S[0]=qe,S[1]=ht,S[2]=dt,S[3]=He,L.clearBufferuiv(L.COLOR,0,S)):(T[0]=qe,T[1]=ht,T[2]=dt,T[3]=He,L.clearBufferiv(L.COLOR,0,T))}else Q|=L.COLOR_BUFFER_BIT}G&&(Q|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(Q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&L.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),V=M},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",ct,!1),ae.dispose(),ie.dispose(),Ae.dispose(),b.dispose(),N.dispose(),le.dispose(),Me.dispose(),te.dispose(),pe.dispose(),be.dispose(),be.removeEventListener("sessionstart",Wh),be.removeEventListener("sessionend",Xh),ms.stop()};function de(M){M.preventDefault(),hh("WebGLRenderer: Context Lost."),w=!0}function Xe(){hh("WebGLRenderer: Context Restored."),w=!1;let M=vt.autoReset,G=ye.enabled,Y=ye.autoUpdate,Q=ye.needsUpdate,Z=ye.type;De(),vt.autoReset=M,ye.enabled=G,ye.autoUpdate=Y,ye.needsUpdate=Q,ye.type=Z}function ct(M){st("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Gt(M){let G=M.target;G.removeEventListener("dispose",Gt),Rt(G)}function Rt(M){Ei(M),b.remove(M)}function Ei(M){let G=b.get(M).programs;G!==void 0&&(G.forEach(function(Y){pe.releaseProgram(Y)}),M.isShaderMaterial&&pe.releaseShaderCache(M))}this.renderBufferDirect=function(M,G,Y,Q,Z,Pe){G===null&&(G=Se);let ze=Z.isMesh&&Z.matrixWorld.determinant()<0,Ie=Id(M,G,Y,Q,Z);ge.setMaterial(Q,ze);let He=Y.index,qe=1;if(Q.wireframe===!0){if(He=se.getWireframeAttribute(Y),He===void 0)return;qe=2}let ht=Y.drawRange,dt=Y.attributes.position,Je=ht.start*qe,It=(ht.start+ht.count)*qe;Pe!==null&&(Je=Math.max(Je,Pe.start*qe),It=Math.min(It,(Pe.start+Pe.count)*qe)),He!==null?(Je=Math.max(Je,0),It=Math.min(It,He.count)):dt!=null&&(Je=Math.max(Je,0),It=Math.min(It,dt.count));let Ht=It-Je;if(Ht<0||Ht===1/0)return;Me.setup(Z,Q,Ie,Y,He);let zt,Pt=Ke;if(He!==null&&(zt=$.get(He),Pt=ut,Pt.setIndex(zt)),Z.isMesh)Q.wireframe===!0?(ge.setLineWidth(Q.wireframeLinewidth*et()),Pt.setMode(L.LINES)):Pt.setMode(L.TRIANGLES);else if(Z.isLine){let on=Q.linewidth;on===void 0&&(on=1),ge.setLineWidth(on*et()),Z.isLineSegments?Pt.setMode(L.LINES):Z.isLineLoop?Pt.setMode(L.LINE_LOOP):Pt.setMode(L.LINE_STRIP)}else Z.isPoints?Pt.setMode(L.POINTS):Z.isSprite&&Pt.setMode(L.TRIANGLES);if(Z.isBatchedMesh)if(Ve.get("WEBGL_multi_draw"))Pt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let on=Z._multiDrawStarts,Fe=Z._multiDrawCounts,Pn=Z._multiDrawCount,St=He?$.get(He).bytesPerElement:1,zn=b.get(Q).currentProgram.getUniforms();for(let ci=0;ci<Pn;ci++)zn.setValue(L,"_gl_DrawID",ci),Pt.render(on[ci]/St,Fe[ci])}else if(Z.isInstancedMesh)Pt.renderInstances(Je,Ht,Z.count);else if(Y.isInstancedBufferGeometry){let on=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Fe=Math.min(Y.instanceCount,on);Pt.renderInstances(Je,Ht,Fe)}else Pt.render(Je,Ht)};function li(M,G,Y){M.transparent===!0&&M.side===Wn&&M.forceSinglePass===!1?(M.side=vn,M.needsUpdate=!0,Ma(M,G,Y),M.side=Di,M.needsUpdate=!0,Ma(M,G,Y),M.side=Wn):Ma(M,G,Y)}this.compile=function(M,G,Y=null){Y===null&&(Y=M),E=Ae.get(Y),E.init(G),y.push(E),Y.traverseVisible(function(Z){Z.isLight&&Z.layers.test(G.layers)&&(E.pushLight(Z),Z.castShadow&&E.pushShadow(Z))}),M!==Y&&M.traverseVisible(function(Z){Z.isLight&&Z.layers.test(G.layers)&&(E.pushLight(Z),Z.castShadow&&E.pushShadow(Z))}),E.setupLights();let Q=new Set;return M.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Pe=Z.material;if(Pe)if(Array.isArray(Pe))for(let ze=0;ze<Pe.length;ze++){let Ie=Pe[ze];li(Ie,Y,Z),Q.add(Ie)}else li(Pe,Y,Z),Q.add(Pe)}),E=y.pop(),Q},this.compileAsync=function(M,G,Y=null){let Q=this.compile(M,G,Y);return new Promise(Z=>{function Pe(){if(Q.forEach(function(ze){b.get(ze).currentProgram.isReady()&&Q.delete(ze)}),Q.size===0){Z(M);return}setTimeout(Pe,10)}Ve.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let ec=null;function Cd(M){ec&&ec(M)}function Wh(){ms.stop()}function Xh(){ms.start()}let ms=new Ff;ms.setAnimationLoop(Cd),typeof self<"u"&&ms.setContext(self),this.setAnimationLoop=function(M){ec=M,be.setAnimationLoop(M),M===null?ms.stop():ms.start()},be.addEventListener("sessionstart",Wh),be.addEventListener("sessionend",Xh),this.render=function(M,G){if(G!==void 0&&G.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;V!==null&&V.renderStart(M,G);let Y=be.enabled===!0&&be.isPresenting===!0,Q=R!==null&&(U===null||Y)&&R.begin(I,U);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(be.cameraAutoUpdate===!0&&be.updateCamera(G),G=be.getCamera()),M.isScene===!0&&M.onBeforeRender(I,M,G,U),E=Ae.get(M,y.length),E.init(G),E.state.textureUnits=x.getTextureUnits(),y.push(E),re.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Ye.setFromProjectionMatrix(re,$n,G.reversedDepth),it=this.localClippingEnabled,gt=Le.init(this.clippingPlanes,it),P=ie.get(M,F.length),P.init(),F.push(P),be.enabled===!0&&be.isPresenting===!0){let ze=I.xr.getDepthSensingMesh();ze!==null&&tc(ze,G,-1/0,I.sortObjects)}tc(M,G,0,I.sortObjects),P.finish(),I.sortObjects===!0&&P.sort(ee,ve),_e=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,_e&&ae.addToRenderList(P,M),this.info.render.frame++,gt===!0&&Le.beginShadows();let Z=E.state.shadowsArray;if(ye.render(Z,M,G),gt===!0&&Le.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Q&&R.hasRenderPass())===!1){let ze=P.opaque,Ie=P.transmissive;if(E.setupLights(),G.isArrayCamera){let He=G.cameras;if(Ie.length>0)for(let qe=0,ht=He.length;qe<ht;qe++){let dt=He[qe];qh(ze,Ie,M,dt)}_e&&ae.render(M);for(let qe=0,ht=He.length;qe<ht;qe++){let dt=He[qe];Qh(P,M,dt,dt.viewport)}}else Ie.length>0&&qh(ze,Ie,M,G),_e&&ae.render(M),Qh(P,M,G)}U!==null&&X===0&&(x.updateMultisampleRenderTarget(U),x.updateRenderTargetMipmap(U)),Q&&R.end(I),M.isScene===!0&&M.onAfterRender(I,M,G),Me.resetDefaultState(),k=-1,D=null,y.pop(),y.length>0?(E=y[y.length-1],x.setTextureUnits(E.state.textureUnits),gt===!0&&Le.setGlobalState(I.clippingPlanes,E.state.camera)):E=null,F.pop(),F.length>0?P=F[F.length-1]:P=null,V!==null&&V.renderEnd()};function tc(M,G,Y,Q){if(M.visible===!1)return;if(M.layers.test(G.layers)){if(M.isGroup)Y=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(G);else if(M.isLightProbeGrid)E.pushLightProbeGrid(M);else if(M.isLight)E.pushLight(M),M.castShadow&&E.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||Ye.intersectsSprite(M)){Q&&oe.setFromMatrixPosition(M.matrixWorld).applyMatrix4(re);let ze=le.update(M),Ie=M.material;Ie.visible&&P.push(M,ze,Ie,Y,oe.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||Ye.intersectsObject(M))){let ze=le.update(M),Ie=M.material;if(Q&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),oe.copy(M.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),oe.copy(ze.boundingSphere.center)),oe.applyMatrix4(M.matrixWorld).applyMatrix4(re)),Array.isArray(Ie)){let He=ze.groups;for(let qe=0,ht=He.length;qe<ht;qe++){let dt=He[qe],Je=Ie[dt.materialIndex];Je&&Je.visible&&P.push(M,ze,Je,Y,oe.z,dt)}}else Ie.visible&&P.push(M,ze,Ie,Y,oe.z,null)}}let Pe=M.children;for(let ze=0,Ie=Pe.length;ze<Ie;ze++)tc(Pe[ze],G,Y,Q)}function Qh(M,G,Y,Q){let{opaque:Z,transmissive:Pe,transparent:ze}=M;E.setupLightsView(Y),gt===!0&&Le.setGlobalState(I.clippingPlanes,Y),Q&&ge.viewport(J.copy(Q)),Z.length>0&&ya(Z,G,Y),Pe.length>0&&ya(Pe,G,Y),ze.length>0&&ya(ze,G,Y),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function qh(M,G,Y,Q){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Q.id]===void 0){let Je=Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Q.id]=new Un(1,1,{generateMipmaps:!0,type:Je?_i:Cn,minFilter:rs,samples:Math.max(4,tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let Pe=E.state.transmissionRenderTarget[Q.id],ze=Q.viewport||J;Pe.setSize(ze.z*I.transmissionResolutionScale,ze.w*I.transmissionResolutionScale);let Ie=I.getRenderTarget(),He=I.getActiveCubeFace(),qe=I.getActiveMipmapLevel();I.setRenderTarget(Pe),I.getClearColor(fe),Te=I.getClearAlpha(),Te<1&&I.setClearColor(16777215,.5),I.clear(),_e&&ae.render(Y);let ht=I.toneMapping;I.toneMapping=ei;let dt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),E.setupLightsView(Q),gt===!0&&Le.setGlobalState(I.clippingPlanes,Q),ya(M,Y,Q),x.updateMultisampleRenderTarget(Pe),x.updateRenderTargetMipmap(Pe),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let It=0,Ht=G.length;It<Ht;It++){let zt=G[It],{object:Pt,geometry:on,material:Fe,group:Pn}=zt;if(Fe.side===Wn&&Pt.layers.test(Q.layers)){let St=Fe.side;Fe.side=vn,Fe.needsUpdate=!0,Zh(Pt,Y,Q,on,Fe,Pn),Fe.side=St,Fe.needsUpdate=!0,Je=!0}}Je===!0&&(x.updateMultisampleRenderTarget(Pe),x.updateRenderTargetMipmap(Pe))}I.setRenderTarget(Ie,He,qe),I.setClearColor(fe,Te),dt!==void 0&&(Q.viewport=dt),I.toneMapping=ht}function ya(M,G,Y){let Q=G.isScene===!0?G.overrideMaterial:null;for(let Z=0,Pe=M.length;Z<Pe;Z++){let ze=M[Z],{object:Ie,geometry:He,group:qe}=ze,ht=ze.material;ht.allowOverride===!0&&Q!==null&&(ht=Q),Ie.layers.test(Y.layers)&&Zh(Ie,G,Y,He,ht,qe)}}function Zh(M,G,Y,Q,Z,Pe){M.onBeforeRender(I,G,Y,Q,Z,Pe),M.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),Z.onBeforeRender(I,G,Y,Q,M,Pe),Z.transparent===!0&&Z.side===Wn&&Z.forceSinglePass===!1?(Z.side=vn,Z.needsUpdate=!0,I.renderBufferDirect(Y,G,Q,Z,M,Pe),Z.side=Di,Z.needsUpdate=!0,I.renderBufferDirect(Y,G,Q,Z,M,Pe),Z.side=Wn):I.renderBufferDirect(Y,G,Q,Z,M,Pe),M.onAfterRender(I,G,Y,Q,Z,Pe)}function Ma(M,G,Y){G.isScene!==!0&&(G=Se);let Q=b.get(M),Z=E.state.lights,Pe=E.state.shadowsArray,ze=Z.state.version,Ie=pe.getParameters(M,Z.state,Pe,G,Y,E.state.lightProbeGridArray),He=pe.getProgramCacheKey(Ie),qe=Q.programs;Q.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?G.environment:null,Q.fog=G.fog;let ht=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;Q.envMap=N.get(M.envMap||Q.environment,ht),Q.envMapRotation=Q.environment!==null&&M.envMap===null?G.environmentRotation:M.envMapRotation,qe===void 0&&(M.addEventListener("dispose",Gt),qe=new Map,Q.programs=qe);let dt=qe.get(He);if(dt!==void 0){if(Q.currentProgram===dt&&Q.lightsStateVersion===ze)return Jh(M,Ie),dt}else Ie.uniforms=pe.getUniforms(M),V!==null&&M.isNodeMaterial&&V.build(M,Y,Ie),M.onBeforeCompile(Ie,I),dt=pe.acquireProgram(Ie,He),qe.set(He,dt),Q.uniforms=Ie.uniforms;let Je=Q.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Je.clippingPlanes=Le.uniform),Jh(M,Ie),Q.needsLights=Ld(M),Q.lightsStateVersion=ze,Q.needsLights&&(Je.ambientLightColor.value=Z.state.ambient,Je.lightProbe.value=Z.state.probe,Je.directionalLights.value=Z.state.directional,Je.directionalLightShadows.value=Z.state.directionalShadow,Je.spotLights.value=Z.state.spot,Je.spotLightShadows.value=Z.state.spotShadow,Je.rectAreaLights.value=Z.state.rectArea,Je.ltc_1.value=Z.state.rectAreaLTC1,Je.ltc_2.value=Z.state.rectAreaLTC2,Je.pointLights.value=Z.state.point,Je.pointLightShadows.value=Z.state.pointShadow,Je.hemisphereLights.value=Z.state.hemi,Je.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Je.spotLightMatrix.value=Z.state.spotLightMatrix,Je.spotLightMap.value=Z.state.spotLightMap,Je.pointShadowMatrix.value=Z.state.pointShadowMatrix),Q.lightProbeGrid=E.state.lightProbeGridArray.length>0,Q.currentProgram=dt,Q.uniformsList=null,dt}function Yh(M){if(M.uniformsList===null){let G=M.currentProgram.getUniforms();M.uniformsList=pr.seqWithValue(G.seq,M.uniforms)}return M.uniformsList}function Jh(M,G){let Y=b.get(M);Y.outputColorSpace=G.outputColorSpace,Y.batching=G.batching,Y.batchingColor=G.batchingColor,Y.instancing=G.instancing,Y.instancingColor=G.instancingColor,Y.instancingMorph=G.instancingMorph,Y.skinning=G.skinning,Y.morphTargets=G.morphTargets,Y.morphNormals=G.morphNormals,Y.morphColors=G.morphColors,Y.morphTargetsCount=G.morphTargetsCount,Y.numClippingPlanes=G.numClippingPlanes,Y.numIntersection=G.numClipIntersection,Y.vertexAlphas=G.vertexAlphas,Y.vertexTangents=G.vertexTangents,Y.toneMapping=G.toneMapping}function Rd(M,G){if(M.length===0)return null;if(M.length===1)return M[0].texture!==null?M[0]:null;A.setFromMatrixPosition(G.matrixWorld);for(let Y=0,Q=M.length;Y<Q;Y++){let Z=M[Y];if(Z.texture!==null&&Z.boundingBox.containsPoint(A))return Z}return null}function Id(M,G,Y,Q,Z){G.isScene!==!0&&(G=Se),x.resetTextureUnits();let Pe=G.fog,ze=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?G.environment:null,Ie=U===null?I.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:xt.workingColorSpace,He=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,qe=N.get(Q.envMap||ze,He),ht=Q.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,dt=!!Y.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Je=!!Y.morphAttributes.position,It=!!Y.morphAttributes.normal,Ht=!!Y.morphAttributes.color,zt=ei;Q.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(zt=I.toneMapping);let Pt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,on=Pt!==void 0?Pt.length:0,Fe=b.get(Q),Pn=E.state.lights;if(gt===!0&&(it===!0||M!==D)){let Dt=M===D&&Q.id===k;Le.setState(Q,M,Dt)}let St=!1;Q.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==Pn.state.version||Fe.outputColorSpace!==Ie||Z.isBatchedMesh&&Fe.batching===!1||!Z.isBatchedMesh&&Fe.batching===!0||Z.isBatchedMesh&&Fe.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Fe.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Fe.instancing===!1||!Z.isInstancedMesh&&Fe.instancing===!0||Z.isSkinnedMesh&&Fe.skinning===!1||!Z.isSkinnedMesh&&Fe.skinning===!0||Z.isInstancedMesh&&Fe.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Fe.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Fe.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Fe.instancingMorph===!1&&Z.morphTexture!==null||Fe.envMap!==qe||Q.fog===!0&&Fe.fog!==Pe||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==Le.numPlanes||Fe.numIntersection!==Le.numIntersection)||Fe.vertexAlphas!==ht||Fe.vertexTangents!==dt||Fe.morphTargets!==Je||Fe.morphNormals!==It||Fe.morphColors!==Ht||Fe.toneMapping!==zt||Fe.morphTargetsCount!==on||!!Fe.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(St=!0):(St=!0,Fe.__version=Q.version);let zn=Fe.currentProgram;St===!0&&(zn=Ma(Q,G,Z),V&&Q.isNodeMaterial&&V.onUpdateProgram(Q,zn,Fe));let ci=!1,Gi=!1,Os=!1,Lt=zn.getUniforms(),Wt=Fe.uniforms;if(ge.useProgram(zn.program)&&(ci=!0,Gi=!0,Os=!0),Q.id!==k&&(k=Q.id,Gi=!0),Fe.needsLights){let Dt=Rd(E.state.lightProbeGridArray,Z);Fe.lightProbeGrid!==Dt&&(Fe.lightProbeGrid=Dt,Gi=!0)}if(ci||D!==M){ge.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Lt.setValue(L,"projectionMatrix",M.projectionMatrix),Lt.setValue(L,"viewMatrix",M.matrixWorldInverse);let Wi=Lt.map.cameraPosition;Wi!==void 0&&Wi.setValue(L,he.setFromMatrixPosition(M.matrixWorld)),tt.logarithmicDepthBuffer&&Lt.setValue(L,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Lt.setValue(L,"isOrthographic",M.isOrthographicCamera===!0),D!==M&&(D=M,Gi=!0,Os=!0)}if(Fe.needsLights&&(Pn.state.directionalShadowMap.length>0&&Lt.setValue(L,"directionalShadowMap",Pn.state.directionalShadowMap,x),Pn.state.spotShadowMap.length>0&&Lt.setValue(L,"spotShadowMap",Pn.state.spotShadowMap,x),Pn.state.pointShadowMap.length>0&&Lt.setValue(L,"pointShadowMap",Pn.state.pointShadowMap,x)),Z.isSkinnedMesh){Lt.setOptional(L,Z,"bindMatrix"),Lt.setOptional(L,Z,"bindMatrixInverse");let Dt=Z.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),Lt.setValue(L,"boneTexture",Dt.boneTexture,x))}Z.isBatchedMesh&&(Lt.setOptional(L,Z,"batchingTexture"),Lt.setValue(L,"batchingTexture",Z._matricesTexture,x),Lt.setOptional(L,Z,"batchingIdTexture"),Lt.setValue(L,"batchingIdTexture",Z._indirectTexture,x),Lt.setOptional(L,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Lt.setValue(L,"batchingColorTexture",Z._colorsTexture,x));let Hi=Y.morphAttributes;if((Hi.position!==void 0||Hi.normal!==void 0||Hi.color!==void 0)&&Ue.update(Z,Y,zn),(Gi||Fe.receiveShadow!==Z.receiveShadow)&&(Fe.receiveShadow=Z.receiveShadow,Lt.setValue(L,"receiveShadow",Z.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&G.environment!==null&&(Wt.envMapIntensity.value=G.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=Cx()),Gi){if(Lt.setValue(L,"toneMappingExposure",I.toneMappingExposure),Fe.needsLights&&Pd(Wt,Os),Pe&&Q.fog===!0&&j.refreshFogUniforms(Wt,Pe),j.refreshMaterialUniforms(Wt,Q,Qe,rt,E.state.transmissionRenderTarget[M.id]),Fe.needsLights&&Fe.lightProbeGrid){let Dt=Fe.lightProbeGrid;Wt.probesSH.value=Dt.texture,Wt.probesMin.value.copy(Dt.boundingBox.min),Wt.probesMax.value.copy(Dt.boundingBox.max),Wt.probesResolution.value.copy(Dt.resolution)}pr.upload(L,Yh(Fe),Wt,x)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(pr.upload(L,Yh(Fe),Wt,x),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Lt.setValue(L,"center",Z.center),Lt.setValue(L,"modelViewMatrix",Z.modelViewMatrix),Lt.setValue(L,"normalMatrix",Z.normalMatrix),Lt.setValue(L,"modelMatrix",Z.matrixWorld),Q.uniformsGroups!==void 0){let Dt=Q.uniformsGroups;for(let Wi=0,Bs=Dt.length;Wi<Bs;Wi++){let $h=Dt[Wi];te.update($h,zn),te.bind($h,zn)}}return zn}function Pd(M,G){M.ambientLightColor.needsUpdate=G,M.lightProbe.needsUpdate=G,M.directionalLights.needsUpdate=G,M.directionalLightShadows.needsUpdate=G,M.pointLights.needsUpdate=G,M.pointLightShadows.needsUpdate=G,M.spotLights.needsUpdate=G,M.spotLightShadows.needsUpdate=G,M.rectAreaLights.needsUpdate=G,M.hemisphereLights.needsUpdate=G}function Ld(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(M,G,Y){let Q=b.get(M);Q.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),b.get(M.texture).__webglTexture=G,b.get(M.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:Y,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,G){let Y=b.get(M);Y.__webglFramebuffer=G,Y.__useDefaultFramebuffer=G===void 0};let Dd=L.createFramebuffer();this.setRenderTarget=function(M,G=0,Y=0){U=M,W=G,X=Y;let Q=null,Z=!1,Pe=!1;if(M){let Ie=b.get(M);if(Ie.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(L.FRAMEBUFFER,Ie.__webglFramebuffer),J.copy(M.viewport),ne.copy(M.scissor),ue=M.scissorTest,ge.viewport(J),ge.scissor(ne),ge.setScissorTest(ue),k=-1;return}else if(Ie.__webglFramebuffer===void 0)x.setupRenderTarget(M);else if(Ie.__hasExternalTextures)x.rebindTextures(M,b.get(M.texture).__webglTexture,b.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let ht=M.depthTexture;if(Ie.__boundDepthTexture!==ht){if(ht!==null&&b.has(ht)&&(M.width!==ht.image.width||M.height!==ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");x.setupDepthRenderbuffer(M)}}let He=M.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Pe=!0);let qe=b.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(qe[G])?Q=qe[G][Y]:Q=qe[G],Z=!0):M.samples>0&&x.useMultisampledRTT(M)===!1?Q=b.get(M).__webglMultisampledFramebuffer:Array.isArray(qe)?Q=qe[Y]:Q=qe,J.copy(M.viewport),ne.copy(M.scissor),ue=M.scissorTest}else J.copy(ce).multiplyScalar(Qe).floor(),ne.copy(Re).multiplyScalar(Qe).floor(),ue=ke;if(Y!==0&&(Q=Dd),ge.bindFramebuffer(L.FRAMEBUFFER,Q)&&ge.drawBuffers(M,Q),ge.viewport(J),ge.scissor(ne),ge.setScissorTest(ue),Z){let Ie=b.get(M.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ie.__webglTexture,Y)}else if(Pe){let Ie=G;for(let He=0;He<M.textures.length;He++){let qe=b.get(M.textures[He]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+He,qe.__webglTexture,Y,Ie)}}else if(M!==null&&Y!==0){let Ie=b.get(M.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ie.__webglTexture,Y)}k=-1},this.readRenderTargetPixels=function(M,G,Y,Q,Z,Pe,ze,Ie=0){if(!(M&&M.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=b.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ze!==void 0&&(He=He[ze]),He){ge.bindFramebuffer(L.FRAMEBUFFER,He);try{let qe=M.textures[Ie],ht=qe.format,dt=qe.type;if(M.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ie),!tt.textureFormatReadable(ht)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(dt)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=M.width-Q&&Y>=0&&Y<=M.height-Z&&L.readPixels(G,Y,Q,Z,O.convert(ht),O.convert(dt),Pe)}finally{let qe=U!==null?b.get(U).__webglFramebuffer:null;ge.bindFramebuffer(L.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(M,G,Y,Q,Z,Pe,ze,Ie=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=b.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ze!==void 0&&(He=He[ze]),He)if(G>=0&&G<=M.width-Q&&Y>=0&&Y<=M.height-Z){ge.bindFramebuffer(L.FRAMEBUFFER,He);let qe=M.textures[Ie],ht=qe.format,dt=qe.type;if(M.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ie),!tt.textureFormatReadable(ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Je),L.bufferData(L.PIXEL_PACK_BUFFER,Pe.byteLength,L.STREAM_READ),L.readPixels(G,Y,Q,Z,O.convert(ht),O.convert(dt),0);let It=U!==null?b.get(U).__webglFramebuffer:null;ge.bindFramebuffer(L.FRAMEBUFFER,It);let Ht=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await rf(L,Ht,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Je),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Pe),L.deleteBuffer(Je),L.deleteSync(Ht),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,G=null,Y=0){let Q=Math.pow(2,-Y),Z=Math.floor(M.image.width*Q),Pe=Math.floor(M.image.height*Q),ze=G!==null?G.x:0,Ie=G!==null?G.y:0;x.setTexture2D(M,0),L.copyTexSubImage2D(L.TEXTURE_2D,Y,0,0,ze,Ie,Z,Pe),ge.unbindTexture()};let Nd=L.createFramebuffer(),Ud=L.createFramebuffer();this.copyTextureToTexture=function(M,G,Y=null,Q=null,Z=0,Pe=0){let ze,Ie,He,qe,ht,dt,Je,It,Ht,zt=M.isCompressedTexture?M.mipmaps[Pe]:M.image;if(Y!==null)ze=Y.max.x-Y.min.x,Ie=Y.max.y-Y.min.y,He=Y.isBox3?Y.max.z-Y.min.z:1,qe=Y.min.x,ht=Y.min.y,dt=Y.isBox3?Y.min.z:0;else{let Wt=Math.pow(2,-Z);ze=Math.floor(zt.width*Wt),Ie=Math.floor(zt.height*Wt),M.isDataArrayTexture?He=zt.depth:M.isData3DTexture?He=Math.floor(zt.depth*Wt):He=1,qe=0,ht=0,dt=0}Q!==null?(Je=Q.x,It=Q.y,Ht=Q.z):(Je=0,It=0,Ht=0);let Pt=O.convert(G.format),on=O.convert(G.type),Fe;G.isData3DTexture?(x.setTexture3D(G,0),Fe=L.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(x.setTexture2DArray(G,0),Fe=L.TEXTURE_2D_ARRAY):(x.setTexture2D(G,0),Fe=L.TEXTURE_2D),ge.activeTexture(L.TEXTURE0),ge.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,G.flipY),ge.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),ge.pixelStorei(L.UNPACK_ALIGNMENT,G.unpackAlignment);let Pn=ge.getParameter(L.UNPACK_ROW_LENGTH),St=ge.getParameter(L.UNPACK_IMAGE_HEIGHT),zn=ge.getParameter(L.UNPACK_SKIP_PIXELS),ci=ge.getParameter(L.UNPACK_SKIP_ROWS),Gi=ge.getParameter(L.UNPACK_SKIP_IMAGES);ge.pixelStorei(L.UNPACK_ROW_LENGTH,zt.width),ge.pixelStorei(L.UNPACK_IMAGE_HEIGHT,zt.height),ge.pixelStorei(L.UNPACK_SKIP_PIXELS,qe),ge.pixelStorei(L.UNPACK_SKIP_ROWS,ht),ge.pixelStorei(L.UNPACK_SKIP_IMAGES,dt);let Os=M.isDataArrayTexture||M.isData3DTexture,Lt=G.isDataArrayTexture||G.isData3DTexture;if(M.isDepthTexture){let Wt=b.get(M),Hi=b.get(G),Dt=b.get(Wt.__renderTarget),Wi=b.get(Hi.__renderTarget);ge.bindFramebuffer(L.READ_FRAMEBUFFER,Dt.__webglFramebuffer),ge.bindFramebuffer(L.DRAW_FRAMEBUFFER,Wi.__webglFramebuffer);for(let Bs=0;Bs<He;Bs++)Os&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,b.get(M).__webglTexture,Z,dt+Bs),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,b.get(G).__webglTexture,Pe,Ht+Bs)),L.blitFramebuffer(qe,ht,ze,Ie,Je,It,ze,Ie,L.DEPTH_BUFFER_BIT,L.NEAREST);ge.bindFramebuffer(L.READ_FRAMEBUFFER,null),ge.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(Z!==0||M.isRenderTargetTexture||b.has(M)){let Wt=b.get(M),Hi=b.get(G);ge.bindFramebuffer(L.READ_FRAMEBUFFER,Nd),ge.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ud);for(let Dt=0;Dt<He;Dt++)Os?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Wt.__webglTexture,Z,dt+Dt):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Wt.__webglTexture,Z),Lt?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Hi.__webglTexture,Pe,Ht+Dt):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Hi.__webglTexture,Pe),Z!==0?L.blitFramebuffer(qe,ht,ze,Ie,Je,It,ze,Ie,L.COLOR_BUFFER_BIT,L.NEAREST):Lt?L.copyTexSubImage3D(Fe,Pe,Je,It,Ht+Dt,qe,ht,ze,Ie):L.copyTexSubImage2D(Fe,Pe,Je,It,qe,ht,ze,Ie);ge.bindFramebuffer(L.READ_FRAMEBUFFER,null),ge.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Lt?M.isDataTexture||M.isData3DTexture?L.texSubImage3D(Fe,Pe,Je,It,Ht,ze,Ie,He,Pt,on,zt.data):G.isCompressedArrayTexture?L.compressedTexSubImage3D(Fe,Pe,Je,It,Ht,ze,Ie,He,Pt,zt.data):L.texSubImage3D(Fe,Pe,Je,It,Ht,ze,Ie,He,Pt,on,zt):M.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Pe,Je,It,ze,Ie,Pt,on,zt.data):M.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Pe,Je,It,zt.width,zt.height,Pt,zt.data):L.texSubImage2D(L.TEXTURE_2D,Pe,Je,It,ze,Ie,Pt,on,zt);ge.pixelStorei(L.UNPACK_ROW_LENGTH,Pn),ge.pixelStorei(L.UNPACK_IMAGE_HEIGHT,St),ge.pixelStorei(L.UNPACK_SKIP_PIXELS,zn),ge.pixelStorei(L.UNPACK_SKIP_ROWS,ci),ge.pixelStorei(L.UNPACK_SKIP_IMAGES,Gi),Pe===0&&G.generateMipmaps&&L.generateMipmap(Fe),ge.unbindTexture()},this.initRenderTarget=function(M){b.get(M).__webglFramebuffer===void 0&&x.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?x.setTextureCube(M,0):M.isData3DTexture?x.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?x.setTexture2DArray(M,0):x.setTexture2D(M,0),ge.unbindTexture()},this.resetState=function(){W=0,X=0,U=null,ge.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};var _="#17232a",Ft="#173944",ot="#276069",bt="#59928c",Ne="#fff0c9",xe="#f7d996",Mt="#c88237",me="#f6b93f",Ze="#d83d28",pt="#f4562e",Et="#812c28",Ct="#ff9560",Ce="#fff7db",yn=Math.PI;var Zt='Georgia,"Times New Roman",serif',Oe,Cl;function Yt(){return Cl=Math.imul(Cl,1664525)+1013904223>>>0,Cl/4294967296}function Qn(i,e=1.6,t=1800,n=960){let s=document.createElement("canvas");return s.width=Math.round(t*e),s.height=Math.round(n*e),Oe=s.getContext("2d",{willReadFrequently:!0}),Oe.scale(e,e),Oe.lineJoin=Oe.lineCap="round",Cl=903101,i(),s}function q(i,e,t,n,s=1,r=s){Oe.save(),Oe.translate(i,e),Oe.rotate(t),Oe.scale(s,r),n(),Oe.restore()}function Ut(i,e=1800/2){for(let t of[1,-1])q(t===1?0:2*e,0,0,i,t,1)}function Rl(i,e,t,n){e&&(Oe.fillStyle=e,Oe.fill(i)),t&&n&&(Oe.strokeStyle=t,Oe.lineWidth=n,Oe.stroke(i))}function z(i,e,t=_,n=5){Rl(new Path2D(i),e,t,n)}function B(i,e=_,t=4){z(i,null,e,t)}function Be(i,e,t,n,s,r=_,a=5,o=0){let l=new Path2D;l.ellipse(i,e,t,n,o,0,yn*2),Rl(l,s,r,a)}function K(i,e,t,n,s=null,r=4){Be(i,e,t,t,n,s,r)}function C(i,e,t,n,s,r,a=null,o=4){let l=new Path2D;l.roundRect(i,e,t,n,s),Rl(l,r,a,o)}function Il(i){Oe.save(),Oe.globalCompositeOperation="destination-out",i(),Oe.restore()}function gr(i,e){Oe.save(),Oe.clip(new Path2D(i)),e(),Oe.restore()}function Tt(i,e,t,n,s,r=Zt,a=800,o=0,l="",c=1){Oe.font=a+" "+n+"px "+r,Oe.textAlign="center",Oe.textBaseline="middle",Oe.letterSpacing=o+"px",l&&(Oe.strokeStyle=l,Oe.lineWidth=c,Oe.strokeText(i,e+o/2,t)),Oe.fillStyle=s,Oe.fillText(i,e+o/2,t),Oe.letterSpacing="0px"}function Mi(i,e,t,n=Ne,s=4,r=.32,a=0){q(i,e,a,()=>{let o=new Path2D;for(let l=0;l<s*2;l++){let c=l*yn/s,h=l%2?t*r:t;o.lineTo(Math.sin(c)*h,-Math.cos(c)*h)}o.closePath(),Rl(o,n)})}function Pl(i,e,t,n,s=.5){gr(i,()=>{for(let r=-1e3;r<1600;r+=t)B("M"+r+" -100 l"+s*1100+" 1100",e,n)})}var ca=null;function Ll(i,e,t){let n=ca;ca={scale:i,list:e};try{return t()}finally{ca=n}}function ha(i,e,t,n){if(!ca){n(Hf(0,i),i);return}let{scale:s,list:r}=ca,{a,b:o,c:l,d:c,e:h,f:u}=Oe.getTransform();r.push({seed:i,role:e,bounds:t,draw:n,matrix:[a,o,l,c,h,u].map(f=>f/s)})}function Hf(i,e){if(!e)return i;let t=e*2654435761>>>0;return i*(.81+.35*((t&1023)/1023))+(t>>>10)/4194304*8}function Ph(i,e,t){let n=Oe;Oe=i;try{for(let s of e)Oe.save(),Oe.transform(...s.matrix),s.draw(Hf(t,s.seed),s.seed),Oe.restore()}finally{Oe=n}}var tn="#153535",hs="#204646",Ge="#dc9b42",fn="#95cebb";var _t="#10272b",Ps="#b04429",Wf='Georgia,"Times New Roman",serif',qn='Futura,"Trebuchet MS",Arial,sans-serif',ua=[900,72];function cs(i,e,t=4){K(i,e,t+1,_t),K(i,e-1,t,Ge),B("M"+(i-t*.46)+" "+(e+t*.32)+"l"+t*.92+" "+-t*.92,_t,t/3)}function Xf(){C(0,0,1800,960,16,"#c08946"),C(6,6,1788,948,11,tn,_t,5),C(15,14,1770,932,6,null,Ge,5),C(23,22,1754,916,3,null,xe,1.6);for(let i=0;i<11e3;i++){let e=Yt()*1800,t=Yt()*960;(e<70||e>1730||t<110||t>840)&&C(e,t,Yt()*3,.8,0,Yt()>.5?"#ffdb913d":"#06181a78")}}function Ix(i,e){q(i,e,0,()=>{for(let t=-2;t<3;t++){let n=25-Math.abs(t)*7;C(t*9-3,-n,6,n+17,0,t===0?xe:Ge)}B("M0 -25V-33M-18 22H18",xe,2.4)})}function Qf(){Xf();let i="M65 865V160L92 159V121H128V89H247V68H1553V89H1672V121H1708V159H1735V865Z";for(let[e,t]of[[36,_t],[29,Mt],[22,xe],[16,Ps],[9,_t],[4,me]])B(i,t,e);Ut(()=>{B("M34 151V33H215M42 148V41H190 M50 140V50H158",Ge,3.6),B("M81 48V103H155M64 127H77M32 838V182 M44 838V182",me,2),Ix(79,79);for(let e of[170,841])cs(40,e,6);for(let e of[235,435,636,800])z("M39 "+e+"l7 13 -7 13 -7 -13Z",Ge,xe,1);for(let e=0;e<3;e++)B("M"+(269+e*28)+" "+(34+e*7)+" H796",e===1?xe:Ge,2.8);for(let e of[78,278,562])cs(e,904,6);for(let e of[883,922])B("M104 "+e+"H556",Ge,2);for(let e of[121,139,157,480,498,516])z("M"+e+" 892 l7 11 -7 10 -7 -10Z",me,null)}),C(252,896,48,15,0,tn),C(1500,896,48,15,0,tn),Tt("VOL.   02",320,903,25,xe,qn,800,6),Tt("9   TO   5",1480,903,25,xe,qn,800,6),Il(()=>z(i,_,null))}function qf(){Ut(()=>{z("M713 30H900V113H808L796 94H764L751 77H727Z",Ge,_,5),z("M735 40H900V105H812L800 84H775L760 67H748Z",tn,_,3);for(let i=0;i<3;i++)B("M"+(754+24*i)+" "+(50+i*15)+"h100",me,5)}),q(...ua,0,()=>{K(0,0,71,_t,Ge,5),K(0,0,61,Ge,xe,3),K(0,0,54,Ce,_t,6);for(let i=0;i<60;i++)q(0,0,yn*i/30,()=>C(-1.5,-50,i%5?1.8:4.5,i%5?4:10,1,_t));B("M0 0L-31 0M0 0V-36",_,7),K(0,0,6,_t)})}function Zf(){q(...ua,.27,()=>{z("M-3 15L-1 -46L2 -39L3 15Z",pt,Et,1.5),K(0,0,5,pt,_,1.5)})}function Yf(){let i="M542 860H582V844H636V828H1164V844H1218V860H1258V931H542Z";z(i,Ge,_,6),B(i,xe,2),z("M557 870H595V854H647V839H1153V854H1205V870H1243V921H557Z",Ps,_,5),Ut(()=>{for(let e=0;e<3;e++)C(568+e*18,884+e*10,66-e*18,5,1,xe);cs(608,869,5)}),Tt("OPEN  PLAN",901,886,70,Et,Wf,900,7,Et,4),Tt("OPEN  PLAN",900,882,70,Ce,Wf,900,7)}function Jf(){Xf(),C(235,86,1330,785,2,null,Ge,4),C(248,99,1304,759,0,null,Ge,2);for(let i=0;i<26;i++)q(775,760,(i-12.5)*.082,()=>B("M0 0V-521","#365852",4));for(let i=0;i<18;i++){let e=Yt()*240+85;C(277+i*69,826-e,71,e,0,i%2?Ft:hs,_t,4);for(let t=0;t<3;t++)for(let n=0;n<(e-28)/25;n++)C(290+i*69+t*19,842-e+n*25,8,13,0,Yt()>.68?me:bt)}q(699,822,0,()=>{for(let i=-3;i<=3;i++){let e=510-Math.abs(i)*82;C(i*79-39,-e,78,e,1,Ge,_t,6);for(let t=0;t<3;t++){C(i*79-30+t*21,9-e,16,e-11,0,tn);for(let n=19-e;n<-22;n+=28)C(i*79-28+t*21,n,12,19,0,Yt()>.53?xe:"#3d6962")}}B("M0 -510V-564",me,5),K(0,-564,7,Ze)}),Tt("OPEN  PLAN",900,191,112,xe,Zt,900,20),q(1235,433,0,()=>{C(-249,-123,498,246,8,_,Ge,6),Tt("A WINDOW",0,-60,49,Ce,qn,800,3),Tt("FOR EVERYONE",0,2,45,me,qn,800,3),Tt("* One window. Shared.",0,75,28,xe,Zt,600,1)}),Tt("TUNNEL THEATRE    \u2022    BOOK TWO    \u2022    THE OFFICE COLLECTION",900,912,21,xe,qn,600,6)}function $f(){C(0,0,80,960,0,"#dfae68");for(let i of[0,7,70,77])C(i,0,3,960,0,Mt);for(let i=0;i<8;i++)q(40,120*i+60,0,()=>{C(-23,-55,46,110,20,hs,_,2);for(let e=0;e<4;e++)C(-13,-40+22*e,26,14,2,(i+e)%4?fn:xe);C(-2,-44,4,90,1,tn)})}var Bi=["Open Plan","Mailroom","Switchboard","Accounts","Drafting","Canteen","Boardroom","The Assistants","Corner Office"],fa=[1,1,.935,.807,.68,.566,.46,.375,.3],Sn=[null,[_t,"#215353","#4e9491","#abdace",Ge],["#342b29","#874434","#d07547","#ffcc7d","#fedd9f"],["#152f34","#31635c","#639583","#bed69e",me],["#132b43","#255677","#527f91","#95d1d6","#fbc55f"],["#6e2825","#b9402b","#ed7941","#ffcb85",xe],["#2b3338","#286257","#5aa37f","#c7dec0",Ge],["#51282d","#873a34","#d57041","#ffbc70",xe],[_t,tn,ot,bt,Ge]],Dl=(i,e)=>q(900,480,0,()=>{Oe.translate(-900,-480),e()},fa[i]);function Kf(i,e,t,n,s){q(i,e,0,()=>{z("M0 0H"+t+"L0 "+n+"Z",s[0],_,4);for(let r=0;r<5;r++){let a=12+(t-26)*r/5;C(a,9,7,(1-a/t)*n-8,2,s[2])}B("M0 "+n+"L"+t+" 0",Ge,6),B("M0 "+(n-11)+"L"+(t-14)+" 0",xe,2)})}function Rn(i,e,t,n,s,r=!0){q(i,e,0,()=>{C(0,0,t,n,1,s[0],_,4);let a=Math.floor(t/72),o=t/a;for(let l=0;l<a;l++){let c=o*l;if(r){let h="M"+(c+2)+" "+(n-5)+"l"+(o/2-2)+" "+(10-n)+"l"+(o/2-2)+" "+(n-10);B(h,s[2],7),B(h,s[3],1.3)}else C(c+7,6,o-14,n-12,3,s[1],s[2],2);K(c+o*.5,6,3.2,xe),K(c+3,n-5,3,s[4])}C(-3,-6,t+6,10,0,s[2],_,3),C(-3,n-4,t+6,9,0,s[1],_,3),C(-2,-5,t+4,3,1,xe),C(-2,n-4,t+4,2,1,Ge)})}function Mn(i,e,t,n,s){q(i,e,0,()=>{C(0,0,t,n,0,s[0],_t,4),C(2,0,t*.73,n,1,s[1]);for(let r=0;r<3;r++){let a=t*.09+r*t*.238;C(a,32,t*.152,n-71,4,s[0],_,2),C(a+2,34,t*.078,n-78,2,s[2])}C(t*.8,0,t*.05,n,1,s[4]);for(let r of[0,1])q(0,r*n,0,()=>{C(-6,23,t+12,14,2,s[1],_t,3),C(-10,0,t+20,25,2,s[2],_,4),C(-12,-2,t+24,8,2,s[4],_t,2);for(let a=0;a<3;a++)K((a+.5)*t/3,15,3.2,Ne,_,1.3)},1,1-2*r)})}function us(i,e,t,n,s,r=!1){q(i,e,0,()=>{C(-8,-8,t+16,n+16,6,s[0],_t,4),C(0,0,t,n,5,r?"#ffc76d":"#a6dedb",s[3],4),Oe.save(),Oe.beginPath(),Oe.rect(0,0,t,n),Oe.clip(),C(0,n*.44,t,n*.56,0,r?"#ffdfa2":"#d9f0d5");for(let o=0;o<6;o++){let l=t/5,c=n*(.52+Yt()*.31);C(o*l,c,l+2,n,0,r?"#d9905d":"#75adb3");for(let h=0;h<5;h++)C(o*l+4,c+6+14*h,l*.36,7,1,xe)}for(let o of[t*.33,t*.48,t*1.18])B("M"+o+" 0l-"+n*.54+" "+n,"#fffcec74",t*.084);Oe.restore();let a=Math.max(2,Math.round(t/68));for(let o=1;o<a;o++)C(t*o/a-4,0,8,n,0,s[0]);for(let o of[.23,.67])C(0,o*n,t,7,0,s[0]);C(-13,n,t+26,14,1,s[2],s[0],4)})}function fs(i,e,t,n=1){q(i,e,0,()=>{B("M0 -5V"+t,_,8),B("M0 0V"+t,Ge,3),q(0,t,0,()=>{K(0,9,30,"#ffdb83",_,5),K(-3,7,25,Ce),z("M-60 5L-46 -12L-21 -19L-13 -34H13L21 -19L46 -12L60 5Z",ot,_,5),B("M-49 -2L0 -13L49 -2",fn,4),C(-65,0,130,10,3,Ge,_,4)})},n)}function In(i,e,t,n=286,s=31,r=tn){q(i,e,0,()=>{C(-n/2,-28,n,56,5,Ge,_t,5),C(5-n/2,-23,n-10,46,4,r,xe,2),Tt(t,0,0,s,Ce,qn,800,2);for(let a of[-1,1])K((n/2-16)*a,0,4,me)})}function Lh(i){let e=Sn[i];C(0,0,1800,960,9,e[1]);for(let t=0;t<956;t+=30){C(0,t,1800,2,0,e[0]);for(let n=t%60*1.6;n<1800;n+=108)C(n,t,3,31,0,e[0])}for(let t=110;t<850;t+=254){for(let n=0;n<9;n++)us(26+n*197,t,166,203,e,i%2===0);Rn(0,t+213,1800,27,e,!1)}Rn(0,18,1800,54,e);for(let t=0;t<10;t++)Mn(197*t-2,69,31,814,e);C(0,847,1800,113,0,e[0]),Rn(0,862,1800,54,e),C(8,7,1784,944,4,null,e[4],4),i>1&&In(900,46,"0"+i+"   /   "+Bi[i].toUpperCase(),445,29,e[0])}function Nl(i,e=811){let t=Sn[i],n=(r,a,o,l,c)=>{let h=u=>u-480;z("M"+(900+h(o)*r)+" "+o+"L"+(900+h(o)*a)+" "+o+"L"+(900+h(l)*a)+" "+l+"L"+(900+h(l)*r)+" "+l+"Z",c,null)};C(-1900,e,5600,1400,0,t[1]);let s=0;for(let r=e;r<2170;r=480+(r-480)*1.13,s++)for(let a=-40;a<40;a++)n(a*.222,(a+1)*.222,r,480+(r-480)*1.13+1,(a+s)%2?t[3]:Ne);for(let r of[-1,1])n(r*.294,r*.32,e,2200,_),n(r*.32,r*.36,e,2200,Ge),n(r*.36,r*.38,e,2200,t[0]);n(-.294,.294,e,2200,"#bb4028");for(let r=e+18;r<2100;r=480+(r-480)*1.23)q(900,r,0,()=>{z("M-70 5L0 -9L70 5L0 18Z",null,me,3),z("M-24 4L0 0L24 4L0 9Z",me,null)},(r-480)/420)}function jf(i,e){let t=Sn[i],n=[0,56,115,187,136,132,164,122][i],s=[0,175,92,171,115,220,99,202][i],r=[0,21,65,54,72,47,61,56][i],a="M"+n+" 830V"+(r+s)+"Q"+n+" "+r+" "+(n+s)+" "+r+"H"+(1800-n-s)+"Q"+(1800-n)+" "+r+" "+(1800-n)+" "+(r+s)+"V830Z";C(-30,-18,1860,931,0,t[1]);for(let o=0;o<7;o++)B(a,[t[0],t[2],t[3],t[0],t[1],t[4],t[0]][o],[162,141,129,106,87,32,20][o]);if(Oe.save(),Oe.setLineDash([7,23]),B(a,t[3],72),Oe.restore(),B(a,t[1],53),B(a,t[4],29),B(a,_t,14),e?gr(a,()=>{C(0,0,1800,960,0,t[2]);for(let o of[124,446])for(let l=0;l<8;l++)us(69+207*l,o,175,278,t,i%3===0);Rn(0,414,1800,32,t),C(0,733,1800,112,0,t[0]);for(let o=0;o<1800;o+=70)C(o+12,748,52,74,2,t[1],t[2],3)}):Il(()=>z(a,_,null)),Ut(()=>{let o=i===1?66:78;Mn(n-o+6,r+s,o,848-r-s,t),Kf(n+3,r+s,98,92,t);for(let l=0;l<5;l++){let c=yn*l/10,h=n+s-(s+40)*Math.cos(c),u=r+s-(s+40)*Math.sin(c);K(h,u,5,Ne,_t,2)}}),i!==3&&i!==5&&i!==7){Rn(194,r+4,1412,30,t);for(let o of[441,1359])fs(o,r+25,95,.94)}}function Ul(i,e,t,n=!1){let s=Sn[i];Ut(()=>{let r=n?491:t;Kf(r-62,e+28,108,100,s),Mn(r-132,e+25,66,835-e,s);for(let a=0;a<2;a++)us(49+a*(r-80)/2,e+86,(r-80)/2-37,635-e*.76,s,!0);if(!n){C(-8,59,t+13,e-71,0,s[1],_,4);for(let a=0;a<3;a++)us(18+a*(t-20)/3,85,(t-20)/3-30,e-135,s,i===2);Mn(t-28,51,44,e-58,s),Rn(-9,e,t+36,40,s)}}),n&&Rn(0,e,1800,42,s)}function Fl(i,e=22,t=_){B(i,_,e+6),B(i,t,e),Oe.save(),Oe.translate(-e*.16,-e*.17),B(i,t===_?"#31464b":bt,e*.15),Oe.restore()}function bn(i,e,t=0,n=1,s="point",r=1){q(i,e,t,()=>{s==="point"?(z("M-4 -18 Q-1 -51 34 -52 Q48 -51 47 -36 L90 -47 Q118 -53 122 -37 Q126 -23 96 -19 L65 -11 C94 -9 87 11 75 15 C90 27 72 45 55 41 C38 56 8 46 1 29Z",Ce,_,6),z("M27 -31 Q53 -56 58 -28 Q61 -12 40 -7 Q46 15 33 19",Ne,_,5),B("M65 -11Q43 -7 51 7 Q55 17 75 15 M57 15Q40 27 55 41 M13 4L23 0 M14 14L24 10",_,4)):s==="open"?(z("M0 21 Q12 45 40 41 L83 56 Q104 62 99 43 L73 26 L111 32 Q134 30 116 11 L77 3 L113 -5 Q136 -17 109 -28 L57 -18 Q41 -21 51 -34 C74 -73 44 -76 19 -42 Q4 -27 0 -17Z",Ne,_,6),B("M32 -21Q55 -5 40 17 M16 -5L28 0 M16 7L28 12",_,4),B("M66 -10L110 -18 M70 14L108 20",Ce,8)):(z("M0 -28 Q2 -56 29 -54 Q55 -61 65 -42 Q94 -40 88 -12 Q100 5 82 22 Q73 49 46 43 Q12 51 0 21Z",Ce,_,6),z("M38 -43 C-1 -14 28 7 49 -9 Q72 -34 42 -38 Q75 -27 60 -7",Ne,_,5),B("M60 -7Q46 12 80 14 M63 14 Q53 30 81 30 M14 10L29 13 M9 20L24 23",_,4)),C(-17,-29,26,63,13,xe,_,5),C(-14,-26,14,49,6,Ce)},n*r,n)}function ed(i,e,t=0,n=1,s=1,r=me){q(i,e,t,()=>{z("M-22 -26 Q-33 1 -25 18 Q-19 29 14 25 Q87 43 103 13 Q111 -21 80 -35 Q56 -46 25 -21 L18 -29Z",r,_,6),z("M-27 8 Q-6 1 18 10 Q80 28 102 3 Q111 40 30 31 L-20 25Q-34 23 -27 8Z",xe,_,5),B("M18 -16 L30 -5 M28 -22 L40 -12 M40 -27 L48 -20",_,4),Be(72,-19,15,6,Ne,null,0,.19),C(-25,-36,48,18,9,Ce,_,5)},n*s,n)}var xr="#ffcb88",pa="#8bc6ad",Bl="#376694",Dh="#b5d1c3",td="#b05d39",kl=1;function ds(i,e,t=1,n=3,s=0,r=!1){q(i,e,0,()=>{for(let a of[-12,12]){Be(a,0,12.6,18,Ce,_,2.8,-.12);let o=a+n;Be(o,s,8,13,_,null),q(o,s,0,()=>z("M-10 -9 L0 -2 L-10 1Z",Ce,null)),K(o+2,s-7,2,Ce)}r&&B("M-22 -9l-7 -5 M-18 -15l-4 -7 M17 -17l3 -6 M22 -12l7 -4",_,3.6)},t,t*kl)}function id(i,e,t=1){q(i,e,0,()=>{z("M-24 -5Q-3 4 20 -14Q16 13 -3 13Q-15 13 -24 -5Z",_,_,2.5),z("M-19 -1Q0 4 16 -9L11 0Q1 6 -14 4Z",Ce,null),z("M-11 9Q-6 2 6 7Q-1 13 -11 9",pt,null),B("M-25 0Q-27 -5 -21 -8",_,2.7)},t)}function Nh(i,e,t=Ze){q(i,e,-.09,()=>{z("M0 0Q-31 -25 -20 12L0 5Q24 19 20 -12Z",t,_,3.2),K(-1,1,6,me,_,2.7)})}var{sin:dn,cos:ki,PI:da}=Math,Px=[[-20,71,55,39,2.2,10],[-13,79,51,49,2.52,11],[-23,72,48,29,1.8,7],[-16,71,51,35,2.01,8],[-14,83,72,62,3.45,19],[-20,74,60,50,2.85,14],[-6,73,58,42,1.53,9],[-22,67,33,21,1.39,5]];function Lx(i,e,t){let[n,s,r,a,o,l]=Px[i],c=da*o*e,h=dn(c),u=ki(c),f=dn(c*2-.4),d=dn(2*c+.34),m=(i===7?13:4)*h,v=-3-l*d*.7,p=dn(c*.52+t);return{x:n,h:s,r,lift:a,p:c,s:h,c:u,beat:f,up:d,dx:m,dy:v,slow:p}}function Dx(i,{x:e,h:t,r:n,lift:s,p:r,dx:a,dy:o}){let l=[me,Ze,Mt,pt,Ct,me,Et,Ze][i];for(let c of[-1,1]){let h=r/(da*2)+(c<0?.5:0),u=h-Math.floor(h),f=Math.max(0,2*u-1),d=2*u,m=u>.5,v=dn(f*da),p=m?-ki(f*da):1-2*d,g=m?v*(1.36*ki(f*da)+.17):0,S=e-a+n*p+c*5,T=-15-o-s*v-13*Math.max(0,g),A=e+c*12,P=(S+A)*.5+8+v*(i===4?68:47),E=(-t+T)*.5-v*24;Fl("M"+A+" "+-t+" Q"+P+" "+E+" "+S+" "+(T-1),12),ed(S,T,g,.51,1,l)}}function ii(i,e,t,n,s){return[i+n*ki(t)-s*dn(t),e+n*dn(t)+s*ki(t)]}function pn(i,e,t,n,s,r,a,o=10){Fl("M"+i+" "+e+" C"+t+" "+n+" "+s+" "+r+" "+a.join(" "),o)}function Ol(i,e,t,n,s,r){q(i,e,t,()=>{C(-n/2,-s,n,s,3,r,_,4),C(-n/2+2,-s+2,6,s-4,1,Mt),C(-5,-s+2,11,s-4,1,xe,_,1.8),C(10,-s+6,14,10,1,Ce,_,1.5),B("M12 "+(10-s)+"h8",Ft,1.5)})}function Nx({p:i,s:e,c:t,beat:n,up:s,slow:r,dx:a,dy:o}){let l=54+6*t,c=-84-9*n,h=.053+.124*e,u=ii(l,c,h,-38,-10);pn(-12,-131,5,-83,40,-67,ii(l,c,h,23,-24)),z("M-51 -147 L-12 -151Q4 -121 12 -71Q-7 -47 -62 -71Q-48 -94 -51 -147Z",Bl),z("M-50 -146L-18 -125L-13 -149Z",xe,_,3),B("M-16 -126L-6 -67 M-50 -83Q-24 -73 7 -82",Ft,3),K(-7,-91,4,me,_,2),q(-40-6*e,-174-3*s,-.23+.11*t,()=>{Be(0,0,39,34,Mt,_,4),q(-37,-20,.61*e-.24,()=>q(37,20,0,()=>{z("M-24 -20Q-40 -38 -54 10C-74 67 -18 51 -29 18Q-34 -2 -24 -20Z",_,_,4),B("M-45 0Q-57 25 -45 31",ot,3)})),Be(23,15,31,21,Ne,_,3.7),ds(14,-7,.92,3,-4),Be(48,9,12,8,_,_,3,-.32),K(44,6,2.6,Ce),z("M3 19 Q9 29 31 27 C15 46 -1 31 3 19Z",_,_,2),z("M5 25C"+(-10+16*t)+" 57 "+(15+16*t)+" 59 17 30Z",pt,_,2.5),K(29,16,1.8,_),K(22,19,1.7,_),q(-6,-33-4*s,.08-.12*e,()=>{C(-29,-16,61,23,9,Bl,_,4),C(-32,-3,66,10,2,me,_,3),z("M-1 6H52Q43 20 -1 6Z",_,_,3),K(5,-10,7,me,_,2),Mi(5,-10,5,Ze,5,.5)})}),q(l,c,h,()=>{Ol(0,0,0,81,50,Ct),Ol(3,-49,-.055+.04*t,79,38,me),Ol(-3+7*e,-85,-.045+.1*e,62,29,pt);let f=Math.max(0,dn(2*i-1.32))**2;q(7+11*t,-113-f*29,.13+.23*t+.19*f,()=>{Ol(0,0,0,70,42,xe),C(-9,-27,38,23,1,Ne,_,2.6),B("M-8 -26L9 -12L27 -26",_,2.4)})}),pn(-53,-127,-95+12*e,-53+14*t,-26,-47+8*t,u,11),bn(...u,h-.35,.38,"fist")}function Ux({p:i,s:e,c:t,beat:n,up:s,slow:r,dx:a,dy:o}){let l=72+12*t,c=-154-10*e,h=.12*e-.04,u=ii(l,c,h,-11,26),f=[-63-24*e,-94+23*t];pn(-25,-128,-67,-155,-105-10*e,-88+18*t,f,9),bn(...f,.5*e,.33,"fist"),z("M-36 -145Q-7 -160 4 -135 Q-10 -99 28 -80 Q-5 -42 -68 -80Q-34 -109 -36 -145Z",Ze),z("M-26 -139L0 -133 Q-7 -98 18 -81 Q-10 -65 -41 -82Q-23 -109 -26 -139Z",Ne,_,3),B("M-42 -111Q-24 -102 -2 -109",_,6),z("M-40 -109 Q-70 -119 -54 -101 Q-72 -84 -40 -105",Ne,_,3),q(-23+4*e,-177-3*n,-.15+.15*t,()=>{for(let[d,m,v]of[[-44,-18,24],[-55,-37,13],[-22,-19,25],[-33,9,24],[1,-24,26],[24,-10,20]])K(d,m,v,_);Be(0,1,34,37,xr,_,4),z("M-40 4 Q-9 -4 -5 -31Q10 -9 36 -21Q15 -53 -5 -42Q-48 -53 -40 4Z",_,_,3),B("M-35 -18Q-28 -35 -15 -33 M5 -34Q16 -29 22 -29",ot,4),K(-31,10,10,xr,_,3),K(-31,21,6,me,_,2.5),ds(9,-1,.8,4,-4*s,!0),Be(19,10,8,5,Ct,_,2.5),Be(-12,14,6,3,Ct,null),id(6,24,.73),q(-10,-39,-.22,()=>{z("M-24 2 Q-34 -21 -15 -15 Q-3 -28 4 -15Q20 -19 21 -3Z",Ne,_,3),B("M-20 -6L15 -8",Ze,3)})}),Nh(-14,-140,ot),pn(-5,-129,40+25*e,-42+12*t,53,-76,u),bn(...u,h-1.12,.34,"open"),q(l,c,h,()=>{C(-36,-6,80,10,5,me,_,3.6);for(let d=0;d<3;d++){let m=Math.max(0,dn(i*2-.6-d*.32))**2,v=(d+1)*.098*ki(i*2-.2*d);q((d+1)*4.5*dn(i+.8*d),-8-d*21-m*(6+d*13),v,()=>{K(16,-16,10,null,_,6),K(16,-16,10,null,Ne,2),z("M-18 -22H17Q19 1 0 1Q-16 1 -18 -22Z",d%2?pa:Ne,_,3),Be(0,-22,17,4,Et,_,2.5),B("M-13 -15Q0 -10 14 -15",Ze,3),d===2&&q(1,-21,.39*dn(3*i),()=>{z("M1 0Q25 -11 6 -24 Q13 -13 1 -13Q-9 -11 1 0Z",xe,_,2.3)})})}})}function Fx({p:i,s:e,c:t,beat:n,up:s,slow:r,dx:a,dy:o}){let l=49+5*e,c=-60-9*t,h=.224+.18*dn(i+.42),u=ii(l,c,h,-14,-38);pn(-5,-116,8,-69,40,-82,ii(l,c,h,0,-70),12),z("M-62 -122 Q-39 -158 -15 -140 Q12 -127 20 -87 Q-8 -46 -64 -74Z",Ze),z("M-58 -136L-26 -118L-22 -138L-8 -136L-10 -119 Q19 -118 24 -85Q-8 -44 -67 -66L-66 -92L-43 -107L-63 -123Z",ot,_,4),C(-27,-100,33,19,4,Ft,_,2.7),K(-26,-111,4,me,_,2),K(-3,-112,4,me,_,2),q(-34+3*t,-167-3*n,-.13+.14*e,()=>{Be(0,0,41,37,Ct,_,4),K(-35,0,11,xr,_,3),ds(10,-9,.88,3,1),z("M20 9 Q5 44 -30 14Q-7 20 10 3 Q29 -4 49 14 Q60 16 59 11 Q47 34 20 9Z",_,_,4),Be(25,5,16,10,pt,_,3.4),Be(19,2,6,2.8,Ct,null),z("M-46 -22 Q-46 -64 6 -60 Q39 -58 44 -23Z",me,_,4),C(-9,-65,21,42,7,Mt,_,3),B("M-27 -33Q-25 -45 -19 -49 M0 -53V-35",xe,4),C(-49,-28,104,12,6,me,_,4)}),q(l,c,h,()=>{C(-11,-116,22,126,10,Dh,_,4),B("M0 -110V-25",ot,5),K(0,-4,5,Ft,_,2),z("M-12 -104Q-44 -129 -19 -161L-12 -136L9 -131L18 -149L11 -167Q50 -143 12 -105Z",Dh,_,4.4),B("M-23 -132L-19 -122L-6 -115",Ce,3.2)}),pn(-57,-123,-119+12*t,-39+17*e,9,-43+9*t,u,13),bn(...u,h-.72,.41,"fist")}function Ox({p:i,s:e,c:t,beat:n,up:s,slow:r,dx:a,dy:o}){let l=56+8*e,c=-115+11*t,h=-.11+.17*n,u=.53+.55*(.5+.5*dn(i*.75)),f=ii(l,c,h,-31*u-9,10);Fl("M-28 -81Q-7 -80 3 -61",10),z("M-53 -68 Q-31 -103 -42 -147L8 -145Q0 -106 22 -72Q-12 -53 -53 -68Z",Ft),Pl("M-47 -70Q-31 -101 -40 -119L6 -119L20 -74Q-10 -57 -47 -70Z",ot,9,2,.11),C(-42,-151,51,18,9,pt,_,3),q(-15-6*r,-176+3*s,.065+.19*r,()=>{K(-39,-14,27,td,_,4),K(-55,1,22,td,_,4),z("M-36 13Q-42 -40 0 -39Q22 -39 33 -6L50 8L34 12Q17 57 -23 25Z","#d98c57",_,4),z("M-36 16Q-5 4 -9 -28 Q5 -8 24 -26 Q-20 -57 -41 -19Z",Et,_,3),K(-27,7,10,xr,_,3),K(-26,19,6,pa,_,2);for(let d of[0,28])K(d,0,15,Ce,_,4),Be(d+2+4*t,4*r,6,10*kl,_,null),q(d+3+4*t,4*r,0,()=>z("M-8 -7L0 -2L-7 0Z",Ce,null),1,kl);B("M-14 -4L-32 -2M-4 19Q11 28 22 15",_,3),z("M-48 -22Q-59 -52 -7 -49Q57 -51 33 -27L-32 -17Z",pt,_,4),B("M-4 -49Q-8 -56 -3 -59",_,6),B("M-35 -34Q-27 -39 -16 -40",Ct,4)}),pn(-9,-132,13,-82,41,-97,ii(l,c,h,36*u,11)),q(l,c,h,()=>{q(0,0,0,()=>{C(-32,-37,69,78,1,Bl,_,3.6),B("M-20 -22H26V23H-20ZM1 -20V8H24M-20 -6H-8M-2 9V23",Ce,2.8)},u,1);for(let d of[-28*u,36*u])C(d-7,-46,14,93,7,pa,_,3.2),Be(d,-44,7,4,Ce,_,2)}),pn(-46,-124,-99+23*t,-64+13*e,-22,-70+12*e,f),bn(...f,h-.32,.36,"fist")}function Bx({p:i,s:e,c:t,beat:n,up:s,slow:r,dx:a,dy:o}){let l=[74+24*e,-119-29*t];pn(20,-116,52+25*e,-51,116+13*e,-71-20*t,l,9),bn(...l,-1.33+.7*e,.35,"open"),z("M-43 -117 Q-5 -160 30 -145L16 -80 Q-8 -69 -45 -86 L-69 -75 L-50 -104Z",ot),z("M-8 -143L24 -135 L16 -88Z",Ne,_,3),B("M-29 -127L-25 -111L-16 -115L-20 -98L9 -89",_,2.7);let c=[-60-26*e,-105+26*t];pn(-22,-121,-68,-151,-96-26*e,-148-31*t,c),bn(...c,2.31-.68*t,.35,"fist"),q(20+6*e,-170-7*n,.29+.19*t,()=>{z("M-30 -28 Q12 -60 37 -19 Q50 18 20 38 Q0 44 -32 23Z",xr,_,4),z("M-29 6 Q-77 -13 -89 -39L-49 -30 Q-65 -39 -57 -50L-39 -39 Q30 -62 38 -28 Q-3 -10 -12 -22Z",_,_,4),B("M-47 -21 Q-34 -16 -19 -28 M-16 -31 Q-3 -40 10 -36",ot,4),K(-25,7,11,xr,_,3.8),ds(15,-5,.96,-4,1),Be(35,7,11,6,Ze,_,3),Be(11,21,15,11,_,_,2,-.25),Be(8,27,9,4,pt,null),z("M-22 -6 Q-49 -17 -44 -2Q-41 9 -22 -6Z",pa,_,2.6)});let h=-57+23*dn(2*i+.4),u=-171+25*ki(2*i),f="M11 -131 C"+(56+25*t)+" -119 58 "+(-51+20*e)+" 4 "+(-49-7*t)+" C-27 -51 "+(-108+12*e)+" "+(-45+20*t)+" -94 -131Q-84 "+u+" "+(h-8)+" "+u;B(f,_,15),B(f,Ze,8),q(h,u,.35*t,()=>q(46,167,0,()=>{z("M-71 -164L-45 -183L-24 -163L-44 -145Z",pt,_,3.6),ds(-46,-167,.49),B("M-29 -161L-18 -155L-12 -161 M-18 -155L-13 -151",Et,3.5)})),K(9,-133,8,Ze,_,3.3)}function kx({p:i,s:e,c:t,beat:n,up:s,slow:r,dx:a,dy:o}){let l=72+17*t,c=-128-19*e,h=-.09+.13*t,u=ii(l,c,h,-8,31);pn(-13,-127,30,-45+23*e,66,-82+13*t,u,11),bn(...u,h-1.24,.31,"open"),z("M-43 -144Q-13 -153 12 -122Q50 -55 -21 -57L-58 -66Q-65 -113 -43 -144Z",Ce),B("M-37 -134Q-5 -119 -12 -64",Mt,3);for(let d of[-26,-6])for(let m of[-101,-82])K(d,m,4,_);z("M-29 -139Q-68 -173 -91 -126L-69 -136L-64 -122Z",Ze,_,3.5),q(-31+4*n,-168-6*e,-.16+.14*n,()=>{z("M-34 -22L-53 -29Q-54 -10 -34 4Q-35 40 13 37Q51 34 36 -5L45 -31L20 -25Z",Ct,_,4),ds(5,-5,.89,4,-1),id(3,23,.76),Be(29,10,20,13,pt,_,3.6);for(let d of[24,36])Be(d,10,2.6,5,Et,null);z("M-34 -20L-38 -37C-78 -66 -33 -85 -18 -70Q4 -97 21 -72Q61 -81 40 -44L34 -23Z",Ce,_,4.5),B("M-19 -40L-25 -54 M12 -44L18 -58 M-35 -31L33 -35",xe,4)}),Nh(-19,-133,Ze);let f=[-40+37*e,-89+16*t];pn(-43,-120,-71,-124,-95+22*e,-61+10*t,f),bn(...f,-.4-1.07*t,.36,"fist"),q(l,c,h,()=>{C(-45,-4,88,10,4,me,_,3);let d=Math.max(0,dn(2*i-1.4))**2;q(6*d,-33*d,.42*d,()=>{K(0,-38,8,pt,_,3.6),z("M-38 -1Q-33 -38 1 -35Q37 -32 38 0Z",Dh,_,4),B("M-23 -10 Q-21 -19 -12 -22",Ce,5),z("M-5 -32Q-16 -60 -2 -70 Q-6 -55 1 -49Q8 -42 4 -34Z",Ne,_,2.8)})})}function zx({p:i,s:e,c:t,beat:n,up:s,slow:r,dx:a,dy:o}){let l=77+8*t,c=-.12+.57*t,h=-89-o-17*(1+dn(i-.47)),u=ii(l,h,c,-5,-7);pn(24,-142,50,-143,61,-105+24*e,u),q(l,h,c,()=>{B("M-2 88V-12C-1 -36 24 -31 19 -16",_,12),B("M-2 88V-12C-1 -36 24 -31 19 -16",me,5)}),bn(...u,c+1.61,.36,"fist"),z("M-39 -147Q0 -159 16 -141Q66 -117 48 -77Q19 -50 -21 -67L-76 -53L-55 -71L-90 -70Q-43 -98 -39 -147Z",Ft),z("M-25 -151L20 -140Q51 -111 41 -83Q5 -106 -25 -151Z",xe,_,3.5),z("M-23 -143L-37 -121L-17 -123L-30 -108L25 -82Z",ot,_,3),K(-9,-83,5,me,_,2.6),B("M-9 -82Q11 -58 36 -96",me,2.6),q(-7+5*e,-173-3*n,-.28+.14*e,()=>{Be(0,0,43,38,xe,_,4),z("M-30 -21Q-51 -37 -55 -1Q-39 -5 -38 11L-27 20Z",Ce,_,3),K(-33,11,9,xe,_,2.7),ds(16,-2,.84,4,-4),K(5,-1,17,null,_,6),K(5,-1,17,null,me,3.1),B("M-12 1C-36 24 -7 49 12 21",_,2.5),z("M22 0L62 12L20 15Z",Ct,_,3),B("M21 24Q27 19 38 21",_,3.2);let d=Math.max(0,ki(2*i+.5))**4;q(0,-25*d,.16*d,()=>{z("M-31 -29L-39 -72Q-7 -80 23 -73L21 -26Z",_,_,4),B("M-23 -65V-53",ot,5),B("M-30 -40L19 -40",Ze,10),Be(-5,-27,51,9,Ft,_,4)})}),Nh(8,-135,pt);let f=[-55+37*t,-99+16*e];pn(-30,-119,-68,-134,-118+47*t,-83+14*e,f,12),bn(...f,1.25-1.07*t,.4,"fist")}function Vx({p:i,s:e,c:t,beat:n,up:s,slow:r,dx:a,dy:o}){let l=49+28*e,c=-46-o,h=-.18-.29*e,u=ii(l,c,h,-11,-61),f="M-42 -74 Q"+(-115+9*t)+" -89 -95 "+(-47-20*e)+" C-82 "+(-21+10*e)+" -43 "+(-49+11*e)+" -82 "+(-47+11*t);B(f,_,10),B(f,Ct,5),pn(-7,-134,21,-72,19,-78,ii(l,c,h,0,-81),9),z("M-46 -147L-6 -148Q13 -111 0 -64L-54 -64Z",me),z("M-54 -131L-27 -108L-13 -139L-5 -131L-16 -105Q11 -99 0 -64L-56 -63L-52 -101L-37 -100L-55 -118Z",Bl,_,3),C(-32,-92,24,15,4,ot,_,2.7),K(-24,-101,4,xe,_,2.3),q(-27+5*e,-177+6*n,.18+.17*t,()=>{K(-36,-19,27,bt,_,4),K(-36,-19,17,Ct,_,3),z("M-31 4Q-34 -49 9 -38Q31 -28 57 5Q19 52 -18 30Z",pa,_,4),ds(11,-5,.88,3,6),z("M-10 -5Q-17 -27 10 -24Q32 -25 33 -7Z",bt,_,3),Be(53,6,10,8,_,null),K(50,4,2.6,Ce),B("M26 14L57 25M23 4L51 -10M23 13L52 15 M0 22Q5 15 18 23",_,2.5),z("M-19 -25Q-24 -57 11 -51Q31 -53 36 -27Z",Ze,_,3.8),z("M-15 -32Q56 -39 51 -21Q24 -18 -15 -25Z",pt,_,3.8)}),q(l,c,h,()=>{C(-5,-147,10,159,5,Mt,_,3.7),q(0,0,-h,()=>{z("M-16 5Q-20 25 -40 36L-25 37Q-13 53 4 43Q42 55 42 39Q21 39 16 4Z",Ne,_,4),B("M-11 20 Q-12 32 -21 36 M-3 16 Q-5 33 -9 37M5 17L9 36M13 24L20 37",Mt,3.2)}),C(-16,-3,32,14,6,Ze,_,3.3)}),pn(-43,-117,-87+28*e,-84,-2+22*e,-34,u),bn(...u,h-.87,.37,"fist")}var nd=[Nx,Ux,Fx,Ox,Bx,kx,zx,Vx];function sd(i,e=0,t=i){i%=nd.length;let n=Lx(i,e,t);kl=1-.9*Math.max(0,ki(2.7*e+t*1.764+2.4))**39,q(n.dx,n.dy,0,()=>{Dx(i,n),nd[i](n)})}var Uh="#ffbb7a",Gx="#b86842",Hl="#7b422f",ma="#95cfc0",zl="#395262",Vl="#aebeb3",Hx="#753c55",Wx="#e36831",Xx=[Uh,"#dd8b53",xe,Gx,Uh,Hl,xe,"#f5a365"],Qx=[ot,Ze,Ne,Mt,bt,Ft,me,Hx,pt,zl,ma],qx=[_,Et,_,Hl,_,Mt,_],Zx=[pt,me,Ze,ot,Ne,bt,me],Gl=(i,e)=>i[e%i.length],rd=(i,e=12,t=_)=>{B(i,_,e+5),B(i,t,e),t===_&&B(i,zl,1.6)},nn=(i,e,t,n="fist",s=1,r=.29)=>bn(i,e,t,r,n,s),bi=i=>Ut(i,0);function Yx(i,e,t,n,s,r){let a=[41,34,46,39,36,41,32,46][t%8];q(i*.36,0,i*.002,()=>{let o=t%3===2?Ce:n;q(0,0,0,()=>{z("M-43 12L-44 -25Q-45 -56 -17 -66L17 -66Q44 -61 45 -25L42 12Z",o,_,5),t%3!==2?(z("M-23 -62L1 2L23 -62Z",Ce,_,3),z("M-31 -58L-35 -36L-25 -33L-28 -22L1 2L-22 -60Z",o,_,3),z("M32 -59L35 -38L25 -34L28 -23L1 2L22 -62Z",o,_,3),K(-8,3,3,me,_,1)):bi(()=>{B("M19 -21v24M31 -22v24",xe,3),C(22,-60,8,70,1,n,_,2)}),z("M-22 -64L-12 -37L0 -49L12 -37L22 -64Z",Ce,_,3),t%4===2||t%4===1?(bi(()=>z("M0 -42Q31 -61 24 -37Q24 -19 0 -36Z",s,_,3)),K(0,-40,7,s,_,3)):q(0,-44,r.sway,()=>{z("M-9 -5H9L5 9L13 39L3 49L-7 40L-4 11Z",s,_,3),B("M-4 10H5",_,3)})},a/42,Math.min(1.1,Math.max(.82,-e/100)))}),B("M0 -48L"+i+" "+e,_,23)}function Jx(i,e,t,n){switch(i){case 1:K(-33,-44,22,e,_,5),B("M-48 -46q1 -12 15 -12",bt,3),z("M-60 -29L-28 -45L-21 -31Z",t,_,3);break;case 4:bi(()=>{z("M17 -35Q40 -72 44 -54L46 -4Z",e,_,5),z("M26 -35L39 -50L40 -16Z",Ct,null)});break;case 5:for(let s=0;s<8;s++){let r=(s/7-.5)*3.7;K(39*Math.sin(r),-38*Math.cos(r),23,e,_,5)}K(0,-15,50,e);break;case 6:for(let s=0;s<6;s++)K(-50+s*9,-30+s*11,17,e,_,4);break;case 8:z("M-64 33Q-49 15 -49 -14Q-50 -57 4 -57Q54 -54 52 -7Q52 19 63 27Q-4 54 -64 33Z",e,_,5),B("M-49 21q8 -8 7 -24",bt,4);break;case 9:bi(()=>z("M33 -34C75 -52 53 -11 66 6C82 40 38 47 44 13Q48 0 33 -34",Hl,_,5));break;case 12:z("M-38 -24Q-68 -52 -72 -23L-59 -17L-71 -3Q-55 3 -38 -24Z",t,_,4);break;case 13:Be(-13,-34,37,33,e,_,5),B("M-42 -40q9 -21 33 -20",bt,3),B("M-46 -35Q-16 -52 25 -37",t,6);break;case 16:z("M-29 -26C-72 -72 -86 -20 -64 0Q-48 16 -73 22Q-35 47 -40 -9Z",e,_,5),B("M-61 -29Q-71 -10 -53 0",Mt,3),C(-52,-38,16,31,6,t,_,4);break;case 17:bi(()=>{K(-43,-17,19,Vl,_,4),K(-46,0,12,Vl,_,4)});break;case 20:z("M-27 -31Q-37 -63 -15 -46Q0 -71 1 -40Q29 -59 9 -29",Ce,_,4);break;case 22:for(let s=0;s<5;s++){let r=-53+s*6;rd("M"+r+" -26q-7 42 6 51",10,e),C(r+1,17,10,8,3,t,_,2)}break}}function $x(i,e,t){switch(i){case 0:case 1:case 7:case 13:case 16:z("M-45 4Q-62 -37 -21 -49Q14 -62 43 -31Q15 -12 -12 -27L-33 -7L-34 6Z",e,_,4),(i===0||i===7)&&z("M-31 -38Q-6 -71 32 -58L24 -49Q65 -55 45 -34Q34 -24 14 -25Q17 -42 -31 -38Z",e,_,4),B("M-38 -18Q-31 -41 -10 -41",e===_?ot:Mt,3);break;case 2:B("M-15 -40Q-24 -65 -41 -48M-16 -40Q-9 -60 4 -57",_,4),z("M-48 -6Q-51 -28 -29 -27L-35 -17L-37 3Z",e,_,3);break;case 3:z("M-52 -17Q-57 -53 -19 -56Q25 -66 42 -39L32 -33Z",t,_,5),B("M-31 -27Q-30 -50 -13 -56",_,3),K(-10,-57,5,me,_,3),z("M-30 -23Q11 -46 62 -38Q57 -23 0 -26Z",Mt,_,4);break;case 4:B("M-14 -38l6 9M-1 -42l4 11M14 -39l-1 8",_,3.5);break;case 5:z("M-45 0Q-60 -25 -37 -30Q-7 -61 40 -34Q61 -34 44 0Q31 -9 30 -23Q22 -18 10 -27Q-10 -18 -22 -28Z",e,_,4),K(-42,-27,10,t,_,3),Mi(-42,-27,8,Ne,5,.48);break;case 6:z("M-41 1Q-55 -9 -41 -39Q-25 -68 25 -44Q52 -43 44 -16Q35 -23 23 -25Q-11 -8 -18 -31Z",e,_,4),B("M-14 -32q12 -20 23 -4q-4 12 -14 6",_,3),q(-37,-40,-.39,()=>{bi(()=>z("M0 0Q7 -12 19 -13Q25 0 19 12Z",t,_,3)),K(0,0,6,me,_,3)});break;case 8:case 22:z("M-46 5Q-55 -46 -13 -52Q41 -61 49 -26L23 -22L19 -32L13 -23L-21 -21L-36 6Z",e,_,4),B("M-35 -28q9 -16 20 -16M-7 -41l-2 11",e===_?ot:Mt,3);break;case 9:B("M-5 -37q-12 -16 -29 -13M-4 -39q6 -15 16 -13",_,4);break;case 10:z("M-51 -4L-54 -30L28 -43L43 -29Z",ot,_,4),z("M-18 -22Q31 -40 61 -29Q37 -17 -18 -22Z",bt,_,4),B("M-45 -19L-28 -24",me,3);break;case 11:z("M-44 -23Q-42 -60 0 -60Q40 -59 44 -23Z",me,_,5),C(-6,-65,12,40,5,me,_,4),C(-52,-31,105,11,5,me,_,4),B("M-32 -39q5 -10 13 -11",Ce,4);break;case 12:z("M-46 1Q-66 -63 -1 -58Q30 -57 42 -32Q-11 -41 -46 1Z",t,_,4);for(let[n,s]of[[-41,-18],[-33,-39],[-14,-49],[8,-42]])K(n,s,4,Ne);break;case 14:case 21:q(-11,-28,i===14?-.17:.16,()=>{i===14?z("M-35 0Q-35 -37 0 -36Q36 -34 34 0Z",_,_,4):z("M-38 -1L-31 -33L1 -26L26 -34L36 0Z",Mt,_,4),C(-35,-15,69,11,3,t),C(-48,-5,100,10,5,i===14?Ft:me,_,4),B("M-25 -20L-20 -25",xe,3)});break;case 17:B("M-22 -34Q-7 -52 19 -34",Vl,6);break;case 18:z("M-46 2L-58 -38L-39 -34L-39 -60L-22 -49L0 -63L11 -51L46 -57L43 -42L55 -38L28 -19L29 -32L1 -9L-6 -29L-32 -7L-30 -18Z",e,_,4),B("M-31 -35L-14 -43M6 -34L27 -43",e===_?ot:Mt,3);break;case 19:z("M-44 8Q-79 -45 -29 -39Q-32 -58 -16 -54Q15 -76 46 -25Q24 -21 12 -32Q-11 -21 -21 -30Z",e,_,4),z("M-26 5L-58 -41L-62 -52L-51 -47L-19 1Z",me,_,3);break}}function Kx(i,e,t,n,s){let r=[2,5,10,13,17,21].includes(i)||e%7===0&&i!==15,a=s.blink>.73||t==="sleep"||t==="cheer"&&s.lift>.46;r&&B("M-39 -8H30",_,5);for(let o of[-1,1]){let l=i===15;q(5+o*(l?22:14),l?-25:-5,0,()=>{if(r?i===13||i===10?q(0,0,0,()=>z("M-16 -12L21 -18L15 7Q-4 27 -15 8Z",Ce,_,4),o,1):K(0,0,17,Ce,_,4):(!a||l)&&Be(0,0,l?18:14,l?20:18,Ce,_,3.4,.04*o),a)q(0,2,0,()=>B(t==="sleep"?"M-9 0Q2 10 10 -2":"M-9 2Q2 -9 9 2",_,4));else{let[c,h]={read:[3,6],draw:[2,6],type:[4,5],panic:[2,-4],cheer:[5,-4],ring:[-2,-2],count:[0,6],eat:[4,4]}[t]||[4,1];!l&&n===3&&(h+=2),c=Math.max(-7,Math.min(7,c+s.look)),h=Math.max(-6,Math.min(7,h+s.gaze)),q(c,h,0,()=>{Be(0,0,7.9,11.7,_,null),z("M-10 -8L-1 -2L-11 1Z",Ce,null),K(2,-6,1.8,Ce)}),n===3&&!l&&q(0,0,0,()=>z("M-13 -3Q-10 -29 9 -16L14 -7Z",xe,_,3)),l||q(0,-s.brow*(o===1?1:.7),0,()=>B(n===1?"M-14 -19L9 -23":"M-10 -20Q0 -24 10 -18",_,3.2),o,1),[1,6,8,12,16,22].includes(i)&&!r&&q(0,0,0,()=>B("M13 -6L18 -11M10 -11L14 -18",_,3),o,1)}},1,r||l||a?1:1-.7*s.blink)}}function jx(i,e,t,n,s,r){if(i===9&&Be(11,22,32,19,Ne,_,3),i===4&&bi(()=>{B("M26 12L57 5M28 16L61 21",_,3.4),Be(10,16,13,8,Ne,null)}),q(10,22,0,()=>{t==="sleep"?(Be(3,0,6,4,_,null),B("M-4 11q5 4 11 -2",Mt,2)):t==="eat"||t==="coffee"?(Be(3,1,9,8,_,null),z("M-1 6Q0 -2 8 3L6 7Z",pt,null)):n===2?(z("M-22 -4Q-12 0 2 -3L18 -5Q17 11 4 10Q-18 13 -22 -4Z",Ce,_,3),B("M-13 0l3 6M-3 -1l1 9M8 -3v10",_,2.3)):n===1?(Be(0,5,13,14,_,null),z("M-10 12Q-2 4 8 12Q1 20 -10 12Z",pt,null),z("M-8 -4Q-4 -10 5 -6L5 -2Z",Ce,null)):n===3?B("M-9 7Q-4 1 12 6",_,4):(z("M-24 -7Q-8 1 19 -9Q18 11 -1 15Q-16 14 -24 -7Z",_,_,3),z("M-18 -3Q-9 3 17 -6Q10 2 -7 4Z",Ce,null),z("M-10 11Q-5 4 8 10Q0 16 -10 11Z",pt,null),B("M-26 -4l3 -6",_,2.5))},1.09-.09*r.talk,r.talk),i===20)z("M-15 8Q0 0 31 9Q60 -2 57 10Q49 21 33 21Q12 43 -9 25Z",me,_,4),B("M-4 17Q18 27 37 18",_,3);else if(i===15)K(-2,0,2.2,_),K(10,0,2.2,_);else{[2,7,14,17].includes(i)&&q(9,14,0,()=>bi(()=>z("M0 -3Q-10 -7 -15 1Q-25 8 -31 1Q-16 22 0 7Z",i===17?Vl:_,_,2.7)));let a=i===9||i===4,o=a?11:8+e%3*2;Be(11,8,o,a?8:7,a?_:pt,_,3,-.11),Be(8,5,3,1.8,Ne,null)}[1,6,8,12,16,22].includes(i)&&Be(-23,14,8,4,Ct,null,0,-.17)}function e_(i,e,t,n,s){let r=i%23,a=Gl(Xx,i+Math.floor(i/23)),o=r===6?Ze:r===4?Wx:Gl(qx,i+Math.floor(i/11));r===4&&(a=Uh),r===9&&(a=xe),r===15&&(a=ma),r===20&&(a=Ce),Jx(r,o,n,a);let l=r===4||r===9||r===15||r===20;r===15?(Be(2,3,55,35,ma,_,5),bi(()=>K(21,-24,23,ma,_,4)),Be(2,15,43,20,"#c6e5b9",null)):[2,7,11,14,17].includes(r)?z("M-42 -3 Q-50 -44 -7 -46Q40 -49 44 -10L49 20Q50 47 22 47H-5Q-41 44 -42 -3Z",a,_,5):r===0||r===16||r===8||r===3?z("M-45 0Q-51 -44 -2 -46Q47 -45 43 -5Q66 25 22 42Q-18 54 -45 0Z",a,_,5):Be(0,0,i%2?45:48,i%3===0?45:43,a,_,5),q(0,-25,s.sway*.23,()=>q(0,25,0,()=>$x(r,o,n))),l||(K(-39,7,12,a,_,3.5),B("M-46 8Q-42 1 -36 8",_,2.5),[1,5,6,8,12,13,16,22].includes(r)&&K(-40,17,6,me,_,3)),Kx(r,i,e,t,s),jx(r,i,e,t,a,s)}var{sin:gn,cos:Si,abs:ad,floor:t_}=Math,mn=(i,e)=>i/e-t_(i/e),Fh=i=>i<=0?0:i>=1?1:i*i*(3-2*i),an=(i,e,t,n,s)=>Fh((i-e)/(t-e))*Fh((s-i)/(s-n)),kn=(i,e,t)=>Fh(1-ad(i-e)/t);function n_(i,e,t){let n=gn(4.7*e+.3),s=gn(2.36*e+.8),r=mn(e+.11,2.6),a=gn(e*17+t*.73),o=mn(e+.211*t,2.75+.13*(t%7)),l={x:0,y:-104,a:.09,squeeze:0,expr:0,look:0,gaze:0,talk:1,lift:0,blink:an(o,.42,.438,.459,.492),brow:1+2*n,wave:n,slow:s,twitch:a,sway:.15*gn(4.7*e-.45),game:t%3===1,t:e};switch(i){case"ring":{let c=mn(e+.38,3.25),h=an(c,.03,.225,.68,.91),u=kn(c,.73,.09),f=gn(18*e)*.41+.61;Object.assign(l,{lift:h,x:12-16*h+5*n,y:-94-18*h-9*u+4*f,a:.13-.38*h+.07*n,look:6*h-5,gaze:3-7*u,expr:1,talk:h>.2?f+.25*u:.15,brow:2+5*u,squeeze:.13*u-.04*f,sway:.35*n});break}case"coffee":{let c=mn(e+.55,3.1),h=an(c,.08,.32,.56,.78),u=kn(c,.46,.062);Object.assign(l,{lift:h,x:-6+12*h,y:-94-16*h-7*u+4*s,a:.19-.49*h,squeeze:.08*u,look:2-10*an(c,.76,.81,.89,.96),expr:h>.45?0:3,talk:.43+.6*u,blink:Math.max(l.blink,an(c,.34,.39,.55,.6))});break}case"count":{let c=mn(e+.21,2.3),h=an(c,.08,.34,.71,.91),u=gn(17*e);Object.assign(l,{lift:h,x:8*u,y:-91-17*h+4*u,a:.25*n,look:6*u,expr:2,talk:.8+.26*u,squeeze:.05*u});break}case"sleep":{let c=mn(e+.47,2.94),h=an(c,.03,.68,.76,.86),u=kn(c,.86,.08);Object.assign(l,{lift:h,pop:u,x:5+6*h,y:-55-13*h-12*u,a:.67-.24*h+.21*u,squeeze:.08*h+.12*u-.08,talk:.6+h});break}case"point":{let c=mn(e+.32,2.02),h=an(c,.11,.25,.55,.77),u=kn(c,.46,.11);Object.assign(l,{lift:h,again:u,x:-11+13*h+3*n,y:-92-17*h+4*a,a:.2-.35*h+.11*n,expr:h>.4?1:2,talk:.88+.32*a,brow:4*h,look:4,gaze:-3*h,squeeze:.07*h-.03*a});break}case"read":{let c=mn(e+.14,3.57),h=an(c,.39,.51,.7,.83),u=kn(c,.84,.1);Object.assign(l,{lift:h,duck:u,x:4*n-16*h,y:-87-29*h+6*u,a:.16-.46*h+.06*n,look:4*n-12*h,gaze:-7*h,expr:h>.4?1:3,squeeze:.13*h-.17*u,brow:5*h});break}case"eat":{let c=mn(e+.42,1.96),h=an(c,.08,.38,.58,.8),u=kn(c,.67,.09);Object.assign(l,{lift:h,x:7-9*h,y:-82-28*h-10*u+3*n,a:.19-.29*h,squeeze:.11*u-.07*(1-h),talk:.7+.27*a,blink:Math.max(l.blink,kn(c,.67,.12))});break}case"panic":{let c=mn(e+.21,2.12),h=an(c,.15,.24,.71,.89),u=gn(e*12)*h;Object.assign(l,{lift:h,x:10*u,y:-86-33*h+4*u,a:.26*u-.15*n,expr:1,look:6*u,squeeze:.16*h-.09,talk:.52+.59*h+.18*a,brow:6*h,sway:.37*u});break}case"draw":{let c=mn(e+.23,2.46),h=an(c,.64,.75,.85,.96),u=gn(e*8.3+.4);Object.assign(l,{lift:h,sketch:u,x:10+10*u-20*h,y:-91-19*h+3*n,a:.27-.46*h+.08*u,expr:h>.62?0:3,look:4*u-7*h,gaze:-9*h,squeeze:.1*h});break}case"chat":{let c=an(r,.04,.15,.48,.72),h=kn(r,.81,.13);Object.assign(l,{lift:c,laugh:h,x:-7+16*c+4*n,y:-92-11*c-17*h+5*n,a:.19-.32*c-.48*h+.07*a,expr:c>.86?1:0,talk:.92+.42*a,look:3-11*h,squeeze:.1*h-.05*n,brow:4*h+2*a});break}case"cheer":{let c=mn(e+.36,2.15),h=an(c,.08,.25,.62,.84),u=kn(c,.3,.13)+kn(c,.54,.1);Object.assign(l,{lift:h,bounce:u,x:9*n,y:-87-26*h-10*u,a:.28*n-.15*h,squeeze:.09*u-.08*(1-h),talk:.74+.49*h,gaze:-6*h,sway:.32*n});break}case"stamp":{let c=mn(e+.16,1.43),h=an(c,.04,.4,.51,.597),u=kn(c,.616,.091),f=kn(c,.72,.103);Object.assign(l,{lift:h,slam:u,spring:f,x:-13-5*h+17*u,y:-98-16*h+18*u-6*f,a:.17-.4*h+.2*u,expr:2,look:5*h,gaze:-4*h+4*u,squeeze:.08*h-.19*u+.09*f,blink:Math.max(l.blink,u),sway:.38*u-.3*f});break}case"photo":{let c=mn(e+.65,3.22),h=an(c,.22,.42,.68,.82),u=kn(c,.57,.054);Object.assign(l,{lift:h,flash:u,x:-13+8*h,y:-95-11*h-7*u,a:.26-.39*h,squeeze:.06*h-.09*u,look:-5+8*h,blink:Math.max(l.blink,u)});break}default:{let c=mn(e+.01,2.61),h=Si(11.9*e),u=an(c,.69,.77,.9,.99);Object.assign(l,{lift:u,strike:h,x:7+8*n-14*u,y:-95+5*Si(23.8*e-.19)-18*u,a:.24+.11*n-.52*u,expr:u>.6?1:2,look:5*n-11*u,gaze:-9*u,squeeze:.08*Si(23.8*e+.5)+.04*u,sway:.21*h})}}return l}function i_(i,e){let{x:t,y:n,a:s,lift:r,t:a,wave:o,slow:l,twitch:c}=e,h=d=>rd(d,12),u=(d,m,v,p,g)=>h("M"+(30*d+t*.21)+" -38C"+d*p+" "+g+" "+(m+d*16)+" "+(v+31)+" "+m+" "+v),f=()=>{u(-1,-32,-13,89,-4+7*o),nn(-32,-13,.04+.11*l)};switch(i){case"ring":{let d=-60+17*r,m=-49-31*r+3*c,v=-1.17+.84*r+.08*o,p=d+8*Si(v)-31*gn(v),g=m+8*gn(v)+31*Si(v);B("M"+p+" "+g+"C-54 "+(g+6)+" -89 -63 -74 -30",_,5);for(let P=0;P<6;P++)Be(-74+P*.65,-30+P*6,7+1.6*o,4,null,_,2.7);B("M-69 -3Q-16 -8 20 -3",_,4);let S=-30-24*r-9*c;u(1,39,S,88,-8),nn(39,S,-.89+.46*o,"point"),q(d,m,v,()=>{z("M-5 -47H14V-27H0Q-9 -8 1 22H16V42H-8Q-29 6 -5 -47Z",Ze,_,4),B("M-10 -32Q-16 0 -9 30",Ct,3);for(let P of[-36,31])C(6,P-15,14,31,4,_,_,2)});let T=d-11*Si(v),A=m-11*gn(v);u(-1,T-7,A+13,91,-8),nn(T-7,A+13,-1.12);break}case"coffee":{f();let d=47-12*r,m=-24-45*r+2*o,v=-.05-.78*r,p=d+24*Si(v),g=m+24*gn(v);u(1,p,g+13,93,-3),q(d,m,v,()=>{K(22,-3,12,null,_,10),K(22,-3,12,null,Ne,4),z("M-19 -20H19V7Q19 22 0 22Q-17 22 -17 7Z",Ze,_,4),Be(0,-19,19,6,Ne,_,3),Be(0,-17,14,3,Hl,null),Mi(0,1,10,xe,5,.54),B("M-9 -19q"+(-11+6*o)+" -12 0 -22t"+(4+4*l)+" -11",Ce,4)}),nn(p,g+13,-1.56,"fist",1,.26);break}case"count":{let d=8*o,m=-7-12*r,v=.17+.29*r,p=d+39+13*c,g=m-21-10*c;u(-1,d-24,m-13,73,-8),u(1,p,g,84,-16),q(d,m,.15*o,()=>{for(let S=-2;S<=2;S++)q(0,0,S*v+(S===2?.33*c:0),()=>{C(-13,-57,26,57,2,ma,_,3),C(-8,-51,16,44,1,null,ot,1.8),K(0,-37,6,ot),K(0,-47,2,ot)})}),nn(d-24,m-13,-.4),nn(p,g,.2-.45*c,"fist",-1);break}case"sleep":{h("M-28 -22Q-72 3 -3 -9L37 -12M26 -21L-39 -9"),nn(-34,-12,-.1-.2*r),nn(30,-11,-.14+.1*r);let d=t+11*Si(s)-8*gn(s),m=n+11*gn(s)+8*Si(s);q(d+4,m+1,-.17-.26*r,()=>{z("M0 0Q12 0 18 -11C45 -41 80 9 45 18Q25 26 0 0Z","#b5eaeaed",_,3.7),Be(37,-10,9,4,Ce,null,0,-.29),K(48,-6,3,Ce)},.14+.94*r,.14+1.13*r);break}case"point":{f();let d=-45-r*61+14*e.again,m=46+12*r+7*e.again;u(1,m,d,95,-5+13*o),nn(m,d,-.91+.8*e.again-.23*r,"point");break}case"read":{let d=-12+8*r-29*e.duck+2*o,m=e.game?39:59,v=4*l;for(let p of[-1,1])u(p,v+p*m,d-19+p*3*o,79,-5);q(v,d,.067*o+.1*r,()=>{if(e.game){C(-47,-50,94,50,8,Ze,_,4),C(-34,-45,66,40,4,_),C(-30,-41,58,32,1,ot);for(let p=0;p<7;p++)C(-29+8*p,-13,7,4,0,me);C(-24,-24-11*ad(o),8,12,1,pt,xe,1.5),K(22-33*mn(a,.7),-19,3,me),K(-41,-24,5,Ne,_,2),z("M35 -23h9m-4 -5v10",null,Ce,2)}else{z("M-66 -69L1 -51L62 -70L54 -5L2 7L-53 -2Z",Ne,_,4),B("M0 -51L3 7M-55 -55L-9 -44M11 -44L52 -56",_,4);for(let p=0;p<4;p++)B("M-49 "+(-41+8*p)+"l38 10M29 "+(-38+8*p)+"l18 -4",zl,2.6);z("M12 -36L25 -39L24 -11L13 -8Z",Ze,_,2)}nn(-m,-20+4*c,-.99-.28*c,"fist",1,.25),nn(m,-20-4*c,1.02-.28*c,"fist",-1,.25)});break}case"eat":{let d=-8-11*r,m=-50-32*r,v=60+7*o;u(-1,-33,d-17,83,-2),u(1,v,m-8,87,-19),q(0,d,0,()=>{z("M-33 -30Q-27 1 0 2Q28 2 36 -30Z",Ce,_,4),Be(1,-31,35,8,me,_,3),B("M-27 -22Q1 -8 31 -22",ot,4)});for(let p=0;p<3;p++){let g="M"+(t+9+p*4)+" "+(n+22)+"Q"+(3+7*o+p*4)+" "+m+" "+(15+p*4)+" "+m+"Q"+(26-13*c-p*6)+" "+(d-38)+" "+(1+p*5)+" "+(d-31);B(g,_,5),B(g,me,2.5)}B("M17 "+m+"l58 -17M16 "+(m-5)+"l53 -24",_,4),nn(v,m,-1.43),nn(-33,d-17,.2,"fist",1,.23);break}case"panic":case"cheer":{let d=i==="cheer";for(let m of[-1,1]){let v=gn(a*10+m*.72),p=61+9*v+5*r,g=d?-42-79*r-25*e.bounce+9*v:-53-45*r+21*v*r;u(m,m*p,g,98,-15-r*43),q(m*p,g,0,()=>nn(0,0,-1.5+(d?.46*o:-.27+.41*v),r>.32?"open":"fist"),m,1)}break}case"draw":{f();let d=15+22*e.sketch+6*c,m=-3-26*r+3*c,v=.51+.27*o-.42*r,p=d+31*gn(v),g=m-31*Si(v);u(1,p+14,g+6,78,-2-15*o),q(d,m,v,()=>{z("M0 1L-6 -17V-83H6V-17Z",me,_,3.5),C(-6,-87,12,12,1,pt,_,3),B("M-5 -18H6",_,3)}),nn(p+14,g+6,.36,"fist",-1);break}case"chat":{f();let d=46+9*o+9*r,m=-31-36*r-19*e.laugh+11*o;u(1,d,m,94,-18+11*l),nn(d,m,-1.18+.57*o,r>.14?"open":"point");break}case"stamp":{f();let d=30+17*r,m=-2-56*r-8*e.spring+4*e.slam;u(1,d+25,m-43,87,-14-r*47),q(d,m,.14*r,()=>{C(-23,-20,46,18,3,Ze,_,4),C(-27,-7,54,7,2,_),z("M-15 -21Q-1 -29 -11 -51Q-17 -68 0 -69Q18 -67 12 -50Q3 -30 16 -21Z",Mt,_,4),K(0,-56,12,Ze,_,3)},1+e.slam*.21,1-e.slam*.15),nn(d+25,m-43,-.12,"fist",-1),e.slam>.3&&q(d,-1,0,()=>{bi(()=>B("M28 -4l19 -19M32 0l29 -5",me,5))},1+e.slam*.15,e.slam);break}case"photo":{let d=-35-r*71-6*e.flash,m=5*o;for(let v of[-1,1])u(v,m+43*v,d+6,91,-9-21*r);q(m,d,.14*o*(1-r),()=>{C(-35,-26,76,51,7,zl,_,4),C(-17,-36,32,13,3,_),C(-29,-23,17,8,2,xe),K(4,0,23,Ne,_,4),K(4,0,17,_),K(4,0,11,ot),K(0,-5,5,Ne),K(10,4,3,Ce),K(37,-34,15,xe,_,4),Mi(37,-34,13+50*e.flash,Ce,10,.5),nn(-43,4,-1.02,"fist",1,.24),nn(42,4,.97,"fist",-1,.24)});break}default:for(let d of[-1,1]){let m=(1+d*e.strike)*.5*(1-r)+.25*r,v=23+d*(47+5*m)+4*o,p=-39-22*m;u(d,v,p,d<0?98:89,-3-19*m),q(v,p,-d*.09*m,()=>{let g=22-11*m;z("M-6 -7Q2 -21 21 -10Q35 -7 36 "+(g-3)+"Q30 "+(g+6)+" 25 "+g+"L20 8Q10 15 -1 7Z",Ce,_,3),B("M6 -5Q14 -6 15 7M13 -8Q25 -3 23 8",_,2.4),C(-9,-10,8,21,4,Ne,_,3)},-d,1)}}}function od(i,e="type",t=0,n=i,s){let r=Gl(Qx,i*5+2),a=Gl(Zx,i*3),o=n_(e,t,n),{x:l,y:c,a:h,squeeze:u,expr:f}=o;Yx(l,c,i,r,a,o),q(l,c,h+(i%5-2)*.03,()=>e_(i,e,f,a,o),[.96,1.02,.98,1.04,1][i%5]*(1-u*.62),1+u),s?.(),i_(e,o)}function Ti(i,e,t=1,n=1){q(i,e,0,()=>{K(0,-12,23,Ge,_,4),C(-32,-13,64,15,6,_),B("M0 -17L-15 -119L20 -149",_,10),B("M0 -17L-15 -119L20 -149",xe,3),K(-15,-119,10,Ge,_,4),q(32,-143,-.34,()=>{K(0,11,19,Ce,_,4),z("M-38 9Q-32 -39 -3 -28Q38 -29 41 9Z",ot,_,5),B("M-30 3Q-24 -19 -6 -19",fn,5),C(-45,4,89,12,5,bt,_,4)})},n*t,t)}function Jt(i,e,t=4,n=1,s=1){q(i,e,0,()=>{for(let r=0;r<t;r++)q(r%2*5,-r*15,-.032*r,()=>{C(-45,-14,90,17,2,r%2?me:Ct,_,3),C(-37,-11,80,11,1,Ce,_,2),B("M-30 -6H29",Mt,1.7)})},n*s,n)}function ri(i=0){let e=i*1.08%1,t=e<.85?Math.floor(e*10)*3.2:26*(1-e)/.15;C(-57,-46,109,34,8,Ft,_,4),q(t-13,0,0,()=>{let n=78+Math.floor(i*2.16%4)*5;z("M-36 -34Q-37 -63 -42 -"+n+"H30L39 -36Z",Ce,_,3.5);for(let s=0;s<4;s++)C(-28,9-n+s*7,s===3?8+t:45-s%2*10,2,1,Ft);C(-65,-48,122,11,3,_),e>.85&&B("M-63 -68l-16 -14M-61 -79l-5 -15M-70 -58l-14 -3",pt,5)}),z("M-51 -38H49L65 -3L-63 -2Z",bt,_,4),C(-56,-13,116,16,3,Ft,_,3);for(let n=0;n<2;n++)for(let s=0;s<7;s++){let r=s===Math.floor(e*9)%7;K(-36+12*s,-30+n*9+(r?4:0),3.7,r?me:Ne,_,1.5)}}function Tn(i=!0){z("M-47 -4L-28 -48H28L47 -4Z",Ze,_,4),C(-49,-10,98,12,4,Et,_,3),K(0,-24,18,xe,_,3),K(0,-24,10,Et,_,2);for(let e=0;e<9;e++)K(14*Math.cos(yn*2*e/9),-24+14*Math.sin(yn*2*e/9),1.8,_);i?(z("M-52 -58Q-4 -83 50 -58L54 -39H28L24 -50Q0 -58 -24 -50L-29 -39H-53Z",_,_,3),B("M-41 -58Q0 -74 39 -58",ot,4)):B("M-26 -55V-47H24V-55",_,6)}function ld(){C(-40,-53,80,54,0,"#cc8448",_,3),C(-37,-49,74,17,1,xe),B("M-40 -26H40 M-5 -50V0",Ne,5),B("M-40 -26H40 M-5 -50V0",Et,2),C(4,-22,25,14,1,Ne),C(9,-18,17,2,1,_)}function ps(){Be(0,-8,44,10,Ne,_,3);for(let i of[-12,14,0])K(i,i===0?-30:-18,12,i===0?pt:me,_,3);B("M1 -39Q12 -56 23 -44",ot,5)}function si(){for(let i=0;i<3;i++)q(i*13-17,-30-i*8,i*.3-.32,()=>{C(-10,-31,20,76,2,Ne,_,3),Be(0,-32,10,4,fn,_,3)});C(-33,-34,66,36,4,ot,_,3),C(-30,-32,60,6,3,bt)}function zi(i,e,t=1){q(i,e,0,()=>{for(let n=-3;n<=3;n++)q(0,-66,.42*n,()=>{let s=100+17*Math.cos(n*5);z("M0 16Q-45 -44 -9 -"+s+" Q30 -97 0 16",n%2?"#25865e":"#71ad68",_,4),B("M0 8L-4 -"+(s-24),tn,3)});z("M-43 -67H43L32 3H-32Z",Ps,_,5),C(-49,-76,98,23,4,Ct,_,5),B("M-27 -45L-22 -11",xe,4)},t)}function ga(){C(-42,-12,84,13,3,Ps,_,3),C(-31,-43,62,33,7,Ge,_,4);for(let i=-2;i<3;i++)K(11*i,-19,4,Ce,_,2);C(-7,-63,13,20,0,Ft,_,3),C(-32,-83,64,26,5,_),Tt("$0.00",0,-69,15,Ne,Zt,800,1)}function Ls(){C(-34,-47,54,48,8,Ne,_,4),C(-29,-39,39,5,2,Ze),C(20,-40,15,24,7,null,_,4)}var Oh=[[],["read","panic","stamp","type","chat","sleep"],["ring","type","ring","panic","coffee","ring","chat","cheer","ring","type"],["count","type","count","cheer","read","panic","stamp","sleep","point","count","stamp"],["draw","chat","point","photo","draw","panic","coffee","read","draw","sleep"],["eat","coffee","eat","cheer","sleep","chat","eat","panic","coffee","eat","point"],["point","sleep","type","chat","read","cheer","panic","count","coffee","point"],["ring","coffee","type","stamp","panic","cheer","type","ring","read","photo","chat"]],s_=[[],[5,3,22,17,8,18],[21,10,22,15,12,9,17,4,8,11],[11,6,19,13,7,12,5,17,8,20,3],[9,7,5,11,14,12,16,13,2,1],[14,17,2,9,20,22,15,12,18,11,4],[13,6,18,3,15,7,12,5,0,9],[21,9,12,6,0,14,17,16,22,11,20]],r_=[[],[ld,si,Jt,ri,ld,Tn],[Tn,ri,Tn,si,Ti,Tn,Jt,si,Tn,ri],[Jt,ga,ga,Jt,Tn,ga,Jt,ri,Jt,ga,Ti],[si,Jt,si,Ls,si,Jt,Ls,ri,si,Jt],[ps,Ls,ps,ps,Ls,ps,ps,ps,Ls,ps,si],[Tn,Jt,ri,Ls,Jt,Tn,ps,ga,si,Tn],[Tn,Jt,ri,Tn,si,Jt,ri,Tn,Ls,si,Tn]];function $t(i,e,t,n,s,r=1,a=1,o=88){let l=s*e.length;for(let[c,h]of e.entries()){let u=a*(h%4===1||h%6===4?-1:1),f=Oh[i][h],d=s_[i][h]+23*((i+h)%3),m=r_[i][h];q(t+(c+.5)*s,n-2,0,()=>ha(32*i+h+1,f,[-116,-228,116,4],(v,p)=>{if(Oe.beginPath(),Oe.rect(-116,-228,232,227),Oe.clip(),q(0,0,(h%5-2)*.027,()=>{od(d,f,v,p,f==="type"?()=>q(23,0,0,()=>ri(v),.68):void 0)}),f==="type")return;let g=f==="stamp"||f==="draw"||f==="eat"||f==="coffee"||f==="photo"?null:m;if(!g)return;q(f==="ring"?46:51,2,0,()=>{g===Tn?Tn(f!=="ring"):g===Jt?Jt(0,0,3):g===Ti?Ti(0,0,.86):g===ri?ri(0):g()},g===Ti?.52:.68)}),u*r,r)}q(t,n,0,()=>{let c=[null,"#b13b23",ot,"#85412c","#236678","#c94a32","#6b3633",ot][i];C(0,0,l,o+4,1,c,_,5),C(5,11,l-10,8,0,_);for(let h=0;h<e.length;h++){let u=h*s;if(i===1)for(let f=0;f<3;f++)C(u+6+f*(s-12)/3,23,(s-14)/3,o-29,2,Ge,_,3),C(u+11+f*(s-12)/3,30,(s-14)/3-10,o-41,2,"#8c3d24",_,2),C(u+16+f*(s-12)/3,37,(s-14)/3-20,8,1,xe),K(u+6+(f+.5)*(s-12)/3,o-19,4,me,_,2);else if(i===2){C(u+6,23,s-12,o-31,3,tn,_,3);for(let f=0;f<7;f++)for(let d=0;d<2;d++)K(u+(f+1)*s/8,30+(o-45)*(.25+d*.5),5,(f+d*3)%5===2?pt:xe,_,2);for(let f=0;f<2;f++)B("M"+(u+s*(f*3+1)/8)+" 40q28 55 48 -2",f?me:Ze,4)}else{C(u+6,24,s-12,o-32,2,null,Ge,3);for(let f=0;f<(s-22)/13;f++)C(u+14+f*13,28,3,o-40,1,_);C(u+s*.33,29,s*.34,17,2,Ge,_,2),C(u+s*.37,34,s*.26,6,1,Ce)}}C(-8,-4,l+16,18,4,Ge,_,5),B("M-2 0h"+(l+4),xe,4),C(-5,o-7,l+10,10,2,Ge,_,4)})}var Gh="#ff9c35",xa="#c9551e",kh="#ffab79",zh="#ed7668",Ai="#692f28",Bh="#99452c",hd="#a71f22",a_="#ed9f27";function o_(){C(-208,-408,417,329,67,Ai,_,8),z("M-201 -119 L-227 -339Q-245 -429 -175 -438Q-126 -445 -102 -456Q-37 -484 87 -455Q111 -446 156 -443Q239 -444 222 -350L192 -115Z",me,_,7),B("M-204 -422Q-192 -432 -150 -435L-89 -451M135 -436Q204 -434 212 -397",xe,4);let e="M-186 -127L-214 -352Q-224 -415 -167 -425Q-117 -430 -88 -445Q-36 -469 78 -444Q135 -428 157 -431Q222 -430 209 -345L179 -122Z";z(e,Ze,_,5),gr(e,()=>{for(let t=0;t<7;t++)for(let n=-5;n<6;n++){let s=n*82+t%2*41,r=-436+t*46;q(s,r,0,()=>{z("M0 -1L-41 46L0 92L41 46Z",t%2?hd:Ze,Et,3.5),z("M-37 48Q0 69 37 48L0 89Z",Et,null),B("M-30 36L0 7L26 33",pt,4),K(0,1,7,Et,_,2.2),K(-1,-1,4,me)})}}),Ut(()=>{for(let t=0;t<8;t++)K(-204+t*3.3,-354+t*24,4.5,me,_,2);z("M-232 -114L-246 -201Q-254 -229 -224 -239L-161 -237L-143 -134Z",Ai,_,6),C(-245,-236,86,38,13,Ze,_,5),C(-244,-204,88,12,6,me,_,4),B("M-233 -225H-200",Ct,4)},0)}var{sin:Xt,cos:Vh,PI:ud}=Math,Vi=(i,e,t)=>{let n=Math.max(0,Math.min(1,(i-e)/(t-e)));return n*n*(3-2*n)},ai=(i,e,t,n)=>Vi(i,e,t)*(1-Vi(i,t,n));function l_(i){let e=(i%8+8)%8,t=e*ud/4,n=ai(e,6.49,6.63,6.94),s=Vi(e,6.49,6.595)-Vi(e,7.16,7.46),r=ai(e,6.31,6.49,6.57),a=ai(e,7.14,7.44,7.8),o=(.5+.5*Xt(3*t+.7))*(1-s),l=ai(e,4.55,6.45,6.58),c=ai(e,.7,.78,1)+ai(e,2.95,3.04,3.21)+ai(e,6.15,6.27,6.46)+n;return{t:e,phase:t,breath:o,puff:l,start:n,alert:s,stretch:r,flop:a,flick:c}}function c_({phase:i,start:e,alert:t,flop:n}){let s=Xt(i*4+.2),r=Vh(i*6-.13),a=300+23*s+32*t,o=-290+25*r-71*e-28*t+22*n,l=43+14*r+19*e,c=a-l,h=o-79+17*s-16*e,u="M107 -162 C208 -112 "+(a-6)+" "+(o+81)+" "+a+" "+o+" C"+(a+16)+" "+(h-19)+" "+(c-38)+" "+h+" "+c+" "+(o-31);B(u,_,39),B(u,Gh,28),B("M"+(a+1)+" "+(o-6)+" q1 -55 "+(-l+12)+" "+(h-o+21),xe,5),B("M"+(a-9)+" "+(o+20)+"q-12 49 -56 70",me,4),q(a,o,.08,()=>B("M-11 -23L11 -17M-12 1L12 5",xa,11)),q(c,o-31,-.37,()=>Be(0,-4,13,16,xe,null))}function h_({phase:i,breath:e,start:t,flick:n}){let s="M-159 -114Q-199 -265 -71 -306Q90 -325 157 -234Q189 -193 182 -112Z";z(s,Ft,_,7),Pl(s,ot,11,2,.2),z("M-72 -268Q-32 -196 3 -124Q58 -154 102 -254Z",Ne,_,5),z("M-99 -258L-97 -230L-64 -229L-76 -203L-8 -138L-55 -264Z",ot,_,5),z("M70 -266L119 -245L95 -221L108 -202L35 -159Z",ot,_,5),B("M-37 -234L-4 -128",xe,5),K(16,-183,7,me,_,2.8),K(12,-157,7,me,_,2.8);let r=11*Xt(i*6)+23*t,a="M16 -183Q56 "+(-112+r)+" 110 -206";B(a,_,10),B(a,me,5);for(let o=0;o<=12;o++){let l=o/12;K(16+80*l+14*l*l,-183+142*l-165*l*l+2*r*l*(1-l),3.1,xe,Mt,1.4)}C(92,-211,54,12,3,bt,_,4)}function u_({phase:i,breath:e,start:t,flick:n}){let s="M-122 -222 Q-168 -202 -197 -215";B(s,_,47),B(s,Ft,35),C(-199,-237,22,50,7,Ne,_,5),K(-188,-199,4,me,_,2),q(-205,-212,.16+.22*Xt(i*5)+.87*t+.17*n,()=>{z("M15 -19Q-24 -30 -39 -3Q-56 25 -38 29Q-27 49 -14 38Q5 45 10 18L18 2Z",Ne,_,5),B("M-38 28Q-39 14 -31 8 M-16 35Q-21 23 -12 13",_,3.8)})}function f_({phase:i,breath:e,puff:t,start:n,alert:s,flop:r}){q(-20,-223-10*e-8*t-19*s+6*r,.08+.07*Xt(i*6)+.58*n-.25*r,()=>{z("M0 -5Q-87 -56 -66 -11Q-71 35 -55 30Q-33 29 0 6Q39 34 66 24Q78 11 70 -23Q64 -42 0 -5Z",Ze,_,6),Ut(()=>{B("M-50 -1L-12 0L-40 11",Et,5),B("M-58 -17L-44 -15",Ct,5)},0),C(-17,-18,38,36,13,hd,_,5),B("M-8 -8L5 -10",Ct,4),K(3,1,6,me,_,2)})}function d_(i){let{t:e,phase:t,breath:n,puff:s,stretch:r,alert:a,start:o,flick:l,flop:c}=i,h=-38+6*Xt(t*3)+32*a+13*o,u=-322-14*n-12*s-37*o-16*a+14*c,f=-.13+.061*Xt(t*3+.45)+.25*a+.12*o-.105*c;q(h,u,f,()=>{let d="M-108 -35Q-133 -103 -108 -112Q-94 -117 -50 -76Q-1 -90 47 -75Q111 -121 119 -102Q127 -80 107 -30Q118 -20 119 -5L133 -9L121 13L136 14Q112 90 10 93Q-99 96 -131 17L-115 18L-136 -7L-116 -4Q-115 -19 -108 -35Z";z(d,Gh,_,7),gr(d,()=>{z("M-117 27Q-61 63 2 65Q77 63 121 29Q107 89 16 94Q-96 102 -117 27Z",a_,null);for(let m of[-31,1,33])q(m,-84,-m*.009,()=>{z("M-12 -3Q-11 23 0 34Q11 26 12 -3Z",xa,null)});Ut(()=>{z("M-125 -17L-90 -9L-126 1ZM-127 9L-97 17L-125 26Z",xa,null),z("M-103 -92Q-91 -89 -69 -66Q-93 -52 -99 -42Q-108 -70 -103 -92Z",zh,Et,3.7),B("M-83 -67L-99 -69L-90 -59",kh,4),q(0,-18*a-4*l,0,()=>z("M-77 -33Q-57 -59 -34 -36Q-57 -46 -77 -33Z",_,_,2.2)),Be(-76,13,15,8,Ct,null);for(let m of[-84,-77,-70])B("M"+m+" 15l3 -6",xa,2.2)},0)}),B(d,_,6);for(let m of[-1,1]){let v=m<0?a:a*(1-Vi(e,6.96,7.16));v>.1?q(m*50,-16,.05*m,()=>{Be(0,0,25,29,Ne,_,4),Be(9,5,10,18,_,null),z("M8 1L-4 -7L-4 6Z",Ne,null),K(12,-3,3.5,Ce)},1,v+.09*o):q(0,0,0,()=>{z("M-78 -19Q-57 7 -26 -14Q-48 21 -78 -19Z",_,_,4),B("M-75 -14L-83 -14",_,3.4)},-m,1)}q(0,26,0,()=>{z("M-54 2 Q-15 69 32 35L59 -3Z",_,_,5),z("M-24 30Q-1 9 24 35Q2 52 -24 30Z",pt,null)},1-.52*a,.85+.17*n+.49*a-.19*s),Ut(()=>{z("M0 13Q-30 -1 -53 13Q-75 33 -93 20Q-86 55 -58 54L-61 61Q-20 63 0 38Z",Ce,_,5),z("M-75 39Q-40 53 -8 31Q-37 62 -58 50Q-69 48 -75 39Z",xe,null);for(let[m,v]of[[-34,20],[-26,31],[-48,27]])K(m,v,2.6,Mt);q(-67,28,.13*Xt(t*6)+.28*l-.33*o-.15*a,()=>{B("M0 -7Q-33 -19 -78 -23 M-2 1Q-47 0 -78 10 M1 9Q-43 17 -61 32",_,4.1)})},0),z("M-20 5Q-18 -4 0 -3Q27 -3 22 9L7 22Q-3 29 -20 5Z",Ze,_,5),Be(-6,4,7,3,Ct,null),B("M0 23V38",_,4.2),B("M-11 79Q9 86 22 75",xa,3.6),g_(i)},1-.068*o+.073*c+.023*r,1+.105*o-.084*c-.025*r)}function cd(){z("M-48 39Q-81 -8 -60 -52Q-52 -69 -32 -64Q-14 -88 8 -72Q34 -78 41 -53Q67 -52 66 -19Q69 12 46 38Q43 67 -2 67Q-37 68 -48 39Z",Gh,_,7),z("M-47 32Q-68 1 -48 -37Q-32 -62 0 -54Q53 -57 51 -7Q48 12 37 38Q12 63 -20 54Q-42 47 -47 32Z",Ne,null);for(let[i,e,t]of[[-42,-24,-.42],[-14,-39,-.12],[16,-37,.17],[42,-16,.38]])Be(i,e,11,16,zh,Et,3.4,t),Be(i-3,e-5,3.6,5,kh,null);z("M-32 8 Q-27 -3 -14 2Q-4 -19 14 -1 Q36 0 36 19Q36 43 5 39Q-43 45 -32 8Z",zh,Et,4.5),B("M-24 19Q-25 9 -16 10",kh,6),B("M-32 -63L-30 -58M8 -71L6 -65 M40 -53L38 -47",_,4)}function p_(){Ut(()=>{C(-340,-105,108,107,7,Ai,_,6),C(-344,-17,114,13,4,Mt,_,3),C(-329,-8,84,11,2,Ft,_,3)},0),C(-346,-105,692,84,10,Bh,_,7),C(-337,-85,674,54,5,Ai,Mt,3.5),Ut(()=>{C(-328,-84,55,52,4,Mt,_,3);for(let i=0;i<5;i++)C(-322+10*i,-78,6,41,2,Ai),B("M"+(-320+10*i)+" -76v36",me,1.6);for(let i=-75;i<-35;i+=8)B("M-262 "+i+"q25 -4 50 0h51",Bh,2);for(let i=0;i<3;i++)B("M-271 "+(-73+15*i)+"h39l10 -7h63",me,2.9);Mi(-235,-58,17,xe,4,.35)},0),z("M-361 -108L-325 -146H325L361 -108Z",Bh,_,6),B("M-333 -120H332 M-318 -137H317",Mt,3.4),C(-363,-110,726,23,8,Ai,_,6),C(-362,-110,724,13,6,me,_,4),B("M-351 -106H351",xe,3.1),C(-192,-88,384,64,7,_,_,5),z("M-184 -88L-172 -98H172L184 -88V-39L172 -28H-172L-184 -39Z",me,_,4),C(-173,-90,346,54,4,xe,Mt,2.8);for(let i of[-161,161])K(i,-63,4,Ai,_,2);Tt("CHAIRMAN",0,-61,43,_,Zt,900,2.1)}function m_({t:i,phase:e,start:t,alert:n,flop:s}){let r=Vi(i,4.9,6.43)-Vi(i,6.51,6.91),a=ai(i,6.41,6.62,6.85),o=ai(i,6.85,6.96,7.14),l=278+9*Xt(e*6)-38*r+34*n,c=-140-67*a-20*o-3*Math.abs(Xt(e*10));Be(l,-120,41-14*a,6,Ai,null),q(l,c,-.07+.063*Xt(e*9)+.52*a-.37*o,()=>{let h="M19 3 C77 -27 80 24 53 10 Q38 -1 66 -7";q(19,3,.12*Xt(e*9)+.55*a,()=>q(-19,-3,0,()=>{B(h,_,5.5),B(h,xe,2.3)}));for(let u of[-19,14])K(u,12,9,_),K(u,12,4,me),K(u+5*Vh(e*16-6*r),12+5*Xt(e*16-6*r),1.6,xe);B("M9 -8L13 -32",_,5),q(13,-38,.16*Xt(e*7),()=>{for(let u of[-8,8])Be(u,0,8,8,null,_,6),Be(u,0,8,8,null,me,3)},.23+.77*Math.abs(Vh(e*9+8*r)),1),z("M-45 8Q-21 -21 -2 -20Q28 -24 32 4Q18 14 -45 8Z",pt,_,4.3),K(-14,-20,13,Ze,_,3.5),K(-14,-20,7,Ct),K(-24,-3,4,_),K(-46,7,5,_),B("M1 -11Q11 -15 20 -7",Ct,3.4)})}function g_({t:i,phase:e,puff:t,stretch:n}){let r=.46*ai(i,.05,1.23,2.35)+.61*ai(i,2.4,3.63,4.62)+t;if(i<6.5&&r>.025&&q(13,6,.07*Xt(e*5),()=>{z("M0 0 C41 -24 20 -72 48 -99 C102 -148 188 -106 174 -34 C165 8 117 29 76 13 Q31 -7 0 0Z","#80dfedad",_,6),B("M39 -63C59 -145 196 -117 164 -28Q151 3 120 8",Ne,4),B("M139 -8Q164 -22 159 -52",bt,7),Be(73,-88,24,9,Ce,null,0,-.39),K(51,-68,7,Ce),Mi(127,-94,14,Ce,4,.33)},r*(1+.06*Xt(e*12)),r*(1-.063*Xt(e*12))),i>=6.5&&i<6.89){let a=(i-6.5)/.39;q(102,-55,0,()=>{for(let o=0;o<10;o++)q(0,0,o*ud/5,()=>{q(58+73*a,0,0,()=>{o%3===0?Mi(0,0,22,xe,4,.28):Be(0,0,19,7,"#9ce5e8",_,4)},1-a)})},1,.73)}}function x_({t:i,phase:e}){if(i>6.49||i<.04)return;let t=Vi(i,.04,.38)*(1-Vi(i,6.02,6.49));for(let n=0;n<3;n++){let s=(i*.52+n/3)%1,r=(.4+.83*s)*Math.min(1,9*s,8*(1-s))*t;r>.02&&q(-198-126*s+10*Xt(e*6+n),-295-181*s,-.26+.24*Xt(e*4+n),()=>{let a="M-17 -15V-23H17L-17 21H17V13";B(a,_,15),B(a,xe,8)},r)}}function fd(i=0){let e=l_(i),{phase:t,breath:n,start:s,alert:r,puff:a,flop:o}=e;c_(e),o_(),q(0,-114,0,()=>q(0,114,0,()=>h_(e)),1+.053*n+.057*a-.024*s,1+.087*n+.08*a+.12*s),u_(e),f_(e),d_(e),x_(e),p_(),Be(-132,-130,82,11,Ai,null),Be(134,-130,78,12,Ai,null),q(-138,-183-5*n-26*s,-.22+.11*Xt(t*3)-.46*s+.24*o,cd,.98),q(137,-192-6*n-37*s-17*r,.35+.1*Xt(t*5)+.54*s-.26*o,cd,-1,1),m_(e)}var __=Oh.map((i,e)=>i.length+[0,2,2,1,2,2,2,2][e]),ES=__.reduce((i,e)=>i+e),gd=i=>480+377*fa[i];function v_(i,e,t,n,s=1,r=1){q(t,n,0,()=>ha(32*i+21+e,"errand-"+e,[-155,-320,155,19],(a,o)=>{Be(0,-1,78+7*Math.sin(a*8),10,"#49250a42",null),sd(e,a,o)}),s*r,s)}function dd(i,e,t){q(i,e,0,()=>{C(0,0,290,89,5,_t,Ge,5);for(let n=0;n<6;n++)C(8+46*n,9,43,70,4,hs,_,4),Tt("000000"[n],30+n*46,45,52,Ce,qn,800),B("M"+(9+n*46)+" 47 h41",_t,3)},t,1)}function y_(i,e){q(i,e,0,()=>{B("M0 -122Q61 -26 125 -122",_,16),B("M0 -122Q61 -26 125 -122",Ze,9);for(let t of[0,125])C(t-7,-133,14,126,2,Ge,_,4),K(t,-135,17,me,_,4),K(t-5,-140,5,Ce),C(t-25,-13,50,19,4,Ge,_,4)})}function Wl(i,e,t,n){q(i,e,0,()=>{for(let s=0;s<n;s++){let r=t/n;q(s*r,0,0,()=>{z("M0 0H"+r+"V67q-"+r/2+" 45 -"+r+" 0Z",s%2?Ne:Ze,_,4),B("M3 56H"+(r-3),s%2?Ge:Et,4)})}})}function Xl(i,e){q(i,e,-.04,()=>{C(0,0,340,237,3,"#15537c",xe,8),C(14,14,312,209,0,null,Ce,2);for(let t=0;t<16;t++)C(20+20*t,20,1,196,1,bt);for(let t=0;t<10;t++)C(20,20+t*21,300,1,1,bt);for(let t=-3;t<=3;t++){let n=53+Math.abs(t)*30;C(152+t*36,n,36,211-n,0,null,Ne,3);for(let s=0;s<3;s++)C(159+t*36+9*s,n+7,2,201-n,1,fn)}B("M170 24V60M38 212H308M29 40H110M226 40H308",xe,3);for(let t of[0,340])C(t-7,-6,16,248,6,Ce,_,3)})}function pd(){C(50,103,457,285,0,Ne,_t,5);for(let i=0;i<8;i++)C(75,140+i*30,404,2,1,Ge);for(let i=0;i<7;i++)C(76+i*57,297-i*21,39,65+i*21,0,bt,_,3);B("M72 244L167 205L230 231L372 123L473 350M420 321L473 353L482 296",Ze,14);for(let i of[97,380])C(31,i,493,19,5,Ge,_,3)}function M_(i,e=!1){let t=Sn[i];if(i===1&&Ut(()=>{for(let n=0;n<8;n++){let s=n*26;B("M"+(102+s)+" 51L74 "+(389-s),_t,6),B("M"+(104+s)+" 52L76 "+(389-s),Ge,2)}C(12,445,125,294,3,tn,_,5);for(let n=0;n<5;n++)for(let s=0;s<2;s++)C(16+60*s,456+55*n,56,49,2,Ge,_t,4),C(24+60*s,464+55*n,39,14,1,Ne,_,3),K(44+60*s,490+55*n,6,_);fs(208,47,115,1.15)}),i===2&&(Ul(i,413,573),Ut(()=>{for(let n=0;n<4;n++){let s="M"+(100+n*37)+" 81Q"+(335+n*15)+" "+(192-n*15)+" "+(585+n*48)+" 56";B(s,_,8),B(s,n%2?Ps:me,3)}for(let n of[180,280,390])cs(n,86)}),$t(i,[0,1,2],44,336,162,1.02,1,77),$t(i,[3,4,5],1270,336,162,1.04,-1,77),In(292,434,"LOCAL",207,25),In(1507,434,"LONG DISTANCE",300,24)),i===3||i===5||i===7){let n=i===3?273:i===5?286:277;Ul(i,n,0,!0),Ut(()=>{us(120,62,313,n-84,t,i===5),Mn(448,58,44,n-56,t),fs(458,n+44,69,.64)}),i===3&&(dd(128,122,1),dd(1382,122,1)),i===5&&(Wl(26,41,463,7),Wl(1311,41,463,7),Tt("PIE",276,186,68,Et,Zt,900,12),Tt("TEA",1522,186,68,Et,Zt,900,12)),i===7&&(zi(205,n,1.03),zi(1595,n,1.03)),us(487,54,826,n-61,t,i!==7);for(let s=0;s<9;s++)C(498+s*98,65,7,n-75,1,t[1]);$t(i,[0,1,2,3,4],505,n-66,158,.88,1,66),In(900,n+23,i===7?"BY APPOINTMENT":i===5?"FREE LUNCH":"ACCOUNTS",i===7?351:270,26,i===5?Et:_t)}(i===4||i===6)&&(Ul(i,401,481),i===4&&(Xl(42,85),Xl(1418,85)),i===6&&(pd(),q(1800,0,0,pd,-1,1)),$t(i,[0,1],117,329,163,1,1,73),$t(i,[2,3],1357,329,163,1,-1,73),In(261,427,i===4?"DESIGN":"GROWTH",224,26),In(1543,427,i===4?"REVISIONS":"CUTS",228,26),i===4&&Ut(()=>{for(let n=0;n<4;n++){let s=508+n*42;C(s,58,16,109+n%2*29,2,n%2?me:bt,_t,3),z("M"+s+" "+(167+n%2*29)+"l8 23 8 -23Z",xe,_,3)}})),e&&Ut(()=>{Mn(2,18,50,835,t),Rn(0,15,900,35,t)})}function Ql(i,e=!1){e||Lh(i);let t=()=>{jf(i,e),M_(i,e)};e?t():Dl(i,()=>{t(),Nl(i,827)})}function ql(i,e=!1){let t=(...r)=>v_(i,...r),n=Sn[i];function s(){Nl(i,851),i===1?($t(i,[0,1,2],149,761,138,.99,1,94),$t(i,[3,4,5],1237,761,138,.99,-1,94),t(0,679,855,1.02),t(4,1121,855,1.045,-1),Ti(550,754,.83,-1),Jt(1244,757,5,.82),In(351,828,"IN",138,29),In(1449,828,"OUT",138,29)):i===2?($t(i,[6,7],142,622,162,.9,1,98),$t(i,[8,9],1332,622,162,.9,-1,98),Ut(()=>{Rn(82,718,422,28,n);for(let r=0;r<6;r++)C(84+r*17,751+r*20,416-r*17,20,1,n[2],_,4);Mn(96,720,42,140,n),Mn(430,720,42,140,n)}),t(2,560,851,1.22),t(1,1234,851,1.23,-1),zi(139,852,.8),zi(1663,852,.8)):i===3?($t(i,[5,6,7],139,726,165,1.1,1,130),$t(i,[8,9,10],1112,726,180,1.09,-1,130),t(7,717,852,1.06),y_(1084,852),Jt(422,720,9,.91),Ti(1143,717,.89)):i===4?(t(3,694,853,1.14),t(2,1094,853,.99,-1),Xl(100,481),Xl(1360,492),$t(i,[4,5,6],80,735,164,1.03,1,118),$t(i,[7,8,9],1226,735,164,1.05,-1,118)):i===5?($t(i,[5,6,7],65,733,175,1.14,1,122),$t(i,[8,9,10],1210,733,175,1.07,-1,122),t(5,706,852,1.08),t(1,1100,852,1.04,-1),Wl(30,844,573,9),Wl(1197,844,573,9)):i===6?($t(i,[4,5,6],79,750,170,1.11,1,106),$t(i,[7,8,9],1211,750,170,1.06,-1,106),t(6,712,853,1.22),t(4,1104,853,1.06,-1),Ti(245,745,.88),Ti(1545,745,.88)):($t(i,[5,6,7],68,730,162,1.09,1,127),$t(i,[8,9,10],1245,730,162,1.04,-1,127),t(0,677,852,1.12),t(7,1114,852,1.14,-1),Jt(1288,720,10,.91),Jt(483,720,9,.93)),e&&(Rn(0,926,1800,29,n),In(900,901,"0"+i+"    "+Bi[i].toUpperCase(),i===7?429:365,27,n[0]))}e?s():(Oe.save(),Oe.beginPath(),Oe.rect(137,0,1526,960),Oe.clip(),Dl(i,s),Oe.restore())}function md(){let i=Sn[8];C(0,0,1800,960,0,"#6ebfce"),C(0,360,1800,483,0,"#b3e1d8");for(let e=0;e<38;e++){let t=Yt()*1800,n=70+Yt()*350,s=.4+Yt();q(t,n,0,()=>{C(-60,-17,145,35,18,Ce),K(-30,-10,25,Ce),K(5,-24,38,Ce)},s)}for(let e=0;e<20;e++){let t=e*95,n=362+Yt()*186;C(t,n,104,422,1,"#5392a0",ot,3);for(let s=0;s<4;s++)for(let r=0;r<9;r++)C(t+9+s*23,n+14+30*r,12,20,0,fn)}Ut(()=>{for(let e=0;e<4;e++)q(95+175*e,0,0,()=>{let t=410+Math.sin(6+e*2)*175;C(-2,t-84,5,102,1,_);for(let n=2;n>=0;n--){let s=88-n*23;C(-s,t-46*n,2*s,78,0,xe,i[0],5)}C(-88,t,176,462,0,"#d57444",i[0],5);for(let n=0;n<5;n++){C(-78+32*n,t+12,23,400,1,hs);for(let s=0;s<10;s++)C(-74+32*n,t+26+s*38,14,26,1,s%3?me:fn)}})}),C(0,712,1800,126,0,tn,_,6);for(let e=0;e<10;e++)C(24+177*e,729,153,93,1,ot,fn,4);for(let e of[172,408,610,1190,1392,1628])C(e-10,0,20,710,0,tn,_,4),C(e-5,0,4,710,0,Ge);for(let e of[115,661,705])C(0,e,1800,15,1,hs,_,3),C(0,e,1800,3,0,Ge);Nl(8,806);for(let e of[0,1])q(e?1800:0,0,0,()=>{Mn(46,0,95,843,i),Mn(329,0,62,839,i),zi(292,832,1.97),fs(493,0,183,1.08)},1-2*e,1);Be(900,843,487,49,"#863625",Ge,8),q(900,822,0,()=>ha(0,"chairman",[-446,-540,446,25],fd),1.19)}function Zl(i=!1){if(i)return md();Lh(8),C(35,90,1730,790,3,"#864c34",_,6);for(let e=0;e<14;e++)us(63+e*121,129,101,557,Sn[8]);for(let e=0;e<25;e++)C(61+67*e,712,53,128,2,"#b47242",_t,4);Ut(()=>{Mn(380,117,77,730,Sn[8]),zi(265,834,2.6),fs(165,89,154,1.6)}),C(500,222,800,531,6,Ge,_,8),C(511,234,778,505,4,tn,xe,5),In(900,294,"EXECUTIVE SUITE",387,28),Dl(8,md);for(let e of[572,1228])Mn(e,325,45,308,Sn[8]);Rn(580,632,640,25,Sn[8]),C(520,668,760,54,1,_,Ge,3),Tt("A WINDOW FOR EVERYONE*",900,694,29,xe,qn,800,5),Tt("* One window. Shared.",900,912,29,xe,Zt,700,3)}function S_(i){let e=Sn[i],t="#174943",n=["","INTERNAL MAIL","CALLS WAITING","CASH RESERVE","FLOOR PLAN","TODAY\u2019S SPECIAL","PRODUCTIVITY","GOING UP"][i];if(i===1){C(-492,-258,984,530,4,"#88462a",_,8);for(let r=0;r<11;r++)for(let a=0;a<7;a++)q((r-5)*87,a*68-192,0,()=>{C(-40,-30,80,64,3,Ge,_,4),C(-33,-25,66,53,2,"#63321f",_,4);for(let o=0;o<Yt()*3;o++)C(-25,-o*8+16,50,7,2,xe,_,1.8);Yt()>.48&&q(0,7,Yt()*.31-.15,()=>{C(-26,-17,52,34,1,Ce,_,3),B("M-26 -17L0 3L26 -17",Et,2),C(14,-14,8,9,1,pt)})});for(let r of[-333,333])fs(r,-536,194,1.1)}else if(i===2){C(-265,-215,530,489,5,"#774a36",_,8);for(let r=0;r<11;r++)for(let a=0;a<9;a++){let o=(r-5)*44,l=a*44-175;K(o,l,14,_t,Mt,5),K(o,l,5,Yt()>.5?Ze:xe)}for(let[r,a,o,l,c]of[[-3,1,5,0,Ze],[1,1,-4,2,me],[5,4,1,6,bt],[2,2,-3,5,pt],[-3,4,-4,6,xe],[0,6,5,6,me]]){let h="M"+r*44+" "+(a*44-175)+" Q"+(o+r)*22+" "+(310+22*r)+" "+o*44+" "+(l*44-175);B(h,_,14),B(h,c,8)}C(-86,-179,177,72,1,_t,Ge,3),Tt("99+",0,-139,61,Ze,qn,900,6)}else if(i===3){K(0,86,227,_,Ge,9),K(0,86,204,ot,fn,6),K(0,86,162,bt,_,9);for(let r=0;r<32;r++)q(0,86,r*yn/16,()=>cs(0,184,8));K(0,86,107,Ge,_,8),K(0,86,81,ot,_,7);for(let r=0;r<5;r++)q(0,86,r*yn*.4,()=>C(-9,7,18,94,7,Ge,_,4));K(0,86,34,me,_,6),Tt("$",0,88,49,_);for(let r of[-252,252])for(let a=0;a<10;a++)C(r-a%2*9-63,257-a*17,127,16,1,"#60a678",_,3)}else if(i===4){C(-306,-220,612,502,5,"#24577d",xe,8);for(let r=0;r<19;r++)C(-290+r*32,-205,1,475,0,fn);for(let r=0;r<15;r++)C(-290,-195+32*r,577,1,0,fn);for(let r=0;r<6;r++)for(let a=0;a<4;a++){let o=r*87-258,l=a*100-167;C(o,l,86,98,0,null,Ne,3),C(o+8,l+5,70,34,1,null,Ne,3),C(o+24,l+42,37,32,14,null,Ne,3)}q(57,90,-.22,()=>{K(0,0,88,null,pt,9),K(7,5,85,null,Ze,3),B("M53 -33L167 -140l-8 38M165 -138H122",Ze,9)})}else if(i===5){C(-284,-143,568,342,4,t,_,8),C(-273,-133,546,320,0,null,Ge,6);for(let[r,[a,o]]of[["SOUP","5.00"],["SANDWICH","7.00"],["COFFEE","4.00"],["WATER","0.00"]].entries())Tt(a,-114,r*69-80,34,Ne,Zt,900,2),Tt(o,155,r*69-80,35,xe,Zt,900,2),B("M34 "+(r*69-80)+"h38",fn,3);for(let r=0;r<12;r++)C(-236,276-7*r,125,7,3,Ne,Ft,2);for(let r of[0,94,188])C(r-33,213,69,65,8,xe,_,4),C(r-39,207,81,13,3,Ze,_,3)}else if(i===6){C(-283,-201,566,449,1,Ne,_,6);for(let r=0;r<12;r++)C(-233,-153+r*31,466,2,1,Ge);for(let r=0;r<9;r++)C(-212+r*50,166-r*34,35,42+r*34,2,bt,hs,4);B("M-228 124L-151 87L-137 136L-30 -87L7 13L80 -117L136 56L212 -139M151 -110L218 -146L227 -75",Ze,13);for(let r of[-215,239])C(-300,r,600,23,3,Ge,_,4)}else{C(-258,-151,516,466,2,Ge,_,8),C(-225,-121,450,435,1,_t,_,6);for(let r of[-1,1])q(0,0,0,()=>{C(4,-110,211,420,1,e[1],_t,6);for(let a=0;a<6;a++)C(22+a*31,-89,17,330,7,e[2],_,3);B("M34 -60L112 50L194 -60M34 188L112 50L194 188",Ge,9)},r,1);K(0,-133,49,_,Ge,6),z("M-21 -123L0 -149L21 -123Z",me,null);for(let r=0;r<2;r++)K(242,51+36*r,13,r?Ze:me,_,4)}let s=[0,-266,-222,-149,-226,-146,-221,-188][i];if(In(0,s,n,361,26,e[0]),i!==1)for(let r of[-1,1])zi(r*335,296,.95)}function xd(i){let e=Sn[i];Oe.save(),Oe.beginPath(),Oe.rect(0,0,1800,960),Oe.clip(),i===8?(Zl(!0),Rn(0,926,1800,29,e),In(900,901,"08    CORNER OFFICE",401,27,e[0])):(Ql(i,!0),q(900,547,0,()=>S_(i)),ql(i,!0)),C(0,0,1800,41,0,tn);for(let t=0;t<2;t++)C(0,6+t*21,1800,5,1,t?Ge:xe);C(0,12,1800,14,2,Ze,_,3),C(0,15,1800,3,1,Ct);for(let t=0;t<29;t++)C(14+t*63,8,7,22,1,Ge,_,2);for(let t of[0,1])q(t*1800,0,0,()=>{Mn(-32,39,65,891,e);for(let n of[153,526,798])cs(19,n,6)},t?-1:1,1);Oe.restore()}var Yl=[[445,0,0,371],[185,0,2,356],[83,-4,3,337],[72,6,2,298],[69,-5,1,254],[71,4,2,210],[61,-3,0,165],[57,2,1,144],[44,0,0,89]].map(([i,e,t,n],s)=>[184-46*s+i,e,t,n/i]);function Jl(i){let e=Math.min(7,Math.floor(i)),t=i-e,n=Yl[Math.max(0,e-1)],s=Yl[e],r=Yl[e+1],a=Yl[Math.min(8,e+2)];return s.map((o,l)=>{let c=(r[l]-n[l])/2,h=(a[l]-o)/2;return o+(r[l]-o)*t*t*(3-2*t)+c*t*(1-t)**2-h*t*t*(1-t)})}var Ds=32,Ns=6.5;function _d(i){let e=(s,r)=>{let a=Math.max(0,Math.min(1,(i-s)/(r-s)));return a*a*a*(10-15*a+6*a*a)},t=e(.75,3.16),n=e(3.56,6.32);return{apart:1-t,yaw:(.91-.19*t)*(1-n),pitch:(.44-.03*t)*(1-n),zoom:1-(1-360*445/443.5/371)*n}}function $l(i){let e=Math.floor(i),t=i-e;return e+.52*t+.48*t*t*(3-2*t)}function b_(i){let e=1800,t=0,n=960,s=0;for(let{matrix:[r,a,o,l,c,h],bounds:[u,f,d,m]}of i)for(let v of[u,d])for(let p of[f,m]){let g=r*v+o*p+c,S=a*v+l*p+h;e=Math.min(e,g),t=Math.max(t,g),n=Math.min(n,S),s=Math.max(s,S)}return e=Math.max(0,e-2),t=Math.min(1800,t+2),n=Math.max(0,n-2),s=Math.min(960,s+2),[e,n,t-e,s-n]}function T_(i,e,t,n,s,r){let a=document.createElement("canvas"),[o,l,c,h]=b_(e),u=s<=1,f=a.getContext("2d",{alpha:!0,willReadFrequently:!u}),d=new mi(a);u?(d.premultiplyAlpha=!0,d.flipY=!1,d.repeat.y=-1,d.offset.y=1):d.colorSpace=qt,d.generateMipmaps=!1,d.minFilter=Kt;let m=new gi({map:d,alphaTest:.28,roughness:1,side:Wn});m.onBeforeCompile=P=>{u&&(P.fragmentShader=P.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      diffuseColor.rgb=sRGBTransferEOTF(vec4(diffuseColor.rgb/max(.01,diffuseColor.a),1.)).rgb;
    `)),P.fragmentShader=P.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      if(!gl_FrontFacing) diffuseColor.rgb=vec3(.82,.61,.34);
    `)};let v=new Vt(new Fi(c/5,h/5),m);v.name=i.name+" \u2022 live cast",v.position.set((o+c/2-1800/2)/5,(960/2-l-h/2)/5,n/2+.06),v.receiveShadow=!0,i.add(v);let p=u?r*2%5/5:0,g=(t===8?3.2:Math.min(2.6,1.23/.86**(t-1)))*s,S=-1,T=0;function A(P,E,F){let y=t-E,R=s>1||y<=1.05,I=R?1:y<2.4?.66:.35,w=R?12:y<2.4?8:4,V=Math.floor(P*w+p+1e-5);if(!(!F&&S===V&&T===I)){if(S=V,I!==T){T=I;let W=g*I;a.width=Math.ceil(c*W),a.height=Math.ceil(h*W),f.lineJoin=f.lineCap="round",f.setTransform(a.width/c,0,0,a.height/h,-o*a.width/c,-l*a.height/h),d.dispose()}f.clearRect(o-2,l-2,c+4,h+4),Ph(f,e,u?Math.max(0,(V-p)/w):V/w),d.needsUpdate=!0}}return{page:t,cast:e,update:A}}function vd(i){let e=[];function t(s,r,a,o){r.length&&e.push(T_(s,r,a,o,i,e.length))}function n(s,r=0,a=-1,o=!1){let l=i<=1&&r>0&&a===-1?Jl($l(r))[0]:1/0;for(let c of e)a!==-1&&a!==c.page||r>3&&c.page<r-2.8||l<184-46*c.page||c.update(s,Math.max(a,r),o)}return{register:t,expose:n,groups:e}}function yd(i){let e=i.getContext("2d"),t=new Map;function n(r){if(!t.has(r)){let a=[],l=Ll(1.12,a,()=>Qn(()=>xd(r),1.12));t.set(r,{cast:a,wall:l})}return t.get(r)}function s(r,a,o,l){let c=Math.min(2,window.devicePixelRatio*1.24,3200/o),h=Math.round(c*o),u=Math.round(c*l);(i.width!==h||i.height!==u)&&(i.width=h,i.height=u,e.lineJoin=e.lineCap="round");let f=l/960,d=a/f,m=(a+o)/f,v=Math.max(1,Math.floor(d/1800)+1),p=Math.min(8,Math.ceil(m/1800)),g=i.height/960;for(let S=v;S<=p;S++){let{wall:T,cast:A}=n(S),P=Math.round(((S-1)*1800-d)*g);e.setTransform(1,0,0,1,0,0),e.drawImage(T,P,0,Math.ceil(1800*g)+1,i.height),e.setTransform(g,0,0,g,P,0),Ph(e,A,Math.floor(r*12)/12)}for(let S of t.keys())(S<v-1||S>p+1)&&t.delete(S)}return{draw:s,cache:t}}function A_(i){let e=document.createElement("canvas");e.width=1802,e.height=962;let t=e.getContext("2d");t.drawImage(i,1,1,1800,960);let n=t.getImageData(0,0,1802,962).data,s=2*1802,r=l=>n[4*l+3]>=128,a=new Map;for(let l=0;l<=960;l++)for(let c=0,h=l*1802;c<=1800;c++,h++){let u=+r(h)+2*r(h+1)+4*r(h+1800+3)+8*r(h+1800+2);if(u===0||u===15)continue;let f=2*c+1+2*l*s,d=f+s+1,m=f+s*2,v=d-2;switch(u){case 1:a.set(f,v);break;case 2:a.set(d,f);break;case 3:a.set(d,v);break;case 4:a.set(m,d);break;case 5:a.set(f,v),a.set(m,d);break;case 6:a.set(m,f);break;case 7:a.set(m,v);break;case 8:a.set(v,m);break;case 9:a.set(f,m);break;case 10:a.set(v,m),a.set(d,f);break;case 11:a.set(d,m);break;case 12:a.set(v,d);break;case 13:a.set(f,d);break;case 14:a.set(v,f);break}}let o=[];for(let l of a.keys()){let f=function(m,v){let p=-1,g=.74*.74,S=h[m],T=h[v],A=T.x-S.x,P=T.y-S.y,E=A*A+P*P||1;for(let F=m+1;F<v;F++){let y=h[F].x-S.x,R=h[F].y-S.y,I=Math.min(1,Math.max(0,(y*A+R*P)/E)),w=(y-I*A)**2+(R-I*P)**2;w>g&&(p=F,g=w)}p!==-1?(f(m,p),f(p,v)):u.push(S)},c=l,h=[];do{h.push(new Ee((c%s-1)/2,(Math.floor(c/s)-1)/2));let m=c;c=a.get(c),a.delete(m)}while(c!==l);if(h.length<13)continue;h.push(h[0]);let u=[];f(0,h.length-1);let d=0;for(let m=0;m<u.length;m++)d+=u[m].cross(u[(m+1)%u.length]);Math.abs(d)>30&&o.push({area:d,path:u})}return o.sort((l,c)=>Math.abs(c.area)-Math.abs(l.area))}function E_(i,e){let t=!1;for(let n=0,s=i.length-1;n<i.length;s=n++){let r=i[n],a=i[s];r.y>e.y!=a.y>e.y&&e.x<(a.x-r.x)*(e.y-r.y)/(a.y-r.y)+r.x&&(t=!t)}return t}var Md=i=>{let e=i.x*172.823+i.y*97.19,t=i.x>1&&i.y>1&&i.x<1799&&i.y<959?.004:0;return new Ee((i.x-1800/2)/5+t*Math.sin(e),(960/2-i.y)/5+t*Math.cos(e))};function Sd(i,e,t=!1){let n=[];for(let{area:h,path:u}of A_(i))if(h>0)n.push({path:u,shape:new rr(u.map(Md))});else{let f=n.findLast(d=>E_(d.path,u[0]));f&&f.shape.holes.push(new As(u.map(Md)))}let s=new qr(n.map(h=>h.shape),{depth:e,bevelEnabled:!1});s.translate(0,0,-e/2);let{position:r,uv:a,normal:o}=s.attributes;s.clearGroups();let l=[[],[],[]];for(let h=0;h<r.count;h+=3){let u=o.getZ(h),f=u>.5?0:u<-.5?1:2;l[f].push(h,h+1,h+2);for(let d=h;d<h+3;d++){let m=r.getX(d)*5/1800;a.setXY(d,.5+(f===1&&t?-m:m),.5+r.getY(d)*5/960)}}let c=0;return l.forEach((h,u)=>{s.addGroup(c,h.length,u),c+=h.length}),s.setIndex(l.flat()),s}function va(i,e=null){let t=new gi({color:i,map:e,roughness:1});return t.onBeforeCompile=n=>{n.vertexShader=`varying vec3 vPaper;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPaper = position;`),n.fragmentShader=`
      varying vec3 vPaper;
      float fleck(vec2 p){
        vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
        q+=dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
    `+n.fragmentShader.replace("#include <colorspace_fragment>",`
      #include <colorspace_fragment>
      vec2 sheet = vPaper.xy + vPaper.z * vec2(.43,1.);
      float pulp = (fleck(floor(sheet*10.1))-.5)*.083 + (fleck(floor(sheet*3.7))-.5)*.053;
      pulp += (fleck(floor(sheet*vec2(1.5,11.)))-.5)*.033;
      gl_FragColor.rgb += pulp;
    `)},t}function _a(i){let e=new mi(i);return e.colorSpace=qt,e.anisotropy=4,va(16777215,e)}function _r(i,e,t){return e.name=t,i.add(e),e.isMesh&&(e.castShadow=e.receiveShadow=!0),e}function bd({live:i=!0,quality:e=1}={}){let t=vd(e),n=new Kn;n.name="OPEN PLAN \u2022 office tunnel book";let r=Bi.map((I,w)=>"0"+(w+1)+" "+I).map(I=>_r(n,new Kn,I)),a=va("#efcd8e"),o=va("#f8dda3"),l=va("#b8854f");function c(I,w,V,W,X,U=1.5,k=a){let D=[],J=i?Ll(U,D,()=>Qn(V,U)):Qn(V,U),ne=Sd(J,X,k!==a),ue=J.getContext("2d");ue.globalCompositeOperation="destination-over",ue.fillStyle=xe,ue.fillRect(0,0,1800,960);let fe=J;ne.computeBoundingBox();let{min:Te,max:We}=ne.boundingBox;if((We.x-Te.x)*(We.y-Te.y)<59500){let Qe=Math.max(0,Math.floor((900+Te.x*5-2)*U)),ee=Math.max(0,Math.floor((480-We.y*5-2)*U));fe=document.createElement("canvas"),fe.width=Math.min(J.width,Math.ceil((900+We.x*5+2)*U))-Qe,fe.height=Math.min(J.height,Math.ceil((480-Te.y*5+2)*U))-ee,fe.getContext("2d").drawImage(J,-Qe,-ee);let ve=ne.attributes.uv;for(let ce=0;ce<ve.count;ce++)ve.setXY(ce,(ve.getX(ce)*J.width-Qe)/fe.width,1-((1-ve.getY(ce))*J.height-ee)/fe.height)}let rt=_r(r[I],new Vt(ne,[_a(fe),k,X>2?l:o]),w);return rt.position.z=W,t.register(rt,D,I,X),rt}c(0,"Elevator doors",Qf,0,2.6,1.55),c(0,"Station clock",qf,2.08,1.4,1.85),c(0,"Marquee",Yf,2.21,1.7,2);let h=c(0,"Second hand",Zf,3.14,.55,2);h.position.x=(ua[0]-900)/5,h.position.y=(480-ua[1])/5,h.geometry.translate(-h.position.x,-h.position.y,0);let u=[],f=new Hn(303,.72,1);for(let I=1;I<=7;I++){let w=Bi[I];c(I,w+" \u2022 arcade",()=>Ql(I),0,1.32,1.55);let V=c(I,w+" \u2022 front desk",()=>ql(I),1.3,1.04,I<4?1.6:2),W=_a(Qn(()=>{C(0,0,1515,60,0,xe);for(let k=0;k<32;k++)C(k*72,0,34,60,0,Ne);let U=74*fa[I];for(let[k,D]of[[.38,_],[.36,me],[.32,_],[.294,"#b33c27"]]){let J=k*U*5;z("M"+(757-J*.88)+" 0H"+(757+J*.88)+" L"+(757+J)+" 60H"+(757-J)+"Z",D,null)}},1,1515,60)),X=_r(r[I],new Vt(f,[o,o,W,W,o,o]),w+" \u2022 ledge");X.position.y=(480-gd(I))/5-.55,u.push({row:V,shelf:X})}let d=_a(Qn(Jf,1.3));c(8,"A room with a view",Zl,0,2.6,2.2,d);let m=_r(n,new Kn,"Constant-length pleated hinges"),v=26,p=[],g=new Hn(v,187,.3),S=_a(Qn($f,1,80,960)),T=[o.clone(),S,va(2638149)];g.clearGroups(),g.addGroup(0,24,0),g.addGroup(24,6,1),g.addGroup(30,6,2);let A=[T[0],T[2],T[1]];for(let I of[-1,1])for(let w=0;w<16;w++){let V=_r(m,new Vt(g,I===1?T:A),(I<0?"Left ":"Right ")+(w+1));p.push({i:w,side:I,mesh:V})}let P=_a(Qn(()=>{C(0,0,700,130,0,"#7a4228");for(let I=0;I<9;I++)C(5+77*I,6,73,118,3,"#c28241",_,4),C(11+77*I,12,61,106,2,"#295052",xe,3),C(17+77*I,18,49,94,2,null,me,2)},1.5,700,130)),E=[];for(let[I,w]of[[1,302],[2,198]]){let V=new Hn(w,.36,v),W=[o,o,P,P,o,o];for(let X=0;X<2;X++)E.push({bay:I,i:X,obj:_r(m,new Vt(V,W),"Folding skylight "+I+" \u2022 "+X)})}function F(I,w){let V=.38+7.5*I;for(let{row:D,shelf:J}of u)D.position.z=1.18+V,J.position.z=.66+V/2,J.scale.z=V;let W=4.2+(46-4.2)*I,X=Math.sqrt(v**2-(W/2)**2),U=Math.min(1,w*5),k=W+Math.max(0,(w-.2)/.8)*54;r.forEach((D,J)=>{D.position.z=(4-J)*k}),m.visible=U<1;for(let D of T)D.transparent=U>0,D.opacity=1-U;for(let{mesh:D,i:J,side:ne}of p){let ue=(J%2?1:-1)*ne*X;D.rotation.y=Math.atan2(W/2,ue),D.position.set(ne*(179.6-X/2+25*U),0,(7.5-J)*W/2)}return E.forEach(({obj:D,bay:J,i:ne})=>{D.rotation.x=(ne===0?-1:1)*Math.atan2(X,W/2),D.position.set(0,93-X/2+U*55,(3.75-J-ne*.5)*W),D.visible=U<.5}),n.updateMatrixWorld(!0),8*k}function y(I,w){r[0].children[2].position.y=-I*1.9,h.rotation.z=-w}F(1,0);function R(I,w=0,V=-1,W=!1,X=!1){t.expose(I,w,V,W),X||(h.rotation.z=-Math.floor(I)*Math.PI/30)}return R(0),{book:n,setPose:F,operate:y,leaves:r,binding:m,animate:R,cast:t.groups}}function w_(){let i=document.createElement("canvas");i.width=i.height=160;let e=i.getContext("2d"),t=e.createImageData(160,160);for(let n=0;n<t.data.length;n+=4){let s=255-Math.random()*132;t.data.set([s,s,s,255],n)}e.putImageData(t,0,0),document.body.style.setProperty("--fiber","url("+i.toDataURL()+")")}function Kl(i,e,t,n){let s=document.createElement("canvas");s.width=768,s.height=512;let r=s.getContext("2d");r.filter="blur("+t+"px)",r.fillStyle="#38210b",r.fillRect((s.width-i)*.5,(s.height-e)*.5,i,e);let a=new mi(s);a.colorSpace=qt;let o=new Ts({map:a,transparent:!0,opacity:n,depthWrite:!1}),l=new Vt(new Fi(360*768/i,512/e),o);return l.rotation.x=-Math.PI/2,l.position.y=-96.12,l}function C_(i){let e=Kl(454,205,52,.23),t=Kl(606,270,24,.39),n=Array.from({length:9},()=>Kl(695,55,23,.56)),s=Kl(608,47,47,.39),r=n.map(()=>s.clone());return i.add(e,t,...n,...r),(a,o,l)=>{let c=a*(1-o);e.scale.y=c+69,e.position.set(13,-96.24,-16),t.scale.y=c+16,t.position.set(2,-96.2,-2),e.material.opacity=.225*(1-o),t.material.opacity=.39*(1-o),n.forEach((h,u)=>{h.visible=r[u].visible=!l||u===4,h.position.z=r[u].position.z=(4-u)*a/8,h.scale.y=3.5,r[u].scale.y=12,r[u].material.opacity=.33*o})}}function R_(i){return Qn(()=>{C(0,0,580,340,0,Ne);for(let e of[16,564])for(let t=17;t<340;t+=24)K(e,t,6,"#b78a57");C(35,14,510,264,4,null,_,2),Tt("WINDOW SEAT",201,54,32,_,Zt,900,3),Tt("\u2116 "+String(i).padStart(4,"0"),467,54,24,_,Zt,700,1),B("M49 86H531 M49 188H531",_,2),Tt("82 APPLICATIONS",290,141,38,_,Zt),q(289,226,-.03,()=>{C(-188,-30,376,60,4,null,Ze,5),Tt("WAITLISTED",0,1,33,Ze,Zt,900,1)})},2,580,340)}function Td(i,{film:e=!1}={}){let t=new Al({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"});t.shadowMap.enabled=!0,t.shadowMap.type=ws,t.shadowMap.autoUpdate=!1;let n=new hn(18,1,.35,2700),s=new Ur,r=new lr(16774111,2.23);r.position.set(-85,130,763),r.castShadow=!0,Object.assign(r.shadow.camera,{left:-226,right:226,top:223,bottom:-223,near:100,far:1500});let a=e?2048:1280;r.shadow.mapSize.set(a,a),r.shadow.bias=-2e-4,r.shadow.normalBias=.21,r.shadow.radius=10,s.add(r,new $r(16776186,2.06));let o=new lr(16774362,1.29);o.position.set(280,150,-320),s.add(o),w_();let l=C_(s),c=[new Gn(new H(0,1,0),-94)];t.localClippingEnabled=!0;let h=new gi({clippingPlanes:c,color:15584922}),u=new gi({clippingPlanes:c}),f=new Vt(new Hn(116,68,.75),[h,h,h,h,u,h]);f.visible=!1,s.add(f);function d(T){u.map?.dispose(),u.map=new mi(R_(T)),u.map.colorSpace=qt,u.needsUpdate=!0}let m,v,p;function g(){m=i.clientWidth,v=i.clientHeight,p=document.querySelector("#safe").getBoundingClientRect();let T=e?Math.min(2,window.devicePixelRatio*1.32,3200/Math.max(m,v)):Math.min(2,Math.max(1.14,window.devicePixelRatio),Math.sqrt(209e4/(m*v)));t.getPixelRatio()!==T&&t.setPixelRatio(T),(i.width!==Math.floor(m*T)||i.height!==Math.floor(v*T))&&t.setSize(m,v,!1)}g();function S({yaw:T=0,pitch:A=0,zoom:P=1,depth:E=368,apart:F=0,lift:y=0,trip:R=null,solo:I=!1},w){t.setScissorTest(!1),l(E,F,I),f.visible=y>0,f.position.set(0,59+y*66,E/2-4.3);let V=Math.min(1,Math.abs(T)*2+A),W=E/2+445+V*(2-V)*355,X=Math.sin(T),U=Math.cos(T),k=Math.sin(A),D=Math.cos(A);n.position.set(W*D*X,W*k,W*D*U),n.lookAt(0,0,0);let J=1/0,ne=-1/0,ue=-1/0,fe=1/0;function Te(rt,Qe,ee){let ve=rt*X+ee*U,ce=W/(W-ve*D-Qe*k),Re=(rt*U-ee*X)*ce,ke=(Qe*D-ve*k)*ce;J=Math.min(J,Re),ne=Math.max(ne,Re),ue=Math.max(ue,ke),fe=Math.min(fe,ke)}for(let rt of[-1,1])for(let Qe of[-1,1])for(let ee of[-1,1])Te(180*rt,96*Qe,(E*.5+1.5)*ee);if(y>0)for(let rt of[-1,1])Te(58*rt,94+y*66,f.position.z);let We=P*Math.min(p.width/(ne-J),p.height/(ue-fe));if(n.fov=360/yn*Math.atan(v/(2*W*We)),n.setViewOffset(m,v,We*(J+ne)/2,v/2-(p.y+p.height/2)-We*(ue+fe)/2,m,v),R!==null){let[rt,Qe,ee,ve]=Jl(R),ce=Math.min(p.height,p.width/1.875),Re=ce*1.875,ke=(m-Re)/2,Ye=p.y+(p.height-ce)/2;t.clear(),t.setScissor(ke,v-Ye-ce,Re,ce),t.setScissorTest(!0),n.position.set(Qe,ee,rt),n.lookAt(0,0,-184),n.fov=360/yn*Math.atan(ve*v/(2*Re)),n.setViewOffset(m,v,0,v/2-Ye-ce/2,m,v)}t.shadowMap.needsUpdate=w,t.render(s,n)}return{scene:s,render:S,resize:g,issue:d}}function Ad(){let i=!1,e=0,t=document.body;function n(){clearTimeout(e),t.classList.remove("quiet"),i&&(e=setTimeout(()=>t.classList.add("quiet"),1450))}let s=r=>{i&&(r.type==="pointermove"&&r.pointerType==="touch"||n())};for(let r of["pointermove","pointerdown","keydown","focusin"])document.addEventListener(r,s,{passive:!0,capture:!0});return function(a){i=a,t.classList.toggle("screening",i),n()}}var je=i=>document.querySelector(i),oi=je("#book"),vr=je("#fold"),Fs=window.Foley,Ed=Array.from(document.querySelectorAll("[data-view]")),yr=window.matchMedia("(prefers-reduced-motion: reduce)"),I_=Math.PI,An=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Us=i=>i*i*(3-2*i),wd=i=>Math.atan2(Math.sin(i),Math.cos(i)),Hh={front:{yaw:0,pitch:0,apart:0,zoom:1},volume:{yaw:.72,pitch:.41,apart:0,zoom:1},parts:{yaw:.91,pitch:.44,apart:1,zoom:1}};function P_(){let i=Ad(),{scene:e,render:t,resize:n,issue:s}=Td(oi),{book:r,setPose:a,operate:o,leaves:l,binding:c,animate:h}=window.tunnelBook=bd({live:!window.printEdition,quality:innerWidth<640?.83:1}),u=!yr.matches,f=0,d=performance.now(),m=0;function v(x){u=x,d=performance.now(),jl(je("#motion"),u,u?"Freeze the cast":"Animate the cast"),ke()}je("#motion").onclick=()=>v(!u),yr.addEventListener("change",()=>v(!yr.matches)),e.add(r),je("#notice").hidden=!0;let p={...Hh.front,open:1},g={...p},S=0,T=0,A=!0,P=new Map,E=null,F=0,y=!1,R=0,I=368,w=-1,V=je("#sheet"),W=je("#timeline"),X=je("#score");X.volume=.65;function U(){J&&je("#sound").getAttribute("aria-pressed")==="true"?(X.currentTime=Math.max(0,Ns+D*Ds/8),X.play().catch(()=>{})):X.pause()}je("#sound").addEventListener("click",U),Bi.forEach((x,N)=>V.add(new Option("0"+(N+1)+"  "+x,N)));let k=-1,D=null,J=!1,ne=null,ue=()=>fe?0:-Ns*8/Ds,fe=!1,Te=0,We=je("#strip"),rt=je("#pan"),Qe=yd(rt);function ee(){let x=je("#safe").getBoundingClientRect(),N=Math.min(x.height,Math.max(355,x.width/1.48));Te=N*15;let $=Math.min(innerWidth*.96,Te*.22);Object.assign(We.style,{width:$+"px",height:N+"px",left:(innerWidth-$)/2+"px",top:x.y+(x.height-N)/2+"px"})}function ve(){let x=We.clientWidth;Te=We.clientHeight*15;let N=D/8*(Te-x);return Qe.draw(f,N,x,We.clientHeight),Math.max(1,Math.min(8,Math.ceil(8*(N+x*.5)/Te)))}function ce(x){if(x<1)return 0;if(x>8)return 8;let N=We.clientWidth;return An(8*((x-.5)*Te/8-N/2)/(Te-N),0,8)}let Re=0;function ke(){Re&&(clearTimeout(Re),Re=0),!S&&!document.hidden&&(S=requestAnimationFrame(Ve))}function Ye(x){x?ke():u&&!document.hidden&&!Re&&(Re=setTimeout(ke,Math.max(1,m-performance.now()-6)))}function gt(x){je(".open").hidden=x!=="volume",Ed.forEach(N=>N.setAttribute("aria-pressed",N.dataset.view===x))}function it(x){g.open=x,vr.value=Math.round(x*100),je("output").textContent=vr.value+"%",vr.style.setProperty("--progress",vr.value+"%")}function re(){E!==null&&(E=null,o(0,0),A=!0)}function he(x,N=!1,$=-1){re(),k=$;let se=x==="parts",le=k>=0?Hh.front:Hh[x];Object.assign(g,le,{yaw:p.yaw+wd(le.yaw-p.yaw)}),(N||se)&&it(1),k>=0&&Object.assign(p,g),V.value=String($),je(".sheets").hidden=!se,je("#unroll").hidden=se,gt(x),A=!0,Fs.click(),ke()}V.onchange=()=>he("parts",!0,+V.value),je("#leafPrev").onclick=()=>he("parts",!0,(k+10)%10-1),je("#leafNext").onclick=()=>he("parts",!0,(k+2)%10-1);function oe(x){je("#browse").hidden=x,je("#player").hidden=!x,document.body.classList.toggle("walking",x),je("#punch").hidden=x,document.body.classList.toggle("unrolled",fe),We.hidden=!fe,fe&&ee(),W.setAttribute("aria-label",fe?"Pan across the office":"Travel through the book"),W.min=ue()*100,W.step=.5,P.clear(),n()}function Se(x,N=!1){x&&D>=8&&(D=ue()),x&&u&&D===ue()&&(f=fe?Ns:0,d=performance.now()),J=x,i(x),N||U(),T=performance.now(),jl(je("#play"),J,J?"Pause":D===8?"Replay":"Play"),ke()}function _e(x){D=An(x,ue(),8),Se(!1)}function et(x){if(fe)_e(ce(ne+x));else if(D<-.01||D<.01&&x<0){let N=[ue(),(3.36-Ns)*8/Ds,0];_e(x<0?N.findLast($=>$<D-.01)??ue():N.find($=>$>D+.01)??0)}else _e(x<0?Math.ceil(D-.015)-1:Math.floor(D+.015)+1);Fs.click()}function L(x){fe=x,he("front",!0),Object.assign(p,g),oe(!0),D=ue(),ne=null,Se(!x||!yr.matches),je("#play").focus({preventScroll:!0})}je("#walk").onclick=()=>L(!1),je("#unroll").onclick=()=>L(!0);function at(){let x=je(fe?"#unroll":"#walk");fe=!1,D=null,J=!1,X.pause(),i(!1),oe(!1),he("front",!0),x.focus({preventScroll:!0})}je("#leave").onclick=at,je("#prev").onclick=()=>et(-1),je("#next").onclick=()=>et(1),je("#play").onclick=()=>Se(!J),W.oninput=()=>_e(+W.value/100),document.addEventListener("keydown",x=>{if(!(D===null||je("dialog").open)){if(x.key==="Escape")at();else if(x.key===" ")Se(!J);else if(x.key==="ArrowLeft")et(-1);else if(x.key==="ArrowRight")et(1);else if(x.key==="Home")_e(ue());else if(x.key==="End")_e(8);else return;x.preventDefault()}}),document.addEventListener("visibilitychange",()=>{document.hidden?(J&&Se(!1),X.pause(),clearTimeout(Re),Re=0):(d=performance.now(),ke())}),je("#about").addEventListener("click",()=>{J&&Se(!1)});function Ve(x){S=0;let N=Math.max(0,x-T),$=An(N,1,55);if(T=x,u&&(f+=Math.max(0,x-d)/1e3),d=x,m=x+(1-f*12%1)*1e3/12,D!==null){if(J){let Ke=Math.min(250,N)*.008/Ds;if(D=Math.min(8,D+Ke),!X.paused&&X.readyState>=3){let ut=(X.currentTime-Ns)*8/Ds-D;Math.abs(ut)>.012&&(D=An(D+An(ut,-Ke*.22,Ke*.22),ue(),8))}D>=8&&Se(!1,!0)}let ae=Math.round(200*D)/2;+W.value!==ae&&(W.value=ae),W.style.setProperty("--progress",100*(D-ue())/(8-ue())+"%");let Ue=fe?ve():D<-.9?-3:D<-.29?-2:D<0?-1:Math.round(D);if(ne!==Ue){let Ke=Ue<0?["Layers","Orbit","Front"][3+Ue]:Bi[Ue];je(".stop strong").textContent=Ue<0?"":"0"+(fe?Ue:Ue+1),je(".stop span").textContent=Ke,W.setAttribute("aria-valuetext",Ke),ne!==null&&J&&Fs.paper(.15),ne=Ue}}if(fe){Ye(J);return}let se=!1;for(let ae in g){let Ue=g[ae]-p[ae];if(!Ue)continue;let Ke=yr.matches?1:1-Math.exp(-$/(ae==="open"?52:P.size?36:127)),ut=Math.abs(Ue)<4e-4?Ue:Ue*Ke;p[ae]+=ut,(ae==="open"||ae==="apart")&&(A=!0,Fs.paper(Math.abs(ut)*410/$)),ut!==Ue&&(se=!0)}let{yaw:le,pitch:pe,zoom:j,open:ie,apart:Ae}=p,Le=D!==null&&D<0;Le&&({yaw:le,pitch:pe,zoom:j,apart:Ae}=_d(Ns+D*Ds/8)),Ae!==w&&(A=!0,w=Ae);let ye=0;if(E!==null){let ae=x-E,Ue=yr.matches,Ke=Ue?1:Us(An(ae/405))*Us(An((4450-ae)/500)),ut=Ue?0:Us(An((ae-80)/180))*Us(An((970-ae)/640));ye=Ue?1:Us(An((ae-285)/540))*Us(An((4200-ae)/490)),le+=Ke*wd(.009-le),pe+=(.012-pe)*Ke,j+=(1-j)*Ke;let O=Ue?0:Us(An((ae-80)/740))*2*I_;O!==R&&(A=!0,R=O),o(ut,O),!y&&ae>=200&&(Fs.punch(),y=!0),ae<4450?se=!0:(re(),ye=0,{yaw:le,pitch:pe,zoom:j}=p)}A&&(I=a(ie,Ae),l.forEach((ae,Ue)=>{ae.visible=k<0||k===Ue,k===Ue&&(ae.position.z=0)}),k>=0&&(c.visible=!1,I=0)),h(f,Math.max(0,D||0),k,!1,E!==null),t({yaw:le,pitch:pe,zoom:j,apart:k>=0?1:Ae,depth:I,lift:ye,solo:k>=0,trip:D===null||Le?null:$l(D)},A),A=!1,Ye(se||J)}Ed.forEach(x=>x.onclick=()=>he(x.dataset.view)),vr.oninput=()=>{re(),g.apart&&he("volume"),it(+vr.value/100),ke()},je("#punch").onclick=()=>{E!==null&&performance.now()-E<820||((g.apart||k>=0)&&he("front",!0),it(1),s(++F),je("#announcement").textContent="Window request "+F+" waitlisted. All private offices are occupied.",E=performance.now(),y=!1,R=0,A=!0,ke())};function tt(x){re(),g.zoom=An(g.zoom*x,.65,2.9),ke()}function ge(x,N){re(),g.yaw+=x,g.pitch=An(g.pitch+N,0,1.33),gt(k>=0||g.apart?"parts":"volume"),ke()}oi.onwheel=x=>{if(x.preventDefault(),D!==null)return _e(D+(fe?(x.deltaX+x.deltaY)*8/(Te-We.clientWidth):x.deltaY*.0025));tt(Math.exp(-An(x.deltaY,-150,150)*(x.ctrlKey?.008:.0016)))},oi.onpointerdown=x=>{x.button===0&&(oi.setPointerCapture(x.pointerId),P.set(x.pointerId,{x:x.clientX,y:x.clientY,s:x.timeStamp,d:0}))};let vt=-600;oi.onpointermove=x=>{let N=P.get(x.pointerId);if(!N)return;let $=x.clientX-N.x,se=x.clientY-N.y,le=[...P.values()].find(pe=>pe!==N);if(D!==null){if(N.d+Math.hypot($,se)>=6){let pe=fe?$*8/(Te-We.clientWidth):($+se)*3/innerWidth;_e(D-pe)}}else if(le)tt(Math.hypot(le.x-x.clientX,le.y-x.clientY)/Math.max(1,Math.hypot(le.x-N.x,le.y-N.y))),le.d=N.d=50;else if($||se){let pe=3.8/Math.min(innerWidth,innerHeight);ge(-$*pe,se*pe*.67)}N.d+=Math.hypot($,se),N.x=x.clientX,N.y=x.clientY},oi.onpointerup=x=>{let N=P.get(x.pointerId);P.delete(x.pointerId),N&&N.d<6&&x.timeStamp-N.s<330&&(D!==null?Se(!J):x.timeStamp-vt<350?(he("front",!0),vt=-600):vt=x.timeStamp)},oi.onpointercancel=oi.onlostpointercapture=x=>P.delete(x.pointerId),oi.onkeydown=x=>{if(D!==null)return;let N={ArrowLeft:[-.15,0],ArrowRight:[.15,0],ArrowUp:[0,.1],ArrowDown:[0,-.1]};if(N[x.key])ge(...N[x.key]);else if(x.key==="+"||x.key==="=")tt(1.13);else if(x.key==="-")tt(1/1.13);else if(x.key==="Enter"||x.key==="Home")he("front",!0);else return;x.preventDefault()},window.addEventListener("resize",()=>{n(),fe&&ee(),A=!0,ke()}),oi.addEventListener("webglcontextrestored",()=>{A=!0,ke()}),v(u);function b(){location.hash==="#panorama"?L(!0):location.hash==="#walk"?L(!1):D!==null&&at()}window.addEventListener("hashchange",b),b()}function jl(i,e,t){i.setAttribute("aria-pressed",e),i.title=t,i.setAttribute("aria-label",t)}je("#about").onclick=()=>je("dialog").showModal();je("dialog").onclick=i=>{let e=i.target.getBoundingClientRect();i.target===je("dialog")&&(i.clientX<e.left||i.clientX>e.right||i.clientY<e.top||i.clientY>e.bottom)&&i.target.close()};je("#sound").onclick=()=>{let i=je("#sound"),e=i.getAttribute("aria-pressed")!=="true";Fs.enable(e),jl(i,e,e?"Mute sound":"Turn sound on"),Fs.click()};document.fullscreenEnabled||(je("#full").hidden=!0);je("#full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();document.addEventListener("fullscreenchange",()=>jl(je("#full"),!!document.fullscreenElement,document.fullscreenElement?"Exit full screen":"Full screen"));try{P_()}catch(i){console.error(i);for(let e of[je("#notice"),oi,je("footer"),je("#sound"),je("#motion"),je("#punch")])e.hidden=!0;je("#fallback").hidden=!1}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
