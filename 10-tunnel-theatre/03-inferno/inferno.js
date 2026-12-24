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
(()=>{function Ap(n){let e=(r,o)=>{let a=Math.max(0,Math.min(1,(n-r)/(o-r)));return a*a*a*(10-15*a+6*a*a)},t=1-e(.72,3.29),i=1-e(3.88,6.45),s=1-1.03*t*(1-t);return{p:1,tilt:.05,yaw:-.275*t,overview:i,abyss:t,fold:1,zoom:s,close:0}}var ac=48,hu=(n,e,t)=>Math.max(e,Math.min(t,n)),uu=n=>n*n*n*(n*(6*n-15)+10),Po=(n,e,t)=>uu(hu((n-e)/(t-e),0,1));function fu(n){let e=hu((n-6.5)/4.75,0,8),t=e%1;return 1+Math.floor(e)+.17*t+.83*uu(t)}function du(n){let e=Ap(Math.min(6.5,n));if(n>6.5){let t=Po(n,6.5,8.95)*(1-Po(n,42,45.5));e.p=fu(n),e.yaw+=.043*t*Math.sin((n-6.5)*.62),e.tilt+=.013*t*Math.sin((n-6.5)*.35),e.zoom+=.027*Po(n,6.5,10)+.038*Po(n,43,47.5)}return e}function pu(n){let e=6.5,t=e+8*4.75;for(let i=0;i<22;i++){let s=(e+t)*.5;fu(s)<n?e=s:t=s}return e}function mu(){let n=!1,e=0,t=document.body;function i(){clearTimeout(e),t.classList.remove("quiet"),n&&(e=setTimeout(()=>t.classList.add("quiet"),1450))}let s=r=>{n&&(r.type==="pointermove"&&r.pointerType==="touch"||i())};for(let r of["pointermove","pointerdown","keydown","focusin"])document.addEventListener(r,s,{passive:!0,capture:!0});return function(o){n=o,t.classList.toggle("screening",n),i()}}var Fn=["The Gate","Limbo","Lust","Gluttony","Greed","Wrath","Heresy","Violence","Fraud","Treachery"],ss=["","I","II","III","IV","V","VI","VII","VIII","IX"],gu=["","Within seven walls the poets go on talking. They have all the time in the world, and no hope of leaving.","Minos coils his tail to pass sentence. The wind has torn Paolo and Francesca from their book. It will never put them down.","Dirty rain falls without a break. Three hungry heads share one stomach, and nobody gets to finish lunch.","One side saved everything, the other spent it all. They push the same weights back and forth under the eye of Plutus.","Phlegyas ferries the poets across the Styx. The angry fight on the surface. Under the mud, the sullen mutter.","Inside the walls of Dis, Farinata rises from a burning tomb. Here even a conversation about politics gets heated.","A river, a thorn wood and a desert divide this circle in three. Watch for the Minotaur, the centaurs and the Harpies.","Geryon wears an honest face and hides a sting. Behind him, ten crooked ditches hold the specialists in deception.","The wind from six wings freezes the lake of Cocytus. At the centre of the Earth, the jailer is a prisoner too."],lc=["","IV","V","VI","VII","VII \u2013 VIII","IX \u2013 XI","XII \u2013 XVII","XVIII \u2013 XXX","XXXII \u2013 XXXIV"],hn=[["#4b1824","#a52e20","#ffb935","#84261a","#34212a","#8d241c","#ffbf57"],["#197072","#e79b4a","#ffe7a0","#bd6240","#753633","#245254","#ffbe56"],["#372444","#8c5687","#ffb584","#7d3854","#46243e","#83314a","#f69767"],["#13333a","#3e8277","#dfcb69","#285256","#1c3437","#26514c","#c7d572"],["#873322","#ed8b22","#ffec85","#af5425","#5a2723","#923025","#ffcc58"],["#12323d","#b54c30","#ffae4a","#663341","#362335","#175557","#f39843"],["#561229","#db3524","#ffe06c","#9e201d","#491528","#811827","#ff8b31"],["#371429","#b22b25","#ff933b","#712026","#370e20","#5e2130","#fa7242"],["#211531","#864059","#fc9e54","#582033","#2d182e","#623044","#f19e40"],["#0d2143","#288aaf","#e2ffee","#22648e","#143654","#144670","#8beafa"]];var mr=n=>.95**(n-1),Pi=n=>-605*(1-.95**(n-1))*.95/.050000000000000044,Do=n=>n===9?0:520-33*n;var Zu=0,Jc=1,qu=2;var no=1,Yu=2,er=3,yi=0,pn=1,vn=2,li=0,us=1,Kc=2,jc=3,eh=4,$u=5;var Vi=100,Ju=101,Ku=102,ju=103,ef=104,tf=200,nf=201,sf=202,rf=203,sa=204,ra=205,of=206,af=207,lf=208,cf=209,hf=210,uf=211,ff=212,df=213,pf=214,oa=0,aa=1,la=2,fs=3,ca=4,ha=5,ua=6,fa=7,th=0,mf=1,gf=2,qn=0,nh=1,ih=2,sh=3,rh=4,oh=5,ah=6,lh=7;var ch=300,Xi=301,gs=302,Ha=303,Wa=304,io=306,da=1e3,ni=1001,pa=1002,en=1003,_f=1004;var so=1005;var $t=1006,Qa=1007;var Zi=1008;var yn=1009,hh=1010,uh=1011,tr=1012,Xa=1013,Yn=1014,zn=1015,ci=1016,Za=1017,qa=1018,nr=1020,fh=35902,dh=35899,ph=1021,mh=1022,Vn=1023,ii=1026,qi=1027,Ya=1028,$a=1029,Yi=1030,Ja=1031;var Ka=1033,ro=33776,oo=33777,ao=33778,lo=33779,ja=35840,el=35841,tl=35842,nl=35843,il=36196,sl=37492,rl=37496,ol=37488,al=37489,co=37490,ll=37491,cl=37808,hl=37809,ul=37810,fl=37811,dl=37812,pl=37813,ml=37814,gl=37815,_l=37816,xl=37817,Ml=37818,vl=37819,yl=37820,Sl=37821,bl=36492,Tl=36494,Al=36495,wl=36283,El=36284,ho=36285,Cl=36286;var wr=2300,ma=2301,ia=2302,Fc=2303,Oc=2400,Bc=2401,zc=2402;var xf=3200;var Ll=0,Mf=1,Ai="",un="srgb",Er="srgb-linear",Cr="linear",Rt="srgb";var cs=7680;var Vc=519,vf=512,yf=513,Sf=514,Rl=515,bf=516,Tf=517,Il=518,Af=519,kc=35044;var gh="300 es",Zn=2e3,Hs=2001;function wp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ep(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Lr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function wf(){let n=Lr("canvas");return n.style.display="block",n}var _u={},Ws=null;function _h(...n){let e="THREE."+n.shift();Ws?Ws("log",e,...n):console.log(e,...n)}function Ef(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ke(...n){n=Ef(n);let e="THREE."+n.shift();if(Ws)Ws("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Je(...n){n=Ef(n);let e="THREE."+n.shift();if(Ws)Ws("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ga(...n){let e=n.join(" ");e in _u||(_u[e]=!0,Ke(...n))}function Cf(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Lf={[oa]:aa,[la]:ua,[ca]:fa,[fs]:ha,[aa]:oa,[ua]:la,[fa]:ca,[ha]:fs},si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var cc=Math.PI/180,_a=180/Math.PI;function ir(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function Mt(n,e,t){return Math.max(e,Math.min(t,n))}function Cp(n,e){return(n%e+e)%e}function hc(n,e,t){return(1-t)*n+t*e}function gr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function _n(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ce=class n{static{n.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ri=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],m=r[o+1],_=r[o+2],b=r[o+3];if(u!==b||l!==f||c!==m||h!==_){let g=l*f+c*m+h*_+u*b;g<0&&(f=-f,m=-m,_=-_,b=-b,g=-g);let p=1-a;if(g<.9995){let A=Math.acos(g),T=Math.sin(A);p=Math.sin(p*A)/T,a=Math.sin(a*A)/T,l=l*p+f*a,c=c*p+m*a,h=h*p+_*a,u=u*p+b*a}else{l=l*p+f*a,c=c*p+m*a,h=h*p+_*a,u=u*p+b*a;let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],m=r[o+2],_=r[o+3];return e[t]=a*_+h*u+l*m-c*f,e[t+1]=l*_+h*f+c*u-a*m,e[t+2]=c*_+h*m+a*f-l*u,e[t+3]=h*_-a*u-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),m=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*m*_,this._y=c*m*u-f*h*_,this._z=c*h*_+f*m*u,this._w=c*h*u-f*m*_;break;case"YXZ":this._x=f*h*u+c*m*_,this._y=c*m*u-f*h*_,this._z=c*h*_-f*m*u,this._w=c*h*u+f*m*_;break;case"ZXY":this._x=f*h*u-c*m*_,this._y=c*m*u+f*h*_,this._z=c*h*_+f*m*u,this._w=c*h*u-f*m*_;break;case"ZYX":this._x=f*h*u-c*m*_,this._y=c*m*u+f*h*_,this._z=c*h*_-f*m*u,this._w=c*h*u+f*m*_;break;case"YZX":this._x=f*h*u+c*m*_,this._y=c*m*u+f*h*_,this._z=c*h*_-f*m*u,this._w=c*h*u-f*m*_;break;case"XZY":this._x=f*h*u-c*m*_,this._y=c*m*u-f*h*_,this._z=c*h*_+f*m*u,this._w=c*h*u+f*m*_;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(i>a&&i>u){let m=2*Math.sqrt(1+i-a-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>u){let m=2*Math.sqrt(1+a-i-u);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-i-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class n{static{n.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return uc.copy(this).projectOnVector(e),this.sub(uc)}reflect(e){return this.sub(uc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uc=new G,xu=new ri,rt=class n{static{n.prototype.isMatrix3=!0}constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],m=i[5],_=i[8],b=s[0],g=s[3],p=s[6],A=s[1],T=s[4],S=s[7],P=s[2],E=s[5],U=s[8];return r[0]=o*b+a*A+l*P,r[3]=o*g+a*T+l*E,r[6]=o*p+a*S+l*U,r[1]=c*b+h*A+u*P,r[4]=c*g+h*T+u*E,r[7]=c*p+h*S+u*U,r[2]=f*b+m*A+_*P,r[5]=f*g+m*T+_*E,r[8]=f*p+m*S+_*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,m=c*r-o*l,_=t*u+i*f+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/_;return e[0]=u*b,e[1]=(s*c-h*i)*b,e[2]=(a*i-s*o)*b,e[3]=f*b,e[4]=(h*t-s*l)*b,e[5]=(s*r-a*t)*b,e[6]=m*b,e[7]=(i*l-c*t)*b,e[8]=(o*t-i*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(fc.makeScale(e,t)),this}rotate(e){return this.premultiply(fc.makeRotation(-e)),this}translate(e,t){return this.premultiply(fc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fc=new rt,Mu=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vu=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lp(){let n={enabled:!0,workingColorSpace:Er,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Rt&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Rt&&(s.r=Gs(s.r),s.g=Gs(s.g),s.b=Gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?Cr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ga("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ga("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Er]:{primaries:e,whitePoint:i,transfer:Cr,toXYZ:Mu,fromXYZ:vu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:i,transfer:Rt,toXYZ:Mu,fromXYZ:vu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),n}var vt=Lp();function vi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Gs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ls,xa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ls===void 0&&(Ls=Lr("canvas")),Ls.width=e.width,Ls.height=e.height;let s=Ls.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ls}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Lr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(vi(t[i]/255)*255):t[i]=vi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Rp=0,Qs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=ir(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(dc(s[o].image)):r.push(dc(s[o]))}else r=dc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function dc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var Ip=0,pc=new G,fn=class n extends si{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ni,s=ni,r=$t,o=Zi,a=Vn,l=yn,c=n.DEFAULT_ANISOTROPY,h=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=ir(),this.name="",this.source=new Qs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(pc).x}get height(){return this.source.getSize(pc).y}get depth(){return this.source.getSize(pc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ch)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case da:e.x=e.x-Math.floor(e.x);break;case ni:e.x=e.x<0?0:1;break;case pa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case da:e.y=e.y-Math.floor(e.y);break;case ni:e.y=e.y<0?0:1;break;case pa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=ch;fn.DEFAULT_ANISOTROPY=1;var Gt=class n{static{n.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],m=l[5],_=l[9],b=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-b)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+b)<.1&&Math.abs(_+g)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,S=(m+1)/2,P=(p+1)/2,E=(h+f)/4,U=(u+b)/4,M=(_+g)/4;return T>S&&T>P?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=E/i,r=U/i):S>P?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=E/s,r=M/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=U/r,s=M/r),this.set(i,s,r,t),this}let A=Math.sqrt((g-_)*(g-_)+(u-b)*(u-b)+(f-h)*(f-h));return Math.abs(A)<.001&&(A=1),this.x=(g-_)/A,this.y=(u-b)/A,this.z=(f-h)/A,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this.w=Mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this.w=Mt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ma=class extends si{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Gt(0,0,e,t),this.scissorTest=!1,this.viewport=new Gt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:i.depth},r=new fn(s),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:$t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Qs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends Ma{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Rr=class extends fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var va=class extends fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ft=class n{static{n.prototype.isMatrix4=!0}constructor(e,t,i,s,r,o,a,l,c,h,u,f,m,_,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,f,m,_,b,g)}set(e,t,i,s,r,o,a,l,c,h,u,f,m,_,b,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=m,p[7]=_,p[11]=b,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Rs.setFromMatrixColumn(e,0).length(),r=1/Rs.setFromMatrixColumn(e,1).length(),o=1/Rs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,m=o*u,_=a*h,b=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=m+_*c,t[5]=f-b*c,t[9]=-a*l,t[2]=b-f*c,t[6]=_+m*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,m=l*u,_=c*h,b=c*u;t[0]=f+b*a,t[4]=_*a-m,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=m*a-_,t[6]=b+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,m=l*u,_=c*h,b=c*u;t[0]=f-b*a,t[4]=-o*u,t[8]=_+m*a,t[1]=m+_*a,t[5]=o*h,t[9]=b-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,m=o*u,_=a*h,b=a*u;t[0]=l*h,t[4]=_*c-m,t[8]=f*c+b,t[1]=l*u,t[5]=b*c+f,t[9]=m*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,m=o*c,_=a*l,b=a*c;t[0]=l*h,t[4]=b-f*u,t[8]=_*u+m,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=m*u+_,t[10]=f-b*u}else if(e.order==="XZY"){let f=o*l,m=o*c,_=a*l,b=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+b,t[5]=o*h,t[9]=m*u-_,t[2]=_*u-m,t[6]=a*h,t[10]=b*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pp,e,Dp)}lookAt(e,t,i){let s=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Di.crossVectors(i,wn),Di.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Di.crossVectors(i,wn)),Di.normalize(),No.crossVectors(wn,Di),s[0]=Di.x,s[4]=No.x,s[8]=wn.x,s[1]=Di.y,s[5]=No.y,s[9]=wn.y,s[2]=Di.z,s[6]=No.z,s[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],m=i[13],_=i[2],b=i[6],g=i[10],p=i[14],A=i[3],T=i[7],S=i[11],P=i[15],E=s[0],U=s[4],M=s[8],C=s[12],N=s[1],R=s[5],z=s[9],I=s[13],V=s[2],O=s[6],k=s[10],W=s[14],re=s[3],ce=s[7],Se=s[11],we=s[15];return r[0]=o*E+a*N+l*V+c*re,r[4]=o*U+a*R+l*O+c*ce,r[8]=o*M+a*z+l*k+c*Se,r[12]=o*C+a*I+l*W+c*we,r[1]=h*E+u*N+f*V+m*re,r[5]=h*U+u*R+f*O+m*ce,r[9]=h*M+u*z+f*k+m*Se,r[13]=h*C+u*I+f*W+m*we,r[2]=_*E+b*N+g*V+p*re,r[6]=_*U+b*R+g*O+p*ce,r[10]=_*M+b*z+g*k+p*Se,r[14]=_*C+b*I+g*W+p*we,r[3]=A*E+T*N+S*V+P*re,r[7]=A*U+T*R+S*O+P*ce,r[11]=A*M+T*z+S*k+P*Se,r[15]=A*C+T*I+S*W+P*we,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],m=e[14],_=e[3],b=e[7],g=e[11],p=e[15],A=l*m-c*f,T=a*m-c*u,S=a*f-l*u,P=o*m-c*h,E=o*f-l*h,U=o*u-a*h;return t*(b*A-g*T+p*S)-i*(_*A-g*P+p*E)+s*(_*T-b*P+p*U)-r*(_*S-b*E+g*U)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],m=e[11],_=e[12],b=e[13],g=e[14],p=e[15],A=t*a-i*o,T=t*l-s*o,S=t*c-r*o,P=i*l-s*a,E=i*c-r*a,U=s*c-r*l,M=h*b-u*_,C=h*g-f*_,N=h*p-m*_,R=u*g-f*b,z=u*p-m*b,I=f*p-m*g,V=A*I-T*z+S*R+P*N-E*C+U*M;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/V;return e[0]=(a*I-l*z+c*R)*O,e[1]=(s*z-i*I-r*R)*O,e[2]=(b*U-g*E+p*P)*O,e[3]=(f*E-u*U-m*P)*O,e[4]=(l*N-o*I-c*C)*O,e[5]=(t*I-s*N+r*C)*O,e[6]=(g*S-_*U-p*T)*O,e[7]=(h*U-f*S+m*T)*O,e[8]=(o*z-a*N+c*M)*O,e[9]=(i*N-t*z-r*M)*O,e[10]=(_*E-b*S+p*A)*O,e[11]=(u*S-h*E-m*A)*O,e[12]=(a*C-o*R-l*M)*O,e[13]=(t*R-i*C+s*M)*O,e[14]=(b*T-_*P-g*A)*O,e[15]=(h*P-u*T+f*A)*O,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,m=r*h,_=r*u,b=o*h,g=o*u,p=a*u,A=l*c,T=l*h,S=l*u,P=i.x,E=i.y,U=i.z;return s[0]=(1-(b+p))*P,s[1]=(m+S)*P,s[2]=(_-T)*P,s[3]=0,s[4]=(m-S)*E,s[5]=(1-(f+p))*E,s[6]=(g+A)*E,s[7]=0,s[8]=(_+T)*U,s[9]=(g-A)*U,s[10]=(1-(f+b))*U,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinant();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Rs.set(s[0],s[1],s[2]).length(),a=Rs.set(s[4],s[5],s[6]).length(),l=Rs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Wn.copy(this);let c=1/o,h=1/a,u=1/l;return Wn.elements[0]*=c,Wn.elements[1]*=c,Wn.elements[2]*=c,Wn.elements[4]*=h,Wn.elements[5]*=h,Wn.elements[6]*=h,Wn.elements[8]*=u,Wn.elements[9]*=u,Wn.elements[10]*=u,t.setFromRotationMatrix(Wn),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=Zn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),m=(i+s)/(i-s),_,b;if(l)_=r/(o-r),b=o*r/(o-r);else if(a===Zn)_=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===Hs)_=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Zn,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),m=-(i+s)/(i-s),_,b;if(l)_=1/(o-r),b=o/(o-r);else if(a===Zn)_=-2/(o-r),b=-(o+r)/(o-r);else if(a===Hs)_=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Rs=new G,Wn=new Ft,Pp=new G(0,0,0),Dp=new G(1,1,1),Di=new G,No=new G,wn=new G,yu=new Ft,Su=new ri,Si=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Mt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return yu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Su.setFromEuler(this),this.setFromQuaternion(Su,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Si.DEFAULT_ORDER="XYZ";var Xs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Np=0,bu=new G,Is=new ri,mi=new Ft,Uo=new G,_r=new G,Up=new G,Fp=new ri,Tu=new G(1,0,0),Au=new G(0,1,0),wu=new G(0,0,1),Eu={type:"added"},Op={type:"removed"},Ps={type:"childadded",child:null},mc={type:"childremoved",child:null},dn=class n extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new G,t=new Si,i=new ri,s=new G(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ft},normalMatrix:{value:new rt}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.multiply(Is),this}rotateOnWorldAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.premultiply(Is),this}rotateX(e){return this.rotateOnAxis(Tu,e)}rotateY(e){return this.rotateOnAxis(Au,e)}rotateZ(e){return this.rotateOnAxis(wu,e)}translateOnAxis(e,t){return bu.copy(e).applyQuaternion(this.quaternion),this.position.add(bu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tu,e)}translateY(e){return this.translateOnAxis(Au,e)}translateZ(e){return this.translateOnAxis(wu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Uo.copy(e):Uo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(_r,Uo,this.up):mi.lookAt(Uo,_r,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),Is.setFromRotationMatrix(mi),this.quaternion.premultiply(Is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Eu),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Op),mc.child=e,this.dispatchEvent(mc),mc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Eu),Ps.child=e,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,e,Up),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,Fp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),m=o(e.animations),_=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};dn.DEFAULT_UP=new G(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xn=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bp={type:"move"},Zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,i),p=this._getHandJoint(c,b);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,_=.005;c.inputState.pinching&&f>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new xn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},Fo={h:0,s:0,l:0};function gc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Tt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=vt.workingColorSpace){return this.r=e,this.g=t,this.b=i,vt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=vt.workingColorSpace){if(e=Cp(e,1),t=Mt(t,0,1),i=Mt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=gc(o,r,e+1/3),this.g=gc(o,r,e),this.b=gc(o,r,e-1/3)}return vt.colorSpaceToWorking(this,s),this}setStyle(e,t=un){function i(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){let i=Rf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=Gs(e.r),this.g=Gs(e.g),this.b=Gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return vt.workingToColorSpace(an.copy(this),e),Math.round(Mt(an.r*255,0,255))*65536+Math.round(Mt(an.g*255,0,255))*256+Math.round(Mt(an.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(an.copy(this),t);let i=an.r,s=an.g,r=an.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=un){vt.workingToColorSpace(an.copy(this),e);let t=an.r,i=an.g,s=an.b;return e!==un?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ni),this.setHSL(Ni.h+e,Ni.s+t,Ni.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ni),e.getHSL(Fo);let i=hc(Ni.h,Fo.h,t),s=hc(Ni.s,Fo.s,t),r=hc(Ni.l,Fo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Tt;Tt.NAMES=Rf;var Ir=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Qn=new G,gi=new G,_c=new G,_i=new G,Ds=new G,Ns=new G,Cu=new G,xc=new G,Mc=new G,vc=new G,yc=new Gt,Sc=new Gt,bc=new Gt,zi=class n{constructor(e=new G,t=new G,i=new G){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Qn.subVectors(e,t),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Qn.subVectors(s,t),gi.subVectors(i,t),_c.subVectors(e,t);let o=Qn.dot(Qn),a=Qn.dot(gi),l=Qn.dot(_c),c=gi.dot(gi),h=gi.dot(_c),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,m=(c*l-a*h)*f,_=(o*h-a*l)*f;return r.set(1-m-_,_,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,_i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_i.x),l.addScaledVector(o,_i.y),l.addScaledVector(a,_i.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return yc.setScalar(0),Sc.setScalar(0),bc.setScalar(0),yc.fromBufferAttribute(e,t),Sc.fromBufferAttribute(e,i),bc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(yc,r.x),o.addScaledVector(Sc,r.y),o.addScaledVector(bc,r.z),o}static isFrontFacing(e,t,i,s){return Qn.subVectors(i,t),gi.subVectors(e,t),Qn.cross(gi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Qn.cross(gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Ds.subVectors(s,i),Ns.subVectors(r,i),xc.subVectors(e,i);let l=Ds.dot(xc),c=Ns.dot(xc);if(l<=0&&c<=0)return t.copy(i);Mc.subVectors(e,s);let h=Ds.dot(Mc),u=Ns.dot(Mc);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(Ds,o);vc.subVectors(e,r);let m=Ds.dot(vc),_=Ns.dot(vc);if(_>=0&&m<=_)return t.copy(r);let b=m*c-l*_;if(b<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(i).addScaledVector(Ns,a);let g=h*_-m*u;if(g<=0&&u-h>=0&&m-_>=0)return Cu.subVectors(r,s),a=(u-h)/(u-h+(m-_)),t.copy(s).addScaledVector(Cu,a);let p=1/(g+b+f);return o=b*p,a=f*p,t.copy(i).addScaledVector(Ds,o).addScaledVector(Ns,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},oi=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Xn):Xn.fromBufferAttribute(r,o),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Oo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Oo.copy(i.boundingBox)),Oo.applyMatrix4(e.matrixWorld),this.union(Oo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xr),Bo.subVectors(this.max,xr),Us.subVectors(e.a,xr),Fs.subVectors(e.b,xr),Os.subVectors(e.c,xr),Ui.subVectors(Fs,Us),Fi.subVectors(Os,Fs),rs.subVectors(Us,Os);let t=[0,-Ui.z,Ui.y,0,-Fi.z,Fi.y,0,-rs.z,rs.y,Ui.z,0,-Ui.x,Fi.z,0,-Fi.x,rs.z,0,-rs.x,-Ui.y,Ui.x,0,-Fi.y,Fi.x,0,-rs.y,rs.x,0];return!Tc(t,Us,Fs,Os,Bo)||(t=[1,0,0,0,1,0,0,0,1],!Tc(t,Us,Fs,Os,Bo))?!1:(zo.crossVectors(Ui,Fi),t=[zo.x,zo.y,zo.z],Tc(t,Us,Fs,Os,Bo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xi=[new G,new G,new G,new G,new G,new G,new G,new G],Xn=new G,Oo=new oi,Us=new G,Fs=new G,Os=new G,Ui=new G,Fi=new G,rs=new G,xr=new G,Bo=new G,zo=new G,os=new G;function Tc(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){os.fromArray(n,r);let a=s.x*Math.abs(os.x)+s.y*Math.abs(os.y)+s.z*Math.abs(os.z),l=e.dot(os),c=t.dot(os),h=i.dot(os);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Yt=new G,Vo=new Ce,zp=0,Mn=class extends si{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=kc,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Vo.fromBufferAttribute(this,t),Vo.applyMatrix3(e),this.setXY(t,Vo.x,Vo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=gr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=_n(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gr(t,this.array)),t}setX(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gr(t,this.array)),t}setY(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gr(t,this.array)),t}setW(e,t){return this.normalized&&(t=_n(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=_n(t,this.array),i=_n(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=_n(t,this.array),i=_n(i,this.array),s=_n(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=_n(t,this.array),i=_n(i,this.array),s=_n(s,this.array),r=_n(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==kc&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}};var Pr=class extends Mn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Dr=class extends Mn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var nn=class extends Mn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Vp=new oi,Mr=new G,Ac=new G,ki=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Vp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Mr.subVectors(e,this.center);let t=Mr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Mr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ac.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Mr.copy(e.center).add(Ac)),this.expandByPoint(Mr.copy(e.center).sub(Ac))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},kp=0,On=new Ft,wc=new dn,Bs=new G,En=new oi,vr=new oi,jt=new G,Bn=class n extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wp(e)?Dr:Pr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new rt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,i){return On.makeTranslation(e,t,i),this.applyMatrix4(On),this}scale(e,t,i){return On.makeScale(e,t,i),this.applyMatrix4(On),this}lookAt(e){return wc.lookAt(e),wc.updateMatrix(),this.applyMatrix4(wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new nn(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];En.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let i=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];vr.setFromBufferAttribute(a),this.morphTargetsRelative?(jt.addVectors(En.min,vr.min),En.expandByPoint(jt),jt.addVectors(En.max,vr.max),En.expandByPoint(jt)):(En.expandByPoint(vr.min),En.expandByPoint(vr.max))}En.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)jt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)jt.fromBufferAttribute(a,c),l&&(Bs.fromBufferAttribute(e,c),jt.add(Bs)),s=Math.max(s,i.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let M=0;M<i.count;M++)a[M]=new G,l[M]=new G;let c=new G,h=new G,u=new G,f=new Ce,m=new Ce,_=new Ce,b=new G,g=new G;function p(M,C,N){c.fromBufferAttribute(i,M),h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,N),f.fromBufferAttribute(r,M),m.fromBufferAttribute(r,C),_.fromBufferAttribute(r,N),h.sub(c),u.sub(c),m.sub(f),_.sub(f);let R=1/(m.x*_.y-_.x*m.y);isFinite(R)&&(b.copy(h).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(R),g.copy(u).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(R),a[M].add(b),a[C].add(b),a[N].add(b),l[M].add(g),l[C].add(g),l[N].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let M=0,C=A.length;M<C;++M){let N=A[M],R=N.start,z=N.count;for(let I=R,V=R+z;I<V;I+=3)p(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let T=new G,S=new G,P=new G,E=new G;function U(M){P.fromBufferAttribute(s,M),E.copy(P);let C=a[M];T.copy(C),T.sub(P.multiplyScalar(P.dot(C))).normalize(),S.crossVectors(E,C);let R=S.dot(l[M])<0?-1:1;o.setXYZW(M,T.x,T.y,T.z,R)}for(let M=0,C=A.length;M<C;++M){let N=A[M],R=N.start,z=N.count;for(let I=R,V=R+z;I<V;I+=3)U(e.getX(I+0)),U(e.getX(I+1)),U(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Mn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);let s=new G,r=new G,o=new G,a=new G,l=new G,c=new G,h=new G,u=new G;if(e)for(let f=0,m=e.count;f<m;f+=3){let _=e.getX(f+0),b=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,b),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),m=0,_=0;for(let b=0,g=l.length;b<g;b++){a.isInterleavedBufferAttribute?m=l[b]*a.data.stride+a.offset:m=l[b]*h;for(let p=0;p<h;p++)f[_++]=c[m++]}return new Mn(f,h,u)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],m=e(f,i);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let m=c[u];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gp=0,Gi=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=ir(),this.name="",this.type="Material",this.blending=us,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sa,this.blendDst=ra,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cs,this.stencilZFail=cs,this.stencilZPass=cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==us&&(i.blending=this.blending),this.side!==yi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==sa&&(i.blendSrc=this.blendSrc),this.blendDst!==ra&&(i.blendDst=this.blendDst),this.blendEquation!==Vi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==fs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==cs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==cs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Mi=new G,Ec=new G,ko=new G,Oi=new G,Cc=new G,Go=new G,Lc=new G,Nr=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ec.copy(e).add(t).multiplyScalar(.5),ko.copy(t).sub(e).normalize(),Oi.copy(this.origin).sub(Ec);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ko),a=Oi.dot(this.direction),l=-Oi.dot(ko),c=Oi.lengthSq(),h=Math.abs(1-o*o),u,f,m,_;if(h>0)if(u=o*l-a,f=o*a-l,_=r*h,u>=0)if(f>=-_)if(f<=_){let b=1/h;u*=b,f*=b,m=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*l)+c;else f<=-_?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+f*(f+2*l)+c):f<=_?(u=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ec).addScaledVector(ko,f),m}intersectSphere(e,t){Mi.subVectors(e.center,this.origin);let i=Mi.dot(this.direction),s=Mi.dot(Mi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,i,s,r){Cc.subVectors(t,e),Go.subVectors(i,e),Lc.crossVectors(Cc,Go);let o=this.direction.dot(Lc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Oi.subVectors(this.origin,e);let l=a*this.direction.dot(Go.crossVectors(Oi,Go));if(l<0)return null;let c=a*this.direction.dot(Cc.cross(Oi));if(c<0||l+c>o)return null;let h=-a*Oi.dot(Lc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ds=class extends Gi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Lu=new Ft,as=new Nr,Ho=new ki,Ru=new G,Wo=new G,Qo=new G,Xo=new G,Rc=new G,Zo=new G,Iu=new G,qo=new G,Zt=class extends dn{constructor(e=new Bn,t=new ds){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Zo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Rc.fromBufferAttribute(u,e),o?Zo.addScaledVector(Rc,h):Zo.addScaledVector(Rc.sub(t),h))}t.add(Zo)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ho.copy(i.boundingSphere),Ho.applyMatrix4(r),as.copy(e.ray).recast(e.near),!(Ho.containsPoint(as.origin)===!1&&(as.intersectSphere(Ho,Ru)===null||as.origin.distanceToSquared(Ru)>(e.far-e.near)**2))&&(Lu.copy(r).invert(),as.copy(e.ray).applyMatrix4(Lu),!(i.boundingBox!==null&&as.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,as)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,b=f.length;_<b;_++){let g=f[_],p=o[g.materialIndex],A=Math.max(g.start,m.start),T=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let S=A,P=T;S<P;S+=3){let E=a.getX(S),U=a.getX(S+1),M=a.getX(S+2);s=Yo(this,p,e,i,c,h,u,E,U,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),b=Math.min(a.count,m.start+m.count);for(let g=_,p=b;g<p;g+=3){let A=a.getX(g),T=a.getX(g+1),S=a.getX(g+2);s=Yo(this,o,e,i,c,h,u,A,T,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,b=f.length;_<b;_++){let g=f[_],p=o[g.materialIndex],A=Math.max(g.start,m.start),T=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let S=A,P=T;S<P;S+=3){let E=S,U=S+1,M=S+2;s=Yo(this,p,e,i,c,h,u,E,U,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let _=Math.max(0,m.start),b=Math.min(l.count,m.start+m.count);for(let g=_,p=b;g<p;g+=3){let A=g,T=g+1,S=g+2;s=Yo(this,o,e,i,c,h,u,A,T,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Hp(n,e,t,i,s,r,o,a){let l;if(e.side===pn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===yi,a),l===null)return null;qo.copy(a),qo.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(qo);return c<t.near||c>t.far?null:{distance:c,point:qo.clone(),object:n}}function Yo(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Wo),n.getVertexPosition(l,Qo),n.getVertexPosition(c,Xo);let h=Hp(n,e,t,i,Wo,Qo,Xo,Iu);if(h){let u=new G;zi.getBarycoord(Iu,Wo,Qo,Xo,u),s&&(h.uv=zi.getInterpolatedAttribute(s,a,l,c,u,new Ce)),r&&(h.uv1=zi.getInterpolatedAttribute(r,a,l,c,u,new Ce)),o&&(h.normal=zi.getInterpolatedAttribute(o,a,l,c,u,new G),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new G,materialIndex:0};zi.getNormal(Wo,Qo,Xo,f.normal),h.face=f,h.barycoord=u}return h}var Ur=class extends fn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=en,h=en,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fr=class extends Mn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},zs=new Ft,Pu=new Ft,$o=[],Du=new oi,Wp=new Ft,yr=new Zt,Sr=new ki,Or=class extends Zt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Fr(new Float32Array(i*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Wp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,zs),Du.copy(e.boundingBox).applyMatrix4(zs),this.boundingBox.union(Du)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ki),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,zs),Sr.copy(e.boundingSphere).applyMatrix4(zs),this.boundingSphere.union(Sr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(yr.geometry=this.geometry,yr.material=this.material,yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sr.copy(this.boundingSphere),Sr.applyMatrix4(i),e.ray.intersectsSphere(Sr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zs),Pu.multiplyMatrices(i,zs),yr.matrixWorld=Pu,yr.raycast(e,$o);for(let o=0,a=$o.length;o<a;o++){let l=$o[o];l.instanceId=r,l.object=this,t.push(l)}$o.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ur(new Float32Array(s*this.count),s,this.count,Ya,zn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ic=new G,Qp=new G,Xp=new rt,ti=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Ic.subVectors(i,t).cross(Qp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Ic),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Xp.getNormalMatrix(e),s=this.coplanarPoint(Ic).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ls=new ki,Zp=new Ce(.5,.5),Jo=new G,qs=class{constructor(e=new ti,t=new ti,i=new ti,s=new ti,r=new ti,o=new ti){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Zn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],m=r[7],_=r[8],b=r[9],g=r[10],p=r[11],A=r[12],T=r[13],S=r[14],P=r[15];if(s[0].setComponents(c-o,m-h,p-_,P-A).normalize(),s[1].setComponents(c+o,m+h,p+_,P+A).normalize(),s[2].setComponents(c+a,m+u,p+b,P+T).normalize(),s[3].setComponents(c-a,m-u,p-b,P-T).normalize(),i)s[4].setComponents(l,f,g,S).normalize(),s[5].setComponents(c-l,m-f,p-g,P-S).normalize();else if(s[4].setComponents(c-l,m-f,p-g,P-S).normalize(),t===Zn)s[5].setComponents(c+l,m+f,p+g,P+S).normalize();else if(t===Hs)s[5].setComponents(l,f,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(e){ls.center.set(0,0,0);let t=Zp.distanceTo(e.center);return ls.radius=.7071067811865476+t,ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Jo.x=s.normal.x>0?e.max.x:e.min.x,Jo.y=s.normal.y>0?e.max.y:e.min.y,Jo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Jo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Br=class extends fn{constructor(e=[],t=Xi,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zr=class extends fn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bi=class extends fn{constructor(e,t,i=Yn,s,r,o,a=en,l=en,c,h=ii,u=1){if(h!==ii&&h!==qi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ya=class extends bi{constructor(e,t=Yn,i=Xi,s,r,o=en,a=en,l,c=ii){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Vr=class extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ai=class n extends Bn{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,m=0;_("z","y","x",-1,-1,i,t,e,o,r,0),_("z","y","x",1,-1,i,t,-e,o,r,1),_("x","z","y",1,1,e,i,t,s,o,2),_("x","z","y",1,-1,e,i,-t,s,o,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new nn(c,3)),this.setAttribute("normal",new nn(h,3)),this.setAttribute("uv",new nn(u,2));function _(b,g,p,A,T,S,P,E,U,M,C){let N=S/U,R=P/M,z=S/2,I=P/2,V=E/2,O=U+1,k=M+1,W=0,re=0,ce=new G;for(let Se=0;Se<k;Se++){let we=Se*R-I;for(let Oe=0;Oe<O;Oe++){let lt=Oe*N-z;ce[b]=lt*A,ce[g]=we*T,ce[p]=V,c.push(ce.x,ce.y,ce.z),ce[b]=0,ce[g]=0,ce[p]=E>0?1:-1,h.push(ce.x,ce.y,ce.z),u.push(Oe/U),u.push(1-Se/M),W+=1}}for(let Se=0;Se<M;Se++)for(let we=0;we<U;we++){let Oe=f+we+O*Se,lt=f+we+O*(Se+1),St=f+(we+1)+O*(Se+1),$e=f+(we+1)+O*Se;l.push(Oe,lt,$e),l.push(lt,St,$e),re+=6}a.addGroup(m,re,C),m+=re,f+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var kr=class n extends Bn{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],m=[],_=0,b=[],g=i/2,p=0;A(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new nn(u,3)),this.setAttribute("normal",new nn(f,3)),this.setAttribute("uv",new nn(m,2));function A(){let S=new G,P=new G,E=0,U=(t-e)/i;for(let M=0;M<=r;M++){let C=[],N=M/r,R=N*(t-e)+e;for(let z=0;z<=s;z++){let I=z/s,V=I*l+a,O=Math.sin(V),k=Math.cos(V);P.x=R*O,P.y=-N*i+g,P.z=R*k,u.push(P.x,P.y,P.z),S.set(O,U,k).normalize(),f.push(S.x,S.y,S.z),m.push(I,1-N),C.push(_++)}b.push(C)}for(let M=0;M<s;M++)for(let C=0;C<r;C++){let N=b[C][M],R=b[C+1][M],z=b[C+1][M+1],I=b[C][M+1];(e>0||C!==0)&&(h.push(N,R,I),E+=3),(t>0||C!==r-1)&&(h.push(R,z,I),E+=3)}c.addGroup(p,E,0),p+=E}function T(S){let P=_,E=new Ce,U=new G,M=0,C=S===!0?e:t,N=S===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,g*N,0),f.push(0,N,0),m.push(.5,.5),_++;let R=_;for(let z=0;z<=s;z++){let V=z/s*l+a,O=Math.cos(V),k=Math.sin(V);U.x=C*k,U.y=g*N,U.z=C*O,u.push(U.x,U.y,U.z),f.push(0,N,0),E.x=O*.5+.5,E.y=k*.5*N+.5,m.push(E.x,E.y),_++}for(let z=0;z<s;z++){let I=P+z,V=R+z;S===!0?h.push(V,V+1,I):h.push(V+1,V,I),M+=3}c.addGroup(p,M,S===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,m=(o-h)/f;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Ce:new G);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new G,s=[],r=[],o=[],a=new G,l=new Ft;for(let m=0;m<=e;m++){let _=m/e;s[m]=this.getTangentAt(_,new G)}r[0]=new G,o[0]=new G;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(Mt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,_))}o[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(Mt(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],m*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ys=class extends Ln{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ce){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*h-m*u+this.aX,c=f*u+m*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Sa=class extends Ys{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function xh(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,m=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,m*=h,s(o,a,f,m)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Nu=new G,Uu=new G,Pc=new xh,Dc=new xh,Nc=new xh,ba=class extends Ln{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new G){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Uu.subVectors(s[0],s[1]).add(s[0]),c=Uu);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Nu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Nu),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(u),m),b=Math.pow(u.distanceToSquared(f),m),g=Math.pow(f.distanceToSquared(h),m);b<1e-4&&(b=1),_<1e-4&&(_=b),g<1e-4&&(g=b),Pc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,_,b,g),Dc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,_,b,g),Nc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,_,b,g)}else this.curveType==="catmullrom"&&(Pc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Dc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Nc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Pc.calc(l),Dc.calc(l),Nc.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Fu(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function qp(n,e){let t=1-n;return t*t*e}function Yp(n,e){return 2*(1-n)*n*e}function $p(n,e){return n*n*e}function Tr(n,e,t,i){return qp(n,e)+Yp(n,t)+$p(n,i)}function Jp(n,e){let t=1-n;return t*t*t*e}function Kp(n,e){let t=1-n;return 3*t*t*n*e}function jp(n,e){return 3*(1-n)*n*n*e}function em(n,e){return n*n*n*e}function Ar(n,e,t,i,s){return Jp(n,e)+Kp(n,t)+jp(n,i)+em(n,s)}var Gr=class extends Ln{constructor(e=new Ce,t=new Ce,i=new Ce,s=new Ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Ce){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ar(e,s.x,r.x,o.x,a.x),Ar(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ta=class extends Ln{constructor(e=new G,t=new G,i=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new G){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ar(e,s.x,r.x,o.x,a.x),Ar(e,s.y,r.y,o.y,a.y),Ar(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Hr=class extends Ln{constructor(e=new Ce,t=new Ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ce){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Aa=class extends Ln{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wr=class extends Ln{constructor(e=new Ce,t=new Ce,i=new Ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ce){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Tr(e,s.x,r.x,o.x),Tr(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wa=class extends Ln{constructor(e=new G,t=new G,i=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new G){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Tr(e,s.x,r.x,o.x),Tr(e,s.y,r.y,o.y),Tr(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qr=class extends Ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ce){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Fu(a,l.x,c.x,h.x,u.x),Fu(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Ce().fromArray(s))}return this}},Gc=Object.freeze({__proto__:null,ArcCurve:Sa,CatmullRomCurve3:ba,CubicBezierCurve:Gr,CubicBezierCurve3:Ta,EllipseCurve:Ys,LineCurve:Hr,LineCurve3:Aa,QuadraticBezierCurve:Wr,QuadraticBezierCurve3:wa,SplineCurve:Qr}),Ea=class extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Gc[s.type]().fromJSON(s))}return this}},ps=class extends Ea{constructor(e){super(),this.type="Path",this.currentPoint=new Ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Hr(this.currentPoint.clone(),new Ce(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Wr(this.currentPoint.clone(),new Ce(e,t),new Ce(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Gr(this.currentPoint.clone(),new Ce(e,t),new Ce(i,s),new Ce(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Qr(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new Ys(e,t,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},$s=class extends ps{constructor(e){super(e),this.uuid=ir(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new ps().fromJSON(s))}return this}};function tm(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=If(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=om(n,e,r,t)),n.length>80*t){a=n[0],l=n[1];let h=a,u=l;for(let f=t;f<s;f+=t){let m=n[f],_=n[f+1];m<a&&(a=m),_<l&&(l=_),m>h&&(h=m),_>u&&(u=_)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Xr(r,o,t,a,l,c,0),o}function If(n,e,t,i,s){let r;if(s===_m(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=Ou(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Ou(o/i|0,n[o],n[o+1],r);return r&&Js(r,r.next)&&(qr(r),r=r.next),r}function ms(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Js(t,t.next)||kt(t.prev,t,t.next)===0)){if(qr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Xr(n,e,t,i,s,r,o){if(!n)return;!o&&r&&um(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?im(n,i,s,r):nm(n)){e.push(l.i,n.i,c.i),qr(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=sm(ms(n),e),Xr(n,e,t,i,s,r,2)):o===2&&rm(n,e,t,i,s,r):Xr(ms(n),e,t,i,s,r,1);break}}}function nm(n){let e=n.prev,t=n,i=n.next;if(kt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),m=Math.max(a,l,c),_=i.next;for(;_!==e;){if(_.x>=h&&_.x<=f&&_.y>=u&&_.y<=m&&br(s,a,r,l,o,c,_.x,_.y)&&kt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function im(n,e,t,i){let s=n.prev,r=n,o=n.next;if(kt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,m=Math.min(a,l,c),_=Math.min(h,u,f),b=Math.max(a,l,c),g=Math.max(h,u,f),p=Hc(m,_,e,t,i),A=Hc(b,g,e,t,i),T=n.prevZ,S=n.nextZ;for(;T&&T.z>=p&&S&&S.z<=A;){if(T.x>=m&&T.x<=b&&T.y>=_&&T.y<=g&&T!==s&&T!==o&&br(a,h,l,u,c,f,T.x,T.y)&&kt(T.prev,T,T.next)>=0||(T=T.prevZ,S.x>=m&&S.x<=b&&S.y>=_&&S.y<=g&&S!==s&&S!==o&&br(a,h,l,u,c,f,S.x,S.y)&&kt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;T&&T.z>=p;){if(T.x>=m&&T.x<=b&&T.y>=_&&T.y<=g&&T!==s&&T!==o&&br(a,h,l,u,c,f,T.x,T.y)&&kt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;S&&S.z<=A;){if(S.x>=m&&S.x<=b&&S.y>=_&&S.y<=g&&S!==s&&S!==o&&br(a,h,l,u,c,f,S.x,S.y)&&kt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function sm(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Js(i,s)&&Df(i,t,t.next,s)&&Zr(i,s)&&Zr(s,i)&&(e.push(i.i,t.i,s.i),qr(t),qr(t.next),t=n=s),t=t.next}while(t!==n);return ms(t)}function rm(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&pm(o,a)){let l=Nf(o,a);o=ms(o,o.next),l=ms(l,l.next),Xr(o,e,t,i,s,r,0),Xr(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function om(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=If(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(dm(c))}s.sort(am);for(let r=0;r<s.length;r++)t=lm(s[r],t);return t}function am(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function lm(n,e){let t=cm(n,e);if(!t)return e;let i=Nf(t,n);return ms(i,i.next),ms(t,t.next)}function cm(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(Js(n,t))return t;do{if(Js(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Pf(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);Zr(t,n)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&hm(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function hm(n,e){return kt(n.prev,n,e.prev)<0&&kt(e.next,n,n.next)<0}function um(n,e,t,i){let s=n;do s.z===0&&(s.z=Hc(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,fm(s)}function fm(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Hc(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function dm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Pf(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function br(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&Pf(n,e,t,i,s,r,o,a)}function pm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!mm(n,e)&&(Zr(n,e)&&Zr(e,n)&&gm(n,e)&&(kt(n.prev,n,e.prev)||kt(n,e.prev,e))||Js(n,e)&&kt(n.prev,n,n.next)>0&&kt(e.prev,e,e.next)>0)}function kt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Js(n,e){return n.x===e.x&&n.y===e.y}function Df(n,e,t,i){let s=jo(kt(n,e,t)),r=jo(kt(n,e,i)),o=jo(kt(t,i,n)),a=jo(kt(t,i,e));return!!(s!==r&&o!==a||s===0&&Ko(n,t,e)||r===0&&Ko(n,i,e)||o===0&&Ko(t,n,i)||a===0&&Ko(t,e,i))}function Ko(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function jo(n){return n>0?1:n<0?-1:0}function mm(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Df(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Zr(n,e){return kt(n.prev,n,n.next)<0?kt(n,e,n.next)>=0&&kt(n,n.prev,e)>=0:kt(n,e,n.prev)<0||kt(n,n.next,e)<0}function gm(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Nf(n,e){let t=Wc(n.i,n.x,n.y),i=Wc(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Ou(n,e,t,i){let s=Wc(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function qr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Wc(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _m(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Qc=class{static triangulate(e,t,i=2){return tm(e,t,i)}},hs=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Bu(e),zu(i,e);let o=e.length;t.forEach(Bu);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,zu(i,t[l]);let a=Qc.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Bu(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function zu(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Yr=class n extends Bn{constructor(e=new $s([new Ce(.5,.5),new Ce(-.5,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new nn(s,3)),this.setAttribute("uv",new nn(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:m-.1,b=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,A=t.UVGenerator!==void 0?t.UVGenerator:xm,T,S=!1,P,E,U,M;if(p){T=p.getSpacedPoints(h),S=!0,f=!1;let se=p.isCatmullRomCurve3?p.closed:!1;P=p.computeFrenetFrames(h,se),E=new G,U=new G,M=new G}f||(g=0,m=0,_=0,b=0);let C=a.extractPoints(c),N=C.shape,R=C.holes;if(!hs.isClockWise(N)){N=N.reverse();for(let se=0,he=R.length;se<he;se++){let oe=R[se];hs.isClockWise(oe)&&(R[se]=oe.reverse())}}function I(se){let oe=10000000000000001e-36,Le=se[0];for(let be=1;be<=se.length;be++){let tt=be%se.length,F=se[tt],it=F.x-Le.x,Ve=F.y-Le.y,nt=it*it+Ve*Ve,ue=Math.max(Math.abs(F.x),Math.abs(F.y),Math.abs(Le.x),Math.abs(Le.y)),Lt=oe*ue*ue;if(nt<=Lt){se.splice(tt,1),be--;continue}Le=F}}I(N),R.forEach(I);let V=R.length,O=N;for(let se=0;se<V;se++){let he=R[se];N=N.concat(he)}function k(se,he,oe){return he||Je("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(he,oe)}let W=N.length;function re(se,he,oe){let Le,be,tt,F=se.x-he.x,it=se.y-he.y,Ve=oe.x-se.x,nt=oe.y-se.y,ue=F*F+it*it,Lt=F*nt-it*Ve;if(Math.abs(Lt)>Number.EPSILON){let w=Math.sqrt(ue),x=Math.sqrt(Ve*Ve+nt*nt),Q=he.x-it/w,te=he.y+F/w,ae=oe.x-nt/x,de=oe.y+Ve/x,_e=((ae-Q)*nt-(de-te)*Ve)/(F*nt-it*Ve);Le=Q+F*_e-se.x,be=te+it*_e-se.y;let J=Le*Le+be*be;if(J<=2)return new Ce(Le,be);tt=Math.sqrt(J/2)}else{let w=!1;F>Number.EPSILON?Ve>Number.EPSILON&&(w=!0):F<-Number.EPSILON?Ve<-Number.EPSILON&&(w=!0):Math.sign(it)===Math.sign(nt)&&(w=!0),w?(Le=-it,be=F,tt=Math.sqrt(ue)):(Le=F,be=it,tt=Math.sqrt(ue/2))}return new Ce(Le/tt,be/tt)}let ce=[];for(let se=0,he=O.length,oe=he-1,Le=se+1;se<he;se++,oe++,Le++)oe===he&&(oe=0),Le===he&&(Le=0),ce[se]=re(O[se],O[oe],O[Le]);let Se=[],we,Oe=ce.concat();for(let se=0,he=V;se<he;se++){let oe=R[se];we=[];for(let Le=0,be=oe.length,tt=be-1,F=Le+1;Le<be;Le++,tt++,F++)tt===be&&(tt=0),F===be&&(F=0),we[Le]=re(oe[Le],oe[tt],oe[F]);Se.push(we),Oe=Oe.concat(we)}let lt;if(g===0)lt=hs.triangulateShape(O,R);else{let se=[],he=[];for(let oe=0;oe<g;oe++){let Le=oe/g,be=m*Math.cos(Le*Math.PI/2),tt=_*Math.sin(Le*Math.PI/2)+b;for(let F=0,it=O.length;F<it;F++){let Ve=k(O[F],ce[F],tt);ze(Ve.x,Ve.y,-be),Le===0&&se.push(Ve)}for(let F=0,it=V;F<it;F++){let Ve=R[F];we=Se[F];let nt=[];for(let ue=0,Lt=Ve.length;ue<Lt;ue++){let w=k(Ve[ue],we[ue],tt);ze(w.x,w.y,-be),Le===0&&nt.push(w)}Le===0&&he.push(nt)}}lt=hs.triangulateShape(se,he)}let St=lt.length,$e=_+b;for(let se=0;se<W;se++){let he=f?k(N[se],Oe[se],$e):N[se];S?(U.copy(P.normals[0]).multiplyScalar(he.x),E.copy(P.binormals[0]).multiplyScalar(he.y),M.copy(T[0]).add(U).add(E),ze(M.x,M.y,M.z)):ze(he.x,he.y,0)}for(let se=1;se<=h;se++)for(let he=0;he<W;he++){let oe=f?k(N[he],Oe[he],$e):N[he];S?(U.copy(P.normals[se]).multiplyScalar(oe.x),E.copy(P.binormals[se]).multiplyScalar(oe.y),M.copy(T[se]).add(U).add(E),ze(M.x,M.y,M.z)):ze(oe.x,oe.y,u/h*se)}for(let se=g-1;se>=0;se--){let he=se/g,oe=m*Math.cos(he*Math.PI/2),Le=_*Math.sin(he*Math.PI/2)+b;for(let be=0,tt=O.length;be<tt;be++){let F=k(O[be],ce[be],Le);ze(F.x,F.y,u+oe)}for(let be=0,tt=R.length;be<tt;be++){let F=R[be];we=Se[be];for(let it=0,Ve=F.length;it<Ve;it++){let nt=k(F[it],we[it],Le);S?ze(nt.x,nt.y+T[h-1].y,T[h-1].x+oe):ze(nt.x,nt.y,u+oe)}}}j(),ye();function j(){let se=s.length/3;if(f){let he=0,oe=W*he;for(let Le=0;Le<St;Le++){let be=lt[Le];Ze(be[2]+oe,be[1]+oe,be[0]+oe)}he=h+g*2,oe=W*he;for(let Le=0;Le<St;Le++){let be=lt[Le];Ze(be[0]+oe,be[1]+oe,be[2]+oe)}}else{for(let he=0;he<St;he++){let oe=lt[he];Ze(oe[2],oe[1],oe[0])}for(let he=0;he<St;he++){let oe=lt[he];Ze(oe[0]+W*h,oe[1]+W*h,oe[2]+W*h)}}i.addGroup(se,s.length/3-se,0)}function ye(){let se=s.length/3,he=0;fe(O,he),he+=O.length;for(let oe=0,Le=R.length;oe<Le;oe++){let be=R[oe];fe(be,he),he+=be.length}i.addGroup(se,s.length/3-se,1)}function fe(se,he){let oe=se.length;for(;--oe>=0;){let Le=oe,be=oe-1;be<0&&(be=se.length-1);for(let tt=0,F=h+g*2;tt<F;tt++){let it=W*tt,Ve=W*(tt+1),nt=he+Le+it,ue=he+be+it,Lt=he+be+Ve,w=he+Le+Ve;qe(nt,ue,Lt,w)}}}function ze(se,he,oe){l.push(se),l.push(he),l.push(oe)}function Ze(se,he,oe){bt(se),bt(he),bt(oe);let Le=s.length/3,be=A.generateTopUV(i,s,Le-3,Le-2,Le-1);je(be[0]),je(be[1]),je(be[2])}function qe(se,he,oe,Le){bt(se),bt(he),bt(Le),bt(he),bt(oe),bt(Le);let be=s.length/3,tt=A.generateSideWallUV(i,s,be-6,be-3,be-2,be-1);je(tt[0]),je(tt[1]),je(tt[3]),je(tt[1]),je(tt[2]),je(tt[3])}function bt(se){s.push(l[se*3+0]),s.push(l[se*3+1]),s.push(l[se*3+2])}function je(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Mm(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Gc[s.type]().fromJSON(s)),new n(i,e.options)}},xm={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new Ce(r,o),new Ce(a,l),new Ce(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],f=e[s*3],m=e[s*3+1],_=e[s*3+2],b=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Ce(o,1-l),new Ce(c,1-u),new Ce(f,1-_),new Ce(b,1-p)]:[new Ce(a,1-l),new Ce(h,1-u),new Ce(m,1-_),new Ce(g,1-p)]}};function Mm(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ti=class n extends Bn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,m=[],_=[],b=[],g=[];for(let p=0;p<h;p++){let A=p*f-o;for(let T=0;T<c;T++){let S=T*u-r;_.push(S,-A,0),b.push(0,0,1),g.push(T/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let A=0;A<a;A++){let T=A+c*p,S=A+c*(p+1),P=A+1+c*(p+1),E=A+1+c*p;m.push(T,S,E),m.push(S,P,E)}this.setIndex(m),this.setAttribute("position",new nn(_,3)),this.setAttribute("normal",new nn(b,3)),this.setAttribute("uv",new nn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function _s(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Vu(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Vu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function cn(n){let e={};for(let t=0;t<n.length;t++){let i=_s(n[t]);for(let s in i)e[s]=i[s]}return e}function Vu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function vm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Mh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}var Uf={clone:_s,merge:cn},ym=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rn=class extends Gi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ym,this.fragmentShader=Sm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_s(e.uniforms),this.uniformsGroups=vm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ca=class extends Rn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$r=class extends Gi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ll,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var La=class extends Gi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ra=class extends Gi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ea(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}var Hi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ia=class extends Hi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oc,endingEnd:Oc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bc:r=e,a=2*t-i;break;case zc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Bc:o=e,l=2*i-t;break;case zc:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,m=this._weightNext,_=(i-t)/(s-t),b=_*_,g=b*_,p=-f*g+2*f*b-f*_,A=(1+f)*g+(-1.5-2*f)*b+(-.5+f)*_+1,T=(-1-m)*g+(1.5+m)*b+.5*_,S=m*g-m*b;for(let P=0;P!==a;++P)r[P]=p*o[h+P]+A*o[c+P]+T*o[l+P]+S*o[u+P];return r}},Pa=class extends Hi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Da=class extends Hi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Na=class extends Hi{interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.settings||this.DefaultSettings_,u=h.inTangents,f=h.outTangents;if(!u||!f){let b=(i-t)/(s-t),g=1-b;for(let p=0;p!==a;++p)r[p]=o[c+p]*g+o[l+p]*b;return r}let m=a*2,_=e-1;for(let b=0;b!==a;++b){let g=o[c+b],p=o[l+b],A=_*m+b*2,T=f[A],S=f[A+1],P=e*m+b*2,E=u[P],U=u[P+1],M=(i-t)/(s-t),C,N,R,z,I;for(let V=0;V<8;V++){C=M*M,N=C*M,R=1-M,z=R*R,I=z*R;let k=I*t+3*z*M*T+3*R*C*E+N*s-i;if(Math.abs(k)<1e-10)break;let W=3*z*(T-t)+6*R*M*(E-T)+3*C*(s-E);if(Math.abs(W)<1e-10)break;M=M-k/W,M=Math.max(0,Math.min(1,M))}r[b]=I*g+3*z*M*S+3*R*C*U+N*p}return r}},In=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ea(t,this.TimeBufferType),this.values=ea(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ea(e.times,Array),values:ea(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Na(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case wr:t=this.InterpolantFactoryMethodDiscrete;break;case ma:t=this.InterpolantFactoryMethodLinear;break;case ia:t=this.InterpolantFactoryMethodSmooth;break;case Fc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ke("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wr;case this.InterpolantFactoryMethodLinear:return ma;case this.InterpolantFactoryMethodSmooth:return ia;case this.InterpolantFactoryMethodBezier:return Fc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Je("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Je("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Ep(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Je("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ia,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,f=u-i,m=u+i;for(let _=0;_!==i;++_){let b=t[u+_];if(b!==t[f+_]||b!==t[m+_]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let m=0;m!==i;++m)t[f+m]=t[u+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=ma;var Wi=class extends In{constructor(e,t,i){super(e,t,i)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=wr;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends In{constructor(e,t,i,s){super(e,t,i,s)}};Ua.prototype.ValueTypeName="color";var Fa=class extends In{constructor(e,t,i,s){super(e,t,i,s)}};Fa.prototype.ValueTypeName="number";var Oa=class extends Hi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)ri.slerpFlat(r,0,o,c-a,o,c,l);return r}},Jr=class extends In{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Oa(this.times,this.values,this.getValueSize(),e)}};Jr.prototype.ValueTypeName="quaternion";Jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends In{constructor(e,t,i){super(e,t,i)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=wr;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ba=class extends In{constructor(e,t,i,s){super(e,t,i,s)}};Ba.prototype.ValueTypeName="vector";var za=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let m=c[u],_=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ff=new za,Va=class{constructor(e){this.manager=e!==void 0?e:Ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Va.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kr=class extends dn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Uc=new Ft,ku=new G,Gu=new G,Xc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new Ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qs,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new Gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;ku.setFromMatrixPosition(e.matrixWorld),t.position.copy(ku),Gu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gu),t.updateMatrixWorld(),Uc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uc,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Hs||t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Uc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ta=new G,na=new ri,ei=new G,jr=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ta,na,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,na,ei.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(ta,na,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,na,ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Bi=new G,Hu=new Ce,Wu=new Ce,ln=class extends jr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_a*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(cc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _a*2*Math.atan(Math.tan(cc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z)}getViewSize(e,t){return this.getViewBounds(e,Hu,Wu),t.subVectors(Wu,Hu)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(cc*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ks=class extends jr{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zc=class extends Xc{constructor(){super(new Ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},js=class extends Kr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new Zc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},eo=class extends Kr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Vs=-90,ks=1,ka=class extends dn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(Vs,ks,e,t);s.layers=this.layers,this.add(s);let r=new ln(Vs,ks,e,t);r.layers=this.layers,this.add(r);let o=new ln(Vs,ks,e,t);o.layers=this.layers,this.add(o);let a=new ln(Vs,ks,e,t);a.layers=this.layers,this.add(a);let l=new ln(Vs,ks,e,t);l.layers=this.layers,this.add(l);let c=new ln(Vs,ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Zn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Hs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=b,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,m),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},Ga=class extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var vh="\\[\\]\\.:\\/",bm=new RegExp("["+vh+"]","g"),yh="[^"+vh+"]",Tm="[^"+vh.replace("\\.","")+"]",Am=/((?:WC+[\/:])*)/.source.replace("WC",yh),wm=/(WCOD+)?/.source.replace("WCOD",Tm),Em=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yh),Cm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yh),Lm=new RegExp("^"+Am+wm+Em+Cm+"$"),Rm=["material","materials","bones","map"],qc=class{constructor(e,t,i){let s=i||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},zt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bm,"")}static parseTrackName(e){let t=Lm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Rm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=qc;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var A2=new Float32Array(1);var Qu=new Ft,to=class{constructor(e,t,i=0,s=1/0){this.ray=new Nr(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Xs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Qu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qu),this}intersectObject(e,t=!0,i=[]){return Yc(e,this,i,t),i.sort(Xu),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Yc(e[s],this,i,t);return i.sort(Xu),i}};function Xu(n,e){return n.distance-e.distance}function Yc(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Yc(r[o],e,t,!0)}}var $c=class n{static{n.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function Sh(n,e,t,i){let s=Im(i);switch(t){case ph:return n*e;case Ya:return n*e/s.components*s.byteLength;case $a:return n*e/s.components*s.byteLength;case Yi:return n*e*2/s.components*s.byteLength;case Ja:return n*e*2/s.components*s.byteLength;case mh:return n*e*3/s.components*s.byteLength;case Vn:return n*e*4/s.components*s.byteLength;case Ka:return n*e*4/s.components*s.byteLength;case ro:case oo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ao:case lo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case el:case nl:return Math.max(n,16)*Math.max(e,8)/4;case ja:case tl:return Math.max(n,8)*Math.max(e,8)/2;case il:case sl:case ol:case al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case rl:case co:case ll:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ul:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case fl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case dl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case pl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ml:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case gl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case _l:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case xl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case vl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case yl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Sl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case bl:case Tl:case Al:return Math.ceil(n/4)*Math.ceil(e/4)*16;case wl:case El:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ho:case Cl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Im(n){switch(n){case yn:case hh:return{byteLength:1,components:1};case tr:case uh:case ci:return{byteLength:2,components:1};case Za:case qa:return{byteLength:2,components:4};case Yn:case Xa:case zn:return{byteLength:4,components:1};case fh:case dh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"184"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="184");function rd(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Dm(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((m,_)=>m.start-_.start);let f=0;for(let m=1;m<u.length;m++){let _=u[f],b=u[m];b.start<=_.start+_.count+1?_.count=Math.max(_.count,b.start+b.count-_.start):(++f,u[f]=b)}u.length=f+1;for(let m=0,_=u.length;m<_;m++){let b=u[m];n.bufferSubData(c,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Nm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Um=`#ifdef USE_ALPHAHASH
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
#endif`,Fm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Om=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vm=`#ifdef USE_AOMAP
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
#endif`,km=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gm=`#ifdef USE_BATCHING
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
#endif`,Hm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zm=`#ifdef USE_IRIDESCENCE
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
#endif`,qm=`#ifdef USE_BUMPMAP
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
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,e0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,t0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,n0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,i0=`#define PI 3.141592653589793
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
} // validated`,s0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,r0=`vec3 transformedNormal = objectNormal;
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
#endif`,o0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,a0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,l0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,c0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,h0="gl_FragColor = linearToOutputTexel( gl_FragColor );",u0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,f0=`#ifdef USE_ENVMAP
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
#endif`,d0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,g0=`#ifdef USE_ENVMAP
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
#endif`,_0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,x0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,M0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,v0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,y0=`#ifdef USE_GRADIENTMAP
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
}`,S0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,b0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,A0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,w0=`#ifdef USE_ENVMAP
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
#endif`,E0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,C0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,L0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,I0=`PhysicalMaterial material;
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
#endif`,P0=`uniform sampler2D dfgLUT;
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
}`,D0=`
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
#endif`,N0=`#if defined( RE_IndirectDiffuse )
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
#endif`,U0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,F0=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,O0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,k0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,G0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,H0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,W0=`#if defined( USE_POINTS_UV )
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
#endif`,Q0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,X0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Z0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,q0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Y0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$0=`#ifdef USE_MORPHTARGETS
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
#endif`,J0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,j0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,e1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,i1=`#ifdef USE_NORMALMAP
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
#endif`,s1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,o1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,a1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,h1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,f1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,d1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,M1=`float getShadowMask() {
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
}`,v1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y1=`#ifdef USE_SKINNING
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
#endif`,S1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,b1=`#ifdef USE_SKINNING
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
#endif`,T1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,w1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,C1=`#ifdef USE_TRANSMISSION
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
#endif`,L1=`#ifdef USE_TRANSMISSION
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
#endif`,R1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,N1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,U1=`uniform sampler2D t2D;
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
}`,F1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,B1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V1=`#include <common>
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
}`,k1=`#if DEPTH_PACKING == 3200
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
}`,G1=`#define DISTANCE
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
}`,H1=`#define DISTANCE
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
}`,W1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Q1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X1=`uniform float scale;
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
}`,Z1=`uniform vec3 diffuse;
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
}`,q1=`#include <common>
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
}`,Y1=`uniform vec3 diffuse;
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
}`,$1=`#define LAMBERT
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
}`,J1=`#define LAMBERT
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
}`,K1=`#define MATCAP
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
}`,j1=`#define MATCAP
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
}`,eg=`#define NORMAL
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
}`,tg=`#define NORMAL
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
}`,ng=`#define PHONG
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
}`,ig=`#define PHONG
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
}`,sg=`#define STANDARD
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
}`,rg=`#define STANDARD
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
}`,og=`#define TOON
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
}`,ag=`#define TOON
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
}`,lg=`uniform float size;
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
}`,cg=`uniform vec3 diffuse;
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
}`,hg=`#include <common>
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
}`,ug=`uniform vec3 color;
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
}`,fg=`uniform float rotation;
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
}`,dg=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:Nm,alphahash_pars_fragment:Um,alphamap_fragment:Fm,alphamap_pars_fragment:Om,alphatest_fragment:Bm,alphatest_pars_fragment:zm,aomap_fragment:Vm,aomap_pars_fragment:km,batching_pars_vertex:Gm,batching_vertex:Hm,begin_vertex:Wm,beginnormal_vertex:Qm,bsdfs:Xm,iridescence_fragment:Zm,bumpmap_pars_fragment:qm,clipping_planes_fragment:Ym,clipping_planes_pars_fragment:$m,clipping_planes_pars_vertex:Jm,clipping_planes_vertex:Km,color_fragment:jm,color_pars_fragment:e0,color_pars_vertex:t0,color_vertex:n0,common:i0,cube_uv_reflection_fragment:s0,defaultnormal_vertex:r0,displacementmap_pars_vertex:o0,displacementmap_vertex:a0,emissivemap_fragment:l0,emissivemap_pars_fragment:c0,colorspace_fragment:h0,colorspace_pars_fragment:u0,envmap_fragment:f0,envmap_common_pars_fragment:d0,envmap_pars_fragment:p0,envmap_pars_vertex:m0,envmap_physical_pars_fragment:w0,envmap_vertex:g0,fog_vertex:_0,fog_pars_vertex:x0,fog_fragment:M0,fog_pars_fragment:v0,gradientmap_pars_fragment:y0,lightmap_pars_fragment:S0,lights_lambert_fragment:b0,lights_lambert_pars_fragment:T0,lights_pars_begin:A0,lights_toon_fragment:E0,lights_toon_pars_fragment:C0,lights_phong_fragment:L0,lights_phong_pars_fragment:R0,lights_physical_fragment:I0,lights_physical_pars_fragment:P0,lights_fragment_begin:D0,lights_fragment_maps:N0,lights_fragment_end:U0,lightprobes_pars_fragment:F0,logdepthbuf_fragment:O0,logdepthbuf_pars_fragment:B0,logdepthbuf_pars_vertex:z0,logdepthbuf_vertex:V0,map_fragment:k0,map_pars_fragment:G0,map_particle_fragment:H0,map_particle_pars_fragment:W0,metalnessmap_fragment:Q0,metalnessmap_pars_fragment:X0,morphinstance_vertex:Z0,morphcolor_vertex:q0,morphnormal_vertex:Y0,morphtarget_pars_vertex:$0,morphtarget_vertex:J0,normal_fragment_begin:K0,normal_fragment_maps:j0,normal_pars_fragment:e1,normal_pars_vertex:t1,normal_vertex:n1,normalmap_pars_fragment:i1,clearcoat_normal_fragment_begin:s1,clearcoat_normal_fragment_maps:r1,clearcoat_pars_fragment:o1,iridescence_pars_fragment:a1,opaque_fragment:l1,packing:c1,premultiplied_alpha_fragment:h1,project_vertex:u1,dithering_fragment:f1,dithering_pars_fragment:d1,roughnessmap_fragment:p1,roughnessmap_pars_fragment:m1,shadowmap_pars_fragment:g1,shadowmap_pars_vertex:_1,shadowmap_vertex:x1,shadowmask_pars_fragment:M1,skinbase_vertex:v1,skinning_pars_vertex:y1,skinning_vertex:S1,skinnormal_vertex:b1,specularmap_fragment:T1,specularmap_pars_fragment:A1,tonemapping_fragment:w1,tonemapping_pars_fragment:E1,transmission_fragment:C1,transmission_pars_fragment:L1,uv_pars_fragment:R1,uv_pars_vertex:I1,uv_vertex:P1,worldpos_vertex:D1,background_vert:N1,background_frag:U1,backgroundCube_vert:F1,backgroundCube_frag:O1,cube_vert:B1,cube_frag:z1,depth_vert:V1,depth_frag:k1,distance_vert:G1,distance_frag:H1,equirect_vert:W1,equirect_frag:Q1,linedashed_vert:X1,linedashed_frag:Z1,meshbasic_vert:q1,meshbasic_frag:Y1,meshlambert_vert:$1,meshlambert_frag:J1,meshmatcap_vert:K1,meshmatcap_frag:j1,meshnormal_vert:eg,meshnormal_frag:tg,meshphong_vert:ng,meshphong_frag:ig,meshphysical_vert:sg,meshphysical_frag:rg,meshtoon_vert:og,meshtoon_frag:ag,points_vert:lg,points_frag:cg,shadow_vert:hg,shadow_frag:ug,sprite_vert:fg,sprite_frag:dg},Ae={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new G},probesMax:{value:new G},probesResolution:{value:new G}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},ui={basic:{uniforms:cn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:cn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Tt(0)},envMapIntensity:{value:1}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:cn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:cn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:cn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Tt(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:cn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:cn([Ae.points,Ae.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:cn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:cn([Ae.common,Ae.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:cn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:cn([Ae.sprite,Ae.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distance:{uniforms:cn([Ae.common,Ae.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distance_vert,fragmentShader:_t.distance_frag},shadow:{uniforms:cn([Ae.lights,Ae.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};ui.physical={uniforms:cn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};var Pl={r:0,b:0,g:0},pg=new Ft,od=new rt;od.set(-1,0,0,0,1,0,0,0,1);function mg(n,e,t,i,s,r){let o=new Tt(0),a=s===!0?0:1,l,c,h=null,u=0,f=null;function m(A){let T=A.isScene===!0?A.background:null;if(T&&T.isTexture){let S=A.backgroundBlurriness>0;T=e.get(T,S)}return T}function _(A){let T=!1,S=m(A);S===null?g(o,a):S&&S.isColor&&(g(S,1),T=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?t.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(A,T){let S=m(T);S&&(S.isCubeTexture||S.mapping===io)?(c===void 0&&(c=new Zt(new ai(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:_s(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,E,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(pg.makeRotationFromEuler(T.backgroundRotation)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(od),c.material.toneMapped=vt.getTransfer(S.colorSpace)!==Rt,(h!==S||u!==S.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=S,u=S.version,f=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Zt(new Ti(2,2),new Rn({name:"BackgroundMaterial",uniforms:_s(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=vt.getTransfer(S.colorSpace)!==Rt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||u!==S.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=S,u=S.version,f=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function g(A,T){A.getRGB(Pl,Mh(n)),t.buffers.color.setClear(Pl.r,Pl.g,Pl.b,T,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(A,T=1){o.set(A),a=T,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,g(o,a)},render:_,addToRenderList:b,dispose:p}}function gg(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(R,z,I,V,O){let k=!1,W=u(R,V,I,z);r!==W&&(r=W,c(r.object)),k=m(R,V,I,O),k&&_(R,V,I,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,S(R,z,I,V),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return n.createVertexArray()}function c(R){return n.bindVertexArray(R)}function h(R){return n.deleteVertexArray(R)}function u(R,z,I,V){let O=V.wireframe===!0,k=i[z.id];k===void 0&&(k={},i[z.id]=k);let W=R.isInstancedMesh===!0?R.id:0,re=k[W];re===void 0&&(re={},k[W]=re);let ce=re[I.id];ce===void 0&&(ce={},re[I.id]=ce);let Se=ce[O];return Se===void 0&&(Se=f(l()),ce[O]=Se),Se}function f(R){let z=[],I=[],V=[];for(let O=0;O<t;O++)z[O]=0,I[O]=0,V[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:I,attributeDivisors:V,object:R,attributes:{},index:null}}function m(R,z,I,V){let O=r.attributes,k=z.attributes,W=0,re=I.getAttributes();for(let ce in re)if(re[ce].location>=0){let we=O[ce],Oe=k[ce];if(Oe===void 0&&(ce==="instanceMatrix"&&R.instanceMatrix&&(Oe=R.instanceMatrix),ce==="instanceColor"&&R.instanceColor&&(Oe=R.instanceColor)),we===void 0||we.attribute!==Oe||Oe&&we.data!==Oe.data)return!0;W++}return r.attributesNum!==W||r.index!==V}function _(R,z,I,V){let O={},k=z.attributes,W=0,re=I.getAttributes();for(let ce in re)if(re[ce].location>=0){let we=k[ce];we===void 0&&(ce==="instanceMatrix"&&R.instanceMatrix&&(we=R.instanceMatrix),ce==="instanceColor"&&R.instanceColor&&(we=R.instanceColor));let Oe={};Oe.attribute=we,we&&we.data&&(Oe.data=we.data),O[ce]=Oe,W++}r.attributes=O,r.attributesNum=W,r.index=V}function b(){let R=r.newAttributes;for(let z=0,I=R.length;z<I;z++)R[z]=0}function g(R){p(R,0)}function p(R,z){let I=r.newAttributes,V=r.enabledAttributes,O=r.attributeDivisors;I[R]=1,V[R]===0&&(n.enableVertexAttribArray(R),V[R]=1),O[R]!==z&&(n.vertexAttribDivisor(R,z),O[R]=z)}function A(){let R=r.newAttributes,z=r.enabledAttributes;for(let I=0,V=z.length;I<V;I++)z[I]!==R[I]&&(n.disableVertexAttribArray(I),z[I]=0)}function T(R,z,I,V,O,k,W){W===!0?n.vertexAttribIPointer(R,z,I,O,k):n.vertexAttribPointer(R,z,I,V,O,k)}function S(R,z,I,V){b();let O=V.attributes,k=I.getAttributes(),W=z.defaultAttributeValues;for(let re in k){let ce=k[re];if(ce.location>=0){let Se=O[re];if(Se===void 0&&(re==="instanceMatrix"&&R.instanceMatrix&&(Se=R.instanceMatrix),re==="instanceColor"&&R.instanceColor&&(Se=R.instanceColor)),Se!==void 0){let we=Se.normalized,Oe=Se.itemSize,lt=e.get(Se);if(lt===void 0)continue;let St=lt.buffer,$e=lt.type,j=lt.bytesPerElement,ye=$e===n.INT||$e===n.UNSIGNED_INT||Se.gpuType===Xa;if(Se.isInterleavedBufferAttribute){let fe=Se.data,ze=fe.stride,Ze=Se.offset;if(fe.isInstancedInterleavedBuffer){for(let qe=0;qe<ce.locationSize;qe++)p(ce.location+qe,fe.meshPerAttribute);R.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let qe=0;qe<ce.locationSize;qe++)g(ce.location+qe);n.bindBuffer(n.ARRAY_BUFFER,St);for(let qe=0;qe<ce.locationSize;qe++)T(ce.location+qe,Oe/ce.locationSize,$e,we,ze*j,(Ze+Oe/ce.locationSize*qe)*j,ye)}else{if(Se.isInstancedBufferAttribute){for(let fe=0;fe<ce.locationSize;fe++)p(ce.location+fe,Se.meshPerAttribute);R.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let fe=0;fe<ce.locationSize;fe++)g(ce.location+fe);n.bindBuffer(n.ARRAY_BUFFER,St);for(let fe=0;fe<ce.locationSize;fe++)T(ce.location+fe,Oe/ce.locationSize,$e,we,Oe*j,Oe/ce.locationSize*fe*j,ye)}}else if(W!==void 0){let we=W[re];if(we!==void 0)switch(we.length){case 2:n.vertexAttrib2fv(ce.location,we);break;case 3:n.vertexAttrib3fv(ce.location,we);break;case 4:n.vertexAttrib4fv(ce.location,we);break;default:n.vertexAttrib1fv(ce.location,we)}}}}A()}function P(){C();for(let R in i){let z=i[R];for(let I in z){let V=z[I];for(let O in V){let k=V[O];for(let W in k)h(k[W].object),delete k[W];delete V[O]}}delete i[R]}}function E(R){if(i[R.id]===void 0)return;let z=i[R.id];for(let I in z){let V=z[I];for(let O in V){let k=V[O];for(let W in k)h(k[W].object),delete k[W];delete V[O]}}delete i[R.id]}function U(R){for(let z in i){let I=i[z];for(let V in I){let O=I[V];if(O[R.id]===void 0)continue;let k=O[R.id];for(let W in k)h(k[W].object),delete k[W];delete O[R.id]}}}function M(R){for(let z in i){let I=i[z],V=R.isInstancedMesh===!0?R.id:0,O=I[V];if(O!==void 0){for(let k in O){let W=O[k];for(let re in W)h(W[re].object),delete W[re];delete O[k]}delete I[V],Object.keys(I).length===0&&delete i[z]}}}function C(){N(),o=!0,r!==s&&(r=s,c(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:N,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:U,initAttributes:b,enableAttribute:g,disableUnusedAttributes:A}}function _g(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let m=0;m<h;m++)f+=c[m];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function xg(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let U=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(U){return!(U!==Vn&&i.convert(U)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(U){let M=U===ci&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==yn&&i.convert(U)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==zn&&!M)}function l(U){if(U==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ke("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&f===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:A,maxVaryings:T,maxFragmentUniforms:S,maxSamples:P,samples:E}}function Mg(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ti,a=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let m=u.length!==0||f||i!==0||s;return s=f,i=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,m){let _=u.clippingPlanes,b=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||_===null||_.length===0||r&&!g)r?h(null):c();else{let A=r?0:i,T=A*4,S=p.clippingState||null;l.value=S,S=h(_,f,T,m);for(let P=0;P!==T;++P)S[P]=t[P];p.clippingState=S,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,m,_){let b=u!==null?u.length:0,g=null;if(b!==0){if(g=l.value,_!==!0||g===null){let p=m+b*4,A=f.matrixWorldInverse;a.getNormalMatrix(A),(g===null||g.length<p)&&(g=new Float32Array(p));for(let T=0,S=m;T!==b;++T,S+=4)o.copy(u[T]).applyMatrix4(A,a),o.normal.toArray(g,S),g[S+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}var $i=4,Of=[.125,.215,.35,.446,.526,.582],xs=20,vg=256,uo=new Ks,Bf=new Tt,bh=null,Th=0,Ah=0,wh=!1,yg=new G,Nl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=yg}=r;bh=this._renderer.getRenderTarget(),Th=this._renderer.getActiveCubeFace(),Ah=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(bh,Th,Ah),this._renderer.xr.enabled=wh,e.scissorTest=!1,sr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xi||e.mapping===gs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bh=this._renderer.getRenderTarget(),Th=this._renderer.getActiveCubeFace(),Ah=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:$t,minFilter:$t,generateMipmaps:!1,type:ci,format:Vn,colorSpace:Er,depthBuffer:!1},s=zf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zf(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Sg(r)),this._blurMaterial=Tg(r,e,t),this._ggxMaterial=bg(r,e,t)}return s}_compileMaterial(e){let t=new Zt(new Bn,e);this._renderer.compile(t,uo)}_sceneToCubeUV(e,t,i,s,r){let l=new ln(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,m=u.toneMapping;u.getClearColor(Bf),u.toneMapping=qn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Zt(new ai,new ds({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1})));let b=this._backgroundBox,g=b.material,p=!1,A=e.background;A?A.isColor&&(g.color.copy(A),e.background=null,p=!0):(g.color.copy(Bf),p=!0);for(let T=0;T<6;T++){let S=T%3;S===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[T],r.y,r.z)):S===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[T]));let P=this._cubeSize;sr(s,S*P,T>2?P:0,P,P),u.setRenderTarget(s),p&&u.render(b,l),u.render(e,l)}u.toneMapping=m,u.autoClear=f,e.background=A}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Xi||e.mapping===gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;sr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,uo)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let l=o.uniforms,c=i/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),f=0+c*1.25,m=u*f,{_lodMax:_}=this,b=this._sizeLods[i],g=3*b*(i>_-$i?i-_+$i:0),p=4*(this._cubeSize-b);l.envMap.value=e.texture,l.roughness.value=m,l.mipInt.value=_-t,sr(r,g,p,3*b,2*b),s.setRenderTarget(r),s.render(a,uo),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=_-i,sr(e,g,p,3*b,2*b),s.setRenderTarget(e),s.render(a,uo)}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&Je("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[s];u.material=c;let f=c.uniforms,m=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*xs-1),b=r/_,g=isFinite(r)?1+Math.floor(h*b):xs;g>xs&&Ke(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${xs}`);let p=[],A=0;for(let U=0;U<xs;++U){let M=U/b,C=Math.exp(-M*M/2);p.push(C),U===0?A+=C:U<g&&(A+=2*C)}for(let U=0;U<p.length;U++)p[U]=p[U]/A;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:T}=this;f.dTheta.value=_,f.mipInt.value=T-i;let S=this._sizeLods[s],P=3*S*(s>T-$i?s-T+$i:0),E=4*(this._cubeSize-S);sr(t,P,E,3*S,2*S),l.setRenderTarget(t),l.render(u,uo)}};function Sg(n){let e=[],t=[],i=[],s=n,r=n-$i+1+Of.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-$i?l=Of[o-n+$i-1]:o===0&&(l=0),t.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,_=6,b=3,g=2,p=1,A=new Float32Array(b*_*m),T=new Float32Array(g*_*m),S=new Float32Array(p*_*m);for(let E=0;E<m;E++){let U=E%3*2/3-1,M=E>2?0:-1,C=[U,M,0,U+2/3,M,0,U+2/3,M+1,0,U,M,0,U+2/3,M+1,0,U,M+1,0];A.set(C,b*_*E),T.set(f,g*_*E);let N=[E,E,E,E,E,E];S.set(N,p*_*E)}let P=new Bn;P.setAttribute("position",new Mn(A,b)),P.setAttribute("uv",new Mn(T,g)),P.setAttribute("faceIndex",new Mn(S,p)),i.push(new Zt(P,null)),s>$i&&s--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function zf(n,e,t){let i=new Cn(n,e,t);return i.texture.mapping=io,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function sr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function bg(n,e,t){return new Rn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:vg,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Tg(n,e,t){let i=new Float32Array(xs),s=new G(0,1,0);return new Rn({name:"SphericalGaussianBlur",defines:{n:xs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Vf(){return new Rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function kf(){return new Rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function Ol(){return`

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
	`}var Ul=class extends Cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Br(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ai(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:_s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pn,blending:li});r.uniforms.tEquirect.value=t;let o=new Zt(s,r),a=t.minFilter;return t.minFilter===Zi&&(t.minFilter=$t),new ka(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}};function Ag(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,m=!1){return f==null?null:m?o(f):r(f)}function r(f){if(f&&f.isTexture){let m=f.mapping;if(m===Ha||m===Wa)if(e.has(f)){let _=e.get(f).texture;return a(_,f.mapping)}else{let _=f.image;if(_&&_.height>0){let b=new Ul(_.height);return b.fromEquirectangularTexture(n,f),e.set(f,b),f.addEventListener("dispose",c),a(b.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture){let m=f.mapping,_=m===Ha||m===Wa,b=m===Xi||m===gs;if(_||b){let g=t.get(f),p=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new Nl(n)),g=_?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let A=f.image;return _&&A&&A.height>0||b&&A&&l(A)?(i===null&&(i=new Nl(n)),g=_?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function a(f,m){return m===Ha?f.mapping=Xi:m===Wa&&(f.mapping=gs),f}function l(f){let m=0,_=6;for(let b=0;b<_;b++)f[b]!==void 0&&m++;return m===_}function c(f){let m=f.target;m.removeEventListener("dispose",c);let _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function h(f){let m=f.target;m.removeEventListener("dispose",h);let _=t.get(m);_!==void 0&&(t.delete(m),_.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function wg(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ga("WebGLRenderer: "+i+" extension not supported."),s}}}function Eg(n,e,t,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let _ in f.attributes)e.remove(f.attributes[_]);f.removeEventListener("dispose",o),delete s[f.id];let m=r.get(f);m&&(e.remove(m),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let m in f)e.update(f[m],n.ARRAY_BUFFER)}function c(u){let f=[],m=u.index,_=u.attributes.position,b=0;if(_===void 0)return;if(m!==null){let A=m.array;b=m.version;for(let T=0,S=A.length;T<S;T+=3){let P=A[T+0],E=A[T+1],U=A[T+2];f.push(P,E,E,U,U,P)}}else{let A=_.array;b=_.version;for(let T=0,S=A.length/3-1;T<S;T+=3){let P=T+0,E=T+1,U=T+2;f.push(P,E,E,U,U,P)}}let g=new(_.count>=65535?Dr:Pr)(f,1);g.version=b;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let m=u.index;m!==null&&f.version<m.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Cg(n,e,t){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*o),t.update(f,i,1)}function c(u,f,m){m!==0&&(n.drawElementsInstanced(i,f,r,u*o,m),t.update(f,i,m))}function h(u,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,m);let b=0;for(let g=0;g<m;g++)b+=f[g];t.update(b,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Lg(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:Je("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Rg(n,e,t){let i=new WeakMap,s=new Gt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let C=function(){U.dispose(),i.delete(a),a.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],T=0;m===!0&&(T=1),_===!0&&(T=2),b===!0&&(T=3);let S=a.attributes.position.count*T,P=1;S>e.maxTextureSize&&(P=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let E=new Float32Array(S*P*4*u),U=new Rr(E,S,P,u);U.type=zn,U.needsUpdate=!0;let M=T*4;for(let N=0;N<u;N++){let R=g[N],z=p[N],I=A[N],V=S*P*4*N;for(let O=0;O<R.count;O++){let k=O*M;m===!0&&(s.fromBufferAttribute(R,O),E[V+k+0]=s.x,E[V+k+1]=s.y,E[V+k+2]=s.z,E[V+k+3]=0),_===!0&&(s.fromBufferAttribute(z,O),E[V+k+4]=s.x,E[V+k+5]=s.y,E[V+k+6]=s.z,E[V+k+7]=0),b===!0&&(s.fromBufferAttribute(I,O),E[V+k+8]=s.x,E[V+k+9]=s.y,E[V+k+10]=s.z,E[V+k+11]=I.itemSize===4?s.w:1)}}f={count:u,texture:U,size:new Ce(S,P)},i.set(a,f),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let b=0;b<c.length;b++)m+=c[b];let _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Ig(n,e,t,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Pg={[nh]:"LINEAR_TONE_MAPPING",[ih]:"REINHARD_TONE_MAPPING",[sh]:"CINEON_TONE_MAPPING",[rh]:"ACES_FILMIC_TONE_MAPPING",[ah]:"AGX_TONE_MAPPING",[lh]:"NEUTRAL_TONE_MAPPING",[oh]:"CUSTOM_TONE_MAPPING"};function Dg(n,e,t,i,s){let r=new Cn(e,t,{type:n,depthBuffer:i,stencilBuffer:s,depthTexture:i?new bi(e,t):void 0}),o=new Cn(e,t,{type:ci,depthBuffer:!1,stencilBuffer:!1}),a=new Bn;a.setAttribute("position",new nn([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new nn([0,2,0,0,2,0],2));let l=new Ca({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Zt(a,l),h=new Ks(-1,1,1,-1,0,1),u=null,f=null,m=!1,_,b=null,g=[],p=!1;this.setSize=function(A,T){r.setSize(A,T),o.setSize(A,T);for(let S=0;S<g.length;S++){let P=g[S];P.setSize&&P.setSize(A,T)}},this.setEffects=function(A){g=A,p=g.length>0&&g[0].isRenderPass===!0;let T=r.width,S=r.height;for(let P=0;P<g.length;P++){let E=g[P];E.setSize&&E.setSize(T,S)}},this.begin=function(A,T){if(m||A.toneMapping===qn&&g.length===0)return!1;if(b=T,T!==null){let S=T.width,P=T.height;(r.width!==S||r.height!==P)&&this.setSize(S,P)}return p===!1&&A.setRenderTarget(r),_=A.toneMapping,A.toneMapping=qn,!0},this.hasRenderPass=function(){return p},this.end=function(A,T){A.toneMapping=_,m=!0;let S=r,P=o;for(let E=0;E<g.length;E++){let U=g[E];if(U.enabled!==!1&&(U.render(A,P,S,T),U.needsSwap!==!1)){let M=S;S=P,P=M}}if(u!==A.outputColorSpace||f!==A.toneMapping){u=A.outputColorSpace,f=A.toneMapping,l.defines={},vt.getTransfer(u)===Rt&&(l.defines.SRGB_TRANSFER="");let E=Pg[f];E&&(l.defines[E]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=S.texture,A.setRenderTarget(b),A.render(c,h),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.depthTexture&&r.depthTexture.dispose(),r.dispose(),o.dispose(),a.dispose(),l.dispose()}}var ad=new fn,Lh=new bi(1,1),ld=new Rr,cd=new va,hd=new Br,Gf=[],Hf=[],Wf=new Float32Array(16),Qf=new Float32Array(9),Xf=new Float32Array(4);function or(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Gf[s];if(r===void 0&&(r=new Float32Array(s),Gf[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Bl(n,e){let t=Hf[e];t===void 0&&(t=new Int32Array(e),Hf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ng(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ug(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2fv(this.addr,e),Kt(t,e)}}function Fg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;n.uniform3fv(this.addr,e),Kt(t,e)}}function Og(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4fv(this.addr,e),Kt(t,e)}}function Bg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,i))return;Xf.set(i),n.uniformMatrix2fv(this.addr,!1,Xf),Kt(t,i)}}function zg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,i))return;Qf.set(i),n.uniformMatrix3fv(this.addr,!1,Qf),Kt(t,i)}}function Vg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(Jt(t,i))return;Wf.set(i),n.uniformMatrix4fv(this.addr,!1,Wf),Kt(t,i)}}function kg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Gg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2iv(this.addr,e),Kt(t,e)}}function Hg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3iv(this.addr,e),Kt(t,e)}}function Wg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4iv(this.addr,e),Kt(t,e)}}function Qg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Xg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2uiv(this.addr,e),Kt(t,e)}}function Zg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3uiv(this.addr,e),Kt(t,e)}}function qg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4uiv(this.addr,e),Kt(t,e)}}function Yg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Lh.compareFunction=t.isReversedDepthBuffer()?Il:Rl,r=Lh):r=ad,t.setTexture2D(e||r,s)}function $g(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||cd,s)}function Jg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||hd,s)}function Kg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ld,s)}function jg(n){switch(n){case 5126:return Ng;case 35664:return Ug;case 35665:return Fg;case 35666:return Og;case 35674:return Bg;case 35675:return zg;case 35676:return Vg;case 5124:case 35670:return kg;case 35667:case 35671:return Gg;case 35668:case 35672:return Hg;case 35669:case 35673:return Wg;case 5125:return Qg;case 36294:return Xg;case 36295:return Zg;case 36296:return qg;case 35678:case 36198:case 36298:case 36306:case 35682:return Yg;case 35679:case 36299:case 36307:return $g;case 35680:case 36300:case 36308:case 36293:return Jg;case 36289:case 36303:case 36311:case 36292:return Kg}}function e_(n,e){n.uniform1fv(this.addr,e)}function t_(n,e){let t=or(e,this.size,2);n.uniform2fv(this.addr,t)}function n_(n,e){let t=or(e,this.size,3);n.uniform3fv(this.addr,t)}function i_(n,e){let t=or(e,this.size,4);n.uniform4fv(this.addr,t)}function s_(n,e){let t=or(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function r_(n,e){let t=or(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function o_(n,e){let t=or(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function a_(n,e){n.uniform1iv(this.addr,e)}function l_(n,e){n.uniform2iv(this.addr,e)}function c_(n,e){n.uniform3iv(this.addr,e)}function h_(n,e){n.uniform4iv(this.addr,e)}function u_(n,e){n.uniform1uiv(this.addr,e)}function f_(n,e){n.uniform2uiv(this.addr,e)}function d_(n,e){n.uniform3uiv(this.addr,e)}function p_(n,e){n.uniform4uiv(this.addr,e)}function m_(n,e,t){let i=this.cache,s=e.length,r=Bl(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Lh:o=ad;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function g_(n,e,t){let i=this.cache,s=e.length,r=Bl(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||cd,r[o])}function __(n,e,t){let i=this.cache,s=e.length,r=Bl(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||hd,r[o])}function x_(n,e,t){let i=this.cache,s=e.length,r=Bl(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),Kt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||ld,r[o])}function M_(n){switch(n){case 5126:return e_;case 35664:return t_;case 35665:return n_;case 35666:return i_;case 35674:return s_;case 35675:return r_;case 35676:return o_;case 5124:case 35670:return a_;case 35667:case 35671:return l_;case 35668:case 35672:return c_;case 35669:case 35673:return h_;case 5125:return u_;case 36294:return f_;case 36295:return d_;case 36296:return p_;case 35678:case 36198:case 36298:case 36306:case 35682:return m_;case 35679:case 36299:case 36307:return g_;case 35680:case 36300:case 36308:case 36293:return __;case 36289:case 36303:case 36311:case 36292:return x_}}var Rh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=jg(t.type)}},Ih=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=M_(t.type)}},Ph=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Eh=/(\w+)(\])?(\[|\.)?/g;function Zf(n,e){n.seq.push(e),n.map[e.id]=e}function v_(n,e,t){let i=n.name,s=i.length;for(Eh.lastIndex=0;;){let r=Eh.exec(i),o=Eh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Zf(t,c===void 0?new Rh(a,n,e):new Ih(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Ph(a),Zf(t,u)),t=u}}}var rr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);v_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function qf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var y_=37297,S_=0;function b_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Yf=new rt;function T_(n){vt._getMatrix(Yf,vt.workingColorSpace,n);let e=`mat3( ${Yf.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(n)){case Cr:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function $f(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+b_(n.getShaderSource(e),a)}else return r}function A_(n,e){let t=T_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var w_={[nh]:"Linear",[ih]:"Reinhard",[sh]:"Cineon",[rh]:"ACESFilmic",[ah]:"AgX",[lh]:"Neutral",[oh]:"Custom"};function E_(n,e){let t=w_[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Dl=new G;function C_(){vt.getLuminanceCoefficients(Dl);let n=Dl.x.toFixed(4),e=Dl.y.toFixed(4),t=Dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(po).join(`
`)}function R_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function I_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function po(n){return n!==""}function Jf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Kf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var P_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dh(n){return n.replace(P_,N_)}var D_=new Map;function N_(n,e){let t=_t[e];if(t===void 0){let i=D_.get(e);if(i!==void 0)t=_t[i],Ke('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Dh(t)}var U_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jf(n){return n.replace(U_,F_)}function F_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ed(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var O_={[no]:"SHADOWMAP_TYPE_PCF",[er]:"SHADOWMAP_TYPE_VSM"};function B_(n){return O_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var z_={[Xi]:"ENVMAP_TYPE_CUBE",[gs]:"ENVMAP_TYPE_CUBE",[io]:"ENVMAP_TYPE_CUBE_UV"};function V_(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":z_[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var k_={[gs]:"ENVMAP_MODE_REFRACTION"};function G_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":k_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var H_={[th]:"ENVMAP_BLENDING_MULTIPLY",[mf]:"ENVMAP_BLENDING_MIX",[gf]:"ENVMAP_BLENDING_ADD"};function W_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":H_[n.combine]||"ENVMAP_BLENDING_NONE"}function Q_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function X_(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=B_(t),c=V_(t),h=G_(t),u=W_(t),f=Q_(t),m=L_(t),_=R_(r),b=s.createProgram(),g,p,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(po).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(po).join(`
`),p.length>0&&(p+=`
`)):(g=[ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(po).join(`
`),p=[ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qn?"#define TONE_MAPPING":"",t.toneMapping!==qn?_t.tonemapping_pars_fragment:"",t.toneMapping!==qn?E_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,A_("linearToOutputTexel",t.outputColorSpace),C_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(po).join(`
`)),o=Dh(o),o=Jf(o,t),o=Kf(o,t),a=Dh(a),a=Jf(a,t),a=Kf(a,t),o=jf(o),a=jf(a),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=A+g+o,S=A+p+a,P=qf(s,s.VERTEX_SHADER,T),E=qf(s,s.FRAGMENT_SHADER,S);s.attachShader(b,P),s.attachShader(b,E),t.index0AttributeName!==void 0?s.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function U(R){if(n.debug.checkShaderErrors){let z=s.getProgramInfoLog(b)||"",I=s.getShaderInfoLog(P)||"",V=s.getShaderInfoLog(E)||"",O=z.trim(),k=I.trim(),W=V.trim(),re=!0,ce=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(re=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,b,P,E);else{let Se=$f(s,P,"vertex"),we=$f(s,E,"fragment");Je("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+Se+`
`+we)}else O!==""?Ke("WebGLProgram: Program Info Log:",O):(k===""||W==="")&&(ce=!1);ce&&(R.diagnostics={runnable:re,programLog:O,vertexShader:{log:k,prefix:g},fragmentShader:{log:W,prefix:p}})}s.deleteShader(P),s.deleteShader(E),M=new rr(s,b),C=I_(s,b)}let M;this.getUniforms=function(){return M===void 0&&U(this),M};let C;this.getAttributes=function(){return C===void 0&&U(this),C};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(b,y_)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=S_++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=P,this.fragmentShader=E,this}var Z_=0,Nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Uh(e),t.set(e,i)),i}},Uh=class{constructor(e){this.id=Z_++,this.code=e,this.usedTimes=0}};function q_(n){return n===Yi||n===co||n===ho}function Y_(n,e,t,i,s,r){let o=new Xs,a=new Nh,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return l.add(M),M===0?"uv":`uv${M}`}function b(M,C,N,R,z,I){let V=R.fog,O=z.geometry,k=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?R.environment:null,W=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,re=e.get(M.envMap||k,W),ce=re&&re.mapping===io?re.image.height:null,Se=m[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&Ke("WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let we=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Oe=we!==void 0?we.length:0,lt=0;O.morphAttributes.position!==void 0&&(lt=1),O.morphAttributes.normal!==void 0&&(lt=2),O.morphAttributes.color!==void 0&&(lt=3);let St,$e,j,ye;if(Se){let ut=ui[Se];St=ut.vertexShader,$e=ut.fragmentShader}else St=M.vertexShader,$e=M.fragmentShader,a.update(M),j=a.getVertexShaderID(M),ye=a.getFragmentShaderID(M);let fe=n.getRenderTarget(),ze=n.state.buffers.depth.getReversed(),Ze=z.isInstancedMesh===!0,qe=z.isBatchedMesh===!0,bt=!!M.map,je=!!M.matcap,se=!!re,he=!!M.aoMap,oe=!!M.lightMap,Le=!!M.bumpMap,be=!!M.normalMap,tt=!!M.displacementMap,F=!!M.emissiveMap,it=!!M.metalnessMap,Ve=!!M.roughnessMap,nt=M.anisotropy>0,ue=M.clearcoat>0,Lt=M.dispersion>0,w=M.iridescence>0,x=M.sheen>0,Q=M.transmission>0,te=nt&&!!M.anisotropyMap,ae=ue&&!!M.clearcoatMap,de=ue&&!!M.clearcoatNormalMap,_e=ue&&!!M.clearcoatRoughnessMap,J=w&&!!M.iridescenceMap,ie=w&&!!M.iridescenceThicknessMap,Ie=x&&!!M.sheenColorMap,Ue=x&&!!M.sheenRoughnessMap,xe=!!M.specularMap,pe=!!M.specularColorMap,st=!!M.specularIntensityMap,dt=Q&&!!M.transmissionMap,wt=Q&&!!M.thicknessMap,B=!!M.gradientMap,me=!!M.alphaMap,ee=M.alphaTest>0,De=!!M.alphaHash,Me=!!M.extensions,le=qn;M.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(le=n.toneMapping);let He={shaderID:Se,shaderType:M.type,shaderName:M.name,vertexShader:St,fragmentShader:$e,defines:M.defines,customVertexShaderID:j,customFragmentShaderID:ye,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:qe,batchingColor:qe&&z._colorsTexture!==null,instancing:Ze,instancingColor:Ze&&z.instanceColor!==null,instancingMorph:Ze&&z.morphTexture!==null,outputColorSpace:fe===null?n.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:vt.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:bt,matcap:je,envMap:se,envMapMode:se&&re.mapping,envMapCubeUVHeight:ce,aoMap:he,lightMap:oe,bumpMap:Le,normalMap:be,displacementMap:tt,emissiveMap:F,normalMapObjectSpace:be&&M.normalMapType===Mf,normalMapTangentSpace:be&&M.normalMapType===Ll,packedNormalMap:be&&M.normalMapType===Ll&&q_(M.normalMap.format),metalnessMap:it,roughnessMap:Ve,anisotropy:nt,anisotropyMap:te,clearcoat:ue,clearcoatMap:ae,clearcoatNormalMap:de,clearcoatRoughnessMap:_e,dispersion:Lt,iridescence:w,iridescenceMap:J,iridescenceThicknessMap:ie,sheen:x,sheenColorMap:Ie,sheenRoughnessMap:Ue,specularMap:xe,specularColorMap:pe,specularIntensityMap:st,transmission:Q,transmissionMap:dt,thicknessMap:wt,gradientMap:B,opaque:M.transparent===!1&&M.blending===us&&M.alphaToCoverage===!1,alphaMap:me,alphaTest:ee,alphaHash:De,combine:M.combine,mapUv:bt&&_(M.map.channel),aoMapUv:he&&_(M.aoMap.channel),lightMapUv:oe&&_(M.lightMap.channel),bumpMapUv:Le&&_(M.bumpMap.channel),normalMapUv:be&&_(M.normalMap.channel),displacementMapUv:tt&&_(M.displacementMap.channel),emissiveMapUv:F&&_(M.emissiveMap.channel),metalnessMapUv:it&&_(M.metalnessMap.channel),roughnessMapUv:Ve&&_(M.roughnessMap.channel),anisotropyMapUv:te&&_(M.anisotropyMap.channel),clearcoatMapUv:ae&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:de&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:J&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&_(M.sheenRoughnessMap.channel),specularMapUv:xe&&_(M.specularMap.channel),specularColorMapUv:pe&&_(M.specularColorMap.channel),specularIntensityMapUv:st&&_(M.specularIntensityMap.channel),transmissionMapUv:dt&&_(M.transmissionMap.channel),thicknessMapUv:wt&&_(M.thicknessMap.channel),alphaMapUv:me&&_(M.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(be||nt),vertexNormals:!!O.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!O.attributes.uv&&(bt||me),fog:!!V,useFog:M.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||O.attributes.normal===void 0&&be===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ze,skinning:z.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Oe,morphTextureStride:lt,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:I.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:le,decodeVideoTexture:bt&&M.map.isVideoTexture===!0&&vt.getTransfer(M.map.colorSpace)===Rt,decodeVideoTextureEmissive:F&&M.emissiveMap.isVideoTexture===!0&&vt.getTransfer(M.emissiveMap.colorSpace)===Rt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===vn,flipSided:M.side===pn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Me&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&M.extensions.multiDraw===!0||qe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function g(M){let C=[];if(M.shaderID?C.push(M.shaderID):(C.push(M.customVertexShaderID),C.push(M.customFragmentShaderID)),M.defines!==void 0)for(let N in M.defines)C.push(N),C.push(M.defines[N]);return M.isRawShaderMaterial===!1&&(p(C,M),A(C,M),C.push(n.outputColorSpace)),C.push(M.customProgramCacheKey),C.join()}function p(M,C){M.push(C.precision),M.push(C.outputColorSpace),M.push(C.envMapMode),M.push(C.envMapCubeUVHeight),M.push(C.mapUv),M.push(C.alphaMapUv),M.push(C.lightMapUv),M.push(C.aoMapUv),M.push(C.bumpMapUv),M.push(C.normalMapUv),M.push(C.displacementMapUv),M.push(C.emissiveMapUv),M.push(C.metalnessMapUv),M.push(C.roughnessMapUv),M.push(C.anisotropyMapUv),M.push(C.clearcoatMapUv),M.push(C.clearcoatNormalMapUv),M.push(C.clearcoatRoughnessMapUv),M.push(C.iridescenceMapUv),M.push(C.iridescenceThicknessMapUv),M.push(C.sheenColorMapUv),M.push(C.sheenRoughnessMapUv),M.push(C.specularMapUv),M.push(C.specularColorMapUv),M.push(C.specularIntensityMapUv),M.push(C.transmissionMapUv),M.push(C.thicknessMapUv),M.push(C.combine),M.push(C.fogExp2),M.push(C.sizeAttenuation),M.push(C.morphTargetsCount),M.push(C.morphAttributeCount),M.push(C.numDirLights),M.push(C.numPointLights),M.push(C.numSpotLights),M.push(C.numSpotLightMaps),M.push(C.numHemiLights),M.push(C.numRectAreaLights),M.push(C.numDirLightShadows),M.push(C.numPointLightShadows),M.push(C.numSpotLightShadows),M.push(C.numSpotLightShadowsWithMaps),M.push(C.numLightProbes),M.push(C.shadowMapType),M.push(C.toneMapping),M.push(C.numClippingPlanes),M.push(C.numClipIntersection),M.push(C.depthPacking)}function A(M,C){o.disableAll(),C.instancing&&o.enable(0),C.instancingColor&&o.enable(1),C.instancingMorph&&o.enable(2),C.matcap&&o.enable(3),C.envMap&&o.enable(4),C.normalMapObjectSpace&&o.enable(5),C.normalMapTangentSpace&&o.enable(6),C.clearcoat&&o.enable(7),C.iridescence&&o.enable(8),C.alphaTest&&o.enable(9),C.vertexColors&&o.enable(10),C.vertexAlphas&&o.enable(11),C.vertexUv1s&&o.enable(12),C.vertexUv2s&&o.enable(13),C.vertexUv3s&&o.enable(14),C.vertexTangents&&o.enable(15),C.anisotropy&&o.enable(16),C.alphaHash&&o.enable(17),C.batching&&o.enable(18),C.dispersion&&o.enable(19),C.batchingColor&&o.enable(20),C.gradientMap&&o.enable(21),C.packedNormalMap&&o.enable(22),C.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),C.fog&&o.enable(0),C.useFog&&o.enable(1),C.flatShading&&o.enable(2),C.logarithmicDepthBuffer&&o.enable(3),C.reversedDepthBuffer&&o.enable(4),C.skinning&&o.enable(5),C.morphTargets&&o.enable(6),C.morphNormals&&o.enable(7),C.morphColors&&o.enable(8),C.premultipliedAlpha&&o.enable(9),C.shadowMapEnabled&&o.enable(10),C.doubleSided&&o.enable(11),C.flipSided&&o.enable(12),C.useDepthPacking&&o.enable(13),C.dithering&&o.enable(14),C.transmission&&o.enable(15),C.sheen&&o.enable(16),C.opaque&&o.enable(17),C.pointsUvs&&o.enable(18),C.decodeVideoTexture&&o.enable(19),C.decodeVideoTextureEmissive&&o.enable(20),C.alphaToCoverage&&o.enable(21),C.numLightProbeGrids>0&&o.enable(22),M.push(o.mask)}function T(M){let C=m[M.type],N;if(C){let R=ui[C];N=Uf.clone(R.uniforms)}else N=M.uniforms;return N}function S(M,C){let N=h.get(C);return N!==void 0?++N.usedTimes:(N=new X_(n,C,M,s),c.push(N),h.set(C,N)),N}function P(M){if(--M.usedTimes===0){let C=c.indexOf(M);c[C]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function E(M){a.remove(M)}function U(){a.dispose()}return{getParameters:b,getProgramCacheKey:g,getUniforms:T,acquireProgram:S,releaseProgram:P,releaseShaderCache:E,programs:c,dispose:U}}function $_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function J_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function td(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function nd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function a(f,m,_,b,g,p){let A=n[e];return A===void 0?(A={id:f.id,object:f,geometry:m,material:_,materialVariant:o(f),groupOrder:b,renderOrder:f.renderOrder,z:g,group:p},n[e]=A):(A.id=f.id,A.object=f,A.geometry=m,A.material=_,A.materialVariant=o(f),A.groupOrder=b,A.renderOrder=f.renderOrder,A.z=g,A.group=p),e++,A}function l(f,m,_,b,g,p){let A=a(f,m,_,b,g,p);_.transmission>0?i.push(A):_.transparent===!0?s.push(A):t.push(A)}function c(f,m,_,b,g,p){let A=a(f,m,_,b,g,p);_.transmission>0?i.unshift(A):_.transparent===!0?s.unshift(A):t.unshift(A)}function h(f,m){t.length>1&&t.sort(f||J_),i.length>1&&i.sort(m||td),s.length>1&&s.sort(m||td)}function u(){for(let f=e,m=n.length;f<m;f++){let _=n[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function K_(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new nd,n.set(i,[o])):s>=r.length?(o=new nd,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function j_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new Tt};break;case"SpotLight":t={position:new G,direction:new G,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":t={color:new Tt,position:new G,halfWidth:new G,halfHeight:new G};break}return n[e.id]=t,t}}}function ex(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var tx=0;function nx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ix(n){let e=new j_,t=ex(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new G);let s=new G,r=new Ft,o=new Ft;function a(c){let h=0,u=0,f=0;for(let C=0;C<9;C++)i.probe[C].set(0,0,0);let m=0,_=0,b=0,g=0,p=0,A=0,T=0,S=0,P=0,E=0,U=0;c.sort(nx);for(let C=0,N=c.length;C<N;C++){let R=c[C],z=R.color,I=R.intensity,V=R.distance,O=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Yi?O=R.shadow.map.texture:O=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=z.r*I,u+=z.g*I,f+=z.b*I;else if(R.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(R.sh.coefficients[k],I);U++}else if(R.isDirectionalLight){let k=e.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let W=R.shadow,re=t.get(R);re.shadowIntensity=W.intensity,re.shadowBias=W.bias,re.shadowNormalBias=W.normalBias,re.shadowRadius=W.radius,re.shadowMapSize=W.mapSize,i.directionalShadow[m]=re,i.directionalShadowMap[m]=O,i.directionalShadowMatrix[m]=R.shadow.matrix,A++}i.directional[m]=k,m++}else if(R.isSpotLight){let k=e.get(R);k.position.setFromMatrixPosition(R.matrixWorld),k.color.copy(z).multiplyScalar(I),k.distance=V,k.coneCos=Math.cos(R.angle),k.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),k.decay=R.decay,i.spot[b]=k;let W=R.shadow;if(R.map&&(i.spotLightMap[P]=R.map,P++,W.updateMatrices(R),R.castShadow&&E++),i.spotLightMatrix[b]=W.matrix,R.castShadow){let re=t.get(R);re.shadowIntensity=W.intensity,re.shadowBias=W.bias,re.shadowNormalBias=W.normalBias,re.shadowRadius=W.radius,re.shadowMapSize=W.mapSize,i.spotShadow[b]=re,i.spotShadowMap[b]=O,S++}b++}else if(R.isRectAreaLight){let k=e.get(R);k.color.copy(z).multiplyScalar(I),k.halfWidth.set(R.width*.5,0,0),k.halfHeight.set(0,R.height*.5,0),i.rectArea[g]=k,g++}else if(R.isPointLight){let k=e.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),k.distance=R.distance,k.decay=R.decay,R.castShadow){let W=R.shadow,re=t.get(R);re.shadowIntensity=W.intensity,re.shadowBias=W.bias,re.shadowNormalBias=W.normalBias,re.shadowRadius=W.radius,re.shadowMapSize=W.mapSize,re.shadowCameraNear=W.camera.near,re.shadowCameraFar=W.camera.far,i.pointShadow[_]=re,i.pointShadowMap[_]=O,i.pointShadowMatrix[_]=R.shadow.matrix,T++}i.point[_]=k,_++}else if(R.isHemisphereLight){let k=e.get(R);k.skyColor.copy(R.color).multiplyScalar(I),k.groundColor.copy(R.groundColor).multiplyScalar(I),i.hemi[p]=k,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let M=i.hash;(M.directionalLength!==m||M.pointLength!==_||M.spotLength!==b||M.rectAreaLength!==g||M.hemiLength!==p||M.numDirectionalShadows!==A||M.numPointShadows!==T||M.numSpotShadows!==S||M.numSpotMaps!==P||M.numLightProbes!==U)&&(i.directional.length=m,i.spot.length=b,i.rectArea.length=g,i.point.length=_,i.hemi.length=p,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=S,i.spotShadowMap.length=S,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=S+P-E,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=U,M.directionalLength=m,M.pointLength=_,M.spotLength=b,M.rectAreaLength=g,M.hemiLength=p,M.numDirectionalShadows=A,M.numPointShadows=T,M.numSpotShadows=S,M.numSpotMaps=P,M.numLightProbes=U,i.version=tx++)}function l(c,h){let u=0,f=0,m=0,_=0,b=0,g=h.matrixWorldInverse;for(let p=0,A=c.length;p<A;p++){let T=c[p];if(T.isDirectionalLight){let S=i.directional[u];S.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),u++}else if(T.isSpotLight){let S=i.spot[m];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),m++}else if(T.isRectAreaLight){let S=i.rectArea[_];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(T.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(T.width*.5,0,0),S.halfHeight.set(0,T.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),_++}else if(T.isPointLight){let S=i.point[f];S.position.setFromMatrixPosition(T.matrixWorld),S.position.applyMatrix4(g),f++}else if(T.isHemisphereLight){let S=i.hemi[b];S.direction.setFromMatrixPosition(T.matrixWorld),S.direction.transformDirection(g),b++}}}return{setup:a,setupView:l,state:i}}function id(n){let e=new ix(n),t=[],i=[],s=[];function r(f){u.camera=f,t.length=0,i.length=0,s.length=0}function o(f){t.push(f)}function a(f){i.push(f)}function l(f){s.push(f)}function c(){e.setup(t)}function h(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function sx(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new id(n),e.set(s,[a])):r>=o.length?(a=new id(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var rx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ox=`uniform sampler2D shadow_pass;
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
}`,ax=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],lx=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],sd=new Ft,fo=new G,Ch=new G;function cx(n,e,t){let i=new qs,s=new Ce,r=new Ce,o=new Gt,a=new La,l=new Ra,c={},h=t.maxTextureSize,u={[yi]:pn,[pn]:yi,[vn]:vn},f=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:rx,fragmentShader:ox}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let _=new Bn;_.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Zt(_,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=no;let p=this.type;this.render=function(E,U,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===Yu&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=no);let C=n.getRenderTarget(),N=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),z=n.state;z.setBlending(li),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let I=p!==this.type;I&&U.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(O=>O.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,O=E.length;V<O;V++){let k=E[V],W=k.shadow;if(W===void 0){Ke("WebGLShadowMap:",k,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let re=W.getFrameExtents();s.multiply(re),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/re.x),s.x=r.x*re.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/re.y),s.y=r.y*re.y,W.mapSize.y=r.y));let ce=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=ce,W.map===null||I===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===er){if(k.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Cn(s.x,s.y,{format:Yi,type:ci,minFilter:$t,magFilter:$t,generateMipmaps:!1}),W.map.texture.name=k.name+".shadowMap",W.map.depthTexture=new bi(s.x,s.y,zn),W.map.depthTexture.name=k.name+".shadowMapDepth",W.map.depthTexture.format=ii,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=en,W.map.depthTexture.magFilter=en}else k.isPointLight?(W.map=new Ul(s.x),W.map.depthTexture=new ya(s.x,Yn)):(W.map=new Cn(s.x,s.y),W.map.depthTexture=new bi(s.x,s.y,Yn)),W.map.depthTexture.name=k.name+".shadowMap",W.map.depthTexture.format=ii,this.type===no?(W.map.depthTexture.compareFunction=ce?Il:Rl,W.map.depthTexture.minFilter=$t,W.map.depthTexture.magFilter=$t):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=en,W.map.depthTexture.magFilter=en);W.camera.updateProjectionMatrix()}let Se=W.map.isWebGLCubeRenderTarget?6:1;for(let we=0;we<Se;we++){if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,we),n.clear();else{we===0&&(n.setRenderTarget(W.map),n.clear());let Oe=W.getViewport(we);o.set(r.x*Oe.x,r.y*Oe.y,r.x*Oe.z,r.y*Oe.w),z.viewport(o)}if(k.isPointLight){let Oe=W.camera,lt=W.matrix,St=k.distance||Oe.far;St!==Oe.far&&(Oe.far=St,Oe.updateProjectionMatrix()),fo.setFromMatrixPosition(k.matrixWorld),Oe.position.copy(fo),Ch.copy(Oe.position),Ch.add(ax[we]),Oe.up.copy(lx[we]),Oe.lookAt(Ch),Oe.updateMatrixWorld(),lt.makeTranslation(-fo.x,-fo.y,-fo.z),sd.multiplyMatrices(Oe.projectionMatrix,Oe.matrixWorldInverse),W._frustum.setFromProjectionMatrix(sd,Oe.coordinateSystem,Oe.reversedDepth)}else W.updateMatrices(k);i=W.getFrustum(),S(U,M,W.camera,k,this.type)}W.isPointLightShadow!==!0&&this.type===er&&A(W,M),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(C,N,R)};function A(E,U){let M=e.update(b);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Cn(s.x,s.y,{format:Yi,type:ci})),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(U,null,M,f,b,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value=E.mapSize,m.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(U,null,M,m,b,null)}function T(E,U,M,C){let N=null,R=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)N=R;else if(N=M.isPointLight===!0?l:a,n.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0||U.alphaToCoverage===!0){let z=N.uuid,I=U.uuid,V=c[z];V===void 0&&(V={},c[z]=V);let O=V[I];O===void 0&&(O=N.clone(),V[I]=O,U.addEventListener("dispose",P)),N=O}if(N.visible=U.visible,N.wireframe=U.wireframe,C===er?N.side=U.shadowSide!==null?U.shadowSide:U.side:N.side=U.shadowSide!==null?U.shadowSide:u[U.side],N.alphaMap=U.alphaMap,N.alphaTest=U.alphaToCoverage===!0?.5:U.alphaTest,N.map=U.map,N.clipShadows=U.clipShadows,N.clippingPlanes=U.clippingPlanes,N.clipIntersection=U.clipIntersection,N.displacementMap=U.displacementMap,N.displacementScale=U.displacementScale,N.displacementBias=U.displacementBias,N.wireframeLinewidth=U.wireframeLinewidth,N.linewidth=U.linewidth,M.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let z=n.properties.get(N);z.light=M}return N}function S(E,U,M,C,N){if(E.visible===!1)return;if(E.layers.test(U.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&N===er)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let I=e.update(E),V=E.material;if(Array.isArray(V)){let O=I.groups;for(let k=0,W=O.length;k<W;k++){let re=O[k],ce=V[re.materialIndex];if(ce&&ce.visible){let Se=T(E,ce,C,N);E.onBeforeShadow(n,E,U,M,I,Se,re),n.renderBufferDirect(M,null,I,Se,E,re),E.onAfterShadow(n,E,U,M,I,Se,re)}}}else if(V.visible){let O=T(E,V,C,N);E.onBeforeShadow(n,E,U,M,I,O,null),n.renderBufferDirect(M,null,I,O,E,null),E.onAfterShadow(n,E,U,M,I,O,null)}}let z=E.children;for(let I=0,V=z.length;I<V;I++)S(z[I],U,M,C,N)}function P(E){E.target.removeEventListener("dispose",P);for(let M in c){let C=c[M],N=E.target.uuid;N in C&&(C[N].dispose(),delete C[N])}}}function hx(n,e){function t(){let B=!1,me=new Gt,ee=null,De=new Gt(0,0,0,0);return{setMask:function(Me){ee!==Me&&!B&&(n.colorMask(Me,Me,Me,Me),ee=Me)},setLocked:function(Me){B=Me},setClear:function(Me,le,He,ut,Wt){Wt===!0&&(Me*=ut,le*=ut,He*=ut),me.set(Me,le,He,ut),De.equals(me)===!1&&(n.clearColor(Me,le,He,ut),De.copy(me))},reset:function(){B=!1,ee=null,De.set(-1,0,0,0)}}}function i(){let B=!1,me=!1,ee=null,De=null,Me=null;return{setReversed:function(le){if(me!==le){let He=e.get("EXT_clip_control");le?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),me=le;let ut=Me;Me=null,this.setClear(ut)}},getReversed:function(){return me},setTest:function(le){le?fe(n.DEPTH_TEST):ze(n.DEPTH_TEST)},setMask:function(le){ee!==le&&!B&&(n.depthMask(le),ee=le)},setFunc:function(le){if(me&&(le=Lf[le]),De!==le){switch(le){case oa:n.depthFunc(n.NEVER);break;case aa:n.depthFunc(n.ALWAYS);break;case la:n.depthFunc(n.LESS);break;case fs:n.depthFunc(n.LEQUAL);break;case ca:n.depthFunc(n.EQUAL);break;case ha:n.depthFunc(n.GEQUAL);break;case ua:n.depthFunc(n.GREATER);break;case fa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}De=le}},setLocked:function(le){B=le},setClear:function(le){Me!==le&&(Me=le,me&&(le=1-le),n.clearDepth(le))},reset:function(){B=!1,ee=null,De=null,Me=null,me=!1}}}function s(){let B=!1,me=null,ee=null,De=null,Me=null,le=null,He=null,ut=null,Wt=null;return{setTest:function(It){B||(It?fe(n.STENCIL_TEST):ze(n.STENCIL_TEST))},setMask:function(It){me!==It&&!B&&(n.stencilMask(It),me=It)},setFunc:function(It,pi,Kn){(ee!==It||De!==pi||Me!==Kn)&&(n.stencilFunc(It,pi,Kn),ee=It,De=pi,Me=Kn)},setOp:function(It,pi,Kn){(le!==It||He!==pi||ut!==Kn)&&(n.stencilOp(It,pi,Kn),le=It,He=pi,ut=Kn)},setLocked:function(It){B=It},setClear:function(It){Wt!==It&&(n.clearStencil(It),Wt=It)},reset:function(){B=!1,me=null,ee=null,De=null,Me=null,le=null,He=null,ut=null,Wt=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f={},m=new WeakMap,_=[],b=null,g=!1,p=null,A=null,T=null,S=null,P=null,E=null,U=null,M=new Tt(0,0,0),C=0,N=!1,R=null,z=null,I=null,V=null,O=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,re=0,ce=n.getParameter(n.VERSION);ce.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(ce)[1]),W=re>=1):ce.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(ce)[1]),W=re>=2);let Se=null,we={},Oe=n.getParameter(n.SCISSOR_BOX),lt=n.getParameter(n.VIEWPORT),St=new Gt().fromArray(Oe),$e=new Gt().fromArray(lt);function j(B,me,ee,De){let Me=new Uint8Array(4),le=n.createTexture();n.bindTexture(B,le),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let He=0;He<ee;He++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(me,0,n.RGBA,1,1,De,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(me+He,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return le}let ye={};ye[n.TEXTURE_2D]=j(n.TEXTURE_2D,n.TEXTURE_2D,1),ye[n.TEXTURE_CUBE_MAP]=j(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[n.TEXTURE_2D_ARRAY]=j(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ye[n.TEXTURE_3D]=j(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),fe(n.DEPTH_TEST),o.setFunc(fs),Le(!1),be(Jc),fe(n.CULL_FACE),he(li);function fe(B){h[B]!==!0&&(n.enable(B),h[B]=!0)}function ze(B){h[B]!==!1&&(n.disable(B),h[B]=!1)}function Ze(B,me){return f[B]!==me?(n.bindFramebuffer(B,me),f[B]=me,B===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=me),B===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=me),!0):!1}function qe(B,me){let ee=_,De=!1;if(B){ee=m.get(me),ee===void 0&&(ee=[],m.set(me,ee));let Me=B.textures;if(ee.length!==Me.length||ee[0]!==n.COLOR_ATTACHMENT0){for(let le=0,He=Me.length;le<He;le++)ee[le]=n.COLOR_ATTACHMENT0+le;ee.length=Me.length,De=!0}}else ee[0]!==n.BACK&&(ee[0]=n.BACK,De=!0);De&&n.drawBuffers(ee)}function bt(B){return b!==B?(n.useProgram(B),b=B,!0):!1}let je={[Vi]:n.FUNC_ADD,[Ju]:n.FUNC_SUBTRACT,[Ku]:n.FUNC_REVERSE_SUBTRACT};je[ju]=n.MIN,je[ef]=n.MAX;let se={[tf]:n.ZERO,[nf]:n.ONE,[sf]:n.SRC_COLOR,[sa]:n.SRC_ALPHA,[hf]:n.SRC_ALPHA_SATURATE,[lf]:n.DST_COLOR,[of]:n.DST_ALPHA,[rf]:n.ONE_MINUS_SRC_COLOR,[ra]:n.ONE_MINUS_SRC_ALPHA,[cf]:n.ONE_MINUS_DST_COLOR,[af]:n.ONE_MINUS_DST_ALPHA,[uf]:n.CONSTANT_COLOR,[ff]:n.ONE_MINUS_CONSTANT_COLOR,[df]:n.CONSTANT_ALPHA,[pf]:n.ONE_MINUS_CONSTANT_ALPHA};function he(B,me,ee,De,Me,le,He,ut,Wt,It){if(B===li){g===!0&&(ze(n.BLEND),g=!1);return}if(g===!1&&(fe(n.BLEND),g=!0),B!==$u){if(B!==p||It!==N){if((A!==Vi||P!==Vi)&&(n.blendEquation(n.FUNC_ADD),A=Vi,P=Vi),It)switch(B){case us:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kc:n.blendFunc(n.ONE,n.ONE);break;case jc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case eh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Je("WebGLState: Invalid blending: ",B);break}else switch(B){case us:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case jc:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eh:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",B);break}T=null,S=null,E=null,U=null,M.set(0,0,0),C=0,p=B,N=It}return}Me=Me||me,le=le||ee,He=He||De,(me!==A||Me!==P)&&(n.blendEquationSeparate(je[me],je[Me]),A=me,P=Me),(ee!==T||De!==S||le!==E||He!==U)&&(n.blendFuncSeparate(se[ee],se[De],se[le],se[He]),T=ee,S=De,E=le,U=He),(ut.equals(M)===!1||Wt!==C)&&(n.blendColor(ut.r,ut.g,ut.b,Wt),M.copy(ut),C=Wt),p=B,N=!1}function oe(B,me){B.side===vn?ze(n.CULL_FACE):fe(n.CULL_FACE);let ee=B.side===pn;me&&(ee=!ee),Le(ee),B.blending===us&&B.transparent===!1?he(li):he(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let De=B.stencilWrite;a.setTest(De),De&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),F(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?fe(n.SAMPLE_ALPHA_TO_COVERAGE):ze(n.SAMPLE_ALPHA_TO_COVERAGE)}function Le(B){R!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),R=B)}function be(B){B!==Zu?(fe(n.CULL_FACE),B!==z&&(B===Jc?n.cullFace(n.BACK):B===qu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ze(n.CULL_FACE),z=B}function tt(B){B!==I&&(W&&n.lineWidth(B),I=B)}function F(B,me,ee){B?(fe(n.POLYGON_OFFSET_FILL),(V!==me||O!==ee)&&(V=me,O=ee,o.getReversed()&&(me=-me),n.polygonOffset(me,ee))):ze(n.POLYGON_OFFSET_FILL)}function it(B){B?fe(n.SCISSOR_TEST):ze(n.SCISSOR_TEST)}function Ve(B){B===void 0&&(B=n.TEXTURE0+k-1),Se!==B&&(n.activeTexture(B),Se=B)}function nt(B,me,ee){ee===void 0&&(Se===null?ee=n.TEXTURE0+k-1:ee=Se);let De=we[ee];De===void 0&&(De={type:void 0,texture:void 0},we[ee]=De),(De.type!==B||De.texture!==me)&&(Se!==ee&&(n.activeTexture(ee),Se=ee),n.bindTexture(B,me||ye[B]),De.type=B,De.texture=me)}function ue(){let B=we[Se];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Lt(){try{n.compressedTexImage2D(...arguments)}catch(B){Je("WebGLState:",B)}}function w(){try{n.compressedTexImage3D(...arguments)}catch(B){Je("WebGLState:",B)}}function x(){try{n.texSubImage2D(...arguments)}catch(B){Je("WebGLState:",B)}}function Q(){try{n.texSubImage3D(...arguments)}catch(B){Je("WebGLState:",B)}}function te(){try{n.compressedTexSubImage2D(...arguments)}catch(B){Je("WebGLState:",B)}}function ae(){try{n.compressedTexSubImage3D(...arguments)}catch(B){Je("WebGLState:",B)}}function de(){try{n.texStorage2D(...arguments)}catch(B){Je("WebGLState:",B)}}function _e(){try{n.texStorage3D(...arguments)}catch(B){Je("WebGLState:",B)}}function J(){try{n.texImage2D(...arguments)}catch(B){Je("WebGLState:",B)}}function ie(){try{n.texImage3D(...arguments)}catch(B){Je("WebGLState:",B)}}function Ie(B){return u[B]!==void 0?u[B]:n.getParameter(B)}function Ue(B,me){u[B]!==me&&(n.pixelStorei(B,me),u[B]=me)}function xe(B){St.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),St.copy(B))}function pe(B){$e.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),$e.copy(B))}function st(B,me){let ee=c.get(me);ee===void 0&&(ee=new WeakMap,c.set(me,ee));let De=ee.get(B);De===void 0&&(De=n.getUniformBlockIndex(me,B.name),ee.set(B,De))}function dt(B,me){let De=c.get(me).get(B);l.get(me)!==De&&(n.uniformBlockBinding(me,De,B.__bindingPointIndex),l.set(me,De))}function wt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},Se=null,we={},f={},m=new WeakMap,_=[],b=null,g=!1,p=null,A=null,T=null,S=null,P=null,E=null,U=null,M=new Tt(0,0,0),C=0,N=!1,R=null,z=null,I=null,V=null,O=null,St.set(0,0,n.canvas.width,n.canvas.height),$e.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:fe,disable:ze,bindFramebuffer:Ze,drawBuffers:qe,useProgram:bt,setBlending:he,setMaterial:oe,setFlipSided:Le,setCullFace:be,setLineWidth:tt,setPolygonOffset:F,setScissorTest:it,activeTexture:Ve,bindTexture:nt,unbindTexture:ue,compressedTexImage2D:Lt,compressedTexImage3D:w,texImage2D:J,texImage3D:ie,pixelStorei:Ue,getParameter:Ie,updateUBOMapping:st,uniformBlockBinding:dt,texStorage2D:de,texStorage3D:_e,texSubImage2D:x,texSubImage3D:Q,compressedTexSubImage2D:te,compressedTexSubImage3D:ae,scissor:xe,viewport:pe,reset:wt}}function ux(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ce,h=new WeakMap,u=new Set,f,m=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(w,x){return _?new OffscreenCanvas(w,x):Lr("canvas")}function g(w,x,Q){let te=1,ae=Lt(w);if((ae.width>Q||ae.height>Q)&&(te=Q/Math.max(ae.width,ae.height)),te<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let de=Math.floor(te*ae.width),_e=Math.floor(te*ae.height);f===void 0&&(f=b(de,_e));let J=x?b(de,_e):f;return J.width=de,J.height=_e,J.getContext("2d").drawImage(w,0,0,de,_e),Ke("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+de+"x"+_e+")."),J}else return"data"in w&&Ke("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),w;return w}function p(w){return w.generateMipmaps}function A(w){n.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(w,x,Q,te,ae,de=!1){if(w!==null){if(n[w]!==void 0)return n[w];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let _e;te&&(_e=e.get("EXT_texture_norm16"),_e||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=x;if(x===n.RED&&(Q===n.FLOAT&&(J=n.R32F),Q===n.HALF_FLOAT&&(J=n.R16F),Q===n.UNSIGNED_BYTE&&(J=n.R8),Q===n.UNSIGNED_SHORT&&_e&&(J=_e.R16_EXT),Q===n.SHORT&&_e&&(J=_e.R16_SNORM_EXT)),x===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(J=n.R8UI),Q===n.UNSIGNED_SHORT&&(J=n.R16UI),Q===n.UNSIGNED_INT&&(J=n.R32UI),Q===n.BYTE&&(J=n.R8I),Q===n.SHORT&&(J=n.R16I),Q===n.INT&&(J=n.R32I)),x===n.RG&&(Q===n.FLOAT&&(J=n.RG32F),Q===n.HALF_FLOAT&&(J=n.RG16F),Q===n.UNSIGNED_BYTE&&(J=n.RG8),Q===n.UNSIGNED_SHORT&&_e&&(J=_e.RG16_EXT),Q===n.SHORT&&_e&&(J=_e.RG16_SNORM_EXT)),x===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(J=n.RG8UI),Q===n.UNSIGNED_SHORT&&(J=n.RG16UI),Q===n.UNSIGNED_INT&&(J=n.RG32UI),Q===n.BYTE&&(J=n.RG8I),Q===n.SHORT&&(J=n.RG16I),Q===n.INT&&(J=n.RG32I)),x===n.RGB_INTEGER&&(Q===n.UNSIGNED_BYTE&&(J=n.RGB8UI),Q===n.UNSIGNED_SHORT&&(J=n.RGB16UI),Q===n.UNSIGNED_INT&&(J=n.RGB32UI),Q===n.BYTE&&(J=n.RGB8I),Q===n.SHORT&&(J=n.RGB16I),Q===n.INT&&(J=n.RGB32I)),x===n.RGBA_INTEGER&&(Q===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),Q===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),Q===n.UNSIGNED_INT&&(J=n.RGBA32UI),Q===n.BYTE&&(J=n.RGBA8I),Q===n.SHORT&&(J=n.RGBA16I),Q===n.INT&&(J=n.RGBA32I)),x===n.RGB&&(Q===n.UNSIGNED_SHORT&&_e&&(J=_e.RGB16_EXT),Q===n.SHORT&&_e&&(J=_e.RGB16_SNORM_EXT),Q===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),Q===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),x===n.RGBA){let ie=de?Cr:vt.getTransfer(ae);Q===n.FLOAT&&(J=n.RGBA32F),Q===n.HALF_FLOAT&&(J=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(J=ie===Rt?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT&&_e&&(J=_e.RGBA16_EXT),Q===n.SHORT&&_e&&(J=_e.RGBA16_SNORM_EXT),Q===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function P(w,x){let Q;return w?x===null||x===Yn||x===nr?Q=n.DEPTH24_STENCIL8:x===zn?Q=n.DEPTH32F_STENCIL8:x===tr&&(Q=n.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Yn||x===nr?Q=n.DEPTH_COMPONENT24:x===zn?Q=n.DEPTH_COMPONENT32F:x===tr&&(Q=n.DEPTH_COMPONENT16),Q}function E(w,x){return p(w)===!0||w.isFramebufferTexture&&w.minFilter!==en&&w.minFilter!==$t?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function U(w){let x=w.target;x.removeEventListener("dispose",U),C(x),x.isVideoTexture&&h.delete(x),x.isHTMLTexture&&u.delete(x)}function M(w){let x=w.target;x.removeEventListener("dispose",M),R(x)}function C(w){let x=i.get(w);if(x.__webglInit===void 0)return;let Q=w.source,te=m.get(Q);if(te){let ae=te[x.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&N(w),Object.keys(te).length===0&&m.delete(Q)}i.remove(w)}function N(w){let x=i.get(w);n.deleteTexture(x.__webglTexture);let Q=w.source,te=m.get(Q);delete te[x.__cacheKey],o.memory.textures--}function R(w){let x=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(x.__webglFramebuffer[te]))for(let ae=0;ae<x.__webglFramebuffer[te].length;ae++)n.deleteFramebuffer(x.__webglFramebuffer[te][ae]);else n.deleteFramebuffer(x.__webglFramebuffer[te]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[te])}else{if(Array.isArray(x.__webglFramebuffer))for(let te=0;te<x.__webglFramebuffer.length;te++)n.deleteFramebuffer(x.__webglFramebuffer[te]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let te=0;te<x.__webglColorRenderbuffer.length;te++)x.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[te]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let Q=w.textures;for(let te=0,ae=Q.length;te<ae;te++){let de=i.get(Q[te]);de.__webglTexture&&(n.deleteTexture(de.__webglTexture),o.memory.textures--),i.remove(Q[te])}i.remove(w)}let z=0;function I(){z=0}function V(){return z}function O(w){z=w}function k(){let w=z;return w>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),z+=1,w}function W(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function re(w,x){let Q=i.get(w);if(w.isVideoTexture&&nt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&Q.__version!==w.version){let te=w.image;if(te===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{ze(Q,w,x);return}}else w.isExternalTexture&&(Q.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+x)}function ce(w,x){let Q=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&Q.__version!==w.version){ze(Q,w,x);return}else w.isExternalTexture&&(Q.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+x)}function Se(w,x){let Q=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&Q.__version!==w.version){ze(Q,w,x);return}t.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+x)}function we(w,x){let Q=i.get(w);if(w.isCubeDepthTexture!==!0&&w.version>0&&Q.__version!==w.version){Ze(Q,w,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+x)}let Oe={[da]:n.REPEAT,[ni]:n.CLAMP_TO_EDGE,[pa]:n.MIRRORED_REPEAT},lt={[en]:n.NEAREST,[_f]:n.NEAREST_MIPMAP_NEAREST,[so]:n.NEAREST_MIPMAP_LINEAR,[$t]:n.LINEAR,[Qa]:n.LINEAR_MIPMAP_NEAREST,[Zi]:n.LINEAR_MIPMAP_LINEAR},St={[vf]:n.NEVER,[Af]:n.ALWAYS,[yf]:n.LESS,[Rl]:n.LEQUAL,[Sf]:n.EQUAL,[Il]:n.GEQUAL,[bf]:n.GREATER,[Tf]:n.NOTEQUAL};function $e(w,x){if(x.type===zn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===$t||x.magFilter===Qa||x.magFilter===so||x.magFilter===Zi||x.minFilter===$t||x.minFilter===Qa||x.minFilter===so||x.minFilter===Zi)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,Oe[x.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,Oe[x.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,Oe[x.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,lt[x.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,lt[x.minFilter]),x.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,St[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===en||x.minFilter!==so&&x.minFilter!==Zi||x.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function j(w,x){let Q=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",U));let te=x.source,ae=m.get(te);ae===void 0&&(ae={},m.set(te,ae));let de=W(x);if(de!==w.__cacheKey){ae[de]===void 0&&(ae[de]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),ae[de].usedTimes++;let _e=ae[w.__cacheKey];_e!==void 0&&(ae[w.__cacheKey].usedTimes--,_e.usedTimes===0&&N(x)),w.__cacheKey=de,w.__webglTexture=ae[de].texture}return Q}function ye(w,x,Q){return Math.floor(Math.floor(w/Q)/x)}function fe(w,x,Q,te){let de=w.updateRanges;if(de.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,Q,te,x.data);else{de.sort((Ue,xe)=>Ue.start-xe.start);let _e=0;for(let Ue=1;Ue<de.length;Ue++){let xe=de[_e],pe=de[Ue],st=xe.start+xe.count,dt=ye(pe.start,x.width,4),wt=ye(xe.start,x.width,4);pe.start<=st+1&&dt===wt&&ye(pe.start+pe.count-1,x.width,4)===dt?xe.count=Math.max(xe.count,pe.start+pe.count-xe.start):(++_e,de[_e]=pe)}de.length=_e+1;let J=t.getParameter(n.UNPACK_ROW_LENGTH),ie=t.getParameter(n.UNPACK_SKIP_PIXELS),Ie=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let Ue=0,xe=de.length;Ue<xe;Ue++){let pe=de[Ue],st=Math.floor(pe.start/4),dt=Math.ceil(pe.count/4),wt=st%x.width,B=Math.floor(st/x.width),me=dt,ee=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,wt),t.pixelStorei(n.UNPACK_SKIP_ROWS,B),t.texSubImage2D(n.TEXTURE_2D,0,wt,B,me,ee,Q,te,x.data)}w.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,J),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ie)}}function ze(w,x,Q){let te=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(te=n.TEXTURE_3D);let ae=j(w,x),de=x.source;t.bindTexture(te,w.__webglTexture,n.TEXTURE0+Q);let _e=i.get(de);if(de.version!==_e.__version||ae===!0){if(t.activeTexture(n.TEXTURE0+Q),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let ee=vt.getPrimaries(vt.workingColorSpace),De=x.colorSpace===Ai?null:vt.getPrimaries(x.colorSpace),Me=x.colorSpace===Ai||ee===De?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me)}t.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment);let ie=g(x.image,!1,s.maxTextureSize);ie=ue(x,ie);let Ie=r.convert(x.format,x.colorSpace),Ue=r.convert(x.type),xe=S(x.internalFormat,Ie,Ue,x.normalized,x.colorSpace,x.isVideoTexture);$e(te,x);let pe,st=x.mipmaps,dt=x.isVideoTexture!==!0,wt=_e.__version===void 0||ae===!0,B=de.dataReady,me=E(x,ie);if(x.isDepthTexture)xe=P(x.format===qi,x.type),wt&&(dt?t.texStorage2D(n.TEXTURE_2D,1,xe,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,xe,ie.width,ie.height,0,Ie,Ue,null));else if(x.isDataTexture)if(st.length>0){dt&&wt&&t.texStorage2D(n.TEXTURE_2D,me,xe,st[0].width,st[0].height);for(let ee=0,De=st.length;ee<De;ee++)pe=st[ee],dt?B&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,pe.width,pe.height,Ie,Ue,pe.data):t.texImage2D(n.TEXTURE_2D,ee,xe,pe.width,pe.height,0,Ie,Ue,pe.data);x.generateMipmaps=!1}else dt?(wt&&t.texStorage2D(n.TEXTURE_2D,me,xe,ie.width,ie.height),B&&fe(x,ie,Ie,Ue)):t.texImage2D(n.TEXTURE_2D,0,xe,ie.width,ie.height,0,Ie,Ue,ie.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){dt&&wt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,xe,st[0].width,st[0].height,ie.depth);for(let ee=0,De=st.length;ee<De;ee++)if(pe=st[ee],x.format!==Vn)if(Ie!==null)if(dt){if(B)if(x.layerUpdates.size>0){let Me=Sh(pe.width,pe.height,x.format,x.type);for(let le of x.layerUpdates){let He=pe.data.subarray(le*Me/pe.data.BYTES_PER_ELEMENT,(le+1)*Me/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,le,pe.width,pe.height,1,Ie,He)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,pe.width,pe.height,ie.depth,Ie,pe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ee,xe,pe.width,pe.height,ie.depth,0,pe.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?B&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,pe.width,pe.height,ie.depth,Ie,Ue,pe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ee,xe,pe.width,pe.height,ie.depth,0,Ie,Ue,pe.data)}else{dt&&wt&&t.texStorage2D(n.TEXTURE_2D,me,xe,st[0].width,st[0].height);for(let ee=0,De=st.length;ee<De;ee++)pe=st[ee],x.format!==Vn?Ie!==null?dt?B&&t.compressedTexSubImage2D(n.TEXTURE_2D,ee,0,0,pe.width,pe.height,Ie,pe.data):t.compressedTexImage2D(n.TEXTURE_2D,ee,xe,pe.width,pe.height,0,pe.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?B&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,pe.width,pe.height,Ie,Ue,pe.data):t.texImage2D(n.TEXTURE_2D,ee,xe,pe.width,pe.height,0,Ie,Ue,pe.data)}else if(x.isDataArrayTexture)if(dt){if(wt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,xe,ie.width,ie.height,ie.depth),B)if(x.layerUpdates.size>0){let ee=Sh(ie.width,ie.height,x.format,x.type);for(let De of x.layerUpdates){let Me=ie.data.subarray(De*ee/ie.data.BYTES_PER_ELEMENT,(De+1)*ee/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,De,ie.width,ie.height,1,Ie,Ue,Me)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,Ie,Ue,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,xe,ie.width,ie.height,ie.depth,0,Ie,Ue,ie.data);else if(x.isData3DTexture)dt?(wt&&t.texStorage3D(n.TEXTURE_3D,me,xe,ie.width,ie.height,ie.depth),B&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,Ie,Ue,ie.data)):t.texImage3D(n.TEXTURE_3D,0,xe,ie.width,ie.height,ie.depth,0,Ie,Ue,ie.data);else if(x.isFramebufferTexture){if(wt)if(dt)t.texStorage2D(n.TEXTURE_2D,me,xe,ie.width,ie.height);else{let ee=ie.width,De=ie.height;for(let Me=0;Me<me;Me++)t.texImage2D(n.TEXTURE_2D,Me,xe,ee,De,0,Ie,Ue,null),ee>>=1,De>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in n){let ee=n.canvas;if(ee.hasAttribute("layoutsubtree")||ee.setAttribute("layoutsubtree","true"),ie.parentNode!==ee){ee.appendChild(ie),u.add(x),ee.onpaint=ut=>{let Wt=ut.changedElements;for(let It of u)Wt.includes(It.image)&&(It.needsUpdate=!0)},ee.requestPaint();return}let De=0,Me=n.RGBA,le=n.RGBA,He=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,De,Me,le,He,ie),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(st.length>0){if(dt&&wt){let ee=Lt(st[0]);t.texStorage2D(n.TEXTURE_2D,me,xe,ee.width,ee.height)}for(let ee=0,De=st.length;ee<De;ee++)pe=st[ee],dt?B&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,Ie,Ue,pe):t.texImage2D(n.TEXTURE_2D,ee,xe,Ie,Ue,pe);x.generateMipmaps=!1}else if(dt){if(wt){let ee=Lt(ie);t.texStorage2D(n.TEXTURE_2D,me,xe,ee.width,ee.height)}B&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ie,Ue,ie)}else t.texImage2D(n.TEXTURE_2D,0,xe,Ie,Ue,ie);p(x)&&A(te),_e.__version=de.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function Ze(w,x,Q){if(x.image.length!==6)return;let te=j(w,x),ae=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+Q);let de=i.get(ae);if(ae.version!==de.__version||te===!0){t.activeTexture(n.TEXTURE0+Q);let _e=vt.getPrimaries(vt.workingColorSpace),J=x.colorSpace===Ai?null:vt.getPrimaries(x.colorSpace),ie=x.colorSpace===Ai||_e===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let Ie=x.isCompressedTexture||x.image[0].isCompressedTexture,Ue=x.image[0]&&x.image[0].isDataTexture,xe=[];for(let le=0;le<6;le++)!Ie&&!Ue?xe[le]=g(x.image[le],!0,s.maxCubemapSize):xe[le]=Ue?x.image[le].image:x.image[le],xe[le]=ue(x,xe[le]);let pe=xe[0],st=r.convert(x.format,x.colorSpace),dt=r.convert(x.type),wt=S(x.internalFormat,st,dt,x.normalized,x.colorSpace),B=x.isVideoTexture!==!0,me=de.__version===void 0||te===!0,ee=ae.dataReady,De=E(x,pe);$e(n.TEXTURE_CUBE_MAP,x);let Me;if(Ie){B&&me&&t.texStorage2D(n.TEXTURE_CUBE_MAP,De,wt,pe.width,pe.height);for(let le=0;le<6;le++){Me=xe[le].mipmaps;for(let He=0;He<Me.length;He++){let ut=Me[He];x.format!==Vn?st!==null?B?ee&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,He,0,0,ut.width,ut.height,st,ut.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,He,wt,ut.width,ut.height,0,ut.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,He,0,0,ut.width,ut.height,st,dt,ut.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,He,wt,ut.width,ut.height,0,st,dt,ut.data)}}}else{if(Me=x.mipmaps,B&&me){Me.length>0&&De++;let le=Lt(xe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,De,wt,le.width,le.height)}for(let le=0;le<6;le++)if(Ue){B?ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,xe[le].width,xe[le].height,st,dt,xe[le].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,wt,xe[le].width,xe[le].height,0,st,dt,xe[le].data);for(let He=0;He<Me.length;He++){let Wt=Me[He].image[le].image;B?ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,He+1,0,0,Wt.width,Wt.height,st,dt,Wt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,He+1,wt,Wt.width,Wt.height,0,st,dt,Wt.data)}}else{B?ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,st,dt,xe[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,wt,st,dt,xe[le]);for(let He=0;He<Me.length;He++){let ut=Me[He];B?ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,He+1,0,0,st,dt,ut.image[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,He+1,wt,st,dt,ut.image[le])}}}p(x)&&A(n.TEXTURE_CUBE_MAP),de.__version=ae.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function qe(w,x,Q,te,ae,de){let _e=r.convert(Q.format,Q.colorSpace),J=r.convert(Q.type),ie=S(Q.internalFormat,_e,J,Q.normalized,Q.colorSpace),Ie=i.get(x),Ue=i.get(Q);if(Ue.__renderTarget=x,!Ie.__hasExternalTextures){let xe=Math.max(1,x.width>>de),pe=Math.max(1,x.height>>de);ae===n.TEXTURE_3D||ae===n.TEXTURE_2D_ARRAY?t.texImage3D(ae,de,ie,xe,pe,x.depth,0,_e,J,null):t.texImage2D(ae,de,ie,xe,pe,0,_e,J,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),Ve(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,ae,Ue.__webglTexture,0,it(x)):(ae===n.TEXTURE_2D||ae>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,ae,Ue.__webglTexture,de),t.bindFramebuffer(n.FRAMEBUFFER,null)}function bt(w,x,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,w),x.depthBuffer){let te=x.depthTexture,ae=te&&te.isDepthTexture?te.type:null,de=P(x.stencilBuffer,ae),_e=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ve(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,it(x),de,x.width,x.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,it(x),de,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,de,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,w)}else{let te=x.textures;for(let ae=0;ae<te.length;ae++){let de=te[ae],_e=r.convert(de.format,de.colorSpace),J=r.convert(de.type),ie=S(de.internalFormat,_e,J,de.normalized,de.colorSpace);Ve(x)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,it(x),ie,x.width,x.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,it(x),ie,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,ie,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function je(w,x,Q){let te=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ae=i.get(x.depthTexture);if(ae.__renderTarget=x,(!ae.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),te){if(ae.__webglInit===void 0&&(ae.__webglInit=!0,x.depthTexture.addEventListener("dispose",U)),ae.__webglTexture===void 0){ae.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture),$e(n.TEXTURE_CUBE_MAP,x.depthTexture);let Ie=r.convert(x.depthTexture.format),Ue=r.convert(x.depthTexture.type),xe;x.depthTexture.format===ii?xe=n.DEPTH_COMPONENT24:x.depthTexture.format===qi&&(xe=n.DEPTH24_STENCIL8);for(let pe=0;pe<6;pe++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,xe,x.width,x.height,0,Ie,Ue,null)}}else re(x.depthTexture,0);let de=ae.__webglTexture,_e=it(x),J=te?n.TEXTURE_CUBE_MAP_POSITIVE_X+Q:n.TEXTURE_2D,ie=x.depthTexture.format===qi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(x.depthTexture.format===ii)Ve(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,J,de,0,_e):n.framebufferTexture2D(n.FRAMEBUFFER,ie,J,de,0);else if(x.depthTexture.format===qi)Ve(x)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,J,de,0,_e):n.framebufferTexture2D(n.FRAMEBUFFER,ie,J,de,0);else throw new Error("Unknown depthTexture format")}function se(w){let x=i.get(w),Q=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let te=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),te){let ae=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,te.removeEventListener("dispose",ae)};te.addEventListener("dispose",ae),x.__depthDisposeCallback=ae}x.__boundDepthTexture=te}if(w.depthTexture&&!x.__autoAllocateDepthBuffer)if(Q)for(let te=0;te<6;te++)je(x.__webglFramebuffer[te],w,te);else{let te=w.texture.mipmaps;te&&te.length>0?je(x.__webglFramebuffer[0],w,0):je(x.__webglFramebuffer,w,0)}else if(Q){x.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[te]),x.__webglDepthbuffer[te]===void 0)x.__webglDepthbuffer[te]=n.createRenderbuffer(),bt(x.__webglDepthbuffer[te],w,!1);else{let ae=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=x.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,de)}}else{let te=w.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),bt(x.__webglDepthbuffer,w,!1);else{let ae=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,de)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function he(w,x,Q){let te=i.get(w);x!==void 0&&qe(te.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&se(w)}function oe(w){let x=w.texture,Q=i.get(w),te=i.get(x);w.addEventListener("dispose",M);let ae=w.textures,de=w.isWebGLCubeRenderTarget===!0,_e=ae.length>1;if(_e||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=x.version,o.memory.textures++),de){Q.__webglFramebuffer=[];for(let J=0;J<6;J++)if(x.mipmaps&&x.mipmaps.length>0){Q.__webglFramebuffer[J]=[];for(let ie=0;ie<x.mipmaps.length;ie++)Q.__webglFramebuffer[J][ie]=n.createFramebuffer()}else Q.__webglFramebuffer[J]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){Q.__webglFramebuffer=[];for(let J=0;J<x.mipmaps.length;J++)Q.__webglFramebuffer[J]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(_e)for(let J=0,ie=ae.length;J<ie;J++){let Ie=i.get(ae[J]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=n.createTexture(),o.memory.textures++)}if(w.samples>0&&Ve(w)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let J=0;J<ae.length;J++){let ie=ae[J];Q.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[J]);let Ie=r.convert(ie.format,ie.colorSpace),Ue=r.convert(ie.type),xe=S(ie.internalFormat,Ie,Ue,ie.normalized,ie.colorSpace,w.isXRRenderTarget===!0),pe=it(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,xe,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,Q.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),bt(Q.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(de){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),$e(n.TEXTURE_CUBE_MAP,x);for(let J=0;J<6;J++)if(x.mipmaps&&x.mipmaps.length>0)for(let ie=0;ie<x.mipmaps.length;ie++)qe(Q.__webglFramebuffer[J][ie],w,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ie);else qe(Q.__webglFramebuffer[J],w,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);p(x)&&A(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let J=0,ie=ae.length;J<ie;J++){let Ie=ae[J],Ue=i.get(Ie),xe=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(xe=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(xe,Ue.__webglTexture),$e(xe,Ie),qe(Q.__webglFramebuffer,w,Ie,n.COLOR_ATTACHMENT0+J,xe,0),p(Ie)&&A(xe)}t.unbindTexture()}else{let J=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(J=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,te.__webglTexture),$e(J,x),x.mipmaps&&x.mipmaps.length>0)for(let ie=0;ie<x.mipmaps.length;ie++)qe(Q.__webglFramebuffer[ie],w,x,n.COLOR_ATTACHMENT0,J,ie);else qe(Q.__webglFramebuffer,w,x,n.COLOR_ATTACHMENT0,J,0);p(x)&&A(J),t.unbindTexture()}w.depthBuffer&&se(w)}function Le(w){let x=w.textures;for(let Q=0,te=x.length;Q<te;Q++){let ae=x[Q];if(p(ae)){let de=T(w),_e=i.get(ae).__webglTexture;t.bindTexture(de,_e),A(de),t.unbindTexture()}}}let be=[],tt=[];function F(w){if(w.samples>0){if(Ve(w)===!1){let x=w.textures,Q=w.width,te=w.height,ae=n.COLOR_BUFFER_BIT,de=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(w),J=x.length>1;if(J)for(let Ie=0;Ie<x.length;Ie++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer);let ie=w.texture.mipmaps;ie&&ie.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Ie=0;Ie<x.length;Ie++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ae|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ae|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[Ie]);let Ue=i.get(x[Ie]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ue,0)}n.blitFramebuffer(0,0,Q,te,0,0,Q,te,ae,n.NEAREST),l===!0&&(be.length=0,tt.length=0,be.push(n.COLOR_ATTACHMENT0+Ie),w.depthBuffer&&w.resolveDepthBuffer===!1&&(be.push(de),tt.push(de),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,tt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let Ie=0;Ie<x.length;Ie++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,_e.__webglColorRenderbuffer[Ie]);let Ue=i.get(x[Ie]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,Ue,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let x=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function it(w){return Math.min(s.maxSamples,w.samples)}function Ve(w){let x=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function nt(w){let x=o.render.frame;h.get(w)!==x&&(h.set(w,x),w.update())}function ue(w,x){let Q=w.colorSpace,te=w.format,ae=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||Q!==Er&&Q!==Ai&&(vt.getTransfer(Q)===Rt?(te!==Vn||ae!==yn)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",Q)),x}function Lt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=I,this.getTextureUnits=V,this.setTextureUnits=O,this.setTexture2D=re,this.setTexture2DArray=ce,this.setTexture3D=Se,this.setTextureCube=we,this.rebindTextures=he,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=Le,this.updateMultisampleRenderTarget=F,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=qe,this.useMultisampledRTT=Ve,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function fx(n,e){function t(i,s=Ai){let r,o=vt.getTransfer(s);if(i===yn)return n.UNSIGNED_BYTE;if(i===Za)return n.UNSIGNED_SHORT_4_4_4_4;if(i===qa)return n.UNSIGNED_SHORT_5_5_5_1;if(i===fh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===dh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===hh)return n.BYTE;if(i===uh)return n.SHORT;if(i===tr)return n.UNSIGNED_SHORT;if(i===Xa)return n.INT;if(i===Yn)return n.UNSIGNED_INT;if(i===zn)return n.FLOAT;if(i===ci)return n.HALF_FLOAT;if(i===ph)return n.ALPHA;if(i===mh)return n.RGB;if(i===Vn)return n.RGBA;if(i===ii)return n.DEPTH_COMPONENT;if(i===qi)return n.DEPTH_STENCIL;if(i===Ya)return n.RED;if(i===$a)return n.RED_INTEGER;if(i===Yi)return n.RG;if(i===Ja)return n.RG_INTEGER;if(i===Ka)return n.RGBA_INTEGER;if(i===ro||i===oo||i===ao||i===lo)if(o===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ja||i===el||i===tl||i===nl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===el)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===il||i===sl||i===rl||i===ol||i===al||i===co||i===ll)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===il||i===sl)return o===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===rl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ol)return r.COMPRESSED_R11_EAC;if(i===al)return r.COMPRESSED_SIGNED_R11_EAC;if(i===co)return r.COMPRESSED_RG11_EAC;if(i===ll)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===cl||i===hl||i===ul||i===fl||i===dl||i===pl||i===ml||i===gl||i===_l||i===xl||i===Ml||i===vl||i===yl||i===Sl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===cl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===hl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ul)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===dl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===pl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ml)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_l)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ml)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sl)return o===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bl||i===Tl||i===Al)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===bl)return o===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Al)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wl||i===El||i===ho||i===Cl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===wl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===El)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===nr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var dx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,px=`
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

}`,Fh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Vr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Rn({vertexShader:dx,fragmentShader:px,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Zt(new Ti(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oh=class extends si{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,m=null,_=null,b=typeof XRWebGLBinding<"u",g=new Fh,p={},A=t.getContextAttributes(),T=null,S=null,P=[],E=[],U=new Ce,M=null,C=new ln;C.viewport=new Gt;let N=new ln;N.viewport=new Gt;let R=[C,N],z=new Ga,I=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ye=P[j];return ye===void 0&&(ye=new Zs,P[j]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(j){let ye=P[j];return ye===void 0&&(ye=new Zs,P[j]=ye),ye.getGripSpace()},this.getHand=function(j){let ye=P[j];return ye===void 0&&(ye=new Zs,P[j]=ye),ye.getHandSpace()};function O(j){let ye=E.indexOf(j.inputSource);if(ye===-1)return;let fe=P[ye];fe!==void 0&&(fe.update(j.inputSource,j.frame,c||o),fe.dispatchEvent({type:j.type,data:j.inputSource}))}function k(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",W);for(let j=0;j<P.length;j++){let ye=E[j];ye!==null&&(E[j]=null,P[j].disconnect(ye))}I=null,V=null,g.reset();for(let j in p)delete p[j];e.setRenderTarget(T),m=null,f=null,u=null,s=null,S=null,$e.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(U.width,U.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",k),s.addEventListener("inputsourceschange",W),A.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(U),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,ze=null,Ze=null;A.depth&&(Ze=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=A.stencil?qi:ii,ze=A.stencil?nr:Yn);let qe={colorFormat:t.RGBA8,depthFormat:Ze,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(qe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Cn(f.textureWidth,f.textureHeight,{format:Vn,type:yn,depthTexture:new bi(f.textureWidth,f.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let fe={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new Cn(m.framebufferWidth,m.framebufferHeight,{format:Vn,type:yn,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),$e.setContext(s),$e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W(j){for(let ye=0;ye<j.removed.length;ye++){let fe=j.removed[ye],ze=E.indexOf(fe);ze>=0&&(E[ze]=null,P[ze].disconnect(fe))}for(let ye=0;ye<j.added.length;ye++){let fe=j.added[ye],ze=E.indexOf(fe);if(ze===-1){for(let qe=0;qe<P.length;qe++)if(qe>=E.length){E.push(fe),ze=qe;break}else if(E[qe]===null){E[qe]=fe,ze=qe;break}if(ze===-1)break}let Ze=P[ze];Ze&&Ze.connect(fe)}}let re=new G,ce=new G;function Se(j,ye,fe){re.setFromMatrixPosition(ye.matrixWorld),ce.setFromMatrixPosition(fe.matrixWorld);let ze=re.distanceTo(ce),Ze=ye.projectionMatrix.elements,qe=fe.projectionMatrix.elements,bt=Ze[14]/(Ze[10]-1),je=Ze[14]/(Ze[10]+1),se=(Ze[9]+1)/Ze[5],he=(Ze[9]-1)/Ze[5],oe=(Ze[8]-1)/Ze[0],Le=(qe[8]+1)/qe[0],be=bt*oe,tt=bt*Le,F=ze/(-oe+Le),it=F*-oe;if(ye.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(it),j.translateZ(F),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Ze[10]===-1)j.projectionMatrix.copy(ye.projectionMatrix),j.projectionMatrixInverse.copy(ye.projectionMatrixInverse);else{let Ve=bt+F,nt=je+F,ue=be-it,Lt=tt+(ze-it),w=se*je/nt*Ve,x=he*je/nt*Ve;j.projectionMatrix.makePerspective(ue,Lt,w,x,Ve,nt),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function we(j,ye){ye===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ye.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ye=j.near,fe=j.far;g.texture!==null&&(g.depthNear>0&&(ye=g.depthNear),g.depthFar>0&&(fe=g.depthFar)),z.near=N.near=C.near=ye,z.far=N.far=C.far=fe,(I!==z.near||V!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),I=z.near,V=z.far),z.layers.mask=j.layers.mask|6,C.layers.mask=z.layers.mask&-5,N.layers.mask=z.layers.mask&-3;let ze=j.parent,Ze=z.cameras;we(z,ze);for(let qe=0;qe<Ze.length;qe++)we(Ze[qe],ze);Ze.length===2?Se(z,C,N):z.projectionMatrix.copy(C.projectionMatrix),Oe(j,z,ze)};function Oe(j,ye,fe){fe===null?j.matrix.copy(ye.matrixWorld):(j.matrix.copy(fe.matrixWorld),j.matrix.invert(),j.matrix.multiply(ye.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ye.projectionMatrix),j.projectionMatrixInverse.copy(ye.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=_a*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(j){return p[j]};let lt=null;function St(j,ye){if(h=ye.getViewerPose(c||o),_=ye,h!==null){let fe=h.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let ze=!1;fe.length!==z.cameras.length&&(z.cameras.length=0,ze=!0);for(let je=0;je<fe.length;je++){let se=fe[je],he=null;if(m!==null)he=m.getViewport(se);else{let Le=u.getViewSubImage(f,se);he=Le.viewport,je===0&&(e.setRenderTargetTextures(S,Le.colorTexture,Le.depthStencilTexture),e.setRenderTarget(S))}let oe=R[je];oe===void 0&&(oe=new ln,oe.layers.enable(je),oe.viewport=new Gt,R[je]=oe),oe.matrix.fromArray(se.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(se.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(he.x,he.y,he.width,he.height),je===0&&(z.matrix.copy(oe.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),ze===!0&&z.cameras.push(oe)}let Ze=s.enabledFeatures;if(Ze&&Ze.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){u=i.getBinding();let je=u.getDepthInformation(fe[0]);je&&je.isValid&&je.texture&&g.init(je,s.renderState)}if(Ze&&Ze.includes("camera-access")&&b){e.state.unbindTexture(),u=i.getBinding();for(let je=0;je<fe.length;je++){let se=fe[je].camera;if(se){let he=p[se];he||(he=new Vr,p[se]=he);let oe=u.getCameraImage(se);he.sourceTexture=oe}}}}for(let fe=0;fe<P.length;fe++){let ze=E[fe],Ze=P[fe];ze!==null&&Ze!==void 0&&Ze.update(ze,ye,c||o)}lt&&lt(j,ye),ye.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ye}),_=null}let $e=new rd;$e.setAnimationLoop(St),this.setAnimationLoop=function(j){lt=j},this.dispose=function(){}}},mx=new Ft,ud=new rt;ud.set(-1,0,0,0,1,0,0,0,1);function gx(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Mh(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,A,T,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&m(g,p,S)):p.isMeshMatcapMaterial?(r(g,p),_(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),b(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,A,T):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===pn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===pn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let A=e.get(p),T=A.envMap,S=A.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(mx.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ud),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,A,T){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*A,g.scale.value=T*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,A){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=A.texture,g.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,p){p.matcap&&(g.matcap.value=p.matcap)}function b(g,p){let A=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(A.matrixWorld),g.nearDistance.value=A.shadow.camera.near,g.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function _x(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,T){let S=T.program;i.uniformBlockBinding(A,S)}function c(A,T){let S=s[A.id];S===void 0&&(_(A),S=h(A),s[A.id]=S,A.addEventListener("dispose",g));let P=T.program;i.updateUBOMapping(A,P);let E=e.render.frame;r[A.id]!==E&&(f(A),r[A.id]=E)}function h(A){let T=u();A.__bindingPointIndex=T;let S=n.createBuffer(),P=A.__size,E=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,P,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,T,S),S}function u(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return Je("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(A){let T=s[A.id],S=A.uniforms,P=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let E=0,U=S.length;E<U;E++){let M=Array.isArray(S[E])?S[E]:[S[E]];for(let C=0,N=M.length;C<N;C++){let R=M[C];if(m(R,E,C,P)===!0){let z=R.__offset,I=Array.isArray(R.value)?R.value:[R.value],V=0;for(let O=0;O<I.length;O++){let k=I[O],W=b(k);typeof k=="number"||typeof k=="boolean"?(R.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,z+V,R.__data)):k.isMatrix3?(R.__data[0]=k.elements[0],R.__data[1]=k.elements[1],R.__data[2]=k.elements[2],R.__data[3]=0,R.__data[4]=k.elements[3],R.__data[5]=k.elements[4],R.__data[6]=k.elements[5],R.__data[7]=0,R.__data[8]=k.elements[6],R.__data[9]=k.elements[7],R.__data[10]=k.elements[8],R.__data[11]=0):ArrayBuffer.isView(k)?R.__data.set(new k.constructor(k.buffer,k.byteOffset,R.__data.length)):(k.toArray(R.__data,V),V+=W.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(A,T,S,P){let E=A.value,U=T+"_"+S;if(P[U]===void 0)return typeof E=="number"||typeof E=="boolean"?P[U]=E:ArrayBuffer.isView(E)?P[U]=E.slice():P[U]=E.clone(),!0;{let M=P[U];if(typeof E=="number"||typeof E=="boolean"){if(M!==E)return P[U]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(M.equals(E)===!1)return M.copy(E),!0}}return!1}function _(A){let T=A.uniforms,S=0,P=16;for(let U=0,M=T.length;U<M;U++){let C=Array.isArray(T[U])?T[U]:[T[U]];for(let N=0,R=C.length;N<R;N++){let z=C[N],I=Array.isArray(z.value)?z.value:[z.value];for(let V=0,O=I.length;V<O;V++){let k=I[V],W=b(k),re=S%P,ce=re%W.boundary,Se=re+ce;S+=ce,Se!==0&&P-Se<W.storage&&(S+=P-Se),z.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=S,S+=W.storage}}}let E=S%P;return E>0&&(S+=P-E),A.__size=S,A.__cache={},this}function b(A){let T={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(T.boundary=4,T.storage=4):A.isVector2?(T.boundary=8,T.storage=8):A.isVector3||A.isColor?(T.boundary=16,T.storage=12):A.isVector4?(T.boundary=16,T.storage=16):A.isMatrix3?(T.boundary=48,T.storage=48):A.isMatrix4?(T.boundary=64,T.storage=64):A.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(T.boundary=16,T.storage=A.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",A),T}function g(A){let T=A.target;T.removeEventListener("dispose",g);let S=o.indexOf(T.__bindingPointIndex);o.splice(S,1),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let A in s)n.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var xx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hi=null;function Mx(){return hi===null&&(hi=new Ur(xx,16,16,Yi,ci),hi.name="DFG_LUT",hi.minFilter=$t,hi.magFilter=$t,hi.wrapS=ni,hi.wrapT=ni,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}var Fl=class{constructor(e={}){let{canvas:t=wf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:m=yn}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=o;let b=m,g=new Set([Ka,Ja,$a]),p=new Set([yn,Yn,tr,nr,Za,qa]),A=new Uint32Array(4),T=new Int32Array(4),S=new G,P=null,E=null,U=[],M=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,R=!1,z=null;this._outputColorSpace=un;let I=0,V=0,O=null,k=-1,W=null,re=new Gt,ce=new Gt,Se=null,we=new Tt(0),Oe=0,lt=t.width,St=t.height,$e=1,j=null,ye=null,fe=new Gt(0,0,lt,St),ze=new Gt(0,0,lt,St),Ze=!1,qe=new qs,bt=!1,je=!1,se=new Ft,he=new G,oe=new Gt,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function tt(){return O===null?$e:1}let F=i;function it(y,H){return t.getContext(y,H)}try{let y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"184"}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",ut,!1),F===null){let H="webgl2";if(F=it(H,y),F===null)throw it(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw Je("WebGLRenderer: "+y.message),y}let Ve,nt,ue,Lt,w,x,Q,te,ae,de,_e,J,ie,Ie,Ue,xe,pe,st,dt,wt,B,me,ee;function De(){Ve=new wg(F),Ve.init(),B=new fx(F,Ve),nt=new xg(F,Ve,e,B),ue=new hx(F,Ve),nt.reversedDepthBuffer&&f&&ue.buffers.depth.setReversed(!0),Lt=new Lg(F),w=new $_,x=new ux(F,Ve,ue,w,nt,B,Lt),Q=new Ag(N),te=new Dm(F),me=new gg(F,te),ae=new Eg(F,te,Lt,me),de=new Ig(F,ae,te,me,Lt),st=new Rg(F,nt,x),Ue=new Mg(w),_e=new Y_(N,Q,Ve,nt,me,Ue),J=new gx(N,w),ie=new K_,Ie=new sx(Ve),pe=new mg(N,Q,ue,de,_,l),xe=new cx(N,de,nt),ee=new _x(F,Lt,nt,ue),dt=new _g(F,Ve,Lt),wt=new Cg(F,Ve,Lt),Lt.programs=_e.programs,N.capabilities=nt,N.extensions=Ve,N.properties=w,N.renderLists=ie,N.shadowMap=xe,N.state=ue,N.info=Lt}De(),b!==yn&&(C=new Dg(b,t.width,t.height,s,r));let Me=new Oh(N,F);this.xr=Me,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let y=Ve.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Ve.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return $e},this.setPixelRatio=function(y){y!==void 0&&($e=y,this.setSize(lt,St,!1))},this.getSize=function(y){return y.set(lt,St)},this.setSize=function(y,H,Y=!0){if(Me.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}lt=y,St=H,t.width=Math.floor(y*$e),t.height=Math.floor(H*$e),Y===!0&&(t.style.width=y+"px",t.style.height=H+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,y,H)},this.getDrawingBufferSize=function(y){return y.set(lt*$e,St*$e).floor()},this.setDrawingBufferSize=function(y,H,Y){lt=y,St=H,$e=Y,t.width=Math.floor(y*Y),t.height=Math.floor(H*Y),this.setViewport(0,0,y,H)},this.setEffects=function(y){if(b===yn){Je("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let H=0;H<y.length;H++)if(y[H].isOutputPass===!0){Ke("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(re)},this.getViewport=function(y){return y.copy(fe)},this.setViewport=function(y,H,Y,X){y.isVector4?fe.set(y.x,y.y,y.z,y.w):fe.set(y,H,Y,X),ue.viewport(re.copy(fe).multiplyScalar($e).round())},this.getScissor=function(y){return y.copy(ze)},this.setScissor=function(y,H,Y,X){y.isVector4?ze.set(y.x,y.y,y.z,y.w):ze.set(y,H,Y,X),ue.scissor(ce.copy(ze).multiplyScalar($e).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(y){ue.setScissorTest(Ze=y)},this.setOpaqueSort=function(y){j=y},this.setTransparentSort=function(y){ye=y},this.getClearColor=function(y){return y.copy(pe.getClearColor())},this.setClearColor=function(){pe.setClearColor(...arguments)},this.getClearAlpha=function(){return pe.getClearAlpha()},this.setClearAlpha=function(){pe.setClearAlpha(...arguments)},this.clear=function(y=!0,H=!0,Y=!0){let X=0;if(y){let Z=!1;if(O!==null){let Re=O.texture.format;Z=g.has(Re)}if(Z){let Re=O.texture.type,Fe=p.has(Re),Ee=pe.getClearColor(),ke=pe.getClearAlpha(),We=Ee.r,ft=Ee.g,xt=Ee.b;Fe?(A[0]=We,A[1]=ft,A[2]=xt,A[3]=ke,F.clearBufferuiv(F.COLOR,0,A)):(T[0]=We,T[1]=ft,T[2]=xt,T[3]=ke,F.clearBufferiv(F.COLOR,0,T))}else X|=F.COLOR_BUFFER_BIT}H&&(X|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(X|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&F.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),z=y},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",ut,!1),pe.dispose(),ie.dispose(),Ie.dispose(),w.dispose(),Q.dispose(),de.dispose(),me.dispose(),ee.dispose(),_e.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",nu),Me.removeEventListener("sessionend",iu),is.stop()};function le(y){y.preventDefault(),_h("WebGLRenderer: Context Lost."),R=!0}function He(){_h("WebGLRenderer: Context Restored."),R=!1;let y=Lt.autoReset,H=xe.enabled,Y=xe.autoUpdate,X=xe.needsUpdate,Z=xe.type;De(),Lt.autoReset=y,xe.enabled=H,xe.autoUpdate=Y,xe.needsUpdate=X,xe.type=Z}function ut(y){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Wt(y){let H=y.target;H.removeEventListener("dispose",Wt),It(H)}function It(y){pi(y),w.remove(y)}function pi(y){let H=w.get(y).programs;H!==void 0&&(H.forEach(function(Y){_e.releaseProgram(Y)}),y.isShaderMaterial&&_e.releaseShaderCache(y))}this.renderBufferDirect=function(y,H,Y,X,Z,Re){H===null&&(H=Le);let Fe=Z.isMesh&&Z.matrixWorld.determinant()<0,Ee=Mp(y,H,Y,X,Z);ue.setMaterial(X,Fe);let ke=Y.index,We=1;if(X.wireframe===!0){if(ke=ae.getWireframeAttribute(Y),ke===void 0)return;We=2}let ft=Y.drawRange,xt=Y.attributes.position,Qe=ft.start*We,Pt=(ft.start+ft.count)*We;Re!==null&&(Qe=Math.max(Qe,Re.start*We),Pt=Math.min(Pt,(Re.start+Re.count)*We)),ke!==null?(Qe=Math.max(Qe,0),Pt=Math.min(Pt,ke.count)):xt!=null&&(Qe=Math.max(Qe,0),Pt=Math.min(Pt,xt.count));let Qt=Pt-Qe;if(Qt<0||Qt===1/0)return;me.setup(Z,X,Ee,Y,ke);let Ht,Nt=dt;if(ke!==null&&(Ht=te.get(ke),Nt=wt,Nt.setIndex(Ht)),Z.isMesh)X.wireframe===!0?(ue.setLineWidth(X.wireframeLinewidth*tt()),Nt.setMode(F.LINES)):Nt.setMode(F.TRIANGLES);else if(Z.isLine){let rn=X.linewidth;rn===void 0&&(rn=1),ue.setLineWidth(rn*tt()),Z.isLineSegments?Nt.setMode(F.LINES):Z.isLineLoop?Nt.setMode(F.LINE_LOOP):Nt.setMode(F.LINE_STRIP)}else Z.isPoints?Nt.setMode(F.POINTS):Z.isSprite&&Nt.setMode(F.TRIANGLES);if(Z.isBatchedMesh)if(Ve.get("WEBGL_multi_draw"))Nt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let rn=Z._multiDrawStarts,Ne=Z._multiDrawCounts,An=Z._multiDrawCount,At=ke?te.get(ke).bytesPerElement:1,Un=w.get(X).currentProgram.getUniforms();for(let jn=0;jn<An;jn++)Un.setValue(F,"_gl_DrawID",jn),Nt.render(rn[jn]/At,Ne[jn])}else if(Z.isInstancedMesh)Nt.renderInstances(Qe,Qt,Z.count);else if(Y.isInstancedBufferGeometry){let rn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ne=Math.min(Y.instanceCount,rn);Nt.renderInstances(Qe,Qt,Ne)}else Nt.render(Qe,Qt)};function Kn(y,H,Y){y.transparent===!0&&y.side===vn&&y.forceSinglePass===!1?(y.side=pn,y.needsUpdate=!0,Io(y,H,Y),y.side=yi,y.needsUpdate=!0,Io(y,H,Y),y.side=vn):Io(y,H,Y)}this.compile=function(y,H,Y=null){Y===null&&(Y=y),E=Ie.get(Y),E.init(H),M.push(E),Y.traverseVisible(function(Z){Z.isLight&&Z.layers.test(H.layers)&&(E.pushLight(Z),Z.castShadow&&E.pushShadow(Z))}),y!==Y&&y.traverseVisible(function(Z){Z.isLight&&Z.layers.test(H.layers)&&(E.pushLight(Z),Z.castShadow&&E.pushShadow(Z))}),E.setupLights();let X=new Set;return y.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Re=Z.material;if(Re)if(Array.isArray(Re))for(let Fe=0;Fe<Re.length;Fe++){let Ee=Re[Fe];Kn(Ee,Y,Z),X.add(Ee)}else Kn(Re,Y,Z),X.add(Re)}),E=M.pop(),X},this.compileAsync=function(y,H,Y=null){let X=this.compile(y,H,Y);return new Promise(Z=>{function Re(){if(X.forEach(function(Fe){w.get(Fe).currentProgram.isReady()&&X.delete(Fe)}),X.size===0){Z(y);return}setTimeout(Re,10)}Ve.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let rc=null;function _p(y){rc&&rc(y)}function nu(){is.stop()}function iu(){is.start()}let is=new rd;is.setAnimationLoop(_p),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(y){rc=y,Me.setAnimationLoop(y),y===null?is.stop():is.start()},Me.addEventListener("sessionstart",nu),Me.addEventListener("sessionend",iu),this.render=function(y,H){if(H!==void 0&&H.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;z!==null&&z.renderStart(y,H);let Y=Me.enabled===!0&&Me.isPresenting===!0,X=C!==null&&(O===null||Y)&&C.begin(N,O);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(H),H=Me.getCamera()),y.isScene===!0&&y.onBeforeRender(N,y,H,O),E=Ie.get(y,M.length),E.init(H),E.state.textureUnits=x.getTextureUnits(),M.push(E),se.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),qe.setFromProjectionMatrix(se,Zn,H.reversedDepth),je=this.localClippingEnabled,bt=Ue.init(this.clippingPlanes,je),P=ie.get(y,U.length),P.init(),U.push(P),Me.enabled===!0&&Me.isPresenting===!0){let Fe=N.xr.getDepthSensingMesh();Fe!==null&&oc(Fe,H,-1/0,N.sortObjects)}oc(y,H,0,N.sortObjects),P.finish(),N.sortObjects===!0&&P.sort(j,ye),be=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,be&&pe.addToRenderList(P,y),this.info.render.frame++,bt===!0&&Ue.beginShadows();let Z=E.state.shadowsArray;if(xe.render(Z,y,H),bt===!0&&Ue.endShadows(),this.info.autoReset===!0&&this.info.reset(),(X&&C.hasRenderPass())===!1){let Fe=P.opaque,Ee=P.transmissive;if(E.setupLights(),H.isArrayCamera){let ke=H.cameras;if(Ee.length>0)for(let We=0,ft=ke.length;We<ft;We++){let xt=ke[We];ru(Fe,Ee,y,xt)}be&&pe.render(y);for(let We=0,ft=ke.length;We<ft;We++){let xt=ke[We];su(P,y,xt,xt.viewport)}}else Ee.length>0&&ru(Fe,Ee,y,H),be&&pe.render(y),su(P,y,H)}O!==null&&V===0&&(x.updateMultisampleRenderTarget(O),x.updateRenderTargetMipmap(O)),X&&C.end(N),y.isScene===!0&&y.onAfterRender(N,y,H),me.resetDefaultState(),k=-1,W=null,M.pop(),M.length>0?(E=M[M.length-1],x.setTextureUnits(E.state.textureUnits),bt===!0&&Ue.setGlobalState(N.clippingPlanes,E.state.camera)):E=null,U.pop(),U.length>0?P=U[U.length-1]:P=null,z!==null&&z.renderEnd()};function oc(y,H,Y,X){if(y.visible===!1)return;if(y.layers.test(H.layers)){if(y.isGroup)Y=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(H);else if(y.isLightProbeGrid)E.pushLightProbeGrid(y);else if(y.isLight)E.pushLight(y),y.castShadow&&E.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||qe.intersectsSprite(y)){X&&oe.setFromMatrixPosition(y.matrixWorld).applyMatrix4(se);let Fe=de.update(y),Ee=y.material;Ee.visible&&P.push(y,Fe,Ee,Y,oe.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||qe.intersectsObject(y))){let Fe=de.update(y),Ee=y.material;if(X&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),oe.copy(y.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),oe.copy(Fe.boundingSphere.center)),oe.applyMatrix4(y.matrixWorld).applyMatrix4(se)),Array.isArray(Ee)){let ke=Fe.groups;for(let We=0,ft=ke.length;We<ft;We++){let xt=ke[We],Qe=Ee[xt.materialIndex];Qe&&Qe.visible&&P.push(y,Fe,Qe,Y,oe.z,xt)}}else Ee.visible&&P.push(y,Fe,Ee,Y,oe.z,null)}}let Re=y.children;for(let Fe=0,Ee=Re.length;Fe<Ee;Fe++)oc(Re[Fe],H,Y,X)}function su(y,H,Y,X){let{opaque:Z,transmissive:Re,transparent:Fe}=y;E.setupLightsView(Y),bt===!0&&Ue.setGlobalState(N.clippingPlanes,Y),X&&ue.viewport(re.copy(X)),Z.length>0&&Ro(Z,H,Y),Re.length>0&&Ro(Re,H,Y),Fe.length>0&&Ro(Fe,H,Y),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function ru(y,H,Y,X){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[X.id]===void 0){let Qe=Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[X.id]=new Cn(1,1,{generateMipmaps:!0,type:Qe?ci:yn,minFilter:Zi,samples:Math.max(4,nt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:vt.workingColorSpace})}let Re=E.state.transmissionRenderTarget[X.id],Fe=X.viewport||re;Re.setSize(Fe.z*N.transmissionResolutionScale,Fe.w*N.transmissionResolutionScale);let Ee=N.getRenderTarget(),ke=N.getActiveCubeFace(),We=N.getActiveMipmapLevel();N.setRenderTarget(Re),N.getClearColor(we),Oe=N.getClearAlpha(),Oe<1&&N.setClearColor(16777215,.5),N.clear(),be&&pe.render(Y);let ft=N.toneMapping;N.toneMapping=qn;let xt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),E.setupLightsView(X),bt===!0&&Ue.setGlobalState(N.clippingPlanes,X),Ro(y,Y,X),x.updateMultisampleRenderTarget(Re),x.updateRenderTargetMipmap(Re),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let Pt=0,Qt=H.length;Pt<Qt;Pt++){let Ht=H[Pt],{object:Nt,geometry:rn,material:Ne,group:An}=Ht;if(Ne.side===vn&&Nt.layers.test(X.layers)){let At=Ne.side;Ne.side=pn,Ne.needsUpdate=!0,ou(Nt,Y,X,rn,Ne,An),Ne.side=At,Ne.needsUpdate=!0,Qe=!0}}Qe===!0&&(x.updateMultisampleRenderTarget(Re),x.updateRenderTargetMipmap(Re))}N.setRenderTarget(Ee,ke,We),N.setClearColor(we,Oe),xt!==void 0&&(X.viewport=xt),N.toneMapping=ft}function Ro(y,H,Y){let X=H.isScene===!0?H.overrideMaterial:null;for(let Z=0,Re=y.length;Z<Re;Z++){let Fe=y[Z],{object:Ee,geometry:ke,group:We}=Fe,ft=Fe.material;ft.allowOverride===!0&&X!==null&&(ft=X),Ee.layers.test(Y.layers)&&ou(Ee,H,Y,ke,ft,We)}}function ou(y,H,Y,X,Z,Re){y.onBeforeRender(N,H,Y,X,Z,Re),y.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),Z.onBeforeRender(N,H,Y,X,y,Re),Z.transparent===!0&&Z.side===vn&&Z.forceSinglePass===!1?(Z.side=pn,Z.needsUpdate=!0,N.renderBufferDirect(Y,H,X,Z,y,Re),Z.side=yi,Z.needsUpdate=!0,N.renderBufferDirect(Y,H,X,Z,y,Re),Z.side=vn):N.renderBufferDirect(Y,H,X,Z,y,Re),y.onAfterRender(N,H,Y,X,Z,Re)}function Io(y,H,Y){H.isScene!==!0&&(H=Le);let X=w.get(y),Z=E.state.lights,Re=E.state.shadowsArray,Fe=Z.state.version,Ee=_e.getParameters(y,Z.state,Re,H,Y,E.state.lightProbeGridArray),ke=_e.getProgramCacheKey(Ee),We=X.programs;X.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?H.environment:null,X.fog=H.fog;let ft=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;X.envMap=Q.get(y.envMap||X.environment,ft),X.envMapRotation=X.environment!==null&&y.envMap===null?H.environmentRotation:y.envMapRotation,We===void 0&&(y.addEventListener("dispose",Wt),We=new Map,X.programs=We);let xt=We.get(ke);if(xt!==void 0){if(X.currentProgram===xt&&X.lightsStateVersion===Fe)return lu(y,Ee),xt}else Ee.uniforms=_e.getUniforms(y),z!==null&&y.isNodeMaterial&&z.build(y,Y,Ee),y.onBeforeCompile(Ee,N),xt=_e.acquireProgram(Ee,ke),We.set(ke,xt),X.uniforms=Ee.uniforms;let Qe=X.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Qe.clippingPlanes=Ue.uniform),lu(y,Ee),X.needsLights=yp(y),X.lightsStateVersion=Fe,X.needsLights&&(Qe.ambientLightColor.value=Z.state.ambient,Qe.lightProbe.value=Z.state.probe,Qe.directionalLights.value=Z.state.directional,Qe.directionalLightShadows.value=Z.state.directionalShadow,Qe.spotLights.value=Z.state.spot,Qe.spotLightShadows.value=Z.state.spotShadow,Qe.rectAreaLights.value=Z.state.rectArea,Qe.ltc_1.value=Z.state.rectAreaLTC1,Qe.ltc_2.value=Z.state.rectAreaLTC2,Qe.pointLights.value=Z.state.point,Qe.pointLightShadows.value=Z.state.pointShadow,Qe.hemisphereLights.value=Z.state.hemi,Qe.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Qe.spotLightMatrix.value=Z.state.spotLightMatrix,Qe.spotLightMap.value=Z.state.spotLightMap,Qe.pointShadowMatrix.value=Z.state.pointShadowMatrix),X.lightProbeGrid=E.state.lightProbeGridArray.length>0,X.currentProgram=xt,X.uniformsList=null,xt}function au(y){if(y.uniformsList===null){let H=y.currentProgram.getUniforms();y.uniformsList=rr.seqWithValue(H.seq,y.uniforms)}return y.uniformsList}function lu(y,H){let Y=w.get(y);Y.outputColorSpace=H.outputColorSpace,Y.batching=H.batching,Y.batchingColor=H.batchingColor,Y.instancing=H.instancing,Y.instancingColor=H.instancingColor,Y.instancingMorph=H.instancingMorph,Y.skinning=H.skinning,Y.morphTargets=H.morphTargets,Y.morphNormals=H.morphNormals,Y.morphColors=H.morphColors,Y.morphTargetsCount=H.morphTargetsCount,Y.numClippingPlanes=H.numClippingPlanes,Y.numIntersection=H.numClipIntersection,Y.vertexAlphas=H.vertexAlphas,Y.vertexTangents=H.vertexTangents,Y.toneMapping=H.toneMapping}function xp(y,H){if(y.length===0)return null;if(y.length===1)return y[0].texture!==null?y[0]:null;S.setFromMatrixPosition(H.matrixWorld);for(let Y=0,X=y.length;Y<X;Y++){let Z=y[Y];if(Z.texture!==null&&Z.boundingBox.containsPoint(S))return Z}return null}function Mp(y,H,Y,X,Z){H.isScene!==!0&&(H=Le),x.resetTextureUnits();let Re=H.fog,Fe=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?H.environment:null,Ee=O===null?N.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:vt.workingColorSpace,ke=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,We=Q.get(X.envMap||Fe,ke),ft=X.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,xt=!!Y.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Qe=!!Y.morphAttributes.position,Pt=!!Y.morphAttributes.normal,Qt=!!Y.morphAttributes.color,Ht=qn;X.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Ht=N.toneMapping);let Nt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,rn=Nt!==void 0?Nt.length:0,Ne=w.get(X),An=E.state.lights;if(bt===!0&&(je===!0||y!==W)){let Ot=y===W&&X.id===k;Ue.setState(X,y,Ot)}let At=!1;X.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==An.state.version||Ne.outputColorSpace!==Ee||Z.isBatchedMesh&&Ne.batching===!1||!Z.isBatchedMesh&&Ne.batching===!0||Z.isBatchedMesh&&Ne.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Ne.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Ne.instancing===!1||!Z.isInstancedMesh&&Ne.instancing===!0||Z.isSkinnedMesh&&Ne.skinning===!1||!Z.isSkinnedMesh&&Ne.skinning===!0||Z.isInstancedMesh&&Ne.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ne.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ne.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ne.instancingMorph===!1&&Z.morphTexture!==null||Ne.envMap!==We||X.fog===!0&&Ne.fog!==Re||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==Ue.numPlanes||Ne.numIntersection!==Ue.numIntersection)||Ne.vertexAlphas!==ft||Ne.vertexTangents!==xt||Ne.morphTargets!==Qe||Ne.morphNormals!==Pt||Ne.morphColors!==Qt||Ne.toneMapping!==Ht||Ne.morphTargetsCount!==rn||!!Ne.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(At=!0):(At=!0,Ne.__version=X.version);let Un=Ne.currentProgram;At===!0&&(Un=Io(X,H,Z),z&&X.isNodeMaterial&&z.onUpdateProgram(X,Un,Ne));let jn=!1,Li=!1,Es=!1,Ut=Un.getUniforms(),Xt=Ne.uniforms;if(ue.useProgram(Un.program)&&(jn=!0,Li=!0,Es=!0),X.id!==k&&(k=X.id,Li=!0),Ne.needsLights){let Ot=xp(E.state.lightProbeGridArray,Z);Ne.lightProbeGrid!==Ot&&(Ne.lightProbeGrid=Ot,Li=!0)}if(jn||W!==y){ue.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Ut.setValue(F,"projectionMatrix",y.projectionMatrix),Ut.setValue(F,"viewMatrix",y.matrixWorldInverse);let Ii=Ut.map.cameraPosition;Ii!==void 0&&Ii.setValue(F,he.setFromMatrixPosition(y.matrixWorld)),nt.logarithmicDepthBuffer&&Ut.setValue(F,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ut.setValue(F,"isOrthographic",y.isOrthographicCamera===!0),W!==y&&(W=y,Li=!0,Es=!0)}if(Ne.needsLights&&(An.state.directionalShadowMap.length>0&&Ut.setValue(F,"directionalShadowMap",An.state.directionalShadowMap,x),An.state.spotShadowMap.length>0&&Ut.setValue(F,"spotShadowMap",An.state.spotShadowMap,x),An.state.pointShadowMap.length>0&&Ut.setValue(F,"pointShadowMap",An.state.pointShadowMap,x)),Z.isSkinnedMesh){Ut.setOptional(F,Z,"bindMatrix"),Ut.setOptional(F,Z,"bindMatrixInverse");let Ot=Z.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),Ut.setValue(F,"boneTexture",Ot.boneTexture,x))}Z.isBatchedMesh&&(Ut.setOptional(F,Z,"batchingTexture"),Ut.setValue(F,"batchingTexture",Z._matricesTexture,x),Ut.setOptional(F,Z,"batchingIdTexture"),Ut.setValue(F,"batchingIdTexture",Z._indirectTexture,x),Ut.setOptional(F,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Ut.setValue(F,"batchingColorTexture",Z._colorsTexture,x));let Ri=Y.morphAttributes;if((Ri.position!==void 0||Ri.normal!==void 0||Ri.color!==void 0)&&st.update(Z,Y,Un),(Li||Ne.receiveShadow!==Z.receiveShadow)&&(Ne.receiveShadow=Z.receiveShadow,Ut.setValue(F,"receiveShadow",Z.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&H.environment!==null&&(Xt.envMapIntensity.value=H.environmentIntensity),Xt.dfgLUT!==void 0&&(Xt.dfgLUT.value=Mx()),Li){if(Ut.setValue(F,"toneMappingExposure",N.toneMappingExposure),Ne.needsLights&&vp(Xt,Es),Re&&X.fog===!0&&J.refreshFogUniforms(Xt,Re),J.refreshMaterialUniforms(Xt,X,$e,St,E.state.transmissionRenderTarget[y.id]),Ne.needsLights&&Ne.lightProbeGrid){let Ot=Ne.lightProbeGrid;Xt.probesSH.value=Ot.texture,Xt.probesMin.value.copy(Ot.boundingBox.min),Xt.probesMax.value.copy(Ot.boundingBox.max),Xt.probesResolution.value.copy(Ot.resolution)}rr.upload(F,au(Ne),Xt,x)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(rr.upload(F,au(Ne),Xt,x),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ut.setValue(F,"center",Z.center),Ut.setValue(F,"modelViewMatrix",Z.modelViewMatrix),Ut.setValue(F,"normalMatrix",Z.normalMatrix),Ut.setValue(F,"modelMatrix",Z.matrixWorld),X.uniformsGroups!==void 0){let Ot=X.uniformsGroups;for(let Ii=0,Cs=Ot.length;Ii<Cs;Ii++){let cu=Ot[Ii];ee.update(cu,Un),ee.bind(cu,Un)}}return Un}function vp(y,H){y.ambientLightColor.needsUpdate=H,y.lightProbe.needsUpdate=H,y.directionalLights.needsUpdate=H,y.directionalLightShadows.needsUpdate=H,y.pointLights.needsUpdate=H,y.pointLightShadows.needsUpdate=H,y.spotLights.needsUpdate=H,y.spotLightShadows.needsUpdate=H,y.rectAreaLights.needsUpdate=H,y.hemisphereLights.needsUpdate=H}function yp(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(y,H,Y){let X=w.get(y);X.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),w.get(y.texture).__webglTexture=H,w.get(y.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Y,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,H){let Y=w.get(y);Y.__webglFramebuffer=H,Y.__useDefaultFramebuffer=H===void 0};let Sp=F.createFramebuffer();this.setRenderTarget=function(y,H=0,Y=0){O=y,I=H,V=Y;let X=null,Z=!1,Re=!1;if(y){let Ee=w.get(y);if(Ee.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(F.FRAMEBUFFER,Ee.__webglFramebuffer),re.copy(y.viewport),ce.copy(y.scissor),Se=y.scissorTest,ue.viewport(re),ue.scissor(ce),ue.setScissorTest(Se),k=-1;return}else if(Ee.__webglFramebuffer===void 0)x.setupRenderTarget(y);else if(Ee.__hasExternalTextures)x.rebindTextures(y,w.get(y.texture).__webglTexture,w.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let ft=y.depthTexture;if(Ee.__boundDepthTexture!==ft){if(ft!==null&&w.has(ft)&&(y.width!==ft.image.width||y.height!==ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");x.setupDepthRenderbuffer(y)}}let ke=y.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Re=!0);let We=w.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(We[H])?X=We[H][Y]:X=We[H],Z=!0):y.samples>0&&x.useMultisampledRTT(y)===!1?X=w.get(y).__webglMultisampledFramebuffer:Array.isArray(We)?X=We[Y]:X=We,re.copy(y.viewport),ce.copy(y.scissor),Se=y.scissorTest}else re.copy(fe).multiplyScalar($e).floor(),ce.copy(ze).multiplyScalar($e).floor(),Se=Ze;if(Y!==0&&(X=Sp),ue.bindFramebuffer(F.FRAMEBUFFER,X)&&ue.drawBuffers(y,X),ue.viewport(re),ue.scissor(ce),ue.setScissorTest(Se),Z){let Ee=w.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ee.__webglTexture,Y)}else if(Re){let Ee=H;for(let ke=0;ke<y.textures.length;ke++){let We=w.get(y.textures[ke]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+ke,We.__webglTexture,Y,Ee)}}else if(y!==null&&Y!==0){let Ee=w.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ee.__webglTexture,Y)}k=-1},this.readRenderTargetPixels=function(y,H,Y,X,Z,Re,Fe,Ee=0){if(!(y&&y.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=w.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Fe!==void 0&&(ke=ke[Fe]),ke){ue.bindFramebuffer(F.FRAMEBUFFER,ke);try{let We=y.textures[Ee],ft=We.format,xt=We.type;if(y.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ee),!nt.textureFormatReadable(ft)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!nt.textureTypeReadable(xt)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=y.width-X&&Y>=0&&Y<=y.height-Z&&F.readPixels(H,Y,X,Z,B.convert(ft),B.convert(xt),Re)}finally{let We=O!==null?w.get(O).__webglFramebuffer:null;ue.bindFramebuffer(F.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(y,H,Y,X,Z,Re,Fe,Ee=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=w.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Fe!==void 0&&(ke=ke[Fe]),ke)if(H>=0&&H<=y.width-X&&Y>=0&&Y<=y.height-Z){ue.bindFramebuffer(F.FRAMEBUFFER,ke);let We=y.textures[Ee],ft=We.format,xt=We.type;if(y.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ee),!nt.textureFormatReadable(ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!nt.textureTypeReadable(xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Qe),F.bufferData(F.PIXEL_PACK_BUFFER,Re.byteLength,F.STREAM_READ),F.readPixels(H,Y,X,Z,B.convert(ft),B.convert(xt),0);let Pt=O!==null?w.get(O).__webglFramebuffer:null;ue.bindFramebuffer(F.FRAMEBUFFER,Pt);let Qt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Cf(F,Qt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Qe),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Re),F.deleteBuffer(Qe),F.deleteSync(Qt),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,H=null,Y=0){let X=Math.pow(2,-Y),Z=Math.floor(y.image.width*X),Re=Math.floor(y.image.height*X),Fe=H!==null?H.x:0,Ee=H!==null?H.y:0;x.setTexture2D(y,0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,Fe,Ee,Z,Re),ue.unbindTexture()};let bp=F.createFramebuffer(),Tp=F.createFramebuffer();this.copyTextureToTexture=function(y,H,Y=null,X=null,Z=0,Re=0){let Fe,Ee,ke,We,ft,xt,Qe,Pt,Qt,Ht=y.isCompressedTexture?y.mipmaps[Re]:y.image;if(Y!==null)Fe=Y.max.x-Y.min.x,Ee=Y.max.y-Y.min.y,ke=Y.isBox3?Y.max.z-Y.min.z:1,We=Y.min.x,ft=Y.min.y,xt=Y.isBox3?Y.min.z:0;else{let Xt=Math.pow(2,-Z);Fe=Math.floor(Ht.width*Xt),Ee=Math.floor(Ht.height*Xt),y.isDataArrayTexture?ke=Ht.depth:y.isData3DTexture?ke=Math.floor(Ht.depth*Xt):ke=1,We=0,ft=0,xt=0}X!==null?(Qe=X.x,Pt=X.y,Qt=X.z):(Qe=0,Pt=0,Qt=0);let Nt=B.convert(H.format),rn=B.convert(H.type),Ne;H.isData3DTexture?(x.setTexture3D(H,0),Ne=F.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(x.setTexture2DArray(H,0),Ne=F.TEXTURE_2D_ARRAY):(x.setTexture2D(H,0),Ne=F.TEXTURE_2D),ue.activeTexture(F.TEXTURE0),ue.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,H.flipY),ue.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),ue.pixelStorei(F.UNPACK_ALIGNMENT,H.unpackAlignment);let An=ue.getParameter(F.UNPACK_ROW_LENGTH),At=ue.getParameter(F.UNPACK_IMAGE_HEIGHT),Un=ue.getParameter(F.UNPACK_SKIP_PIXELS),jn=ue.getParameter(F.UNPACK_SKIP_ROWS),Li=ue.getParameter(F.UNPACK_SKIP_IMAGES);ue.pixelStorei(F.UNPACK_ROW_LENGTH,Ht.width),ue.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ht.height),ue.pixelStorei(F.UNPACK_SKIP_PIXELS,We),ue.pixelStorei(F.UNPACK_SKIP_ROWS,ft),ue.pixelStorei(F.UNPACK_SKIP_IMAGES,xt);let Es=y.isDataArrayTexture||y.isData3DTexture,Ut=H.isDataArrayTexture||H.isData3DTexture;if(y.isDepthTexture){let Xt=w.get(y),Ri=w.get(H),Ot=w.get(Xt.__renderTarget),Ii=w.get(Ri.__renderTarget);ue.bindFramebuffer(F.READ_FRAMEBUFFER,Ot.__webglFramebuffer),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ii.__webglFramebuffer);for(let Cs=0;Cs<ke;Cs++)Es&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,w.get(y).__webglTexture,Z,xt+Cs),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,w.get(H).__webglTexture,Re,Qt+Cs)),F.blitFramebuffer(We,ft,Fe,Ee,Qe,Pt,Fe,Ee,F.DEPTH_BUFFER_BIT,F.NEAREST);ue.bindFramebuffer(F.READ_FRAMEBUFFER,null),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Z!==0||y.isRenderTargetTexture||w.has(y)){let Xt=w.get(y),Ri=w.get(H);ue.bindFramebuffer(F.READ_FRAMEBUFFER,bp),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,Tp);for(let Ot=0;Ot<ke;Ot++)Es?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xt.__webglTexture,Z,xt+Ot):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Xt.__webglTexture,Z),Ut?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ri.__webglTexture,Re,Qt+Ot):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ri.__webglTexture,Re),Z!==0?F.blitFramebuffer(We,ft,Fe,Ee,Qe,Pt,Fe,Ee,F.COLOR_BUFFER_BIT,F.NEAREST):Ut?F.copyTexSubImage3D(Ne,Re,Qe,Pt,Qt+Ot,We,ft,Fe,Ee):F.copyTexSubImage2D(Ne,Re,Qe,Pt,We,ft,Fe,Ee);ue.bindFramebuffer(F.READ_FRAMEBUFFER,null),ue.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ut?y.isDataTexture||y.isData3DTexture?F.texSubImage3D(Ne,Re,Qe,Pt,Qt,Fe,Ee,ke,Nt,rn,Ht.data):H.isCompressedArrayTexture?F.compressedTexSubImage3D(Ne,Re,Qe,Pt,Qt,Fe,Ee,ke,Nt,Ht.data):F.texSubImage3D(Ne,Re,Qe,Pt,Qt,Fe,Ee,ke,Nt,rn,Ht):y.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Re,Qe,Pt,Fe,Ee,Nt,rn,Ht.data):y.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Re,Qe,Pt,Ht.width,Ht.height,Nt,Ht.data):F.texSubImage2D(F.TEXTURE_2D,Re,Qe,Pt,Fe,Ee,Nt,rn,Ht);ue.pixelStorei(F.UNPACK_ROW_LENGTH,An),ue.pixelStorei(F.UNPACK_IMAGE_HEIGHT,At),ue.pixelStorei(F.UNPACK_SKIP_PIXELS,Un),ue.pixelStorei(F.UNPACK_SKIP_ROWS,jn),ue.pixelStorei(F.UNPACK_SKIP_IMAGES,Li),Re===0&&H.generateMipmaps&&F.generateMipmap(Ne),ue.unbindTexture()},this.initRenderTarget=function(y){w.get(y).__webglFramebuffer===void 0&&x.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?x.setTextureCube(y,0):y.isData3DTexture?x.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?x.setTexture2DArray(y,0):x.setTexture2D(y,0),ue.unbindTexture()},this.resetState=function(){I=0,V=0,O=null,ue.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}};var d="#231923",Sn="#173944",Dt="#276069",ar="#59928c",ve="#ffe9bb",Xe="#fbd08a",Bt="#c88237",$="#ffb338",Pe="#d33423",Te="#f4562e",et="#812c28",ot="#ff9560",ge="#fff5d9",Et=Math.PI;var Bh='Georgia,"Times New Roman",serif',ct,zl;function at(){return zl=Math.imul(zl,1664525)+1013904223>>>0,zl/4294967296}function lr(n,e=1.6,t=1800,i=960){let s=document.createElement("canvas");return s.width=Math.round(t*e),s.height=Math.round(i*e),ct=s.getContext("2d",{willReadFrequently:!0}),ct.scale(e,e),ct.lineJoin=ct.lineCap="round",zl=903101,n(),s}function L(n,e,t,i,s=1,r=s){ct.save(),ct.translate(n,e),ct.rotate(t),ct.scale(s,r),i(),ct.restore()}function mo(n,e=1800/2){for(let t of[1,-1])L(t===1?0:2*e,0,0,n,t,1)}function Vl(n,e,t,i){e&&(ct.fillStyle=e,ct.fill(n)),t&&i&&(ct.strokeStyle=t,ct.lineWidth=i,ct.stroke(n))}function v(n,e,t=d,i=5){Vl(new Path2D(n),e,t,i)}function D(n,e=d,t=4){v(n,null,e,t)}function K(n,e,t,i,s,r=d,o=5,a=0){let l=new Path2D;l.ellipse(n,e,t,i,a,0,Et*2),Vl(l,s,r,o)}function q(n,e,t,i,s=null,r=4){K(n,e,t,t,i,s,r)}function ne(n,e,t,i,s,r,o=null,a=4){let l=new Path2D;l.roundRect(n,e,t,i,s),Vl(l,r,o,a)}function Ji(n,e){ct.save(),ct.clip(new Path2D(n)),e(),ct.restore()}function Ki(n,e,t,i,s,r=Bh,o=800,a=0,l="",c=1){ct.font=o+" "+i+"px "+r,ct.textAlign="center",ct.textBaseline="middle",ct.letterSpacing=a+"px",l&&(ct.strokeStyle=l,ct.lineWidth=c,ct.strokeText(n,e+a/2,t)),ct.fillStyle=s,ct.fillText(n,e+a/2,t),ct.letterSpacing="0px"}function pt(n,e,t,i=ve,s=4,r=.32,o=0){L(n,e,o,()=>{let a=new Path2D;for(let l=0;l<s*2;l++){let c=l*Et/s,h=l%2?t*r:t;a.lineTo(Math.sin(c)*h,-Math.cos(c)*h)}a.closePath(),Vl(a,i)})}function dd(n,e){let t=ct;ct=n.getContext("2d"),ct.save();try{e(ct)}finally{ct.restore(),ct=t}}var kl=2*Et;function pd(n,e,t,i,s,r,o=4){L(n,e,0,()=>{ne(0,0,t,i,0,s,d,3),ne(t*.69,0,t*.31,i,0,"#3216244d");let a=t/(o*2-1);for(let l=0;l<o;l++)ne(2*a*l,-15,a,20,1,s,d,2);ne(-6,5,t+12,12,2,s,d,3),ne(-5,6,t+9,3,1,r);for(let l=0;l<3;l++)for(let c=0;c<2;c++){let h=t*(1+c)/3,u=32+l*61;ne(h-7,u,14,39,7,d),ne(h-4,u+4,5,21,2,r)}for(let l=0;l<14;l++){let c=at()*(t-23),h=30+at()*225;ne(c,h,22,7,1,"#42172948")}})}function _d(n,e,t,i,s,r){L(n,e,0,()=>{v("M0 "+-i+"L"+-t*.5+" 0H"+t*.5+"Z",s,d,3),v("M0 "+-i+"L"+-t*.5+" 0H0Z","#f25c213d",null),D("M0 "+-i+"v-26",d,4),q(0,-i-24,5,r,d,2);for(let o of[-1,1])D("M0 "+(-i+14)+"L"+t*o*.3+" 0",d,2)})}function vx(n,e){let[t,i,s,r,o]=e;for(let a=0;a<30;a++){let l=a*61,c=175+at()*93;ne(l,c,76,400,1,r),a%2===0&&v("M"+l+" "+c+"l38 -61 35 61Z",r,null);for(let h=0;h<6;h++)ne(l+at()*57,c+at()*99,6,16,1,s)}for(let a=0;a<7;a++){let l=117+a*229,c=[141,99,176,94,165,92,141][a];pd(l-59,c,118,455,r,s),n>1||a%2?_d(l,c-12,120,63+Math.min(c-70,27),o,s):(ne(l-2,c-75,4,76,1,d),v("M"+l+" "+(c-75)+"q33 -21 71 0q-23 5 -29 17q-23 -10 -42 0Z",Pe,d,2))}for(let a=0;a<17;a++)pd(a*106,256+13*Math.cos(a),109,360,o,i)}function md(n,e,t,i,s){L(n,e,0,()=>{v("M-202 21Q-209 -2 -179 -1Q-158 -42 -107 -31C-89 -98 43 -94 48 -40Q88 -64 119 -20Q178 -30 180 6L233 15L74 33L-165 31Z",i,s,3),D("M-151 20H120M-75 9H74M-91 -26C-67 -64 14 -73 19 -32C20 4 -56 4 -56 -23Q-55 -44 -25 -32M-146 2Q-121 -27 -92 -7M50 -17Q81 -38 94 -9",s,4)},t)}function yx(n,e,t,i){L(n,e,-.24,()=>{v("M-583 -137Q-272 -181 -184 -100C-52 47 106 7 106 -89C106 -154 3 -146 3 -98Q-12 -127 28 -151C129 -222 223 -79 133 4C24 108 -80 83 -253 -29Q-419 -133 -583 -137Z",i[3],i[4],4),D("M-452 -133C-268 -161 -91 143 104 -1Q216 -87 110 -145M-117 -11Q-18 49 82 -7M-372 -130L-300 -98",i[2],5)},t)}function Sx(n,e,t,i){L(n,e,0,()=>{for(let s=0;s<44;s++)L(0,0,kl*s/44,()=>v("M0 0L-47 -1080H48Z","#fff2c11b",null));q(0,0,t+26,null,"#fff2ca55",5),q(0,0,t+14,null,"#fff2ca66",3),q(0,0,t,hn[i][2],Xe,4);for(let s=0;s<8;s++)ne(-t,22+s*15,t*2,2+s*.4,1,hn[i][1])})}function zh(n,e,t,i,s=Pe,r=$,o=0){L(n,e,o,()=>{let a="M0 0 Q-74 0 -61 -40 Q-50 -86 -89 -103Q-35 -98 -34 -58C-12 -83 -33 -99 -14 -126Q-17 -90 12 -84Q40 -76 35 -40Q66 -59 57 -94C118 -52 52 1 0 0Z";v(a,s,d,3),L(0,0,.06,()=>v(a,r,null),.7,.67),v("M-19 0Q-41 -15 -13 -28L0 -53Q0 -36 15 -27Q33 -10 21 0Z",Xe,null)},t/160,i/126)}function gd(n,e,t,i){L(n,e,0,()=>{v("M-62 60C-16 -120 -97 -172 5 -296Q40 -335 23 -450Q74 -430 55 -324L128 -386L142 -495L149 -399L188 -439Q179 -365 77 -294Q-8 -188 64 -222L101 -279L110 -239L211 -284Q205 -242 123 -202Q16 -168 33 56Z",i,d,4),D("M-29 14Q-50 -161 35 -269M14 -145Q46 -202 91 -202","#de6238",5),v("M-35 -170L-120 -320L-80 -239L-111 -411L-65 -342L-24 -391L-51 -270L-8 -224Z",i,d,4);for(let r=0;r<3;r++)v("M"+(-43+r*7)+" "+(-40-r*50)+"l-43 -31 50 12",i,d,3);for(let r of[-1,1])K(3+r*14,-115,5,14,$,d,3,r*.48)},t)}function bx(n,e,t,i){L(n,e,0,()=>{for(let s=0;s<36;s++)L(0,0,kl*s/36,()=>ne(-17,-175,34,38,3,i[4],d,3));q(0,0,153,i[3],d,5),q(0,0,137,i[4],i[2],3);for(let s=0;s<18;s++)L(0,0,kl*s/18,()=>q(0,-120,8,$,d,4));q(0,0,97,i[3],d,6);for(let s=0;s<6;s++)L(0,0,kl*s/6,()=>ne(-8,-100,16,100,5,$,d,4));q(0,0,30,i[1],d,4)},t)}function xd(n){let e=hn[n],[t,i,s,r,o]=e,a=ct.createLinearGradient(0,0,0,530);a.addColorStop(0,t),a.addColorStop(.5,i),a.addColorStop(1,s),ne(0,0,1700,600,0,a),n!==3&&Sx(850,225,167,n);for(let h=0;h<51;h++)pt(at()*1700,at()*228,3+at()*8,Xe);if([1,5,6].includes(n)){for(let h=0;h<7;h++)md(50+h*285,92+at()*131,.91,n===1?"#fce5a5":r,n===1?"#d37a48":o);vx(n,e)}if(n===2){for(let h=0;h<4;h++)for(let u=0;u<5;u++)yx(u*456+40,h*150+60,.63+at()*.42,e);for(let h=0;h<17;h++){let u=at()*1700,f=at()*382;D("M"+u+" "+f+"q115 -4 235 -55",ot,3)}}if(n===3){for(let h=0;h<7;h++)md(h*334,50+at()*65,1.38,o,r);for(let h=0;h<184;h++)D("M"+at()*1800+" "+at()*551+"l-21 49","#c3daf05a",3);for(let h=0;h<12;h++)L(5+h*149,250+80*Math.sin(h),Math.sin(h)*.2,()=>{if(ne(-8,-90,18,458,9,o,d,3),h%2===0)K(0,-73,44,68,r,d,4);else{ne(-38,-76,76,62,17,r,d,4);for(let u=-1;u<=1;u++)ne(u*31-7,-159,14,102,7,r,d,4)}})}if(n===4){for(let h=0;h<5;h++)bx(90+374*h,212,1.1,e);for(let h=0;h<25;h++){let u=h*69;for(let f=0;f<10+at()*8;f++)ne(u,460-f*12,78,18,6,$,d,3)}}if(n===5){ne(0,340,1700,270,0,"#16585a",d);for(let h=0;h<116;h++)ne(at()*1700,342+at()*220,at()*150,at()*6+1,2,at()<.4?"#f88042":"#89cda3")}if(n===6){for(let h=0;h<26;h++)zh(h*70,417,154,70+at()*267,Pe,$,.26);for(let h=0;h<18;h++)L(h*103,355+at()*80,at()*.5-.25,()=>{ne(-42,-96,90,210,45,o,d,4),ne(-5,-77,10,63,1,i),ne(-22,-59,44,9,1,i)})}if(n===7){for(let h=0;h<19;h++)gd(h*108,353,.8+at()*.29,r);for(let h=0;h<10;h++)gd(h*187,439,.85+at()*.34,o);ne(0,428,1700,172,1,Pe,d,6);for(let h=0;h<66;h++)K(at()*1700,436+at()*150,20+at()*84,4,$,null)}if(n===8){for(let h=0;h<6;h++)_d(129+h*286,293,256,191+at()*58,r,s);for(let h=0;h<2;h++)L(h*-82,124+h*185,0,()=>{ne(0,-40,1800,52,2,r,d,3);for(let u=0;u<11;u++)L(u*174,0,0,()=>{v("M0 290V0H174V290H148V126Q90 -30 25 126V290Z",h?o:r,d,4),ne(0,-27,174,20,2,e[4],d,3);for(let f=0;f<5;f++)ne(35*f,-43,33,13,2,e[2],d,3);q(86,21,13,$,d,4)})})}if(n===9){for(let h=0;h<29;h++){let u=h*60,f=180+at()*120;L(u,f,0,()=>{v("M-160 264L-120 100L-18 0L0 -64L52 57L147 140L171 279Z",r,t,3),v("M0 -62L24 94L-127 224L-12 37L-51 71Z","#98ebeb",null)})}for(let h=0;h<58;h++)L(h*30,0,0,()=>{v("M-28 0L8 "+(28+at()*158)+"L34 0Z",h%2===0?r:s,t,3)});ne(0,423,1700,170,1,r,t,4);for(let h=0;h<80;h++)ne(at()*1700,427+at()*148,31+at()*142,3,1,s)}let l=ct.createRadialGradient(850,230,360,850,239,920);l.addColorStop(0,"#17061100"),l.addColorStop(1,"#130918ca"),ne(0,0,1700,590,0,l);let c=ct.createLinearGradient(0,0,0,137);c.addColorStop(0,"#130512a8"),c.addColorStop(1,"#14050f00"),ne(0,0,1700,138,0,c)}function Md(n,e){let t=hn[n],i=s=>s-Math.floor(s);for(let s=0;s<(n===3?104:36);s++){let r=i(s*.618035),o=i(s*.247753),a=.7+.5*i(s*1.3254),l=r*1580-790,c=i(o+e*a*.17)*510;if(n===3){let h=i(o+e*1.55*a)*545;D("M"+(l-143*h/545)+" "+(h-60)+"l-13 45","#dffdf585",3)}else if(n===2){let h=i(e*a*.34+o)*2110-1160;D("M"+h+" "+(485*r+12)+"q93 22 194 -22","#ffe7cc80",3),s%6===1&&L(h,o*360+50,e*a*6,()=>v("M-19 -26L19 -14L19 19L-16 18Z",Xe,d,2))}else if(n===5||n===1)pt(l,c,3+3*Math.sin(e*4+s),t[2]);else if(n===4)s%3===1&&K(l,c,Math.abs(10*Math.cos(e*7+l))+1,14,$,d,2);else if(n===9)pt(l+12*Math.cos(e+l),c,5+3*o,ge,6,.22,e*.6+l);else{let h=7*i(s*.157);K(l+18*Math.sin(c*.02+e),510-c,h*.6,h*1.5,t[6],null,1,.42)}}}var Be="#1b111b",vd="#971e1e",bd="#96391f",ji="#ffce77",yd="#e98630",cr='"Georgia","Times New Roman",serif';function Gl(n,e,t,i=ge){L(n,e,0,()=>{v("M-29 -6C-29 -40 28 -40 29 -6Q31 7 16 13L12 26Q0 32 -12 26L-16 13Q-31 7 -29 -6Z",i,Be,4);for(let s of[-1,1])K(s*12,-4,9,10,Be,null),q(s*10,-6,2.7,ge),D("M"+s*6+" 21v6",Be,3);v("M-5 13L0 4L5 13Z",Be,null)},t)}function Hl(n,e,t,i,s=0){L(n,e,0,()=>{v("M-72 0Q0 -80 72 0Q0 80 -72 0Z",ge,Be,6),q(0,0,34,i,Be,6),q(s,0,23,Be),q(s+8,-7,8,ge);for(let r=-3;r<=3;r++)D("M"+15*r+" "+(-42+r*r*1.54)+"l"+r*4+" -14",Be,6)},t)}function Td(n){let[,e,t,i,s,r,o]=hn[n];ne(0,0,1520,82,0,Be),ne(0,6,1520,69,0,r,o,3),ne(0,11,1520,49,0,s,Be,5);for(let a=0;a<38;a++){let l=20+40*a;v("M"+(l-16)+" 36l16 -17 16 17 -16 17Z",r,o,2),q(l,36,6,o,Be,2),q(l-1,34,1.9,ge)}for(let a of[4,64,74])ne(0,a,1520,a===4?4:3,1,o);n&&L(760,39,0,()=>{for(let a of[1,-1])L(0,0,0,()=>{v("M149 -29H524L490 -3L522 36L259 23Z",r,Be,7),v("M276 -15H475L449 2L475 17H276",s,o,3);for(let l=0;l<4;l++)pt(327+33*l,1,12-l,o)},a,1)})}function Ad(n){let[,e,t,i,s,r,o]=hn[n],a=Fn[n].toUpperCase();L(351,60,0,()=>{let l="M-286 -25H-268L-249 -48H-101L-87 -55H87L101 -48H249L268 -25H286L305 0L286 26H268L249 43H106L90 52H-90L-106 43H-249L-268 26H-286L-305 0Z";v(l,Be,Be,12),v(l,i,o,6),L(0,-2,0,()=>v(l,s,Be,4),.963,.85),L(0,-2,0,()=>v(l,Be,o,2),.92,.74);for(let c of[-1,1])q(c*303,0,34,r,Be,7),q(c*303,0,27,s,o,3),Gl(c*303,0,.65,o),pt(c*228,-1,12,o);Ki(ss[n],-173,-1,n===8?33:38,o,cr,900,1),D("M-126 -19V17",o,2.8),Ki(a,46,1,Math.min(44,347/a.length),ge,cr,900,2.5)})}function Vh(n){let[,e,t,i,s,r,o]=hn[n];ne(0,0,120,570,2,Be),ne(7,2,106,565,0,r,o,3),ne(17,4,86,562,0,s,Be,5);for(let a=25;a<100;a+=17)ne(a,14,15,535,7,r,Be,4),ne(a+3,17,5,522,3,o);for(let a of[2,70,445,506]){ne(3,a,114,56,3,r,Be,7),ne(10,a+8,100,39,1,s,o,3);for(let l of[23,60,97])q(l,a+27,8,o,Be,4);ne(0,a,120,8,3,o,Be,2),ne(0,a+49,120,7,3,o,Be,2)}L(60,272,0,()=>{v("M-52 -95L0 -170L52 -95L31 -35L51 47L0 151L-51 47L-31 -35Z",r,Be,6),v("M-44 -88L0 -151L44 -88L22 -15L39 43L0 137L-39 43L-22 -15Z",s,o,3);for(let a of[-81,69])pt(0,a,25,o);Hl(0,-8,.66,o)})}function wd(n){let[,e,t,i,s,r,o]=hn[n];mo(()=>{let a="M0 0H850V25Q473 18 272 64Q106 122 47 385L0 392Z";v(a,r,Be,9),Ji(a,()=>{for(let l=0;l<19;l++)D("M"+(102+l*58)+" -15L"+(298+l*36)+" 437",Be,6),D("M"+(109+l*58)+" -15L"+(305+l*36)+" 437",o,2)}),D("M33 303Q100 -11 694 20",Be,13),D("M33 303Q100 -11 694 20",o,5),v("M-5 -5H298Q69 36 39 200H-5Z",s,Be,7);for(let l=0;l<12;l++){let c=l*.116;q(273-Math.sin(c)*229,206-Math.cos(c)*192,5,o,Be,2)}L(91,74,-.25,()=>{v("M-37 5Q-78 -4 -63 -65Q-46 -19 -13 -23H13Q46 -19 63 -65Q78 -4 37 5Z",o,Be,5),Gl(0,0,1.57,o)});for(let l=0;l<3;l++){let c=153+138*l,h=[152,72,42][l];D("M"+c+" 0V"+h,Be,6),q(c,h,10,o,Be,4),v("M"+c+" "+(h+6)+"l-12 22 12 33 12 -33Z",o,Be,4)}},850)}function Sd(){let n="M-105 -11Q-174 -64 -119 -152Q-113 -84 -57 -80";for(let e of[-1,1])L(0,0,0,()=>{v(n,Xe,Be,8),D("M-120 -95L-138 -91M-112 -85L-138 -72",bd,3),v("M-82 -26Q-127 -50 -169 -25Q-148 25 -77 28Z",Pe,Be,8)},e,1);K(0,-8,101,90,Pe,Be,8);for(let e of[1,-1])L(0,0,0,()=>{K(35,-22,27,39,ge,Be,5,.25),K(28,-12,15,25,Be,null),v("M27 -16L16 -27V-12Z",ge,null),v("M-2 -21Q59 -56 82 -86Q50 -30 -2 -10Z",Be,Be,5)},e,1);v("M-82 12Q0 56 82 12Q21 110 -41 58Z",Be,Be,7),v("M-66 23Q0 53 66 23L50 39Q0 65 -52 38Z",ge,null);for(let e of[-1,1])L(e*48,30,0,()=>v("M-13 0L-1 29L12 -5Z",ge,Be,4));K(0,7,28,19,Be),K(-6,4,12,5,ge,null)}function Ed(){L(904,264,0,()=>{mo(()=>{v("M-337 -110Q-484 -204 -553 -165L-533 -120Q-689 -204 -852 -91Q-781 -94 -750 -33L-723 -16Q-667 -32 -635 33L-587 17Q-563 12 -511 43L-386 38Z",vd,Be,10),D("M-409 -65Q-664 -137 -827 -91M-756 -39Q-705 -113 -450 -69M-632 18Q-590 -105 -430 -77",Be,9),D("M-805 -106Q-619 -152 -449 -76M-619 9Q-579 -77 -444 -67",yd,6),zh(-721,47,130,154,Pe,$,-.28),ne(-815,36,187,19,3,bd,Be,6),ne(-808,32,174,8,1,$,Be,3);for(let e=0;e<8;e++)pt(-715+e*32,-121-e*5,8+e%3*4,ji)},0),L(-541,-16,-.14,Sd,.83),L(541,-16,.14,Sd,-.83,.83);let n="M-491 48L-473 -13L-493 -39L-434 -85L-425 -123Q0 -202 425 -123L434 -85L493 -39L473 -13L491 48L241 53L217 68H-217L-241 53Z";v(n,Be,Be,17),v(n,vd,ji,7),L(0,0,0,()=>v(n,Be,$,4),.963,.908),L(0,0,0,()=>v(n,"#ac231c",yd,4),.94,.826);for(let e=-367;e<=372;e+=37)q(e,-142+e*e*204e-6,7,ji,Be,3),q(e,39,5,ji,Be,1);for(let e=-1;e<=1;e+=2)pt(415*e,-24,25,ji),pt(369*e,-47,12,ji);for(let e=0;e<7;e++){let t=[-295,-226,-120,-15,97,208,318][e];L(t,-28+t*t*12e-5,t*24e-5,()=>{Ki("INFERNO"[e],3,6,142,Be,cr,900,0,Be,10),Ki("INFERNO"[e],-2,-2,142,"#ffdb85",cr,900,0,Be,6),Ki("INFERNO"[e],-2,-5,142,"#fff1bd",cr,900)},.95,1.07)}v("M-203 -145L-206 -179Q0 -212 206 -179L203 -145Z",Be,ji,4),Ki("D A N T E \u2019 S",0,-167,30,ji,cr,800,2)})}function Cd(n){let[,e,t,i,s,r,o]=hn[n];ne(0,0,1e3,308,1,s);for(let l=0;l<15;l++)L(32+70*l,0,0,()=>{ne(-31,0,61,313,0,r,Be,3),D("M-24 0V306M23 0V306",o,2);for(let c=0;c<5;c++)v("M0 "+(4+62*c)+"l21 30 -21 30 -21 -30Z",s,o,1.5)});let a=ct.createLinearGradient(0,0,0,308);a.addColorStop(0,"#0f0711ad"),a.addColorStop(1,"#160c1300"),ne(0,0,1e3,308,0,a)}function Ld(n){let[,e,t,i,s,r,o]=hn[n],a=Do(n),l=n===9?187:a;L(920,715,0,()=>{ne(-920,-715,1840,1430,1,r);for(let c=0;c<96;c++)L(0,0,c*Et/48,()=>{v("M0 0L-44 -1280H44Z",c%2===0?s:r,Be,3)});for(let c of[695,669,657,l+128,l+117,l+94,l+21,l+6])q(0,0,c,null,o,5);q(0,0,l+62,null,o,70),q(0,0,l+62,null,r,58);for(let c=0;c<48;c++)L(0,0,c*Et/24,()=>{let h=l+62;c===24&&n||(c%12===0&&n?Ki(ss[n],0,-h,43,ge,Bh,900,1,Be,4):c%6===0?Gl(0,-h,.89,o):c%3===0?Hl(0,-h,.51,o):pt(0,-h,17,o,4,.4))});for(let c=0;c<52;c++)L(0,0,c*Et/26,()=>q(0,-l-14,5,ge,Be,2));if(n===9){q(0,0,190,s,i,7);for(let c=0;c<44;c++)L(0,0,c*Et/22,()=>v("M-6 -95L0 -183L6 -95Z",o,null));q(0,0,96,s)}for(let c of[1,-1])for(let h of[1,-1])L(610*c,454*h,-c*h*.74,()=>{q(0,0,122,r,Be,9),q(0,0,103,s,o,6);for(let u=0;u<12;u++)L(0,0,u*Et/6,()=>pt(0,-81,15,o));Gl(0,0,2,o)})})}function Ge(n,e=22,t=d){D(n,d,e+6),D(n,t,e),ct.save(),ct.translate(-e*.16,-e*.17),D(n,t===d?"#31464b":ar,e*.15),ct.restore()}function ht(n,e,t=0,i=1,s="point",r=1){L(n,e,t,()=>{s==="point"?(v("M-4 -18 Q-1 -51 34 -52 Q48 -51 47 -36 L90 -47 Q118 -53 122 -37 Q126 -23 96 -19 L65 -11 C94 -9 87 11 75 15 C90 27 72 45 55 41 C38 56 8 46 1 29Z",ge,d,6),v("M27 -31 Q53 -56 58 -28 Q61 -12 40 -7 Q46 15 33 19",ve,d,5),D("M65 -11Q43 -7 51 7 Q55 17 75 15 M57 15Q40 27 55 41 M13 4L23 0 M14 14L24 10",d,4)):s==="open"?(v("M0 21 Q12 45 40 41 L83 56 Q104 62 99 43 L73 26 L111 32 Q134 30 116 11 L77 3 L113 -5 Q136 -17 109 -28 L57 -18 Q41 -21 51 -34 C74 -73 44 -76 19 -42 Q4 -27 0 -17Z",ve,d,6),D("M32 -21Q55 -5 40 17 M16 -5L28 0 M16 7L28 12",d,4),D("M66 -10L110 -18 M70 14L108 20",ge,8)):(v("M0 -28 Q2 -56 29 -54 Q55 -61 65 -42 Q94 -40 88 -12 Q100 5 82 22 Q73 49 46 43 Q12 51 0 21Z",ge,d,6),v("M38 -43 C-1 -14 28 7 49 -9 Q72 -34 42 -38 Q75 -27 60 -7",ve,d,5),D("M60 -7Q46 12 80 14 M63 14 Q53 30 81 30 M14 10L29 13 M9 20L24 23",d,4)),ne(-17,-29,26,63,13,Xe,d,5),ne(-14,-26,14,49,6,ge)},i*r,i)}function mn(n,e,t=0,i=1,s=1,r=$){L(n,e,t,()=>{v("M-22 -26 Q-33 1 -25 18 Q-19 29 14 25 Q87 43 103 13 Q111 -21 80 -35 Q56 -46 25 -21 L18 -29Z",r,d,6),v("M-27 8 Q-6 1 18 10 Q80 28 102 3 Q111 40 30 31 L-20 25Q-34 23 -27 8Z",Xe,d,5),D("M18 -16 L30 -5 M28 -22 L40 -12 M40 -27 L48 -20",d,4),K(72,-19,15,6,ve,null,0,.19),ne(-25,-36,48,18,9,ge,d,5)},i*s,i)}var{sin:mt,cos:tn,abs:Zl,pow:Tx}=Math,kn="#8cd7bc",go="#375c8b",Ms="#573554",bn="#171922",_o="#ffbd80",vs="#c4653f",fi="#ffe683",Wl="#ff8281",wi=n=>mo(n,0),Ei=n=>.5+.5*tn(n),Ax=n=>1-.94*Ei(2.3*n+1.2)**95;function ts(n,e,t,i,s=0,r=0,o=!1){L(n,e,0,()=>{for(let a of[-1,1]){let l=a*14;K(l,0,14.4,21,ge,d,3,a*.09),L(l+s,r,-.07,()=>{K(0,0,8.6,13,bn,null),v("M-10 -8L1 -2L-10 2Z",ge,null),q(2,-8,2.4,ge)}),o&&L(l,0,0,()=>D("M5 -20l4 -8 M10 -16l7 -6 M13 -11l8 -3",d,3.8),a,1)}},t,t*Ax(i+.01*n))}function Hh(n,e,t=0,i=1,s=0){L(n,e,t,()=>{v("M-25 -9 Q0 0 26 -15 C23 18 -14 26 -25 -9Z",bn,d,3),v("M-20 -6 Q2 1 22 -11 L19 -3 Q0 6 -16 1Z",ge,null),v("M-11 10Q-1 1 11 9Q0 16 -11 10Z",Te,null),D("M-28 -5Q-26 -13 -20 -12",d,3)},i,i*(.81+.19*mt(s)))}function Ql(n,e,t,i){L(n,e,.08,()=>{K(0,0,9,14,bn,d,3),v("M-7 6Q0 -1 6 7Q-1 17 -7 6Z",Te,null)},t,t*(1+.3*mt(i)))}function sn(n,e,t,i=Pe){q(n,e,t,$,d,3.5),q(n,e,t*.7,i,d,2.5),q(n-t*.22,e-t*.25,t*.2,ge)}function kh(n,e,t=1,i=0,s=Te){L(n,e,i,()=>{v("M0 24C-52 -10 -13 -34 0 -11C16 -37 49 -10 0 24Z",s,d,3.6),D("M-18 -5Q-16 -12 -10 -10",ve,4)},t)}function ys(n,e,t,i){L(n,e,.4*mt(i),()=>{pt(0,0,t+4,d),pt(0,0,t,fi)},.25+.75*Ei(i))}function Nd(n,e,t,i,s=Pe,r=!0){L(n,e,i,()=>{ne(-74,-11,148,22,6,s,d,4),ne(-53,-7,128,14,4,ve,d,3),D("M-40 0H69",Bt,2),D("M-64 -8V8 M-59 -8V8",$,2),r&&v("M36 0l-4 25 8 -6 7 6 1 -25Z",Te,d,2)},t)}function Xl(n,e,t,i,s){L(n,e,0,()=>{for(let r=0;r<t;r++)Nd(6*mt(r*3+s),-12-22*r,1+.1*mt(r*5),.03*tn(r*2+s),[Pe,Dt,$,go][r%4],r>0)},i)}function Ud(n,e,t,i,s,r=Pe){let o=tn(s*6);L(n,e,i,()=>{wi(()=>{v("M0 -18Q48 -48 99 -30L95 41Q54 28 0 54Z",r,d,5),v("M0 -22Q42 -54 90 -37L86 31Q49 20 0 46Z",ve,d,3.5),D("M14 -19Q43 -40 80 -30 M13 -9Q43 -29 66 -23M13 2Q45 -18 80 -9M13 14Q43 -6 69 1M13 25Q45 6 80 14",Bt,3)}),Zl(o)>.035&&L(0,1,0,()=>{v("M0 -24 Q43 -69 88 -56L82 12Q35 13 0 44Z",ge,d,3.5),D("M13 -25Q36 -47 71 -49M13 -14Q35 -36 67 -38M13 -2Q34 -26 77 -28M13 12Q35 -13 63 -13",Bt,3)},o,1),v("M-4 45L-3 69 3 63 11 68 6 45Z",r,d,3)},t)}function Fd(n,e,t,i){L(n,e,i,()=>{wi(()=>{for(let s=0;s<7;s++)L(55-1.35*s*s,16-16*s+.58*s*s,1.15-.18*s,()=>{v("M0 0Q-22 -13 2 -35Q16 -12 0 0Z",s%2?$:fi,d,3),D("M0 -1L1 -23",Bt,2)});D("M56 18Q54 -38 0 -59",d,7),D("M56 18Q54 -38 0 -59",$,3)})},t)}function wx(n){ne(-10,-36,20,86,7,et,d,4);for(let e=0;e<5;e++)D("M-9 "+(e*12-24)+"l18 7",$,3.5);v("M-18 -42V-211L0 -257L18 -211V-42Z",kn,d,6),v("M-15 -51V-209L0 -247V-51Z",ge,null),D("M0 -225V-56",Sn,3),v("M-57 -21L-53 -46L-15 -49L0 -66L16 -49L54 -46L60 -21L43 -33L0 -26L-43 -33Z",$),sn(0,-39,13),sn(0,47,14),ys(15,-81-100*Ei(3*n),21,n*4)}function es(n,e,t,i=ge){q(n,e,t,i,d,3.6),L(n,e,0,()=>D("M-11 4Q-16 -8 -4 -10Q8 -11 7 0Q6 8 -2 4",i===ge?"#b5997f":$,2.5),t/18)}function Ex(n){let e=mt(n*3.3),t=tn(n*3.3),i=mt(n*5.6);Xl(180,-5,3,1.14,n),Xl(-190,-5,2,1,n+1),Ge("M-35 -114Q-110 -91 -105 -24",23),Ge("M28 -110Q111 -175 136 -89",23),mn(-105,-25,0,.65,-1,Te),mn(138,-95,-.055,.66,1,Pe);let s=-183+8*e,r=-167+14*t;Ge("M-62 -177 Q-145 -45 "+s+" "+r,21),L(s,r,-.19-.12*t,()=>wx(n),.93),ht(s+25,r+7,.35,.58,"fist",-1);let o=-151+10*i;Ge("M44 -188 Q135 -85 196 "+o,22),L(0,0,0,()=>{v("M-61 -217Q-36 -241 55 -206L107 -83Q29 -33 -86 -81Q-57 -124 -61 -217Z",go,d,7),v("M-67 -218Q-60 -153 -111 -86Q-44 -26 55 -68L109 -82L70 -112Q24 -105 -25 -129Q24 -145 45 -190Z",ve,d,6),D("M-82 -87Q-11 -51 73 -81M-88 -96Q-22 -65 65 -90",Bt,5),D("M-24 -129Q-46 -119 -61 -115M-63 -106Q-49 -96 -8 -98",d,4),v("M-86 -202 Q-114 -190 -111 -147L-64 -130L-52 -203Z",Pe),sn(-72,-190,19,Dt)},1-.04*e,1+.052*e),L(-11+9*t,-273-9*e,.09*e-.09,()=>{for(let a=0;a<11;a++)es(-79*tn(a*.315),-17-61*mt(a*.315),25);K(3,-2,79,69,_o,d,6),q(-68,12,20,_o,d,4),D("M-78 10Q-67 1 -66 18",vs,5),v("M-55 4Q-23 47 5 19 Q39 7 73 3Q96 79 25 117Q-38 126 -59 44Z",ve,d,6);for(let a=0;a<8;a++)es(11-58*tn(a*.45),32+64*mt(a*.45),22);K(11,54,45,33,ge,null),K(17,59,19,13+9*Ei(n*4),bn,d,4),K(19,68,12,5,Te,null),L(14,22,0,()=>wi(()=>v("M0 0Q16 -9 31 5Q42 14 51 2Q49 36 7 21Q2 17 0 0Z",ge,d,3))),D("M-37 -4Q-19 14 -5 -4 M21 -4Q36 12 50 -6",d,6),D("M-43 -16Q-34 -16 -15 -30 M16 -31Q24 -18 50 -21",d,13),D("M-43 -16Q-34 -16 -15 -30 M16 -31Q24 -18 50 -21",ve,7),K(14,16,25,18,ot,d,4),K(8,10,10,4,ve,null);for(let a=0;a<5;a++)es(a*26-61,-57+Zl(2-a)*3,19);Fd(0,-4,1.46,-.04)}),L(194,o,.105+.1*t,()=>{v("M-58 -106H68Q29 -95 58 59Q62 93 31 93H-91Q-55 81 -63 47Q-83 -72 -58 -106Z",Xe,d,5),ne(-70,-108,148,27,12,ve,d,4),ne(-103,64,142,29,14,Xe,d,4),K(-91,78,11,14,Bt,d,4);for(let a=0;a<8;a++)D("M-44 "+(-64+14*a)+" h"+(a%3===0?51:75),et,4);D("M-41 -62v14",Te,12),sn(26,36,17)}),ht(218,o+11,.3,.51,"fist"),ys(-127,-289,22,5*n),ys(138,-323,29,4*n)}function Rd(n,e){let t=mt(3*e),i=tn(3*e),s=[Dt,et,Pe,Sn][n];Ge("M11 -62Q43 -38 31 -13",15),mn(31,-12,0,.36,1,s),L(0,0,0,()=>{v("M-45 -165 Q-56 -86 -83 -37 L68 -29Q74 -95 45 -168Z",s),D("M-67 -47L66 -39",$,5),v("M-39 -166Q-59 -122 40 -73L67 -107Q-11 -135 -13 -176Z",Xe),sn(28,-148,12),L(2+i*5,-213-7*t,.12*t,()=>{let r=[vs,d,ge,Ms][n];for(let o=0;o<9;o++)q(-64*tn(o*Et/8),-13-43*mt(o*Et/8),20,r,d,4);if(K(0,-3,65,59,n===1?"#d99261":_o,d,6),(n===2||n===0)&&(v("M-55 13Q-23 27 13 19L48 18L65 5Q68 60 26 85Q-39 65 -55 13Z",r,d,4),D("M-30 37Q-29 53 6 62 M34 59L43 42",n===2?Bt:et,4)),ts(8,-6,1.25,e,n===3?4:n===0?2:-3,n===3?-5:5),n===0||n===3?Ql(20,34,.83,e*3):Hh(13,34,0,.8,4*e),K(21,14,20,12,ot,d,4),n===3)v("M-55 -37Q-18 -93 16 -92Q62 -79 72 -41Z",Te),ne(-60,-50,134,22,8,et,d,4),sn(15,-39,13);else if(n===0||n===1)Fd(-5,-7,1.05,-.1);else{for(let o=0;o<4;o++)es(-44+o*22,-47,16);for(let o of[-11,27])q(o,-2,19,null,d,3)}})},1-.035*i,1+.035*i)}function Od(n){L(0,0,.18+.25*mt(8*n),()=>{v("M2 -15Q-10 -59 4 -102L13 -92L10 -114Q23 -146 55 -154L58 -112L43 -98L57 -100Q48 -41 2 -15Z",kn,d,4),D("M-5 20 Q6 -37 42 -126",d,5),D("M11 -39L35 -68M22 -80L34 -93",Dt,3)})}function Cx(n,e){let t=e?1:0,i=mt(n*5+t),s=tn(n*7);L(-86,-7,0,()=>{Rd(t+1,n+1),Xl(-46,0,4,.91,n+3);let o=-45+10*s;Ge("M27 -150Q94 -115 "+o+" -102",15),L(o,-108,e?-.61:-.79,()=>Od(n),e?.73:.81),ht(o+15,-111,.35,.37,"fist",-1),Nd(-27,-89,.96,.06,ve)},.98),L(84,-6,0,()=>{if(Rd(e?3:0,n+.6),e){ne(-72,-26,139,25,8,Bt,d,5),ne(-56,-42,111,19,6,$,d,5);let o=.24*mt(n*4);L(16,-108,o,()=>{q(0,0,70,go,d,5);for(let a=0;a<3;a++)K(0,0,67,67*Zl(mt(a*1.04+n))+.1,null,kn,2.6,1.23);K(0,0,69,16,null,$,5,.33),q(0,0,18,$,d,4),pt(0,0,14,ge),wi(()=>{sn(21,-63,9),pt(32,33,9,fi)})}),Ge("M37 -156 Q104 -130 70 -63",15),ht(70,-63,2.5,.38,"point")}else{Xl(13,0,2,1.06,n),Ud(-4,-100+7*i,.95,.065*i,n+.5,Dt);for(let o of[-1,1])ht(72*o,-87+9*i,.42*o,.37,"fist",o)}},1.015);let r=Ei(2.8*n+t);L(-5,-268-52*r,.21*i,()=>{v("M-30 3Q-46 -17 -22 -15Q-9 -40 13 -23Q37 -21 33 0Q43 22 14 18Q-4 23 -14 11Z",ve,d,4);for(let o of[-1,0,1])q(13*o,-4,3.4,d)},.77*r+.04)}function Lx(n,e,t,i,s,r){let o=42*mt(s),a=36*tn(s);L(n,e,t,()=>{v(`M0 0 C-95 -130 -109 ${48+o} -223 ${-39+a} L-192 ${-2+a} L-226 ${19+a} C-116 ${92+o} -78 -79 -13 33Z`,r,d,5),D(`M-6 14 C-84 -100 -113 ${70+o} -188 ${-1+a}`,$,4)},i)}function Rx(n,e,t){let i=mt(4*n),s=tn(4*n),r=t?Te:go;for(let l of[1,-1]){let c=-115+27*s*l,h=93-i*32*l-27*l;Ge(`M-4 6 Q-21 ${105+21*s*l} ${c} ${h}`,17),mn(c,h,-.42-.26*i*l,.52,-1,e?Te:$)}if(t||Lx(-12,-75,.35+.12*s,.89,4*n,e?Te:kn),e)v("M32 -87Q56 37 -53 62L-99 13Q-29 4 -36 -87Z",t?Dt:Pe,d,5),D("M-86 16L-47 51Q-14 39 7 15",$,6),D("M-57 20Q-24 12 -13 -15M-64 11Q-23 -13 -27 -25",t?kn:et,5),v("M-32 -73Q12 -30 36 -76L27 -92L-27 -94Z",Xe,d,5),sn(11,-41,13,kn),L(-19,-80,0,()=>{for(let l=0;l<7;l++)q(-8*l,-10+l*3+7*mt(4*n+l),4+l*.34,fi,d,2.4)});else{v("M-54 -79L41 -83Q58 -5 -11 34L-72 9Z",r),v("M-46 -77L21 -45L37 -85Z",ve);for(let l=0;l<3;l++)q(17-l*7,-37+l*18,5,$,d,2.5);v("M-57 -14L21 12L7 27L-65 5Z",et),sn(1,14,9),t&&(v("M-54 -36L31 -14L44 -59L-31 -77Z",$,d,4),D("M-26 -71L-34 -35M-7 -65L-15 -29M11 -60L3 -24M29 -55L21 -20",Bt,6))}let o=-128-20*mt(2.5*n),a=-34+25*s;Ge(`M-42 -61 Q-108 ${-98+30*s} ${o} ${a}`,16),(!t||e)&&ht(o,a,.19*i,.45,"open",-1),t&&!e&&L(o+4,a+13,.3*s,()=>{q(0,0,55,et,d,6),q(0,0,45,$,d,4),q(0,0,34,Pe,d,5),pt(0,0,30,fi,6,.48),sn(0,0,11,kn)}),L(11,-136+6*i,-.14+.1*s,()=>{let l=e?t?bn:vs:bn;if(e&&!t)for(let h=0;h<6;h++){let u=mt(h*.78-4*n);q(-40-h*21,-33+21*u,42-4*h,l,d,5),D(`M${-47-h*21} ${-38+21*u}l12 -7`,ot,5)}let c=t&&!e?"#ca794a":_o;if(K(-9,-11,67,64,l,d,5),q(-50,20,19,c,d,5),K(7,7,61,55,c,d,5),ts(30,2,1.23,n,4,e?2:-2,e),K(59,18,16,10,ot,d,4),K(1,25,11,7,e?Wl:ot,null),e)if(v("M22 37Q32 28 40 36Q48 43 55 36Q50 56 25 46Z",Pe,d,3),q(-48,37,9,$,d,3),t){v("M-58 56Q-75 3 -66 -32Q-27 -100 57 -46L61 -22Q-20 -33 -16 55Z",bn,d,5);for(let h=0;h<5;h++)D(`M-57 ${7*h+10}L-23 ${7*h+9}`,h%2?go:$,4);ne(-63,-50,129,18,4,$,d,4),sn(37,-41,16,kn),D("M37 -58Q21 -83 43 -88L52 -76",d,16),D("M37 -58Q21 -83 43 -88L52 -76",$,8)}else v("M-50 -44 Q-42 7 -20 -6Q3 -15 10 -48Q28 -22 53 -25Q69 -45 42 -59Q-34 -89 -50 -44Z",l),es(-39,-5,18,l),es(-52,12,15,l),D("M-60 -28 Q-7 -55 52 -48",d,12),D("M-60 -28 Q-7 -55 52 -48",$,6),sn(4,-44,11,kn);else Hh(29,38,.03,.83,n*4),v("M-56 14Q-63 -64 -1 -63Q47 -82 60 -26L-1 -22Q-5 -2 -35 -9L-39 13Z",l,d,4),t?(v("M-78 14L-66 -46L-89 -75Q-18 -145 35 -84L13 -62Q56 -55 67 -17L-26 -20L-44 35Z",$,d,6),v("M-71 -46L-96 -78Q-16 -147 46 -83L25 -60Q-15 -101 -71 -46Z",Pe),D("M-61 -14Q-29 -29 47 -28",ve,6),sn(-46,-19,14)):(v("M-67 -30 Q-112 -58 -80 -84Q-52 -103 -27 -89Q46 -94 65 -42Z",Pe),ne(-66,-51,132,16,4,et,d,4),D("M-71 -55Q-72 -81 -44 -78",ot,5),sn(-51,-42,12),L(-52,-51,-1.65+.08*mt(4*n),()=>Od(1.13),.67))},1+.04*s,1-.05*s)}function Id(n,e=!1){let t=mt(n*3),i=tn(n*3);L(0,-194+15*t,.09*i,()=>{for(let r of[1,-1]){let o=-r*(89+12*i);L(o,-8-19*r*t,-.12*r+(e?.26:0),()=>Rx(n+(r===-1?.74:0),r===-1,e),r*.935,.935),Ge(`M${o+r*20+(e?14:0)} ${-69-20*t*r}Q${-32*r} ${18+r*12*i} ${-26*r} ${-44+r*7*t}`,16),ht(-27*r,-44+7*r*t,.23,.43,"fist",r)}let s=e?34:0;kh(s,-131+8*t,.8+.16*i,-.05+.16*i);for(let r=0;r<3;r++){let o=(n*.6+r/3)%1;kh(s+19*mt(n*4+r),-145-64*o,.57*mt(o*Et),.4*i)}e?L(-4,98+20*i,.4*mt(n*3),()=>{kh(0,0,1.9),D("M-72 42L62 -33",d,12),D("M-72 42L62 -33",$,6),v("M53 -19L79 -43L41 -41Z",$,d,4)}):Ud(-12+18*i,100+16*t,1.1,.2*i,n)})}function Ix(n){let e=mt(n*4),t=tn(n*4),i=mt(n*5);v("M-127 -161 Q-155 -26 -67 -24 L73 -37 Q105 -98 12 -179Z",et,d,6);for(let c=0;c<2;c++){let h=-98+c*47,u=`M-112 ${h-37} Q-177 ${h+27} -48 ${h+34}Q119 ${h+33} 87 ${h-24+15*e}`;D(u,d,44),D(u,Te,34),D(u,Pe,14);for(let f=0;f<7;f++)L(-116+32*f,h+33-(f-3)**2*2.2,.18*(3-f),()=>{D("M0 -15 Q-9 0 1 12",et,4),q(-9,-8,3,ot)})}let s=148+14*e,r=-185+17*i,o=`M39 -24 Q184 28 ${s} ${r}`;D(o,d,35),D(o,Pe,24),D(o,ot,6),L(s,r,.1+.2*e,()=>v("M-11 11L-41 19L4 -58L39 23L10 11Z",Te,d,5));let a=53+14*t,l=-115+23*e;Ge(`M-21 -161Q29 -78 ${a} ${l}`,22),ht(a,l,.36*e,.59,"point"),Ge("M-86 -163Q-180 -187 -161 -97",20),ht(-161,-97,.72,.53,"fist"),L(-47,-211+9*i,.08*e,()=>{wi(()=>{v("M47 -43Q98 -45 119 -101Q140 -4 74 6Z",$,d,6),D("M110 -63Q106 -26 86 -20",Xe,6),v("M61 -10 L122 -20Q120 24 70 34Z",Te)}),K(2,-7,85,79,Pe,d,6),v("M-58 11Q-67 59 -30 68L-24 58L-11 86L2 77L22 98Q35 58 53 68Q92 33 69 0Z",bn),v("M-57 3Q4 39 67 -2Q65 78 -40 38Z",ve,d,4);for(let c=0;c<6;c++)D(`M${-36+c*17} ${15-Zl(3-c)*2}l4 ${25+4*mt(c)}`,d,3);ts(14,-10,1.51,n,4,3),D("M-43 -51L14 -25 56 -52",d,13),K(29,11,24,15,Te,d,5),v("M-55 -57L-68 -97L-28 -77L-5 -115L18 -77L51 -101L40 -58Z",$,d,5),ne(-56,-71,99,18,6,fi,d,4),sn(-4,-68,14);for(let c=0;c<3;c++)es(-66,-31+c*26,19)}),ys(117,-270,29,n*6),ys(-173,-64,21,n*7)}function Pd(){v("M-42 -12Q-61 -38 -77 -26Q-94 -16 -79 2Q-91 23 -71 28Q-53 33 -45 12L42 12Q65 39 77 22Q87 9 75 -2Q88 -20 69 -28Q52 -34 39 -12Z",ve,d,5),D("M-73 -17Q-66 -24 -59 -16M-32 -4H35",ge,6)}function Dd(n,e){let t=mt(n*5),i=tn(n*5),s=mt(n*8),r=[Ms,vs,"#a54139"][e],o=[bn,"#8e3d2e",et][e],a=Tx(Ei(n*3.6),3);for(let l of[-1,1])L(l*59,-36,.12*i,()=>{e===0?(v("M-11 10Q35 -3 28 -63Q63 -4 19 45Z",r,d,6),v("M8 10Q31 1 33 -19Q40 4 25 20Z",ot,d,3)):e===1?L(0,0,.17*t,()=>{v("M-12 27C4 -2 44 25 46 -35Q41 -96 7 -90Q-36 -84 -12 27Z",o,d,5),v("M2 -9Q-22 -86 13 -73Q48 -63 30 -14Z",Wl,d,4)}):(v("M-15 2Q39 -31 59 19C68 87 21 101 15 44L14 27Z",o,d,6),D("M36 17Q49 34 35 55",ot,6)),v("M-23 1Q-24 -27 -10 -50Q-10 -67 -6 -72Q-2 -41 18 -14L0 9Z",$,d,5),D("M-13 -38L2 -38M-21 -14L12 -19",Bt,5)},l,1);v("M-80 -7 L-94 -16L-78 -43Q-39 -90 -12 -72L-20 -92L5 -82L20 -93L29 -71Q69 -67 83 -24L98 -7L82 -7L94 34L76 27L67 54Q42 72 0 77Q-45 76 -74 43L-84 57L-86 24L-100 30Z",r,d,6),L(0,41,0,()=>{v("M-64 -19C-67 88 52 113 65 -18Z",o,d,5),v("M-56 -14Q-57 55 -3 59Q50 60 57 -18Z",bn,d,5),wi(()=>v("M29 46L40 14L47 31Z",ve,d,3));let l=13*i,c=103+11*s;v(`M-27 37Q-31 78 ${l-31} ${c}Q${l} ${c+31} ${l+31} ${c}Q31 63 27 37Q-3 21 -27 37Z`,Wl,d,5),D(`M-2 41Q-4 67 ${l} ${c-11}`,Pe,4),D(`M${l+16} ${c}l6 -10`,ve,5),wi(()=>v("M-5 -2L8 24L19 0Z",ge,d,3))},1,.67+.12*t+.17*a),L(0,.9*s,0,()=>{ts(1,-7,1.74,n,e?6:0,-5),e===0&&D("M-50 -53Q-23 -48 0 -30Q19 -46 54 -54",bn,11),e===1&&D("M-55 -36Q-35 -60 -17 -56 M3 -54Q19 -65 39 -49",d,7),e===2&&D("M-66 -37Q-23 -38 -5 -27 M13 -23L46 -52",d,8),wi(()=>{v("M25 28L36 72Q52 62 54 21Z",ge,d,4)}),v("M2 10 C-76 -23 -99 64 -19 45L-1 37Q22 54 54 37C85 8 40 -18 2 10Z",ve,d,5);for(let l of[-1,1])for(let[c,h]of[[23,24],[32,30],[41,21]])q(l*c,h,3,d);K(0,5,32,21,bn,d,5),K(-6,-3,13,6,ge,null,0,-.3),D("M0 24L-1 37",bn,5)});for(let l of[-1,1]){let c=(n*1.81+(l<0?.5:0))%1;K(l*(60+57*c),52+97*c*c,6*(1-c)+1,14*(1-c)+2,kn,d,2,-.7*l)}}function Px(){v("M-38 -86Q-13 -107 31 -80L75 -28Q84 -2 47 0H-43Q-72 -13 -54 -52Z",Ms,d,6);for(let n=0;n<3;n++)L(-43+n*35,-13,0,()=>{K(0,-20,22,28,Ms,d,4),v("M-7 -19Q10 -28 13 5L-11 3Z",ve,d,4)})}function Dx(n){let e=mt(n*4),t=tn(n*5);wi(()=>v("M13 -38C97 -271 290 -151 282 -29L265 -46L271 -13L139 -39Z",Ms,d,6)),K(0,-128,209,113,Ms,d,6);for(let i of[-1,1]){let s=mt(n*4+i);L(i*163,-195+19*s,.25*i+.085*e,()=>Dd(n+i*1.3,i<0?1:2),-.94*i,.94)}v("M-139 -173Q-6 -103 137 -175L153 -98Q15 6 -152 -103Z",Ms,d,6),v("M-141 -130Q-16 -70 143 -138L150 -83Q4 -6 -149 -86Z",Pe,d,6);for(let i of[-1,1]){L(i*(164+10*e),-8,-.03*i,()=>Px(),i,1);for(let s=0;s<3;s++)L(i*(48+33*s),-71-4*s-5*s*s,-.8*i,()=>{q(0,0,12,$,d,4),q(-3,-2,4,fi)})}L(e*10,-245-24*Ei(3.6*n)**3,.08*t,()=>Dd(n,0),1.1,1.08+.075*e),L(0,-54,.12*e,()=>{sn(0,0,43,et),L(0,1,0,Pd,.385)}),L(47*tn(n*3.6),-376-12*mt(n*3.6),.2*mt(n*5),Pd,.84),ys(-134,-369,23,n*5),ys(154,-336,29,n*6)}function Nx(n){let e=Ei(4*n),t=mt(n*8),i=-181+20*t,s=151-75*e;v("M-135 -150Q-208 -102 -156 -7L47 -9Q72 -64 26 -150Z",et,d,6),v("M-130 -138L-66 -33L10 -142Z",ve,d,5),Ge(`M3 -119Q122 -2 ${s+7} ${i+52}`,19),L(-66,-194-7*t,.03+.09*e,()=>{let o=_o;for(let a=0;a<5;a++)es(-89+a*37,-65+12*mt(a*2),28,vs);K(0,0,110,86,o,d,6),q(-90,18,25,o,d,5),D("M-102 17Q-90 -2 -87 24",Pe,5),v("M-105 -29Q-113 -84 -76 -72Q-65 -110 -7 -97L37 -90Q51 -54 -9 -60Q-39 -30 -63 -48L-80 -14Z",vs,d,5),D("M-77 -58Q-41 -83 1 -79",ot,6),ts(29,-15,1.59,n,5,1),D("M-10 -49Q-2 -70 16 -64M49 -58L74 -55",d,6),K(62,10,26,17,ot,d,4),Ql(76,43,1.46,6*n),K(-12,24,26,13,ot,null);for(let a=0;a<4;a++)q(6+a*10,49+tn(a*3)*4,2.4,d)});let r=`M11 -153Q${s-43} ${i+47} ${s} ${i} Q${s+26} -128 80 -57`;D(r,d,17),D(r,fi,10),L(s,i,.12*t,()=>{v("M-5 83L-5 5Q-26 -4 -23 -47L-14 -46L-11 -21L-6 -21L-5 -51L3 -51L6 -21L12 -22L16 -47H24Q28 -3 6 5L6 83Z",ge,d,4);for(let o=0;o<4;o++)ne(-27,-21+o*9,56,10,5,o===3?$:fi,d,2)}),ht(s+14,i+64,.59,.5,"fist",-1),v("M-112 -46H147Q136 -2 70 -5H-59Q-96 -6 -112 -46Z",Dt);for(let o=0;o<14;o++)L(-65+13*o,-44-20*mt(Et*o/13),.35*mt(o),()=>{K(0,0,23,13,o%2?$:fi,d,3.5),D("M-13 3Q-14 -10 11 -5",Bt,3)});for(let o=0;o<4;o++)sn(-55+o*48,-65-7*mt(o),13);ne(-113,-51,268,16,7,ge,d,4),L(-133,-65+6*t,.1*t,()=>{q(0,0,50,Te,d,5),ts(2,-1,1.08,n+1,4,-3),Ql(14,26,.75,n*4),v("M-2 -42L-40 -54L-15 -57L-15 -77L0 -57L28 -69L18 -54L41 -47Z",kn,d,4),Ge("M-42 -1Q-79 24 -52 41",9),ht(-55,36,.17,.27,"open"),Ge("M39 3Q88 5 72 -40",9),ht(72,-40,-.97,.28,"open")},.86)}function Gh(n,e,t,i,s){L(n,e,i,()=>{v("M-56 -5Q-50 -40 -3 -38Q46 -36 61 -1Z",$,d,4);for(let r=0;r<3;r++)D(`M${-10+16*r} -31l-6 13`,Bt,5);v("M-62 -2H62L45 21H-44Z",Pe,d,4);for(let r=0;r<7;r++)D(`M${-39+13*r} 4l-2 10`,ot,4);ne(-65,-9,130,13,6,ve,d,4),q(-3,-40,10,Te,d,3),D("M-3 -49Q-3 -59 9 -56",Dt,4)},t)}function Ux(n){let e=mt(4*n),t=tn(4*n),i=Ei(4*n),s=38+8*e;for(let r of[-1,1])Ge(`M${43*r+35} -79Q${50*r+31} -27 ${53*r+41} -24`,17),mn(45+r*53,-21,0,.53,r,Te);v("M-14 -176Q-68 -99 -42 -46Q53 -27 119 -53L83 -164Z",ve,d,5),D("M-5 -141L32 -121V-49M103 -70Q79 -45 -45 -66",d,4);for(let r=0;r<3;r++)q(45,-120+r*21,4.8,d);L(s,-199-8*t,.14*e,()=>{for(let r=0;r<5;r++)q(-47+r*23,3-32*mt(r),25,bn,d,4);K(-7,-4,60,54,vs,d,5),v("M-57 -42L-58 -69C-93 -69 -93 -111 -49 -101Q-26 -145 -5 -111Q15 -131 29 -108Q69 -123 67 -83L48 -69L47 -39Z",ge,d,5),ne(-61,-66,112,23,8,Xe,d,4),D("M-31 -69L-38 -86 M-13 -68L-11 -87 M13 -70L20 -89",Bt,4),ts(-26,-2,1.19,n,-4,0,!0),K(-54,16,15,10,ot,d,4),q(30,29,9,$,d,3),Ql(-31,31,.82,5*n);for(let r=0;r<3;r++){let o=(n*1.5+r*.33)%1;K(59+28*o,-24+r*23+33*o*o,5*(1-o)+.5,13*(1-o)+.5,kn,d,2,-1)}}),Ge(`M-16 -126Q-37 -59 -115 ${-83+10*e}`,14),ht(-66,-72+9*e,.4,.4,"open",-1),L(-120,-106+9*e,.045*e,()=>{ne(-82,-6,168,14,6,ve,d,5);for(let r=0;r<3;r++)Gh(-3+r*3*e,-24-r*38,.91,.05*e,n);Gh(21*e,-145-36*i,.86,.2*e,n)}),Ge(`M88 -127 Q156 -50 151 ${-137+13*e}`,14),ht(151,-137+13*e,-1.5,.33,"open"),Gh(147,-184-51*(1-i),.71,.17*t,n),L(-115,-49,0,()=>{v("M-47 -21Q-42 -66 0 -62Q52 -63 50 -20Z",Xe),v("M-52 -21L-38 17H42L52 -21Z",Wl),q(0,-63,9,Pe,d,3),ts(0,-32,.83,n+1,2,-2),Hh(0,-9,0,.63,n*8);for(let r of[-1,1])Ge(`M${20*r} 11Q${32*r} 19 ${36*r} 32`,8),mn(38*r,35,.05,.26,r,$),Ge(`M${45*r} -8Q${86*r} -2 ${75*r} ${-29-14*t*r}`,7),ht(75*r,-29-14*t*r,-1.15*r,.21,"open",r)},.92)}function Bd(n,e,t){n===1?e===0?Ex(t):Cx(t+(e===1?1:0),e===1):n===2?e===0?L(-6,-22,0,()=>Id(t),.92):e===-1?L(0,-8,0,()=>Ix(t)):L(10,-29,-.12,()=>Id(t+3.1,!0),.655):e===0?Dx(t):e===-1?Nx(t):Ux(t)}var{sin:Ye,cos:qt,abs:Mo,max:zd,min:T3,pow:Fx}=Math,bo="#96d6c2",ns="#af5324",kd="#322735",vo="#425260",ql="#df8551",Vd="#ffd199",Gd="#922631",Hd="#a78765",Ox="#57b2ac",Pn="#f79324",Gn="#ffe66c",xo="#ffa66b",Wd="#233954",Tn=n=>{for(let e of[-1,1])L(0,0,0,()=>n(e),e,1)},yo=(n,e=7)=>Fx(.5+.5*qt(n),e),To=(n,e=1)=>(n/e%1+1)%1;function Yl(n,e=!1,t=0,i=!1){for(let s of[-1,1]){let r=17*s;K(r,-6,17,24,ge,d,3.5,.115*s),i||Ye(n*2.51)>.996?D("M"+(r-9)+" -5q7 -8 18 0",d,4):L(r+t+3*Ye(3*n),-3+3*qt(n*3.4),-.04*s,()=>{K(0,0,10,16,d,null),v("M-11 -8L1 -4L-12 0Z",ge,null),q(4,-9,2.8,ge)})}e&&Tn(()=>v("M1 -22 Q13 -23 40 -40 Q42 -25 2 -15Z",d,d,2))}function $l(n,e,t=0){let i=[d,d,Bt,vo,ve,et,d,Xe][n%8],s=[xo,Vd,ql,Te,Vd,xo,xo,ql][n%8];if(Tn(()=>{if(n===4||n===7||n===5)for(let r=0;r<4;r++)q(42+5*Ye(r),-31+14*r,17,i,d,4);q(46,6,13,s,d,4),D("M44 8q8-11 10-2",et,3)}),v("M-44 7C-57 -28 -36 -55 -6 -56Q51 -60 46 5C66 52 -40 77 -44 7Z",s,d,5),n===0)v("M-36-28Q-15 -66 35-36Q7 -49 -13-39Q-29-14-44-2L-49-28Z",i),v("M-65 -25Q-44-58 17-56Q38-59 54-37Q33-31-65-25",Pe),v("M-68-23Q-57 -50-20-53L-5-82L27-83L35-51Z",Te),D("M-58-27Q-16-44 50-37",$,5),v("M-50-24L-47 13L-28-31Z",et,d,3);else if(n===1||n===6)v("M-50 1Q-69-48-34-50Q-52-65-56-65Q-30-68-15-51Q-15-76 16-74Q11-66 11-55Q47-66 46-28L29-39Q6-40-15-23L-17-39Q-32-16-50 1Z",i),D("M-45-28q4-12 18-14M4-49l9-3",vo,4),n===1&&(v("M-56-43L-48-83L29-89L38-51Z",Dt),D("M-49-58L34-66M-48-66L33-74",$,5),ne(-61,-53,117,13,6,d,d,4));else if(n===2||n===3)v(n===2?"M-45-8C-66-30-64-48-35-41Q-53-83-7-64Q7-85 34-62Q58-42 42 -19Q1 -60-45 -8Z":"M-44-9L-55-31L-41-26L-56-52L-26-42L-32-70L-4-53L1-69L20-49L46-58L42-34Q-16-44-44-9Z",i),D("M-41-27q12-13 23-15",n===2?$:bo,3),n===3&&ne(-46,-42,95,11,4,ge,d,3.5);else if(n===4){v("M-48-22L-62-86L-22-68L2-105L24-68L61-91L48-22Z",$);for(let[r,o]of[[-62,-86],[2,-105],[61,-91]])q(r,o,7,Gn,d,3);ne(-54,-49,109,22,5,Pn,d,4);for(let r=-2;r<=2;r++)q(20*r,-38,6,r%2?Xe:Pe,d,2)}else n===5?(v("M-50-21Q-54-58-23-58L-9-72Q29-58 58-59L48-26Q2-36-50-21Z",Pe),D("M-42-31Q7-42 46-36",Gn,5)):(ne(-50,-46,101,14,6,ve,d,4),n===7&&D("M-24 -52Q-22-75-37-74 M-20 -55q6-18 17-12",d,4));if(L(4,0,0,()=>Yl(e,t===1,3,t===3)),n===5||n===7){for(let r of[-1,1])K(4+18*r,-4,19,17,null,d,4);D("M-15-12L-42-20",d,4)}if(t===2||t===3)K(6,30,13,10+5*qt(e*9),d,d,3,-.2),K(4,34,8,3,Te,null);else{let r=t===1;v(r?"M-24 39Q-13 15 7 23Q20 27 37 23Q26 46-24 39Z":"M-28 17Q3 28 33 14Q36 37 12 41Q-19 44-28 17Z",ge,d,3.5),D(r?"M-12 29L-13 38M1 23L1 38M18 25L16 36":"M-14 23L-11 32M-1 26L1 40M17 21L20 36",d,2.7)}K(13,13,17,10,n===3?Pe:Te,d,3.8,-.18),K(17,9,6,2.8,ge,null)}function hr(n,e=0){L(0,0,e,()=>{q(0,0,46,ns,d,4),q(-2,-4,44,$,d,4),q(-2,-4,35,Pn,Bt,3),D("M-39 0A37 37 0 0 1-7-40M15 27Q29 20 30 12",Gn,5),v("M-2 -34L5 -13L25 -5L6 3L-2 26L-10 4L-28 -5L-9 -12Z",Gn,Bt,2),pt(-13,-27,10,ge)},n/50)}function Bx(n,e){let t=n<0,i=(t?4.52:4.13)*e+(t?0:1.6),s=101+15*Ye(i*.56);L(-14*n,0,0,()=>{for(let o=0;o<2;o++){let a=i+o*1.4,l=Mo(Ye(a))*10,c=s-243+103*o,h=-101-9*o-l;if(L(c,h,.05*Ye(a),()=>{for(let f of[-1,1]){let m=-23+40*f*qt(a),_=-15-h-19*zd(0,f*Ye(a));Ge("M0-12Q"+(m+45)+" 10 "+m+" "+_,16),mn(m,_-6,-.18-.15*zd(0,f*Ye(a)),.49,1,t?Pn:Te)}Ge("M25-54L31-109",16),v("M-32 -5Q-23 -67 26 -78L62 -59Q77 -35 39 -1Q12 21-32 -5Z",t?o?et:Pe:o?Dt:Sn),D("M-22-9L12 1M-21-20L18-9",$,4),v("M18-68L62-45L32-35Z",ve),L(30+6*Ye(a),-117-10*o+7*qt(a),.2+.08*qt(a),()=>$l(o?t?0:1:t?5:6,e+.4*o,o?1:2),.95);let u=o?49:94;o||(Ge("M18 -47 Q"+(60+17*Ye(a))+" -5 "+u+" -50",15),ht(u,-50,-.23,.36,"open"))}),o)for(let u=0;u<2;u++)Ge("M"+(c+21)+" "+(h-42)+"Q"+(c+42)+" "+(h+4)+" "+(s-77-9*u)+" "+(-149+38*u),15)}L(s,-97,-.3*Ye(i*.56),()=>{hr(92);for(let o=0;o<24;o++)L(0,0,Et*o/12,()=>D("M77 0h6",et,2.5));q(0,0,42,Dt,d,4),v(t?"M-5 -33H6V-7H32V5H6V31H-5V5H-32V-7H-5Z":"M-32-7H32V7H-32Z",Gn)});for(let o=0;o<2;o++)L(s-73-o*9,-149+38*o,.03,()=>ht(-21,1,-.52,.45,"fist"));let r=Ye(i*.56);for(let o=0;o<3;o++){let a=To(e+o/3,1.76);L(s-34+78*o/2+14*Ye(6*a),-197-96*Ye(a*Et)-o*13,.26*o,()=>hr(18+o*2,i),.25+.73*Mo(Ye(7*e+o)),1)}L(s+57,-223,0,()=>pt(0,0,12+9*r,Gn))},-n*.935,1)}function zx(n){let e=n*3.75,t=Ye(e),i=yo(e*.5,3);L(0,-200,0,()=>{q(0,0,197,et,d,6),q(0,0,188,$,d,4),q(0,0,176,Pe,d,4),q(0,0,144,Sn,d,5);for(let s=0;s<24;s++)L(0,0,Et*s/12+.405*n+.16*Ye(e*.6),()=>{s%3===0?(ne(-11,0,22,143,4,Bt,d,4),D("M-6 0V139",$,4),q(0,161,13,ve,d,3),q(0,161,6,Pe)):(D("M-17 148L-21 171",$,4),pt(0,161,11,$)),s%2===0&&q(0,190,5,ge,d,2)})}),Tn(s=>{let r=e+s*1.57,o=211+17*Ye(r),a=-171-42*qt(r);Ge("M51 -150Q222 3 "+o+" "+a,25),ht(o,a,-.68+.3*qt(r),.62,"open");for(let l=0;l<4;l++){let c=To(n+l*.3+s*.12,1.24);L(222+38*Ye(Et*c)+l*3,-225-(89+22*l)*Ye(Et*c),0,()=>hr(23-l*1.5,r),.2+.8*Mo(qt(r*2+l)),1)}pt(202,-329,11+7*Ye(r),ge)}),L(0,-25,.03*t,()=>{v("M-89-7Q-119-98-64-151L59-161Q111-118 89-7Z",Dt),v("M-48 -140L0 -24L58-144Z",Xe),Tn(()=>v("M5 -28L63-65L42-78L72-91L61-144L48-136Z",Sn)),Tn(()=>v("M0-109Q72-145 42-77Q27-78 0-100Z",Pe)),q(0,-101,15,$,d,4);for(let s=0;s<2;s++)q(31,-48+24*s,7,$,d,3);L(7*t,-202-14*i,.07*t,()=>{Tn(()=>{v("M53 -47Q112-131 117-115Q117-70 86-23Z",d),v("M71 -53L107 -97L93 -52Z",ot)}),v("M-106 -12C-110-142 107-135 105-11L126-24L108 6L123 9L93 33Q81 83 2 88Q-80 86-101 38L-123 17L-104 14L-129-15Z",kd,d,7),v("M0 -54C-39-105-94-46-73-3Q-120-10-94 35Q-78 74 1 87Q80 80 93 44Q117 -5 72-5Q82-93 0-54Z",xo),L(0,-27,.06*t,()=>Yl(n,!0,0),1.63,1.5),q(28,-32,39,null,$,6),D("M63 -14Q113 126 140 -16",d,7),D("M63 -14Q113 126 140 -16",$,4),L(0,13,0,()=>{v("M-76-6Q-8 17 74-4Q57 68-4 62Q-48 60-76-6Z",d),v("M-65 1Q-12 18 63 2L50 21Q-16 36-58 14Z",ve,null);for(let s of[-42,-22,1,22,43])D("M"+s+" 7v17",d,3);Tn(()=>v("M40 7L57 3L48 38Z",ge,d,3)),v("M-31 50Q-20 31-6 42Q15 36 21 51Q-10 62-31 50",Te,null)},1,.8+.14*Ye(11*n)+.32*i),K(0,-4,44,21,ve,d,5),K(-1,-11,30,16,d),K(-9,-17,11,4,ve,null),L(-6,-94,-.1-.06*t,()=>{v("M-54-55L45-55L42-4H-43Z",d),ne(-53,-61,100,13,6,vo,d,4),v("M-48-30H44V-8H-46Z",Te),ne(-77,-12,156,19,7,d,d,4),D("M-68-6L65-6",vo,4),hr(17)})},1+.06*t,1-.047*t)});for(let s of[-1,1])L(0,0,0,()=>{for(let r=0;r<3;r++){let o=86+63*r;for(let a=0;a<8-2*r;a++)K(o,-12-8*a,34,9,a%2?$:Pn,d,3);K(o,-68+16*r,24,4,Gn,null)}L(256,-26,.1,()=>hr(22))},s,1);L(0,-40,-.08*t,()=>hr(40))}function Qh(n,e=!1){let t=e?7:5;L(0,-23+2*Ye(4*n),0,()=>{for(let i=0;i<t;i++){let s=4*n+2*i;L((i-(t-1)/2)*74,0,0,()=>{v("M-56 9Q-30-2-30-12Q-20-41 6-26Q-11-24-7-13Q11 2 28-8Q30-25 53-28Q35-9 53 13Q0 22-56 9Z",Dt,d,4),v("M-47 5Q-28-2-26-15Q-24-26-3-26Q-27-6 7 2Q29 6 37-12Q31 15 8 10Q-19 9-26 1Z",bo,null),D("M-24-11Q-27-21-16-23",ge,3)},1,.96+.16*Ye(s))}})}function So(n){for(let e=0;e<5;e++){let t=To(.93*n+e/5),i=e%2?1:-1,s=(70+14*e)*4*t*(1-t);L(i*(17+30*t),-s,i*(t-.4)*2.8,()=>{v("M0 -15Q-15 0-3 7Q14 10 0-15Z",bo,d,3),q(0,1,2,ge)},.68+.3*Ye(t*Et))}}function Vx(n){let e=4.3*n;for(let t of[-1,1])L(0,0,0,()=>{let i=yo(e+(t===1?Et:0)),s=yo(e+(t===-1?Et:0)-.47),r=-108+20*i-12*s,o=-123+9*Ye(e+t)-12*s,a=t<0?Wd:Te;So(n+.31*t),L(r,o,.12+i*.16-s*.27,()=>{Ge("M-5-7L-2-59",21),v("M-62 93Q-34-3 -14-17Q30 -21 48 23L61 95Z",a);for(let h=0;h<3;h++)D("M-36 "+(29+h*21)+"h76",t<0?bo:$,8);Ge("M-22 22Q-86-24-34-45",15),ht(-32,-44,-.86,.49,"fist"),L(2,-78-9*Ye(e*t),-.04+.26*i-.18*s,()=>$l(t<0?2:3,n+.18*t,s>.52?3:1),1.19+.1*s,1.21-.13*s)});let l=r+47+119*i,c=o+5-70*i+12*Ye(2*e+t);Ge("M"+(r+20)+" "+(o+32)+" Q"+(r+66)+" "+(o+69)+" "+l+" "+c,19),ht(l,c,-.38+.22*i,.51+.06*i,"fist"),s>.07&&L(-107,-292,-.15,()=>{pt(0,0,46,d,8,.4),pt(0,0,39,Gn,8,.36),pt(0,0,17,Te,5,.6),pt(74,4,16,$,5,.44),pt(-57,23,12,ge,4,.38)},s),L(-146,-35,0,()=>So(n+.23*t))},t,1);Qh(n)}function kx(n){for(let e=0;e<3;e++){let t=2.71*n+.62+2.1*e,i=(1+Ye(t))*.5,s=40+85*i;L(116*(e-1),-11,.04*qt(t),()=>{e!==0&&L(49,-8,0,()=>So(n+e*.26)),Ge("M-22-11Q-68 "+(-s-15)+" -30 "+(-s-32),16),e===1&&ht(-28,-s-32,-1.66+.3*Ye(t),.41,"open"),Ji("M-160 -341H160V-7H-160Z",()=>{L(-12,-s,.17*Ye(t),()=>$l([7,1,5][e],n+.3*e,i>.66?2:1),e===0?-1.07:1.05,1.06)});for(let r=0;r<3;r++){let o=To(n+r*.72+e*.2,2.13);if(o>.965)continue;let a=(5+7*o)*(e===1?1.56:1),l=18*Ye(o*8+r)+50,c=-79-221*o;q(l,c,a,Dt,d,3),q(l+.2*a,c-.3*a,a*.32,ge),K(l-3,c+4,a*.4,a*.2,Ox,null)}})}L(-144,-36,.17+.25*qt(n*5),()=>{Ge("M0 5Q-44 -40-27-108",18),ht(-27,-108,-1.45,.49,"open")}),Qh(n+4)}function Gx(n){let e=n*3.36,t=Ye(e),i=qt(e);L(0,-34+5*t,.034*t,()=>{v("M-262-130Q-200-70-70-74L134-69Q215-76 245-162L284-176Q277-25 181-8H-196Q-256-46-262-130Z",ns,d,7),v("M-241-105Q-28-7 196-93Q157-45-77-41Q-192-42-241-105Z",kd),L(-37-41*t,-142-8*i,.14-.18*t,()=>{v("M-97 99Q-114-31-50-63Q25-111 80-4L93 97Z",Gd,d,7);for(let l of[-9,24,56])D("M-87 "+l+"q81 37 163 1",Te,17),D("M-84 "+(l-5)+"q81 38 163 2",ot,4);v("M-72 -56L19 -25L69 -53L49 9L18-14L-26 15Z",$),L(0,-114+10*Ye(2*e),-.04+.12*Ye(e+.8),()=>{v("M-63 19C-106-39-88-103-16-102Q69-111 91-45Q92 59 1 63Q-45 63-63 19Z",ql,d,7),v("M-76-12Q-130 -59 -111-12Q-98 5-75 19",Te),v("M-91-42Q-126-83-47-116Q-4-142 50-103Q84-91 87-67L16-66L-34-6L-68 6Z",Pe),v("M-101-38Q-15-108 94-76L89-43Q-7-59-78-9Z",Pn,d,6),D("M-93 -32Q4 -92 86-63",Gn,6),q(-87,-18,12,$,d,4),K(61,-65,13,11,Pe,d,4),L(29,-8,.19,()=>Yl(n,!0,5),1.51,1.39),v("M-71 -2L-45 28L14 12L83 22Q84 81 31 106L33 89Q-18 136 -100 103L-72 89Q-124 80 -141 37L-93 50Q-114 16 -98-5L-68 29Z",Wd,d,7),D("M-101 62Q-82 77 -53 74M-68 103Q-47 105-28 95",ar,5),v("M-11 54Q28 36 63 46Q57 82 10 80Z",d),v("M3 55Q28 42 59 49L51 60L6 69Z",ve,null),D("M18 52l3 14M35 50l5 13",d,3),L(27,21,.17*Ye(2*e),()=>{v("M5 0C-46-22-66 64-108-9Q-97 70-34 32L-7 18L31 33Q88 64 99-2Q80 28 54 16Q14-21 5 0Z",d),D("M-67 29Q-44 27-31 12M33 10Q57 34 76 24",vo,5)},1+.06*t,1),K(52,16,37,19,Te,d,5,.19),K(62,9,13,5,ve,null,.21),D("M-140 -19l-31-16M-137 -40l-22-25",ve,7)})}),v("M-265-143Q-139 -57 147-90Q188-101 230-147Q212-16 151-9H-188Q-259-51-265-143Z",Dt,d,6),D("M-256-127Q-161-43 162-80Q210-98 222-128",$,11),D("M-212-47Q-99-19 140-47",Bt,9);for(let l=0;l<9;l++)q(-187+43*l,-66+11*Ye(Et*l/8),6,Xe,d,3);v("M175 -47Q185-153 252-185Q312-210 276-151Q242-140 247-104Q240-26 175-47Z",Pn),K(220,-106,27,16,ge,d,5,-.67),q(222,-108,12,d),q(226,-111,3,ge),D("M192-86q18 19 38 18",d,4),D("M229-157Q267-192 276-173",Gn,6);let s=2+24*Ye(e-.5),r=-133+13*qt(e),o=.425+.056*i,a=l=>[s+l*qt(o),r+l*Ye(o)];for(let l of[-1,1]){let[c,h]=a(l*114);Ge("M"+(l*69-37-41*t)+" -140Q"+(l*165-53-22*t)+" "+(l===1?-146:-78)+" "+c+" "+h,24)}L(s,r,o,()=>{ne(-245,-11,484,22,8,$,d,5),D("M-238-4H204",ve,4),v("M164 -10L199-27H264Q284-4 264 28H199L164 10Z",ns,d,5),D("M184 0H253M214-14H261M214 13H255",Pn,5);for(let l of[-1,1])ht(l*114,23,-1.57,.585,"fist")})}),L(225,-39,0,()=>So(n)),L(-238,-35,0,()=>So(n+.33)),Qh(n,!0)}function Ss(n,e,t,i,s){let r=Ye(n*8.6+e),o=Ye(n*10+e*.1);L(e,t,.13*r,()=>{v("M-29 -3C-59 -36 -14 -57 -39 -95Q-17 -87 -12 -70C14 -108 -13 -103 -8 -136Q18 -116 22 -78Q31 -90 29 -102C62 -71 17 -60 42 -57Q47 -64 52 -69Q59 -13 29 -3Z",Te,d,4),v("M-15 -3Q-41 -29 -23 -62Q-19 -43 -11 -46Q4-72-1-98C25 -87 7 -48 21 -52L34 -71Q12 -32 39-45Q34-10 22 -3Z",$,null),v("M-7 -3Q-21-26 5 -54Q-1-29 15-29L22-33Q22 -11 10 -3Z",Gn,null)},i*.0105,s*.007*(1+.12*o))}function Wh(n,e,t,i=40){for(let s=0;s<4;s++){let r=To(n+s*.344,1.62);L(e+i*qt(5*r+s),t-77*r,.6*Ye(5*r),()=>{v("M0-15Q-17 1 -7 8Q8 15 0-15Z",s%2?$:Te,d,2)},(1-r)*.81+.22)}}function Qd(n,e,t,i=1){L(n,e,t,()=>{v("M-12 14L-17-4L-2-26H163L170-2L156 14Z",Hd,d,4),ne(-17,-3,190,21,5,Xe,d,5),D("M5 5H136",ns,4);for(let s of[-3,159])q(s,8,5,$,d,3);for(let s of[12,19,47,110,115,122])D("M"+s+"-20l-9 13",ve,3)},i,Mo(i))}function Xd(n){v("M-222 -78H222L205-12H-205Z",Gd,d,6);for(let e=-3;e<=3;e++)L(56*e,-40,0,()=>{v("M-22 26V-5Q-2-49 22-5V26Z",d,Pn,4),D("M-12 14V-4L-3-13M9 14V-4L3-13",Pe,4),pt(0,0,10,Gn)});ne(-212,-26,424,18,5,ns,d,5),D("M-207-19H202",Pn,4),ne(-230,-96,460,28,6,Pn,d,5),ne(-223,-90,446,11,3,Xe,d,3);for(let e=-5;e<=5;e++)q(e*40,-82,5,Bt,d,2);Tn(e=>{L(188,-60,.075*e,()=>{v("M-18-18L-33 40H-4L10 24L29 33L17-21Z",$),D("M-9-8L-18 22M5-5L9 12",Bt,4),q(0,-14,22,Xe,d,4),q(0,-14,14,Pn,d,4),pt(0,-14,12,ve)})}),L(0,-63,.04*Ye(n*3),()=>{Tn(()=>{v("M-3 -7L-47-27Q-47-46-62-42Q-70-39-64-30Q-83-20-70-13Q-61-8-54-15L-22 1L-56 17Q-66 6-73 15Q-82 25-66 31Q-66 49-53 42Q-48 40-47 31L-3 9Z",ve,d,4)}),v("M-19 15Q-40 12-33-3Q-42-47 0-44Q42-44 33-4Q38 12 19 15V27H-19Z",ge,d,5),Tn(()=>{K(16,-7,11,15,d,null,0,.28),D("M6 25V17",d,3),q(15+Ye(6*n)*3,-6,3,$)}),v("M0 -1L-6 10H6Z",d,null),D("M0-41l-6 10 7 5-5 8",Hd,3)})}function Hx(n){let e=n*2.7,t=Ye(e),i=qt(e);for(let s=0;s<8;s++)Ss(n,-209+60*s,-66,98,159+68*Mo(qt(s)));Tn(s=>{Qd(12,-116,-.52+.13*Ye(e+s),1.32),Wh(n+s*.25,233,-238),Ss(n,223,-42,89,141)}),L(6*t,-127-9*t,.06*i,()=>{v("M-119 41Q-79-93-37-105Q72-132 106-14L118 37Z",Pe,d,6),v("M-68 -76L-7 -5L67-85L51 43H-38Z",$),v("M-55 -54L-9 3L55-67L38 43H-26Z",d),Tn(()=>{v("M12-95Q76-134 110-60L63-37L4-81Z",Xe),v("M17-99Q74-122 90-75L69-56Z",ve,d,3),v("M19-100Q65-104 80-76L68-67Z",Pn,d,4),q(61,-73,9,Pe,d,4),D("M88-37L107 23M80-29L95 23",$,4)}),q(-2,-52,26,$,d,6),q(-2,-52,19,Te,d,4),pt(-2,-52,15,ve,5,.44),L(-3,-165+4*qt(2*e),-.13-.11*i,()=>{v("M-72-19Q-103-115-12-99Q68-120 73-49L85 17L57 46H-61L-79 23Z",ns);for(let o of[-1,1])q(o*66,7,19,ql,d,5),D("M"+o*64+" 10q7-16 12-1",et);v("M-67-6Q-68-95 7-84Q83-72 61-6Q75 31 40 50L-19 63L-52 46Q-78 35 -67-6Z",xo,d,6),v("M-75 -52Q-89-98-51-103Q12-124 64-80L63-55Z",et),v("M-87-26Q-108-106-2-96Q70-118 85-44C53-58 22-62-7-41Q-52-64-87-26Z",Dt,d,6),D("M-79-47Q-46-73-8-54Q13-73 75-57",bo,5),Tn(()=>{v("M53 -51Q76-56 93-9L79-9L92 35L49 14Z",Dt),D("M69-41L76-20",$),v("M27-78L45-68L45-90Z",$,d,3)}),v("M-26-64L-6-84L11-65L-7-41Z",$),q(-7,-65,8,Pe,d,3),L(-9,-9,.07,()=>Yl(n,!0,-5),1.42),v("M-59 12Q-43 59 2 59Q47 53 56 10Q71 67 30 78L34 93Q-24 92-46 65L-45 82Q-70 65-59 12Z",ns),D("M-49 49L-32 66M31 62L16 73M42 55L33 64",Pn,4),L(-7,43,.18,()=>{K(0,0,29,19,d,d,3),v("M-23-10Q-4-20 24-11L18-1L-20-2Z",ve,null),K(0,9,11,5,Te,null)},1,.91+.34*Ye(9*n)),v("M-50 30L-62 22Q-43 27-38 18Q-24 3-8 15Q4 8 20 19Q34 28 50 11Q41 46 13 30L-8 17L-38 37Z",ns,d,4),v("M-7-7Q-57 4-49 19Q-44 30 -5 19L4 12Z",ot,d,5)});let s=-162-14*qt(e+.7),r=-131-42*Ye(e+.1);Ge("M-78-54Q-173 43 "+s+" "+r,22),ht(s,r,-1.73-.09*qt(e),.68,"point"),Ge("M80 -48Q177-10 80 5",24),ht(83,2,-.51+.09*Ye(2*e),.62,"open",-1)}),Xd(n),Tn(s=>{Ss(n+s*.4,241,-25,92,128),Ss(n-s*.23,207,-10,51,85),Wh(n+.56*s,187,-224)})}function Wx(n,e){for(let t of[-1,1]){let i=t===n,s=e*(i?3.05:2.37)+t*1.6+yo(e+n),r=yo(s,2),o=Ye(2*s);L(101*t,-3,.016*t*o,()=>{let a=n<0?i?5:7:i?4:6,l=[Sn,Te,Dt,Pe][a-4];for(let c=-1;c<=1;c++)Ss(e+t,-60*c,-22,67,c===0?138:99);Wh(e,0,-228,61),Qd(75*t,-75,(.39+.84*r)*t,-t*.86),L(0,-121-r*78,.17*o,()=>{v("M-50 69Q-45 32-31 21L31 24Q49 34 54 69Z",l),v("M-26 27L5 70L32 30Z",ve),L(0,-9,.05*Ye(3*s),()=>$l(a,e+.1*a,i?2:r>.32?0:3),i?1.05:-1.03,1+.07*o);for(let c of[-1,1])L(0,0,0,()=>{let h=61+4*c*qt(2*s),u=23-76*r;Ge("M24 45Q86 72 "+h+" "+u,14),ht(h,u,-1.44+.21*Ye(s+c),.36,i?"open":"fist")},c,1)}),L(0,-1,0,()=>Xd(e),.425,.78),Ss(e+n,59,-13,45,62),Ss(e+t,-62,-13,50,70)})}}function Zd(n,e,t){n===4?e?Bx(e,t):zx(t):n===5?e?L(0,-8,0,()=>e<0?Vx(t):kx(t),.945,.975):L(0,-1,0,()=>Gx(t),1,.973):n===6&&(e?Wx(e,t):Hx(t))}var{sin:gt,cos:Vt,PI:$d}=Math,Jl="#9ce8bf",fr="#a1e3f1",dr="#e4ffff",jl="#397896",di="#224258",ur="#553549",$n="#b76540",Ao="#15555d",Kl="#3aab89",Ct=n=>{for(let e of[-1,1])L(0,0,0,()=>n(e),e,1)};function Dn(n,e,t,i,s=4,r=0,o=!1){L(n,e,0,()=>{let a=1-.93*Math.max(0,Vt(i*(2.1+.04*t)+t*.93+n*.013))**88;Ct(l=>L(14,0,.08,()=>{K(0,0,14.5,21,ge,d,3),L(l*s,r,0,()=>{K(0,0,9,15,d,null),v("M-11 -11 L0 -2L-11 1",ge,null),q(3,-7,2,ge)})},1,a)),o&&Ct(()=>D("M1 -9Q13 -22 32 -21",d,7))},t)}function Yh(n,e,t=1){L(n,e,0,()=>{v("M-34 -11Q-9 0 33 -18C15 31 -19 27 -34 -11Z",ge,d,4),D("M-26 -8L-20 10M-9 -5L-6 16M9 -8L7 14M22 -11L18 6 M-38 -5Q-37 -12 -30 -15 M29 -21L37 -16",d,2.6)},t)}function wo(n,e,t,i=1){L(n,e,0,()=>{K(0,0,16,21,d,null),v("M-12 8Q-4 -3 12 9Q1 27 -12 8",Te,null),v("M-9 -15 Q0 -22 9 -15L7 -10H-7Z",ge,null)},i,i*(.76+.23*gt(9*t)))}function Jd(n,e,t,i=1){L(n,e,t,()=>{v("M-17 0Q-3 -19 0 -55Q30 -30 17 0Z",$,d,5),v("M0 -47Q9 -33 -2 -8L-10 -7Z",ge,null),D("M-8 -16Q4 -19 17 -11",d,3)},i)}function Kd(n,e,t,i=1,s=$){L(n,e,t,()=>{v("M-6 12L-18 -19L-3 -12L-5 -45L13 -13L1 -16Z",s,d,3)},i)}function Qx(n,e){ne(-6,-n+55,12,n,6,$n,d,4),v("M-6 59Q-45 58 -38 15L-52 22L-40 -12L-20 17L-29 14Q-35 46 -6 47L-6 8L-17 14L0 -24L17 14L6 8V47Q35 46 29 14L20 17L40 -12L52 22L38 15Q45 58 6 59Z",$,d,4),ne(-13,57,26,10,4,Te,d,3)}function Xx(n,e,t,i){L(n,e,t,()=>{v("M-35 7Q-65 -41 -36 -61C-9 -87 56 -62 51 -23Q49 14 31 25H-31Z",Pe,d,6),v("M-33 -30Q-41 -56 -17 -63Q19 -74 40 -43Q-5 -58 -33 -30",Te,null),K(-15,-54,15,6,ve,null,1,-.31),v("M-33 19Q-66 3 -50 -31Q-37 -48 -26 -28Q-23 -15 -10 -16",Te,d,5),ne(-36,12,75,29,7,Xe,d,6),ne(-26,17,56,19,4,ve),D("M-15 15L-7 35M-6 15L3 35M3 15L12 35M12 15L21 35",et,3)},1+.07*i,1-.06*i)}function Zx(n){let e=gt(5*n),t=Vt(5*n),i=14*Vt(10*n),s=e*24;L(-65,-106,.27*e,()=>{Ge("M0 0C-206 151 -208 -19 -148 -39",9),v("M-169 -34 Q-118 -75 -121 -20Q-133 -39 -149 -20Z",Te,d,5)}),Ct(r=>{let o=Math.max(0,r*t),a=-30-o*42;Ge("M"+(51+s*r)+" -112Q"+(136+23*r*e)+" -101 103 "+a,42),L(105,a,-.12*o,()=>{v("M-22 -25L18 -19Q45 -22 64 17L43 15L52 26H-27Z",ur,d,6),D("M-19 -6Q2 -10 31 -4",ot,5),ne(-30,-30,54,17,6,$,d,5)}),o<.28&&D("M169 -18q20 -8 25 -20M174 -8l26 -4",ve,6)}),L(s,-171+i*.65,-.09*e,()=>{v("M-64 93C-80 28 -105 21 -143 -6Q-188 -79 -103 -98Q-25 -120 93 -99Q179 -101 158 -31Q134 4 100 -1L64 93Z",ur,d,7),v("M-124 -72Q-95 13 0 -6Q89 14 121 -72L82 38H-81Z",$n,d,6),v("M-101 25Q4 54 102 25L82 77L37 98L0 69L-44 98L-95 77Z",Te,d,6),ne(-96,24,192,29,10,ve,d,5),ne(-38,21,76,35,9,$,d,5),D("M-21 28L-10 49L0 30L10 49L21 28",et,6),Ct(r=>{let o=n*6.4+r*1.57,a=184+27*Vt(o),l=-33+48*gt(o);Ge("M118 -57C237 36 234 122 "+a+" "+(l+21),32),Xx(a,l,.25+.24*Vt(o),gt(o))}),L(6*e,-103+10*t,.1*gt(5*n-.6),()=>{Ct(()=>{v("M56 -51Q128 -28 152 -97Q169 -11 87 -8Z",$,d,6),v("M74 -40Q116 -27 148 -76Q130 -21 86 -26Z",ge,null),v("M63 -4Q91 -40 134 -19Q117 21 76 20Z",ur,d,6),D("M87 1L114 -10",ot,5)}),v("M-77 -28Q-106 -94 -34 -86L-48 -110L-7 -87L25 -116L28 -90Q97 -100 87 -31L75 40H-72Z",d,d,7),D("M-65 -55Q-54 -78 -22 -73M-62 -45L-47 -60",Dt,6),Dn(0,-16,2,n,7*t,3,!0),K(0,55,69,47,$n,d,6),Yh(0,73+.8*i,1.42),K(0,31,76,39,ot,d,6),Ct(r=>{K(35,26,13,10,d,null,1,-.5);let o=(n*1.6+(r+1)*.08)%1;o<.82&&(D("M53 36q28 3 48 29",ve,6),L(93+41*o,60+55*o,-.3,()=>{v("M-25 8Q-34 -28 -7 -23Q18 -41 22 -14Q43 4 19 17Q1 35 -6 19Q-27 24 -25 8Z",ve,d,4)},gt(o*3.8)*.8))}),K(0,62,22,23,null,d,13),K(0,62,22,23,null,$,7),K(-27,8,18,5,ve,null,2,-.17)})})}function qx(n){let e=gt(6*n),t=6*Vt(12*n);for(let s=0;s<4;s++){let r=6*n+s*2.45,o=s<2?-118:12,a=o+36*Vt(r),l=-20-36*Math.max(0,gt(r));Ge("M"+o+" -102Q"+(a+31)+" -71 "+a+" "+l,17),L(a,l,-.3*Vt(r),()=>{v("M-9 -9L10 -9L23 10H-11Z",d,d,4),D("M-7 8L19 8",$,4)})}L(0,t,0,()=>{L(-124,-129,.12*e,()=>{v("M0 0C-57 -61 -64 29 -77 45Q-14 47 -26 8L-10 21Z",et,d,5),D("M-10 -8Q-44 -24 -55 26",Te,6)}),v("M-148 -93Q-162 -156 -112 -147C-29 -130 -17 -157 -20 -199Q-8 -235 39 -210Q70 -55 8 -68Q-76 -55 -101 -74Q-144 -52 -148 -93Z",$n,d,6),v("M-80 -76Q14 -81 18 -141Q46 -61 -80 -76",Xe,null);for(let[r,o,a]of[[-116,-113,8],[-99,-123,4],[-118,-131,5],[-91,-106,7]])q(r,o,a,ot);v("M-75 -139L-62 -97Q-21 -84 -6 -145Z",Pe,d,4),v("M-61 -132L-51 -105L-30 -107L-21 -132Z",$,d,3),q(-41,-120,6,et),D("M-24 -148L27 -147M-25 -139L27 -138",$,5);let s=Math.max(0,gt(3*n))*53;L(113,-188,.045*e,()=>{v("M-3 -94Q108 7 -3 92Q73 2 -3 -94Z",$,d,4),D("M0 -92L"+(-108-s)+" 0L0 90",ve,3),D("M"+(-136-s)+" 0H64",d,8),D("M"+(-136-s)+" 0H64",Xe,4),v("M51 -12L83 0L51 12Z",Te,d,4)}),Ge("M19 -193Q76 -199 145 -191",12),ht(139,-191,0,.32,"fist"),L(-2,-250+.08*s,-.06*e,()=>{v("M-38 -22Q-79 -3 -53 28L-78 52Q-17 54 -19 28Z",et,d,5),K(9,0,45,44,Xe,d,5),v("M-39 9Q-31 84 42 58L57 20Q4 31 -16 1Z",d,d,3),Dn(26,-2,.91,n,5,2,!0),K(52,10,15,9,ot,d,3),D("M16 27Q28 19 43 26",ge,4),v("M-48 4Q-95 -86 25 -78L32 -46Q-28 -63 -48 4",Te,d,5),v("M-34 23Q-68 -47 7 -57Q48 -53 55 -29L-13 -15V29Z",$,d,5),D("M-29 -13L54 -29",et,5),q(-23,-6,7,ve,d,3)}),Ge("M-8 -174Q-110 -128 "+(-12-s)+" -186",16),ht(-11-s,-186,0,.37,"fist")});let i=20*Math.max(0,gt(3*n));L(-122,-155+t,0,()=>{v("M-48 20L-44 -38Q0 -64 45 -38L51 21Q-8 56 -48 20Z",et,d,5),v("M-46 12Q2 30 49 12L46 24Q-7 54 -46 24Z",$,d,4),L(0,-61+i,.12*e,()=>{K(0,0,38,40,Xe,d,4),v("M-30 -24L-44 -64L-13 -51L0 -77L12 -54L46 -69L29 -21Z",$,d,5),ne(-32,-39,66,16,5,Xe,d,4),q(1,-31,6,Te,d,3),Dn(-2,-6,.88,n+1,3,-2),wo(2,24,n,.67)}),Ct(()=>ht(41,-21,1.22,.29,"fist")),q(0,1,9,$,d,3)})}function Yx(n){let e=gt(4*n);Ct(t=>L(124,-1,.015*t*e,()=>{let i=t===1?0:32;v("M-70 -2Q-39 -41 -53 -141L-104 -201L-72 -199L-66 -231L-31 -172L-11 -170L-26 -241L0 -215L25 -255L21 -186L55 -222L46 -176L67 -174L38 -144Q21 -22 70 -2Z",$n,d,6),D("M-51 -4Q-14 -32 -32 -90M-25 -2Q-5 -23 -8 -51M35 -21Q19 -51 19 -82",et,6),L(-10,-132+i,-.13,()=>{Dn(0,-5,.97,n+t,-4,-3),wo(0,33,n+t,.99),D("M-28 -34L-11 -28M6 -33L28 -41",d,5)})})),L(0,-177+19*e,-.1*e,()=>{v("M-36 34Q-3 117 29 127L21 83L52 96L34 38Z",Ao,d,5),Ct(t=>L(18,-13,-.16+.46*Vt(4*n),()=>{v("M0 9Q42 -65 147 -69L116 -38L143 -39Q121 -2 91 -4L107 6Q63 45 0 41Z",Kl,d,6),D("M7 13Q54 -22 99 -25M15 25Q51 6 79 4",Ao,6),D("M19 -8Q61 -48 113 -55",Jl,5)})),K(0,18,51,60,Jl,d,5),Ct(t=>{D("M18 59Q6 101 41 85",$,10),v("M29 94Q45 63 61 94Q43 82 46 105Q41 86 29 94Z",$,d,4)}),v("M-61 9Q-132 -101 -61 -89L-94 -117Q-34 -129 11 -102Q105 -132 77 -36L95 -29Q84 3 36 0Z",d,d,5),K(0,-46,62,53,Xe,d,6),v("M-65 -65Q-39 -118 39 -93L68 -81L34 -70L20 -88Q-21 -67 -65 -65",d),Dn(-4,-53,1.22,n,-3,2,!0),D("M-39 -67L-48 -71M31 -70L41 -76",d,5),v("M-22 -22Q-11 -50 18 -26Q-2 -23 -17 2Z",$,d,4),Ct(()=>q(60,-31,10,$,d,4))})}function qd(n,e,t,i){D(n,d,e+11),D(n,t,e);let[s,r,o,a]=i;for(let l=0;l<10;l++){let c=(l+.5)/10,h=1-c,u=s.map((_,b)=>_*h*h*h+3*r[b]*c*h*h+3*o[b]*c*c*h+a[b]*c*c*c),[f,m]=s.map((_,b)=>(r[b]-_)*h*h+2*(o[b]-r[b])*c*h+(a[b]-o[b])*c*c);L(...u,Math.atan2(m,f),()=>{l%2===0?(v("M-18 -6L0 -27L18 -6L0 12Z",$,d,4),q(0,-7,5,et)):(q(0,-7,13,Te,d,4),q(0,-7,6,ve)),D("M-12 25L12 25",Jl,6)},e/76)}}function Xh(n){let e=gt(3.2*n),t=Vt(3.2*n),i=9*gt(6.4*n),s=110,r=-93;for(let o=0;o<11;o++){let a=.26-.264*o+.09*gt(3.2*n+o*.19),l=s+34*Vt(a),c=r+34*gt(a),h=1-.035*o;L(s,r,a,()=>{v("M-4 -32Q31 -34 47 0Q31 34 -4 32Q-23 1 -4 -32Z",o%2?$:et,d,5),v("M1 -23Q21 -22 33 -9L1 -10Z",o%2?ve:Te,null)},1,h),s=l,r=c}L(s,r,.24*t,()=>{v("M-11 6C-89 -40 -23 -93 -135 -69Q-42 -132 0 -65Q57 -28 12 4Z",d,d,5),v("M-10 -15Q-38 -111 -115 -79Q-48 -122 1 -62Q32 -40 16 -20Z",Te,null),D("M-28 -76Q-1 -62 6 -47",$,5),ne(-20,-19,46,20,8,$,d,5),e>.03&&pt(-126,-72,16*e,ve)}),L(-7,-76+4*e,0,()=>{qd("M-179 -9C-239 -140 182 -177 154 -49",76,Ao,[[-179,-9],[-239,-140],[182,-177],[154,-49]]),qd("M-201 -55C-318 22 200 92 170 -33",68,Kl,[[-201,-55],[-318,22],[200,92],[170,-33]])}),L(-42+12*e,-186+i,.07*e,()=>{let o="M-40 -52Q-74 35 96 42Q228 54 179 111Q150 157 8 109Q-162 54 -89 -62Z";v(o,Ao,d,8),Ji(o,()=>{for(let c=0;c<3;c++)for(let h=-3;h<5;h++)L(53*h+19*(c%2),25+48*c,.24,()=>{v("M-24 0L0 -21L24 0L0 21Z",$,d,4),K(0,0,10,13,Te,d,3),q(0,-3,4,ve)})}),v("M-38 -37Q-45 43 69 56Q142 70 171 128Q246 69 122 44Q-38 12 -20 -44Z",Xe,d,5),D("M-25 6L-6 1M-8 27L7 18M18 42L33 31M56 52L68 36M95 66L103 44M129 85L142 53M153 104L176 71",$n,4),L(0,0,0,()=>{let c=91-9*e,h=-153-41*Math.max(0,e);Ge("M-19 -31C139 34 162 -53 "+c+" "+h,27),v("M32 -34Q91 -11 113 -59L136 -66L130 -34L149 -32L120 -8L131 -1Q94 31 37 10Z",$n,d,5),D("M66 -14Q79 -8 95 -17M82 -1L107 -11",$,4),ht(c,h,-1.71,.57,"fist")}),L(-49,-94-.5*i,-.08+.075*t,()=>{let c=Math.max(0,e);for(let h=0;h<8;h++)q(80*Vt(.77*h),63*gt(.77*h)-12,26,d),q(80*Vt(.77*h),63*gt(.77*h)-14,15,Ao);K(0,0,89,80,Xe,d,7),Ct(()=>{K(88,7,16,22,Xe,d,4),K(54,24,20,11,ot,null)}),v("M-84 -28Q-83 -92 2 -81Q98 -90 88 -19Q66 -29 49 -61Q-34 -37 -26 -58Q-49 -25 -84 -28Z",d,d,5),D("M-23 -60Q1 -71 40 -64M-65 -33Q-55 -56 -41 -59",Dt,7),L(5+23*c,-60-25*c,.085+.34*c,()=>{v("M-71 -13Q-88 -83 2 -79Q74 -76 65 -11Z",Sn,d,6),v("M-69 -37Q-5 -20 66 -32V-4H-69Z",Te,d,4),K(-1,-6,94,13,d,d,5),D("M-46 -49Q-20 -77 9 -64",ar,6),q(35,-24,12,$,d,4),pt(35,-24,9,ve,5,.45)}),Dn(-4,-11,1.65,n,-6,3),Ct(()=>D("M10 -46Q28 -60 50 -42",d,5)),Yh(1,46,1.38),Ct(h=>L(0,22,.05*t,()=>{v("M0 1C38 -27 47 17 76 -13C83 21 29 29 0 10Z",d,d,4),D("M13 4 Q41 16 54 7",Dt,5)})),K(-5,15,24,15,ot,d,5),K(-11,11,9,4,ve,null),L(-6,77,.11*t,()=>{v("M0 0Q-68 -47 -51 -5Q-69 51 0 12Q62 51 57 9Q76 -47 0 0Z",Te,d,5),D("M-34 4L-11 5M34 4L10 5",et,5),q(0,7,15,$,d,4)})});let a=-141+21*t,l=12+19*e;Ge("M-40 0C-57 82 -120 98 "+a+" "+l,34),L(a,l,-.21+.22*t,()=>{v("M-17 0L-27 33L-14 30L-13 45L3 33L14 44L22 5Z",$n,d,5),D("M-3 22L-4 8M6 18L6 5",$,4),ht(0,-3,1.13,.62,"open",-1)})})}function $x(n){let e=25*gt(4*n);for(let t of[1,-1])L(105*t,t===1?-16:-1,0,()=>{let i=n*4+2.1*t,s=gt(i);Ct(()=>{Ge("M22 -87Q75 -43 39 -22",15),mn(39,-22,.08*s,.48,1,d)}),L(0,-137+13*s,-.05*s,()=>{v("M-26 -51Q-99 9 -42 62Q21 83 43 25L30 -33Z",t===1?Te:et,d,6),v("M-17 -36Q-73 2 -33 53Q-11 70 5 39Q-17 22 -17 -36Z",ot,d,4),D("M-55 28Q-11 55 36 24",d,14),ne(-32,26,25,19,2,$,d,4),L(-6,-85+7*Vt(i),-.24+.11*s,()=>{Ct(()=>{Jd(36,-27,.29,.89),v("M33 -14L80 -31Q68 6 36 10Z",Pe,d,4)}),v("M-53 -6Q-59 -54 3 -53Q58 -52 48 7L16 55L0 69L-28 36Z",t===1?Te:Pe,d,6),Dn(-14,-9,1.13,n+.21*t,-3,4,!0),v("M-14 2L-65 20L-14 16Z",Xe,d,4),Yh(-5,29,.84)});let r=59,o=-24+19*gt(i+1);Ge("M31 -32Q109 -11 "+r+" "+o,17),L(-65,o,.15+.09*s,()=>{ne(-5,-18,11,117,5,$n,d,4),L(0,108,$d,()=>Qx(60,n),.71)}),Ge("M17 -25Q0 66 -47 "+(o+16),15),ht(-45,o+16,.07,.43,"fist",-1),ht(r,o,-1.12+.49*s,.38,"point")})},t,1);L(0,-84+e,.12*gt(7*n),()=>{K(0,0,46,49,Xe,d,5),Dn(5,-3,1.05,n,4,-4),wo(9,30,n,.72),ne(-52,-43,103,12,4,d,d),ne(-30,-89,59,44,6,Sn,d,5),ne(-29,-61,58,17,1,$,d,3)}),v("M-202 -5Q-184 -37 -142 -19Q-78 -58 -47 -31Q-21 -45 0 -30Q38 -57 54 -25Q93 -46 151 -27Q183 -37 204 -5Z",d,d,5);for(let t=-3;t<4;t++){let i=gt(t+5*n);K(47*t,-21+5*i,13,5,ur,null),q(44*t+19,-34-29*i*i,5+i,di,d,3)}}function Zh(n){let e=gt(n*5),t=Vt(n*5),i=12*gt(n*10);Ct(s=>{let r=-23+15*Math.min(0,e*s);Ge("M24 -104Q103 -82 74 "+r,19),mn(74,r,.08*e*s,.53,1,Pe)}),L(0,-134+i,.06*e,()=>{Ct(r=>{let o=101+6*e*r,a=-42-29*t*r;Ge("M35 -38Q161 22 "+o+" "+a,15),ht(o,a,-1.27+.34*e*r,.43,"open")});let s="M-44 -54Q-96 -1 -65 53Q0 79 65 53Q96 -2 44 -54Z";v(s,ve,d,6),Ji(s,()=>{for(let r=-3;r<=3;r++)ne(-118,r*21,236,11,0,Sn)}),L(0,-93+.6*i,.16*e,()=>{K(0,0,67,64,Xe,d,6),ne(-75,-26,149,45,21,d,d,4),Dn(0,-6,1.38,n,6*e,-3),wo(0,42,n,1.05),K(2,15,21,11,ot,d,4),v("M-55 -54Q-68 -109 0 -105Q67 -106 61 -45Z",Pe,d,6),ne(-72,-58,141,26,11,Te,d,6);for(let r=-2;r<=2;r++)D("M"+r*24+" -49l-5 10",et,4);Kd(89,-49,.85,.73)})}),Ct(s=>{let r=4*n+s*2.5,o=140+12*gt(r),a=-175+37*Vt(r),l="M-92 "+(-91+s*10)+"C-32 "+(-73+s*53)+" 63 "+(-151+s*24)+" 132 -80Q197 -53 "+o+" "+a;D(l,d,33),D(l,s===1?Kl:$,24),D(l,s===1?Jl:ge,5),L(o,a,-.32*gt(r),()=>{v("M-31 21Q-52 -8 -34 -30Q12 -51 34 -18Q53 4 11 15Z",s===1?Kl:$,d,5),K(-22,-21,11,15,ve,d,3),K(-26,-22,5,11,d,null),D("M-37 6L-12 1",d,3),s===-1?L(-32,61,.22*gt(r),()=>{v("M-12 -31L-21 -56L4 -47L21 -54L12 -31Q72 35 0 30Q-62 35 -12 -31Z",$,d,5),ne(-20,-35,39,11,5,Pe,d,3),q(0,4,16,ve,d,3),pt(0,4,11,et)}):D("M-37 6l-20 2l-9 -4m9 4l-7 9",Te,5)})})}function Jx(n,e,t){let i=gt(n*4.1-.54*e+t*.11),s=Vt(n*4.1-.54*e+t*.11);L(68,-163+38*e,-.56+.48*e+.135*i,()=>{v("M-3 3Q35 -126 162 -145L166 -179L181 -151Q229 -159 279 -199Q234 -135 233 -65Q194 -108 158 -19Q124 -64 91 27Q60 -9 12 33Z",di,d,7),v("M-2 4Q42 -166 175 -154Q211 -150 273 -194Q228 -145 175 -133Q62 -100 -2 4Z",Pe,d,6),v("M162 -152Q141 -194 182 -192L174 -166L186 -154Z",$,d,5),D("M173 -134Q152 -113 157 -26M168 -136Q105 -108 91 17M177 -135Q224 -123 232 -70",d,13),D("M173 -134Q152 -113 157 -26M168 -136Q105 -108 91 17M177 -135Q224 -123 232 -70",Te,6),D("M198 -142L240 -159M73 -103Q116 -142 148 -138",Xe,4),v("M186 -117Q180 -85 175 -57L195 -76Z M132 -81L141 -44L115 -56Z",jl,null)},.73+.045*s,.82+.105*i)}function qh(n,e,t,i,s=1,r=!1){L(n,e,0,()=>{v("M-39 -4L-47 -53L-12 -100L21 -89L42 -51L36 -5Z",r?dr:fr,di,4),v("M-45 -53L-13 -98L-5 -57Z M-41 -43L-14 -47L-26 -14Z",dr,null),v("M-5 -57L21 -88L40 -51L12 -9Z",r?fr:jl,null),D("M-45 -53L-4 -57L40 -51 M-5 -57L-8 -95M-5 -57L-17 -11",di,2.8)},s*t/86,i/100)}function $h(n,e){for(let t=-3;t<=3;t++){let i=t*n*.14,s=-39-12*Vt(t*4.1);qh(i,0,.195*n,50+14*Vt(t*4.1),t%2===0?1:-1,t%3===1),pt(i+13,s,9+8*gt(5*e+t*2),ge)}}function Yd(n,e){let t=e===0,i=t?Te:e===-1?$:ur,s=gt(8.1*n+e),r=Vt(5*n+e);Ct(a=>{Jd(48,-49,.36,1.05),v("M46 -4Q70 -35 98 -37Q83 -2 53 14Z",i,d,6),v("M56 -4Q65 -21 86 -28L63 -5Z",d,null)}),v("M-57 43Q-65 -4 -64 -22Q-70 -88 0 -72Q75 -81 65 -13L54 50Q29 93 0 99Q-31 89 -57 43Z",i,d,7),v("M-58 -34L-43 -53L-52 -68L-15 -68L-28 -93L1 -80L18 -101L16 -70L40 -80L28 -68L49 -57L45 -34Q17 -58 0 -33Q-24 -58 -58 -34Z",d,d,5),t&&L(0,-78,.07+.11*gt(n*4),()=>{v("M-35 7L-52 -52L-21 -31L0 -63L21 -31L52 -52L36 7Z",$,d,5),ne(-40,-11,81,19,6,Xe,d,4),q(0,-29,9,Pe,d,4),Ct(()=>{q(51,-52,7,ve,d,4),q(22,-2,4,$n)}),q(0,-63,8,ve,d,4)}),Dn(0,-11,t?1.65:1.62,n+e,e*4+3*r,4,!0),Ct(a=>{let l=14+16*(1+gt(n*6+e+a));v("M32 19Q38 11 46 13L43 "+(11+l)+"L37 21L34 33Z",dr,di,3)}),L(0,48+.64*s,0,()=>{K(0,0,39,22,d,null),v("M-32 -9L-24 5L-16 -13Q1 -9 16 -13L23 5L32 -9Q0 -26 -32 -9Z",ge,null),D("M-4 -14V-10 M5 -14V-10",d,2),v("M-19 13Q0 6 19 13Q0 31 -19 13",Te,null)},1,1+.24*s),t&&Ct(a=>{let l=21+9*a*r,c=87+10*a*Vt(n*9);Ge("M"+(9+3*a)+" 49Q26 63 "+l+" "+c,10),mn(l,c,.36+.45*a*Vt(n*9),.31,1,Xe)}),K(0,17,22,13,t?Pe:e===1?ot:Te,d,5),K(-5,14,8,4,ve,null),Ct(a=>{D("M4 27Q24 37 34 17",d,6),t||D("M-10 72Q8 73 17 67",e===1?fr:d,5)})}function Kx(n){let e=gt(n*4.1),t=Vt(n*4.1);L(0,0,0,()=>Ct(i=>{for(let s=0;s<3;s++)Jx(n,s,i)}),.85,.99),v("M-162 -22Q-206 -108 -105 -155L-20 -196L86 -169Q180 -159 163 -28Z",et,d,8),v("M-123 -132L-53 -101L-67 -156L-18 -145L7 -118L66 -148L43 -98L127 -128L114 -81L33 -44L-87 -48Z",Te,d,7),Ct(i=>{L(100,-188+15*gt(4.1*n+i),.36+.09*t,()=>Yd(n,i),.91)}),L(0,-225+12*e,.055*t,()=>Yd(n,0),1.25,1.24-.052*e),Ct(i=>{L(103,-60+7*gt(3*n+i),.26+.12*e*i,()=>{v("M-38 -10Q-50 -44 -22 -42Q-16 -60 6 -51Q29 -52 31 -28Q49 -32 53 1L29 24L-34 12Z",Te,d,6);for(let s=-1;s<=1;s++)L(s*24,0,.05*s,()=>{v("M-14 -14Q-2 -38 11 -18L7 12H-11Z",Pe,d,4),v("M-10 0Q-4 -9 9 -3L0 24Z",ve,d,4)})}),qh(182,0,110,101,i),qh(229,0,77,64,i,!0)}),$h(384,n)}function jd(n,e){let t=gt(n*4+e),i=3*gt(n*29);L(0,-124,-.08,()=>{Ct(s=>{Ge("M29 -18Q63 7 54 56",17),ht(54,54,1.4,.33,"fist"),Ge("M20 37Q35 62 18 84",16),mn(18,84,0,.35,1,Pe)}),v("M-40 -38H40L38 51Q-7 69 -49 45Z",ur,d,5),Ct(()=>{D("M30 -32L14 35",$,9),q(14,34,6,$,d,3)}),ne(-46,22,85,12,4,d),L(i,-80,.05*t,()=>{K(0,0,66,62,Xe,d,6),Ct(()=>q(61,8,14,ot,d,4)),e?(v("M-67 -9Q-99 -43 -69 -72Q-26 -116 24 -81Q91 -83 69 -10L42 -38L34 -23L9 -43Q-2 -26 -52 -29Z",$n,d,6),D("M-53 -57Q-17 -91 11 -68M26 -59L45 -51",$,6)):(v("M-60 -24Q-69 -85 4 -78Q50 -78 63 -30Z",d,d,5),ne(-91,-47,180,16,8,Pe,d,5),v("M-50 -55L-78 -116L-29 -91L-2 -129L33 -90L77 -117L48 -54Z",$,d,6),ne(-55,-72,106,22,4,Xe,d,4),q(0,-90,11,Pe,d,4)),Dn(0,-6,1.58,n+e,5*t,-2),K(-1,15,21,14,ot,d,5),L(0,40+.9*i,.08*t,()=>{ne(-35,-10,70,20,7,ge,d,4),D("M-33 0H32 M-20 -8V9M-6 -8V9M7 -8V9M20 -8V9",di,3)}),Ct(s=>v("M32 16L41 8L40 65L36 44L33 50Z",dr,di,3))})})}function jx(n,e){let t="M-73 -12L-97 -148L-80 -241L-20 -264L63 -244L95 -191L86 -9Z";v(t,jl,di,6),Ji(t,()=>L(-3,-274,$d,()=>jd(n,e),.9,.87)),v(t,"#64ceea96",di,6),v("M-91 -149L-76 -237L-23 -259L-54 -198L-60 -33Z M-58 -15L82 -136L83 -102L-12 -16Z M-53 -53L80 -156L85 -150Z",dr,null),v("M51 -235L89 -192L83 -20L59 -30Z",fr,null),D("M-59 -91L-27 -156L4 -149L29 -187M-27 -155L-37 -184",di,4),pt(-58,-219,22+7*gt(5*n),ge),pt(66,-100,16+10*Vt(5*n),ge)}function e2(n){L(-81,-2,-.055,()=>jd(n,0)),L(86,-8,.04,()=>{jx(n,1),Ct(e=>{let t=gt(6*n+e*2);Ge("M11 -240Q47 -262 "+(38+16*t)+" -289",19),mn(38+16*t,-289,-.51+.25*t,.45,1,$)})}),$h(383,n)}function t2(n){let e=gt(4*n),t=Vt(7*n);v("M-166 -30Q-160 -149 -97 -143Q-13 -124 -26 -19Z",et,d,6),D("M-66 -78L-58 -34 M-49 -82L-39 -29",$,6),L(-76,-142+18*e,.21+.16*e,()=>{v("M-29 -64L-90 -27Q-130 55 -87 85L-46 56L-28 87L-16 61L45 58L62 1Z",et,d,6),K(0,-15,71,71,Xe,d,6),v("M-70 -3C-138 -98 -4 -151 46 -90Q79 -90 85 -58L34 -68L30 -49L3 -75Q-16 -58 -28 -71Q-51 -58 -42 -6Z",d,d,5),D("M-54 -70Q-33 -102 17 -91",jl,6),v("M-52 -14L-36 9Q0 36 54 9L66 34L23 82L-15 64L-63 60L-76 12Z",d),Dn(25,-23,1.28,n,4,-4,!0),K(58,1,17,11,ot,d,5),L(40,25,-.22,()=>{K(0,0,31,11+6*t,ge,d,4),D("M-25 0L26 0",d,3)}),L(3,-92,-.2,()=>{v("M-41 5L-57 -38L-17 -21L0 -52L17 -26L46 -42L36 4Z",$,d,5),q(0,-22,8,Te,d,3)})}),L(86,-125,0,()=>{L(3*gt(n*25),0,.055*e,()=>{K(0,0,70,63,Xe,d,6),v("M-62 -26Q-76 -88 -14 -154Q50 -127 63 -32Z",$,d,6),v("M-12 -140L-2 -131L9 -46H-11Z",Te,d,4),D("M-37 -93L21 -97",Te,11),ne(-76,-49,145,23,7,Te,d,5),q(-19,-37,10,ve,d,4),Dn(-6,-2,1.48,n,-6,-2),K(-16,15,21,11,ot,d,4),wo(-10,43,n,.94),Kd(-89,-57,-.63,.92)}),v("M-67 28L-3 68L67 26L96 108H-84Z",Te,d,6),v("M-51 40L-4 60L53 34L13 87L-23 86Z",ve,d,3),D("M1 64V102M-15 81H15",$,8)});let i=-82+19*e,s=-24+17*e;Ge("M-134 -71Q-92 -16 "+(s-17)+" "+i,15),L(s,i,.33+.26*e,()=>{ne(-6,-82,12,97,3,fr,d,4),K(0,-95,17,25,dr,d,5),K(0,-98,9,16,fr,null)}),ht(s-17,i,0,.43,"fist"),$h(382,n)}var n2=[[qx,Zx,Yx],[$x,Xh,Zh],[e2,Kx,t2]];function ep(n,e,t){let i=n2[n-7][e+1];i===Xh?L(-18,-5,0,()=>Xh(t),.96,.92):i===Zh?L(0,0,0,()=>Zh(t),1,.96):i(t)}var{sin:Ts,cos:bs}=Math,tp="#bb6f27",i2="#498d58",s2="#96be61",r2="#a81726";function ec(n){L(0,0,0,n),L(0,0,0,n,-1,1)}function Jh(n,e){D(n,d,e+9),D(n,tp,e),D(n,$,.6*e)}function np(n,e,t){let i=1-.93*Math.max(0,bs(n*2.28+.7))**76,s=e?1.13:.98;for(let r of[1,-1])L(16*r,-4,-.018,()=>{K(0,0,17,26*i,ge,d,3.6),L(5+t,e?3+2*Ts(4*n):2,0,()=>{K(0,0,10,17,d,null),v("M-11 -9L0 -2L-11 1Z",ge,null),q(3,-10,2,ge)},1,i)},s)}function ip(n,e,t,i,s=6){L(n,e,t,()=>{D("M-32 51Q-49 0 19 -45",d,7),D("M-32 51Q-49 0 19 -45",$,3);for(let r=0;r<s;r++){let o=r/(s-1);L(43*o*o-32,42-73*o,-.45+o*.92,()=>{v("M0 0Q-28 -3 -18 -31Q6 -18 0 0Z",i?i2:$,d,3.5),v("M0 0Q23 -1 21 -26Q-2 -16 0 0Z",i?s2:Xe,d,3.5)})}},.93)}function o2(n){let e=Ts(n*3.5),t=bs(n*3.5),i=Ts(n*16.5),s=Math.max(0,bs(n*1.63-1.6))**8;L(-82,-144,0,()=>{v("M-69 74L-64 -12L-68 -83L37 -75Q44 -16 73 43L26 83Z",r2,d,6),v("M-50 -59L12 -87Q57 -30 64 63L6 85Q-6 4 -50 -59Z",Te,d,5),D("M14 -44L33 54",et,6),D("M33 8L44 58",$,4),v("M-51 -54Q0 -1 35 -48L27 -3Q-14 5 -51 -54Z",ve,d,5),q(14,1,10,$,d,4),q(13,-2,4,ge),L(-4+2*e+1.7*i-7*s,-98+6*t-11*s,.026*i+.043*t-.1*s,()=>{v("M-66 82Q-39 37 -70 -6Q-88 -87 3 -87Q68 -89 65 -13L43 49L10 72L-35 47L-40 93Z",Pe,d,6),v("M-41 -41Q53 -77 58 -13L64 26L49 32Q60 76 25 68Q-30 63 -44 17Z",Xe,d,5),v("M-62 -47Q-34 -70 -12 -50L-28 6L-18 52Q-49 63 -65 34Q-54 3 -62 -47Z",ge,d,5),v("M-64 -23Q-40 -54 -27 -30L-31 -19L-40 -7L-53 -17Z",d,d,3),v("M-68 -43Q-76 -62 -45 -87L-72 -93Q-30 -115 15 -93Q65 -90 68 -58L44 -45Z",Pe,d,6),D("M-54 -59Q-21 -87 28 -78",Te,9),v("M-63 -46Q-14 -67 65 -61L75 -41L-63 -29Z",Te,d,5),D("M-10 -49L56 -54",ot,4),ip(-33,-9,.15,!0,5),K(-14,19,11,7,ot,null),L(22,2,0,()=>{np(n,!0,1.4*Ts(3.1*n)),D("M-36 -33Q-18 -41 -13 -25M9 -29Q16 -43 33 -36",d,5)}),v("M36 6Q52 6 80 30Q68 44 35 28Z",ot,d,5),D("M52 16L66 26",ve,4),L(29,48,-.02,()=>{K(0,0,15,10+4*e+4*s,d,null),v("M-10 3Q-3 -2 8 6Q-2 12 -10 3Z",Te,null)}),s>.18&&L(-13,-17+32*s,.2,()=>{v("M0 -16Q18 10 0 12Q-17 9 0 -16Z","#86d5d6",d,3)})}),Ge("M-26 -12Q-71 12 -42 45",24,Pe),Ge("M12 2Q47 45 50 20",18,Pe)})}function a2(n){let e=Ts(n*2.85+.55),t=bs(n*2.85+.55);L(75,-144,0,()=>{v("M-53 74Q-80 -29 -23 -66L30 -52Q64 -42 68 55Z",ve,d,6),v("M-55 4L35 -53Q51 -39 49 -3L-44 54Z",Dt,d,5),D("M-45 33L46 -25",$,6),D("M-57 9Q-43 -3 -28 -35M-4 47Q28 42 59 12M36 41L60 31",Bt,5),q(41,-27,15,$,d,4),q(41,-27,8,Te,d,3),L(-4+4*t,-108+5*e,.04*e,()=>{for(let o=0;o<11;o++){let a=bs(.58*o)*54,l=Ts(.58*o)*64;q(a,l-5,22,d),q(a,l-9,15,Sn)}K(5,0,61,67,ve,d,5),v("M-57 -19Q-62 -71 -9 -75Q52 -77 65 -35Q46 -35 33 -46Q17 -31 2 -38Q-13 -17 -24 -25L-31 19L-57 9Z",d,d,4),D("M-28 -40Q-16 -61 8 -55M-1 -47Q19 -62 41 -45",Dt,5),K(-43,13,17,23,Xe,d,5),D("M-48 12Q-48 5 -37 7",Bt,4),ip(-24,-31,.52,!1),L(23,0,.03,()=>{np(n+1.62,!1,bs(n*2.1)),D("M-35 -27Q-18 -39 -5 -27M9 -28Q14 -40 34 -34",d,5)}),K(48,17,22,12,ot,d,4,-.04),q(42,12,4,ve),v("M-22 21Q1 34 59 32Q51 77 -2 78Q-27 61 -28 17Z",d,d,4),D("M-12 50L-3 62M-4 55L8 67",Dt,5),v("M3 31Q31 43 54 27Q43 67 3 31Z",ge,d,3),K(-5,21,13,6,ot,null)});let i=.5+.5*bs(1.93*n),s=29+6*e+4*i,r=-4-14*i+5*e;Ge("M-39 -4Q-22 47 "+s+" "+r,22),v("M-59 -23Q-32 -32 -15 -9L-23 23L-55 31Q-72 19 -59 -23Z",ge,d,5),D("M-51 18L-38 4M-56 8L-49 -4",Bt,4),ht(s,r,.18+.14*t-.43*i,.53,"point")})}function l2(){ec(()=>{K(111,-425,13,14,null,d,10),K(111,-425,13,14,null,$,4),Jh("M110 -412L155 -378Q174 -365 174 -325V-65",14);for(let n of[-352,-312,-127,-109])ne(158,n-6,30,13,5,$,d,4);q(174,-332,10,Pe,d,4),q(174,-332,4,ve);for(let n=0;n<6;n++)D("M168 "+(-161-25*n)+"l12 -9",d,3.5)}),v("M-178 -367L-114 -412L-61 -411L0 -434L61 -411L114 -412L178 -367L145 -353Q0 -390 -145 -353Z",Pe,d,7),ec(()=>{v("M0 -412L66 -394H108L146 -369Q70 -390 0 -391Z",et,d,4),D("M29 -405L106 -388",$,4),q(113,-397,7,$,d,3),q(150,-369,9,Xe,d,4)}),Jh("M-175 -352Q0 -397 175 -352",12),q(0,-405,29,$,d,5),q(0,-405,19,Pe,d,4),D("M-9 -405L0 -393L9 -405M0 -394V-420",Xe,6)}function c2(n){v("M-173 -83H173L152 -18L41 -9L0 -5L-41 -9L-152 -18Z",et,d,6),ec(()=>{v("M35 -83H171L154 -32L44 -22Z",Pe,d,4);for(let e=0;e<4;e++){let t=49+29*e;v("M"+t+" -78h18l-5 33l-13 3Z",d,d,3),D("M"+(t+2)+" -74v13",ot,4)}Jh("M33 -19L157 -29L175 -85",10),q(156,-28,9,ve,d,4)}),ne(-186,-98,372,23,10,tp,d,6),ne(-181,-93,362,8,3,h2),ht(-124,-102,1.14,.37,"fist"),ht(-32,-112,1.43,.41,"fist"),L(0,-57,.035*Ts(4*n),()=>{q(0,0,46,$,d,6),q(0,0,36,et,d,4),v("M-18 11Q-31 8 -31 -7Q-31 -31 1 -30Q31 -30 31 -5Q30 11 18 11L15 29H-15Z",ve,d,5),ec(()=>K(13,-5,9,10,d,null,1,.25)),v("M-5 12L0 2L5 12Z",d,null),D("M-5 28V19M5 28V19",d,4)})}var h2="#ffe999";function sp(n){l2(),a2(n),o2(n),c2(n)}var Eo=n=>new $r({color:n,roughness:.94,side:vn}),pr=Eo("#ebb574"),op=Eo("#271423"),rp=Eo("#712129"),Kh=Eo("#8dd2de");function Jn(n,e,t,i,s,r=""){return n.add(e),e.position.set(t,i,s),e.name=r,e}function Nn(n,e,t,i,s,r,o,a,l){return Jn(n,new Zt(new ai(e,t,i),a),s,r,o,l)}function nc(n,e=!1,t=!1){let i=new zr(n);t?(i.premultiplyAlpha=!0,i.flipY=!1,i.repeat.y=-1,i.offset.y=1):i.colorSpace=un,e?(i.generateMipmaps=!1,i.minFilter=$t):i.anisotropy=4;let s=new ds({map:i,alphaTest:.38,side:vn});return t&&(s.customProgramCacheKey=()=>"animated-ink"),s.onBeforeCompile=r=>{t&&(r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>",`
      #include <map_fragment>
      diffuseColor.rgb=sRGBTransferEOTF(vec4(diffuseColor.rgb/max(.01,diffuseColor.a),1.)).rgb;
    `)),r.fragmentShader=r.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      if(!gl_FrontFacing) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.69,0.43,0.17),0.84);
    `)},s}function Ci(n,e,t,i,s,r,o,a,l=.95){let c=nc(lr(a,l,e,t));return Jn(n,new Zt(new Ti(e,t),c),i,s,r,o)}function tc(n,e,t,i,s,r,o,a,l=1,c=!1){let h=document.createElement("canvas"),u=nc(h,!0,!c),f=Jn(n,new Zt(new Ti(e,t),u),i,s,r,o),m=h.getContext("2d",c?{willReadFrequently:!0}:{}),_=-1,b=0;return{mesh:f,paint(g,p=1,A=1,T=0,S=!1){let P=Math.floor(g*12+T+1e-6);_>=0&&P>=_&&P-_<A&&(!S||b===p)||(b!==p&&(b&&u.map.dispose(),b=p,h.width=Math.round(e*l*b),h.height=Math.round(t*l*b),m.scale(l*b,l*b),m.lineJoin=m.lineCap="round"),_=P,dd(h,E=>{E.clearRect(0,0,e+1,t+1),a(P/12)}),u.map.needsUpdate=!0)}}}function u2(n,e){let s=new $s;s.moveTo(-760,-679),s.lineTo(760,-679),s.lineTo(910,-445),s.lineTo(910,495),s.lineTo(764,679),s.lineTo(-764,679),s.lineTo(-910,495),s.lineTo(-910,-445),s.closePath();let r=Do(e);if(r){let u=new ps;u.absarc(0,0,r,0,Et*2,!0),s.holes.push(u)}let o=new Yr(s,{depth:49,curveSegments:52,bevelThickness:4,bevelSize:4,bevelSegments:2}),{uv:a,position:l}=o.attributes;for(let u=0;u<a.count;u++)a.setXY(u,.5+l.getX(u)/1840,.5+l.getY(u)/1430);let c=nc(lr(()=>Ld(e),e?.79:1,1840,1430)),h=Jn(n,new Zt(o,[c,e===9?Kh:rp]),0,-53,0,Fn[e]+" \u2022 pierced board");if(h.rotation.x=-Et/2,r){let u=Jn(n,new Zt(new kr(r-1,r-1,9,90,1,!0),e===9?Kh:pr),0,-9,0,"Gilt cut edge");u.material.side=vn}if(e){let u=(r||187)+84;for(let f of[-1,0,1]){let m=f*.86,_=(e===9?.87:1)*(f?.284:.271),b=Ci(n,626,458,u*Math.sin(m),4,u*Math.cos(m),"Vignette",()=>L(313,229,0,()=>L(0,f?172:204,0,()=>ap(e,f,.31*e+.18*f))),.44);b.rotation.order="YXZ",b.rotation.y=m,b.rotation.x=-Et/2,b.scale.setScalar(_)}}Ci(n,1520,82,0,-29,692,"Front rail",()=>Td(e),1.1),e&&Ci(n,702,120,0,-31,707,"Nameplate",()=>Ad(e),1.65);for(let u of[-1,1]){Nn(n,18,56,952,u*908,-28,-24,rp);for(let f of[-5,-46]){Nn(n,19,7,953,u*910,f,-25,pr);let m=Nn(n,280,10,11,u*835,f,562,pr);m.rotation.y=u*1}for(let f=0;f<3;f++)Nn(n,15,58,22,u*918,-29,421-f*427,pr)}}function f2(n,e,t,i,s){let r=Jn(n,new Zt(new Ti(1,1),s),0,0,0,"Concertina \u2022 "+e);return(o,a)=>{let l=(o-56)/4,c=Math.sqrt(Math.max(0,147**2-l**2)),h=(i%2===0?1:-1)*t,u=44*(i+.5)/4;r.position.set((820+u+c/2)*t,7+(i+.5)*l,-123),r.rotation.order="YXZ",r.rotation.y=Et/2,r.rotation.x=Math.atan2(h*c+t*11,l),r.scale.set(890,Math.hypot(l,h*c+t*11)+3,1)}}function ap(n,e,t){(n<=3?Bd:n<=6?Zd:ep)(n,e,t)}function d2(n,e,t){let i=Jn(n,new xn,0,0,0,"Pop-up \u2022 "+Fn[e]),s=[],r=nc(lr(()=>Cd(e),.52,1e3,308));r.onBeforeCompile=u=>{u.fragmentShader=u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb *= 0.58;`)};let o=[],a=[];Ci(i,1700,569,0,284,-655,"Painted cyclorama",()=>xd(e),.97);let l=Eo(hn[e][4]);if(Nn(i,1706,575,13,0,281,-664,l,"Back cover"),Ci(i,1700,395,0,373,554,"Proscenium",()=>wd(e)),e===9){let u=tc(n,324,272,0,3,0,"The eye of the abyss",f=>{let m=1-.96*Math.max(0,Math.cos(1.8*f+.9))**96;L(162,136,0,()=>Hl(0,0,1.99,hn[e][6],8*Math.tanh(5*Math.sin(f*2.24))),1,m)},1.9,t);u.mesh.rotation.x=-Et/2,o.push(u)}for(let u of[-1,1]){for(let f=0;f<4;f++)s.push(f2(n,e,u,f,r));Nn(i,104,566,103,u*759,279,501,l,"Pillar"),Ci(i,120,570,u*759,283,561,"Pillar \u2022 relief",()=>Vh(e),1.1);for(let f of[26,106,482,541])Nn(i,126,12,116,u*759,f,501,e===9?Kh:pr);Nn(i,71,568,72,u*786,281,-499,l),Ci(i,120,570,u*786,282,-460,"Gallery",()=>Vh(e),.65).scale.x=.73;for(let f of[40,481])Nn(i,117,30,111,u*759,f,491,l)}for(let u of[-1,0,1]){let f=u?-362:-519,m=u*513,_=u?450:622,b=u?371:449,g=Jn(n,new xn,m,2,f,"Standing die \u2022 "+u);a.push(g);let p=tc(g,_,b,0,b/2-3,0,Fn[e]+" \u2022 "+(u?u===1?"right":"left":"centre"),T=>{L(_/2,b-4,0,()=>ap(e,u,T))},1.35,t);o.push(p);let A=Ci(n,_-18,85,m,2,f,"Contact",()=>{for(let T=0;T<6;T++)K((_-18)/2,42,(_-20)*(.49-T*.025),42-T*5,"#19091325",null)},.5);A.rotation.x=-Et/2,Nn(g,_*.67,9,14,0,2,0,l,"Tab")}let c=tc(i,1570,504,0,275,98,"Weather",u=>L(785,0,0,()=>Md(e,u)),.65,t);c.mesh.material.transparent=!0,c.mesh.material.forceSinglePass=!0,c.mesh.material.depthWrite=!1,c.mesh.material.alphaTest=.01,o.push(c);function h(u,f){let m=(u-56)/549;i.scale.y=m;for(let _ of a)_.rotation.x=Math.acos(Math.min(1,m*1.17));for(let _ of s)_(u,f)}return{moving:o,arrange:h}}function p2(n){let e=[];for(let t of[-1,1]){let i=Jn(n,new xn,t*111,0,0,"Suspension");e.push(i),Nn(i,8,1,8,0,.5,0,op),Nn(i,2.8,1,2,1,.5,5,pr)}return t=>e.forEach(i=>{i.position.y=422,i.scale.y=Math.max(1,t-422)})}function lp(n){let e=new Map;for(let t of n.children)t.isGroup?lp(t):t.geometry instanceof ai&&(e.has(t.material)||e.set(t.material,[]),e.get(t.material).push(t));for(let[t,i]of e){if(i.length<3)continue;let s=new Or(new ai,t,i.length);s.name="Fixed rails and trim",i.forEach((r,o)=>{let{width:a,height:l,depth:c}=r.geometry.parameters;r.scale.set(a,l,c),r.updateMatrix(),s.setMatrixAt(o,r.matrix),n.remove(r),r.geometry.dispose()}),n.add(s)}}function cp({film:n=!1}={}){let e=new xn,t=[];for(let h=0;h<=9;h++){let u=Jn(e,new xn,0,0,0,Fn[h]);u.userData.circle=h;let f=mr(h);u.scale.setScalar(f),u2(u,h),t.push({g:u,i:h,...h?d2(u,h,n):{}}),h||(Ci(u,1808,356,0,131,657,"The gate of hell",Ed,1.15),Nn(u,1487,36,16,0,7,648,op))}let i=Jn(e,new xn,0,0,0,"Dante & Virgil"),s=tc(i,394,460,0,226,0,"The pilgrims",h=>L(197,456,0,()=>sp(h)),1.25,n),r=p2(i);lp(e);let o=-1,a=-1;function l(h){if(h!==o){o=h;for(let u of t){let{g:f,i:m,arrange:_}=u;f.position.y=Pi(m)*h,m&&_(605*h,h)}}}function c(h,u,f,m=!0,_={}){let{overview:b=0,abyss:g=0,zoom:p=1,portrait:A=!1,pixelRatio:T=window.devicePixelRatio}=_,S=a===h;a=h;let P=innerWidth*T*p,E=P>2070?1:P>1350?.78:.57,U=b>.42||g>.6,M=(A?3.5:2.3)/Math.min(1,p);for(let{moving:N,i:R}of t)if(R){let z=Math.abs(u-R);if(n){if(f||z<=3.6)for(let I of N)I.paint(h);continue}if(!f&&z>M+.75)continue;for(let I=0;I<N.length;I++){let V=R===9&&I===0,O=U||z>M,k=V?1:O?.36:E,W=V?1:g>.85?4:O?2:1,re=(R*13+I*7)%37/37;N[I].paint(h,k,W,re,S)}}let C=mr(u);if(i.visible=m,m){let N=Math.min(1,Math.max(0,b/.26)),R=Math.max(2050,1960*innerHeight/innerWidth)*N*N*(3-2*N),z=o*Pi(u)+(40+R)*C;i.position.set(-1070*C,z,348*C),i.scale.setScalar(.86*C),r((Pi(0)*o+1150+R*C-z)/(.86*C)),s.paint(h,n?1:E,1,0,S)}}return l(1),{book:e,pose:l,animate:c,leaves:t}}var{min:sc,max:As,cos:jh,sin:hp,PI:up}=Math,gn=(n,e,t)=>sc(t,As(e,n)),ic=n=>n*n*(3-2*n);function fp(n,{film:e=!1}={}){let t=new Fl({canvas:n,alpha:!0,antialias:!0,powerPreference:"high-performance"}),i=new Ir,s=new ln(25,1,32,34e3),r=new js(16773075,2.3);r.position.set(-2700,1380,3060),i.add(r,new eo(16772057,1.93));let o=new js(11855615,1.33);o.position.set(1400,1100,-700),i.add(o);let a=cp({film:e});i.add(a.book);let l=document.getElementById("safe"),c,h,u;function f(){c=n.clientWidth,h=n.clientHeight,u=l.getBoundingClientRect();let p=e?sc(2,window.devicePixelRatio*1.27,2880/As(c,h)):sc(2,As(1.14,window.devicePixelRatio),Math.sqrt(214e4/(c*h)));t.getPixelRatio()!==p&&t.setPixelRatio(p),(n.width!==Math.floor(c*p)||n.height!==Math.floor(h*p))&&t.setSize(c,h,!1)}f();let m=(p,A,T)=>p+(A-p)*T,_=new to;function b(p,A){_.setFromCamera({x:2*p/c-1,y:1-2*A/h},s);for(let T of _.intersectObject(a.book)){let S=T.object;for(;S&&S.userData.circle===void 0;)S=S.parent;if(S)return S.userData.circle||1}}function g({p,yaw:A,tilt:T,overview:S,abyss:P,fold:E,zoom:U,close:M},C){let N=mr(p),R=c<720,z=u.height>u.width*1.16,I=6100*N,V=1-S*(1-E),O=Pi(p)*V,k=gn(p-1,0,1),W=M*ic(gn((p-1)*1.1,0,1)),re=1-ic(gn((p-1)*1.4,0,1)),ce=(R?2530:2670)-W*(R?18:40),Se=m(1260,945,W),we=As(ce/u.width,Se/u.height),Oe=As(-305,976-we*u.height*.48),lt=z?sc(880,u.height*we*.34):370,St=m(m(264,Oe,re),lt,ic(gn(p-8,0,1))),$e=O+N*St,j=I,ye=we*c,fe=Pi(0)*V+332,ze=Pi(9)*V-161;ye*=N,ye=m(ye,As(2890/u.width,(fe-ze+182)/u.height)*c,S),$e=m($e,(fe+ze)/2,S),j=m(j,17400,S);let Ze=ic(gn(p-8,0,1)),qe=960+3420*(1-k)**3-510*Ze,bt=As((2120-890*k-390*Ze)/u.width,(1670-570*k-340*Ze)/u.height);$e=m($e,O+re*610,P),j=m(j,qe*N,P),ye=m(ye,bt*c*N,P);let je=m(T+S*(.3*(1-V)-.042),up/2-3e-5,P),se=A+S*(.275+.3*(1-V));a.pose(V),a.animate(C,p,S>.01||P>.01||z||U<.86,P<.05&&S<.26,{overview:S,abyss:P,zoom:U,portrait:z,pixelRatio:t.getPixelRatio()}),s.position.set(j*jh(je)*hp(se),$e+j*hp(je),j*jh(je)*jh(se)),s.lookAt(0,$e,0),s.near=P>.8?5:32,s.fov=360/up*Math.atan(.5*ye*h/(c*j*U));let he=R?-c*.041*(1-S)*(1-P):0;s.setViewOffset(c,h,he,h/2-(u.top+u.height/2),c,h),s.updateProjectionMatrix(),t.render(i,s)}return{model:a,render:g,pick:b,resize:f}}var dp=[62,62,60,58,57,55,53,52,51,50],m2=[98,108,118,112,129,138,124,141,149,68],g2=["reed","reed","celesta","trombone","piano","reed","organ","trombone","piano","bell"],_2=n=>440*2**((n-69)/12),x2={bass:[1,.66,.38,.25,.09,.055,.028,.01],piano:[1,.49,.27,.115,.14,.09,.036,.024],reed:[1,.12,.42,.11,.18,.05,.095,.02,.04],celesta:[1,.24,.03,.24,.03,.012,.06],trombone:[1,.78,.42,.3,.14,.12,.08,.04,.02],organ:[1,.58,.03,.47,.01,.13,.02,.13]},pp=[[[0,-5],[3,7,9],[7,".",10,9]],[[-1,-5],[2,5,8,11],[8,7,5,2]],[[0,7],[3,7,9],[3,".",0,3]],[[-2,0],[2,4,7,10],[7,".",null,9]],[[-7,0],[5,8,12],[8,".",12,11]],[[-6,0],[3,6,9,12],[9,8,7,6]],[[-5,2],[2,5,7,11],[5,".",2,-1]],[[0,-2],[3,7,9],[0,".",null,-1]],[[0,7],[3,7,12],[0,3,7,"."]],[[3,-2],[2,7,10],[10,9,7,"."]],[[5,0],[5,8,12],[8,10,12,14]],[[-6,0],[3,6,9,12],[15,".",12,9]],[[-5,2],[3,7,12],[7,3,0,3]],[[-10,-3],[2,5,8,12],[5,8,12,8]],[[-5,-1],[2,5,8,11],[11,7,5,2]],[[0,-1],[3,7,12],[0,".",null,3]]];function mp(){let n,e,t,i,s,r,o,a=0,l=1,c=1,h=!1,u=-1;function f(){let T=window.AudioContext||window.webkitAudioContext;if(!T)return!1;n=new T,e=n.createGain(),e.gain.value=0,e.connect(n.destination),s={};for(let[C,N]of Object.entries(x2)){let R=Float32Array.from([0,...N]);s[C]=n.createPeriodicWave(new Float32Array(R.length),R)}let S=(C,N=1)=>n.createBuffer(N,Math.ceil(n.sampleRate*C),n.sampleRate);t=n.createConvolver();let P=S(1.1,2);for(let C=0;C<2;C++){let N=P.getChannelData(C),R=0;for(let z=0;z<N.length;z++){let I=z/n.sampleRate;R+=(2*Math.random()-1-R)*(.4-.22*I),N[z]=I<.024?0:R*Math.exp(-5.1*I)}}t.buffer=P;let E=n.createGain();E.gain.value=.24,t.connect(E).connect(e),i=S(.11);let U=i.getChannelData(0),M=0;for(let C=0;C<U.length;C++){let N=C/n.sampleRate,R=2*Math.random()-1;U[C]=(R-M)*Math.exp(-53*N)*Math.min(1,N*920),M=R}return!0}function m(T,S,P,E,U=.004,M=.035){let C=n.createGain(),N=C.gain;N.setValueAtTime(1e-5,S),N.exponentialRampToValueAtTime(P,S+U),N.exponentialRampToValueAtTime(P*M,S+E),N.exponentialRampToValueAtTime(1e-5,S+E+.038),T.connect(C),C.connect(e),C.connect(t),T.onended=()=>{T.disconnect(),C.disconnect()},T.start(S),T.stop(S+E+.05)}function _(T,S,P,E,U,M=0){let C=n.createOscillator();s[P]?C.setPeriodicWave(s[P]):C.type="sine",C.frequency.value=_2(S),M&&(C.detune.setValueAtTime(M,T),C.detune.linearRampToValueAtTime(0,T+Math.min(U*.5,.08)));let N=P==="reed"||P==="organ"||P==="trombone";m(C,T,E,U,N?.019:.005,N?.49:.038)}function b(T,S,P){for(let[E,U,M]of[[1,1,1.75],[2.003,.42,1.32],[2.74,.19,.52],[4.12,.095,.41]])_(T,S+12*Math.log2(E),"sine",P*U,M)}function g(T){let S=a%4,P=(a>>2)%pp.length;S===0&&(c=l);let E=dp[c],U=60/m2[c],M=g2[c],[C,N,R]=pp[P],z=R[S],I=S%2?.375:.625;if(c===9)S===0?(P%2===0&&_(T,E+C[0]-12,"sine",.097,2.7),b(T,E+12+z,.057)):S===3&&P%2===1&&typeof z=="number"&&b(T,E+24+z,.028);else{let V=.68+.052*c;if(S%2===0){let O=E+C[S/2];_(T,O-(O>=56?24:12),"bass",.158*V,U*.68,34),S===0&&c>2&&_(T,37,"sine",.081,.11,790)}else for(let[O,k]of N.entries())_(T+.008*O,E+k-(E+k>65?12:0),"piano",.054*V,U*.41,-7);if(c>1&&(S===2||c>=4)){let O=n.createBufferSource();O.buffer=i,O.playbackRate.value=S===2?.68:1.12,m(O,T,(S===2?.06:.018)*V,.12,.002)}if(typeof z=="number"){let O=R[S+1]===".",k=E+z+(E<56?12:0),W=U*(O?.82:I*.82);_(T,k,M,.092*V,W,M==="trombone"?-131:-17),c>=4&&S===0&&_(T+.014,k+12,"celesta",.028,W*.89),c===8&&S===3&&_(T+.081,k+12,"piano",.036,.09)}}a=(a+1)%64,o=T+U*I}function p(){if(!h||document.hidden||n.state!=="running")return;let T=n.currentTime;for(o<T&&(o=T+.012);o<T+.155;)g(o)}function A(){if(clearInterval(r),!n)return;let T=h&&!document.hidden,S=n.currentTime;e.gain.cancelScheduledValues(S),e.gain.setTargetAtTime(T?.63:0,S,T?.032:.012),T&&(n.state!=="running"&&n.resume().catch(()=>{}),c=l,o=S+.029,p(),r=setInterval(p,58))}return document.addEventListener("visibilitychange",A),{enable(T){T&&!n&&!f()||(h=!!T,A())},setCircle(T){l=Math.max(0,Math.min(9,Math.round(T)||0))},bell(){!n||!h||document.hidden||n.currentTime-u<.14||(u=n.currentTime,b(u+.01,dp[l]+19,.08))}}}var yt=n=>document.querySelector(n),ws=yt("dialog"),Hn=yt("#book"),gp=yt("#rail"),Co=matchMedia("(prefers-reduced-motion: reduce)"),M2=mu(),tu=mp();function v2(){let n=lr(()=>{for(let s=0;s<58;s++)q(at()*536,at()*536,at()*2.3,"#fd9e4880");for(let s=0;s<9;s++)pt(at()*536,at()*536,4+at()*7,"#ffb866bb")},1,536,536),e=document.createElement("canvas");e.width=e.height=220;let t=e.getContext("2d"),i=t.createImageData(220,220);for(let s=0;s<i.data.length;s+=4){let r=Math.floor(at()*256);i.data.set([r,r,r,255],s)}t.putImageData(i,0,0);for(let[s,r]of[["grain",e],["stars",n]])document.body.style.setProperty("--"+s,"url("+r.toDataURL()+")")}function Lo(n,e,t){n.setAttribute("aria-pressed",e),t&&(n.title=t,n.setAttribute("aria-label",t))}function y2(){let n=fp(Hn);v2();let e=[...document.querySelectorAll("[data-view]")],t="read",i=!1,s=!Co.matches,r=!1,o=.25,a=0,l=0,c=0,h=0,u=0,f=0,m=null,_="";function b(I){if(_!==I){_=I;for(let V of e)Lo(V,V.dataset.view===I)}}let g={p:1,yaw:0,tilt:.05,overview:0,abyss:0,fold:1,zoom:1,close:0},p={...g};function A(){clearTimeout(h),!c&&!document.hidden&&(c=requestAnimationFrame(S))}function T(I){I!==u&&(tu.setCircle(I),u&&tu.bell(),u=I,[...gp.children].forEach((V,O)=>Lo(V,O+1===u)),yt("#chapter em").textContent=ss[I],yt("#chapter strong").textContent=Fn[I],yt("#up").disabled=I===1,yt("#down").disabled=I===9,yt(".story h2").textContent=ss[I]+" \xB7 "+Fn[I]+"  \u2014  Canto"+(lc[I].includes("\u2013")?"s ":" ")+lc[I],yt(".story p").textContent=gu[I],yt("#sky").style.filter=I===9?"hue-rotate(197deg)":I===8?"hue-rotate(-21deg)":"")}function S(I){c=0;let V=gn((I-l)/1e3,0,.133);if(s&&l&&(o+=V),l=I,i){let k=t==="well",W=k?32.9:ac;a=Math.min(a+V,W),k?p.p=1+gn((a-1.2)/3.8,0,8):(Object.assign(p,du(a)),b(p.abyss>.5?"well":p.overview>.5?"tower":"read")),Object.assign(g,p),a>=W&&E(!1)}let O=!1;for(let k of Object.keys(p)){let W=p[k]-g[k];if(Math.abs(W)<3e-4||Co.matches){g[k]=p[k];continue}let re=k==="overview"||k==="abyss"?.215:.132;g[k]+=W*(1-Math.exp(-Math.max(.008,V)/re)),O=!0}T(gn(Math.round(g.p),1,9)),n.render(g,o),i||O?A():s&&(h=setTimeout(A,Math.max(2,1e3/12-(performance.now()-I)-6)))}function P(I){i&&E(!1),m=null,t=I;let V=I==="tower",O=I==="well";b(I),yt("#binding").hidden=!V,yt("#stop").hidden=V,Object.assign(p,{overview:+V,abyss:+O,tilt:.05,yaw:0,zoom:1,close:0}),O&&(p.p=1),A()}function E(I,V=!1){if(I){if(m!==null)a=m;else if(t==="well"&&(V||p.p>1.001&&p.p<8.98))a=p.p===1?0:1.2+(p.p-1)*3.8;else{let O=t==="tower"||p.p<=1.001||p.p>8.98;P("read"),a=O?Co.matches?6.5:0:pu(p.p),p.fold=1,yt("#fold").value=100,yt("output").textContent="100%"}l=performance.now()}else m=a>=(t==="well"?32.9:ac)?null:a;i=I,M2(I),Lo(yt("#play"),i),yt("#play span").textContent=I?"Pause":"Descend",A()}function U(I){i&&E(!1),(t==="tower"||t==="read"&&m!==null&&a<6.5)&&P("read"),m=null,p.p=gn(I,1,9),A()}function M(I){U(I<0?Math.ceil(p.p-.035)-1:Math.floor(p.p+.035)+1)}function C(){i&&E(!1),ws.showModal()}for(let I=1;I<=9;I++){let V=document.createElement("button");V.textContent=ss[I],V.dataset.name=Fn[I],V.setAttribute("aria-label","Circle "+I+" \xB7 "+Fn[I]),V.onclick=()=>U(I),gp.append(V)}e.forEach(I=>I.onclick=()=>P(I.dataset.view)),yt("#up").onclick=()=>M(-1),yt("#down").onclick=()=>M(1),yt("#notes").onclick=yt("#chapter").onclick=C,yt("#play").onclick=()=>E(!i),yt("#dive").onclick=()=>{ws.close(),P("well"),E(!0,!0)};function N(I){s=I,Lo(yt("#motion"),I,I?"Freeze cast":"Animate cast"),A()}yt("#motion").onclick=()=>N(!s),Co.addEventListener("change",()=>N(!Co.matches)),yt("#sound").onclick=()=>{r=!r,tu.enable(r),Lo(yt("#sound"),r,r?"Mute sound":"Turn sound on")},yt("#fold").oninput=I=>{p.fold=I.target.value/100,yt("output").textContent=I.target.value+"%",A()},Hn.onwheel=I=>{I.preventDefault(),i&&I.ctrlKey&&E(!1),t==="tower"||I.ctrlKey?p.zoom=gn(p.zoom*Math.exp(-.002*I.deltaY),.65,2.2):U(p.p+gn(I.deltaY*(I.deltaMode===1?.052:.0028),-.65,.65)),A()};let R=null;Hn.onpointerdown=I=>{I.button||!I.isPrimary||(R={x:I.clientX,y:I.clientY,dist:0},Hn.setPointerCapture(I.pointerId))},Hn.onpointermove=I=>{if(!R||!I.isPrimary)return;let V=I.clientX-R.x,O=I.clientY-R.y;R.dist+Math.abs(V)+Math.abs(O)<5||(R.dist+=Math.abs(V)+Math.abs(O),i&&E(!1),m!==null&&a<6.5&&t==="read"&&P(_),p.yaw-=V*4/Hn.clientWidth,t==="tower"?p.tilt=gn(p.tilt+O*3/Hn.clientHeight,-.48,1.27):U(p.p-O*2.5/Hn.clientHeight),R.x=I.clientX,R.y=I.clientY,A())},Hn.onpointerup=I=>{if(!(!R||!I.isPrimary)){if(R.dist<6){if(t==="tower"){let V=n.pick(I.clientX,I.clientY);V&&U(V)}else if(I.timeStamp-f<315)P(t),U(1);else if(i||m!==null||p.p>=8.98)E(!i);else{let V=n.pick(I.clientX,I.clientY);V&&V!==u&&t!=="well"&&U(V)}f=I.timeStamp}R=null}},Hn.onpointercancel=Hn.onlostpointercapture=()=>R=null,document.addEventListener("keydown",I=>{if(!(ws.open||I.altKey||I.metaKey||I.ctrlKey)&&!(I.target.id==="fold"&&["ArrowLeft","ArrowRight","Home","End"].includes(I.key))){switch(i&&["ArrowLeft","ArrowRight","+","=","-"].includes(I.key)&&E(!1),I.key){case"ArrowDown":case"PageDown":M(1);break;case"ArrowUp":case"PageUp":M(-1);break;case"ArrowLeft":p.yaw+=.16;break;case"ArrowRight":p.yaw-=.16;break;case"Home":P("read"),U(1);break;case"End":U(9);break;case" ":E(!i);break;case"Escape":P("read");break;case"=":case"+":p.zoom=gn(p.zoom*1.14,.65,2.2);break;case"-":p.zoom=gn(p.zoom/1.14,.65,2.2);break;default:return}I.preventDefault(),A()}}),document.addEventListener("visibilitychange",()=>{document.hidden?(i&&E(!1),cancelAnimationFrame(c),c=0,clearTimeout(h),l=0):A()}),window.addEventListener("resize",()=>{n.resize(),A()}),Hn.addEventListener("webglcontextrestored",A),yt("#loading").hidden=!0,N(s);function z(){let I=location.hash.slice(1);P(I==="tower"?"tower":I==="abyss"||I==="dive"?"well":"read"),/^circle-[1-9]$/.test(I)&&U(+I.at(-1)),(I==="descend"||I==="dive")&&(p.p=1,E(!0,I==="dive"))}window.onhashchange=z,z(),Object.assign(g,p),window.theatre={scene:n,state:g,target:p,view:P,seek:U,play:E,motion:N}}document.fullscreenEnabled||(yt("#full").hidden=!0);yt("#full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();ws.onclick=n=>{let{left:e,right:t,top:i,bottom:s}=ws.getBoundingClientRect();n.target===ws&&(n.clientX<e||n.clientX>t||n.clientY<i||n.clientY>s)&&ws.close()};try{y2()}catch(n){console.error(n),yt("#paper").hidden=!1;for(let e of[yt("#book"),yt("#loading"),yt("footer"),yt(".options")])e.hidden=!0}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
