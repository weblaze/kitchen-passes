const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./godown-Bh6eQsQM.js","./gantry-nkfleZUy.js","./bakery-Bic02vT1.js","./street-CNJhQOlF.js","./set-DNZ4mc4Y.js","./frost-BVF3tkaI.js"])))=>i.map(i=>d[i]);
import"./modulepreload-polyfill-BonPLR5H.js";var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)},n=`attached`,r=1e3,i=1001,a=1002,o=1003,s=1004,c=1005,l=1006,u=1007,d=1008,f=1009,p=1010,m=1011,h=1012,g=1013,_=1014,v=1015,y=1016,b=1017,x=1018,S=1020,C=35902,w=35899,T=1021,E=1022,D=1023,O=1026,k=1027,A=1028,ee=1029,j=1030,M=1031,N=1033,P=33776,F=33777,te=33778,ne=33779,re=35840,ie=35841,ae=35842,oe=35843,se=36196,ce=37492,le=37496,ue=37488,de=37489,fe=37490,pe=37491,me=37808,he=37809,ge=37810,_e=37811,ve=37812,ye=37813,be=37814,xe=37815,Se=37816,Ce=37817,we=37818,Te=37819,Ee=37820,et=37821,tt=36492,nt=36494,rt=36495,it=36283,at=36284,ot=36285,I=36286,st=2300,ct=2301,lt=2302,L=2303,ut=2400,R=2401,dt=2402,ft=2500,pt=3200,mt=`srgb`,ht=`srgb-linear`,gt=`linear`,_t=`srgb`,vt=7680,yt=35044,bt=35048,xt=`300 es`,St=2e3;function Ct(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function wt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Tt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Et(){let e=Tt(`canvas`);return e.style.display=`block`,e}var en={};function tn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function nn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=nn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=nn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function rn(...e){let t=e.join(` `);t in en||(en[t]=!0,z(...e))}function an(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var on={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},sn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},cn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ln=1234567,un=Math.PI/180,dn=180/Math.PI;function fn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(cn[e&255]+cn[e>>8&255]+cn[e>>16&255]+cn[e>>24&255]+`-`+cn[t&255]+cn[t>>8&255]+`-`+cn[t>>16&15|64]+cn[t>>24&255]+`-`+cn[n&63|128]+cn[n>>8&255]+`-`+cn[n>>16&255]+cn[n>>24&255]+cn[r&255]+cn[r>>8&255]+cn[r>>16&255]+cn[r>>24&255]).toLowerCase()}function V(e,t,n){return Math.max(t,Math.min(n,e))}function pn(e,t){return(e%t+t)%t}function mn(e,t,n){return(1-n)*e+n*t}function hn(e){return 2**Math.floor(Math.log2(e))}function gn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function _n(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=gn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function vn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=gn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var yn={DEG2RAD:un,RAD2DEG:dn,generateUUID:fn,clamp:V,euclideanModulo:pn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:mn,damp:function(e,t,n,r){return mn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(pn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(ln=e);let t=ln+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*un},radToDeg:function(e){return e*dn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:hn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:z(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:vn,denormalize:_n},H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(V(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xn.copy(this).projectOnVector(e),this.sub(xn)}reflect(e){return this.sub(xn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xn=new U,Sn=new bn,W=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return rn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Cn.makeScale(e,t)),this}rotate(e){return rn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Cn.makeRotation(-e)),this}translate(e,t){return rn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Cn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Cn=new W,wn=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tn=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),En=function(){let e={enabled:!0,workingColorSpace:ht,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=er(e.r),e.g=er(e.g),e.b=er(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=tr(e.r),e.g=tr(e.g),e.b=tr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?gt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ht]:{primaries:t,whitePoint:r,transfer:gt,toXYZ:wn,fromXYZ:Tn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:mt},outputColorSpaceConfig:{drawingBufferColorSpace:mt}},[mt]:{primaries:t,whitePoint:r,transfer:_t,toXYZ:wn,fromXYZ:Tn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:mt}}}),e}();function er(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function tr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var nr,rr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{nr===void 0&&(nr=Tt(`canvas`)),nr.width=e.width,nr.height=e.height;let t=nr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=nr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Tt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=er(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(er(t[e]/255)*255):t[e]=er(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ir=0,ar=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ir++}),this.uuid=fn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(or(r[t].image)):e.push(or(r[t]))}else e=or(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function or(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?rr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var sr=0,cr=new U,lr=class e extends sn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=i,a=i,o=l,s=d,c=D,u=f,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sr++}),this.uuid=fn(),this.name=``,this.source=new ar(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=o,this.minFilter=s,this.anisotropy=p,this.format=c,this.internalFormat=null,this.type=u,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cr).x}get height(){return this.source.getSize(cr).y}get depth(){return this.source.getSize(cr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case r:e.x-=Math.floor(e.x);break;case i:e.x=e.x<0?0:1;break;case a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case r:e.y-=Math.floor(e.y);break;case i:e.y=e.y<0?0:1;break;case a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};lr.DEFAULT_IMAGE=null,lr.DEFAULT_MAPPING=300,lr.DEFAULT_ANISOTROPY=1;var ur=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=V(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this.w=V(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this.w=V(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dr=class extends sn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:l,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ur(0,0,e,t),this.scissorTest=!1,this.viewport=new ur(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new lr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:l,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ar(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},fr=class extends dr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},pr=class extends lr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=o,this.minFilter=o,this.wrapR=i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},mr=class extends lr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=o,this.minFilter=o,this.wrapR=i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},G=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/hr.setFromMatrixColumn(e,0).length(),i=1/hr.setFromMatrixColumn(e,1).length(),a=1/hr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_r,e,vr)}lookAt(e,t,n){let r=this.elements;return xr.subVectors(e,t),xr.lengthSq()===0&&(xr.z=1),xr.normalize(),yr.crossVectors(n,xr),yr.lengthSq()===0&&(Math.abs(n.z)===1?xr.x+=1e-4:xr.z+=1e-4,xr.normalize(),yr.crossVectors(n,xr)),yr.normalize(),br.crossVectors(xr,yr),r[0]=yr.x,r[4]=br.x,r[8]=xr.x,r[1]=yr.y,r[5]=br.y,r[9]=xr.y,r[2]=yr.z,r[6]=br.z,r[10]=xr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],M=r[3],N=r[7],P=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*ee+c*P,i[12]=a*w+o*O+s*j+c*F,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*ee+f*P,i[13]=l*w+u*O+d*j+f*F,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*ee+g*P,i[14]=p*w+m*O+h*j+g*F,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*ee+b*P,i[15]=_*w+v*O+y*j+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=hr.set(r[0],r[1],r[2]).length(),o=hr.set(r[4],r[5],r[6]).length(),s=hr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),gr.copy(this);let c=1/a,l=1/o,u=1/s;return gr.elements[0]*=c,gr.elements[1]*=c,gr.elements[2]*=c,gr.elements[4]*=l,gr.elements[5]*=l,gr.elements[6]*=l,gr.elements[8]*=u,gr.elements[9]*=u,gr.elements[10]*=u,t.setFromRotationMatrix(gr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=St,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=St,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},hr=new U,gr=new G,_r=new U(0,0,0),vr=new U(1,1,1),yr=new U,br=new U,xr=new U,Sr=new G,Cr=new bn,wr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(V(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-V(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(V(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-V(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(V(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-V(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cr.setFromEuler(this),this.setFromQuaternion(Cr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wr.DEFAULT_ORDER=`XYZ`;var Tr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Er=0,ei=new U,ti=new bn,ni=new G,ri=new U,ii=new U,ai=new U,oi=new bn,si=new U(1,0,0),ci=new U(0,1,0),li=new U(0,0,1),ui={type:`added`},di={type:`removed`},fi={type:`childadded`,child:null},pi={type:`childremoved`,child:null},mi=!0,hi=!0,gi=class e extends sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Er++}),this.uuid=fn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new wr,r=new bn,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new G},normalMatrix:{value:new W}}),this.matrix=new G,this.matrixWorld=new G,this.matrixAutoUpdate=mi,this.matrixWorldAutoUpdate=hi,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ti.setFromAxisAngle(e,t),this.quaternion.multiply(ti),this}rotateOnWorldAxis(e,t){return ti.setFromAxisAngle(e,t),this.quaternion.premultiply(ti),this}rotateX(e){return this.rotateOnAxis(si,e)}rotateY(e){return this.rotateOnAxis(ci,e)}rotateZ(e){return this.rotateOnAxis(li,e)}translateOnAxis(e,t){return ei.copy(e).applyQuaternion(this.quaternion),this.position.add(ei.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(si,e)}translateY(e){return this.translateOnAxis(ci,e)}translateZ(e){return this.translateOnAxis(li,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ri.copy(e):ri.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ii.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(ii,ri,this.up):ni.lookAt(ri,ii,this.up),this.quaternion.setFromRotationMatrix(ni),r&&(ni.extractRotation(r.matrixWorld),ti.setFromRotationMatrix(ni),this.quaternion.premultiply(ti.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(B(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ui),fi.child=e,this.dispatchEvent(fi),fi.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(di),pi.child=e,this.dispatchEvent(pi),pi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ui),fi.child=e,this.dispatchEvent(fi),fi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ii,e,ai),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ii,oi,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return rn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),mi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){rn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),mi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return rn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),hi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){rn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),hi=e}};gi.DEFAULT_UP=new U(0,1,0);var _i=class extends gi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},vi={type:`move`},yi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _i,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _i,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _i,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _i;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},bi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},xi={h:0,s:0,l:0},Si={h:0,s:0,l:0};function Ci(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,En.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=En.workingColorSpace){return this.r=e,this.g=t,this.b=n,En.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=En.workingColorSpace){if(e=pn(e,1),t=V(t,0,1),n=V(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Ci(i,r,e+1/3),this.g=Ci(i,r,e),this.b=Ci(i,r,e-1/3)}return En.colorSpaceToWorking(this,r),this}setStyle(e,t=mt){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mt){let n=bi[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}copyLinearToSRGB(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mt){return En.workingToColorSpace(wi.copy(this),e),Math.round(V(wi.r*255,0,255))*65536+Math.round(V(wi.g*255,0,255))*256+Math.round(V(wi.b*255,0,255))}getHexString(e=mt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=En.workingColorSpace){En.workingToColorSpace(wi.copy(this),t);let n=wi.r,r=wi.g,i=wi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=En.workingColorSpace){return En.workingToColorSpace(wi.copy(this),t),e.r=wi.r,e.g=wi.g,e.b=wi.b,e}getStyle(e=mt){En.workingToColorSpace(wi.copy(this),e);let t=wi.r,n=wi.g,r=wi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(xi),this.setHSL(xi.h+e,xi.s+t,xi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xi),e.getHSL(Si),xi.s===0&&(xi.h=Si.h),Si.s===0&&(Si.h=xi.h);let n=mn(xi.h,Si.h,t),r=mn(xi.s,Si.s,t),i=mn(xi.l,Si.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wi=new K;K.NAMES=bi;var Ti=class extends gi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wr,this.environmentIntensity=1,this.environmentRotation=new wr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ei=new U,ea=new U,ta=new U,na=new U,ra=new U,ia=new U,aa=new U,oa=new U,sa=new U,ca=new U,la=new ur,ua=new ur,da=new ur,fa=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ei.subVectors(e,t),r.cross(Ei);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ei.subVectors(r,t),ea.subVectors(n,t),ta.subVectors(e,t);let a=Ei.dot(Ei),o=Ei.dot(ea),s=Ei.dot(ta),c=ea.dot(ea),l=ea.dot(ta),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,na)!==null&&na.x>=0&&na.y>=0&&na.x+na.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,na)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,na.x),s.addScaledVector(a,na.y),s.addScaledVector(o,na.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return la.setScalar(0),ua.setScalar(0),da.setScalar(0),la.fromBufferAttribute(e,t),ua.fromBufferAttribute(e,n),da.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(la,i.x),a.addScaledVector(ua,i.y),a.addScaledVector(da,i.z),a}static isFrontFacing(e,t,n,r){return Ei.subVectors(n,t),ea.subVectors(e,t),Ei.cross(ea).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),ea.subVectors(this.a,this.b),Ei.cross(ea).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ra.subVectors(r,n),ia.subVectors(i,n),oa.subVectors(e,n);let s=ra.dot(oa),c=ia.dot(oa);if(s<=0&&c<=0)return t.copy(n);sa.subVectors(e,r);let l=ra.dot(sa),u=ia.dot(sa);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ra,a);ca.subVectors(e,i);let f=ra.dot(ca),p=ia.dot(ca);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ia,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return aa.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(aa,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ra,a).addScaledVector(ia,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pa=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ha.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ha.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ha.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ha):ha.fromBufferAttribute(r,t),ha.applyMatrix4(e.matrixWorld),this.expandByPoint(ha);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ga.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ga.copy(e.boundingBox)),ga.applyMatrix4(e.matrixWorld),this.union(ga)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ha),ha.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ca),wa.subVectors(this.max,Ca),_a.subVectors(e.a,Ca),va.subVectors(e.b,Ca),ya.subVectors(e.c,Ca),!to(eo,_a,va,ya,wa)))return!1;ba.subVectors(va,_a),xa.subVectors(ya,va),Sa.subVectors(_a,ya);let t=[0,-ba.z,ba.y,0,-xa.z,xa.y,0,-Sa.z,Sa.y,ba.z,0,-ba.x,xa.z,0,-xa.x,Sa.z,0,-Sa.x,-ba.y,ba.x,0,-xa.y,xa.x,0,-Sa.y,Sa.x,0];return to(t,_a,va,ya,wa)?(Ta.crossVectors(ba,xa),t=[Ta.x,Ta.y,Ta.z],to(t,_a,va,ya,wa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ha).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ha).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ma[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ma[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ma[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ma[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ma[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ma[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ma[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ma[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ma)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ma=[new U,new U,new U,new U,new U,new U,new U,new U],ha=new U,ga=new pa,_a=new U,va=new U,ya=new U,ba=new U,xa=new U,Sa=new U,Ca=new U,wa=new U,Ta=new U,Ea=new U,eo=[1,0,0,0,1,0,0,0,1];function to(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ea.fromArray(e,a);let o=i.x*Math.abs(Ea.x)+i.y*Math.abs(Ea.y)+i.z*Math.abs(Ea.z),s=t.dot(Ea),c=n.dot(Ea),l=r.dot(Ea);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var no=new U,ro=new H,io=0,ao=class extends sn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:io++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=yt,this.updateRanges=[],this.gpuType=v,this.version=0,this._normalizationScale=e===void 0?void 0:gn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ro.fromBufferAttribute(this,t),ro.applyMatrix3(e),this.setXY(t,ro.x,ro.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix3(e),this.setXYZ(t,no.x,no.y,no.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix4(e),this.setXYZ(t,no.x,no.y,no.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyNormalMatrix(e),this.setXYZ(t,no.x,no.y,no.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.transformDirection(e),this.setXYZ(t,no.x,no.y,no.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?_n(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?vn(e,this.array):Math.round(e*t)}},oo=class extends ao{constructor(e,t,n){super(new Uint16Array(e),t,n)}},so=class extends ao{constructor(e,t,n){super(new Uint32Array(e),t,n)}},q=class extends ao{constructor(e,t,n){super(new Float32Array(e),t,n)}},co=new pa,lo=new U,uo=new U,fo=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?co.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lo.subVectors(e,this.center);let t=lo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(lo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lo.copy(e.center).add(uo)),this.expandByPoint(lo.copy(e.center).sub(uo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},po=0,mo=new G,ho=new gi,go=new U,_o=new pa,vo=new pa,yo=new U,bo=new U,xo=new U,So=class e extends sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:po++}),this.uuid=fn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ct(e)?so:oo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mo.makeRotationFromQuaternion(e),this.applyMatrix4(mo),this}rotateX(e){return mo.makeRotationX(e),this.applyMatrix4(mo),this}rotateY(e){return mo.makeRotationY(e),this.applyMatrix4(mo),this}rotateZ(e){return mo.makeRotationZ(e),this.applyMatrix4(mo),this}translate(e,t,n){return mo.makeTranslation(e,t,n),this.applyMatrix4(mo),this}scale(e,t,n){return mo.makeScale(e,t,n),this.applyMatrix4(mo),this}lookAt(e){return ho.lookAt(e),ho.updateMatrix(),this.applyMatrix4(ho.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(go).negate(),this.translate(go.x,go.y,go.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new q(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];_o.setFromBufferAttribute(n),this.morphTargetsRelative?(bo.addVectors(this.boundingBox.min,_o.min),xo.addVectors(this.boundingBox.max,_o.max),this.boundingBox.expandByPoint(bo),this.boundingBox.expandByPoint(xo)):(this.boundingBox.expandByPoint(_o.min),this.boundingBox.expandByPoint(_o.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(_o.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vo.setFromBufferAttribute(n),this.morphTargetsRelative?(bo.addVectors(_o.min,vo.min),xo.addVectors(_o.max,vo.max),_o.expandByPoint(bo),_o.expandByPoint(xo)):(_o.expandByPoint(vo.min),_o.expandByPoint(vo.max))}_o.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)yo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(yo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)yo.fromBufferAttribute(a,t),o&&(go.fromBufferAttribute(e,t),yo.add(go)),r=Math.max(r,n.distanceToSquared(yo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ao(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ao(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yo.fromBufferAttribute(e,t),yo.normalize(),e.setXYZ(t,yo.x,yo.y,yo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ao(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Co=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=yt,this.updateRanges=[],this.version=0,this.uuid=fn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=wo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=wo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function wo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=fn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var To=new U,Eo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:gn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)To.fromBufferAttribute(this,t),To.applyMatrix4(e),this.setXYZ(t,To.x,To.y,To.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)To.fromBufferAttribute(this,t),To.applyNormalMatrix(e),this.setXYZ(t,To.x,To.y,To.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)To.fromBufferAttribute(this,t),To.transformDirection(e),this.setXYZ(t,To.x,To.y,To.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){tn(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ao(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){tn(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?_n(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?vn(e,this.data.array):Math.round(e*t)}},es=new U,ts=new U,ns=new W,rs=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=es.subVectors(n,t).cross(ts.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(es),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ns.getNormalMatrix(e),r=this.coplanarPoint(es).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},is=0,as=class extends sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:is++}),this.uuid=fn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vt,this.stencilZFail=vt,this.stencilZPass=vt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new K().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new rs().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},os=new U,ss=new U,cs=new U,ls=new U,us=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,os)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=os.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(os.copy(this.origin).addScaledVector(this.direction,t),os.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ss.copy(e).add(t).multiplyScalar(.5),cs.copy(t).sub(e).normalize(),ls.copy(this.origin).sub(ss);let i=e.distanceTo(t)*.5,a=-this.direction.dot(cs),o=ls.dot(this.direction),s=-ls.dot(cs),c=ls.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ss).addScaledVector(cs,d),f}intersectSphere(e,t){if(e.radius<0)return null;os.subVectors(e.center,this.origin);let n=os.dot(this.direction),r=os.dot(os)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,os)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let N=S/w,P=C/w,F=1/w,te=T-N*D,ne=E-P*D,re=O-N*A,ie=k-P*A,ae=ee-N*M,oe=j-P*M,se=ae*ie-oe*re,ce=te*oe-ne*ae,le=re*ne-ie*te;if(r){if(se<0||ce<0||le<0)return null}else if((se<0||ce<0||le<0)&&(se>0||ce>0||le>0))return null;let ue=se+ce+le;if(ue===0)return null;let de=F*(se*D+ce*A+le*M);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ds=class extends as{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fs=new G,ps=new us,ms=new fo,hs=new U,gs=new U,_s=new U,vs=new U,ys=new U,bs=new U,xs=new U,Ss=new H,Cs=new H,ws=new H,Ts=new ur,Es=new ur,ec=new U,tc=new U,nc=class extends gi{constructor(e=new So,t=new ds){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Es.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(Ts.fromBufferAttribute(a[e],t),o?Es.addScaledVector(Ts,r):Es.addScaledVector(Ts.sub(n),r))}n.add(Es)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ms.copy(n.boundingSphere),ms.applyMatrix4(i),ps.copy(e.ray).recast(e.near),ms.containsPoint(ps.origin)===!1&&(ps.intersectSphere(ms,hs)===null||ps.origin.distanceToSquared(hs)>(e.far-e.near)**2)||(fs.copy(i).invert(),ps.copy(e.ray).applyMatrix4(fs),(n.boundingBox===null||ps.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ps)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ic(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ic(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ic(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ic(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function rc(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;tc.copy(s),tc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(tc);return c<n.near||c>n.far?null:{distance:c,point:tc.clone(),object:e}}function ic(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,gs),e.getVertexAttribute(`position`,c,_s),e.getVertexAttribute(`position`,l,vs);let u=rc(e,t,n,r,gs,_s,vs,ec);if(u){let t=new U;fa.getBarycoord(ec,gs,_s,vs,t),i&&(e.getVertexAttribute(`uv`,s,Ss),e.getVertexAttribute(`uv`,c,Cs),e.getVertexAttribute(`uv`,l,ws),u.uv=new H().addScaledVector(Ss,t.x).addScaledVector(Cs,t.y).addScaledVector(ws,t.z)),a&&(e.getVertexAttribute(`uv1`,s,Ss),e.getVertexAttribute(`uv1`,c,Cs),e.getVertexAttribute(`uv1`,l,ws),u.uv1=new H().addScaledVector(Ss,t.x).addScaledVector(Cs,t.y).addScaledVector(ws,t.z)),o&&(e.getVertexAttribute(`normal`,s,ys),e.getVertexAttribute(`normal`,c,bs),e.getVertexAttribute(`normal`,l,xs),u.normal=new U().addScaledVector(ys,t.x).addScaledVector(bs,t.y).addScaledVector(xs,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new U,materialIndex:0};fa.getNormal(gs,_s,vs,n.normal),u.face=n,u.barycoord=t}return u}var ac=new ur,oc=new ur,sc=new ur,cc=new ur,lc=new ur,uc=new U,dc=new fo,fc=new G,pc=new us,mc=class extends nc{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=n,this.bindMatrix=new G,this.bindMatrixInverse=new G,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new pa),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,uc),this.boundingBox.expandByPoint(uc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fo),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,uc),this.boundingSphere.expandByPoint(uc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dc.copy(this.boundingSphere),dc.applyMatrix4(r),e.ray.intersectsSphere(dc)!==!1&&(fc.copy(r).invert(),pc.copy(e.ray).applyMatrix4(fc),this.boundingBox===null||pc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,pc))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(lc.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,lc),n.x=lc.x,n.y=lc.y,n.z=lc.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ur,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():z(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;oc.fromBufferAttribute(r.attributes.skinIndex,e),sc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(ac.copy(t),t.set(0,0,0,0)):(ac.set(t.x,t.y,t.z,1),t.set(0,0,0)),ac.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=sc.getComponent(e);if(r!==0){let i=oc.getComponent(e);cc.copy(ac).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(cc,r)}}return t.isVector4&&(t.w=ac.w),t.applyMatrix4(this.bindMatrixInverse)}},hc=class extends gi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},gc=class extends lr{constructor(e=null,t=1,n=1,r,i,a,s,c,l=o,u=o,d,f){super(null,a,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_c=new G,vc=new G,yc=class e{constructor(e=[],t=[]){this.uuid=fn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){z(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new G)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new G;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:vc;_c.multiplyMatrices(i,t[r]),_c.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new gc(t,e,e,D,v);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(z(`Skeleton: No bone found with UUID:`,r),i=new hc),this.bones.push(i),this.boneInverses.push(new G().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},bc=class extends ao{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xc=new G,Sc=new G,Cc=[],wc=new pa,Tc=new G,Ec=new nc,el=new fo,tl=class extends nc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Tc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xc),wc.copy(e.boundingBox).applyMatrix4(xc),this.boundingBox.union(wc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,xc),el.copy(e.boundingSphere).applyMatrix4(xc),this.boundingSphere.union(el)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ec.geometry=this.geometry,Ec.material=this.material,Ec.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),el.copy(this.boundingSphere),el.applyMatrix4(n),e.ray.intersectsSphere(el)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,xc),Sc.multiplyMatrices(n,xc),Ec.matrixWorld=Sc,Ec.raycast(e,Cc);for(let e=0,n=Cc.length;e<n;e++){let n=Cc[e];n.instanceId=i,n.object=this,t.push(n)}Cc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new bc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new gc(new Float32Array(r*this.count),r,this.count,A,v));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},nl=new fo,rl=new H(.5,.5),il=new U,al=class{constructor(e=new rs,t=new rs,n=new rs,r=new rs,i=new rs,a=new rs){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=St,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),nl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nl)}intersectsSprite(e){return nl.center.set(0,0,0),nl.radius=.7071067811865476+rl.distanceTo(e.center),nl.applyMatrix4(e.matrixWorld),this.intersectsSphere(nl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(il.x=r.normal.x>0?e.max.x:e.min.x,il.y=r.normal.y>0?e.max.y:e.min.y,il.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(il)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ol=new G,sl=class e{constructor(){this.coordinateSystem=St,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ol.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new al),n[e].setFromProjectionMatrix(ol,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new al),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},cl=class extends as{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ll=new U,ul=new U,dl=new G,fl=new us,pl=new fo,ml=new U,hl=new U,gl=class extends gi{constructor(e=new So,t=new cl){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)ll.fromBufferAttribute(t,e-1),ul.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=ll.distanceTo(ul);e.setAttribute(`lineDistance`,new q(n,1))}else z(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pl.copy(n.boundingSphere),pl.applyMatrix4(r),pl.radius+=i,e.ray.intersectsSphere(pl)===!1)return;dl.copy(r).invert(),fl.copy(e.ray).applyMatrix4(dl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=_l(this,e,fl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=_l(this,e,fl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=_l(this,e,fl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=_l(this,e,fl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function _l(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(ll.fromBufferAttribute(s,i),ul.fromBufferAttribute(s,a),n.distanceSqToSegment(ll,ul,ml,hl)>r)return;ml.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(ml);if(!(c<t.near||c>t.far))return{distance:c,point:hl.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var vl=new U,yl=new U,bl=class extends gl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)vl.fromBufferAttribute(t,e),yl.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+vl.distanceTo(yl);e.setAttribute(`lineDistance`,new q(n,1))}else z(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},xl=class extends gl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},Sl=class extends as{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new K(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cl=new G,wl=new us,Tl=new fo,El=new U,eu=class extends gi{constructor(e=new So,t=new Sl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tl.copy(n.boundingSphere),Tl.applyMatrix4(r),Tl.radius+=i,e.ray.intersectsSphere(Tl)===!1)return;Cl.copy(r).invert(),wl.copy(e.ray).applyMatrix4(Cl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);El.fromBufferAttribute(l,n),tu(El,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)El.fromBufferAttribute(l,a),tu(El,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function tu(e,t,n,r,i,a,o){let s=wl.distanceSqToPoint(e);if(s<n){let n=new U;wl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var nu=class extends lr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ru=class extends lr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},iu=class extends lr{constructor(e,t,n=_,r,i,a,s=o,c=o,l,u=O,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,a,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ar(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},au=class extends iu{constructor(e,t=_,n=301,r,i,a=o,s=o,c,l=O){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,a,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ou=class extends lr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},su=class e extends So{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new q(c,3)),this.setAttribute(`normal`,new q(l,3)),this.setAttribute(`uv`,new q(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},cu=class e extends So{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new U,g=new U;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new q(o,3)),this.setAttribute(`normal`,new q(s,3)),this.setAttribute(`uv`,new q(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},lu=class e extends So{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new H;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new q(a,3)),this.setAttribute(`normal`,new q(o,3)),this.setAttribute(`uv`,new q(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},uu=class e extends So{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new q(u,3)),this.setAttribute(`normal`,new q(d,3)),this.setAttribute(`uv`,new q(f,2));function _(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},du=class e extends uu{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fu=class e extends So{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new q(i,3)),this.setAttribute(`normal`,new q(i.slice(),3)),this.setAttribute(`uv`,new q(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new U,t=new U,n=new U,r=new U,o=new H,s=new H,c=new H;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},pu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){z(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new H:new U);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new G;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(V(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(V(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},mu=class extends pu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new H){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hu=class extends mu{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function gu(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var _u=new U,vu=new U,yu=new gu,bu=new gu,xu=new gu,Su=class extends pu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(vu.subVectors(r[0],r[1]).add(r[0]),c=vu);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(_u.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=_u),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),yu.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),bu.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),xu.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(yu.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),bu.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),xu.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(yu.calc(s),bu.calc(s),xu.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Cu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function wu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function Tu(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var Eu=class extends pu{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Tu(e,r.x,i.x,a.x,o.x),Tu(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ed=class extends pu{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Tu(e,r.x,i.x,a.x,o.x),Tu(e,r.y,i.y,a.y,o.y),Tu(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},td=class extends pu{constructor(e=new H,t=new H){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nd=class extends pu{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rd=class extends pu{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(wu(e,r.x,i.x,a.x),wu(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},id=class extends pu{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(wu(e,r.x,i.x,a.x),wu(e,r.y,i.y,a.y),wu(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ad=class extends pu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new H){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Cu(o,s.x,c.x,l.x,u.x),Cu(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this}},od=Object.freeze({__proto__:null,ArcCurve:hu,CatmullRomCurve3:Su,CubicBezierCurve:Eu,CubicBezierCurve3:ed,EllipseCurve:mu,LineCurve:td,LineCurve3:nd,QuadraticBezierCurve:rd,QuadraticBezierCurve3:id,SplineCurve:ad}),sd=class extends pu{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new od[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new od[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},cd=class extends sd{constructor(e){super(),this.type=`Path`,this.currentPoint=new H,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new td(this.currentPoint.clone(),new H(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new rd(this.currentPoint.clone(),new H(e,t),new H(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Eu(this.currentPoint.clone(),new H(e,t),new H(n,r),new H(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new ad([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new mu(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ld=class extends cd{constructor(e){super(e),this.uuid=fn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new cd().fromJSON(n))}return this}};function ud(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=dd(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=vd(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return pd(a,o,n,s,c,l,0),o}function dd(e,t,n,r,i){let a;if(i===gf(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=pf(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=pf(i/r|0,e[i],e[i+1],a);return a&&af(a,a.next)&&(mf(a),a=a.next),a}function fd(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(af(n,n.next)||rf(n.prev,n,n.next)===0)){if(mf(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function pd(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Cd(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?hd(e,r,i,a):md(e))t.push(c.i,e.i,l.i),mf(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=gd(fd(e),t),pd(e,t,n,r,i,a,2)):o===2&&_d(e,t,n,r,i,a):pd(fd(e),t,n,r,i,a,1);break}}}function md(e){let t=e.prev,n=e,r=e.next;if(rf(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&tf(i,s,a,c,o,l,m.x,m.y)&&rf(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function hd(e,t,n,r){let i=e.prev,a=e,o=e.next;if(rf(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Td(p,m,t,n,r),v=Td(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&tf(s,u,c,d,l,f,y.x,y.y)&&rf(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&tf(s,u,c,d,l,f,b.x,b.y)&&rf(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&tf(s,u,c,d,l,f,y.x,y.y)&&rf(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&tf(s,u,c,d,l,f,b.x,b.y)&&rf(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function gd(e,t){let n=e;do{let r=n.prev,i=n.next.next;!af(r,i)&&of(r,n,n.next,i)&&uf(r,i)&&uf(i,r)&&(t.push(r.i,n.i,i.i),mf(n),mf(n.next),n=e=i),n=n.next}while(n!==e);return fd(n)}function _d(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&nf(o,e)){let s=ff(o,e);o=fd(o,o.next),s=fd(s,s.next),pd(o,t,n,r,i,a,0),pd(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function vd(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=dd(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Ed(o))}i.sort(yd);for(let e=0;e<i.length;e++)n=bd(i[e],n);return n}function yd(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function bd(e,t){let n=xd(e,t);if(!n)return t;let r=ff(n,e);return fd(r,r.next),fd(n,n.next)}function xd(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(af(e,n))return n;do{if(af(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&ef(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);uf(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Sd(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Sd(e,t){return rf(e.prev,e,t.prev)<0&&rf(t.next,e,e.next)<0}function Cd(e,t,n,r){let i=e;do i.z===0&&(i.z=Td(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,wd(i)}function wd(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Td(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Ed(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function ef(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function tf(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&ef(e,t,n,r,i,a,o,s)}function nf(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!lf(e,t)&&(uf(e,t)&&uf(t,e)&&df(e,t)&&(rf(e.prev,e,t.prev)||rf(e,t.prev,t))||af(e,t)&&rf(e.prev,e,e.next)>0&&rf(t.prev,t,t.next)>0)}function rf(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function af(e,t){return e.x===t.x&&e.y===t.y}function of(e,t,n,r){let i=cf(rf(e,t,n)),a=cf(rf(e,t,r)),o=cf(rf(n,r,e)),s=cf(rf(n,r,t));return!!(i!==a&&o!==s||i===0&&sf(e,n,t)||a===0&&sf(e,r,t)||o===0&&sf(n,e,r)||s===0&&sf(n,t,r))}function sf(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function cf(e){return e>0?1:e<0?-1:0}function lf(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&of(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function uf(e,t){return rf(e.prev,e,e.next)<0?rf(e,t,e.next)>=0&&rf(e,e.prev,t)>=0:rf(e,t,e.prev)<0||rf(e,e.next,t)<0}function df(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function ff(e,t){let n=hf(e.i,e.x,e.y),r=hf(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function pf(e,t,n,r){let i=hf(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function mf(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function hf(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function gf(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var _f=class{static triangulate(e,t,n=2){return ud(e,t,n)}},vf=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];yf(e),bf(n,e);let a=e.length;t.forEach(yf);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,bf(n,t[e]);let o=_f.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function yf(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function bf(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var xf=class e extends So{constructor(e=new ld([new H(.5,.5),new H(-.5,.5),new H(-.5,-.5),new H(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new q(r,3)),this.setAttribute(`uv`,new q(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Sf:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new U,b=new U,x=new U}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;vf.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];vf.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||B(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new H(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new H(r/a,i/a)}let ee=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ee[e]=A(D[e],D[n],D[r]);let j=[],M,N=ee.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);j.push(M),N=N.concat(M)}let P;if(p===0)P=vf.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],ee[t],a);re(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=j[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);re(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}P=vf.triangulateShape(e,t)}let F=P.length,te=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],N[e],te):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),re(x.x,x.y,x.z)):re(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],N[t],te):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),re(x.x,x.y,x.z)):re(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],ee[e],r);re(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=j[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?re(i.x,i.y+g[s-1].y,g[s-1].x+n):re(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<F;e++){let n=P[e];ie(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<F;e++){let n=P[e];ie(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<F;e++){let t=P[e];ie(t[2],t[1],t[0])}for(let e=0;e<F;e++){let t=P[e];ie(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ne(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ne(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ne(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ae(t+r+n,t+i+n,t+i+a,t+r+a)}}}function re(e,t,n){a.push(e),a.push(t),a.push(n)}function ie(e,t,i){oe(e),oe(t),oe(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);se(o[0]),se(o[1]),se(o[2])}function ae(e,t,i,a){oe(e),oe(t),oe(a),oe(t),oe(i),oe(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);se(s[0]),se(s[1]),se(s[3]),se(s[1]),se(s[2]),se(s[3])}function oe(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function se(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Cf(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new od[i.type]().fromJSON(i)),new e(r,t.options)}},Sf={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new H(a,o),new H(s,c),new H(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new H(o,1-c),new H(l,1-d),new H(f,1-m),new H(h,1-_)]:[new H(s,1-c),new H(u,1-d),new H(p,1-m),new H(g,1-_)]}};function Cf(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var wf=class e extends fu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Tf=class e extends So{constructor(e=[new H(0,-.5),new H(.5,0),new H(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=V(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new U,d=new H,f=new U,p=new U,m=new U,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new q(a,3)),this.setAttribute(`uv`,new q(o,2)),this.setAttribute(`normal`,new q(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Ef=class e extends fu{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ep=class e extends So{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new q(p,3)),this.setAttribute(`normal`,new q(m,3)),this.setAttribute(`uv`,new q(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},tp=class e extends So{constructor(e=new ld([new H(0,.5),new H(-.5,-.5),new H(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new q(r,3)),this.setAttribute(`normal`,new q(i,3)),this.setAttribute(`uv`,new q(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;vf.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];vf.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=vf.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return np(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function np(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var rp=class e extends So{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new q(p,3)),this.setAttribute(`normal`,new q(m,3)),this.setAttribute(`uv`,new q(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ip=class e extends So{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new U,f=new U,p=new U;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new q(c,3)),this.setAttribute(`normal`,new q(l,3)),this.setAttribute(`uv`,new q(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},ap=class e extends So{constructor(e=new id(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,s=new U,c=new H,l=new U,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new q(u,3)),this.setAttribute(`normal`,new q(d,3)),this.setAttribute(`uv`,new q(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new od[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function op(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(cp(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(cp(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function sp(e){let t={};for(let n=0;n<e.length;n++){let r=op(e[n]);for(let e in r)t[e]=r[e]}return t}function cp(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function lp(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function up(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:En.workingColorSpace}var dp={clone:op,merge:sp},fp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mp=class extends as{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fp,this.fragmentShader=pp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=op(e.uniforms),this.uniformsGroups=lp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new K().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ur().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new G().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},hp=class extends mp{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},gp=class extends as{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new K(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_p=class extends gp{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new H(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new K(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new K(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new K(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return V(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return rn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){rn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},vp=class extends as{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=pt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yp=class extends as{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function bp(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function xp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function Sp(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function Cp(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function wp(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var Tp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Ep=class extends Tp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ut,endingEnd:ut}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case R:i=e,o=2*t-n;break;case dt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case R:a=e,s=2*n-t;break;case dt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},em=class extends Tp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},tm=class extends Tp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},nm=class extends Tp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=am(n,t,g,y,r);i[p]=rm(x,o,_,b,m)}return i}};function rm(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function im(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function am(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=rm(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=im(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var om=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=bp(t,this.TimeBufferType),this.values=bp(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:bp(e.times,Array),values:bp(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),xp(e.settings)&&(n.settings={inTangents:bp(e.settings.inTangents,Array),outTangents:bp(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new tm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new em(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ep(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new nm(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case st:t=this.InterpolantFactoryMethodDiscrete;break;case ct:t=this.InterpolantFactoryMethodLinear;break;case lt:t=this.InterpolantFactoryMethodSmooth;break;case L:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return st;case this.InterpolantFactoryMethodLinear:return ct;case this.InterpolantFactoryMethodSmooth:return lt;case this.InterpolantFactoryMethodBezier:return L}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;xp(this.settings)&&(sm(this.settings.inTangents,e),sm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;xp(this.settings)&&(cm(this.settings.inTangents,e),cm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&wt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===lt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,xp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function sm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function cm(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}om.prototype.ValueTypeName=``,om.prototype.TimeBufferType=Float32Array,om.prototype.ValueBufferType=Float32Array,om.prototype.DefaultInterpolation=ct;var lm=class extends om{constructor(e,t,n){super(e,t,n)}};lm.prototype.ValueTypeName=`bool`,lm.prototype.ValueBufferType=Array,lm.prototype.DefaultInterpolation=st,lm.prototype.InterpolantFactoryMethodLinear=void 0,lm.prototype.InterpolantFactoryMethodSmooth=void 0;var um=class extends om{constructor(e,t,n,r){super(e,t,n,r)}};um.prototype.ValueTypeName=`color`;var dm=class extends om{constructor(e,t,n,r){super(e,t,n,r)}};dm.prototype.ValueTypeName=`number`;var fm=class extends Tp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)bn.slerpFlat(i,0,a,c-o,a,c,s);return i}},pm=class extends om{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new fm(this.times,this.values,this.getValueSize(),e)}};pm.prototype.ValueTypeName=`quaternion`,pm.prototype.InterpolantFactoryMethodSmooth=void 0;var mm=class extends om{constructor(e,t,n){super(e,t,n)}};mm.prototype.ValueTypeName=`string`,mm.prototype.ValueBufferType=Array,mm.prototype.DefaultInterpolation=st,mm.prototype.InterpolantFactoryMethodLinear=void 0,mm.prototype.InterpolantFactoryMethodSmooth=void 0;var hm=class extends om{constructor(e,t,n,r){super(e,t,n,r)}};hm.prototype.ValueTypeName=`vector`;var gm=class{constructor(e=``,t=-1,n=[],r=ft){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=fn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(vm(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(om.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=Sp(o);o=Cp(o,1,c),s=Cp(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new dm(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function _m(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return dm;case`vector`:case`vector2`:case`vector3`:case`vector4`:return hm;case`color`:return um;case`quaternion`:return pm;case`bool`:case`boolean`:return lm;case`string`:return mm}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function vm(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=_m(e.type),n;if(e.times===void 0){let t=[],n=[];wp(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),xp(e.settings)&&(n.settings={inTangents:bp(e.settings.inTangents,Float32Array),outTangents:bp(e.settings.outTangents,Float32Array)}),n}var ym={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(bm(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!bm(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function bm(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var xm=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},Sm=class{constructor(e){this.manager=e===void 0?xm:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Sm.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Cm={},wm=class extends Error{constructor(e,t){super(e),this.response=t}},Tm=class extends Sm{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=ym.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(Cm[e]!==void 0){Cm[e].push({onLoad:t,onProgress:n,onError:r});return}Cm[e]=[],Cm[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&z(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=Cm[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new wm(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{ym.add(`file:${e}`,t);let n=Cm[e];delete Cm[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=Cm[e];if(n===void 0)throw this.manager.itemError(e),t;delete Cm[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Em=new WeakMap,eh=class extends Sm{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=ym.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Em.get(a);e===void 0&&(e=[],Em.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=Tt(`img`);function s(){l(),t&&t(this);let n=Em.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Em.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),ym.remove(`image:${e}`);let n=Em.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Em.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ym.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},th=class extends Sm{constructor(e){super(e)}load(e,t,n,r){let i=new lr,a=new eh(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},nh=class extends gi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new K(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},rh=new G,ih=new U,ah=new U,oh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=f,this.map=null,this.mapPass=null,this.matrix=new G,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new al,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new ur(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ih.setFromMatrixPosition(e.matrixWorld),t.position.copy(ih),ah.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ah),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){rh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(rh,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(rh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},sh=new U,ch=new bn,lh=new U,uh=class extends gi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new G,this.projectionMatrix=new G,this.projectionMatrixInverse=new G,this.coordinateSystem=St,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(sh,ch,lh),lh.x===1&&lh.y===1&&lh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sh,ch,lh.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(sh,ch,lh),lh.x===1&&lh.y===1&&lh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sh,ch,lh.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},dh=new U,fh=new H,ph=new H,mh=class extends uh{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=dn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(un*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dn*2*Math.atan(Math.tan(un*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){dh.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(dh.x,dh.y).multiplyScalar(-e/dh.z),dh.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(dh.x,dh.y).multiplyScalar(-e/dh.z)}getViewSize(e,t){return this.getViewBounds(e,fh,ph),t.subVectors(ph,fh)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(un*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hh=class extends oh{constructor(){super(new mh(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=dn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},gh=class extends nh{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(gi.DEFAULT_UP),this.updateMatrix(),this.target=new gi,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new hh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},_h=class extends oh{constructor(){super(new mh(90,1,.5,500)),this.isPointLightShadow=!0}},vh=class extends nh{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new _h}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},yh=class extends uh{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bh=class extends oh{constructor(){super(new yh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xh=class extends nh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(gi.DEFAULT_UP),this.updateMatrix(),this.target=new gi,this.shadow=new bh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Sh=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ch=new WeakMap,wh=class extends Sm{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&z(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&z(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=ym.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{Ch.has(a)===!0?(r&&r(Ch.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return ym.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),Ch.set(s,t),ym.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});ym.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Th=-90,Eh=1,eg=class extends gi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new mh(Th,Eh,e,t);r.layers=this.layers,this.add(r);let i=new mh(Th,Eh,e,t);i.layers=this.layers,this.add(i);let a=new mh(Th,Eh,e,t);a.layers=this.layers,this.add(a);let o=new mh(Th,Eh,e,t);o.layers=this.layers,this.add(o);let s=new mh(Th,Eh,e,t);s.layers=this.layers,this.add(s);let c=new mh(Th,Eh,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},tg=class extends mh{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ng=RegExp(`[\\[\\]\\.:\\/]`,`g`),rg=`[^\\[\\]\\.:\\/]`,ig=`((?:WC+[\\/:])*)`.replace(`WC`,rg),ag=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,rg),og=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,rg),sg=RegExp(`^`+ig+`([^\\[\\]:\\/]+)?`+ag+og+`$`),cg=[`material`,`materials`,`bones`,`map`],lg=[`__proto__`,`constructor`,`prototype`],ug=class{constructor(e,t,n){let r=n||dg.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},dg=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ng,``)}static parseTrackName(e){let t=sg.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);cg.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(lg.includes(r)||lg.includes(n.objectIndex)||lg.includes(i)||lg.includes(a)){B(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){B(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dg.Composite=ug,dg.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},dg.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},dg.prototype.GetterByBindingType=[dg.prototype._getValue_direct,dg.prototype._getValue_array,dg.prototype._getValue_arrayElement,dg.prototype._getValue_toArray],dg.prototype.SetterByBindingTypeAndVersioning=[[dg.prototype._setValue_direct,dg.prototype._setValue_direct_setNeedsUpdate,dg.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dg.prototype._setValue_array,dg.prototype._setValue_array_setNeedsUpdate,dg.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dg.prototype._setValue_arrayElement,dg.prototype._setValue_arrayElement_setNeedsUpdate,dg.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dg.prototype._setValue_fromArray,dg.prototype._setValue_fromArray_setNeedsUpdate,dg.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fg=new G,pg=class{constructor(e,t,n=0,r=1/0){this.ray=new us(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Tr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):B(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return fg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fg),this}intersectObject(e,t=!0,n=[]){return hg(e,this,n,t),n.sort(mg),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)hg(e[r],this,n,t);return n.sort(mg),n}};function mg(e,t){return e.distance-t.distance}function hg(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)hg(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function gg(e,t,n,r){let i=_g(r);switch(n){case T:return e*t;case A:case ee:return e*t/i.components*i.byteLength;case j:case M:return e*t*2/i.components*i.byteLength;case E:return e*t*3/i.components*i.byteLength;case D:case N:return e*t*4/i.components*i.byteLength;case P:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case te:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ie:case oe:return Math.max(e,16)*Math.max(t,8)/4;case re:case ae:return Math.max(e,8)*Math.max(t,8)/2;case se:case ce:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case le:case fe:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case et:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case tt:case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ot:case I:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function _g(e){switch(e){case f:case p:return{byteLength:1,components:1};case h:case m:case y:return{byteLength:2,components:1};case b:case x:return{byteLength:2,components:4};case _:case g:case v:return{byteLength:4,components:1};case C:case w:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function vg(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function yg(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var bg={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},xg=class extends fr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new nu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new su(5,5,5),i=new mp({name:`CubemapFromEquirect`,uniforms:op(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new nc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=l),new eg(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Sg=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new eg(1,10,null),this._boxMesh=new nc(new su(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Cg(e,t,n){return new xg(e,{minFilter:d,generateMipmaps:t,type:y,colorSpace:ht,depthBuffer:n})}function wg(e,t,n){return new mp({name:e,uniforms:t,vertexShader:bg.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Tg(e){return wg(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Eg(e){return wg(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var e_=256,t_=256,n_=512,r_=class{constructor(e){this._cubeMapGenerator=new Sg(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(hn(6/i),16),e_),o=Math.min(2*a,t_),s=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Cg(a,!1,!1),n.texture.minFilter=l);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=i_());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(hn(n),t_),n_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Cg(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function i_(){return wg(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var J={common:{diffuse:{value:new K(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new K(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new K(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},a_={basic:{uniforms:sp([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:bg.meshbasic_vert,fragmentShader:bg.meshbasic_frag},lambert:{uniforms:sp([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:bg.meshlambert_vert,fragmentShader:bg.meshlambert_frag},phong:{uniforms:sp([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:bg.meshphong_vert,fragmentShader:bg.meshphong_frag},standard:{uniforms:sp([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bg.meshphysical_vert,fragmentShader:bg.meshphysical_frag},toon:{uniforms:sp([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new K(0)}}]),vertexShader:bg.meshtoon_vert,fragmentShader:bg.meshtoon_frag},matcap:{uniforms:sp([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:bg.meshmatcap_vert,fragmentShader:bg.meshmatcap_frag},points:{uniforms:sp([J.points,J.fog]),vertexShader:bg.points_vert,fragmentShader:bg.points_frag},dashed:{uniforms:sp([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bg.linedashed_vert,fragmentShader:bg.linedashed_frag},depth:{uniforms:sp([J.common,J.displacementmap]),vertexShader:bg.depth_vert,fragmentShader:bg.depth_frag},normal:{uniforms:sp([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:bg.meshnormal_vert,fragmentShader:bg.meshnormal_frag},sprite:{uniforms:sp([J.sprite,J.fog]),vertexShader:bg.sprite_vert,fragmentShader:bg.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bg.background_vert,fragmentShader:bg.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:bg.backgroundCube_vert,fragmentShader:bg.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bg.cube_vert,fragmentShader:bg.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bg.equirect_vert,fragmentShader:bg.equirect_frag},distance:{uniforms:sp([J.common,J.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bg.distance_vert,fragmentShader:bg.distance_frag},shadow:{uniforms:sp([J.lights,J.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:bg.shadow_vert,fragmentShader:bg.shadow_frag}};a_.physical={uniforms:sp([a_.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:bg.meshphysical_vert,fragmentShader:bg.meshphysical_frag};var o_={r:0,b:0,g:0},s_=new G,c_=new W;c_.set(-1,0,0,0,1,0,0,0,1);function l_(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new r_(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(o_,up(e)),n.buffers.color.setClear(o_.r,o_.g,o_.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new nc(new su(1,1,1),new mp({name:`BackgroundCubeMaterial`,uniforms:op(a_.backgroundCube.uniforms),vertexShader:a_.backgroundCube.vertexShader,fragmentShader:a_.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(s_.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(c_),l.material.toneMapped=En.getTransfer(i.colorSpace)!==_t,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new nc(new ep(2,2),new mp({name:`BackgroundMaterial`,uniforms:op(a_.background.uniforms),vertexShader:a_.background.vertexShader,fragmentShader:a_.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=En.getTransfer(i.colorSpace)!==_t,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function u_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function d_(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function f_(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(z(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function p_(e){let t=this,n=null,r=0,i=!1,a=!1,o=new rs,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var m_=256,h_=3,g_=20,__=256,v_=16,y_=3,b_=new U,x_=new K,S_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Sg(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=b_}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(x_));let h=new eg(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(m_,hn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?m_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Cg(e,!1,!1),n=Math.log2(e)-h_;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Cg(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=C_(),this._integrationMaterial=w_());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/v_);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-y_)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(__*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=T_());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function C_(){return wg(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${__}u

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
	`)}function w_(){return wg(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:v_}},`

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
	`)}function T_(){return wg(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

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
	`)}function E_(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new xg(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new S_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new S_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function e1(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&rn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function t1(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?so:oo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function n1(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function r1(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}}}function i1(e,t,n){let r=new WeakMap,i=new ur;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new pr(h,p,m,u);g.type=v,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new H(p,m)},r.set(o,d);function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function a1(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var o1={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function s1(e,t,n,r,i,a){let o=new fr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new So;u.setAttribute(`position`,new q([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new q([0,2,0,0,2,0],2));let d=new hp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new nc(u,d),p=new yh(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,b=[],x=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,x=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new fr(t,n,{type:y,depthBuffer:!1,stencilBuffer:!1}),c=new fr(t,n,{type:y,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new iu(t,n),a===!0&&(l.format=k,l.type=S)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<b.length;t++){let a=b[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},En.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=o1[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var c1=new lr,l1=new iu(1,1),u1=new au(1),d1=new pr,f1=new mr,p1=new nu,m1=[],h1=[],g1=new Float32Array(16),_1=new Float32Array(9),v1=new Float32Array(4);function y1(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=m1[i];if(a===void 0&&(a=new Float32Array(i),m1[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function b1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function x1(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function S1(e,t){let n=h1[t];n===void 0&&(n=new Int32Array(t),h1[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function C1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function w1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(b1(n,t))return;e.uniform2fv(this.addr,t),x1(n,t)}}function T1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(b1(n,t))return;e.uniform3fv(this.addr,t),x1(n,t)}}function E1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(b1(n,t))return;e.uniform4fv(this.addr,t),x1(n,t)}}function e0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(b1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),x1(n,t)}else{if(b1(n,r))return;v1.set(r),e.uniformMatrix2fv(this.addr,!1,v1),x1(n,r)}}function t0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(b1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),x1(n,t)}else{if(b1(n,r))return;_1.set(r),e.uniformMatrix3fv(this.addr,!1,_1),x1(n,r)}}function n0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(b1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),x1(n,t)}else{if(b1(n,r))return;g1.set(r),e.uniformMatrix4fv(this.addr,!1,g1),x1(n,r)}}function r0(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function i0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(b1(n,t))return;e.uniform2iv(this.addr,t),x1(n,t)}}function a0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(b1(n,t))return;e.uniform3iv(this.addr,t),x1(n,t)}}function o0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(b1(n,t))return;e.uniform4iv(this.addr,t),x1(n,t)}}function s0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function c0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(b1(n,t))return;e.uniform2uiv(this.addr,t),x1(n,t)}}function l0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(b1(n,t))return;e.uniform3uiv(this.addr,t),x1(n,t)}}function u0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(b1(n,t))return;e.uniform4uiv(this.addr,t),x1(n,t)}}function d0(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function f0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?d0(l1):c1,n.setTexture2D(t||a,i)}function p0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||f1,i)}function m0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?d0(u1):p1,n.setTextureCube(t||a,i)}function h0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||d1,i)}function g0(e){switch(e){case 5126:return C1;case 35664:return w1;case 35665:return T1;case 35666:return E1;case 35674:return e0;case 35675:return t0;case 35676:return n0;case 5124:case 35670:return r0;case 35667:case 35671:return i0;case 35668:case 35672:return a0;case 35669:case 35673:return o0;case 5125:return s0;case 36294:return c0;case 36295:return l0;case 36296:return u0;case 35678:case 36198:case 36298:case 36306:case 35682:return f0;case 35679:case 36299:case 36307:return p0;case 35680:case 36300:case 36308:case 36293:return m0;case 36289:case 36303:case 36311:case 36292:return h0}}function _0(e,t){e.uniform1fv(this.addr,t)}function v0(e,t){let n=y1(t,this.size,2);e.uniform2fv(this.addr,n)}function y0(e,t){let n=y1(t,this.size,3);e.uniform3fv(this.addr,n)}function b0(e,t){let n=y1(t,this.size,4);e.uniform4fv(this.addr,n)}function x0(e,t){let n=y1(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function S0(e,t){let n=y1(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function C0(e,t){let n=y1(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function w0(e,t){e.uniform1iv(this.addr,t)}function T0(e,t){e.uniform2iv(this.addr,t)}function E0(e,t){e.uniform3iv(this.addr,t)}function ev(e,t){e.uniform4iv(this.addr,t)}function tv(e,t){e.uniform1uiv(this.addr,t)}function nv(e,t){e.uniform2uiv(this.addr,t)}function rv(e,t){e.uniform3uiv(this.addr,t)}function iv(e,t){e.uniform4uiv(this.addr,t)}function av(e,t,n){let r=this.cache,i=t.length,a=S1(n,i),o;b1(r,a)||(e.uniform1iv(this.addr,a),x1(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?d0(l1):c1;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ov(e,t,n){let r=this.cache,i=t.length,a=S1(n,i);b1(r,a)||(e.uniform1iv(this.addr,a),x1(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||f1,a[e])}function sv(e,t,n){let r=this.cache,i=t.length,a=S1(n,i),o;b1(r,a)||(e.uniform1iv(this.addr,a),x1(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?d0(u1):p1;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function cv(e,t,n){let r=this.cache,i=t.length,a=S1(n,i);b1(r,a)||(e.uniform1iv(this.addr,a),x1(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||d1,a[e])}function lv(e){switch(e){case 5126:return _0;case 35664:return v0;case 35665:return y0;case 35666:return b0;case 35674:return x0;case 35675:return S0;case 35676:return C0;case 5124:case 35670:return w0;case 35667:case 35671:return T0;case 35668:case 35672:return E0;case 35669:case 35673:return ev;case 5125:return tv;case 36294:return nv;case 36295:return rv;case 36296:return iv;case 35678:case 36198:case 36298:case 36306:case 35682:return av;case 35679:case 36299:case 36307:return ov;case 35680:case 36300:case 36308:case 36293:return sv;case 36289:case 36303:case 36311:case 36292:return cv}}var uv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=g0(t.type)}},dv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lv(t.type)}},fv=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},pv=/(\w+)(\])?(\[|\.)?/g;function mv(e,t){e.seq.push(t),e.map[t.id]=t}function hv(e,t,n){let r=e.name,i=r.length;for(pv.lastIndex=0;;){let a=pv.exec(r),o=pv.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){mv(n,l===void 0?new uv(s,e,t):new dv(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new fv(s),mv(n,e)),n=e}}}var gv=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);hv(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function _v(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var vv=37297,yv=0;function bv(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var xv=new W;function Sv(e){En._getMatrix(xv,En.workingColorSpace,e);let t=`mat3( ${xv.elements.map(e=>e.toFixed(4))} )`;switch(En.getTransfer(e)){case gt:return[t,`LinearTransferOETF`];case _t:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Cv(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+bv(e.getShaderSource(t),r)}return i}var wv={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},Tv=new U;function Ev(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function ey(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ty(e){return e!==``}function ny(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ry(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var iy=/^[ \t]*#include +<([\w\d./]+)>/gm;function ay(e){return e.replace(iy,oy)}function oy(e,t){let n=bg[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ay(n)}var sy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cy(e){return e.replace(sy,ly)}function ly(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function uy(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var dy={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},fy={302:`ENVMAP_MODE_REFRACTION`},py={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function my(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return dy[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:fy[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:py[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ty).join(`
`),p=Ev(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ty).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ty).join(`
`)).length>0&&(g+=`
`)):(h=[uy(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ty).join(`
`),g=[uy(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:bg.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=wv[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,bg.colorspace_pars_fragment,function(e,t){let n=Sv(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(En.getLuminanceCoefficients(Tv),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Tv.x.toFixed(4)}, ${Tv.y.toFixed(4)}, ${Tv.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ty).join(`
`)),o=ay(o),o=ny(o,n),o=ry(o,n),s=ay(s),s=ny(s,n),s=ry(s,n),o=cy(o),s=cy(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=_v(i,i.VERTEX_SHADER,v),x=_v(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Cv(i,b,`vertex`),n=Cv(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new gv(i,m),w=ey(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,vv)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=yv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var hy=0,gy=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _y(e),t.set(e,n)),n}},_y=class{constructor(e){this.id=hy++,this.code=e,this.usedTimes=0}};function vy(e,t,n,r,i,a){let o=new Tr,s=new gy,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=a_[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let ee=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,te=!!x,ne=te&&x.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,et=_e&&!!i.sheenRoughnessMap,tt=!!i.specularMap,nt=!!i.specularColorMap,rt=!!i.specularIntensityMap,it=ve&&!!i.transmissionMap,at=ve&&!!i.thicknessMap,ot=!!i.gradientMap,I=!!i.alphaMap,st=i.alphaTest>0,ct=!!i.alphaHash,lt=!!i.extensions,L=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(L=e.toneMapping);let ut=ne?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,R={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:En.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:te,envMapMode:te&&x.mapping,envMapPMREM:ne,envMapMaxLod:ne?ut.length-1:null,envMapSize:ne?ut[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:et,specularMap:tt,specularColorMap:nt,specularIntensityMap:rt,transmission:ve,transmissionMap:it,thicknessMap:at,gradientMap:ot,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:I,alphaTest:st,alphaHash:ct,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(i.sheenRoughnessMap.channel),specularMapUv:tt&&p(i.specularMap.channel),specularColorMapUv:nt&&p(i.specularColorMap.channel),specularIntensityMapUv:rt&&p(i.specularIntensityMap.channel),transmissionMapUv:it&&p(i.transmissionMap.channel),thicknessMapUv:at&&p(i.thicknessMap.channel),alphaMapUv:I&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(oe||de),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||I),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:L,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&En.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&En.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:lt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(lt&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return R.vertexUv1s=c.has(1),R.vertexUv2s=c.has(2),R.vertexUv3s=c.has(3),c.clear(),R},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=a_[t];n=dp.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new my(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function yy(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function by(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function xy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Sy(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||by),r.length>1&&r.sort(t||xy),i.length>1&&i.sort(t||xy)}}}function Cy(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new Sy,e.set(t,[i])):n>=r.length?(i=new Sy,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function wy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new K};break;case`SpotLight`:n={position:new U,direction:new U,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}function Ty(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Ey=0;function e2(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function t2(e){let t=new wy,n=Ty(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,a=new G,o=new G;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(e2);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=Ey++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function n2(e){let t=new t2(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function r2(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new n2(e),t.set(n,[a])):r>=i.length?(a=new n2(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var i2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a2=`uniform sampler2D shadow_pass;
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
}`,o2=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],s2=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],c2=new G,l2=new U,u2=new U;function d2(e,t,n){let r=new al,i=new H,a=new H,s=new ur,c=new vp,u=new yp,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new mp({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:i2,fragmentShader:a2}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new So;g.setAttribute(`position`,new ao(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new nc(g,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,c){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){z(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let g=p.getFrameExtents();i.multiply(g),a.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(a.x=Math.floor(f/g.x),i.x=a.x*g.x,p.mapSize.x=a.x),i.y>f&&(a.y=Math.floor(f/g.y),i.y=a.y*g.y,p.mapSize.y=a.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new fr(i.x,i.y,{format:j,type:y,minFilter:l,magFilter:l,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new iu(i.x,i.y,v),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=O,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o}else d.isPointLight?(p.map=new xg(i.x),p.map.depthTexture=new au(i.x,_)):(p.map=new fr(i.x,i.y),p.map.depthTexture=new iu(i.x,i.y,_)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=O,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=l,p.map.depthTexture.magFilter=l):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,c);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:c.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),l2.setFromMatrixPosition(d.matrixWorld),e.position.copy(l2),u2.copy(e.position),u2.add(o2[t]),e.up.copy(s2[t]),e.lookAt(u2),e.updateMatrixWorld(),n.makeTranslation(-l2.x,-l2.y,-l2.z),c2.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(c2,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),m.viewport(s)}r=p.getFrustum(t),T(n,c,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,c),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let a=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new fr(i.x,i.y,{format:j,type:y}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,b,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function f2(e,t){let n=new function(){let t=!1,n=new ur,r=null,i=new ur(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):oe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=on[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):oe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,ee=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),A=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(j)[1]),A=ee>=1);let M=null,N={},P=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),te=new ur().fromArray(P),ne=new ur().fromArray(F);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),ue(!1),de(1),ae(e.CULL_FACE),le(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function oe(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};se[103]=e.MIN,se[104]=e.MAX;let ce={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(oe(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(se[n],se[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ce[r],ce[i],ce[o],ce[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ue(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function de(t){t===0?oe(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function fe(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):oe(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:oe,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:le,setMaterial:function(t,a){t.side===2?oe(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ue(o),t.blending===1&&t.transparent===!1?le(0):le(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),fe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):oe(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:de,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:fe,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):oe(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},scissor:function(t){te.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),te.copy(t))},viewport:function(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,te.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function p2(e,t,n,f,p,m,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new H,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):Tt(`canvas`)}function D(e,t,n){let r=1,i=nt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function A(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?gt:En.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function P(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function F(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function te(e){re(e.target)}function ne(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,te),F(e),ae(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ie(e){e.removeEventListener(`dispose`,ne),F(e),se(e)}function ae(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&oe(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function oe(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function se(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&re(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let ce=0;function le(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ue(t,r){let i=f.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&i.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ye(i,t,r);return}}else t.isExternalTexture&&(i.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,i.__webglTexture,e.TEXTURE0+r)}function de(t,r){let i=f.get(t);t.version>0&&i.__version!==t.version?be(i,t,r):n.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture,e.TEXTURE0+r)}let fe={[r]:e.REPEAT,[i]:e.CLAMP_TO_EDGE,[a]:e.MIRRORED_REPEAT},pe={[o]:e.NEAREST,[s]:e.NEAREST_MIPMAP_NEAREST,[c]:e.NEAREST_MIPMAP_LINEAR,[l]:e.LINEAR,[u]:e.LINEAR_MIPMAP_NEAREST,[d]:e.LINEAR_MIPMAP_LINEAR},me={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function he(n,r){let i=r.magFilter,a=r.minFilter;if(r.type===1015&&r.format!==1026&&r.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((i!==1003||a!==1003&&a!==1004)&&rn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),i=o,a=a!==1003&&a!==1006&&r.mipmaps.length>0?s:o),e.texParameteri(n,e.TEXTURE_WRAP_S,fe[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,fe[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,fe[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,pe[i]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,pe[a]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,me[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||f.get(r).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,p.getMaxAnisotropy())),f.get(r).__currentAnisotropy=r.anisotropy}}}function ge(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,te),P(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=le(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&oe(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function _e(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ve(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=_e(n.start,r.width,4),c=_e(t.start,r.width,4);n.start<=i+1&&a===c&&_e(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ye(t,r,i){let a=e.TEXTURE_2D;(r.isDataArrayTexture||r.isCompressedArrayTexture)&&(a=e.TEXTURE_2D_ARRAY),r.isData3DTexture&&(a=e.TEXTURE_3D);let o=ge(t,r),s=r.source;n.bindTexture(a,t.__webglTexture,e.TEXTURE0+i);let c=f.get(s);if(s.version!==c.__version||o===!0){if(n.activeTexture(e.TEXTURE0+i),!(typeof ImageBitmap<`u`&&r.image instanceof ImageBitmap)){let t=En.getPrimaries(En.workingColorSpace),i=r.colorSpace===``?null:En.getPrimaries(r.colorSpace),a=r.colorSpace===``||t===i?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment);let l=D(r.image,!1,p.maxTextureSize);l=tt(r,l);let u=m.convert(r.format,r.colorSpace),d=m.convert(r.type),f=j(r.internalFormat,u,d,r.normalized,r.colorSpace,r.isVideoTexture);he(a,r);let h,g=r.mipmaps,_=r.isVideoTexture!==!0,v=c.__version===void 0||o===!0,y=s.dataReady,x=N(r,l);if(r.isDepthTexture)f=M(r.format===k,r.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,f,l.width,l.height):n.texImage2D(e.TEXTURE_2D,0,f,l.width,l.height,0,u,d,null));else if(r.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,d,h.data):n.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,u,d,h.data);r.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,x,f,l.width,l.height),y&&ve(r,l,u,d)):n.texImage2D(e.TEXTURE_2D,0,f,l.width,l.height,0,u,d,l.data)}else if(r.isCompressedTexture){if(r.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,g[0].width,g[0].height,l.depth);for(let t=0,i=g.length;t<i;t++)if(h=g[t],r.format!==1023){if(u!==null){if(_){if(y){if(r.layerUpdates.size>0){let i=gg(h.width,h.height,r.format,r.type);for(let a of r.layerUpdates){let r=h.data.subarray(a*i/h.data.BYTES_PER_ELEMENT,(a+1)*i/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,u,r)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,l.depth,u,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,l.depth,0,h.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,l.depth,u,d,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,l.depth,0,u,d,h.data);r.layerUpdates.size>0&&r.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],r.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,d,h.data):n.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,u,d,h.data):u===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,h.data)}}else if(r.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,l.width,l.height,l.depth),y){if(r.layerUpdates.size>0){let t=gg(l.width,l.height,r.format,r.type);for(let i of r.layerUpdates){let r=l.data.subarray(i*t/l.data.BYTES_PER_ELEMENT,(i+1)*t/l.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,l.width,l.height,1,u,d,r)}r.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,l.width,l.height,l.depth,u,d,l.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,f,l.width,l.height,l.depth,0,u,d,l.data)}else if(r.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,x,f,l.width,l.height,l.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,l.width,l.height,l.depth,u,d,l.data)):n.texImage3D(e.TEXTURE_3D,0,f,l.width,l.height,l.depth,0,u,d,l.data);else if(r.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,x,f,l.width,l.height);else{let t=l.width,r=l.height;for(let i=0;i<x;i++)n.texImage2D(e.TEXTURE_2D,i,f,t,r,0,u,d,null),t>>=1,r>>=1}}}else if(r.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),l.hasAttribute(`drawable`)||l.setAttribute(`drawable`,``),l.parentNode!==i){i.appendChild(l),b.add(r),i.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(l)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let o=Math.ceil(a.width),s=Math.ceil(a.height);if(o===0||s===0)return;(v||t.__width!==o||t.__height!==s)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,o,s,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=o,t.__height=s),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,l,{width:o,height:s}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=nt(g[0]);n.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,u,d,h):n.texImage2D(e.TEXTURE_2D,t,f,u,d,h);r.generateMipmaps=!1}else if(_){if(v){let t=nt(l);n.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,u,d,l)}else n.texImage2D(e.TEXTURE_2D,0,f,u,d,l);O(r)&&r.mipmapsAutoUpdate===!0&&A(a),c.__version=s.version,r.onUpdate&&r.onUpdate(r)}t.__version=r.version}function be(t,r,i){if(r.image.length!==6)return;let a=ge(t,r),o=r.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+i);let s=f.get(o);if(o.version!==s.__version||a===!0){n.activeTexture(e.TEXTURE0+i);let t=En.getPrimaries(En.workingColorSpace),c=r.colorSpace===``?null:En.getPrimaries(r.colorSpace),l=r.colorSpace===``||t===c?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=r.isCompressedTexture||r.image[0].isCompressedTexture,d=r.image[0]&&r.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!u&&!d?f[e]=D(r.image[e],!0,p.maxCubemapSize):f[e]=d?r.image[e].image:r.image[e],f[e]=tt(r,f[e]);let h=f[0],g=m.convert(r.format,r.colorSpace),_=m.convert(r.type),v=j(r.internalFormat,g,_,r.normalized,r.colorSpace),y=r.isVideoTexture!==!0,b=s.__version===void 0||a===!0,x=o.dataReady,S=N(r,h),C;if(he(e.TEXTURE_CUBE_MAP,r),r.isDepthTexture){if(v=M(r.format===k,r.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(u){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let i=0;i<C.length;i++){let a=C[i];r.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,v,a.width,a.height,0,g,_,a.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,v,a.width,a.height,0,a.data)}}}else{if(C=r.mipmaps,y&&b){C.length>0&&S++;let t=nt(f[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(d){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(r)&&r.mipmapsAutoUpdate===!0&&A(e.TEXTURE_CUBE_MAP),s.__version=o.version,r.onUpdate&&r.onUpdate(r)}t.__version=r.version}function xe(t,r,i,a,o,s){let c=m.convert(i.format,i.colorSpace),l=m.convert(i.type),u=j(i.internalFormat,c,l,i.normalized,i.colorSpace),d=f.get(r),p=f.get(i);if(p.__renderTarget=r,!d.__hasExternalTextures){let t=Math.max(1,r.width>>s),i=Math.max(1,r.height>>s);o===e.TEXTURE_3D||o===e.TEXTURE_2D_ARRAY?n.texImage3D(o,s,u,t,i,r.depth,0,c,l,null):n.texImage2D(o,s,u,t,i,0,c,l,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),et(r)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,a,o,p.__webglTexture,0,Ee(r)):(o===e.TEXTURE_2D||o>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&o<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,a,o,p.__webglTexture,s),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Se(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;et(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=j(a.internalFormat,o,s,a.normalized,a.colorSpace);et(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ce(t,r,i){let a=r.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(r.depthTexture&&r.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let o=f.get(r.depthTexture);o.__renderTarget=r;let s=a?r.depthTexture.image[0]:r.depthTexture.image;o.__webglTexture&&s.width===r.width&&s.height===r.height||(s.width=r.width,s.height=r.height,r.depthTexture.needsUpdate=!0),a?de(r.depthTexture,0):ue(r.depthTexture,0);let c=o.__webglTexture,l=Ee(r),u=a?e.TEXTURE_CUBE_MAP_POSITIVE_X+i:e.TEXTURE_2D,d=r.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(r.depthTexture.format===1026)et(r)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,d,u,c,0,l):e.framebufferTexture2D(e.FRAMEBUFFER,d,u,c,0);else if(r.depthTexture.format===1027)et(r)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,d,u,c,0,l):e.framebufferTexture2D(e.FRAMEBUFFER,d,u,c,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function we(t){let r=f.get(t),i=t.isWebGLCubeRenderTarget===!0;if(r.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(r.__depthDisposeCallback&&r.__depthDisposeCallback(),e){let t=()=>{delete r.__boundDepthTexture,delete r.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),r.__depthDisposeCallback=t}r.__boundDepthTexture=e}if(t.depthTexture&&!r.__autoAllocateDepthBuffer){if(i)for(let e=0;e<6;e++)Ce(r.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Ce(r.__webglFramebuffer[0],t,0):Ce(r.__webglFramebuffer,t,0)}else if(i){r.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[i]),r.__webglDepthbuffer[i]===void 0)r.__webglDepthbuffer[i]=e.createRenderbuffer(),Se(r.__webglDepthbuffer[i],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=r.__webglDepthbuffer[i];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer),r.__webglDepthbuffer===void 0)r.__webglDepthbuffer=e.createRenderbuffer(),Se(r.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=r.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,i)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Te=[];function Ee(e){return Math.min(p.maxSamples,e.samples)}function et(e){let n=f.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function tt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(En.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function nt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=ce;return e>=p.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),ce+=1,e},this.resetTextureUnits=function(){ce=0},this.getTextureUnits=function(){return ce},this.setTextureUnits=function(e){ce=e},this.setTexture2D=ue,this.setTexture2DArray=function(t,r){let i=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&i.__version!==t.version?ye(i,t,r):(t.isExternalTexture&&(i.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,i.__webglTexture,e.TEXTURE0+r))},this.setTexture3D=function(t,r){let i=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&i.__version!==t.version?ye(i,t,r):n.bindTexture(e.TEXTURE_3D,i.__webglTexture,e.TEXTURE0+r)},this.setTextureCube=de,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&xe(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&we(t)},this.setupRenderTarget=function(t){let r=t.texture,i=f.get(t),a=f.get(r);t.addEventListener(`dispose`,ne),P(t);let o=t.textures,s=t.isWebGLCubeRenderTarget===!0,c=o.length>1;if(c||(a.__webglTexture===void 0&&(a.__webglTexture=e.createTexture()),a.__version=r.version,h.memory.textures++),s){i.__webglFramebuffer=[];for(let t=0;t<6;t++)if(r.mipmaps.length>0){i.__webglFramebuffer[t]=[];for(let n=0;n<r.mipmaps.length;n++)i.__webglFramebuffer[t][n]=e.createFramebuffer()}else i.__webglFramebuffer[t]=e.createFramebuffer()}else{if(r.mipmaps.length>0){i.__webglFramebuffer=[];for(let t=0;t<r.mipmaps.length;t++)i.__webglFramebuffer[t]=e.createFramebuffer()}else i.__webglFramebuffer=e.createFramebuffer();if(c)for(let t=0,n=o.length;t<n;t++){let n=f.get(o[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&et(t)===!1){i.__webglMultisampledFramebuffer=e.createFramebuffer(),i.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,i.__webglMultisampledFramebuffer);for(let n=0;n<o.length;n++){let r=o[n];i.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,i.__webglColorRenderbuffer[n]);let a=m.convert(r.format,r.colorSpace),s=m.convert(r.type),c=j(r.internalFormat,a,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=Ee(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,i.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(i.__webglDepthRenderbuffer=e.createRenderbuffer(),Se(i.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(s){n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture),he(e.TEXTURE_CUBE_MAP,r);for(let n=0;n<6;n++)if(r.mipmaps.length>0)for(let a=0;a<r.mipmaps.length;a++)xe(i.__webglFramebuffer[n][a],t,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,a);else xe(i.__webglFramebuffer[n],t,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(r)?A(e.TEXTURE_CUBE_MAP):r.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),n.unbindTexture()}else if(c){for(let r=0,a=o.length;r<a;r++){let a=o[r],s=f.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),he(c,a),xe(i.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+r,c,0),O(a)&&A(c)}n.unbindTexture()}else{let o=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(o=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(o,a.__webglTexture),he(o,r),r.mipmaps.length>0)for(let n=0;n<r.mipmaps.length;n++)xe(i.__webglFramebuffer[n],t,r,e.COLOR_ATTACHMENT0,o,n);else xe(i.__webglFramebuffer,t,r,e.COLOR_ATTACHMENT0,o,0);O(r)?A(o):r.mipmaps.length>0&&e.texParameteri(o,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&we(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let r=0,i=t.length;r<i;r++){let i=t[r];if(O(i)&&i.mipmapsAutoUpdate===!0){let t=ee(e),r=f.get(i).__webglTexture;n.bindTexture(t,r),A(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(et(t)===!1){let r=t.textures,i=t.width,a=t.height,o=e.COLOR_BUFFER_BIT,s=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,c=f.get(t),l=r.length>1;if(l)for(let t=0;t<r.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,c.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,c.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,c.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,c.__webglFramebuffer);for(let n=0;n<r.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(o|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(o|=e.STENCIL_BUFFER_BIT)),l){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,c.__webglColorRenderbuffer[n]);let t=f.get(r[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,i,a,0,0,i,a,o,e.NEAREST),_===!0&&(Te.length=0,Te.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Te.push(s),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Te))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),l)for(let t=0;t<r.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,c.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,c.__webglColorRenderbuffer[t]);let i=f.get(r[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,i,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,c.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=et,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}C.clear(),b.clear()}}function m2(e,t){return{convert:function(n,r=``){let i,a=En.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var h2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g2=`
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

}`,_2=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ou(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mp({vertexShader:h2,fragmentShader:g2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nc(new ep(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},v2=class extends sn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,g=new _2,v={},y=t.getContextAttributes(),b=null,x=null,C=[],w=[],T=new H,E=null,A=null,ee=new mh;ee.viewport=new ur;let j=new mh;j.viewport=new ur;let M=[ee,j],N=new tg,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new yi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new yi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new yi,C[e]=t),t.getHandSpace()};function te(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ne(){r.removeEventListener(`select`,te),r.removeEventListener(`selectstart`,te),r.removeEventListener(`selectend`,te),r.removeEventListener(`squeeze`,te),r.removeEventListener(`squeezestart`,te),r.removeEventListener(`squeezeend`,te),r.removeEventListener(`end`,ne),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}P=null,F=null,g.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,d=null,u=null,r=null,x=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?p:d},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,te),r.addEventListener(`selectstart`,te),r.addEventListener(`selectend`,te),r.addEventListener(`squeeze`,te),r.addEventListener(`squeezestart`,te),r.addEventListener(`squeezeend`,te),r.addEventListener(`end`,ne),r.addEventListener(`inputsourceschange`,re),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?k:O,a=y.stencil?S:_);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new fr(d.textureWidth,d.textureHeight,{format:D,type:f,depthTexture:new iu(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new fr(p.framebufferWidth,p.framebufferHeight,{format:D,type:f,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),N.near=j.near=ee.near=t,N.far=j.far=ee.far=n,(P!==N.near||F!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,F=N.far),N.layers.mask=e.layers.mask|6,ee.layers.mask=N.layers.mask&-5,j.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;ie(N,i);for(let e=0;e<a.length;e++)ie(a[e],i);N.projectionMatrix.copy(ee.projectionMatrix),N.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ae(e,N,i)};function ae(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=dn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(d!==null||p!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(e){return v[e]};let oe=null,se=new vg;se.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=M[n];o===void 0&&(o=new mh,o.layers.enable(n),o.viewport=new ur,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new ou,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},y2=new G,b2=new W;b2.set(-1,0,0,0,1,0,0,0,1);function x2(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(y2.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(b2),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,up(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function S2(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var C2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),w2=null;function T2(){return w2===null&&(w2=new gc(C2,16,16,j,y),w2.name=`DFG_LUT`,w2.minFilter=l,w2.magFilter=l,w2.wrapS=i,w2.wrapT=i,w2.generateMipmaps=!1,w2.needsUpdate=!0),w2}var E2=class{constructor(e={}){let{canvas:t=Et(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:m=f}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);g=n.getContextAttributes().alpha}else g=a;let v=m,C=new Set([N,M,ee]),w=new Set([f,_,h,S,b,x]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},O=null,k=null,A=[],j=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,te=!1,ne=null,re=null,ie=null,ae=null;this._outputColorSpace=mt;let oe=0,se=0,ce=null,le=-1,ue=null,de=new ur,fe=new ur,pe=null,me=new K(0),he=0,ge=t.width,_e=t.height,ve=1,ye=null,be=null,xe=new ur(0,0,ge,_e),Se=new ur(0,0,ge,_e),Ce=!1,we=new al,Te=new sl,Ee=!1,et=!1,tt=new G,nt=new U,rt=new ur,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function ot(){return ce===null?ve:1}let I=n;function st(e,n){return t.getContext(e,n)}let ct,lt,L,ut,R,dt,ft,pt,ht,gt,_t,vt,yt,bt,xt,Ct,wt,Tt,en,nn,rn,on,sn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,un,!1),t.addEventListener(`webglcontextrestored`,dn,!1),t.addEventListener(`webglcontextcreationerror`,fn,!1),I===null){let t=`webgl2`;if((I=st(t,e))===null)throw st(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}cn()}catch(e){throw t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),B(`WebGLRenderer: `+e.message),e}function cn(){ct=new e1(I),ct.init(),rn=new m2(I,ct),lt=new f_(I,ct,e,rn),L=new f2(I,ct),lt.reversedDepthBuffer&&p&&L.buffers.depth.setReversed(!0),re=I.createFramebuffer(),ie=I.createFramebuffer(),ae=I.createFramebuffer(),ut=new r1(I),R=new yy,dt=new p2(I,ct,L,R,lt,rn,ut),ft=new E_(F),pt=new yg(I),on=new u_(I,pt),ht=new t1(I,pt,ut,on),gt=new a1(I,ht,pt,on,ut),Tt=new i1(I,lt,dt),xt=new p_(R),_t=new vy(F,ft,ct,lt,on,xt),vt=new x2(F,R),yt=new Cy,bt=new r2(ct),wt=new l_(F,ft,L,gt,g,s),Ct=new d2(F,gt,lt),sn=new S2(I,ut,lt,L),en=new d_(I,ct,ut),nn=new n1(I,ct,ut),ut.programs=_t.programs,F.capabilities=lt,F.extensions=ct,F.properties=R,F.renderLists=yt,F.shadowMap=Ct,F.state=L,F.info=ut}v!==1009&&(P=new s1(v,t.width,t.height,o,r,i));let ln=new v2(F,I);this.xr=ln,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=ct.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ct.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(e){e!==void 0&&e!==ve&&(ve=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){ln.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(ge=e,_e=n,t.width=Math.floor(e*ve),t.height=Math.floor(n*ve),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ge*ve,_e*ve).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,ve=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(v===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}P.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(xe)},this.setViewport=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),L.viewport(de.copy(xe).multiplyScalar(ot()).round())},this.getScissor=function(e){return e.copy(Se)},this.setScissor=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),L.scissor(fe.copy(Se).multiplyScalar(ot()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(e){L.setScissorTest(Ce=e)},this.setOpaqueSort=function(e){ye=e},this.setTransparentSort=function(e){be=e},this.getClearColor=function(e){return e.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ce!==null){let t=ce.texture.format;e=C.has(t)}if(e){let e=ce.texture.type,t=w.has(e),n=wt.getClearColor(),r=wt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,I.clearBufferuiv(I.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,I.clearBufferiv(I.COLOR,0,E))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ne=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),P!==null&&P.dispose(),wt.dispose(),yt.dispose(),bt.dispose(),dt.dispose(),R.dispose(),ft.dispose(),gt.dispose(),ht.dispose(),on.dispose(),sn.dispose(),_t.dispose(),ln.dispose(),ln.removeEventListener(`sessionstart`,hn),ln.removeEventListener(`sessionend`,gn),_n.stop()};function un(e){e.preventDefault(),tn(`WebGLRenderer: Context Lost.`),te=!0}function dn(){tn(`WebGLRenderer: Context Restored.`),te=!1;let e=ut.autoReset,t=Ct.enabled,n=Ct.autoUpdate,r=Ct.needsUpdate,i=Ct.type;cn(),ut.autoReset=e,Ct.enabled=t,Ct.autoUpdate=n,Ct.needsUpdate=r,Ct.type=i}function fn(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function V(e){let t=e.target;t.removeEventListener(`dispose`,V),function(e){(function(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){_t.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&_t.releaseShaderCache(e)})(e),R.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=it);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=er(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ht.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;on.setup(i,r,s,n,c);let h,g=en;if(c!==null&&(h=pt.get(c),(g=nn).setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*ot()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*ot()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(ct.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?pt.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function pn(e,t,n,r){ne!==null&&e.isNodeMaterial&&ne.setObject(r,e),Ee===!0&&xt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,W(e,t,r),e.side=0,e.needsUpdate=!0,W(e,t,r),e.side=2):W(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ne!==null&&ne.renderStart(e,t,n),k=bt.get(n),k.init(t),j.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),ne!==null&&ne.updateLights(k.state.lightsArray),et=this.localClippingEnabled,(Ee=xt.init(this.clippingPlanes,et))===!0&&xt.setGlobalState(this.clippingPlanes,t),ne!==null&&Ct.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pn(o,n,t,e),r.add(o)}else pn(i,n,t,e),r.add(i)}}),k=j.pop(),ne!==null&&ne.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ct.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mn=null;function hn(){_n.stop()}function gn(){_n.start()}let _n=new vg;_n.setAnimationLoop(function(e){mn&&mn(e)}),typeof self<`u`&&_n.setContext(self),this.setAnimationLoop=function(e){mn=e,ln.setAnimationLoop(e),e===null?_n.stop():_n.start()},ln.addEventListener(`sessionstart`,hn),ln.addEventListener(`sessionend`,gn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;ne!==null&&ne.renderStart(e,t);let n=ln.enabled===!0&&ln.isPresenting===!0,r=P!==null&&(ce===null||n)&&P.begin(F,ce);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ln.enabled===!0&&ln.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ln.cameraAutoUpdate===!0&&ln.updateCamera(t),t=ln.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,ce),k=bt.get(e,j.length),k.init(t),k.state.textureUnits=dt.getTextureUnits(),j.push(k),tt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Te.setFromArrayCamera(t):we.setFromProjectionMatrix(tt,St,t.reversedDepth),et=this.localClippingEnabled,Ee=xt.init(this.clippingPlanes,et),O=yt.get(e,A.length),O.init(),A.push(O),this.info.render.frame++,ln.enabled===!0&&ln.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&vn(e,t,-1/0,F.sortObjects)}vn(e,t,0,F.sortObjects),O.finish(),ne!==null&&ne.updateLights(k.state.lightsArray),F.sortObjects===!0&&O.sort(ye,be),(at=ln.enabled===!1||ln.isPresenting===!1||ln.hasDepthSensing()===!1)&&wt.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&xt.beginShadows();let i=k.state.shadowsArray;if(Ct.render(i,e,t),Ee===!0&&xt.endShadows(),(r&&P.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)H(n,r,e,i[t]);at&&wt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yn(O,e,n,n.viewport)}}else r.length>0&&H(n,r,e,t),at&&wt.render(e),yn(O,e,t)}ce!==null&&se===0&&(dt.updateMultisampleRenderTarget(ce),dt.updateRenderTargetMipmap(ce)),r&&P.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),on.resetDefaultState(),le=-1,ue=null,j.pop(),j.length>0?(k=j[j.length-1],dt.setTextureUnits(k.state.textureUnits),Ee===!0&&xt.setGlobalState(F.clippingPlanes,k.state.camera)):k=null,A.pop(),O=A.length>0?A[A.length-1]:null,ne!==null&&ne.renderEnd()};function vn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&rt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(tt);let i=gt.update(e),a=e.material;a.visible&&O.push(e,i,a,n,rt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=gt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),rt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),rt.copy(e.boundingSphere.center)),rt.applyMatrix4(e.matrixWorld).applyMatrix4(tt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,rt.z,s,t)}}else a.visible&&O.push(e,i,a,n,rt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vn(i[e],t,n,r)}function yn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),Ee===!0&&xt.setGlobalState(F.clippingPlanes,n),r&&L.viewport(de.copy(r)),i.length>0&&bn(i,t,n),a.length>0&&bn(a,t,n),o.length>0&&bn(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function H(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=ct.has(`EXT_color_buffer_half_float`)||ct.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new fr(1,1,{generateMipmaps:!0,type:e?y:f,minFilter:d,samples:Math.max(4,lt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:En.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||de;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),c=F.getActiveCubeFace(),l=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(me),(he=F.getClearAlpha())<1&&F.setClearColor(0xffffff,.5),F.clear(),at&&wt.render(n);let u=F.toneMapping;F.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),Ee===!0&&xt.setGlobalState(F.clippingPlanes,r),bn(e,n,r),dt.updateMultisampleRenderTarget(a),dt.updateRenderTargetMipmap(a),ct.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(dt.updateMultisampleRenderTarget(a),dt.updateRenderTargetMipmap(a))}F.setRenderTarget(s,c,l),F.setClearColor(me,he),p!==void 0&&(r.viewport=p),F.toneMapping=u}function bn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xn(o,t,n,s,l,c)}}function xn(e,t,n,r,i,a){ne!==null&&i.isNodeMaterial&&ne.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function Sn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function W(e,t,n){t.isScene!==!0&&(t=it);let r=R.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=_t.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=_t.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ft.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,V),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Tn(e,s),d}else s.uniforms=_t.getUniforms(e),ne!==null&&e.isNodeMaterial&&ne.build(e,n,s),e.onBeforeCompile(s,F),d=_t.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=xt.uniform),Tn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Sn(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Cn(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=W(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function wn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=gv.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Tn(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function er(e,t,n,r,i){t.isScene!==!0&&(t=it),dt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ce===null?F.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:En.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ft.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(h=F.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=R.get(r),y=k.state.lights;if(Ee===!0&&(et===!0||e!==ue)){let t=e===ue&&r.id===le;xt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==xt.numPlanes||v.numIntersection!==xt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Sn(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Cn(r,t,i,s,h):W(r,t,i),ne&&r.isNodeMaterial&&ne.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(L.useProgram(S.program)&&(T=w=C=!0),r.id!==le&&(le=r.id,w=!0),C||ue!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(I,`projectionMatrix`,e.projectionMatrix),E.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(I,nt.setFromMatrixPosition(e.matrixWorld)),lt.logarithmicDepthBuffer&&E.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(I,`sunShadowMap`,y.state.sunShadowMap,dt),y.state.directionalShadowMap.length>0&&E.setValue(I,`directionalShadowMap`,y.state.directionalShadowMap,dt),y.state.spotShadowMap.length>0&&E.setValue(I,`spotShadowMap`,y.state.spotShadowMap,dt),y.state.pointShadowMap.length>0&&E.setValue(I,`pointShadowMap`,y.state.pointShadowMap,dt)),i.isSkinnedMesh){E.setOptional(I,i,`bindMatrix`),E.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(I,`boneTexture`,e.boneTexture,dt))}i.isBatchedMesh&&(E.setOptional(I,i,`batchingTexture`),E.setValue(I,`batchingTexture`,i._matricesTexture,dt),E.setOptional(I,i,`batchingIdTexture`),E.setValue(I,`batchingIdTexture`,i._indirectTexture,dt),E.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(I,`batchingColorTexture`,i._colorsTexture,dt));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Tt.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=T2()),w){if(E.setValue(I,`toneMappingExposure`,F.toneMappingExposure),v.needsLights&&tr(O,T),a&&r.fog===!0&&vt.refreshFogUniforms(O,a),vt.refreshMaterialUniforms(O,r,ve,_e,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}gv.upload(I,wn(v),O,dt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(gv.upload(I,wn(v),O,dt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(I,`center`,i.center),E.setValue(I,`modelViewMatrix`,i.modelViewMatrix),E.setValue(I,`normalMatrix`,i.normalMatrix),E.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];sn.update(n,S),sn.bind(n,S)}}return S}function tr(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ce=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest,L.viewport(de),L.scissor(fe),L.setScissorTest(pe),le=-1;return}if(o.__webglFramebuffer===void 0)dt.setupRenderTarget(e);else if(o.__hasExternalTextures)dt.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);dt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&dt.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest}else de.copy(xe).multiplyScalar(ve).round(),fe.copy(Se).multiplyScalar(ve).round(),pe=Ce;if(n!==0&&(r=re),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(de),L.scissor(fe),L.setScissorTest(pe),i){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=R.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}le=-1};function nr(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=lt.textureFormatReadable(e.format),t.__typeReadable=lt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=nr(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,rn.convert(c),rn.convert(l),a)}finally{L.bindFramebuffer(I.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let f=nr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,rn.convert(u),rn.convert(d),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(I.READ_FRAMEBUFFER,o);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await an(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(p),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;dt.setTexture2D(e,0),L.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=rn.convert(t.format),_=rn.convert(t.type),v;t.isData3DTexture?(dt.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(dt.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(dt.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,ie),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&dt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?dt.setTextureCube(e,0):e.isData3DTexture?dt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?dt.setTexture2DArray(e,0):dt.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){oe=0,se=0,ce=null,L.reset(),on.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return St}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=En._getDrawingBufferColorSpace(e),t.unpackColorSpace=En._getUnpackColorSpace()}},e4=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255),t4={line:`#111111`,lw:1.6,wobble:0,breakup:0,inner:1,detail:1,shadow:`#6a6070`,shadeMix:.5,steps:2,shade:0,scale:1,shadeStr:.6,sat:1,contrast:1,grain:.03,paper:0,ramp:null,rampAmt:0,fog:`#cccccc`,fogD:0,skyA:`#88aacc`,skyB:`#eeddcc`,special:0,gloss:0,levels:0,scan:0,chroma:0,vig:.15,boil:0,bloom:0,pixel:1,clouds:0,warm:1,stars:0,tint:`#ffffff`,glow:`#ffb060`},n4=(e,t,n,r,i)=>({slug:e,name:t,note:n,family:r,...t4,...i}),r4=[n4(`sludge`,`Sludge`,`after the game Sludge Life`,`alley`,{line:`#1c1220`,lw:1.25,shadow:`#6a3f6e`,shadeMix:.66,sat:1.12,contrast:1.08,tint:`#fff2e4`,fog:`#a8906a`,fogD:.016,skyA:`#5f8a5c`,skyB:`#f0a184`,scan:0,chroma:.35,pixel:1,grain:.02,vig:.06,special:5,levels:0}),n4(`sludge-2`,`Ciggy Beach`,`after Sludge Life 2`,`alley`,{line:`#1a0f22`,lw:1.3,shadow:`#7a2f7e`,shadeMix:.62,sat:1.25,tint:`#fff0ee`,fog:`#ff9fc4`,fogD:.012,skyA:`#1f9a72`,skyB:`#ffa0d0`,chroma:.9,grain:.035,vig:.2,pixel:1.5,special:5,levels:18,clouds:.3}),n4(`photograph`,`Photograph`,`path-traced light, a real lens`,`table`,{lw:0,sat:1,grain:.02}),n4(`record-shop`,`Flat Pack`,`flat fills, black contour`,`line`,{line:`#0b0b0d`,lw:1.9,shadow:`#1f2f3c`,shadeMix:.2,sat:1.12,contrast:1.05,grain:.045,paper:.25,skyA:`#a8cfdc`,skyB:`#e9e2d0`,fog:`#e5e0d2`,vig:.04}),n4(`ligne-claire`,`Ligne Claire`,`one even line, no hatching`,`office`,{line:`#17130f`,lw:1.55,shadow:`#c9b98f`,shadeMix:.16,steps:1,sat:.92,tint:`#fffaf0`,paper:.5,grain:.02,skyA:`#9fd0e4`,skyB:`#fbeecb`,fog:`#f7ecd0`,fogD:.004,vig:0,clouds:.8}),n4(`mars-express`,`Mars Express`,`after the film`,`cold`,{line:`#101a26`,lw:1,inner:.75,shadow:`#243f63`,shadeMix:.68,sat:.86,contrast:1.06,tint:`#eaf6ff`,gloss:.5,bloom:.8,fog:`#2c5f74`,fogD:.018,skyA:`#0f2036`,skyB:`#e58a57`,vig:.2,grain:.012,glow:`#ff9a52`}),n4(`desert-ink`,`Desert Ink`,`after Moebius`,`lab`,{line:`#141210`,lw:1.9,wobble:1.5,breakup:.22,shadow:`#66705f`,shadeMix:.72,shade:5,shadeStr:.7,sat:.95,paper:1,grain:.03,tint:`#fff4e2`,skyA:`#6fa9bd`,skyB:`#f6d9b0`,fog:`#f1cfa0`,fogD:.006,vig:.05,clouds:1}),n4(`bathhouse`,`Pink Scratch`,`scratchy line, coloured noise`,`dishpit`,{line:`#1b1626`,lw:1.15,wobble:2.6,breakup:.12,detail:1,shadow:`#b03a78`,shadeMix:.42,sat:1.12,grain:.085,tint:`#fff2f6`,skyA:`#e2508f`,skyB:`#f7b3cf`,fog:`#e97fae`,fogD:.004,boil:6,vig:.04}),n4(`gridlock`,`Dense Pen`,`dense, dirty, hand-hatched`,`dock`,{line:`#1d1713`,lw:1.15,wobble:1.1,breakup:.05,shadow:`#4d4338`,shadeMix:.5,shade:6,scale:1.5,shadeStr:.55,sat:.88,tint:`#f6ecda`,paper:.7,grain:.05,skyA:`#8b9aa0`,skyB:`#dccfb4`,fog:`#b9ad97`,fogD:.01,vig:.14,clouds:.5}),n4(`bottle-ink`,`Bottle Ink`,`spotted blacks, loud primaries`,`pastry`,{line:`#050505`,lw:1.9,wobble:.7,shadow:`#000000`,shadeMix:1,shade:3,shadeStr:1,sat:1.32,contrast:1.1,paper:.2,grain:.02,skyA:`#f9bd12`,skyB:`#f9bd12`,fog:`#f9bd12`,vig:0}),n4(`night-vendor`,`Pulp Manga`,`pulp manga after dark`,`cinema`,{line:`#05030c`,lw:2.1,wobble:.5,shadow:`#3a1f86`,shadeMix:.74,shade:4,scale:1,shadeStr:.8,sat:1.28,contrast:1.16,tint:`#fbeaff`,gloss:1,bloom:.5,grain:.03,skyA:`#0a14b8`,skyB:`#3a1c9c`,fog:`#1626c8`,fogD:.012,vig:.2,stars:.5,glow:`#ff3a4a`}),n4(`terminal`,`Terminal`,`every pixel is a character`,`cold`,{line:`#000000`,lw:1,special:1,ramp:[`#020a06`,`#07371f`,`#1f9e55`,`#c6ffd0`],rampAmt:1,scan:.15,vig:.35,skyA:`#02110a`,skyB:`#063018`,fog:`#02110a`,fogD:.01,contrast:1.2}),n4(`blueprint`,`Blueprint`,`white line on cyan`,`office`,{line:`#eef6ff`,lw:1.1,wobble:.4,special:2,ramp:[`#0c2f78`,`#124096`,`#1a4da8`,`#2a62bf`],rampAmt:1,shade:1,scale:.8,shadeStr:0,shadow:`#0c2f78`,shadeMix:.5,paper:.8,skyA:`#124096`,skyB:`#124096`,fog:`#124096`,fogD:.008,vig:.15}),n4(`thermal`,`Thermal`,`who touched the pan`,`cold`,{line:`#120030`,lw:.8,inner:.4,special:7,ramp:[`#0a0050`,`#a01090`,`#ff7a18`,`#fff8b0`],rampAmt:1,contrast:1.2,grain:.06,scan:.08,skyA:`#0a0050`,skyB:`#3a0a78`,fog:`#0a0050`,fogD:.015,bloom:.6}),n4(`riso`,`Risograph`,`two inks, badly aligned`,`pastry`,{line:`#1d3fa8`,lw:1.5,ramp:[`#1d3fa8`,`#8a4aa0`,`#ff5f6d`,`#fff3dc`],rampAmt:.92,shade:4,scale:.75,shadeStr:.55,shadow:`#1d3fa8`,shadeMix:.5,chroma:2.6,grain:.12,paper:.6,skyA:`#ffb8a8`,skyB:`#fff3dc`,fog:`#fff3dc`,vig:0}),n4(`woodblock`,`Woodblock`,`after ukiyo-e prints`,`lab`,{line:`#1d2a44`,lw:1.7,wobble:1.2,breakup:.1,special:6,ramp:[`#1f3a5f`,`#6b8f8c`,`#e0b98a`,`#f4e6c8`],rampAmt:.5,shadow:`#3c5a74`,shadeMix:.4,sat:.8,paper:1,grain:.04,skyA:`#2b5a86`,skyB:`#f4dfc0`,fog:`#f0ddc0`,fogD:.008,vig:.06,clouds:1}),n4(`noir`,`Noir`,`only the light is white`,`cinema`,{line:`#000000`,lw:1.5,ramp:[`#000000`,`#101010`,`#c8c4bc`,`#f6f2ea`],rampAmt:1,contrast:1.7,shade:3,shadeStr:1,shadow:`#000000`,shadeMix:1,grain:.1,skyA:`#000000`,skyB:`#1a1a1a`,fog:`#000000`,fogD:.02,vig:.4,gloss:.6}),n4(`newsprint`,`Newsprint`,`four-colour comic dots`,`line`,{line:`#141018`,lw:2.2,shade:4,scale:1.5,shadeStr:.7,shadow:`#e4303a`,shadeMix:.45,sat:1.3,contrast:1.12,paper:.9,tint:`#fff3d6`,levels:5,chroma:1.2,skyA:`#48b4e0`,skyB:`#ffe27a`,fog:`#fff0c8`,vig:.02,clouds:.6}),n4(`watercolour`,`Watercolour`,`pigment that wandered off`,`dishpit`,{line:`#4a4654`,lw:1,wobble:2.2,breakup:.4,inner:.5,special:3,shadow:`#7f8fb8`,shadeMix:.42,sat:.82,tint:`#fffdf6`,paper:1,grain:.03,skyA:`#a9c8df`,skyB:`#fdf3e4`,fog:`#fbf4e8`,fogD:.014,vig:0,clouds:.7}),n4(`pencil`,`Pencil Test`,`drawn on twos`,`office`,{line:`#33312f`,lw:1.2,wobble:2.2,breakup:.25,ramp:[`#8c8a86`,`#c9c6c0`,`#efece5`,`#fbf9f4`],rampAmt:.93,shade:1,scale:1.2,shadeStr:.6,shadow:`#77746e`,shadeMix:.35,paper:1,grain:.05,boil:8,skyA:`#f7f5ef`,skyB:`#fbf9f4`,fog:`#fbf9f4`,fogD:.012,vig:0}),n4(`engraving`,`Banknote`,`cut into copper`,`lab`,{line:`#1f3a2c`,lw:1,ramp:[`#1f3a2c`,`#5f7f63`,`#c8d2b0`,`#eef0d8`],rampAmt:.94,shade:6,scale:.7,shadeStr:1,shadow:`#1f3a2c`,shadeMix:.4,paper:.7,skyA:`#b9c9a4`,skyB:`#eef0d8`,fog:`#dfe5c6`,fogD:.006,vig:.08,clouds:.8}),n4(`disc-one`,`Disc One`,`32-bit, no memory card`,`alley`,{line:`#000000`,lw:0,inner:0,special:5,levels:7,pixel:4.5,shadow:`#28304c`,shadeMix:.6,steps:4,sat:.9,fog:`#4a5470`,fogD:.045,skyA:`#2c3450`,skyB:`#8a7a8c`,grain:.02,vig:.15}),n4(`truck-art`,`Truck Art`,`Horn OK Please`,`dock`,{line:`#160a18`,lw:2.2,special:4,shadow:`#7a1040`,shadeMix:.5,sat:1.6,contrast:1.15,levels:6,tint:`#fff4d8`,skyA:`#0a8f8a`,skyB:`#ffc62a`,fog:`#ff7a3a`,vig:.05,gloss:.3,clouds:.5})],i4={alley:`sludge`,line:`record-shop`,cold:`mars-express`,lab:`desert-ink`,office:`ligne-claire`,cinema:`night-vendor`,dishpit:`bathhouse`,pastry:`bottle-ink`,dock:`gridlock`,table:`photograph`},a4=e=>r4.findIndex(t=>t.slug===e);function o4(){let e=r4.length,t=new Float32Array(e*14*4);return r4.forEach((n,r)=>{let i=(n.ramp||[`#000000`,`#555555`,`#aaaaaa`,`#ffffff`]).map(e4);[[...e4(n.line),n.lw],[n.wobble,n.breakup,n.inner,n.detail],[...e4(n.shadow),n.shadeMix],[n.steps,n.shade,n.scale,n.shadeStr],[n.sat,n.contrast,n.grain,n.paper],[...i[0],n.rampAmt],[...i[1],n.special],[...i[2],n.gloss],[...i[3],n.bloom],[...e4(n.fog),n.fogD],[...e4(n.skyA),n.clouds],[...e4(n.skyB),n.stars],[...e4(n.tint),n.levels],[...e4(n.glow),n.boil]].forEach((n,i)=>t.set(n,(i*e+r)*4))}),t}var s4=`
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return .5*vn(p)+.3*vn(p*2.1+7.)+.2*vn(p*4.3+3.);}
vec2 vor(vec2 p){vec2 n=floor(p),f=fract(p);float a=8.,b=8.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(i,j);vec2 o=vec2(h1(n+g),h1(n+g+31.7));vec2 r=g+o-f;float d=dot(r,r);if(d<a){b=a;a=d;}else if(d<b)b=d;}return vec2(sqrt(a),sqrt(b));}
`,c4=`
precision highp float; precision highp sampler2D; precision highp int;
in vec2 uv0; out vec4 o;
uniform sampler2D t0,t1,t2,tD; uniform vec2 uRes; uniform mat4 uInvPV; uniform vec3 uCam; uniform float uNear,uFar,uTime,uPx;
uniform int uCur[10],uPrev[10]; uniform vec4 uWipe[10]; uniform int uHere; uniform vec3 uSun; uniform vec4 uWho[2];
${s4}
struct Px{vec3 c;vec3 N;vec3 W;vec3 V;float id,em,lit,glow,ink,unl,z,dist;bool sky;};
uniform float uOff; float lin(float d){return max(.2,uNear*uFar/(uFar-d*(uFar-uNear))-uOff);}
float Lu(vec3 c){return dot(c,vec3(.299,.587,.114));}
vec3 deoct(vec2 e){e=e*2.-1.;vec3 n=vec3(e,1.-abs(e.x)-abs(e.y));float t=max(-n.z,0.);n.x+=n.x>=0.?-t:t;n.y+=n.y>=0.?-t:t;return normalize(n);}
Px rd(vec2 uv){Px g;vec4 a=texture(t0,uv),n=texture(t1,uv),q=texture(t2,uv);float d=texture(tD,uv).r;vec4 w=uInvPV*vec4(uv*2.-1.,d*2.-1.,1.);
  g.c=a.rgb;g.N=deoct(n.xy);g.id=n.z;g.em=n.a;g.lit=q.r;g.glow=q.g;g.ink=q.b;g.unl=q.a;g.z=lin(d);g.W=w.xyz/w.w;g.sky=d>=1.;g.dist=g.sky?200.:max(.2,distance(g.W,uCam)-uOff);g.V=normalize(g.W-uCam);return g;}
/** x: silhouettes and seams between parts, y: creases. r is the pen radius in pixels. */
vec2 edge(vec2 uv,float r,float crease){
  float z=lin(texture(tD,uv).r);vec4 n0=texture(t1,uv);vec3 N=deoct(n0.xy);float e=0.,k=0.;
  for(int i=0;i<6;i++){float a=float(i)*.5236+.2;vec2 q=vec2(cos(a),sin(a))*r/uRes;
    float zp=lin(texture(tD,uv+q).r),zm=lin(texture(tD,uv-q).r);vec4 np=texture(t1,uv+q),nm=texture(t1,uv-q);
    float cut=smoothstep(.03,.06,abs(1./zp+1./zm-2./z)*z);
    e+=max(step(.004,abs(np.z-n0.z)),cut)+max(step(.004,abs(nm.z-n0.z)),cut);
    k+=step(dot(deoct(np.xy),N),crease)+step(dot(deoct(nm.xy),N),crease);}
  float un=texture(t2,uv).a;return vec2(smoothstep(.04,.42,e/12.),un>.15&&un<.25?0.:smoothstep(.1,.5,k/12.));}
/** The same, but print (letters, ruled lines) is left alone: ink on paper has no outline of its own. x: silhouettes, y: creases */
vec2 edgeP(vec2 uv,float r,float crease){
  float z=lin(texture(tD,uv).r);vec4 n0=texture(t1,uv);vec3 N=deoct(n0.xy);float u0=texture(t2,uv).a,e=0.,k=0.;bool f0=u0>.97&&n0.a<.05;
  for(int i=0;i<6;i++){float a=float(i)*.5236+.2;vec2 q=vec2(cos(a),sin(a))*r/uRes;
    float zp=lin(texture(tD,uv+q).r),zm=lin(texture(tD,uv-q).r);vec4 np=texture(t1,uv+q),nm=texture(t1,uv-q);
    bool fp=texture(t2,uv+q).a>.97&&np.a<.05,fm=texture(t2,uv-q).a>.97&&nm.a<.05;float cut=smoothstep(.03,.06,abs(1./zp+1./zm-2./z)*z);
    float ip=(f0||fp)&&abs(zp-z)<.05*z?0.:1.,im=(f0||fm)&&abs(zm-z)<.05*z?0.:1.;
    e+=max(step(.004,abs(np.z-n0.z))*ip,cut*min(ip,im))+max(step(.004,abs(nm.z-n0.z))*im,cut*min(ip,im));
    k+=step(dot(deoct(np.xy),N),crease)*ip+step(dot(deoct(nm.xy),N),crease)*im;}
  float un=texture(t2,uv).a;return vec2(smoothstep(.04,.42,e/12.),un>.15&&un<.25?0.:smoothstep(.1,.5,k/12.));}
/** Flat coordinates on whatever surface this is, so marks sit on things and not on the glass. */
vec2 flatten(vec3 W,vec3 N){vec3 a=abs(N);return a.y>.6?W.xz:(a.x>a.z?W.zy:W.xy);}
/** Soft contact shadow under whoever stands in a baked room. */
float feet(vec3 W,vec3 N){float k=1.;for(int i=0;i<2;i++){vec3 d=W-uWho[i].xyz;if(uWho[i].w>0.&&d.y>-.3&&d.y<.35)k*=mix(1.,.38+.62*smoothstep(.05,.62,length(d.xz*vec2(1.,1.15))),step(.6,N.y));}return k;}
float lod(float d,float k){return exp2(floor(log2(max(d,.6)*k)));}
`,l4=e=>`
void main(){
  float d0=texture(tD,uv0).r;vec4 a0=texture(t0,uv0);int room=d0>=1.?uHere:int(a0.a*32.);room=clamp(room,0,9);
  vec4 wh=uInvPV*vec4(uv0*2.-1.,d0*2.-1.,1.);vec3 W0=wh.xyz/wh.w;vec4 wi=uWipe[room];
  float wd=d0>=1.?length(uCam-wi.xyz)+14.:distance(W0,wi.xyz);wd+=1.1*(fbm(W0.xz*.9+W0.y*.7)-.5);
  int s=wd<wi.w?uCur[room]:uPrev[room];if(s!=${e})discard;
  float ring=wi.w>0.&&uCur[room]!=uPrev[room]?1.-smoothstep(0.,.13,abs(wd-wi.w)):0.;
  Px g=rd(uv0);vec3 c=look(g);c=mix(c,vec3(1.,.96,.86),ring*.85);
  o=vec4(clamp(c,0.,1.),(${e}.+(g.unl>.7&&!g.sky?32.:0.))/64.);
}`,u4={sludge:`
vec3 smog(vec3 V){float a=.5+.5*sin(atan(V.x,-V.z)*1.0+.75),y=clamp(V.y*1.2+.12,0.,1.);
  vec3 c=mix(vec3(.36,.60,.44),vec3(.60,.56,.40),smoothstep(.05,.5,a));c=mix(c,vec3(.96,.62,.53),smoothstep(.38,.95,a));return mix(c,mix(vec3(.30,.50,.40),vec3(.86,.45,.44),a),smoothstep(.25,1.,y)*.55);}
vec3 look(Px g0){
  float k=2.4*uPx;vec2 b=vec2(k);vec2 cell=floor(gl_FragCoord.xy/b),uv=(cell+.5)*b/uRes;Px g=rd(uv);vec3 air=smog(g.V);
  if(g.sky){vec3 s=air;float q=s.g*30.+(mod(cell.x+2.*cell.y,4.)/4.-.375);return mix(s,s*(floor(q+.5)/(s.g*30.)),.8);}
  vec2 e=edge(uv,k*.62,.5);float line=step(.5,max(e.x*1.1,e.y*.85));
  float l=Lu(g.c),sat=max(g.c.r,max(g.c.g,g.c.b))-min(g.c.r,min(g.c.g,g.c.b));
  // neutrals lean salmon in the light and plum out of it; loud paint stays loud and only drops in value
  float t=step(.46,g.lit*.8+.22*g.N.y+.10),n=1.-smoothstep(.16,.42,sat);
  vec3 lit=mix(g.c*vec3(1.08,1.,.94),mix(vec3(.16,.12,.17),vec3(.95,.68,.57),smoothstep(.08,.95,l)),n*.8),shd=mix(g.c*vec3(.62,.46,.60),mix(vec3(.10,.10,.11),vec3(.50,.37,.42),smoothstep(.10,.9,l)),n*.85);
  vec3 c=mix(shd,lit,t);c=mix(c,mix(g.c,g.c*vec3(1.05,.93,.86),n),g.unl);c+=g.glow*vec3(.30,.16,.06)*(1.-g.unl)*(1.-t);c=mix(c,g.c*vec3(1.1,1.,.92),g.em*.8);
  // walls are dirty in little square crumbs
  if(g.unl<.5){vec2 q=abs(g.N.y)>.6?g.W.xz:abs(g.N.x)>.6?g.W.zy:g.W.xy;float cr=h1(floor(q*vec2(7.,14.)));c*=1.-.13*step(.80,vn(q*.55+3.))*step(.55,cr);c*=1.+.07*step(.975,cr);}
  float f=(1.-exp(-max(g.dist-9.5,0.)*.085));c=mix(c,air,f*.93);
  return mix(c,mix(vec3(.075,.06,.08),air*.55,f*.8),line*step(g.z,120.));
}`,"sludge-2":`
vec3 look(Px g0){
  vec2 b=vec2(2.*uPx);vec2 cell=floor(gl_FragCoord.xy/b);float roll=(vn(vec2(cell.y*.05,uTime*2.))-.5)*1.6;
  vec2 uv=(cell+.5+vec2(roll,0.))*b/uRes;Px g=rd(uv);vec2 e=edge(uv,2.*uPx,.42);float line=step(.5,e.x)*step(g.z,60.);
  if(g.sky){float y=g.V.y+.05*sin(g.V.x*7.+uTime*.2)+.04*sin(g.V.z*9.-uTime*.15);vec3 s=mix(vec3(1.,.62,.30),vec3(1.,.42,.55),smoothstep(-.35,.08,y));s=mix(s,vec3(.52,.36,.86),smoothstep(.05,.5,y));s=mix(s,vec3(.16,.62,.78),smoothstep(.45,1.,y));
    vec3 sd=normalize(vec3(-.35,.13,-.93));float a=dot(g.V,sd);s=mix(s,vec3(1.,.93,.55),step(.985,a)*step(.25,fract((g.V.y)*46.)+step(.15,g.V.y)));return s;}
  vec3 a=texture(t0,uv+vec2(3.*uPx/uRes.x,0.)).rgb,d=texture(t0,uv-vec2(3.*uPx/uRes.x,0.)).rgb;vec3 c=vec3(mix(g.c.r,a.r,.6),g.c.g,mix(g.c.b,d.b,.6));
  float up=g.N.y*.5+.5;vec3 sh=mix(vec3(.60,.30,.86),vec3(1.08,1.,.86),clamp(up*.45+g.lit*.8,0.,1.));c=mix(c*sh,c,g.unl);
  float fr=pow(1.-abs(dot(g.N,g.V)),3.);c+=fr*vec3(1.,.45,.25)*.35*(1.-g.unl);c=mix(c,vec3(1.,.95,.7),g.em*.4);
  c=mix(c,vec3(1.,.55,.50),(1.-exp(-max(g.dist-10.,0.)*.014))*.7);c=mix(c,vec3(.28,.07,.33),line*.92);
  return c*(1.-.05*mod(cell.y,2.));
}`,"mars-express":`
vec3 grade(vec3 c){float l=Lu(c);c=mix(vec3(l),c,.88);c=mix(c*vec3(.80,.98,1.10)+vec3(.0,.012,.022),c*vec3(1.07,1.,.92),smoothstep(.12,.75,l));return (c-.5)*1.10+.5;}
vec3 look(Px g){
  if(g.sky)return vec3(.03,.06,.08);
  bool set=g.unl>.9;vec3 c=g.c;
  if(set){vec2 q=flatten(g.W,g.N);c*=.965+.07*fbm(q*1.3+3.*vn(q*.5));c=mix(c,floor(c*20.+.5)/20.,.35);c*=feet(g.W,g.N);}
  else if(g.unl>.8){}
  else {float t=smoothstep(.36,.40,g.lit*.7+.26*g.N.y+.10);vec3 b=c*(.55+.45*g.glow);c=mix(b*vec3(.42,.56,.68),b*vec3(1.02,1.06,1.04)*1.05,t);float rim=pow(1.-abs(dot(g.N,g.V)),3.);c+=vec3(.25,.75,.72)*step(.55,rim)*.30*step(0.,-g.N.x);c+=g.em*g.c*.8;
    vec2 e=edge(uv0,1.05*uPx,.62);c=mix(c,vec3(.05,.07,.10),clamp(max(e.x,e.y*.8),0.,1.)*.92);}
  vec3 bl=vec3(0.);for(int i=0;i<12;i++){float f=float(i);vec2 k=vec2(cos(f*2.4),sin(f*2.4))*(5.+f*6.)*uPx/uRes;vec3 s=texture(t0,uv0+k).rgb;bl+=s*smoothstep(.86,1.,Lu(s))*(1.-f*.07);}c+=bl*vec3(.030,.044,.046);
  c=mix(c,vec3(.30,.47,.50),(1.-exp(-max(g.dist-3.,0.)*.018))*.8);
  // cold air lies on the floor and creeps
  {vec2 q=g.W.xz*.9;float m=fbm(q+vec2(uTime*.06,uTime*.03)+fbm(q*1.7-uTime*.05)),h=g.W.y-.55*m;c=mix(c,vec3(.52,.68,.70),smoothstep(.42,-.12,h)*(.25+.55*m)*smoothstep(.8,3.5,g.dist)*.75);}
  vec2 v=uv0-.5;return grade(max(c,0.))*(1.07-.75*dot(v,v))+(h1(gl_FragCoord.xy+uTime)-.5)*.022;
}`,photograph:`
float coc(Px g){return uOff>.5?smoothstep(.05,.6,.62-g.W.y):smoothstep(5.,16.,g.z)*.5;}
vec3 col(Px g){if(g.sky)return vec3(.05,.04,.035);if(g.unl>.8){if(g.unl<.9)return g.c*vec3(.93,.87,.78);vec3 q=g.c*g.c*2.9;q=q*(1.+q*.12)/(1.+q*.62);q=mix(vec3(dot(q,vec3(.21,.72,.07))),q,.88);return sqrt(q)*feet(g.W,g.N);}
  float up=g.N.y*.5+.5;vec3 k=normalize(vec3(-8.6,1.6,-41.)-g.W);vec3 L=vec3(.92,1.,1.08)*max(dot(g.N,k)*.6+.4,0.)*.8+vec3(1.,.78,.55)*(.18+.42*up);vec3 c=g.c*g.c*.55+g.c*.45;c=c*L;vec3 H=normalize(k-g.V);c+=.12*pow(max(dot(g.N,H),0.),24.);return c+g.em*g.c*.9;}
vec3 look(Px g){
  float R=coc(g);vec3 c=col(g);float w=1.;if(R>.03){float rot=h1(gl_FragCoord.xy)*6.28;for(int i=0;i<26;i++){float f=float(i);float a=f*2.39996+rot,r=sqrt((f+.5)/26.)*R*13.*uPx;Px s=rd(uv0+vec2(cos(a),sin(a))*r/uRes);float k=coc(s)>.03||s.z>g.z?1.:.0;vec3 q=col(s);k*=1.+3.*smoothstep(.75,1.,Lu(q));c+=q*k;w+=k;}c/=w;}
  float l=Lu(c);c=mix(vec3(l),c,1.10);c=mix(c*vec3(.96,.98,1.06),c*vec3(1.04,1.,.94),smoothstep(.1,.7,l));c=c*c*(3.-2.*c)*.30+c*.70;
  vec2 v=uv0-.5;return c*(1.06-.9*dot(v,v))+(h1(gl_FragCoord.xy+fract(uTime)*91.)-.5)*.030;
}`,"ligne-claire":`
vec3 look(Px g){
  vec2 px=gl_FragCoord.xy/uPx,R=uRes/uPx;vec2 m=min(px,R-px);float bd=min(m.x,m.y);if(bd<9.)return vec3(.985,.975,.94);if(bd<11.4)return vec3(.06,.06,.09);
  vec2 e=edge(uv0,.92*uPx,.86);float line=max(e.x,e.y*.95);if(g.z>60.)line=e.x*.8;
  vec3 c=g.c;if(g.sky)return mix(vec3(.985,.95,.80),vec3(.60,.80,.90),step(.16+.0*g.V.y,g.V.y));
  if(g.unl>.8&&g.unl<.9){float l=Lu(c);c=l<.24?vec3(.13,.14,.24):l<.46?vec3(.36,.52,.72):l<.70?vec3(.95,.72,.42):vec3(.99,.95,.82);c=mix(c,g.c,.38);line=e.x;}
  float t=step(.30,g.lit);if(abs(g.N.y)>.7||g.dist>40.){c=mix(c*vec3(.80,.85,.93),c,max(t,g.unl));}
  else if(g.unl<.3)c=mix(c*vec3(.91,.93,.97),c,step(.0,dot(g.N.xz,vec2(.6,.8))));
  line=max(line,smoothstep(.1,.5,g.ink)*.95);c=mix(c,vec3(1.,.97,.80),g.em*.5);
  return mix(c,vec3(.07,.07,.11),clamp(line,0.,1.));
}`,gridlock:`
vec3 look(Px g){
  vec2 px=gl_FragCoord.xy/uPx;vec2 j=(vec2(vn(px/13.),vn(px/13.+40.))-.5)*1.7*uPx/uRes;
  if(g.sky){return mix(vec3(.80,.77,.70),vec3(.62,.66,.68),smoothstep(0.,.5,g.V.y))-.09*fbm(px*.03)-.05*vn(px*.8);}
  vec2 e=edge(uv0+j,.95*uPx,.80);float line=max(e.x,e.y*.85)*(.70+.5*vn(px/17.));
  vec3 c=mix(g.c,vec3(Lu(g.c)),.24)*.97+.02;if(g.unl>.8&&g.unl<.9)c=mix(c,floor(c*6.+.5)/6.,.5);
  vec2 q=flatten(g.W,g.N);float sh=1.-smoothstep(.18,.62,g.lit+.16*(vn(q*4.)-.5));float ab=1.-g.unl;
  c*=1.-.40*sh*ab;float dirt=fbm(q*2.3)*.6+fbm(q*9.)*.4;c*=1.-.34*smoothstep(.42,.75,dirt)*ab;c=mix(c,c*vec3(.93,.88,.78),.5*ab);
  // pen hatching, close up only, along the form
  float k=smoothstep(26.,9.,g.dist);float h=abs(fract((px.x+px.y*.8+3.*vn(px/20.))/4.2)-.5);c=mix(c,vec3(.16,.14,.15),(1.-smoothstep(.10,.22,h))*step(.55,sh+.30*(vn(px/11.)-.5))*.55*ab*max(k,.4));
  float sp=step(.955,h1(floor(q*34.)))*step(.45,vn(q*2.))*k*ab;c=mix(c,vec3(.17,.15,.15),sp*.7);
  line=max(line,smoothstep(.1,.5,g.ink)*.75);c=mix(c,vec3(.10,.09,.10),clamp(line,0.,1.)*.95);
  c=mix(c,vec3(.74,.72,.68),(1.-exp(-max(g.dist-22.,0.)*.012))*.75);return c*(1.02-.07*vn(px*.7));
}`,"bottle-ink":`
vec3 look(Px g){
  vec2 px=gl_FragCoord.xy/uPx;if(g.sky)return vec3(1.,.745,.02);
  vec2 j=(vec2(vn(px/19.),vn(px/19.+40.))-.5)*1.9*uPx/uRes;float pen=1.5*uPx*clamp(1.2-g.z*.018,.5,1.05)*(.75+.55*vn(px/30.));
  vec2 e=edge(uv0+j,pen,.70);float line=max(e.x,e.y);vec3 c=g.c,ink=vec3(.02,.018,.02);
  float leaf=step(.3,g.unl)*step(g.unl,.45);
  if(g.unl>.8&&g.unl<.9){float l=Lu(c);c=mix(c,floor(c*4.+.5)/4.,.75);}
  float nl=dot(g.N,uSun);vec2 q=flatten(g.W,g.N);float L=lod(g.dist,.16);
  vec2 k=q/L*15.;vec2 id=floor(k);vec2 f=fract(k)-.5-(vec2(h1(id),h1(id+7.))-.5)*.55;float dotr=length(f*vec2(1.,1.3));
  if(leaf>.5){float t=clamp(g.lit*1.05+.10+.5*(vn(q*1.6)-.5),0.,1.);float d=1.-smoothstep(.0,.10,dotr-(.80-t*1.02));c=mix(c,ink,d);line=max(e.x*.8,0.);}
  else if(g.unl<.3){
    float castS=(1.-smoothstep(.40,.44,g.lit))*step(.12,nl);float fray=vn(q*5./L);
    float solid=castS*step(.0,1.);float near=smoothstep(.40,.60,g.lit);
    c=mix(c,c*vec3(.70,.66,.72),(1.-step(.10,nl))*.9);
    float fl=step(.965,h1(id+3.))*step(dotr,.22);c=mix(c,ink,solid*(1.-fl)*(g.N.y>.7?1.:.86));
    c=mix(c,ink,step(dotr,.36*(1.-near))*step(.12,nl)*step(.45,fray)*(1.-solid));
    float pit=step(.86,h1(id+11.))*step(dotr,.20)*step(.62,vn(q*1.3/L));c=mix(c,ink,pit*step(.7,abs(g.N.y)+step(g.dist,14.)));
  }
  line=max(line,smoothstep(.12,.45,g.ink));c=mix(c,vec3(1.,.95,.75),g.em*.35);return mix(c,ink,clamp(line*1.15,0.,1.));
}`,"night-vendor":`
vec3 look(Px g){
  vec2 px=gl_FragCoord.xy/uPx;vec3 ink=vec3(.035,.02,.065);if(g.sky)return vec3(.05,.03,.45);
  vec2 j=(vec2(vn(px/28.),vn(px/28.+40.))-.5)*1.5*uPx/uRes;float pen=1.9*uPx*clamp(1.25-g.z*.03,.55,1.1)*(.6+.8*vn(px/40.+5.));
  vec2 e=edge(uv0+j,pen,.74);float line=max(e.x,e.y);vec3 c=g.c;vec2 q=flatten(g.W,g.N);
  if(g.unl>.8&&g.unl<.9){float l=Lu(c);c=mix(c,l<.22?vec3(.09,.05,.17):l<.45?mix(c,vec3(.45,.16,.62),.45):l<.72?c*1.12:mix(c,vec3(1.,.95,.88),.5),.8);line=e.x;}
  float light=.34*g.lit+.85*g.glow+.22*max(g.N.y,0.)+g.em*.8;
  float br=(vn(q*vec2(26.,2.2)+3.*vn(q*2.))-.5);float br2=(vn(q*vec2(2.2,30.)+3.*vn(q*2.)+9.)-.5);float bb=mix(br,br2,step(.5,fract(g.id*17.)));
  float ab=1.-g.unl;float a=smoothstep(.17,.185,light+bb*.17),m=smoothstep(.34,.355,light+bb*.20);
  vec3 dk=mix(ink,c*vec3(.20,.13,.42),.45),md=c*vec3(.62,.50,.80);vec3 s=mix(dk,mix(md,c,m),a);c=mix(c,s,ab);
  // halftone where the light runs out
  vec2 hp=mat2(.8,.6,-.6,.8)*px/4.6;float ht=length(fract(hp)-.5);c=mix(c,mix(dk,md,.35),step(ht,.36)*(1.-smoothstep(.0,.075,abs(light-.26+bb*.1)))*ab*.8);
  // hard shine
  vec3 H=normalize(uSun-g.V);float sp=pow(max(dot(g.N,H),0.),34.);vec3 H2=normalize(vec3(-.5,.35,.35)-g.V);sp=max(sp,pow(max(dot(g.N,H2),0.),60.));c=mix(c,vec3(1.,.96,.92),step(.62,sp+bb*.25)*ab);
  float rim=pow(1.-abs(dot(g.N,g.V)),4.);c=mix(c,vec3(.98,.30,.42),step(.72,rim+bb*.3)*ab*.6*a);
  line=max(line,smoothstep(.15,.5,g.ink));c=mix(c,vec3(1.,.93,.62),g.em*.25);c=mix(c,ink,clamp(line*1.1,0.,1.));
  float gr=vn(px*1.1)*.6+h1(floor(px))*.4;return c*(1.03-.10*gr);
}`,"record-shop":`
vec3 look(Px g){
  vec2 px=gl_FragCoord.xy/uPx;vec2 j=(vec2(vn(px/70.),vn(px/70.+40.))-.5)*1.3*uPx/uRes;
  float pen=1.28*uPx*clamp(1.2-g.z*.02,.72,1.05);
  vec2 e=edge(uv0+j,pen,.80);float line=max(e.x,e.y);
  vec3 c=g.c;if(g.sky)return vec3(.66,.81,.87);
  if(g.unl>.8&&g.unl<.9){float l=Lu(c);vec3 h=c/max(l,.02);float q=floor(clamp((l-.5)*1.35+.55,0.,1.)*3.99)/3.;c=clamp(mix(vec3(q),h*q,.9),0.,1.);line=e.x;}
  else c=mix(c,c*vec3(.985,.985,1.),0.);
  c=mix(c,vec3(1.,.93,.75),clamp(g.em,0.,1.)*.35);
  line=max(line,g.ink*smoothstep(.0,.35,g.ink));
  c=mix(c,vec3(.055,.05,.06),clamp(line,0.,1.));
  return c*(1.-.055*(vn(px*.85)-.5)-.05*(fbm(px*.22)-.5));
}`,bathhouse:`
vec3 look(Px g){
  vec2 px=gl_FragCoord.xy/uPx;float bo=floor(uTime*3.);
  vec2 j=(vec2(vn(px/54.+bo*3.1),vn(px/54.+40.+bo*1.7))-.5)*4.6*uPx/uRes;
  vec2 e=edge(uv0+j,.78*uPx,.90);
  vec2 j2=(vec2(vn(px/30.+80.),vn(px/30.+120.))-.5)*7.*uPx/uRes;vec2 e2=edge(uv0+j2,.6*uPx,.90);
  float line=max(e.x,e.y*.8);line=max(line,max(e2.x,e2.y*.6)*step(.66,vn(px/60.+17.)));
  vec3 c=g.c;vec3 ink=vec3(.10,.07,.12);
  if(g.unl>.8&&g.unl<.9){float l=Lu(c);c=mix(mix(vec3(.24,.12,.36),vec3(.93,.36,.60),smoothstep(.12,.45,l)),vec3(1.,.90,.88),smoothstep(.45,.8,l))*.45+c*.55;}
  // shade comes in cut shards, tinted by the thing itself, never grey
  vec2 q=flatten(g.W,g.N);vec2 vv=vor(q*vec2(1.1,1.6)+1.3*vn(q*.8));
  float sh=1.-smoothstep(.30,.32,g.lit+.22*(vv.x-.5));
  vec3 deep=c*vec3(.80,.66,.86);c=mix(c,deep,sh*(1.-g.unl)*.85);
  // wet highlights, cut out with scissors
  float hi=step(.835,vn(q*vec2(1.7,1.1)+9.))*step(.6,h1(floor(q*1.2)))*(1.-g.unl)*step(abs(g.N.y),.5);
  float rim=smoothstep(.0,.02,abs(vn(q*vec2(1.7,1.1)+9.)-.835));
  c=mix(c,mix(c,vec3(1.,.86,.93),.62),hi);line=max(line,(1.-rim)*step(.6,h1(floor(q*1.2)))*(1.-g.unl)*step(abs(g.N.y),.5)*.7);
  line=max(line,g.ink*.9);
  c=mix(c,ink,clamp(line,0.,1.)*.93);
  float gr=h1(floor(px*.95)+bo*.13)-.5,gb=h1(floor(px*.95)+31.+bo*.13)-.5;
  return c+vec3(gr,mix(gr,gb,.5),gb)*.115;
}`,"desert-ink":`
vec3 look(Px g){
  vec2 px=gl_FragCoord.xy/uPx;
  vec2 j=(vec2(vn(px/26.),vn(px/26.+40.))-.5)*2.6*uPx/uRes;
  float pen=1.75*uPx*clamp(1.25-g.z*.008,.62,1.)*(.72+.6*vn(px/48.+3.));
  vec2 e=edge(uv0+j,pen,.72);
  if(g.unl>.3&&g.unl<.7)e.y*=smoothstep(.45,.6,vn(px/34.+2.)); // billows: a few inner arcs only
  float line=max(e.x,e.y*.95*smoothstep(.2,.34,vn(px/21.+9.)));
  vec3 c=g.c;vec3 ink=vec3(.075,.068,.06);
  if(g.sky){float y=g.V.y;c=mix(vec3(.985,.86,.66),vec3(.56,.76,.76),smoothstep(-.02,.42,y));return c*(1.-.10*(fbm(px*.35)-.5)-.05*(vn(px*.9)-.5));}
  // cast shadow and shade side: one flat olive wash with a hand-cut edge
  float wob=(vn(flatten(g.W,g.N)*2.2/lod(g.dist,.12))-.5)*.09;
  float t=smoothstep(.33,.365,g.lit+wob);
  vec3 wash=c*vec3(.50,.52,.47)+vec3(.0,.015,.03);
  c=mix(c,wash,(1.-t)*(1.-g.unl));
  // slight warm bounce on up-facing stone keeps the fill from looking like plastic
  c*=1.+.05*(g.N.y-.4)*t;
  // pen marks
  float L=lod(g.dist,.16);vec2 q=flatten(g.W,g.N)/L;float up=step(.75,g.N.y);
  float dots=0.,dash=0.;
  {vec2 k=q*7.;vec2 id=floor(k);float on=step(.57,vn(q*.55+7.))*step(.5,h1(id+3.));vec2 f=fract(k)-.5-(vec2(h1(id),h1(id+9.))-.5)*.7;dots=on*(1.-smoothstep(.07,.13,length(f*vec2(.8,1.25))));}
  {float y=q.y*1.7+.55*vn(q*vec2(.5,.9))+.4*vn(q*.23);float f=abs(fract(y)-.5);float seg=step(.60,vn(vec2(q.x*1.1,floor(y)*5.3)))*step(.35,h1(vec2(floor(y),2.)));dash=(1.-smoothstep(.022,.05,f))*seg*(1.-up);
   float y2=q.x*.9+.8*vn(q*.6+4.);float f2=abs(fract(y2)-.5);dash=max(dash,(1.-smoothstep(.012,.03,f2))*step(.80,vn(vec2(floor(y2)*3.1,q.y*.8)))*(1.-up));}
  float rocky=1.-step(.5,g.em)-g.unl;
  float cool=step(g.c.r,g.c.b+.06); // white and metal things carry far fewer marks
  line=max(line,max(dots*mix(.3,1.,up),dash*(1.-cool))*max(rocky,0.)*.92*smoothstep(120.,60.,g.dist));
  line=max(line,g.ink*.95);
  c=mix(c,vec3(.97,.87,.70),clamp((g.dist-55.)/130.,0.,.55));line*=1.-clamp((g.dist-70.)/130.,0.,.6);
  c=mix(c,ink,line*(1.-g.em*.4));
  c*=1.-.17*(fbm(px*vec2(.42,.36))-.5)-.10*(vn(px*1.1)-.5);
  return c;
}`};En.enabled=!1;var d4={uBias:{value:.002},uOpen:{value:0},uAtlas:{value:null},uTime:{value:0},uShadow:{value:null},uShadowM:{value:new G},uSun:{value:new U(.42,.84,.34).normalize()},uOff:{value:0},uClip:{value:[0,1,2].map(()=>new ur(0,0,0,9))},uWho:{value:[new ur(0,-99,0,0),new ur(0,-99,0,0)]},uLights:{value:Array.from({length:6},()=>new ur(0,-99,0,1))}},f4=`
#ifdef BAKED
in float gloss; out float vG;
#endif
#include <skinning_pars_vertex>
in vec3 tint; in vec4 info; // info: object id, pattern, emission, unlit
uniform float uOid; uniform vec4 uInfo; uniform vec3 uColor;
out vec3 vW; out vec3 vN; out vec3 vC; out vec2 vUv; flat out vec4 vI;
void main(){
  vec4 p=vec4(position,1.); vec3 n=normal; vC=uColor; vI=vec4(uOid,uInfo.yzw);
  #ifdef TINTED
    vC=tint;
  #endif
  #ifdef BATCH
    vC=tint; vI=info; vI.zw=max(vI.zw,uInfo.zw);
  #endif
  #ifdef USE_SKINNING
    mat4 bX=getBoneMatrix(skinIndex.x),bY=getBoneMatrix(skinIndex.y),bZ=getBoneMatrix(skinIndex.z),bW=getBoneMatrix(skinIndex.w);mat4 sk=bindMatrixInverse*(skinWeight.x*bX+skinWeight.y*bY+skinWeight.z*bZ+skinWeight.w*bW)*bindMatrix;p=sk*p;n=mat3(sk)*n;
  #endif
  #ifdef USE_INSTANCING
    p=instanceMatrix*p; n=mat3(instanceMatrix)*n; vI.x+=float(gl_InstanceID)*.37;
    #ifdef USE_INSTANCING_COLOR
      vC*=instanceColor;
    #endif
  #endif
  vec4 w=modelMatrix*p; vW=w.xyz; vN=normalize(mat3(modelMatrix)*n); vUv=uv;
  #ifdef BAKED
    vG=gloss;
  #endif
  gl_Position=projectionMatrix*viewMatrix*w;
}`,p4=`
precision highp float; precision highp sampler2D;
layout(location=0) out vec4 g0; layout(location=1) out vec4 g1; layout(location=2) out vec4 g2;
in vec3 vW; in vec3 vN; in vec3 vC; in vec2 vUv; flat in vec4 vI;
uniform float uRoom,uTime; uniform vec3 uSun; uniform vec4 uLights[6]; uniform sampler2D uShadow; uniform float uBias,uOpen; uniform sampler2D uAtlas; uniform mat4 uShadowM; uniform vec3 uFlash; uniform float uOff; uniform vec4 uClip[3];
#ifdef MAP
uniform sampler2D map;
#endif
#ifdef BAKED
uniform sampler2D uEnv;uniform vec3 uBoxA,uBoxB,uBoxC;in float vG;
#endif
${s4}
float ln(float x,float w){float f=abs(fract(x-.5)-.5),k=max(fwidth(x),1e-4);return (1.-smoothstep(w,w+k*1.2,f))*(1.-smoothstep(.12,.4,k));}
vec2 oct(vec3 n){n/=abs(n.x)+abs(n.y)+abs(n.z);if(n.z<0.)n.xy=(1.-abs(n.yx))*vec2(n.x<0.?-1.:1.,n.y<0.?-1.:1.);return n.xy*.5+.5;}
float shadow(vec3 w,float nl){vec4 s=uShadowM*vec4(w+vN*.03,1.);vec3 c=s.xyz*.5+.5;if(any(lessThan(c,vec3(0.)))||any(greaterThan(c,vec3(1.))))return 1.;
  vec2 S=vec2(textureSize(uShadow,0)),t=c.xy*S-.5,f=fract(t);ivec2 b=ivec2(floor(t));float r=0.,z=c.z-uBias*(1.-.6*nl); // tent filter: thresholded later, it gives a smooth hand-cut contour
  for(int y=-1;y<=2;y++)for(int x=-1;x<=2;x++){float wx=x==-1?1.-f.x:x==2?f.x:1.,wy=y==-1?1.-f.y:y==2?f.y:1.;r+=wx*wy*step(z,texelFetch(uShadow,b+ivec2(x,y),0).r);}return r/9.;}
void main(){
  for(int i=0;i<3;i++)if(dot(uClip[i].xyz,vW)>uClip[i].w)discard;
  vec3 n=normalize(vN); if(!gl_FrontFacing)n=-n;
  vec3 c=vC; float ink=0.,glow=0.; float pat=floor(vI.y+.5);
  #ifdef MAP
    vec4 t=texture(map,vUv); if(t.a<.45)discard; c*=t.rgb;
  #endif
  #ifdef BAKED // light and colour come from Blender; what shines is added here, because it depends on where you stand
    vec3 I=normalize(vW-cameraPosition),rr=reflect(I,n),ta=(uBoxA-vW)/rr,tb=(uBoxB-vW)/rr,tm=max(ta,tb);vec3 e=vW+rr*max(0.,min(tm.x,min(tm.y,tm.z)))-uBoxC;e=normalize(e);
    vec2 eu=vec2(atan(e.x,-e.z)/6.28318+.5,asin(clamp(e.y,-1.,1.))/3.14159+.5);float gs=vG*(.8+.4*vn(vW.xz*3.+vW.y*2.));float fr=mix(.035+.30*gs*gs,1.,pow(1.-max(dot(-I,n),0.),5.)*.75)*smoothstep(.02,.35,gs);
    vec3 en=textureLod(uEnv,eu,mix(5.5,.6,gs)).rgb;c+=en*en*fr*1.35*(1.-c*.4);g0=vec4(c,(uRoom+.5)/32.);g1=vec4(oct(n),.5,0.);g2=vec4(1.,0.,0.,.95);return;
  #endif
  vec3 an=abs(n); vec2 q=an.y>.6?vW.xz:(an.x>an.z?vW.zy:vW.xy);
  #ifdef PAT // the drawn patterns are most of the compile time, so only what uses them pays
  float far=pat==17.?1.:smoothstep(30.,8.,length(vW-cameraPosition)-uOff);
  if(pat==1.){ink=max(ln(q.x/.3,.02),ln(q.y/.3,.02))*.75;c*=.96+.08*h1(floor(q/.3+.5));}                          // square tile
  else if(pat==2.){vec2 b=q/vec2(.5,.2);b.x+=.5*mod(floor(b.y+.5),2.);ink=max(ln(b.x,.012),ln(b.y,.03));c*=.9+.18*h1(floor(b+.5));}   // brick
  else if(pat==3.){vec2 k=floor(q/.6);c=mix(c,c*.32,mod(k.x+k.y,2.));}                                              // checker
  else if(pat==4.){float b=q.y/.22;ink=max(ln(b,.02),ln(q.x/2.3+h1(vec2(floor(b+.5),2.)),.002));ink=max(ink,step(.985,vn(vec2(q.x*1.5,q.y*50.)))*.4);c*=.93+.14*h1(vec2(floor(b+.5),1.));} // planks
  else if(pat==5.){vec2 v=vor(q*3.6);ink=1.-smoothstep(.05,.05+fwidth(q.x)*7.,v.y-v.x);c*=.94+.1*h1(floor(q*2.));}    // cobble
  else if(pat==6.){vec2 k=q*7.;vec2 f=fract(k)-.5;float s=mod(floor(k.x)+floor(k.y),2.);f=s>.5?f:f.yx;ink=step(abs(f.x),.09)*step(abs(f.y),.32)*.5;} // tread plate
  else if(pat==7.){float d=fbm(q*.35);c=mix(c,c*vec3(.92,.86,.8),smoothstep(.45,.62,d));vec2 k=vec2(q.x*2.2+d*3.,q.y*9.);ink=step(.86,vn(k))*step(.6,vn(q*.9))*.9;}          // sand
  else if(pat==8.){vec2 k=q*.8+vec2(uTime*.06,uTime*.04)+.35*vn(q*1.4+uTime*.15);vec2 v=vor(k*vec2(1.,1.9));float e=v.y-v.x;c=mix(c,vec3(.96,.98,1.),step(e,.075)*step(.42,vn(q*.7-uTime*.1)));c=mix(c,c*vec3(.55,.75,.9),step(.62,vn(k*1.3+9.)));ink=(1.-smoothstep(.0,.03,abs(e-.09)))*.8*step(.35,vn(q*1.1));} // water
  else if(pat==9.){float d=fbm(q*1.3);c*=.92+.14*step(.5,d);ink=(1.-smoothstep(.0,.012,abs(fbm(q*.8)-.5)))*step(.55,vn(q*.6))+step(.93,vn(q*16.))*.6;}  // asphalt
  else if(pat==10.){ink=ln(q.y/.09,.08)*.5;}                                                                       // corrugated
  else if(pat==11.){vec2 k=abs(fract(q*1.6)-.5);ink=ln((abs(fract(q.x*1.6)-.5)+abs(fract(q.y*1.6)-.5))*2.,.05);c=mix(c,c*vec3(1.15,.8,.7),step(k.x+k.y,.25));} // jaali diamonds
  else if(pat==12.){float a=atan(vW.y-1.9,vW.x);c=mix(c,c*.45,step(.5,fract(a/6.2831*8.+vW.z*.16)));}               // spiral, used by tunnels
  else if(pat==13.){c*=.9+.2*step(.5,fract(q.y*1.4));}                                                              // stripes
  else if(pat==14.){vec2 k=floor(q*vec2(5.,9.));float on=step(.55,h1(k+floor(uTime*1.5+h1(k)*9.)));vec2 f=fract(q*vec2(5.,9.))-.5;if(abs(f.x)<.3&&abs(f.y)<.22){c=mix(vec3(.05,.1,.14),mix(vec3(.2,.95,.8),vec3(1.,.55,.2),step(.8,h1(k+3.))),on);glow=on*.8;}} // server lamps
  else if(pat==16.){ink=max(ln(q.x/1.2,.006),ln(q.y/1.2,.006))*.7;c*=.97+.05*h1(floor(q/1.2+.5));} // ceiling panels
  else if(pat==19.){vec2 k=q/vec2(1.05,1.05);ink=max(ln(k.x,.007),ln(k.y,.007));} // big flat floor tiles
  else if(pat==20.){vec2 w=q+vec2(vn(q*1.1+3.)-.5,vn(q*1.1+19.)-.5)*.2+(vec2(vn(q*5.),vn(q*5.+7.))-.5)*.02;vec2 k=w/.46;float a=ln(k.x,.011),b2=ln(k.y,.011);ink=max(a*step(.13,vn(vec2(floor(k.x+.5)*3.7,q.y*1.3))),b2*step(.13,vn(vec2(q.x*1.3,floor(k.y+.5)*3.7))));} // tiles ruled by hand
  else if(pat==21.){vec2 k=q*vec2(.55,1.5)+vec2(uTime*.05,0.)+.5*vn(q*1.1+uTime*.12);float w=vn(k*1.3);c=mix(c,c*vec3(.66,.82,.92),step(.6,w));c=mix(c,vec3(.99,.95,.98),step(.80,vn(k*2.1+11.)));ink=(1.-smoothstep(0.,.018,abs(w-.6)))*.8;} // water in flat cut-outs
  else if(pat==22.){vec2 k=(q+.10*vec2(vn(q*2.),vn(q*2.+5.)))/vec2(.115,.105);k.x+=.5*mod(floor(k.y+.5),2.);vec2 kc=floor(k+.5);ink=.8*max(ln(k.x+.22*(h1(kc.yy)-.5),.022),ln(k.y+.18*(vn(q*4.)-.5),.022))*step(length(vW-cameraPosition)-uOff,26.);c*=.93+.1*h1(kc);} // calcada, small hand-set stones
  else if(pat==18.)c*=texture(uAtlas,vUv).rgb;
  else if(pat==17.){float l=vUv.x*22.+.5*vn(vec2(vUv.x*9.,vUv.y*.5));float f=abs(fract(l)-.5);ink=(1.-smoothstep(.05,.13,f))*step(.42,vn(vec2(floor(l)*7.7,vUv.y*1.1)))*step(.2,h1(vec2(floor(l),3.)));} // speed lines
  else if(pat==23.){float s=fract(q.x*.62+q.y*.31+vI.x*.13),t=fract(q.x*.62+q.y*.31+vI.x*.13+.09);c=mix(c,vec3(1.),.62*(step(.0,s)*step(s,.13)+step(.0,t-.18)*step(t,.205)));c*=1.-.07*step(.62,s)*step(s,.86);} // sheet steel: a few flat bars of light
  else if(pat==24.){vec2 k=q/.5;vec2 f=abs(fract(k)-.5);float oc=f.x+f.y;c=mix(c,vec3(.75,.12,.10),step(oc,.17));ink=max(ln(oc/.34+.0,.03)*0.+(1.-smoothstep(.008,.02,abs(oc-.17))),max(ln(k.x+.5,.012),ln(k.y+.5,.012))*step(.17,oc))*.9;c*=.95+.08*h1(floor(k));} // bakery floor: cream tiles, red insets
  else if(pat==15.){vec2 f=fract(q*vec2(1.,1.))-.5;c=mix(c,vec3(1.,.9,.55),step(length(f),.04));}
  ink*=far;
  #endif
  float nl=max(dot(n,uSun),0.),sh=nl>0.?shadow(vW,nl):0.; float lit=min(nl,mix(0.,nl,sh)); if(uOpen>.5)lit=min(nl*1.6,sh)*.62; lit=clamp(.16+.92*lit+.12*n.y*.5+.36*max(dot(n,vec3(-.52,.1,-.85)),0.),0.,1.); // weak fill from the far side
  for(int i=0;i<6;i++){vec3 d=uLights[i].xyz-vW;float l=length(d);glow+=uLights[i].w*max(dot(n,d/l),.12)/(1.+l*l*.55);}
  g0=vec4(c+uFlash,(uRoom+.5)/32.); g1=vec4(oct(n),fract(vI.x*.61803)*.98+.01,vI.z); g2=vec4(lit,clamp(glow*.5,0.,1.),clamp(ink,0.,1.),vI.w);
}`,m4=new gc(new Uint8Array([255,255,255,255]),1,1);m4.needsUpdate=!0;var h4=1;function g4({room:e=0,color:t=`#ffffff`,map:n=null,batch:r=!1,emit:i=0,unlit:a=0,pat:o=0,side:s=0,instancing:c=!1,baked:l=null}={}){return new mp({glslVersion:xt,vertexShader:f4,fragmentShader:p4,side:s,defines:{...(r||o)&&!l&&{PAT:1},...r&&{BATCH:1},...n&&{MAP:1},...l&&{BAKED:1},...l?.tinted&&{TINTED:1}},uniforms:{...d4,uRoom:{value:e},uColor:{value:new K(t)},uOid:{value:h4+=1.37},uInfo:{value:new ur(0,o,i,a)},uFlash:{value:new U},map:{value:n||m4},...l&&{uEnv:{value:l.env},uBoxA:{value:new U(...l.a)},uBoxB:{value:new U(...l.b)},uBoxC:{value:new U(...l.c)}}}})}var _4=`out vec2 uv0; void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}`,v4=`
precision highp float; precision highp sampler2D; precision highp int;
in vec2 uv0; out vec4 o;
uniform sampler2D t0,t1,t2,tD,tS; uniform vec2 uRes; uniform mat4 uInvPV; uniform vec3 uCam; uniform float uNear,uFar,uTime,uPx;
uniform int uCur[10],uPrev[10]; uniform vec4 uWipe[10]; uniform int uHere;
${s4}
const int LOOKED[${r4.length}]=int[${r4.length}](${r4.map(e=>+(e.slug in u4)).join()});
vec4 P(int s,int r){return texelFetch(tS,ivec2(s,r),0);}
uniform float uOff; float lin(float d){return max(.2,uNear*uFar/(uFar-d*(uFar-uNear))-uOff);}
float L(vec3 c){return dot(c,vec3(.299,.587,.114));}
vec3 deoct(vec2 e){e=e*2.-1.;vec3 n=vec3(e,1.-abs(e.x)-abs(e.y));float t=max(-n.z,0.);n.x+=n.x>=0.?-t:t;n.y+=n.y>=0.?-t:t;return normalize(n);}
float hatch(vec2 p,float w){float f=abs(fract(p.y+.12*vn(p*vec2(.7,2.)))-.5);return 1.-smoothstep(w,w+.16,f);}
float glyph(vec2 f,float v){ // 5x7 marks that get denser with v
  vec2 g=floor(f*vec2(5.,7.));vec2 c=abs(g-vec2(2.,3.));
  if(v<.12)return 0.; if(v<.24)return step(c.x+abs(g.y-1.),.5); if(v<.38)return step(c.y,.5)*step(c.x,1.5); if(v<.52)return max(step(c.x,.5)*step(c.y,2.),step(c.y,.5)*step(c.x,2.));
  if(v<.66)return step(abs(c.x-c.y*.7),.6); if(v<.82)return max(step(1.5,c.x),step(2.5,c.y))*step(c.x,2.)*step(c.y,3.); return mod(g.x+g.y,2.)<.5||c.x<1.5?1.:0.;}
vec3 ramp(int s,float v){vec3 a=P(s,5).rgb,b=P(s,6).rgb,c=P(s,7).rgb,d=P(s,8).rgb;v=clamp(v,0.,1.)*3.;return v<1.?mix(a,b,v):v<2.?mix(b,c,v-1.):mix(c,d,v-2.);}
void main(){
  vec2 uv=uv0; ivec2 sz=textureSize(t0,0);
  // The room under this pixel picks the style; the sky belongs to the room the visitor stands in.
  float d0=texture(tD,uv).r; vec4 a0=texture(t0,uv); int room=d0>=1.?uHere:int(a0.a*32.); room=clamp(room,0,9);
  vec4 wh=uInvPV*vec4(uv*2.-1.,d0*2.-1.,1.); vec3 W=wh.xyz/wh.w;
  vec4 wi=uWipe[room]; float wd=d0>=1.?length(uCam-wi.xyz)+14.:distance(W,wi.xyz); wd+=1.1*(fbm(W.xz*.9+W.y*.7)-.5);
  int s=wd<wi.w?uCur[room]:uPrev[room]; if(LOOKED[s]==1)discard; float ring=wi.w>0.&&uCur[room]!=uPrev[room]?1.-smoothstep(0.,.13,abs(wd-wi.w)):0.;
  vec4 p0=P(s,0),p1=P(s,1),p2=P(s,2),p3=P(s,3),p4=P(s,4),p7=P(s,7),p8=P(s,8),p9=P(s,9),pa=P(s,10),pb=P(s,11),pc=P(s,12),pd=P(s,13);
  int special=int(P(s,6).a+.5); float ps=uPx;
  vec2 cell=vec2(0.); float term=0.;
  if(special==1){vec2 cs=vec2(5.6,9.)*ps;vec2 k=uv*uRes/cs;cell=fract(k);uv=(floor(k)+.5)*cs/uRes;}
  float boil=pd.a>0.?floor(uTime*pd.a):0.;
  // hand wobble moves only where the line is looked up, so colour and line drift apart slightly like print
  vec2 jit=(vec2(vn(uv*uRes/(38.*ps)+boil*7.1),vn(uv*uRes/(38.*ps)+31.+boil*3.7))-.5)*p1.x*2.2*ps/uRes; vec2 lu=uv+jit;
  vec4 a=texture(t0,uv),n=texture(t1,uv),g=texture(t2,uv); float d=texture(tD,uv).r; bool sky=d>=1.;
  vec4 wp=uInvPV*vec4(uv*2.-1.,d*2.-1.,1.); W=wp.xyz/wp.w; vec3 N=deoct(n.xy); float dist=sky?200.:max(.2,distance(W,uCam)-uOff);
  vec3 V=normalize(W-uCam);
  vec4 q=uv0==uv?p9:p9;
  // ---- lines
  vec4 ln0=texture(t1,lu); float ld=texture(tD,lu).r; float z=lin(ld); vec3 LN=deoct(ln0.xy); float roomL=texture(t0,lu).a;
  float lw=p0.a*ps*clamp(1.3-z*.045,.5,1.2)*(1.+p1.x*.25*(vn(uv*uRes/(90.*ps))-.5)); float e=0.,ei=0.;
  if(p0.a>0.){for(int i=0;i<4;i++){float an=.3927+float(i)*.7854;vec2 r=vec2(cos(an),sin(an))*lw/uRes;
    float dp=texture(tD,lu+r).r,dm=texture(tD,lu-r).r;vec4 np=texture(t1,lu+r),nm=texture(t1,lu-r);
    float zp=lin(dp),zm=lin(dm);
    float bend=abs(1./zp+1./zm-2./z)*z; float cut=smoothstep(.035,.07,bend);
    e+=max(step(.004,abs(np.z-ln0.z)),cut)+max(step(.004,abs(nm.z-ln0.z)),cut);
    ei+=step(dot(deoct(np.xy),LN),.82)+step(dot(deoct(nm.xy),LN),.82);}}
  float line=smoothstep(.06,.5,e/8.); line=max(line,smoothstep(.12,.6,ei/8.)*p1.z*.85); line*=smoothstep(95.,40.,z);
  line=max(line,texture(t2,lu).b*p1.w*.8*step(.01,p0.a));
  float brk=p1.y>0.?smoothstep(p1.y,p1.y+.14,vn(uv*uRes/(17.*ps)+5.)):1.; line*=mix(1.,brk,.9);
  // ---- colour
  vec3 c=a.rgb; float unlit=g.a; vec3 ink=p0.rgb;
  if(sky){
    float y=clamp(V.y*1.35+.12,0.,1.); c=mix(pb.rgb,pa.rgb,smoothstep(0.,.8,y));
    if(pa.a>0.){vec2 k=V.xz/(abs(V.y)+.22)*1.3+vec2(uTime*.006,0.);float f=fbm(k);float cl=smoothstep(.55,.57,f)*step(.02,V.y);vec3 cc=mix(pb.rgb,vec3(1.),.55);c=mix(c,cc,cl*pa.a);c=mix(c,mix(cc,p2.rgb,.35),smoothstep(.64,.65,f)*cl*pa.a);line=max(line,(1.-smoothstep(.003,.009,abs(f-.56)))*step(.02,V.y)*pa.a*step(.5,p0.a)*brk);}
    if(pb.a>0.){vec2 k=V.xy/(abs(V.z)+.3)*42.;c+=step(.985,h1(floor(k)))*step(length(fract(k)-.5),.22)*pb.a;}
  } else {
    float lum=L(c); c=mix(vec3(lum),c,mix(p4.x,1.,unlit*.6)); c=(c-.5)*mix(p4.y,1.,unlit)+.5; c*=mix(pc.rgb,vec3(1.),unlit*.6); c=clamp(c,0.,1.);
    if(pc.a>0.){float lv=mix(pc.a,20.,unlit);c=mix(c,floor(c*lv+.5)/lv,.8);}
    float lit=g.r; float st=max(p3.x,1.); float tone=st<1.5?smoothstep(.3,.34,lit):floor(clamp(lit,0.,.999)*st+.35)/(st-.0); tone=st<1.5?tone:clamp(tone,0.,1.);
    if(st>1.5&&st<2.5)tone=smoothstep(.40,.44,lit)*.8+smoothstep(.80,.84,lit)*.2;
    float dark=(1.-tone)*(1.-unlit)*(1.-n.a); float glow=g.g;
    dark*=1.-smoothstep(.15,.6,glow)*.75;
    // marks live on surfaces, not on the glass: project by dominant axis, spacing steps with distance
    vec3 an=abs(N); vec2 sp=an.y>.55?W.xz:(an.x>an.z?W.zy:W.xy); float lod=exp2(floor(log2(max(dist,1.)*.42))); vec2 hp=sp*(17./p3.z)/lod;
    int sh=int(p3.y+.5); float mk=0.;
    if(ramp(s,0.)!=ramp(s,1.)&&P(s,5).a>0.){float v=L(c);if(special==7)v=clamp(v*.35+glow*1.1+n.a*.5+tone*.14,0.,1.);else v*=1.-dark*.35;c=mix(c,ramp(s,v),P(s,5).a*(1.-unlit*.55));}
    vec3 sc=c*mix(vec3(1.),p2.rgb*1.15,1.)*1.; vec3 dk=mix(c,sc,p2.a);
    if(sh==0)c=mix(c,dk,dark);
    else if(sh==3){float sol=smoothstep(.45,.55,dark);float edge=smoothstep(.2,.45,g.r);c=mix(c,p2.rgb,sol*(1.-edge)*.96);float dots=step(vn(hp*3.),.42)*sol*edge;c=mix(c,p2.rgb,dots*p3.w);}
    else if(sh==4){vec2 k=mat2(.866,.5,-.5,.866)*gl_FragCoord.xy/(6.2*ps*p3.z);float r=length(fract(k)-.5);float dt=1.-smoothstep(-.06,.06,r-.62*sqrt(clamp(dark*.62,0.,1.)));c=mix(c,dk,dark*.55);c=mix(c,p2.rgb,dt*dark*p3.w);}
    else{ c=mix(c,dk,dark);
      if(sh==1)mk=hatch(mat2(.8,.6,-.6,.8)*hp,.13)*dark;
      if(sh==2)mk=step(.72,vn(hp*4.))*dark;
      if(sh==5){float f=abs(fract(hp.y*.55)-.5);float sg=step(.5,vn(vec2(hp.x*.32,floor(hp.y*.55)*7.3)));mk=(1.-smoothstep(.05,.14,f))*sg*dark*.9;mk=max(mk,step(.9,vn(hp*2.3))*step(.62,vn(hp*.21))*.8);}
      if(sh==6){float deep=1.-smoothstep(.1,.4,g.r);mk=hatch(mat2(.77,.64,-.64,.77)*hp,.1)*dark;mk=max(mk,hatch(mat2(.77,-.64,.64,.77)*hp,.09)*deep*dark);mk=max(mk,step(.93,vn(hp*2.6))*.5);}
      c=mix(c,ink,mk*p3.w*(1.-unlit)); }
    c+=pd.rgb*glow*.42*(1.-unlit)*(P(s,5).a>.5?0.:1.);
    if(p7.a>0.){float rf=pow(1.-max(dot(-V,N),0.),3.);float hi=step(.965,fract((W.x+W.y*1.4+W.z)*.23+dot(V,vec3(.6,.3,.2))))*step(.35,an.x+an.z);c+=p7.a*(.16*rf+hi*.13)*(1.-unlit);}
    c=mix(c,a.rgb*1.06,n.a*(P(s,5).a>.5?.0:.8));
    if(special==3){float w=fbm(sp*1.4);c=mix(c,vec3(1.),.22+.3*smoothstep(.4,.75,w));c*=1.-.16*(1.-smoothstep(0.,.035,abs(w-.5)));}
    if(special==4&&unlit<.5){vec2 k=sp*1.7;vec2 f=fract(k)-.5;float r=length(f),an2=atan(f.y,f.x);float pet=step(r,.2+.13*abs(cos(an2*4.)));vec3 fc=.55+.45*cos(6.283*(h1(floor(k))+vec3(0.,.33,.67)));float on=step(.45,h1(floor(k)+9.))*step(dist,16.);c=mix(c,fc,pet*on*.9);c=mix(c,vec3(1.,.95,.6),step(r,.09)*on);line=max(line,(1.-smoothstep(.0,.03,abs(r-.2-.13*abs(cos(an2*4.)))))*on*.8);}
    if(special==6){c=mix(c,c*vec3(.93,.95,.98),step(.5,fract(vn(vec2(sp.x*1.2,sp.y*22.))*2.))*.6);}
    float fg=1.-exp(-max(dist-5.,0.)*p9.a*1.3); c=mix(c,p9.rgb,clamp(fg,0.,.92)*(1.-n.a*.5)); line*=1.-clamp(fg,0.,.9)*.75;
  }
  if(p8.a>0.){vec3 bl=vec3(0.);for(int i=0;i<10;i++){float fi=float(i);float an=fi*2.4;vec2 r=vec2(cos(an),sin(an))*(4.+fi*4.5)*ps/uRes;float em=texture(t1,uv+r).a*step(texture(tD,uv+r).r,.99999);bl+=texture(t0,uv+r).rgb*em*(1.-fi*.07);}c+=bl*.1*p8.a;}
  c=mix(c,ink,clamp(line,0.,1.)*(1.-n.a*.35)*(1.-(special==1?1.:0.)));
  if(special==1){float v=clamp(pow(L(c)*1.5,.75)+line*.6,0.,1.);float gl=glyph(cell,v);c=mix(ramp(s,.05),ramp(s,.35+v*.65),gl);if(unlit>.5)c=mix(c,ramp(s,L(a.rgb)),.55);}
  if(special==2){vec2 k=gl_FragCoord.xy/(26.*ps);vec2 f=abs(fract(k)-.5);float gr=step(.48,max(f.x,f.y))*.08+step(.492,max(abs(fract(k.x/5.)-.5),abs(fract(k.y/5.)-.5)))*.12;c+=gr;}
  if(special==5&&pc.a<9.){c+=0.;}
  // ---- stock
  vec2 px=gl_FragCoord.xy/ps; if(p4.a>0.){float t=vn(px*.55)*.5+vn(px*vec2(.12,.5))*.3+vn(px*.05)*.2;c*=1.-(t-.35)*.2*p4.a;}
  if(p4.z>0.){float gn=h1(floor(px*.8)+fract(floor(uTime*8.)*.17));c+=(gn-.5)*p4.z*1.5;}
  c=mix(c,vec3(1.,.96,.86),ring*.85);
  o=vec4(clamp(c,0.,1.),(float(s)+(unlit>.7&&!sky?32.:0.))/64.); // alpha: style, plus a bit that keeps lettering crisp
}`,y4=`
precision highp float; in vec2 uv0; out vec4 o; uniform sampler2D tC; uniform vec2 uRes; uniform float uTime,uPx,uFade,uVig[24],uScan[24],uChroma[24],uPixel[24],uLevels[24]; uniform vec3 uFadeC; uniform float uBars;
${s4}
float L(vec3 c){return dot(c,vec3(.299,.587,.114));}
vec3 T(vec2 u){return texture(tC,u).rgb;}
float bayer(vec2 p){ivec2 i=ivec2(p)&3;int m[16]=int[16](0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5);return float(m[i.x+i.y*4])/16.-.47;}
void main(){
  vec2 uv=uv0; int s=int(texture(tC,uv).a*64.+.5); bool txt=s>=32; if(txt)s-=32; vec2 r=1./uRes; float pix=uPixel[s]*uPx*(txt?.42:1.);
  if(pix>1.2){uv=(floor(uv*uRes/pix)+.5)*pix/uRes;}
  vec3 c=T(uv);
  if(uPixel[s]<=1.&&!txt){ // fxaa-lite
    float a=L(T(uv+vec2(-r.x,-r.y))),b=L(T(uv+vec2(r.x,-r.y))),d=L(T(uv+vec2(-r.x,r.y))),e=L(T(uv+r)),m=L(c);
    float mn=min(m,min(min(a,b),min(d,e))),mx=max(m,max(max(a,b),max(d,e)));
    if(mx-mn>.06){vec2 g=vec2(-((a+b)-(d+e)),((a+d)-(b+e)));float k=1./(min(abs(g.x),abs(g.y))+max((a+b+d+e)*.03,.008));g=clamp(g*k,-6.,6.)*r;
      vec3 A=.5*(T(uv+g*-.1667)+T(uv+g*.1667));vec3 B=A*.5+.25*(T(uv-g*.5)+T(uv+g*.5));float lb=L(B);c=(lb<mn||lb>mx)?A:B;}
  }
  if(uChroma[s]>0.){vec2 q=(uv-.5)*uChroma[s]*uPx*2.4/uRes.y+vec2(uChroma[s]*.55*uPx*r.x,0.);if(txt)q*=.3;c.r=T(uv+q).r;c.b=T(uv-q).b;}
  if(uLevels[s]>0.&&uPixel[s]>1.){c=floor((c+bayer(floor(uv0*uRes/pix))/uLevels[s])*uLevels[s]+.5)/uLevels[s];}
  c*=1.-uScan[s]*(.5+.5*sin(uv0.y*uRes.y/uPx*2.1));
  vec2 v=uv0-.5; c*=1.-uVig[s]*smoothstep(.25,1.05,dot(v,v)*2.6);
  c*=smoothstep(0.,2.*r.y,min(uv0.y,1.-uv0.y)-uBars);
  o=vec4(mix(c,uFadeC,uFade),1.);
}`,b4=`precision highp float; in vec2 uv0; out vec4 o; uniform sampler2D tC; uniform vec2 uRes;
float L(vec3 c){return dot(c,vec3(.299,.587,.114));} vec3 T(vec2 u){return texture(tC,u).rgb;}
void main(){vec2 r=1./uRes,uv=uv0;vec3 c=T(uv);float a=L(T(uv+vec2(-r.x,-r.y))),b=L(T(uv+vec2(r.x,-r.y))),d=L(T(uv+vec2(-r.x,r.y))),e=L(T(uv+r)),m=L(c),mn=min(m,min(min(a,b),min(d,e))),mx=max(m,max(max(a,b),max(d,e)));
  if(mx-mn>.05){vec2 g=vec2(-((a+b)-(d+e)),((a+d)-(b+e)));float k=1./(min(abs(g.x),abs(g.y))+max((a+b+d+e)*.03,.008));g=clamp(g*k,-7.,7.)*r;vec3 A=.5*(T(uv+g*-.1667)+T(uv+g*.1667)),B=A*.5+.25*(T(uv-g*.5)+T(uv+g*.5));float l=L(B);c=(l<mn||l>mx)?A:B;}
  o=vec4(c,1.);}`,x4=`precision highp float; in vec2 uv0; out vec4 o; uniform sampler2D t0,t1,tD; uniform vec2 uCell;
void main(){vec3 b=vec3(0.);for(int j=0;j<4;j++)for(int i=0;i<4;i++){vec2 u=uv0+(vec2(i,j)-1.5)*.25*uCell;b+=texture(t0,u).rgb*step(.5,texture(t1,u).a)*step(texture(tD,u).r,.99999);}o=vec4(b/16.,1.);}`,S4=`precision highp float; in vec2 uv0; out vec4 o; uniform sampler2D tC; uniform vec2 uStep;
void main(){vec3 c=vec3(0.);float w=0.;for(int i=-14;i<=14;i++){float f=float(i),k=exp(-f*f/60.);c+=texture(tC,uv0+uStep*f).rgb*k;w+=k;}o=vec4(c/w,1.);}`,C4=class{constructor(e){this.r=new E2({canvas:e,antialias:!1,alpha:!0,powerPreference:`high-performance`,stencil:!1}),this.r.outputColorSpace=ht,this.r.toneMapping=0,this.r.autoClear=!1,this.r.info.autoReset=!1,this.scene=new Ti,this.cam=new mh(72,1,.06,160);let t=new gc(o4(),r4.length,14,D,v);t.needsUpdate=!0;let n={minFilter:o,magFilter:o};this.gb=new fr(4,4,{count:3,...n,depthTexture:new iu(4,4,_)}),this.rc=new fr(4,4,{depthBuffer:!1}),this.sm=new fr(2048,2048,{...n,depthTexture:new iu(2048,2048,_)}),d4.uShadow.value=this.sm.depthTexture,this.sun=new yh(-20,20,20,-20,.1,80),this.sun.layers.set(1),this.flat=new ds({side:2,colorWrite:!1}),this.u={t0:{value:this.gb.textures[0]},t1:{value:this.gb.textures[1]},t2:{value:this.gb.textures[2]},tD:{value:this.gb.depthTexture},tS:{value:t},tG:{value:null},uRes:{value:new H},uInvPV:{value:new G},uCam:{value:new U},uNear:{value:.06},uFar:{value:160},uTime:d4.uTime,uPx:{value:1},uOff:d4.uOff,uWho:d4.uWho,uCur:{value:new Int32Array(10)},uPrev:{value:new Int32Array(10)},uWipe:{value:Array.from({length:10},()=>new ur(0,0,0,1e3))},uHere:{value:0}};let r=e=>{let t=new Float32Array(24);return r4.forEach((n,r)=>t[r]=n[e]),{value:t}};this.f={tC:{value:this.rc.texture},uRes:this.u.uRes,uTime:d4.uTime,uPx:this.u.uPx,uFade:{value:0},uBars:{value:0},uFadeC:{value:new K(`#0b0b0d`)},uVig:r(`vig`),uScan:r(`scan`),uChroma:r(`chroma`),uPixel:r(`pixel`),uLevels:r(`levels`)};let i=(e,t)=>{let n=new nc(new ep(2,2),new mp({glslVersion:xt,vertexShader:_4,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1}));n.frustumCulled=!1;let r=new Ti;return r.add(n),r};this.u.uSun=d4.uSun,this.q1=i(v4,this.u),this.looks={};for(let e in u4){let t=r4.findIndex(t=>t.slug===e);this.looks[t]=i(c4+u4[e]+l4(t),this.u)}this.q2=i(y4,this.f),this.ortho=new uh,this.scale=1,this.ss=1,this.rooms=[0],this.resize()}resize(){let e=innerWidth,t=innerHeight,n=Math.min(devicePixelRatio||1,2)*this.scale;this.r.setPixelRatio(1);let r=Math.max(2,Math.round(e*n)),i=Math.max(2,Math.round(t*n)),a=Math.min(this.ss,2,3400/r),o=Math.round(r*a),s=Math.round(i*a);this.r.setSize(r,i,!1),this.gb.setSize(o,s),this.rc.setSize(o,s),this.u.uRes.value.set(o,s),this.u.uPx.value=Math.max(.6,Math.min(s,o*1.1)/900),this.cam.aspect=e/t,this.cam.updateProjectionMatrix()}setStyle(e,t,n){let r=this.u;n?(r.uPrev.value[e]=r.uCur.value[e],r.uCur.value[e]=t,r.uWipe.value[e].set(n.x,n.y,n.z,0)):(r.uCur.value[e]=r.uPrev.value[e]=t,r.uWipe.value[e].w=1e3)}async warm(e,t){let{r:n}=this,r=(e,t,r)=>{n.setRenderTarget(r),n.compile(e,t),n.setRenderTarget(null)};t&&(r(this.scene,this.cam,this.gb),r(this.q2,this.ortho,null));for(let t of e)r(this.looks[t]||this.q1,this.ortho,this.rc);for(let e=0;e<900&&!n.info.programs.every(e=>e.isReady());e++)await new Promise(e=>setTimeout(e,20))}over(e,t,n,r,i){let{r:a,u:o,cam:s,sun:c}=this,l=d4.uSun.value.set(...r).normalize(),u=.1015625,d=Math.round(n.x/u)*u,f=Math.round(n.z/u)*u;e.lay(s),c.right!==13&&(c.left=c.bottom=-13,c.right=c.top=13,c.far=80,c.updateProjectionMatrix()),c.position.set(d+l.x*40,l.y*40,f+l.z*40),c.lookAt(d,0,f),c.updateMatrixWorld(),d4.uBias.value=.0016,d4.uOpen.value=0,this.sm.width!==2048&&this.sm.setSize(2048,2048),d4.uShadowM.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),a.info.reset(),t.overrideMaterial=this.flat,a.setRenderTarget(this.sm),a.clear(),a.render(t,c),t.overrideMaterial=null,a.setRenderTarget(this.gb),a.setClearColor(0,0),a.clear(),a.render(e.deep,this.ortho),a.render(t,s),o.uInvPV.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse).invert(),s.getWorldPosition(o.uCam.value),o.uNear.value=s.near,o.uFar.value=s.far,e.q||=this.quad(i(e.key,{...this.u,uPen:e.uPen={value:1}})),e.uPen.value=e.pen*this.gb.width/innerWidth,e.b||=this.quad(new mp({glslVersion:xt,vertexShader:_4,fragmentShader:`precision highp float;in vec2 uv0;out vec4 o;uniform sampler2D t;void main(){o=texture(t,uv0);}`,uniforms:{t:this.f.tC},depthTest:!1,depthWrite:!1})),a.setRenderTarget(this.rc),a.setClearColor(0,0),a.clear(),a.render(e.q,this.ortho),a.setRenderTarget(null),a.setClearColor(0,0),a.clear(),a.render(e.b,this.ortho)}live(e,t,n){let{r,u:i,sun:a}=this,{scene:o,span:s}=e,c=d4.uSun.value.set(...e.sun).normalize(),l=s/1024*8,u=Math.round(n.x/l)*l,d=Math.round(n.z/l)*l;a.right!==s&&(a.left=a.bottom=-s,a.right=a.top=s,a.far=80,a.updateProjectionMatrix()),a.position.set(u+c.x*40,c.y*40,d+c.z*40),a.lookAt(u,0,d),a.updateMatrixWorld(),d4.uBias.value=e.bias||9e-4,d4.uOpen.value=0;let f=e.shadow||3072;this.sm.width!==f&&this.sm.setSize(f,f),d4.uShadowM.value.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),r.info.reset(),e.lid&&!e.flatm&&(r.localClippingEnabled=!0,e.flatm=new ds({side:2,colorWrite:!1,clippingPlanes:[new rs(new U(0,-1,0),e.lid)]})),o.overrideMaterial=e.flatm||this.flat,r.setRenderTarget(this.sm),r.clear(),r.render(o,a),o.overrideMaterial=null,r.setRenderTarget(this.gb),r.setClearColor(0,0),r.clear(),r.render(o,t),i.uInvPV.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).invert(),t.getWorldPosition(i.uCam.value),i.uNear.value=t.near,i.uFar.value=t.far,d4.uOff.value=0,e.q||=this.quad(new mp({glslVersion:xt,vertexShader:_4,fragmentShader:c4+e.look+`void main(){Px g=rd(uv0);o=vec4(clamp(look(g),0.,1.),1.);}`,uniforms:{...this.u,...e.uniforms},depthTest:!1,depthWrite:!1})),this.last||=this.quad(new mp({glslVersion:xt,vertexShader:_4,fragmentShader:b4,uniforms:{tC:this.f.tC,uRes:i.uRes},depthTest:!1,depthWrite:!1})),e.glow&&this.shine(),r.setRenderTarget(this.rc),r.render(e.q,this.ortho),r.setRenderTarget(null),r.render(this.last,this.ortho)}shine(){let{r:e,u:t}=this,n=(e,t)=>this.quad(new mp({glslVersion:xt,vertexShader:_4,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1})),r=Math.round(90*this.gb.width/this.gb.height);if(!this.g1){let e={depthBuffer:!1};this.g1=new fr(r,90,e),this.g2=new fr(r,90,e),this.cell={value:new H},this.lit=n(x4,{t0:t.t0,t1:t.t1,tD:t.tD,uCell:this.cell}),this.sx={value:new H},this.sy={value:new H},this.bx=n(S4,{tC:{value:this.g1.texture},uStep:this.sx}),this.by=n(S4,{tC:{value:this.g2.texture},uStep:this.sy})}this.g1.width!==r&&(this.g1.setSize(r,90),this.g2.setSize(r,90)),this.cell.value.set(1/r,1/90),this.sx.value.set(1/r,0),this.sy.value.set(0,1/90),t.tG.value=this.g1.texture,e.setRenderTarget(this.g1),e.render(this.lit,this.ortho),e.setRenderTarget(this.g2),e.render(this.bx,this.ortho),e.setRenderTarget(this.g1),e.render(this.by,this.ortho)}quad(e){let t=new nc(new ep(2,2),e);t.frustumCulled=!1;let n=new Ti;return n.add(t),n}render(e,t,n){let{r,u:i,cam:a,sun:o}=this;i.uWipe.value.forEach((t,n)=>{t.w<1e3&&(t.w+=e*(6+t.w*1.4),t.w>70&&(t.w=1e3,i.uPrev.value[n]=i.uCur.value[n]))});let s=n?n.span:20,c=d4.uSun.value.set(...n?.sun||[.42,.84,.34]).normalize(),l=s/1024*8,u=n?.ahead||0,d=Math.round(t.x/l)*l,f=Math.round((t.z-u)/l)*l,p=s*2;o.right!==s&&(o.left=o.bottom=-s,o.right=o.top=s,o.far=p*2,o.updateProjectionMatrix()),o.position.set(d+c.x*p,c.y*p,f+c.z*p),o.lookAt(d,0,f),o.updateMatrixWorld(),d4.uBias.value=n?.0011:.0021,d4.uOpen.value=+!!n;let m=n?3072:2048;this.sm.width!==m&&this.sm.setSize(m,m),d4.uShadowM.value.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),r.info.reset(),this.scene.overrideMaterial=this.flat,r.setRenderTarget(this.sm),r.clear(),r.render(this.scene,o),this.scene.overrideMaterial=null,r.setRenderTarget(this.gb),r.setClearColor(0,0),r.clear(),r.render(this.scene,a),i.uInvPV.value.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse).invert(),a.getWorldPosition(i.uCam.value),i.uNear.value=a.near,i.uFar.value=a.far,r.setRenderTarget(this.rc);let h=new Set;i.uHere.value,this.rooms.forEach(e=>{h.add(i.uCur.value[e]),h.add(i.uPrev.value[e])});let g=!1;for(let e of h)this.looks[e]?r.render(this.looks[e],this.ortho):g=!0;g&&r.render(this.q1,this.ortho),r.setRenderTarget(null),r.render(this.q2,this.ortho)}};new Int32Array(new Float64Array(1).buffer);function w4(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function T4(e){let t=new Map,n=new Map,r=e.clone();return E4(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function E4(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)E4(e.children[r],t.children[r],n)}var e3=class extends Sm{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new s3(e)}),this.register(function(e){return new c3(e)}),this.register(function(e){return new l3(e)}),this.register(function(e){return new v3(e)}),this.register(function(e){return new y3(e)}),this.register(function(e){return new b3(e)}),this.register(function(e){return new d3(e)}),this.register(function(e){return new f3(e)}),this.register(function(e){return new p3(e)}),this.register(function(e){return new m3(e)}),this.register(function(e){return new o3(e)}),this.register(function(e){return new h3(e)}),this.register(function(e){return new u3(e)}),this.register(function(e){return new _3(e)}),this.register(function(e){return new g3(e)}),this.register(function(e){return new i3(e)}),this.register(function(e){return new x3(e,r3.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new x3(e,r3.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new S3(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=Sh.extractUrlBase(e);a=Sh.resolveURL(t,this.path)}else a=Sh.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new Tm(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===C3){try{a[r3.KHR_BINARY_GLTF]=new E3(e)}catch(e){r&&r(e);return}i=JSON.parse(a[r3.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new T6(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case r3.KHR_MATERIALS_UNLIT:a[t]=new a3;break;case r3.KHR_DRACO_MESH_COMPRESSION:a[t]=new e6(i,this.dracoLoader);break;case r3.KHR_TEXTURE_TRANSFORM:a[t]=new t6;break;case r3.KHR_MESH_QUANTIZATION:a[t]=new n6;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function t3(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function n3(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var r3={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},i3=class{constructor(e){this.parser=e,this.name=r3.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new K(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],ht);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new xh(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new vh(s),o.distance=c;break;case`spot`:o=new gh(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),_6(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},a3=class{constructor(){this.name=r3.KHR_MATERIALS_UNLIT}getMaterialType(){return ds}extendParams(e,t,n){let r=[];e.color=new K(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],ht),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,mt))}return Promise.all(r)}},o3=class{constructor(e){this.parser=e,this.name=r3.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=n3(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},s3=class{constructor(e){this.parser=e,this.name=r3.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return n3(this.parser,e,this.name)===null?null:_p}extendMaterialParams(e,t){let n=n3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new H(e,e)}return Promise.all(r)}},c3=class{constructor(e){this.parser=e,this.name=r3.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return n3(this.parser,e,this.name)===null?null:_p}extendMaterialParams(e,t){let n=n3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},l3=class{constructor(e){this.parser=e,this.name=r3.KHR_MATERIALS_DISPERSION}getMaterialType(e){return n3(this.parser,e,this.name)===null?null:_p}extendMaterialParams(e,t){let n=n3(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},u3=class{constructor(e){this.parser=e,this.name=r3.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return n3(this.parser,e,this.name)===null?null:_p}extendMaterialParams(e,t){let n=n3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},d3=class{constructor(e){this.parser=e,this.name=r3.KHR_MATERIALS_SHEEN}getMaterialType(e){return n3(this.parser,e,this.name)===null?null:_p}extendMaterialParams(e,t){let n=n3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new K(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],ht)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,mt)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},f3=class{constructor(e){this.parser=e,this.name=r3.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return n3(this.parser,e,this.name)===null?null:_p}extendMaterialParams(e,t){let n=n3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},p3=class{constructor(e){this.parser=e,this.name=r3.KHR_MATERIALS_VOLUME}getMaterialType(e){return n3(this.parser,e,this.name)===null?null:_p}extendMaterialParams(e,t){let n=n3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new K().setRGB(i[0],i[1],i[2],ht),Promise.all(r)}},m3=class{constructor(e){this.parser=e,this.name=r3.KHR_MATERIALS_IOR}getMaterialType(e){return n3(this.parser,e,this.name)===null?null:_p}extendMaterialParams(e,t){let n=n3(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},h3=class{constructor(e){this.parser=e,this.name=r3.KHR_MATERIALS_SPECULAR}getMaterialType(e){return n3(this.parser,e,this.name)===null?null:_p}extendMaterialParams(e,t){let n=n3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new K().setRGB(i[0],i[1],i[2],ht),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,mt)),Promise.all(r)}},g3=class{constructor(e){this.parser=e,this.name=r3.EXT_MATERIALS_BUMP}getMaterialType(e){return n3(this.parser,e,this.name)===null?null:_p}extendMaterialParams(e,t){let n=n3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},_3=class{constructor(e){this.parser=e,this.name=r3.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return n3(this.parser,e,this.name)===null?null:_p}extendMaterialParams(e,t){let n=n3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},v3=class{constructor(e){this.parser=e,this.name=r3.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},y3=class{constructor(e){this.parser=e,this.name=r3.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},b3=class{constructor(e){this.parser=e,this.name=r3.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},x3=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},S3=class{constructor(e){this.name=r3.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==o6.TRIANGLES&&e.mode!==o6.TRIANGLE_STRIP&&e.mode!==o6.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new G,n=new U,a=new bn,s=new U(1,1,1),c=new tl(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new bc(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new So,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new bc(t.array,t.itemSize,t.normalized))}gi.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},C3=`glTF`,w3=12,T3={JSON:0x4e4f534a,BIN:5130562},E3=class{constructor(e){this.name=r3.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,w3),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==C3)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-w3,i=new DataView(e,w3),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===T3.JSON){let r=new Uint8Array(e,w3+a,t);this.content=n.decode(r)}else if(r===T3.BIN){let n=w3+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},e6=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=r3.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=d6[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=d6[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=s6[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,ht,n)})})}},t6=class{constructor(){this.name=r3.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},n6=class{constructor(){this.name=r3.KHR_MESH_QUANTIZATION}},r6=class extends Tp{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},i6=new bn,a6=class extends r6{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return i6.fromArray(i).normalize().toArray(i),i}},o6={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},s6={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},c6={9728:o,9729:l,9984:s,9985:u,9986:c,9987:d},l6={33071:i,33648:a,10497:r},u6={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},d6={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},f6={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},p6={CUBICSPLINE:void 0,LINEAR:ct,STEP:st},m6={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function h6(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new gp({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function g6(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function _6(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function v6(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function y6(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function b6(e){let t,n=e.extensions&&e.extensions[r3.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+x6(n.attributes):e.indices+`:`+x6(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+x6(e.targets[n]);return t}function x6(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function S6(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function C6(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var w6=new G,T6=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new t3,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new th(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new wh(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Tm(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return g6(i,a,r),_6(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[r3.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(Sh.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=u6[r.type],t=s6[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new ao(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=u6[r.type],o=s6[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new Co(f,u/s),t.cache.add(n,c)),p=new Eo(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new ao(f,a,d);if(r.sparse!==void 0){let t=u6.SCALAR,n=s6[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new ao(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=c6[n.magFilter]||1006,t.minFilter=c6[n.minFilter]||1008,t.wrapS=l6[n.wrapS]||1e3,t.wrapT=l6[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new lr(e);t.needsUpdate=!0,n(t)}),t.load(Sh.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),_6(e,a),e.userData.mimeType=a.mimeType||C6(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[r3.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[r3.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[r3.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Sl,as.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new cl,as.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return gp}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[r3.KHR_MATERIALS_UNLIT]){let e=r[r3.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new K(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],ht),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,mt)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||m6.OPAQUE;if(l===m6.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===m6.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==ds&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new H(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==ds&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==ds){let e=i.emissiveFactor;o.emissive=new K().setRGB(e[0],e[1],e[2],ht)}return i.emissiveTexture!==void 0&&a!==ds&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,mt)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),_6(n,i),t.associations.set(n,{materials:e}),i.extensions&&g6(r,n,i),n})}createUniqueName(e){let t=dg.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[r3.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return eb(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=b6(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[r3.KHR_DRACO_MESH_COMPRESSION]?i(o):eb(new So,o,t),o.mode===o6.TRIANGLE_STRIP?e=e.then(e=>w4(e,1)):o.mode===o6.TRIANGLE_FAN&&(e=e.then(e=>w4(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?h6(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===o6.TRIANGLES||u.mode===o6.TRIANGLE_STRIP||u.mode===o6.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new mc(l,f):new nc(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===o6.LINES)d=new bl(l,f);else if(u.mode===o6.LINE_STRIP)d=new gl(l,f);else if(u.mode===o6.LINE_LOOP)d=new xl(l,f);else if(u.mode===o6.POINTS)d=new eu(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&y6(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),_6(d,i),u.extensions&&g6(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&g6(r,c[0],i),c[0];let l=new _i;i.extensions&&g6(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new mh(yn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new yh(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),_6(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new G;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new yc(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new gm(i,void 0,l);return _6(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,w6)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new U().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new hc:t.length>1?new _i:t.length===1?t[0]:new gi)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),_6(o,i),i.extensions&&g6(n,o,i),i.matrix!==void 0){let e=new G;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new _i;n.name&&(i.name=r.createUniqueName(n.name)),_6(i,n),n.extensions&&g6(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(T4(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof as||e instanceof lr)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(f6[i.path]===f6.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),f6[i.path]){case f6.weights:c=dm;break;case f6.rotation:c=pm;break;case f6.translation:case f6.scale:c=hm;break;default:c=n.itemSize===1?dm:hm}let u=r.interpolation===void 0?ct:p6[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+f6[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=S6(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof pm?a6:r6)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function E6(e,t,n){let r=t.attributes,i=new pa;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new U(t[0],t[1],t[2]),new U(a[0],a[1],a[2])),e.normalized){let t=S6(s6[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new U,t=new U;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=S6(s6[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new fo;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function eb(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=d6[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return En.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${En.workingColorSpace}" not supported.`),_6(e,t),E6(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:v6(e,t.targets,n)})}var tb=e=>()=>(((e=Math.imul(e^e>>>15,1|e)+0x6d2b79f5|0)^e>>>14)>>>0)/4294967296,nb={},rb=(e,t)=>nb[e]||=t().toNonIndexed(),ib={box:()=>rb(`b`,()=>new su(1,1,1)),cyl:(e,t)=>rb(`c${e},${t}`,()=>new uu(t,1,1,e)),sph:e=>rb(`s`+e,()=>new rp(1,e,Math.ceil(e*.7))),tor:e=>rb(`t`+e,()=>new ip(1,e,6,20)),pla:()=>rb(`p`,()=>new ep(1,1))},ab=new G,ob=new bn,sb=new wr,cb=new U,lb=new U,ub=new W,db=new K,fb=1,pb=class{constructor(e){this.room=e,this.p=[],this.n=[],this.c=[],this.i=[],this.u=[],this.stack=[new G]}at(e,t,n,r,i){let a=new G().makeRotationY(r||0).setPosition(e,t,n);return this.stack.push(this.top.clone().multiply(a)),i(this),this.stack.pop(),this}tilt(e,t,n,r,i){let a=new G().makeRotationFromEuler(sb.set(...r)).setPosition(e,t,n);return this.stack.push(this.top.clone().multiply(a)),i(this),this.stack.pop(),this}get top(){return this.stack[this.stack.length-1]}put(e,t,n,r,{r:i=[0,0,0],pat:a=0,em:o=0,un:s=0,oid:c}={}){ab.compose(cb.set(...t),ob.setFromEuler(sb.set(...i)),lb.set(...n)).premultiply(this.top),ub.getNormalMatrix(ab),db.set(r);let l=c??fb++,u=e.attributes.position,d=e.attributes.normal,f=ab.determinant()<0;for(let e=0;e<u.count;e++){let t=f?e-e%3+2-e%3:e;cb.fromBufferAttribute(u,t).applyMatrix4(ab),this.p.push(cb.x,cb.y,cb.z),cb.fromBufferAttribute(d,t).applyMatrix3(ub).normalize(),this.n.push(cb.x,cb.y,cb.z),this.c.push(db.r,db.g,db.b),this.i.push(l,a,o,s),this.u.push(0,0)}return this}box(e,t,n,r){return this.put(ib.box(),e,t,n,r)}bx(e,t,n,r,i,a,o,s){return this.put(ib.box(),[e,t+i/2,n],[r,i,a],o,s)}cyl(e,t,n,r,i={}){return this.put(ib.cyl(i.n||14,i.t??1),e,[t,n,t],r,i)}sph(e,t,n,r={}){return this.put(ib.sph(r.n||12),e,Array.isArray(t)?t:[t,t,t],n,r)}tor(e,t,n,r={}){return this.put(ib.tor(r.t||.12),e,[t,t,r.d||t],n,r)}pla(e,t,n,r,i){return this.put(ib.pla(),e,[t,n,1],r,i)}line(e,t,n,r,i={}){let a=cb.set(t[0]-e[0],t[1]-e[1],t[2]-e[2]).clone(),o=a.length(),s=new wr().setFromQuaternion(new bn().setFromUnitVectors(new U(0,1,0),a.normalize()));return this.cyl([(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2],n,o,r,{n:7,...i,r:[s.x,s.y,s.z]})}rope(e,t,n,r,i,a=7){let o=e,s=fb++;for(let c=1;c<=a;c++){let l=c/a,u=[e[0]+(t[0]-e[0])*l,e[1]+(t[1]-e[1])*l-Math.sin(l*Math.PI)*n,e[2]+(t[2]-e[2])*l];this.line(o,u,r,i,{n:5,oid:s}),o=u}return this}geo(e,t,n,r,i){return this.put(e.index?e.toNonIndexed():e,t,n,r,i)}card(e,t,n,r,i={}){let a=this.u.length;this.put(ib.pla(),e,[t,n,1],`#ffffff`,{pat:18,...i});let o=ib.pla().attributes.uv,s=i.crop||[0,0,1,1];for(let e=0;e<o.count;e++)this.u[a+e*2]=(r%8+s[0]+o.getX(e)*(s[2]-s[0]))/8,this.u[a+e*2+1]=1-(Math.floor(r/8)+1-(s[1]+o.getY(e)*(s[3]-s[1])))/8;return this}warp(e){for(let t=0;t<this.p.length;t+=3){let n=e(this.p[t],this.p[t+1],this.p[t+2]);this.p[t]=n[0],this.p[t+1]=n[1],this.p[t+2]=n[2]}return this}mesh(e=!0){let t=new So,n=(e,t)=>new q(e,t);t.setAttribute(`position`,n(this.p,3)),t.setAttribute(`normal`,n(this.n,3)),t.setAttribute(`tint`,n(this.c,3)),t.setAttribute(`info`,n(this.i,4)),t.setAttribute(`uv`,n(this.u,2));let r=new nc(t,g4({room:this.room,batch:!0}));return e&&r.layers.enable(1),r.matrixAutoUpdate=!1,this.p=this.n=this.c=this.i=this.u=null,r}},mb={};async function hb(e){let{scene:t}=await new e3().loadAsync(e);t.updateMatrixWorld(!0);let n=e=>{let t=new gi;t.name=e.name.replace(/\.?\d{3}$/,``),t.position.copy(e.position);let r=[],i=[],a=[],o=[];for(let s of e.children){let e=[];if(s.isMesh)e.push(s);else if(s.name.includes(`__`))s.traverse(t=>t.isMesh&&e.push(t));else{t.add(n(s));continue}for(let t of e){let e=t.geometry.index?t.geometry.toNonIndexed():t.geometry,n=fb++,s=t.material.color.clone(),c=[s.r,s.g,s.b].map(e=>e<=.0031308?e*12.92:1.055*e**(1/2.4)-.055),l=c[0]>.97&&c[1]>.33&&c[1]<.43&&c[2]<.15?.9:0;for(let t=0;t<e.attributes.position.count;t++)cb.fromBufferAttribute(e.attributes.position,t),r.push(cb.x,cb.y,cb.z),cb.fromBufferAttribute(e.attributes.normal,t),i.push(cb.x,cb.y,cb.z),a.push(...c),o.push(n,0,l,0)}}if(r.length){let e=new So,n=(e,t)=>new q(e,t);e.setAttribute(`position`,n(r,3)),e.setAttribute(`normal`,n(i,3)),e.setAttribute(`tint`,n(a,3)),e.setAttribute(`info`,n(o,4)),e.setAttribute(`uv`,n(new Float32Array(r.length/3*2),2)),t.userData.geo=e}return t};for(let e of[...t.children]){let t=n(e);mb[t.name]=t}}function gb(e,t,n=0){let r=mb[e];if(!r)throw Error(`no prop `+e);let i=g4({room:t,batch:!0,unlit:n}),a=e=>{let t=e.userData.geo?new nc(e.userData.geo,i):new gi;return t.layers.enable(1),t.name=e.name,t.position.copy(e.position),e.children.forEach(e=>t.add(a(e))),t},o=a(r);return o.userData.mat=i,o}function _b(e,t,n,r,i,a=0,o=1,s){let c=(t,n)=>{let r=n.clone().multiply(new G().makeTranslation(t.position));if(t.userData.geo){let n=t.userData.geo,i=e.top.clone().multiply(r),a=new W().getNormalMatrix(i),o=fb;for(let t=0;t<n.attributes.position.count;t++){cb.fromBufferAttribute(n.attributes.position,t).applyMatrix4(i),e.p.push(cb.x,cb.y,cb.z),cb.fromBufferAttribute(n.attributes.normal,t).applyMatrix3(a).normalize(),e.n.push(cb.x,cb.y,cb.z);let r=n.attributes.tint,c=n.attributes.info,l=[r.getX(t),r.getY(t),r.getZ(t)];s&&(l=s(l)),e.c.push(...l),e.i.push(c.getX(t)+o*.013,0,c.getZ(t),0),e.u.push(0,0)}fb++}t.children.forEach(e=>c(e,r))};return c(mb[t],new G().makeRotationY(a).scale(new U(o,o,o)).setPosition(n,r,i)),e}async function vb(e,t,n,r,i){let a=await fetch(`./baked/${e}.bin`);if(!a.ok)throw Error(`no baked `+e);let o=await new Response(a.body.pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer(),[s,c]=new Uint32Array(o,0,2),l=s&0x7fffffff,u=s>>>31,[d,f,p,m]=new Float32Array(o,8,4),h=24,g=(e,t)=>{let n=new e(o,h,t);return h+=n.byteLength,n},_=new So,v=(e,t,n)=>_.setAttribute(e,new ao(t,n,!0));v(`position`,g(Uint16Array,l*3),3),v(`gloss`,g(Uint16Array,l),1);let y=g(Int8Array,l*3),b=new Int8Array(l*4);for(let e=0;e<l;e++)b.set(y.subarray(e*3,e*3+3),e*4);h=Math.ceil(h/4)*4;let x=new Co(b,4);_.setAttribute(`normal`,new Eo(x,3,0,!0)),u?v(`tint`,g(Uint8Array,l*4),4):v(`uv`,g(Uint16Array,l*2),2),h=Math.ceil(h/4)*4,_.setIndex(new ao(g(Uint32Array,c),1));let S=new nc(_,g4({room:t,map:u?null:n,baked:{env:r,tinted:u,...i}}));return S.position.set(d,f,p),S.scale.setScalar(m),S.frustumCulled=!1,S}var yb={disp:`"Bricolage Grotesque"`,body:`"Hanken Grotesk"`,hand:`"Hanken Grotesk"`,mono:`"Hanken Grotesk"`,spray:`"Rubik Wet Paint"`};function bb(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t;let i=r.getContext(`2d`);n(i,e,t);let a=new ru(r);return a.colorSpace=``,a.anisotropy=8,a.userData={c:r,x:i},a}function xb(e,t,n,r,i={}){return new nc(new ep(n,r),g4({room:e,map:t,unlit:.8,side:i.double?2:0,...i}))}function Sb(e,t,n,r,i,a=``){do e.font=`${a} ${r}px ${n}`,r-=2;while(e.measureText(t).width>i&&r>8);return r+2}function Cb(e,t,n,r,i,a={}){let o=a.res||256;return xb(e,bb(Math.round(t*o),Math.round(n*o),(e,t,n)=>{r?(e.fillStyle=r,e.fillRect(0,0,t,n)):e.clearRect(0,0,t,n),a.border&&(e.strokeStyle=a.border,e.lineWidth=n*.035,e.strokeRect(n*.05,n*.05,t-n*.1,n-n*.1)),e.textAlign=a.align||`center`,e.textBaseline=`middle`;let o=i.reduce((e,t)=>e+t[2],0),s=n/2-o*n/2*.94;for(let[r,o,c,l,u]of i){let i=c*n;Sb(e,r,o,i*.9,a.border?t-n*.2:t*.9,u||``),e.fillStyle=l,e.fillText(r,a.align===`left`?t*.05:t/2,s+i*.52),s+=i*.94}}),t,n,a)}var wb=`modulepreload`,Tb=function(e,t){return new URL(e,t).href},Eb={},e8={},t8=function(e){return e.pathname.endsWith(`.css`)},n8=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},r8=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=Tb(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=t8(i);return n8(Eb,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?e8[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:wb,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete e8[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(e8[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},i8={market:()=>r8(()=>import(`./market-DoIR9UKe.js`),[],import.meta.url),spice:()=>r8(()=>import(`./spice-CaIa57IH.js`),[],import.meta.url),yard:()=>r8(()=>import(`./yard-DjN1vvE-.js`),[],import.meta.url),cave:()=>r8(()=>import(`./cave-DeBEfTxZ.js`),[],import.meta.url),staff:()=>r8(()=>import(`./staff-Ds3xqMti.js`),[],import.meta.url),garden:()=>r8(()=>import(`./glasshouse-CIUpkzVn.js`),[],import.meta.url),terrace:()=>r8(()=>import(`./terrace-BtVl_EzX.js`),[],import.meta.url),cold:()=>r8(()=>import(`./freezer-CYb1ERHJ.js`),[],import.meta.url),office:()=>r8(()=>import(`./vector-DX8zMI7Q.js`),[],import.meta.url),line:()=>r8(()=>Promise.resolve().then(()=>n9),void 0,import.meta.url),dishpit:()=>r8(()=>import(`./scullery-BeIpK8wZ.js`),[],import.meta.url),lab:()=>r8(()=>Promise.resolve().then(()=>cS),void 0,import.meta.url),dock:()=>r8(()=>import(`./godown-Bh6eQsQM.js`),__vite__mapDeps([0,1]),import.meta.url),pastry:()=>r8(()=>import(`./bakery-Bic02vT1.js`),__vite__mapDeps([2,1]),import.meta.url),cinema:()=>r8(()=>Promise.resolve().then(()=>w7),void 0,import.meta.url),table:()=>r8(()=>import(`./loud-D4Pe8ol1.js`),[],import.meta.url),street:()=>r8(()=>import(`./street-CNJhQOlF.js`),__vite__mapDeps([3,4]),import.meta.url),mise:()=>r8(()=>import(`./bench-DiZCxvH5.js`),[],import.meta.url),tandoor:()=>r8(()=>import(`./pixel-C_E9ISJX.js`),[],import.meta.url),freeze:()=>r8(()=>import(`./frost-BVF3tkaI.js`),__vite__mapDeps([5,4]),import.meta.url)},a8={alley:()=>r8(()=>import(`./alley-B6-k15Is.js`),[],import.meta.url)},o8=new Set(Object.keys(i8)),s8={},c8={},l8=e=>s8[e],u8=[];function d8(e){u8=[e,...u8.filter(t=>t!==e)].slice(0,2);for(let t in s8){if(u8.includes(t)){s8[t].show?.(t===e);continue}s8[t].play?.dispose();let n=s8[t].el;n&&(n.remove(),n.width=n.height=0),delete s8[t],delete c8[t]}}function f8(e,t,n,r){let i=i8[e]||a8[e];return i?c8[e]||=i().then(async i=>{let a=new i.default(t);return await a.load(n,r),s8[e]=a,a}).catch(t=>{throw c8[e]=null,t}):Promise.resolve()}var p8={freeze:[`freeze-a`,`freeze-a-z.png`,`freeze-cast`],lab:[`lab`,`lab-z.png`,`lab-cast`],mise:[`mise`,`mise-cast`],tandoor:[`tandoor`,`tandoor-cast`]},m8=new Set;function h8(e){if(m8.has(e)||s8[e]||!i8[e]||navigator.connection?.saveData)return;m8.add(e),i8[e]().catch(()=>{});let t=p8[e]?p8[e].map(e=>`plates/`+(e.includes(`.`)?e:e+`.webp`)):[`sets/${e}.set`,`cast/${e}-chef.glb`,`cast/${e}-guest.glb`];(e===`lab`||e===`freeze`)&&t.push(`sets/${e}.set`);for(let n of t)fetch(`./`+n,{priority:`low`}).then(e=>e.arrayBuffer()).catch(()=>m8.delete(e))}async function g8(e,t,n){let r=document.getElementById(`doors`);r||(r=document.createElement(`div`),r.id=`doors`,r.innerHTML=`<canvas></canvas><canvas></canvas><b>Behind!</b>`,document.body.append(r));let i=[...document.querySelectorAll(`.stage2d`)].find(e=>!e.hidden)||e,[a,o]=r.children,s=Math.min(1280,e.width),c=Math.round(s*e.height/e.width);for(let[e,t]of[a,o].entries())t.width=s/2,t.height=c,t.getContext(`2d`).drawImage(i,e*i.width/2,0,i.width/2,i.height,0,0,s/2,c);r.className=`shut`;let l=setTimeout(()=>r.classList.add(`wait`),450);try{await t()}finally{clearTimeout(l),r.classList.remove(`wait`)}await new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e))),r.className=n?``:`open`,n||setTimeout(()=>{r.className===`open`&&(r.className=``)},900)}var _8=document.createElement(`div`);_8.id=`marks`,document.body.append(_8);var v8=new U,y8=null,b8=[];function x8(e,t,n,r,i,a){if(y8!==e&&(y8=e,_8.className=`m-`+e,_8.replaceChildren(),b8=t.filter(e=>e.mark).map(e=>{let t=document.createElement(`i`);return _8.append(t),{h:e,i:t}})),_8.hidden=!a,a)for(let{h:e,i:t}of b8){v8.set(e.mx??e.at.x,e.my??e.box.max.y,e.mz??e.at.z).project(n);let a=v8.z<1&&Math.abs(v8.x)<1.02&&Math.abs(v8.y)<1.02;t.style.display=a?``:`none`,a&&(t.style.transform=`translate(${((v8.x+1)/2*innerWidth).toFixed(1)}px,${((1-v8.y)/2*innerHeight).toFixed(1)}px)`,t.className=(r(e)?`seen `:``)+(i===e?`on`:``))}}var S8=t({DARK:()=>E8,JARS:()=>tx,LID:()=>ex,R:()=>C8,STEEL:()=>T8,bag:()=>Cx,bake:()=>_b,bottle:()=>ox,butts:()=>xx,chai:()=>wx,counter:()=>rx,crate:()=>px,cylinder:()=>fx,fridge:()=>dx,garland:()=>gx,hood:()=>ux,jar:()=>ax,knives:()=>hx,lampH:()=>vx,nimbuMirchi:()=>_x,pick:()=>w8,pipes:()=>bx,plates:()=>sx,pot:()=>ix,shelf:()=>cx,shell:()=>nx,stool:()=>Sx,stove:()=>lx,tubeLight:()=>yx,utensils:()=>mx}),C8=tb(77),w8=e=>e[Math.floor(C8()*e.length)],T8=`#b9bfc2`,E8=`#26262c`,ex=`#8f979c`,tx=[`#d9331f`,`#f2b51d`,`#8a4b22`,`#5f7f2c`,`#e8742a`,`#c9a673`,`#3a2a22`,`#efe6cf`];function nx(e,[t,n,r,i],a,{wall:o=`#e8e2d2`,dado:s,dadoPat:c=1,dadoH:l=1.3,floor:u=`#8a8a8a`,floorPat:d=3,ceil:f,wallPat:p=0,doors:m=[],trim:h=`#26262c`,skip:g=``,un:_=f?.56:0}){let v=.24,y=r-t,b=i-n,x=(t+r)/2,S=(n+i)/2;e.box([x,-.1,S],[y+v*2,.2,b+v*2],u,{pat:d}),f&&e.box([x,a+.1,S],[y+v*2,.2,b+v*2],f,{un:_,pat:16});for(let u of`nsew`){if(g.includes(u))continue;let d=u===`n`||u===`s`,f=d?t:n,y=d?r:i,b=u===`n`?n-v/2:u===`s`?i+v/2:u===`w`?t-v/2:r+v/2,x=u===`n`||u===`w`?1:-1,S=(t,n,r,i,a,o,s=0,c=v)=>{n-t>.01&&i>r&&(d?e.box([(t+n)/2,(r+i)/2,b+s*x],[n-t,i-r,c],a,{pat:o,un:_}):e.box([b+s*x,(r+i)/2,(t+n)/2],[c,i-r,n-t],a,{pat:o,un:_}))},C=f,w=m.filter(e=>e[0]===u).sort((e,t)=>e[1]-t[1]);for(let[,e,t,n]of[...w,[``,y+9,18,0]]){let r=Math.min(e-t/2,y);if(S(C,r,0,a,o,p),s&&(S(C,r,0,l,s,c,.13,.05),S(C,r,l,l+.06,h,0,.14,.08)),S(C,r,0,.12,h,0,.14,.09),n){let r=e-t/2,i=e+t/2;S(r,i,n,a,o,p),S(r-.1,r,0,n+.1,h,0,.06,.33999999999999997),S(i,i+.1,0,n+.1,h,0,.06,.33999999999999997),S(r-.1,i+.1,n,n+.1,h,0,.06,.33999999999999997),C=i}else break}}}function rx(e,t,{top:n=T8,body:r=`#d8a85a`,d:i=.8,h:a=.92,doors:o=!0,shelf:s=!1}={}){if(e.box([0,a-.03,0],[t,.06,i],n),s){e.box([0,.3,0],[t-.1,.04,i-.1],n);for(let n of[-1,1])for(let r of[-1,1])e.box([n*(t/2-.05),a/2-.03,r*(i/2-.05)],[.06,a-.06,.06],ex);for(let n=-t/2+.3;n<t/2-.2;n+=.42)ix(e,n,.32,(C8()-.5)*.2,.11+C8()*.07)}else if(e.box([0,a/2-.03,0],[t,a-.06,i-.08],r),e.box([0,.05,.02],[t,.1,i-.1],E8),o){let n=Math.max(1,Math.round(t/.7));for(let o=0;o<n;o++){let s=-t/2+(o+.5)*t/n;e.box([s,a/2,i/2-.025],[t/n-.06,a-.28,.03],r),e.box([s+t/n*.32,a*.62,i/2],[.03,.16,.03],E8)}}}function ix(e,t,n,r,i=.16,a){a||=w8([T8,T8,`#c9c4b8`,`#c9793a`]);let o=i*(1+C8()*.8);e.cyl([t,n+o/2,r],i,o,a,{n:16}),e.cyl([t,n+o,r],i*1.05,.02,ex,{n:16}),C8()>.4&&(e.cyl([t,n+o+.02,r],i*.98,.03,a,{n:16,t:.7}),e.sph([t,n+o+.05,r],.022,E8,{n:8}));for(let a of[-1,1])e.tor([t+a*i*1.08,n+o*.72,r],.035,E8,{t:.25,r:[Math.PI/2,0,0]})}function ax(e,t,n,r,i=1,a){a||=w8(tx);let o=.17*i,s=.062*i;e.cyl([t,n+o*.42,r],s,o*.84,a,{n:10}),e.cyl([t,n+o*.78,r],s*1.02,o*.3,`#e6ecea`,{n:10}),e.cyl([t,n+o,r],s*1.08,.035*i,w8([E8,`#c8202a`,ex]),{n:10})}function ox(e,t,n,r,i){i||=w8([`#2f6b35`,`#8a4b1e`,`#c8202a`,`#f2b51d`,`#2c57b8`]),e.cyl([t,n+.11,r],.042,.22,i,{n:9}),e.cyl([t,n+.26,r],.04,.08,i,{n:9,t:.4}),e.cyl([t,n+.33,r],.016,.07,i,{n:7}),e.cyl([t,n+.37,r],.02,.025,E8,{n:7}),e.cyl([t,n+.12,r],.044,.09,`#f3ead2`,{n:9})}function sx(e,t,n,r,i=7,a=.15){for(let o=0;o<i;o++)e.cyl([t+(C8()-.5)*.014,n+.012+o*.021,r],a,.012,o%3==1?`#dfe7e8`:`#fbf8ee`,{n:18,t:1.12})}function cx(e,t,n=3,{gap:r=.46,d:i=.3,wood:a=`#c8924a`,fill:o=`mix`,y:s=1.25}={}){for(let c=0;c<n;c++){let n=s+c*r;e.box([0,n,0],[t,.04,i],a);for(let r of[-.8,.8])e.box([r*t/2,n-.09,-.02],[.03,.15,i*.7],E8);for(let r=-t/2+.13;r<t/2-.1;){let t=o===`mix`?C8():o===`jars`?.1:.5;t<.45?(ax(e,r,n+.02,(C8()-.5)*.08,1+C8()*.35),r+=.165):t<.65?(ox(e,r,n+.02,(C8()-.5)*.08),r+=.12):t<.8?(e.bx(r+.06,n+.02,0,.2,.16+C8()*.14,.2,w8([`#e8742a`,`#2c57b8`,`#f4bd1b`,`#c8202a`,`#1f8a86`,`#f2a3b4`]),{r:[0,(C8()-.5)*.3,0]}),r+=.27):t<.92?(sx(e,r+.1,n+.02,0,4+Math.floor(C8()*5),.12),r+=.3):r+=.15}}}function lx(e,t=1.5,n=`#3a3a42`){e.box([0,.45,0],[t,.9,.85],n),e.box([0,.91,0],[t+.04,.05,.89],T8),e.box([0,.42,.43],[t-.16,.5,.03],`#17161b`),e.box([0,.42,.45],[t-.4,.3,.02],`#e0651c`,{em:.5}),e.line([-t/2+.15,.72,.47],[t/2-.15,.72,.47],.018,T8);let r=Math.round(t/.5);for(let n=0;n<r;n++){let i=-t/2+(n+.5)*t/r;e.cyl([i,.8,.44],.03,.05,`#c8202a`,{r:[Math.PI/2,0,0],n:10});for(let t of[-.2,.18]){e.tor([i,.955,t],.13,E8,{t:.1,r:[Math.PI/2,0,0],d:.13});for(let n=0;n<4;n++)e.box([i+Math.cos(n*1.571)*.11,.965,t+Math.sin(n*1.571)*.11],[.1,.018,.018],E8,{r:[0,-n*1.571,0]});e.cyl([i,.95,t],.05,.03,`#4aa6ff`,{em:.7,n:10})}}}function ux(e,t,{y:n=2.45,c:r=T8}={}){e.box([0,n,0],[t,.34,1.05],r),e.box([0,n-.19,0],[t+.06,.05,1.1],ex),e.box([0,n+.55,-.15],[t*.5,.8,.55],r),e.box([0,n-.2,0],[t-.2,.02,.8],`#5c6266`,{pat:10}),e.cyl([t*.15,n+1.2,-.15],.24,1.2,ex,{n:14})}function dx(e,t=1,n=2.1,r=`#dfe6e6`){e.box([0,n/2,0],[t,n,.8],r),e.box([0,n*.36,.41],[t-.06,n*.6,.04],r),e.box([0,n*.83,.41],[t-.06,n*.27,.04],r);for(let r of[.5,.76])e.box([-t*.36,n*r,.46],[.03,.28,.04],E8);e.box([0,.06,.02],[t,.1,.76],E8)}function fx(e,t,n,r=`#c8202a`){e.cyl([t,.36,n],.17,.5,r,{n:16}),e.sph([t,.6,n],[.17,.1,.17],r,{n:14}),e.cyl([t,.07,n],.15,.12,r,{n:14}),e.tor([t,.76,n],.1,r,{t:.12,r:[Math.PI/2,0,0],d:.1}),e.cyl([t,.72,n],.03,.1,`#c9a24a`,{n:8}),e.box([t,.42,n+.168],[.16,.07,.01],`#f3ead2`)}function px(e,t,n,r,i=0,a=`#d8a85a`,o){e.at(t,n,r,i,()=>{for(let t of[-1,1])for(let n=0;n<3;n++)e.box([0,.06+n*.11,t*.19],[.56,.085,.02],a),e.box([t*.28,.06+n*.11,0],[.02,.085,.38],a);if(e.box([0,.02,0],[.54,.02,.36],a),o)for(let t=0;t<12;t++)e.sph([(C8()-.5)*.42,.27+C8()*.07,(C8()-.5)*.26],.058+C8()*.015,o,{n:9})})}function mx(e,t,n=1.95){e.line([-t/2,n,0],[t/2,n,0],.014,E8);for(let r=-t/2+.12;r<t/2;r+=.19){let t=C8(),i=.22+C8()*.14;e.line([r,n,0],[r,n-i,.01],.009,ex),t<.35?e.sph([r,n-i-.04,.01],[.055,.05,.03],T8,{n:10}):t<.6?e.cyl([r,n-i-.08,.01],.1,.02,E8,{r:[Math.PI/2,0,0],n:16}):t<.8?e.box([r,n-i-.07,.01],[.075,.15,.008],T8):e.sph([r,n-i-.06,.01],[.04,.09,.04],`#c9c4b8`,{n:8})}}function hx(e,t=.8){e.box([0,0,0],[t,.05,.02],E8);for(let n=-t/2+.06;n<t/2;n+=.095){let t=.16+C8()*.12;e.box([n,t/2-.03,.016],[.035,t,.006],`#dfe5e6`),e.box([n,-.09,.018],[.028,.11,.02],w8([E8,`#7a3b1e`]))}}function gx(e,t,n,r=26,i=.35){for(let a=0;a<=r;a++){let o=a/r;e.sph([t[0]+(n[0]-t[0])*o,t[1]+(n[1]-t[1])*o-Math.sin(o*Math.PI*3)**2*i,t[2]+(n[2]-t[2])*o],.062,a%2?`#f59a1a`:`#f7c81e`,{n:8})}}function _x(e,t,n,r){e.line([t,n,r],[t,n-.42,r],.005,E8),e.sph([t,n-.4,r],[.045,.055,.045],`#f7d628`,{n:9});for(let i=0;i<6;i++)e.line([t,n-.1-i*.04,r],[t+(i%2?1:-1)*.06,n-.16-i*.04,r+.02],.011,`#3f9b3a`)}function vx(e,t,n,r,i=1.2,a=`#c8202a`){e.line([t,r,n],[t,r-i,n],.012,E8),e.cyl([t,r-i-.1,n],.24,.22,a,{t:.28,n:18}),e.sph([t,r-i-.2,n],.08,`#fff0b8`,{em:1,n:10})}function yx(e,t,n,r,i=1.2,a=0){e.at(t,n,r,a,()=>{e.box([0,.05,0],[i+.12,.06,.1],`#d9d4c6`),e.line([-i/2,0,0],[i/2,0,0],.025,`#f4fff8`,{em:1})})}function bx(e,t,n,r,i,a=3){for(let o=0;o<a;o++){let a=[`#c8202a`,`#d9d4c6`,`#f2b51d`,`#2c57b8`][o%4];e.line([t,r-o*.13,i],[n,r-o*.13,i],.035+o%2*.015,a);for(let a=t+.8;a<n;a+=2.1)e.cyl([a,r-o*.13,i],.07,.05,E8,{r:[0,0,Math.PI/2],n:10})}}function xx(e,t,n,r=9,i=.6,a=0){for(let o=0;o<r;o++){let r=C8()*6.28,o=t+(C8()-.5)*i,s=n+(C8()-.5)*i;e.line([o,a+.012,s],[o+Math.cos(r)*.05,a+.012,s+Math.sin(r)*.05],.009,`#fbf7ea`,{n:5}),e.line([o+Math.cos(r)*.05,a+.012,s+Math.sin(r)*.05],[o+Math.cos(r)*.075,a+.012,s+Math.sin(r)*.075],.01,`#e08a35`,{n:5})}}function Sx(e,t,n,r=`#c8202a`,i=.5){e.cyl([t,i,n],.19,.06,r,{n:16});for(let r=0;r<4;r++){let a=r*1.571+.78;e.line([t+Math.cos(a)*.13,i,n+Math.sin(a)*.13],[t+Math.cos(a)*.2,0,n+Math.sin(a)*.2],.015,E8)}e.tor([t,i*.4,n],.17,E8,{t:.07,r:[Math.PI/2,0,0],d:.17})}function Cx(e,t,n,r=1,i=`#1c1b22`){e.sph([t,.22*r,n],[.3*r,.25*r,.27*r],i,{n:9}),e.cyl([t,.5*r,n],.07*r,.14*r,i,{n:7,t:1.8})}function wx(e,t,n,r){e.cyl([t,n+.045,r],.026,.09,`#c98d55`,{n:10,t:1.25}),e.cyl([t,n+.085,r],.034,.02,`#eef3f0`,{n:10})}var Tx={name:`Arunav Ganguly`,alias:`Bhaida`,place:`Gurugram, India`,email:`arunavgangulyis@gmail.com`,links:[[`Email`,`mailto:arunavgangulyis@gmail.com`],[`LinkedIn`,`https://www.linkedin.com/in/arunav-ganguly-9a3194311`],[`GitHub`,`https://github.com/weblaze`],[`Instagram, @bhaidabaaz`,`https://www.instagram.com/bhaidabaaz`],[`Behance`,`https://www.behance.net/arunavganguly`]],summary:`Computer science and engineering graduate, class of 2026. I lead software at a healthcare compliance SaaS, build AI operations tools used in the field, and research turning music into images. I also write and make films, direct shoots and design under the name Bhaida.`},Ex={veriart:{room:`cold`,kind:`Main course`,name:`VeriART-Tec`,role:`Software Lead, brand design`,dates:`Feb 2026 to now`,body:[`Compliance software for fertility clinics and donor banks, built around India's ART (Regulation) Act and Rules 2022. The law is the recipe, and the server does not let anyone skip a step.`,`I lead software in a team of four developers, built most of it, and lead the brand design and tone of voice.`],facts:[`19-state donor and 8-state bank workflow, with transitions enforced on the server`,`4 services in production on Railway: 2 FastAPI, 2 Next.js`,`100+ endpoint REST API, JWT auth, role-based access, full audit trail`,`Patient portal, with time-limited signed links for medical documents`],stack:[`FastAPI`,`SQLAlchemy`,`PostgreSQL`,`Supabase`,`Next.js`,`Railway`],imgs:[`veri-mark`],links:[[`veriart-tec.in`,`https://veriart-tec.in`]]},veriho:{room:`cold`,kind:`Main course`,name:`VeriHO`,sub:`formerly Tensor`,role:`Developer`,dates:`Oct 2026 to now, in live testing`,body:[`An operations system for a contractor who builds IVF clinics. Supervisors send photos, texts and Hindi voice notes from site. An LLM transcribes and tags them, a coordinator approves with one click, and each update goes where it belongs.`,`The planner works out tasks and order-by dates from templates, dependencies and learned lead times, then complains hourly when something slips.`],facts:[`Hindi voice notes in, sorted updates out`,`Exceptions-first view for the head of operations`,`Tests and CI`],stack:[`Next.js 15`,`TypeScript`,`Supabase`,`Gemini API`,`Cloudflare Workers`,`Vitest`],links:[[`Code on GitHub`,`https://github.com/weblaze/veriho`]]},crm:{room:`freeze`,kind:`Side`,name:`Operations CRM`,role:`Developer`,dates:`Aug to Sep 2026`,body:[`Daily updates and a lead pipeline for a turnkey contracting business. I built four working versions, from Google Forms and Apps Script up to Next.js and Supabase, all feeding one manager dashboard for red flags. VeriHO grew out of it.`],stack:[`Next.js`,`Supabase`,`Apps Script`]},sweeper:{room:`garden`,kind:`Snack`,name:`Desk Sweeper`,role:`Maker`,dates:`Mini project`,body:[`A pixel-art squeegee for the Windows desktop. Pull it across the screen and it drags your real icons into a corner, where you sort them into folders. Nothing is deleted and every sort can be undone.`],stack:[`TypeScript`,`Win32 calls`],links:[[`Code on GitHub`,`https://github.com/weblaze/desk-sweeper`]]},failures:{room:`freeze`,kind:`Slow cook`,name:`Museum of Failures`,role:`Maker`,dates:`On hold`,body:[`An endless 3D museum hallway of failure stories you scroll through. A large project, resting for now. Yes, the failure museum is unfinished.`],stack:[`React Three Fiber`,`Express`,`Prisma`],links:[[`Code on GitHub`,`https://github.com/weblaze/museum-of-failures`]]},landings:{room:`garden`,kind:`Tasting plate`,name:`Landing pages`,role:`Designer and developer`,dates:`Explorations`,body:[`Three explorations: early landing pages for VeriART, one for 515 House studio, and one for Thryv, a fitness-tech start-up project that has since closed.`],links:[[`515 House`,`https://515-landing.vercel.app`],[`Thryv`,`https://thryv-landing.vercel.app`],[`VeriART version, code`,`https://github.com/weblaze/landingveriart`]]},certs:{room:`freeze`,kind:`Kept cold`,name:`Certificates`,role:`Short courses, finished`,dates:``,body:[`Five flags planted on the way up, next to the degree.`],facts:[`Machine Learning with Python`,`Python for Data Science, AI and Development`,`Databases and SQL for Data Science`,`Data Visualization with Python`,`Web Application Technologies and Django`]},parvarish:{room:`tandoor`,kind:`First skewer`,name:`Parvarish`,role:`Student project`,dates:``,body:[`A daycare booking and monitoring platform.`]},subchem:{room:`tandoor`,kind:`Second skewer`,name:`Subchem`,role:`Student project`,dates:``,body:[`An AI-driven sustainable chemistry system.`],links:[[`Code on GitHub`,`https://github.com/weblaze/subchem`]]},medicore:{room:`tandoor`,kind:`Third skewer`,name:`Medicore`,role:`Student project`,dates:``,body:[`An AI health chatbot.`]},itadaki:{room:`tandoor`,kind:`Fourth skewer`,name:`Itadaki-Masu`,role:`Student project`,dates:``,body:[`An AI recipe generator that recognises ingredients. In a kitchen portfolio, that one was destiny.`]},abstraction:{room:`lab`,kind:`Signature dish`,name:`Abstraction`,role:`Lead researcher`,dates:`2024 to now, paper in preparation`,body:[`Can a machine paint what a song feels like if nobody ever tells it what anything means? Abstraction generates abstract images from music with no text, no CLIP or CLAP and no human labels in training.`,`It listens with one self-supervised model (MERT), looks with another (DINOv2), and learns to carry the shape of a music collection over to a collection of paintings.`],facts:[`7,994 tracks and 5,832 paintings`,`0.82 structure-transfer Mantel correlation, stable across 3 seeds, against 0.42 for a PCA baseline`,`VAE and GAN generators, mappers, baselines and metrics in one modular pipeline`,`Runs and negative results logged in public`],stack:[`PyTorch`,`Hugging Face`,`MERT`,`DINOv2`,`Kaggle GPUs`],links:[[`Code and run logs`,`https://github.com/weblaze/minor`]]},xveri:{room:`office`,kind:`Shift`,name:`VeriART-Tec`,role:`Software Lead`,dates:`Feb 2026 to now, Gurugram`,body:[`Leading software in a four-developer team on healthcare compliance SaaS for assisted reproduction, plus the brand design. The full plate is in the Walk-in Freezer.`],links:[[`veriart-tec.in`,`https://veriart-tec.in`]]},xkh:{room:`office`,kind:`Shift`,name:`Killhous3`,role:`Co-founder, Creative and Operations Director`,dates:`Feb 2026 to now, New Delhi`,body:[`A clothing label and creative studio. With the team I run each collection end to end: concept and styling sketches, shoots, photography, video, commercials, e-commerce and the website.`],facts:[`Creative-directed 2 collections`,`Operations with 3 select stores, 2 overseas and 1 in Mumbai`,`Launched the second collection at AYC Mumbai in June 2026 with our own booth`],links:[[`killhous3.com`,`https://killhous3.com`]]},xbs:{room:`office`,kind:`Shift`,name:`BlueStitch AI`,role:`Generative AI Artist`,dates:`Mar to Sep 2026, Gurugram`,body:[`An AI-native film studio. I went from intern to studio operations in six months.`],facts:[`Wrote 4 AI short films and generated 3 of them, plus 3+ vertical micro-dramas`,`Co-built the studio's LLM production pipeline, from logline to shot lists and prompts`,`6 reusable prompt modules and SOPs`,`Silver at India Film Project with the team's film Binge`],stack:[`Claude`,`Kling`,`Higgsfield`,`WAN`,`Recraft`],links:[[`bluestitchai.com`,`https://bluestitchai.com`]]},xhuemn:{room:`office`,kind:`Shift`,name:`HUEMN`,role:`Design and Automation Intern`,dates:`Aug to Nov 2025, New Delhi`,body:[`A ready-to-wear fashion brand. I ran the Meta Ads system, designed social campaign graphics and automated the boring parts.`],facts:[`Inventory automated with Shopify-linked spreadsheets shared across departments`,`n8n and Make workflows linking Google Drive, Dropbox, Notion and Discord`],links:[[`huemn.in`,`https://huemn.in`]]},xiaeste:{room:`office`,kind:`Shift`,name:`IAESTE India`,role:`IT and Data Analytics Head`,dates:`Sep 2022 to Sep 2024, Jaipur`,body:[`Student-run international exchange, at the Manipal University Jaipur chapter. Coordinator first, then head: I led data analytics and IT operations for programmes with 50+ participants.`]},edu:{room:`office`,kind:`Training`,name:`Education`,role:`B.Tech (Hons.), Computer Science and Engineering`,dates:`2022 to 2026`,body:[`Manipal University Jaipur, specialising in IoT and Intelligent Systems. Coursework in computer vision, NLP, social network analysis, HCI, data structures and algorithms.`,`Before that: Shri Ram Centennial School, Dehradun, 2014 to 2022.`],facts:[`Certificates: Machine Learning with Python; Python for Data Science, AI and Development; Databases and SQL for Data Science; Data Visualization with Python; Web Application Technologies and Django`]},skills:{room:`office`,kind:`Mise en place`,name:`Skills`,role:`What is always within reach`,dates:``,body:[],groups:[[`Languages`,`Python, TypeScript, JavaScript, SQL, C++, Java`],[`AI and ML`,`PyTorch, TensorFlow, Hugging Face Transformers, LLM APIs (Gemini, Claude), RAG, self-supervised learning, VAEs, GANs, computer vision, NLP`],[`Backend and data`,`FastAPI, SQLAlchemy, Pydantic, PostgreSQL, Supabase, Firebase, JWT, finite state machines`],[`Frontend and DevOps`,`React, Next.js, Tailwind CSS, Figma, GitHub Actions, Vercel, Railway, Cloudflare Workers, Vitest`],[`Automation`,`n8n, Make, Google Apps Script, Shopify, Meta Ads, Telegram Bot API`],[`Creative`,`Kling, Higgsfield, WAN, Recraft, Photoshop, Illustrator, Premiere Pro, DaVinci Resolve, TouchDesigner, Blender`],[`Spoken`,`English, Hindi`]]},binge:{room:`cinema`,code:`A1`,kind:`Award winner`,name:`Binge`,role:`Writing and AI generation, with team BlueStitch AI`,dates:`2026`,body:[`Silver Film of the Year in the AI category at the India Film Project 50 Hour Filmmaking Challenge.`],video:`D_Uj7oHgEUM`},hotel:{room:`cinema`,code:`A2`,kind:`AI short film`,name:`Hotel California`,role:`Writer, AI generation`,dates:`2026, BlueStitch AI`,body:[`One of four AI short films I wrote at BlueStitch AI.`],video:`EXY9Mxo2rKY`},egos:{room:`cinema`,code:`A3`,kind:`AI short film`,name:`Altered Egos`,role:`Writer, AI generation`,dates:`2026, BlueStitch AI`,body:[`One of four AI short films I wrote at BlueStitch AI.`],video:`U3xQsXqUQO8`},templar:{room:`cinema`,code:`B1`,kind:`Vertical micro-drama`,name:`Knights Templar`,role:`AI generation`,dates:`2026, BlueStitch AI`,body:[`A short-form drama made for phones. I worked on the generation, not the writing.`],video:`_FgkLPqn46o`},tooty:{room:`cinema`,code:`B2`,kind:`Short film`,name:`Tooty Fruity`,role:`Director`,dates:`Dec 2024`,body:[`A coming-of-age short about a girl's first period and her brother's support. An India Film Project season 14 entry, made with a team of friends at Aperture MUJ.`],video:`gu8n9WhngBA`},leftright:{room:`cinema`,code:`B3`,kind:`Short film`,name:`Left? Right`,role:`Assistant director`,dates:`Jul 2024`,body:[`An India Film Project short by Cinefilia, the dramatics and storytelling society of Manipal University Jaipur.`],video:`oAmL2-wg45k`},hoh:{room:`dishpit`,kind:`Full set`,name:`House of Hashbass Vol. 1`,role:`Assistant director`,dates:`Feb to May 2025`,body:[`Six music videos released by Hashbass with Misfits Inc. Directed, shot and edited by yungwuz.`],videos:[[`Cinema Score, with yungsta`,`NEj2LGZV41o`],[`Pain & Pride, with The Siege`,`0PHmTi5nWXQ`],[`Majra, with Saniya MQ`,`I5elzgoRECo`],[`Habit, with Spitfire`,`kJvX3rYOqds`],[`Sullan, with RAK`,`EBfwEjWSzNg`],[`Don't Hit My Line, with PYRX`,`1kn5EEYeT2I`]]},mm:{room:`dishpit`,kind:`Single`,name:`MM, by HYKE and Dopeoman`,role:`Assistant director and second camera`,dates:`Sep 2026`,body:[`Official music video, produced by Warm White Entertainment and directed by Yung Wuz.`],video:`4kXKVcJmSuk`},hiraeth:{room:`dishpit`,kind:`Unreleased`,name:`Hiraeth`,sub:`a project by Lvkshay`,role:`Full creative direction`,dates:`Apr to Jul 2026`,body:[`Five full-length visualisers, the cover, the tracklist and the lead-track cover, with the shoot and photography made as a team.`],facts:[`Creative direction and visuals: @bhaidabaaz`,`DOP: @gupta.__.ansh`,`Additional photography and video: @lakao.png, @yungwuz`,`Production and logistics: @yungwuz`],imgs:[`hir-cover`,`hir-saaya`,`hir-outnow`,`hir-1`,`hir-2`,`hir-3`,`hir-4`,`hir-5`,`hir-6`]},sms:{room:`terrace`,kind:`Cover art`,name:`Sing My Song`,role:`Cover artist`,dates:`Jun 2026`,body:[`Illustrated cover for Arnav Rayjew, Aseem and Lil Kabeer, with the variants I liked too much to bin.`],imgs:[`sms-cover`,`sms-2`,`sms-3`,`sms-4`,`sms-5`,`sms-6`]},boaf:{room:`pastry`,kind:`Release design`,name:`Birds of a Feather`,role:`Graphic design for RayJew`,dates:`Nov 2024 to Jan 2025`,body:[`A nine-track release, out 17 January 2025. Main cover, tracklist, the Broke Days lead cover, and CD and sweatshirt mock-ups.`],imgs:[`boaf-cover`,`boaf-broke`,`boaf-tracklist`,`boaf-cd`,`boaf-cds`,`boaf-s1`,`boaf-s2`,`boaf-s3`]},bake:{room:`pastry`,kind:`Brand design`,name:`Bake Away by Shef`,role:`Brand and promotional designer`,dates:`2026`,body:[`An actual food business. Logo, flyers, posters, Instagram posts, menu, packaging and stickers.`,`The imagery is AI-generated; the direction, selection and layout are mine.`],imgs:[`ba-pizza1`,`ba-pizza2`,`ba-momo1`,`ba-momo2`,`ba-cup1`,`ba-cup2`,`ba-pizza3`,`ba-logos`,`ba-badge`]},lost:{room:`terrace`,kind:`Cover art`,name:`Lost Souls`,role:`Cover artist`,dates:``,body:[`Cover, tracklist and release posts for a client.`],imgs:[`ls-title`,`ls-cover`,`ls-track`,`ls-out`]},vikrant:{room:`terrace`,kind:`Cover art`,name:`Silence Shame and Drive Glow`,role:`Cover artist, for Vikrant`,dates:``,body:[`Cover artworks for a client who had just started making music.`],imgs:[`vk-silence`,`vk-drive`,`vk-dash`,`vk-city`]},dhanji:{room:`yard`,kind:`Event design`,name:`Dhanji, live on campus`,role:`Promotional design`,dates:``,body:[`Posters, standee and flex for a Dhanji event at my college, hosted by Litmus.`],imgs:[`dh-poster`,`dh-promo`,`dh-standee`,`dh-wide`,`dh-flex`]},veribrand:{room:`spice`,kind:`Brand system`,name:`VeriART-Tec, the brand`,role:`Brand design and tone of voice`,dates:`2026`,body:[`The same product as the one in the Walk-in Freezer, from the other side: one design system with its own face for each portal, so a donor, a bank and a clinic each get their own room in the same house.`],imgs:[`veri-mark`],links:[[`veriart-tec.in`,`https://veriart-tec.in`]]},khfilm:{room:`dock`,kind:`Collection film`,name:`final foundfootage`,role:`C2 creative direction, film shoot and post-production`,dates:`Jul 2026`,body:[`The film for the second Killhous3 collection. The garments were designed by the rest of the team.`],video:`g-SrRssqyfQ`,links:[[`killhous3.com`,`https://killhous3.com`]]},khvp:{room:`dock`,kind:`Film`,name:`Mohima, in Visually Pleasing`,role:`Writer, post-production and co-creative direction`,dates:`Mar 2026`,body:[`A film for Killhous3. Media production and editing with the team.`],video:`jWHJRdGOcuQ`},khc1:{room:`dock`,kind:`Capsule`,name:`Killhous3 C1`,role:`Creative direction, photography, lighting and post-production`,dates:``,body:[`The first capsule collection shoot. The garments were designed by the rest of the team.`,`Pictures and full team credits are on their way.`]},khayc:{room:`yard`,kind:`Booth and takeover`,name:`Killhous3 at AYC`,role:`Booth production, design and sales; edit lead on the takeover`,dates:`Jun 2026, Mumbai`,body:[`Our own booth at AYC Mumbai for the second collection, and a collaborative takeover.`,`Pictures and full team credits are on their way.`]},nomizo:{room:`market`,kind:`Photography`,name:`Nomizo`,role:`Photographer`,dates:``,body:[`A fashion party, shot from inside it.`],imgs:[`nz-1`,`nz-2`,`nz-3`,`nz-4`,`nz-5`]},concerts:{room:`market`,kind:`Photography`,name:`Concerts`,role:`Photographer`,dates:``,body:[`Gunda, Baijoo and Unkill Ji, live. The full sets are on Behance.`],links:[[`See them on Behance`,`https://www.behance.net/arunavganguly`]]}},e5={Languages:[`sk-languages`,`The knife`,`If this is blunt, nothing else matters.`],"AI and ML":[`sk-ai`,`The torch`,`Handle with care. Point away from the guests.`],"Backend and data":[`sk-backend`,`The steel pans`,`Everything portioned, labelled and where it should be.`],"Frontend and DevOps":[`sk-frontend`,`The tweezers`,`For the last two millimetres, which are the ones people see.`],Automation:[`sk-automation`,`The timer`,`So nobody has to stand there and watch it.`],Creative:[`sk-creative`,`The squeeze bottles`,`Colour, applied with confidence.`],Spoken:[`sk-spoken`,`The order pad`,`Hello and namaste.`]};for(let[e,t]of Ex.skills.groups){let[n,r,i]=e5[e];Ex[n]={room:`mise`,hidden:!0,kind:r,name:e,role:t,dates:``,body:[i]}}var t5=[[`software`,`Software and AI`,`Products in use, and the systems behind them.`,[`veriart`,`veriho`,`crm`,`sweeper`,`landings`,`failures`]],[`research`,`Research`,`Teaching a model to paint what it hears.`,[`abstraction`]],[`film`,`Film`,`Written, generated, directed or assisted. Each one says which.`,[`binge`,`hotel`,`egos`,`templar`,`tooty`,`leftright`]],[`music`,`Music videos`,`For artists, on set and in the edit.`,[`hiraeth`,`mm`,`hoh`]],[`design`,`Graphic design`,`Releases, brands and events.`,[`bake`,`sms`,`boaf`,`veribrand`,`lost`,`vikrant`,`dhanji`]],[`fashion`,`Fashion and photography`,`Killhous3, and nights with a camera.`,[`khfilm`,`khvp`,`khc1`,`khayc`,`nomizo`,`concerts`]]],n5=[[`2022`,`First year of computer science, and a student exchange office to help run.`,[`edu`,`xiaeste`]],[`2023`,`Mostly ageing. Still in class, still at IAESTE.`,[`xiaeste`]],[`2024`,`First films, and a question about music and pictures that has not let go since.`,[`abstraction`,`leftright`,`tooty`,`boaf`]],[`2025`,`Six music videos, then a season inside a fashion brand.`,[`hoh`,`xhuemn`]],[`2026`,`All of this in one year. The rind is still soft.`,[`veriart`,`xkh`,`xbs`,`khvp`,`hiraeth`,`binge`,`hotel`,`egos`,`templar`,`sms`,`khayc`,`khfilm`,`crm`,`mm`,`bake`,`veribrand`,`veriho`]]],r5={street:{n:10,name:`The Street`,sign:`STREET`,what:`Start here`,side:null,ingredient:null,style:`Flat anime background`},alley:{n:0,name:`Back Alley`,sign:`BHAIDA'S`,what:`The way in`,side:null,ingredient:null,style:`Sludge`},line:{n:1,name:`The Line`,sign:`THE LINE`,what:`The main kitchen`,side:null,ingredient:`Salt`,style:`Record sleeve flats`},cold:{n:2,name:`Walk-in Freezer`,sign:`WALK-IN`,what:`Software and AI products`,side:`tech`,ingredient:`Ice, 19 cubes`,style:`Feature animation`},lab:{n:3,name:`Fermentation Cellar`,sign:`CELLAR`,what:`Research`,side:`tech`,ingredient:`A pickled song`,style:`Desert pen`},office:{n:4,name:`Reception`,sign:`RECEPTION`,what:`Experience and education`,side:`tech`,ingredient:`A pressed napkin`,style:`Clean vector`},cinema:{n:5,name:`The Bar`,sign:`BAR`,what:`Films`,side:`art`,ingredient:`Silver leaf`,style:`Pulp ink`},dishpit:{n:6,name:`Dish Pit`,sign:`DISH PIT`,what:`Music videos and visuals`,side:`art`,ingredient:`Bass, reduced`,style:`Scratch pen`},pastry:{n:7,name:`Pastry Kitchen`,sign:`PASTRY`,what:`Covers, posters, brands`,side:`art`,ingredient:`Icing`,style:`Brush and flats`},dock:{n:8,name:`Dry Store`,sign:`DRY STORE`,what:`Killhous3 and photography`,side:`art`,ingredient:`Selvedge`,style:`Technical pen`},mise:{n:11,name:`Mise en Place`,sign:`MISE`,what:`Skills`,side:`tech`,ingredient:`Sharp edges`,style:`Vector realism`},tandoor:{n:12,name:`The Tandoor`,sign:`TANDOOR`,what:`College projects`,side:`tech`,ingredient:`Char`,style:`Broken pixels`},freeze:{n:13,name:`Deep Freeze`,sign:`DEEP FREEZE`,what:`Resting and replaced work`,side:`tech`,ingredient:`Frost`,style:`Expedition pen`},terrace:{n:14,name:`The Terrace`,sign:`TERRACE`,what:`Cover art`,side:`art`,ingredient:`Rooftop honey`,style:`Teal sky`},garden:{n:15,name:`The Greenhouse`,sign:`GREENHOUSE`,what:`Experiments`,side:`tech`,ingredient:`Green shoots`,style:`Fine line and wash`},staff:{n:16,name:`The Staff Room`,sign:`STAFF ONLY`,what:`Who cooks, and for whom`,side:`tech`,ingredient:`Cold chai`,style:`Grain and blots`},cave:{n:17,name:`The Cheese Cave`,sign:`CAVE`,what:`Everything, by year`,side:`tech`,ingredient:`Four years of rind`,style:`Dark storybook`},yard:{n:18,name:`The Delivery Yard`,sign:`YARD`,what:`Events and booths`,side:`art`,ingredient:`Diesel`,style:`Punk comic`},spice:{n:19,name:`The Spice Store`,sign:`SPICE`,what:`Brand systems`,side:`art`,ingredient:`Turmeric, everywhere`,style:`Desert hairline`},market:{n:20,name:`The Market`,sign:`MARKET`,what:`Photography`,side:`art`,ingredient:`Morning light`,style:`Traced photograph`},table:{n:9,name:`Chef's Table`,sign:`CHEF'S TABLE`,what:`Say hello`,side:null,ingredient:null,style:`Loud flats`}},i5={street:[`It is eleven in the morning out here and 2:47 at night round the back. Do not ask the building.`,`Front door is for people with bookings. You are staff now. Take the alley.`,`The machine sells a random thing I made. It has never given change.`],mise:[`Mise en place. Everything in its place, including us, apparently.`,`Seven tools. That is the whole skills section, and you can actually pick it up.`,`Do not touch the knife. Fine. Touch the knife.`],tandoor:[`Four skewers. Everything I built at college, still warm.`,`It is meant to look like that. The heat gets into the picture.`,`One of these recognises ingredients. It saw this room and gave up.`],freeze:[`Mind the crevasse. That one is the backlog.`,`Nothing here is dead. It is resting, or something better replaced it.`,`The Museum of Failures is unfinished. I am aware of how that sounds.`],alley:[`Kitchen closed at one. It is 2:47. You are either lost or hiring.`,`I'm Bhaida. The paperwork says Arunav Ganguly. Same person, different apron.`,`Your ticket is blank. Every station in there puts one thing on your plate.`,`Fill it and bring it to my table. Or skip the queue, there is a menu in the corner.`],line:[`Behind! Sorry. Habit.`,`Every door is a room I work in. Every jar on the shelf is a shortcut to one.`,`The knives on the pass, the clay oven, the jars: if it looks like it goes somewhere, it does.`,`You hire one cook, you get the whole brigade. It is just me in different hats.`],cold:[`Close the door, you are letting the uptime out.`,`Everything in here is in production or on ice. Some of it is both.`,`That big fridge has nineteen states. No, you cannot go from three to nine. Lawyers checked.`],lab:[`Everything down here is alive. Say hello to the crocks, they gossip.`,`You feed it a song. It paints. Nobody tells it what a song is.`,`Hit the pots. That one is a toy, the real one needs GPUs.`],office:[`Do you have a booking? Nobody has a booking. Sit.`,`Behind me, every kitchen I have worked in. All real. Even the plant.`,`The lobster is staff. Do not order the lobster.`],cinema:[`Last orders was an hour ago. Sit down anyway, I pour films.`,`A1 won silver at India Film Project. I check on it every night.`,`Four short films written in six months. I was also asleep at some point.`],dishpit:[`Seven music videos went through this sink.`,`Mind the water. Actually, let the water mind you.`,`The records are clean. The bass is not.`],pastry:[`Every cover is a cake. People do judge it by the outside.`,`The posters on the wall are for a real bakery. The momos are better than the posters, and I made the posters.`,`Lick the icing and you owe me a brief.`],dock:[`That is not a stockroom, that is a collection launch.`,`We make clothes at Killhous3. I point the camera and count the crates.`,`Honk if you understand fabric sourcing.`],terrace:[`Up here the covers fly. Down there they were only finished.`,`Somebody keeps bees on the roof of a restaurant. Somebody is me.`,`The wind picks which cover goes up. I just hold the string.`],garden:[`Small things grow here. Some of them turn into rooms.`,`Do not water that one. That one is a prototype.`,`Most of this will not make the menu. That is what a garden is for.`],staff:[`Ten minutes. Sit. Nobody can see you from the pass.`,`The board on the wall sorts people faster than I do. Pick what you came for.`,`Everyone in this room is me on a different shift.`],cave:[`Oldest at the back. Same as anywhere.`,`Tap a wheel and you hear how old it is. This one is from first year. Listen, it is embarrassed.`,`Something lives in here. It has never once been late.`],yard:[`The van has not passed a test since we bought it. Neither have I.`,`We load a whole booth in here in nineteen minutes. Personal best.`,`If it is smoking, it is working.`],spice:[`Nobody has swept in here. It is a landscape now.`,`Every colour in a brand is a spice. Too much of one and you cannot taste the rest.`,`Mind the turmeric. It does not come out of anything.`],market:[`Five in the morning. Best light in the city, worst coffee.`,`I shoot people the way I buy fish. Quickly, and I look at the eyes.`,`Everything on this stall was taken in the dark. The crowd was the flash.`],table:[`There you are. Sit anywhere, it is all the good table.`,`One lid for every station. One person cooked the lot.`,`If you want seconds, the pigeons know the address.`]},a5=[[21.5,-26.6],[23.1,-26.6],[24.9,-26.6],[24.9,-24.9],[25.4,-19.4],[23.8,-19.4],[21.4,-19.4],[21.4,-17.6],[23.4,-17.5],[25.4,-17.6],[30.6,-27.3],[32.3,-27.3],[34,-27.3],[36.4,-27],[30.6,-22.6],[32.3,-22.6],[34,-22.4],[30.6,-20.6],[32.3,-20.6],[34,-20.4],[30.6,-18.2],[36.6,-24.8]],o5=[[20.4,-20.95,26.9,-16.5],[22.1,-28.7,26.8,-23.6],[20.4,-28.7,22.1,-25.8],[29.3,-28.8,37.6,-26.1],[29.3,-23.5,35,-21.95],[29.3,-20.95,34.75,-19.7],[29.4,-18.2,33.2,-17.1],[29.4,-17.1,31,-13.3],[35.9,-25.9,37.7,-23.3],[20.4,-14.8,26.7,-13.3],[31,-14.5,32.5,-13.3],[36.5,-20,37.7,-13.3]],s5={sms:14.8,boaf:16.35,lost:17.9,vikrant:19.45},c5=e=>`./sets/`+e;async function l5(e){let t=await fetch(c5(e+`.set`));if(!t.ok)throw Error(`no set `+e);let n=new Uint8Array(await t.arrayBuffer()),r=n[0]===31&&n[1]===139?await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer():n.buffer,i=new Uint32Array(r,0,1)[0],a=JSON.parse(new TextDecoder().decode(new Uint8Array(r,4,i))),o=4+i,s=(e,[t,n])=>new e(r,o+t,n),c=e=>{if(!e)return null;let t=new So,n=s(Uint16Array,e.pos),r=new Float32Array(n.length),i=s(Int8Array,e.nor),a=new Int8Array(e.n*4),o=s(Uint16Array,e.id),c=s(Uint8Array,e.k),l=new Float32Array(e.n*4);for(let t=0;t<n.length;t++)r[t]=e.lo[t%3]+n[t]/65535*e.s[t%3];for(let t=0;t<e.n;t++)a[t*4]=i[t*3],a[t*4+1]=i[t*3+1],a[t*4+2]=i[t*3+2],l[t*4]=o[t],l[t*4+1]=c[t*3],l[t*4+2]=c[t*3+1]/100,l[t*4+3]=c[t*3+2]/100;let u=s(Uint8Array,e.col),d=new Uint8Array(e.n*4);for(let t=0;t<e.n;t++)d[t*4]=u[t*3],d[t*4+1]=u[t*3+1],d[t*4+2]=u[t*3+2];let f=e.uv?s(Uint16Array,e.uv):null,p=new Float32Array(e.n*2);if(f)for(let e=0;e<f.length;e++)p[e]=f[e]/16383;return t.setAttribute(`position`,new ao(r,3)),t.setAttribute(`normal`,new Eo(new Co(a,4),3,0,!0)),t.setAttribute(`tint`,new Eo(new Co(d,4),3,0,!0)),t.setAttribute(`info`,new ao(l,4)),t.setAttribute(`uv`,new ao(p,2)),t.setIndex(new ao(s(Uint32Array,e.idx),1)),t},l=null;return a.atlas&&(l=await new th().loadAsync(c5(e+`.webp`)),l.colorSpace=``,l.anisotropy=8),{still:c(a.static),pics:(a.pics||[]).map(c),atlas:l,meta:a.meta,solid:a.solid&&{v:s(Float32Array,a.solid.pos),i:s(Uint32Array,a.solid.idx)},loose:a.loose.map(e=>({...e,geo:c(e.mesh),card:c(e.card),hull:s(Float32Array,e.hull)}))}}function u5(e,t,n){let r=e.still&&new nc(e.still,g4({room:t,batch:!0,side:2}));return r&&(r.layers.enable(1),r.frustumCulled=!1,n.add(r)),{set:e,still:r,pics:e.pics.map((r,i)=>{let a=new nc(r,g4({room:t,map:e.atlas,unlit:.85,side:2}));return a.layers.enable(1),a.name=e.meta.picnames?.[i]||``,n.add(a),a}),protos:e.loose.filter(e=>e.geo).map(r=>{let i=(e,t)=>{let i=new tl(e,t,r.spots.length);return i.frustumCulled=!1,i.layers.enable(1),i.instanceMatrix.setUsage(bt),n.add(i),i};return{...r,im:i(r.geo,g4({room:t,batch:!0,side:2})),cm:r.card&&i(r.card,g4({room:t,map:e.atlas,unlit:.85,side:2}))}})}}var d5,f5,p5,m5=!1,h5,g5=e=>440*2**((e-69)/12);function _5(e=!m5){if((m5=e)&&!d5){d5=new(window.AudioContext||window.webkitAudioContext),f5=d5.createGain(),f5.gain.value=0;let e=d5.createDynamicsCompressor();f5.connect(e),e.connect(d5.destination);let t=d5.createBuffer(1,d5.sampleRate*2,d5.sampleRate),n=t.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;d5.noise=t;let r=d5.createBufferSource(),i=d5.createBiquadFilter();r.buffer=t,r.loop=!0,i.type=`bandpass`,i.frequency.value=3800,i.Q.value=.5,p5=d5.createGain(),p5.gain.value=.02,r.connect(i),i.connect(p5),p5.connect(f5),p5.f=i,r.start(),C5()}return d5&&(d5.resume(),f5.gain.setTargetAtTime(m5?.7:0,d5.currentTime,.08)),m5}var Y=(e,t,n,r=.2,i=`sine`,a)=>{let o=d5.createOscillator(),s=d5.createGain();o.type=i,o.frequency.setValueAtTime(e,t),a&&o.frequency.exponentialRampToValueAtTime(a,t+n),s.gain.setValueAtTime(0,t),s.gain.linearRampToValueAtTime(r,t+.006),s.gain.exponentialRampToValueAtTime(4e-4,t+n),o.connect(s),s.connect(f5),o.start(t),o.stop(t+n+.02)},v5=(e,t,n,r,i=1,a=`bandpass`)=>{let o=d5.createBufferSource(),s=d5.createBiquadFilter(),c=d5.createGain();o.buffer=d5.noise,o.loop=!0,s.type=a,s.frequency.value=r,s.Q.value=i,c.gain.setValueAtTime(n,e),c.gain.exponentialRampToValueAtTime(4e-4,e+t),o.connect(s),s.connect(c),c.connect(f5),o.start(e,Math.random()),o.stop(e+t+.02)},y5={market:[48,100,.09,1400],spice:[50,60,.07,1600],yard:[43,132,.06,900],cave:[38,54,.06,420],staff:[46,82,.03,1100],garden:[52,70,.05,2600],terrace:[57,88,.06,1800],alley:[45,74,.03,900],line:[48,84,.05,3800],cold:[41,66,.035,500],lab:[50,60,.03,700],office:[53,92,.008,3e3],cinema:[43,78,.02,260],dishpit:[46,72,.04,1500],pastry:[55,96,.02,4200],dock:[44,88,.05,420],table:[52,64,.02,900],street:[50,88,.05,2600],mise:[47,100,.01,3e3],tandoor:[40,120,.06,600],freeze:[54,60,.06,700]},b5=y5.alley,x5=0,S5=0;function C5(){S5=d5.currentTime+.1,h5||=setInterval(()=>{if(!m5||document.hidden)S5=d5.currentTime+.1;else for(;S5<d5.currentTime+.2;){let e=x5%16,[t,n]=b5,r=t+[0,-4,3,-2][Math.floor(x5/16)%4];(e===0||e===7||e===10)&&Y(118,S5,.16,.28,`sine`,42),(e===4||e===12)&&(v5(S5,.13,.09,1900,.8),Y(900,S5,.04,.05,`triangle`)),e%2==0&&v5(S5,.03,e%4?.018:.032,8800,1.4),(e===0||e===6||e===10)&&Y(g5(r-12),S5,.34,.17,`triangle`),(e===2||e===9)&&[0,3,7,10].forEach((e,t)=>Y(g5(r+12+e),S5+t*.012,.7,.028,`sine`)),x5*7%11==0&&Y(g5(r+24+[0,3,5,7,10][x5%5]),S5,.5,.03,`sine`),S5+=60/n/4*(e%2?.9:1.1),x5++}},60)}function w5(e,t=0){if(!m5||!d5)return;let n=d5.currentTime;if(e===`ding`)Y(2093,n,1.4,.2),Y(4227.86,n,.7,.07);else if(e===`step`)v5(n,.06,.05,320+Math.random()*120,1.2);else if(e===`pluck`){let e=g5([57,60,62,64,67,69,72,74][t]);Y(e,n,1.1,.22,`triangle`),Y(e*2.01,n,.5,.07),Y(e*.5,n,.3,.1,`sine`,e*.42)}else if(e===`beep`)Y(520+t*44,n,.12,.1,`square`);else if(e===`quack`)for(let e of[0,.17])Y(620,n+e,.13,.16,`sawtooth`,390),v5(n+e,.09,.06,1500,4);else if(e===`flame`)v5(n,1,.3,520,.5,`lowpass`),v5(n+.1,.8,.12,5200);else if(e===`horn`)[349,440,523].forEach((e,r)=>Y(e*(1+t*.06),n+(t?r*.09:0),.32,.07,`sawtooth`));else if(e===`scratch`)v5(n,.12,.2,1400,3),v5(n+.16,.2,.18,900,3);else if(e===`vend`)v5(n,.3,.09,180,1,`lowpass`),Y(180,n+.32,.1,.25,`triangle`,60),Y(140,n+.52,.12,.22,`triangle`,50);else if(e===`meow`)Y(620,n,.16,.09,`sawtooth`,920),Y(920,n+.15,.36,.08,`sawtooth`,520);else if(e===`squeak`)Y(1200,n,.09,.15,`square`,1900),Y(1700,n+.11,.1,.12,`square`,1e3);else if(e===`paper`)v5(n,.14,.1,5200,.7),v5(n+.07,.1,.07,3200,.7);else if(e===`fall`)Y(520,n,.3,.1,`sine`,160),Y(80,n+.24,.22,.5,`sine`,38),v5(n+.24,.16,.2,420,.7);else if(e===`spray`)v5(n,.32,.16,6200,.6);else if(e===`stamp`)Y(120,n,.1,.3,`triangle`,50),v5(n,.05,.12,900);else if(e===`whoosh`)v5(n,.7,.12,700,.7);else if(e===`sizzle`)v5(n,1.3,.16,5600,.5),v5(n+.05,.9,.08,2600,1.2);else if(e===`pop`)Y(240,n,.07,.26,`sine`,620),v5(n,.04,.08,2400);else if(e===`tock`)Y(330,n,.08,.26,`triangle`,170);else if(e===`thud`)Y(95,n,.14,.36,`sine`,45),v5(n,.06,.12,500,.8);else if(e===`glug`)for(let e=0;e<5;e++)Y(260+e*34,n+e*.13,.1,.12,`sine`,420+e*30);else if(e===`wind`)v5(n,1.9,.14,420,.9);else if(e===`crack`)v5(n,.06,.2,3200,1.4),Y(900,n,.05,.12,`square`,300),v5(n+.08,.12,.1,5200);else if(e===`drip`)Y(1500,n,.09,.08,`sine`,620);else if(e===`thump`)Y(170-t*17,n,.22,.4,`sine`,70-t*6),Y((170-t*17)*2.4,n,.07,.1,`triangle`),v5(n,.04,.08,700);else if(e===`splash`)v5(n,.5,.16,1500,.6),v5(n+.08,.4,.09,3600,.8),Y(420,n,.1,.08,`sine`,900);else if(e===`match`)v5(n,.1,.16,6800,1.2),v5(n+.1,.55,.1,2600,.5);else if(e===`clank`)Y(640,n,.3,.1),Y(1766,n,.22,.06),v5(n,.04,.1,4200);else if(e===`knock`)for(let e of[0,.13])Y(210,n+e,.07,.26,`triangle`,120),v5(n+e,.03,.09,1500);else if(e===`chime`)[0,4,7].forEach((e,t)=>Y(g5(76+e),n+t*.07,.9,.07));else if(e===`engine`){for(let e=0;e<7;e++)Y(62+e%2*9,n+e*.09,.1,.22,`sawtooth`,44);v5(n,.8,.14,240,.7,`lowpass`)}else e===`shutter`&&(v5(n,.03,.22,5200,1.4),v5(n+.06,.04,.18,3600,1.2))}var T5=0;function E5(e,t,n=1){if(!m5||!d5||t<.05)return;let r=d5.currentTime;if(r-T5<.025)return;T5=r;let i=1/Math.sqrt(Math.max(.3,n)),a=.9+Math.random()*.2;if(e===`clank`){let e=(520+700*i)*a;Y(e,r,.32*t+.1,.13*t),Y(e*2.76,r,.22*t+.06,.07*t),Y(e*5.4,r,.1,.04*t),v5(r,.03,.1*t,4200)}else if(e===`glass`){let e=(1900+900*i)*a;Y(e,r,.18,.1*t),Y(e*1.52,r,.12,.07*t),v5(r,.05,.07*t,7800)}else e===`tock`?(Y(210*(1+i)*a,r,.08,.28*t,`triangle`,120),v5(r,.03,.12*t,1500)):e===`paper`?v5(r,.1,.1*t,2600,.6):e===`squash`?(Y(150*(1+i)*a,r,.1,.24*t,`sine`,70),v5(r,.05,.06*t,700)):e===`soft`?v5(r,.1,.16*t,380,.7):(Y(95*(1+i)*a,r,.13,.36*t,`sine`,45),v5(r,.06,.12*t,500,.8))}var e7,t7=()=>e7||=r8(()=>import(`./rapier-CB7OMvC2.js`).then(async e=>{let t=e.default||e;return await t.init(),t}),[],import.meta.url),n7=new U,r7=new bn,i7=new G,a7=new U(1,1,1),o7=new wr,s7={thud:[.9,.05],clank:[.55,.28],tock:[.7,.2],glass:[.45,.22],soft:[1.1,.02],squash:[.8,.35],paper:[.7,.05]},c7=class e{static async make({protos:t,set:n},r,i={}){let a=await t7(),o=new e;o.L=a,o.o=i;let s=o.w=new a.World({x:0,y:-(i.gravity||13),z:0});s.timestep=1/60,o.acc=0,o.bodies=[],o.by={},o.rect=r,o.t=0,o.edge=new Set,a.RigidBodyDesc.fixed();let c=a.ColliderDesc,l=(e,t,n,r,i,a)=>{let l=s.createCollider(c.cuboid(r,i,a).setTranslation(e,t,n).setFriction(.9));o.edge.add(l.handle)},[u,d,f,p]=r,m=(u+f)/2,h=(d+p)/2,g=(f-u)/2+8,_=(p-d)/2+8;l(m,(i.floor||0)-1+(i.sink||0),h,g,1,_),i.open||(l(m,5,d-.45,g,9,.5),l(m,5,p+.45,g,9,.5),l(u-.45,5,h,.5,9,_),l(f+.45,5,h,.5,9,_)),n.solid&&s.createCollider(c.trimesh(new Float32Array(n.solid.v),new Uint32Array(n.solid.i)).setFriction(.8)),o.me=s.createRigidBody(a.RigidBodyDesc.kinematicPositionBased().setTranslation(0,-20,0)),s.createCollider(c.capsule(.55,.25).setFriction(.2),o.me);for(let e of t){let[t,n,r]=e.half,[i,l]=s7[e.snd]||s7.thud;e.list=e.spots.map((u,d)=>{o7.set(u[4]||0,u[3]||0,0,`YXZ`),r7.setFromEuler(o7),n7.set(e.off[0],e.base,e.off[1]).applyQuaternion(r7);let f=[u[0]+n7.x,u[1]+n7.y+.002,u[2]+n7.z],p={x:r7.x,y:r7.y,z:r7.z,w:r7.w},m=s.createRigidBody(a.RigidBodyDesc.dynamic().setTranslation(...f).setRotation(p).setLinearDamping(.12).setAngularDamping(e.shape===`ball`?.5:.35).setCcdEnabled(e.mass<4)),h=e.shape===`box`?c.cuboid(t,n,r):e.shape===`cyl`?c.cylinder(n,Math.max(t,r)):e.shape===`plate`?c.cylinder(.024,Math.max(t,r)).setTranslation(0,.024-n,0):e.shape===`ball`?c.ball((t+n+r)/3):(e.mass<.5||e.hull.length>240?null:c.convexHull(e.hull))||c.cuboid(t*.72,n,r*.72);s.createCollider(h.setMass(e.mass).setFriction(e.shape===`ball`?.7:i).setRestitution(e.shape===`ball`?.4:l),m);let g={b:m,q:e,i:d,home:f,rot:p,v:[0,0,0],last:0,calm:0,r:Math.hypot(t,n,r)};if(m.userData=g,e.hang){let t={x:-e.off[0],y:e.hang-e.base,z:-e.off[1]};n7.set(t.x,t.y,t.z).applyQuaternion(r7);let n=s.createRigidBody(a.RigidBodyDesc.fixed().setTranslation(f[0]+n7.x,f[1]+n7.y,f[2]+n7.z));g.pin=()=>{g.hung=s.createImpulseJoint(a.JointData.spherical({x:0,y:0,z:0},t),n,m,!0)},g.pin()}return o.bodies.push(g),g}),o.by[e.name]=e.list}s.step();for(let e of o.bodies)e.q.awake||e.b.sleep(),o.put(e);return o.flush(),o}put(e){let t=e.b.translation(),n=e.b.rotation();i7.compose(n7.set(t.x,t.y,t.z),r7.set(n.x,n.y,n.z,n.w),a7),e.q.im.setMatrixAt(e.i,i7),e.q.cm?.setMatrixAt(e.i,i7),e.q.dirty=1}flush(){for(let e in this.by){let t=this.by[e][0]?.q;t?.dirty&&(t.im.instanceMatrix.needsUpdate=!0,t.cm&&(t.cm.instanceMatrix.needsUpdate=!0),t.dirty=0)}}step(e,t,n,r=0){let i=null;this.t+=e;let a=this.me.translation(),o=t?t.x:0,s=t?r+.84:-20,c=t?t.z:0;Math.hypot(a.x-o,a.y-s,a.z-c)>1.2&&this.me.setTranslation({x:o,y:s,z:c},!0),this.acc=Math.min(.1,this.acc+e);let l=Math.floor(this.acc*60);for(let e=1;e<=l;e++){this.acc-=1/60;let t=this.me.translation();this.me.setNextKinematicTranslation({x:t.x+(o-t.x)*e/l,y:s,z:t.z+(c-t.z)*e/l}),this.pull(),this.w.step()}if(!l)return null;let[u,d,f,p]=this.rect;for(let a of this.bodies){let s=a.b;if(s.isSleeping()){a.v=[0,0,0];continue}let m=s.linvel(),h=s.translation(),g=Math.hypot(m.x-a.v[0],m.y-a.v[1]+13*l/60,m.z-a.v[2]);a.v=[m.x,m.y,m.z],g>1.4&&this.t-a.last>.09&&a!==this.held&&(a.last=this.t,E5(a.q.snd,Math.min(1,g/9)*Math.min(1,.35+a.q.mass/14),a.q.mass),this.o.onhit?.(a,g));let _=Math.hypot(m.x,m.y,m.z);if(_<.3&&!a.hung&&a!==this.held&&!a.q.awake){if((a.calm+=e)>.5){a.calm=0,s.sleep(),this.put(a);continue}}else a.calm=0;if(_>16&&s.setLinvel({x:m.x*16/_,y:m.y*16/_,z:m.z*16/_},!0),(h.y<r-2||h.x<u-6||h.x>f+6||h.z<d-6||h.z>p+6)&&this.home(a),t&&n>2.6&&a!==this.held&&!i&&a.q.mass>=(this.o.trip||1.2)){let e=h.x-o,t=h.z-c;Math.hypot(e,t)<.3+Math.min(.5,a.r)&&h.y-r<.5&&h.y-r>.05&&(i=a)}this.put(a)}return this.flush(),i}loose(e){e.hung&&=(this.w.removeImpulseJoint(e.hung,!0),null)}wind(e,t=1){for(let n of this.bodies)if(n.hung&&n!==this.held){let r=n.home,i=Math.sin(e*1.7+r[0]*.6)*.6+Math.sin(e*4.3+r[0]*1.9+r[2])*.4,a=n.q.wind*n.q.mass*.11*t*(i+.35);n.b.applyImpulse({x:a,y:0,z:a*.8*Math.sin(e*2.3+r[0])},!0)}}home(e){e.pin&&!e.hung&&setTimeout(e.pin,0),e.b.setTranslation({x:e.home[0],y:e.home[1]+.4,z:e.home[2]},!0),e.b.setRotation(e.rot,!0),e.b.setLinvel({x:0,y:0,z:0},!0),e.b.setAngvel({x:0,y:0,z:0},!0)}tidy(){this.held=null;for(let e of this.bodies)e.b.setGravityScale(1,!0),this.home(e),e.b.setTranslation({x:e.home[0],y:e.home[1],z:e.home[2]},!0);this.w.step();for(let e of this.bodies)e.q.awake||e.b.sleep(),this.put(e);this.flush()}hit(e,t=400){let n=this.L,r=this.w.castRay(new n.Ray(e.origin,e.direction),t,!0,n.QueryFilterFlags.EXCLUDE_KINEMATIC,void 0,void 0,void 0,e=>!this.edge.has(e.handle)),i=r?.collider.parent()?.userData;if(!i)return null;let a=r.timeOfImpact??r.toi;return{o:i,t:a,at:e.at(a,new U)}}sweep(e,t,n,r=.16){let i=this.L,a=this.w.castShape(e,{x:0,y:0,z:0,w:1},t,new i.Ball(r),0,n,!0,i.QueryFilterFlags.ONLY_FIXED);return a?a.time_of_impact??a.toi:null}still(e,t,n){let r=this.L,i=this.w.castRay(new r.Ray(e,t),n,!0,r.QueryFilterFlags.ONLY_FIXED);return i?i.timeOfImpact??i.toi:null}grab(e,t,n){let r=this.held=e.o,i=r.b.translation();this.loose(r),r.b.wakeUp(),r.b.setGravityScale(0,!0),this.flat=n,this.pl=new rs,n?this.pl.set(new U(0,1,0),-(Math.max(i.y,.3)+.75)):this.pl.setFromNormalAndCoplanarPoint(new U(-t.direction.x,0,-t.direction.z).normalize(),new U(i.x,i.y,i.z)),this.to=new U(i.x,i.y+.3,i.z),this.hv=new U,E5(`soft`,.3,1)}drag(e){if(!this.held)return;let t=e.intersectPlane(this.pl,n7);if(!t)return;let[n,r,i,a]=this.rect;this.to.set(Math.min(i-.2,Math.max(n+.2,t.x)),Math.min(3.2,Math.max(this.held.q.half[1]+.05,t.y)),Math.min(a-.2,Math.max(r+.2,t.z)))}pull(){let e=this.held;if(!e)return;let t=e.b.translation(),n=n7.set(this.to.x-t.x,this.to.y-t.y,this.to.z-t.z).multiplyScalar(13);n.length()>15&&n.setLength(15),e.b.setLinvel(n,!0),this.hv.lerp(n,.35);let r=e.b.angvel();e.b.setAngvel({x:r.x*.93+this.hv.z*.012,y:r.y*.95,z:r.z*.93-this.hv.x*.012},!0)}drop(){let e=this.held;if(!e)return;this.held=null,e.b.setGravityScale(1,!0);let t=this.hv,n=t.length();if(n>1.5){t.multiplyScalar(Math.min(1,11/n)),t.y+=Math.min(3.2,n*.32),e.b.setLinvel(t,!0);let r=()=>(Math.random()-.5)*n;e.b.setAngvel({x:t.z*.8+r()*.4,y:r(),z:-t.x*.8+r()*.4},!0),w5(`whoosh`)}return e}kick(e,t,n=1){let r=e.b.translation(),i=r.x-t.x,a=r.z-t.z,o=Math.hypot(i,a)||1,s=e.b.mass(),c=n*s*Math.min(1,3.2/Math.sqrt(s));i/=o,a/=o,e.b.wakeUp(),e.b.applyImpulseAtPoint({x:i*3.4*c,y:3.1*c,z:a*3.4*c},{x:r.x,y:r.y+e.q.half[1]*.55,z:r.z},!0)}boom(e,t,n,r,i){for(let a of this.bodies){let o=a.b.translation(),s=o.x-e,c=o.y-t+.4,l=o.z-n,u=Math.hypot(s,c,l);if(u<r){let e=i*(1-u/r)*a.b.mass()/Math.max(.4,u);a.b.wakeUp(),a.b.applyImpulse({x:s*e,y:(Math.abs(c)+.5)*e,z:l*e},!0),a.b.applyTorqueImpulse({x:l*e*.1,y:0,z:-s*e*.1},!0)}}}},l7={alley:[-9,9,9,21],line:[-14,-6,14,6],cold:[-35,-6,-21,6],lab:[-20,-29,-2.5,-13],office:[-24,12,-10.5,22],cinema:[21,-6,35,6],dishpit:[2.5,-27,18,-13],pastry:[10.5,12,24,23],dock:[20,-30,38,-13],table:[-8,-46,8,-32],street:[-9,40.6,8.6,50.6],mise:[44.2,-6,58.2,3],tandoor:[60.2,1.4,74.2,8],terrace:[120,-6,134,6],garden:[150,-6,164,6],staff:[180,-6,194,6],cave:[210,-7,224,7],yard:[240,-7,256,7],spice:[272,-9,290,9],market:[306,-8,322,8],freeze:[86.4,-5,99.5,11]},u7=[`Mind that. It was there before you were.`,`Floor is fine. Floor is always fine.`,`Behind! No. Too late.`,`That is what the wet floor sign is for. We do not have one.`,`Everybody saw. Keep walking.`],d7=class e{static async make(t,n,r,i={}){let a=new e;a.key=t,a.rm=n,a.api=r,a.o=i,a.scene=new Ti;let o=a.set=i.built||await l5(i.set||t);return Object.assign(a,i.built?{set:o,protos:i.built.protos(a.scene)}:u5(o,r5[t].n,a.scene)),a.phys=await c7.make(a,i.rect||l7[t],{sink:0,...i,onhit:(e,t)=>a.hits?.(e,t)}),a.n=0,a.links=n.hots.filter(e=>e.body).map(e=>{let t=a.phys.by[e.body][e.nth||0];return t.hot=e,{h:e,b:t,s:e.box.getSize(new U),rise:(e.my??e.box.max.y)-t.home[1]}}),a}step(e,t,n){let r=this.phys.step(e,n.fall?null:t,n.sp||0,this.ground?this.ground(t.x,t.z):0);for(let{h:e,b:t,s:n,rise:r}of this.links){let i=t.b.translation();e.at.set(i.x,i.y,i.z),e.box.setFromCenterAndSize(e.at,n),e.mx=i.x,e.my=i.y+r,e.mz=i.z}r&&!n.fall&&!n.walk?.done&&(n.upT||0)<performance.now()&&(n.fall={t:0,k:r},n.upT=performance.now()+5200,this.phys.kick(r,t,.7),this.phys.boom(t.x,0,t.z,1.2,.8),this.api.sfx(`fall`),this.n++%3==0&&this.api.say(u7[(this.n/3|0)%u7.length]))}dispose(){this.phys.w.free(),this.under?.dispose(),this.scene.traverse(e=>{e.geometry?.dispose(),e.material?.dispose?.()}),this.set.atlas?.dispose(),this.scene.removeFromParent()}},f7=e=>{let t=e.fall?.t;if(t===void 0)return 0;let n=e=>e*e*(3-2*e),r=e=>Math.min(1,Math.max(0,e));return n(r(t/.24))*(1-n(r((t-1.05)/.4)))};function p7(e,t,n,r=1.7){let i=f7(t);if(i&&(e.translate(0,-.16*i),e.rotate(i*1.45),i>.9)){e.save(),e.translate(0,-r),e.rotate(-i*1.45),e.strokeStyle=n,e.lineWidth=.03;for(let n=0;n<4;n++){let r=t.fall.t*7+n*1.57,i=Math.cos(r)*.3,a=-.32+Math.sin(r)*.1;e.beginPath();for(let n=0;n<4;n++){let r=n*.785+t.fall.t*3;e.moveTo(i-Math.cos(r)*.06,a-Math.sin(r)*.06),e.lineTo(i+Math.cos(r)*.06,a+Math.sin(r)*.06)}e.stroke()}e.restore()}}var m7=Math.PI/180,h7=new bn,g7=new wr,_7=new bn,v7=new Set([`iris`,`pupil`,`lash`,`lower`,`fold`,`brow`,`mouth`,`under`,`nostril`,`open`,`teeth`,`seams`,`stitch`,`studs`,`towel2`,`white`]),y7=class e{static async load(t,n){let r=await new e3().loadAsync(`./cast/${t}.glb`),i=new e;i.o=new _i,i.o.add(r.scene),r.scene.updateMatrixWorld(!0),i.meshes=[],i.part={},r.scene.traverse(e=>{if(e.isMesh){let t=e.material.color.clone(),r=e.material.name.replace(/^(chef|guest)-/,``);i.part[r]=e,e.material=n(e.material.name,t,e,v7.has(r)||/^seams/.test(r)),e.frustumCulled=!1,i.meshes.push(e)}}),i.face(0,0),i.b={},i.rest={},r.scene.traverse(e=>{if(e.isBone){let t=e.name.replace(/^mixamorig:?/,``);i.b[t]=e,i.rest[t]={l:e.quaternion.clone(),w:e.getWorldQuaternion(new bn),p:e.position.clone()}}});let a=e=>i.b[e].getWorldPosition(new U),o=a(`LeftArm`).sub(a(`LeftForeArm`));i.drop=Math.atan2(o.y,Math.abs(o.x))/m7;let s=new pa;return i.meshes.forEach(e=>{e.computeBoundingBox?.(),s.union(e.boundingBox.clone().applyMatrix4(e.matrixWorld))}),i.foot=s.min.y,i.tall=s.max.y-s.min.y,i.gait=0,i.yaw=0,i}bend(e,t=0,n=0,r=0){let i=this.b[e],a=this.rest[e];i&&(h7.setFromEuler(g7.set(t*m7,n*m7,r*m7,`YXZ`)),i.quaternion.copy(a.l).multiply(_7.copy(a.w).invert()).multiply(h7).multiply(a.w))}face(e,t){let n=this.part,r=(e,t)=>{n[e]&&(n[e].visible=t)},i=this.seed??=Math.random()*9,a=(e+i)%3.7,o=a<.11||a>.24&&a<.31&&((e+i)/3.7|0)%3==0||this.shut,s=t?[0,1,2,1,0,2,1,0][Math.floor(e*11)%8]:0;for(let e of[`white`,`iris`,`pupil`,`lash`,`fold`])r(e,!o);if(r(`lid`,!!o),r(`lower`,!0),r(`open`,s>0),r(`teeth`,s>0),r(`mouth`,!s),r(`lips`,!s),s)for(let e of[`open`,`teeth`])n[e]&&(n[e].visible=s===2||e===`open`)}clear(){for(let e in this.b)this.b[e].quaternion.copy(this.rest[e].l);this.b.Hips.position.copy(this.rest.Hips.p)}elbow(e,t,n=0){this.bend(e+`ForeArm`,0,e===`Left`?-t:t,e===`Left`?n:-n)}hand(e,t=40){for(let n of[`Index`,`Middle`,`Ring`,`Pinky`])for(let r=1;r<4;r++)this.bend(`${e}Hand${n}${r}`,0,0,(e===`Right`?1:-1)*t*(r===1?.7:1))}stand(e,t=0,n=0,r=1){this.clear();let i=Math.sin(n)*t,a=Math.cos(n)*t,o=Math.sin(e*1.7),s=this.o.userData.scale||{};for(let e in s)this.b[e]?.scale.setScalar(s[e]);if(this.bend(`LeftUpLeg`,-i*27-3*t,0,1),this.bend(`RightUpLeg`,i*27-3*t,0,-1),this.bend(`LeftLeg`,6*t+Math.max(0,a)**1.5*54),this.bend(`RightLeg`,6*t+Math.max(0,-a)**1.5*54),this.bend(`LeftFoot`,Math.max(0,-i)*12-5*t),this.bend(`RightFoot`,Math.max(0,i)*12-5*t),this.bend(`Hips`,0,-i*4,0),this.bend(`Spine`,3*t,i*5,0),this.bend(`Spine1`,o*.7,i*3,0),this.bend(`Head`,-o*.6-2*t,-i*3,0),r){let e=(this.arm??79)-this.drop;this.bend(`LeftShoulder`,0,0,-4),this.bend(`RightShoulder`,0,0,4),this.bend(`LeftArm`,i*24+3,0,-e),this.bend(`RightArm`,-i*24+3,0,e),this.elbow(`Left`,12+22*t+Math.max(0,-i)*18),this.elbow(`Right`,12+22*t+Math.max(0,i)*18),this.hand(`Left`,24),this.hand(`Right`,24)}let c=1-t;if(c>.02&&r){let n=Math.sin(e*.37+(this.seed||0)),r=Math.max(-1,Math.min(1,n*2.2))*c;this.bend(`Hips`,0,-i*4+3*r,2.6*r),this.bend(`LeftUpLeg`,-i*27-3*t-4*Math.max(0,-r),3,1-2.6*r),this.bend(`RightUpLeg`,i*27-3*t-4*Math.max(0,r),-3,-1-2.6*r),this.bend(`LeftLeg`,6*t+Math.max(0,a)**1.5*54*t+9*Math.max(0,-r)),this.bend(`RightLeg`,6*t+Math.max(0,-a)**1.5*54*t+9*Math.max(0,r)),this.bend(`Spine`,3*t,i*5-2*r,-2.2*r),this.bend(`Spine2`,0,0,-1.4*r)}this.bob=Math.abs(a)*.02-.012*t}walk(e,t,n,r,i=0,a=1,o=0){this.shut=o>.5,this.face(r,0);let s=Math.atan2(Math.sin(e.yaw+Math.PI-this.yaw),Math.cos(e.yaw+Math.PI-this.yaw));if(this.yaw+=s*Math.min(1,n*9),this.w=(this.w||0)+(Math.min(1,t/1.6)-(this.w||0))*Math.min(1,n*9),this.gait+=t*n*2.15/a,this.stand(r,this.w,this.gait),this.eyes){let[e,t]=this.eyes;this.bend(`Neck`,t*.4,e*.4),this.bend(`Head`,t*.6,e*.6)}o&&(this.bend(`LeftArm`,-95*o,0,-(74-this.drop)+30*o),this.bend(`RightArm`,-105*o,0,74-this.drop-30*o),this.bend(`LeftLeg`,30*o),this.bend(`RightUpLeg`,-18*o)),this.o.position.set(e.x-Math.sin(this.yaw)*-0,i-this.foot*this.o.scale.y+this.bob+o*.13,e.z),this.o.rotation.set(0,this.yaw,0),o&&this.o.rotateX(o*1.5)}};new U;var b7=new U,x7=(e,t,n)=>Math.min(n,Math.max(t,e)),S7=e=>Math.atan2(Math.sin(e),Math.cos(e)),C7=class{constructor(e,t){this.gl=e,this.key=t,this.sun=[.42,.84,.34],this.span=13,this.ss=1.6,this.reach=3.3,this.lens=52,this.eye=1.42,this.ticks=[]}show(){this.v=null}async load(e,t){this.rm=e,this.api=t;let n=r5[this.key].n,r=(e,t,r,i)=>g4({room:n,color:`#`+t.getHexString(),unlit:i?1:this.tag||0,side:2}),i=e=>y7.load(this.key+`-`+e,r).then(t=>(t.o.userData.scale=this.heads?.[e],t)),[a,o,s]=await Promise.all([d7.make(this.key,e,t,this.world||{}),i(`guest`),i(`chef`)]);this.play=a,this.me=o,this.ck=s,this.scene=a.scene,this.scene.add(o.o,s.o);for(let e of[o,s])e.o.traverse(e=>e.layers.enable(1));this.n=n,this.build?.(e,t)}door([e,t],n,r,i,a={}){let o=new _i,s=[];o.position.set(e,0,t),o.rotation.y=n,this.scene.add(o);for(let e of[-1,1]){let t=new _i;t.position.set(e*r/2,0,0),o.add(t);let n=(e,n,r,i,a,o={})=>{let s=this.add(e,n,o);return s.position.set(r,i,a),t.add(s),s},c=-e*r/4,l=a.h||2.3,u=r/2-.025;n(new su(u,l,.05),i,c,l/2+.03,0);for(let t of[-1,1])n(new su(u-.14,.55,.012),a.steel||`#c3cfd3`,c,.4,t*.03,{pat:a.pat??23}),n(new su(.13,.32,.012),a.steel||`#c3cfd3`,-e*(r/2-.14),1.12,t*.03),a.solid||(n(new ip(.17,.022,6,32),a.ring||`#17161a`,c,1.62,t*.025),n(new lu(.16,32).rotateY(t>0?0:Math.PI),a.glass||`#9cc7dc`,c,1.62,t*.0275,{unlit:1}),n(new ep(.045,.2).rotateZ(-.6).rotateY(t>0?0:Math.PI),`#ffffff`,c-.03,1.64,t*.029,{unlit:1}));s.push({h:t,s:e})}let c=Math.cos(n),l=Math.sin(n),u=0,d=0;return this.ticks.push((n,i,{p:a})=>{let o=(a.x-e)*c-(a.z-t)*l,f=(a.x-e)*l+(a.z-t)*c,p=Math.abs(o)<r*.55&&Math.abs(f)<1.05?(f>0?1.45:-1.45)*(1-Math.max(0,Math.abs(f)-.45)/.6):0;d+=(p-u)*i*46-d*i*5.5,u+=d*i;for(let{h:e,s:t}of s)e.rotation.y=t*u}),o}mat(e){return g4({room:this.n,...e})}add(e,t,n={}){let r=new nc(e,g4({room:this.n,color:t,...n}));return r.layers.enable(1),r.frustumCulled=!1,this.scene.add(r),r}camera(e,t,n,{look:r,zoom:i,S:a,view:o,snap:s,t:c}){let l=(a.sp||0)>.5,u=a.chat&&this.spot,d=this.v||={x:t.x,z:t.z,d:this.reach,px:0,y:this.eye,lx:0,ly:0},f=s?1:1-Math.exp(-n*9),p=s?1:1-Math.exp(-n*3.6);if(s)o.yaw=o.yawT=t.yaw,o.pitch=o.pitchT=this.tilt??-.16;else if(l&&a.walk&&performance.now()-(o.touched||0)>1400){let e=S7(t.yaw-o.yawT);o.yawT+=e*Math.min(1,n*1.5)}let m=u?b7.set(this.spot[0],(this.spot[1]||0)+1.5,this.spot[2]):r,h=o.yaw,g=x7(o.pitch,-1.2,.35),_=this.reach*x7(i,.35,1.5),v=t.x,y=t.z,b=this.eye,x=innerWidth>innerHeight?this.side??.42:.12;if(m){h=Math.atan2(-(m.x-t.x),-(m.z-t.z));let e=Math.hypot(m.x-t.x,m.z-t.z);g=x7(Math.atan2(m.y-this.eye-.1,e+.8),-.75,.4),_=u?.55:Math.min(.35,e*.2),x=u?.5:0,o.yawT=o.yaw+S7(h-o.yaw)}let S=m?p:f;d.yaw=d.yaw===void 0||s?h:d.yaw+S7(h-d.yaw)*(m?p:1-Math.exp(-n*14)),d.pitch=d.pitch===void 0||s?g:d.pitch+(g-d.pitch)*(m?p:1-Math.exp(-n*14)),d.x+=(v-d.x)*f,d.z+=(y-d.z)*f,d.y+=(b-d.y)*S,d.side=d.side===void 0||s?x:d.side+(x-d.side)*p;let C=Math.sin(d.yaw),w=Math.cos(d.yaw),T=Math.sin(d.pitch),E=Math.cos(d.pitch),D=w*d.side,O=-C*d.side,k=d.x,A=d.y,ee=d.z,j=(e,t,n,r,i,a,o)=>{let s=this.play.phys.sweep({x:e,y:t,z:n},{x:r,y:i,z:a},o);return s===null?o:Math.max(.03,s-.02)},M=Math.abs(d.side);if(M>.01){let e=j(k,A,ee,D/M,0,O/M,M)/M;k+=D*e,ee+=O*e}let N=[C*E,-T,w*E],P=j(k,A,ee,...N,_);d.d=s||P<d.d?P:d.d+(P-d.d)*p;let F=d.d;this.close=Math.hypot(k+N[0]*F-t.x,ee+N[2]*F-t.z)<.62,e.position.set(k+N[0]*F,Math.max(.18,A+N[1]*F),ee+N[2]*F),e.rotation.set(d.pitch+(this.sway?Math.sin(c*.6)*.003:0),d.yaw,this.roll||0,`YXZ`),e.fov=innerWidth<innerHeight?this.lens+16:this.lens,e.near=.06,e.far=this.far||90,e.updateProjectionMatrix(),e.updateMatrixWorld()}cook(e,t,n){if(e.stand(t*1.1,0,0),n){let n=Math.sin(t*5.3),r=Math.sin(t*3.1);e.bend(`RightArm`,-28-6*r,0,58-e.drop),e.elbow(`Right`,82+14*n,8*r),e.bend(`Head`,2+4*Math.sin(t*9),6*r,0)}else this.work?.(e,t)}frame(e,t,n,r){let{p:i,S:a,talk:o,still:s}=r,c=this.ck,[l,u,d,f]=this.spot;this.t=t,this.uniforms?.uMe?.value.set(i.x,i.y||0,i.z,i.yaw),this.me.walk(i,s?0:a.sp||0,n,s?0:t,0,1,f7(a)),this.me.o.visible=!this.close,this.cook(c,s?0:t,o>0||a.chat),c.face(s?1:t,o>0);let p=x7(S7(Math.atan2(i.x-l,i.z-d)-(c.yaw=f)),-1.1,1.1);if(this.turn=(this.turn||0)+(p-(this.turn||0))*Math.min(1,n*3),Math.hypot(i.x-l,i.z-d)<6&&c.bend(`Neck`,0,this.turn*30,0),a.chat&&(c.yaw+=this.turn*.6),c.o.position.set(l,(u||0)-c.foot*c.o.scale.y,d),c.o.rotation.y=c.yaw,!s)for(let e of this.ticks)e(t,n,r)}},w7=t({DOORS:()=>T7,SHELF:()=>E7,at:()=>e9,default:()=>t9}),T7={line:[21,0,Math.PI/2,`#dd4a1c`],dock:[28,-6,0,`#1f7f98`]},E7={binge:[0,1],hotel:[1,1],egos:[2,1],templar:[0,0],tooty:[1,0],leftright:[2,0]},e9=e=>{let[t,n]=E7[e];return[-2.66+t*2.66,1.02+n]},t9=class extends C7{static name=`Pulp ink`;constructor(e){super(e,`cinema`),this.spot=[33.35,0,0,-Math.PI/2],this.heads={chef:{Head:1.05},guest:{Head:1.05}},this.sun=[-.52,.74,.42],this.span=9,this.lid=2.6,this.beat=0,this.music=0,this.reach=2.35,this.lens=47,this.eye=1.5,this.look=`
float dots(vec2 px,float n){vec2 k=mat2(.8,.6,-.6,.8)*px/6.2;vec2 f=fract(k)-.5;return step(length(f),n*.72);}
float splat(vec2 q,vec2 c,float r,float s){vec2 d=q-c;float a=atan(d.y,d.x),l=length(d);float e=r*(.55+.5*vn(vec2(a*2.6+s,s))+.35*vn(vec2(a*7.+s,s*3.)));float b=step(l,e);
  for(int i=0;i<4;i++){float f=float(i),x=c.x+(h1(vec2(f,s))-.5)*r*1.5;float len=r*(1.2+3.4*h1(vec2(f+9.,s)));float w=.010+.012*h1(vec2(f,s+4.));float y=c.y-q.y;b=max(b,step(abs(q.x-x),w*(1.-.35*y/len))*step(0.,y)*step(y,len));b=max(b,step(length(q-vec2(x,c.y-len)),w*1.5));}
  vec2 g=q*26.;float h=h1(floor(g)+s);b=max(b,step(.965,h)*step(length(fract(g)-.5),.42*h1(floor(g)+3.))*step(l,r*2.6));return b;}
vec3 look(Px g){vec2 px=gl_FragCoord.xy/uPx;vec3 ink=vec3(.040,.026,.055);if(g.sky)return ink;
  vec2 j=(vec2(vn(px/34.),vn(px/34.+40.))-.5)*1.6*uPx/uRes;float w=1.9*uPx*clamp(1.35-g.z*.06,.45,1.2)*(.70+.65*vn(px/40.+5.));
  vec2 e=edgeP(uv0+j,w,.74);vec2 f=edgeP(uv0+j,w*.5,.86);float fl=step(.95,g.unl),pic=step(.8,g.unl)*step(g.unl,.9),arch=step(.05,g.unl)*step(g.unl,.15),line=max(e.x,f.y*.9);
  vec3 c=g.c;vec2 q=flatten(g.W,g.N);float glass=step(.15,g.unl)*step(g.unl,.25);
  float pool=0.;vec2 L[7];L[0]=vec2(23.3,5.15);L[1]=vec2(26.8,5.15);L[2]=vec2(30.3,5.15);L[3]=vec2(25.6,1.4);L[4]=vec2(32.9,0.);L[5]=vec2(23.2,-4.6);L[6]=vec2(28.,-4.8);
  for(int i=0;i<7;i++){vec2 d=g.W.xz-L[i];if(i==4)d*=vec2(.72,.36);pool=max(pool,1.-smoothstep(.9,2.7,length(d)));}
  float bar=smoothstep(33.6,34.2,g.W.x)*smoothstep(3.9,3.4,abs(g.W.z));
  if(pic>.5){float l=Lu(c);c=mix(ink+vec3(.05,.02,.12),c,.72);c=mix(c,floor(c*5.+.5)/5.,.65)*1.12;c=mix(c,ink,dots(px,clamp(.42-l*1.3,0.,.6)));line=e.x;}
  else if(fl<.5){
    float nl=dot(g.N,uSun),big=step(.55,max(abs(g.N.x),max(abs(g.N.y),abs(g.N.z)))*arch+.0);
    float sh=clamp((g.lit-.16)/max(.9*nl,.06),0.,1.);
    // how much black: cast shadow is solid, the turn of a form breaks into dots, the room falls off between lamps
    float dark=max(1.-smoothstep(.30,.42,sh+(vn(q*vec2(26.,6.))-.5)*.12),step(nl,.0));
    float turnA=smoothstep(.42,.02,nl)*.72;float far=(1.-pool)*mix(.20,.46,smoothstep(1.4,3.0,g.W.y))*(1.-bar*.85);
    // scuffed, printed-on-grey surfaces
    float scr=step(.80,vn(q*vec2(3.2,70.)+3.))*step(.50,vn(q*vec2(1.6,5.)+9.));float wear=step(.63,fbm(q*vec2(5.,2.6)+2.))*step(.5,vn(q*vec2(52.,11.)));
    c=mix(c,mix(c,vec3(.62,.58,.66),.55),wear*.42*(1.-dark)*step(abs(g.N.y),.6));c=mix(c,c*.46+vec3(.02,.01,.04),scr*.60);
    c=mix(c,c*vec3(.60,.46,.74),step(nl,.16)*(1.-dark)*.55);
    vec3 hi=c*mix(vec3(.84,.80,.98),vec3(1.10,1.05,.94),pool);
    float tone=clamp(turnA+far,0.,1.);c=mix(hi,mix(ink,g.c*.24,.55),dots(px,sqrt(tone)*.86)*step(.10,tone));
    c=mix(c,mix(ink,g.c*vec3(.34,.22,.52),.70),dark*mix(.95,.72,arch));
    if(g.N.y<-.5)c=mix(c,ink,.86);
    vec3 V=normalize(g.V);vec3 R=reflect(V,g.N);float up=g.N.x*.6+g.N.z*.9;
    if(glass>.5){float ed=1.-abs(dot(g.N,V));c=mix(g.c*1.08,g.c*vec3(.30,.22,.46),smoothstep(.50,.54,ed));c=mix(c,vec3(1.,.97,.92),step(.86,sin(up*8.+1.2))*step(ed,.62)*.95);}
    else if(g.N.y>.8&&g.W.y>.7&&g.W.y<1.3)c=mix(c,vec3(1.,.93,.84),step(.93,vn(vec2(q.x*.7+q.y*3.,q.x*22.)))*(1.-dark)*.55);
  }
  // red, thrown and running
  if(g.W.x>34.25&&g.unl<.5){vec2 s=vec2(g.W.z,g.W.y);float r=splat(s,vec2(1.05,2.42),.15,3.);r=max(r,splat(s,vec2(-2.05,1.38),.13,8.));r=max(r,splat(s,vec2(3.05,1.62),.11,13.));c=mix(c,vec3(.80,.045,.05),r);}
  // one long scratch of light over the back bar glass
  if(g.W.x>33.9&&abs(g.W.z)<4.1&&g.W.y>1.05&&g.W.y<3.05){float d=g.W.z*.75-g.W.y;float n=vn(vec2(g.W.y*9.,1.))*.05;float s=0.;for(int i=0;i<4;i++){float o=-3.55+float(i)*1.72;s=max(s,step(abs(d-o+n),.013));s=max(s,step(abs(d-o-.11-n),.005));}c=mix(c,vec3(.96,.93,.90),s*.85);}
  line=max(line*(fl>.5?e.x:1.),g.ink*smoothstep(10.,3.,g.dist));c=mix(c,vec3(1.,.90,.55),clamp(g.em,0.,1.)*.35);c=mix(c,ink,clamp(line*1.15,0.,1.));
  // cheap paper, too much ink
  float gr=h1(floor(px*.9));c*=1.05-.17*gr;float sp=h1(floor(px*.55)+3.);c+=step(.9950,sp)*.20;c=mix(c,ink,step(sp,.0035)*.8);
  vec2 v=uv0-.5;c*=1.10-.70*dot(v,v);return mix(c,c*vec3(1.05,1.0,.93),.6);}`}build(e,t){for(let e in T7){let[t,n,r,i]=T7[e];this.door([t,n],r,2.25,i,{steel:`#f5b81e`,ring:`#f5b81e`,glass:`#ffe9a8`,pat:0})}this.bay=Object.fromEntries(Object.keys(E7).map(e=>{let[t,n]=e9(e),r=this.add(new su(.02,.74,.03),`#f5b81e`,{unlit:1,emit:1});r.position.set(34.86,n+.46,t+.94);let i=r.clone();return i.position.z=t-.1,this.scene.add(i),r.visible=i.visible=!1,[e,[r,i]]})),this.disc=this.add(new uu(.2,.2,.015,26),`#120e1c`),this.disc.position.set(22.6,1.27,-5.2),this.disc.rotation.x=1.2;let n=this.add(new uu(.07,.07,.02,14),`#d2201c`),r=this.add(new su(.03,.022,.14),`#efe3cb`);this.disc.add(n,r),r.position.z=.1,this.notes=Array.from({length:7},(e,t)=>{let n=new _i,r=[`#f5b81e`,`#ee86a0`,`#1f7f98`][t%3],i=this.add(new rp(.05,10,8).scale(1.2,.9,.4),r,{unlit:1}),a=this.add(new su(.014,.2,.014),r,{unlit:1}),o=this.add(new su(.09,.035,.014),r,{unlit:1});return a.position.set(.05,.1,0),o.position.set(.09,.19,0),n.add(i,a,o),n.visible=!1,this.scene.add(n),n}),this.ticks.push((e,t,{look:n})=>{this.music=Math.max(0,this.music-t);let r=this.music>0;this.disc.rotation.y+=t*(r?5:.25),this.notes.forEach((t,n)=>{let i=(e*.28+n/7)%1;t.visible=r&&i<.95,t.position.set(22.6+Math.sin(n*9+i*5)*.5,1.5+i*1.5,-5+i*.8),t.rotation.z=Math.sin(e*4+n)*.3,t.scale.setScalar(Math.sin(i*3.1)+.01)});for(let e in this.bay){let[t,r]=e9(e),i=n&&Math.abs(n.z-t)<.5&&Math.abs(n.y-r-.45)<.6;for(let t of this.bay[e])t.visible=!!i}}),this.stream=this.add(new uu(.008,.008,.2,8).translate(0,-.1,0),`#f5b81e`,{unlit:1}),this.stream.position.set(31.86,1.27,-2.6),this.stream.visible=!1,this.pour=0;let i=this.claw=new _i;i.add(this.add(new uu(.035,.05,.07,12),`#a7a0b0`)),this.tines=[0,1,2].map(e=>{let t=new _i,n=this.add(new su(.014,.13,.014).translate(.05,-.06,0),`#a7a0b0`);return n.rotation.z=.3,t.add(n),t.rotation.y=e*2.09,i.add(t),n}),this.cable=this.add(new uu(.006,.006,1,6).translate(0,.5,0),`#120e1c`),this.scene.add(i),this.grab=9,this.prize=this.add(new rp(.08,14,10),`#ee86a0`),this.ticks.push((e,t)=>{this.pour=Math.max(0,this.pour-t),this.stream.visible=this.pour>0,this.stream.scale.x=this.stream.scale.z=1+Math.sin(e*40)*.2;let n=this.grab+=t,r=n<1.4?n/1.4:n<1.8?1:Math.max(0,1-(n-1.8)/1.4),a=24.7+Math.sin(e*.6)*.22*(n>3.4),o=1.82-r*.62;i.position.set(a,o,-5.5),this.cable.position.set(a,o,-5.5),this.cable.scale.y=1.95-o;for(let e of this.tines)e.rotation.z=n>1.5&&n<3?-.25:.35;let s=n>1.6&&n<2.9;this.prize.position.set(s?a:24.7,s?o-.12:1.06,-5.5),n>2.9&&n<3.4&&(this.prize.position.y=o-.12-(n-2.9)**2*2.6)}),this.darts=Array.from({length:3},(e,t)=>{let n=new _i,r=this.add(new uu(.006,.006,.13,6).rotateZ(Math.PI/2),`#120e1c`),i=this.add(new su(.05,.05,.004),[`#f5b81e`,`#ee86a0`,`#1f7f98`][t],{unlit:1});return i.position.x=.08,n.add(r,i),n.visible=!1,this.scene.add(n),n}),this.dn=0,this.ticks.push((e,t)=>{for(let e of this.darts)if(e.userData.k!==void 0&&e.userData.k<1){let n=e.userData;n.k=Math.min(1,n.k+t*3),e.position.lerpVectors(n.a,n.b,n.k),e.position.y+=Math.sin(n.k*3.14)*.15}}),this.lamps=[-2.6,0,2.6].map((e,t)=>{let n=new _i,r=[`#2c9444`,`#d2201c`,`#2c9444`][t],i=this.add(new Tf([[.03,.24],[.06,.2],[.24,0],[.22,0],[.04,.18]].map(e=>new H(...e)),26),r,{side:2}),a=this.add(new uu(.006,.006,1.1,6).translate(0,.78,0),`#120e1c`),o=this.add(new rp(.06,12,10),`#ffe9a8`,{unlit:1,emit:1});o.position.y=.05,n.add(i,a,o);for(let e of[i,a,o])e.position.y-=1.35;return n.position.set(31.35,3.4,e),this.scene.add(n),{g:n,a:0,v:0}}),this.ticks.push((e,t)=>{for(let n of this.lamps)n.v+=(-n.a*9-n.v*.35)*t,n.a+=n.v*t,n.g.rotation.x=n.a,n.g.rotation.z=Math.sin(e*.9+n.g.position.z)*.012})}swing(){for(let e of this.lamps)e.v+=1.6*(Math.random()<.5?1:-1)}shot(){let e=this.play.phys,t=e.by.ball0?.[0];if(!t)return;let n=t.b.translation();if(n.y<.7)return t.b.setTranslation({x:24.95,y:.84,z:1.4},!0),t.b.setLinvel({x:0,y:0,z:0},!0),`rack`;let r=Object.keys(e.by).filter(e=>/^ball[1-9]/.test(e)).map(t=>e.by[t][0].b.translation()).filter(e=>e.y>.7).sort((e,t)=>Math.hypot(e.x-n.x,e.z-n.z)-Math.hypot(t.x-n.x,t.z-n.z))[0]||{x:26,z:1.4},i=Math.hypot(r.x-n.x,r.z-n.z)||1;t.b.setLinvel({x:(r.x-n.x)/i*4.2,y:0,z:(r.z-n.z)/i*4.2+(Math.random()-.5)*.3},!0)}dart(){let e=this.darts[this.dn++%3],t=Math.random()*.2,n=Math.random()*6.28;return e.visible=!0,e.userData={k:0,a:new U(23.2,1.5,4.6),b:new U(21.16,1.75+Math.sin(n)*t,4.6+Math.cos(n)*t)},t<.03}work(e,t){let n=Math.sin(t*9),r=Math.sin(t*1.3);e.bend(`Spine`,4,0,0),e.bend(`Head`,6+3*r,0,0),e.bend(`RightArm`,-34+4*n,0,62-e.drop),e.elbow(`Right`,86+7*n),e.bend(`LeftArm`,-34+4*n,0,e.drop-62),e.elbow(`Left`,84+7*n)}},n9=t({DOORS:()=>r9,JARS:()=>i9,default:()=>s9,jar:()=>a9}),r9={cold:[-14,0,Math.PI/2,`#c3cfd3`],office:[-12,6,Math.PI,`#f3c23c`],lab:[-9,-6,0,`#2f9a58`],table:[0,-6,0,`#e4502a`],alley:[0,6,Math.PI,`#17161a`],dishpit:[9,-6,0,`#f2a3b4`],pastry:[12,6,Math.PI,`#e4502a`],cinema:[14,0,-Math.PI/2,`#1f5fc4`]},i9=[[`street`,`street`],[`alley`,`alley`],[`cold`,`freezer`],[`freeze`,`deep freeze`],[`office`,`reception`],[`lab`,`cellar`],[`cinema`,`bar`],[`dock`,`dry store`],[`dishpit`,`dish pit`],[`pastry`,`pastry`],[`tandoor`,`tandoor`],[`terrace`,`terrace`],[`garden`,`greenhouse`],[`staff`,`staff`],[`cave`,`cheese`],[`yard`,`yard`],[`spice`,`spice`],[`market`,`market`],[`table`,`table`]],a9=e=>[2.11+e%7*.83,[1.94,1.38,.885][e/7|0],-5.73],o9=[];for(let e=0;e<3;e++)for(let t of[-1,1])o9.push([-7.5+.5*(e+.5),-5.46+t*.2]);for(let e=0;e<2;e++)for(let t of[-1,1])o9.push([-4.6+.5*(e+.5),-5.46+t*.2]);var s9=class extends C7{static name=`Flat vinyl`;constructor(e){super(e,`line`),this.spot=[0,0,-2.5,0],this.heads={chef:{Head:1.12},guest:{Head:1.12}},this.sun=[.3,.74,.52],this.fire=0,this.span=12,this.lid=2.75,this.look=`
vec3 look(Px g){vec2 px=gl_FragCoord.xy/uPx;vec3 ink=vec3(.075,.07,.085);if(g.sky)return ink;
  vec2 j=(vec2(vn(px/70.),vn(px/70.+40.))-.5)*1.2*uPx/uRes;float w=1.2*uPx*clamp(1.1-g.z*.022,.72,1.);
  vec2 e=edgeP(uv0+j,w,.72);vec2 f=edgeP(uv0+j,w*.55,.80);float line=max(e.x,f.y*.92);float fl=step(.95,g.unl);
  // no light at all: a thing is one colour, a gap is black, steel is a pale blue and its shine a couple of white strokes
  vec3 c=g.c;if(g.unl<.95){float l=Lu(c),s=max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b));
    if(s<.13&&l>.42&&l<.93&&c.b>c.r-.012)c=l>.855?vec3(.965,.975,.98):vec3(.735,.815,.850);else if(s<.13&&l<=.42&&l>.12&&g.N.y>-.9)c=vec3(.20,.20,.215);
    if(c.r>c.b&&s<.16&&l>.7)c=l>.93?c:vec3(.902,.875,.804);if(g.N.y<-.55&&g.W.y<3.2)c=ink;}
  line=max(line*(fl>.5?e.x:1.),g.ink*smoothstep(12.,3.,g.dist)*.95);c=mix(c,vec3(1.,.95,.78),clamp(g.em,0.,1.)*.25);
  c=mix(c,ink,clamp(line,0.,1.));return c*(1.-.035*(vn(px*.85)-.5)-.03*(fbm(px*.22)-.5));}`}posters(){let e=`#131215`,t=`#f7f5ee`,n=[[`#f79aa8`,e,`ONION`,t=>{t.fillStyle=e,t.beginPath(),t.ellipse(150,190,92,84,0,0,7),t.fill(),t.beginPath(),t.moveTo(120,116),t.quadraticCurveTo(150,70,142,44),t.lineTo(166,40),t.quadraticCurveTo(160,80,184,118),t.fill(),t.strokeStyle=`#f79aa8`;for(let e of[-60,-32,0,32,60])t.beginPath(),t.moveTo(150+e*.3,116),t.quadraticCurveTo(150+e*1.3,190,150+e*.3,268),t.stroke()}],[e,`#f2491a`,`FIRE`,t=>{t.fillStyle=`#f2491a`,t.beginPath(),t.moveTo(150,30),t.bezierCurveTo(170,100,250,130,232,214),t.bezierCurveTo(224,268,180,284,150,284),t.bezierCurveTo(96,284,62,244,70,196),t.bezierCurveTo(76,160,104,150,108,112),t.bezierCurveTo(128,128,130,150,132,160),t.bezierCurveTo(156,120,150,70,150,30),t.fill(),t.fillStyle=e,t.beginPath(),t.ellipse(150,240,34,30,0,0,7),t.fill()}],[t,e,`FISH`,n=>{n.fillStyle=e,n.beginPath(),n.ellipse(140,160,104,48,-.35,0,7),n.fill(),n.beginPath(),n.moveTo(222,118),n.lineTo(284,62),n.lineTo(276,150),n.fill(),n.strokeStyle=t;for(let e=0;e<6;e++)n.beginPath(),n.moveTo(96+e*24,136-e*6),n.quadraticCurveTo(112+e*24,164-e*9,104+e*24,196-e*10),n.stroke();n.fillStyle=t,n.beginPath(),n.arc(66,178,11,0,7),n.fill()}],[`#1ea04a`,t,`SALT`,n=>{n.fillStyle=t,n.beginPath(),n.moveTo(104,110),n.lineTo(196,110),n.lineTo(214,280),n.lineTo(86,280),n.fill(),n.stroke(),n.fillStyle=e,n.beginPath(),n.ellipse(150,104,52,34,0,Math.PI,0),n.fill();for(let e=0;e<22;e++)n.fillStyle=t,n.fillRect(40+e*83%220,30+e*47%60,9,9)}],[`#f0ad2c`,e,`HANDS`,t=>{t.fillStyle=e,t.fillRect(104,150,92,134);for(let e=0;e<4;e++)t.beginPath(),t.roundRect(100+e*25,62+Math.abs(e-1.4)*14,21,120,10),t.fill();t.save(),t.translate(200,210),t.rotate(.7),t.beginPath(),t.roundRect(-8,-78,24,96,12),t.fill(),t.restore(),t.strokeStyle=`#f0ad2c`,t.beginPath(),t.moveTo(116,214),t.quadraticCurveTo(150,236,182,206),t.stroke()}],[`#a9cfdc`,`#1467c8`,`ICE`,n=>{n.fillStyle=`#1467c8`,n.fillRect(66,116,150,150),n.fillStyle=t,n.beginPath(),n.moveTo(66,116),n.lineTo(104,76),n.lineTo(252,76),n.lineTo(216,116),n.fill(),n.fillStyle=e,n.beginPath(),n.moveTo(216,116),n.lineTo(252,76),n.lineTo(252,226),n.lineTo(216,266),n.fill(),n.strokeStyle=t,n.beginPath(),n.moveTo(90,150),n.lineTo(90,200),n.moveTo(112,146),n.lineTo(112,170),n.stroke()}]].map(([t,n,r,i])=>bb(300,420,a=>{a.fillStyle=t,a.fillRect(0,0,300,420),a.lineWidth=7,a.lineCap=`round`,a.strokeStyle=e,i(a),a.fillStyle=n===t?e:n,a.font=`800 58px 'Bricolage Grotesque', sans-serif`,a.textAlign=`center`,a.fillText(r,150,346),a.strokeStyle=a.fillStyle,a.lineWidth=5;for(let e=0;e<3;e++){let t=34;for(;t<262;){let n=8+(t*7+e*31)%23;a.beginPath(),a.moveTo(t,368+e*16),a.lineTo(Math.min(266,t+n),367+e*16),a.stroke(),t+=n+11}}})),r=(e,t,r,i,a,o=1)=>{let s=this.add(new su(.5*o,.7*o,.012),`#ffffff`,{map:n[e%n.length],unlit:1});return s.position.set(t,r,i),s.rotation.set(0,a,(e*37%7-3)*.006),s};[1.62,2.24,2.86,6.3,6.92,7.54].forEach((e,t)=>r(t,e,2.94,-5.985,0,.92));for(let e of[-1,1])[-4.7,-3.9,-3.1,-2.3,2.3,3.1,3.9,4.7].forEach((t,n)=>r(n+(e>0?2:4),e*13.985,2.72,t,-e*Math.PI/2,1.1));[-9.4,-8.6,-3.8,-3,-2.2,2.2,3,8.6,9.4].forEach((e,t)=>r(t+1,e,2.72,5.985,Math.PI,1.1))}build(e,t){this.posters();for(let e in r9){let[t,n,r,i]=r9[e];this.door([t,n],r,2.25,i,{glass:e===`cold`?`#ffffff`:`#9cc7dc`})}let n=new du(.022,.09,6).translate(0,.045,0),r=o9.length*8,i=(e,t)=>{let i=new tl(n,this.mat({color:e,unlit:1,emit:1}),r);return i.frustumCulled=!1,i.layers.enable(1),i.userData.k=t,this.scene.add(i),i},a=[i(`#1f5fc4`,1),i(`#ee8a2c`,.62)],o=new G,s=new bn,c=new U,l=new U;this.on=o9.map((e,t)=>[1,0,0,1,0,1,1,0,0,1][t]),this.ticks.push((e,t)=>{this.fire=Math.max(0,this.fire-t*.8),o9.forEach(([t,n],r)=>{for(let i=0;i<8;i++){let u=i*.785,d=1+(r===1||r===3?this.fire*5:0),f=this.on[r]*(.8+.35*Math.sin(e*17+i*2.1+r))*d;c.set(t+Math.cos(u)*.085*(1+this.fire*.5),.965,n+Math.sin(u)*.085);for(let e of a)o.compose(c,s,l.set(1+this.fire,f*e.userData.k+1e-4,1+this.fire)),e.setMatrixAt(r*8+i,o)}});for(let e of a)e.instanceMatrix.needsUpdate=!0}),this.bask=[-1,1].map(e=>{let t=new _i,n=new uu(.1,.085,.13,4,1,!0).rotateY(.785),r=this.add(n,`#8ea1a9`),i=this.add(new su(.02,.02,.34),`#17161a`),a=this.add(new su(.12,.05,.12),`#ee8a2c`);return i.position.set(0,.07,.2),a.position.y=.05,t.add(r,i,a),t.position.set(-3.22+e*.14,1.12,-5.44),this.scene.add(t),{g:t,down:+(e<0),y:1.1}}),this.ticks.push((e,t)=>{for(let n of this.bask)n.y+=((n.down?.87:1.14)-n.y)*Math.min(1,t*7),n.g.position.y=n.y+(n.down?Math.sin(e*23+n.g.position.x*9)*.004:0)});let u=new tl(new wf(1,2),this.mat({color:`#fbf8f0`,unlit:1}),34),d=[[-7.15,1.12,-5.22],[-4.35,1.2,-5.24],[-6.5,1.12,-5.24],[-5.35,1,-5.42],[-3.22,1,-5.42]];u.frustumCulled=!1,this.scene.add(u),this.ticks.push(e=>{for(let t=0;t<34;t++){let n=d[t%5],r=(e*.33+t*.381)%1,i=Math.sin(r*Math.PI)*(.035+.05*r)*(t%5==2?1+this.fire:1);o.compose(c.set(n[0]+Math.sin(t*7+r*4)*.1*(.4+r),n[1]+r*.85,n[2]+Math.cos(t*5+r*3)*.06),s,l.setScalar(i+1e-4)),u.setMatrixAt(t,o)}u.instanceMatrix.needsUpdate=!0}),this.slip=this.add(new ep(.1,.34).translate(0,.17,0),`#fbf8f0`,{side:2,unlit:1}),this.slip.position.set(3.55,1.08,-1.4),this.slip.rotation.x=-.3,this.out=0,this.ticks.push((e,t)=>{this.out=Math.max(0,this.out-t*.12),this.slip.scale.y=.25+Math.min(1,(1-Math.abs(this.out*2-1))*3)*1.1})}toss(){this.fire=1,this.play.phys.boom(-6.5,.98,-5.24,.5,1.75)}work(e,t){let n=Math.sin(t*5),r=Math.sin(t*2.5);e.bend(`Spine`,7,0,0),e.bend(`Head`,9,0,0),e.bend(`RightArm`,-24,0,66-e.drop),e.elbow(`Right`,62+9*n),e.bend(`LeftArm`,-26,0,e.drop-66),e.elbow(`Left`,58-4*r)}},c9=new U,l9=e=>()=>((e=e*16807%0x7fffffff)-1)/0x7ffffffe,u9=class{constructor(e){this.gl=e,this.el=document.createElement(`canvas`),this.el.className=`stage2d`,this.el.hidden=!0,document.getElementById(`view`).after(this.el),this.g=this.el.getContext(`2d`),this.last=``,this.items=[],this.q0=0,this.t=0,this.fps=12,this.R=l9(77)}show(e){this.el.hidden=!e,this.last=``}to(e,t,n){return c9.set(e,t,n).project(this.c),[(c9.x+1)/2*this.w,(1-c9.y)/2*this.h]}board(e){let t=this.side?(t,n)=>this.to(e,n,t*this.side):(t,n)=>this.to(t,n,e),n=t(0,0),r=t(1,0),i=t(0,1);return this.rot=this.c.rotation.z?Math.atan2(r[1]-n[1],r[0]-n[0]):0,{s:Math.hypot(n[1]-i[1],n[0]-i[0]),x:n[0],y:n[1],sx:r[0]-n[0]}}layer(e,t,n,r={}){let i={d:e,box:t,draw:n,tiles:null,q:0,...r};return this.items.push(i),i}live(e,t,n={}){let r={d:e,live:t,...n};return this.items.push(r),r}bake(e,t){let[n,r,i,a]=e.box,o=Math.min(t,4096/(a-r),3e3),s=Math.ceil((i-n)*o),c=Math.ceil((a-r)*o),l=Math.ceil(s/2048);e.tiles=[],e.q=t,e.k=o;for(let i=0;i<l;i++){let a=document.createElement(`canvas`);a.width=Math.min(2048,s-i*2048)+2,a.height=c;let l=a.getContext(`2d`);l.setTransform(o,0,0,o,-n*o-i*2048,-r*o),l.lineJoin=l.lineCap=`round`;let u=this.g,d=this.lw;this.g=l,this.lw=this.width(t/this.dpr)/(t/this.dpr),this.R=l9(e.seed||1+Math.abs(Math.round(n*131+r*17+e.d*7))),e.draw(l),this.g=u,this.lw=d,e.tiles.push(a)}}width(e){return Math.max(1.2,this.h/330*(e/this.base||1)**.7)}place(e){let t=this.board(e.d);return[t.s,t.x,t.y]}paint(e,t){}frame(e,t,n,r){let i=innerWidth,a=innerHeight,o=Math.min(this.maxDpr||2,devicePixelRatio||1),s=Math.round(i*o),c=Math.round(a*o);(this.el.width!==s||this.el.height!==c)&&(this.el.width=s,this.el.height=c,this.last=``),this.c=e,this.w=i,this.h=a,this.dpr=o,this.t=r.still?0:Math.floor(t*this.fps)/this.fps,this.real=t,this.ctx=r,this.tick?.(n,r);let l=e.matrixWorldInverse.elements,u=[this.t,e.fov.toFixed(3),r.p.x.toFixed(2),r.p.z.toFixed(2),r.hover?.id,i,a];for(let e of[0,5,12,13,14])u.push(l[e].toFixed(3));let d=u.join();if(d===this.last)return;this.last=d;let f=this.g;f.setTransform(1,0,0,1,0,0),f.lineJoin=f.lineCap=`round`;let p=[...this.items,...this.people?.(n,r)||[]].sort((e,t)=>(e.d+(e.bias||0))*(this.away||1)-(t.d+(t.bias||0))*(this.away||1));this.under(f,s,c,o);let m=3;for(let e of p){if(e.when&&!e.when(r))continue;let[t,n,s]=this.place(e);this.lw=this.width(t)/t;let c=Math.cos(this.rot||0),l=Math.sin(this.rot||0);if(e.live){f.setTransform(t*o*c,t*o*l,-t*o*l,t*o*c,n*o,s*o),e.live(f,this);continue}let[u,d,p,h]=e.box,g=20+Math.abs(l)*t*9;if(n+p*t<-g||n+u*t>i+g||s+h*t<-g||s+d*t>a+g)continue;let _=t*o;if((!e.tiles||Math.abs(_/e.q-1)>.012&&m>0&&(Math.abs(_/e.q-1)>.6||Math.abs(t-(this.s0||t))<t*.002))&&(this.bake(e,_),m--),this.rot){let t=_/e.k;f.setTransform(t*c,t*l,-t*l,t*c,n*o,s*o),e.tiles.forEach((t,n)=>f.drawImage(t,u*e.k+n*2048,d*e.k));continue}f.setTransform(1,0,0,1,0,0);let v=_/e.k,y=Math.abs(v-1)<.001;e.tiles.forEach((e,r)=>{let i=(n+u*t)*o+r*2048*v,a=(s+d*t)*o;y?f.drawImage(e,Math.round(i),Math.round(a)):f.drawImage(e,i,a,e.width*v,e.height*v)})}this.s0=p.length?this.place(p[0])[0]:0,f.setTransform(o,0,0,o,0,0),this.over?.(f,i,a)}under(e,t,n){e.fillStyle=this.bg||`#fff`,e.fillRect(0,0,t,n)}},d9=Math.PI/180,f9={alley:{fp:92},cold:{fov:20,yaw:0,pitch:0,y:1.4,H:4,W:4,fx:1,fz:1,orbit:Math.PI,live:1},dishpit:{fov:6,yaw:0,pitch:0,y:1.4,H:4,W:4,fx:1,fz:1,orbit:Math.PI,live:1},line:{fov:52,yaw:0,pitch:-.16,y:1.4,H:4,W:4,fx:1,fz:1,orbit:Math.PI,live:1},office:{fov:30,yaw:0,pitch:-.07,y:1.4,H:4,W:4,fx:1,fz:1,orbit:Math.PI,live:1},cinema:{fov:52,yaw:-Math.PI/2,pitch:-.14,y:1.4,H:4,W:4,fx:1,fz:1,orbit:Math.PI,live:1},pastry:{fov:11.5,yaw:.56,pitch:-.62,y:1,H:4,W:4,fx:1,fz:1,orbit:Math.PI,live:1},lab:{fov:3,yaw:-26*d9,pitch:-44*d9,y:1.1,H:8.4,W:6.2,fx:.75,fz:.62,orbit:Math.PI,page:1,top:1},dock:{fov:13,yaw:.62,pitch:-.66,y:1,H:4,W:4,fx:1,fz:1,orbit:Math.PI,live:1},street:{fov:40,yaw:0,pitch:-4*d9,y:1.4,H:4,W:4,fx:1,fz:1,orbit:Math.PI,shots:1},freeze:{fov:40,yaw:0,pitch:-4*d9,y:1.4,H:4,W:4,fx:1,fz:1,orbit:Math.PI,shots:1},mise:{fov:3,yaw:0,pitch:-90*d9,y:0,H:6.9,W:5,fx:.8,fz:.8,orbit:Math.PI,page:1,top:1,lim:[44,58.4],limZ:[-6.4,3.2]},tandoor:{fov:3,yaw:0,pitch:-9*d9,y:4.17,H:9.5,W:6.4,fx:.7,fz:0,orbit:Math.PI,page:1,top:1,lim:[58.8,75.8]},terrace:{fov:62,yaw:0,pitch:-.1,y:1.4,H:4,W:4,fx:1,fz:1,orbit:Math.PI,live:1},garden:{fov:46,yaw:0,pitch:-.1,y:1.4,H:4,W:4,fx:1,fz:1,orbit:Math.PI,live:1},staff:{fov:50,yaw:0,pitch:-.1,y:1.4,H:4,W:4,fx:1,fz:1,orbit:Math.PI,live:1},cave:{fov:50,yaw:0,pitch:-.1,y:1.4,H:4,W:4,fx:1,fz:1,orbit:Math.PI,live:1},yard:{fov:48,yaw:0,pitch:-.1,y:1.4,H:4,W:4,fx:1,fz:1,orbit:Math.PI,live:1},spice:{fov:52,yaw:0,pitch:-.1,y:1.4,H:4,W:4,fx:1,fz:1,orbit:Math.PI,live:1},market:{fov:40,yaw:0,pitch:-.1,y:1.4,H:4,W:4,fx:1,fz:1,orbit:Math.PI,live:1},table:{fov:6,yaw:0,pitch:0,y:1.4,H:4,W:4,fx:1,fz:1,orbit:Math.PI,live:1}},p9=(e,t,n)=>Math.min(n,Math.max(t,e)),m9=(e,t,n)=>e+(t-e)*n,h9=e=>Math.atan2(Math.sin(e),Math.cos(e)),g9=class{constructor(){this.m=0,this.key=null,this.yaw=this.yawT=this.pitch=this.pitchT=0,this.zoom=this.zoomT=1,this.at=[0,1,0],this.look=null,this.clip=[[0,0,0,9],[0,0,0,9],[0,0,0,9]],this.off=0}get out(){return this.m>.5}enter(e){if(this.key===e)return;this.key=e;let t=f9[e];this.look=null,this.slide=[0,0],this.zoom=this.zoomT=1,t.fp||(this.yaw=this.yawT=t.yaw,this.pitch=this.pitchT=t.pitch),this.fresh=!0}drag(e,t){let n=f9[this.key];if(n.page){this.slide||=[0,0];let r=n.H*this.zoom*1.1;this.slide[0]=p9(this.slide[0]+e*r,-5,5),this.slide[1]=p9(this.slide[1]+t*r,-5,5)}else this.yawT+=e,this.pitchT=p9(this.pitchT+t,-89*d9,-2*d9),Math.abs(this.yawT-n.yaw)>n.orbit*40&&(this.yawT=n.yaw)}face(e){if(f9[this.key].page)return;let t=h9(e-this.yawT);Math.abs(t)>75*d9&&(this.yawT+=t-Math.sign(t)*(f9[this.key].top?38*d9:0))}step(e,t,n,r,i,a,o,s){let c=f9[this.key],l=r||c.fp?0:1;this.m=s?l:p9(this.m+Math.sign(l-this.m)*e/1.5,0,1);let u=this.m*this.m*(3-2*this.m),d=s||this.fresh?1:1-Math.exp(-e*5),f={p:[t.x-Math.sin(t.yaw)*Math.cos(t.pitch)*3,n+Math.sin(t.pitch)*3,t.z-Math.cos(t.yaw)*Math.cos(t.pitch)*3],yaw:t.yaw,pitch:t.pitch,fov:i*d9,H:6*Math.tan(i*d9/2)},p=f;if(!c.fp){this.yaw+=(this.yawT-this.yaw)*d,this.pitch+=(this.pitchT-this.pitch)*d,this.zoom+=(this.zoomT-this.zoom)*d;let e=l7[this.key],n=(e[0]+e[2])/2,r=c.at?c.at[1]:(e[1]+e[3])/2,i=this.look,a=i?[i.x,i.y,i.z]:[m9(n,t.x,c.fx),c.y,m9(r,t.z,c.fz)];if(c.page&&!i&&this.slide){let[e,t]=this.slide,n=Math.cos(c.yaw),r=Math.sin(c.yaw);a[0]+=e*n+t*r,a[2]+=-e*r+t*n}if(c.lim){let e=Math.max(c.H*o,c.W)*this.zoom/2,t=(c.lim[0]+c.lim[1])/2;a[0]=p9(a[0],Math.min(c.lim[0]+e,t),Math.max(c.lim[1]-e,t))}if(c.limZ){let e=Math.max(c.H,c.W/o)*this.zoom/2,t=(c.limZ[0]+c.limZ[1])/2;a[2]=p9(a[2],Math.min(c.limZ[0]+e,t),Math.max(c.limZ[1]-e,t))}if(c.pb){let e=Math.cos(c.yaw),t=Math.sin(c.yaw),n=Math.sin(-c.pitch),r=Math.cos(c.pitch),i=Math.max(c.H,c.W/o)*this.zoom/2,s=i*o,l=a[0]*e-a[2]*t,u=(a[0]*t+a[2]*e)*n-a[1]*r,[d,f,p,m]=c.pb,h=(e,t,n,r)=>n-t<2*r?(t+n)/2:p9(e,t+r,n-r),g=h(l,d,p,s)-l,_=h(u,f,m,i)-u;a[0]+=e*g+t*n*_,a[1]-=r*_,a[2]+=-t*g+e*n*_}for(let e=0;e<3;e++)this.at[e]+=(a[e]-this.at[e])*d;this.fresh=!1,p={p:this.at,yaw:this.yaw,pitch:this.pitch,fov:c.fov*d9,H:Math.max(c.H,c.W/o)*this.zoom}}let m=f.yaw+h9(p.yaw-f.yaw)*u,h=m9(f.pitch,p.pitch,u),g=Math.exp(m9(Math.log(f.fov),Math.log(p.fov),u)),_=Math.exp(m9(Math.log(f.H),Math.log(p.H),u)),v=_/2/Math.tan(g/2),y=[0,1,2].map(e=>m9(f.p[e],p.p[e],u)),b=[Math.sin(m)*Math.cos(h),-Math.sin(h),Math.cos(m)*Math.cos(h)],x=l7[this.key],S=!c.fp&&c.cut&&u>.04,C=c.cut>0&&c.cut<1?c.cut:.02,w=this.clip;if(w[0]=S&&Math.abs(b[0])>.1?b[0]>0?[1,0,0,x[2]-C]:[-1,0,0,-x[0]-C]:[0,0,0,9],w[1]=S&&Math.abs(b[2])>.1?b[2]>0?[0,0,1,x[3]-C]:[0,0,-1,-x[1]-C]:[0,0,0,9],w[2]=S&&c.top?[0,1,0,c.lid??2.86]:[0,0,0,9],S&&!c.top){let e=Math.abs(b[0])>.5?w[0]:w[1],t=this.look,n=t?Math.min(e[3],e[0]*t.x+e[2]*t.z+.85):e[3];this.fore=this.fore===void 0||s?n:this.fore+(n-this.fore)*d,e[3]=this.fore}else this.fore=void 0;let T=Math.max(0,v-3-_*.5);return this.off=T,{pos:[y[0]+b[0]*v,y[1]+b[1]*v,y[2]+b[2]*v],yaw:m,pitch:h,roll:m9(a,c.roll||0,u),fov:g/d9,near:u>0?Math.max(.06,v-40):.06,far:u>0?Math.max(160,v+160):160,off:T,k:u,d:v}}},_9=class extends u9{constructor(e,t){super(e);let n=f9[t];this.sy=Math.sin(n.yaw),this.cy=Math.cos(n.yaw),this.SI=Math.sin(-n.pitch),this.CO=Math.cos(n.pitch)}p(e,t,n){return[e*this.cy-n*this.sy,(e*this.sy+n*this.cy)*this.SI-t*this.CO]}dep(e,t){return e*this.sy+t*this.cy}frame(e,t,n,r){this.c=e,this.w=innerWidth,this.h=innerHeight;let i=this.to(-7,0,-20),a=this.to(-7+this.cy,0,-20-this.sy),o=Math.hypot(a[0]-i[0],a[1]-i[1]),s=this.p(-7,0,-20);this.ax=[o,i[0]-s[0]*o,i[1]-s[1]*o],super.frame(e,t,n,r)}place(){return this.ax}at(e,t,n,r,i={}){let[a,o]=this.p(e,0,t),s=[a+n[0],o+n[1],a+n[2],o+n[3]];return this.layer(this.dep(e,t)+(i.bias||0),s,e=>{e.save(),e.translate(a,o),r(e),e.restore()},{...i,bias:0})}liveAt(e,t,n,r={}){let[i,a]=this.p(e,0,t);return this.live(this.dep(e,t),e=>{e.save(),e.translate(i,a),n(e),e.restore()},r)}curve(e,t=!0){let n=e.length,r=new Path2D,i=r=>t?e[(r+n)%n]:e[Math.max(0,Math.min(n-1,r))];r.moveTo(...e[0]);for(let e=0;e<(t?n:n-1);e++){let t=i(e-1),n=i(e),a=i(e+1),o=i(e+2);r.bezierCurveTo(n[0]+(a[0]-t[0])/6,n[1]+(a[1]-t[1])/6,a[0]-(o[0]-n[0])/6,a[1]-(o[1]-n[1])/6,...a)}return t&&r.closePath(),r}straight(e,t=!0){let n=new Path2D;return e.forEach((e,t)=>t?n.lineTo(...e):n.moveTo(...e)),t&&n.closePath(),n}turned(e,t=5){let n=this.SI,r=this.CO,i=[],[a,o]=e[0],[s,c]=e.at(-1);for(let e=0;e<=t;e++){let s=Math.PI*(1-e/t);i.push([Math.cos(s)*a,-o*r+Math.sin(s)*a*n])}for(let[t,n]of e.slice(1))i.push([t,-n*r]);for(let e=1;e<t;e++){let a=-Math.PI*e/t;i.push([Math.cos(a)*s,-c*r+Math.sin(a)*s*n])}for(let[t,n]of e.slice(1).reverse())i.push([-t,-n*r]);return i}ell(e,t,n,r=this.SI,i=12,a=0){let o=[];for(let s=0;s<i;s++){let c=s/i*Math.PI*2,l=1+(this.R()-.5)*a;o.push([e+Math.cos(c)*n*l,t+Math.sin(c)*n*r*l])}return o}paper(e,t,n,r,i=`multiply`){if(!this.pat){let t=document.createElement(`canvas`);t.width=t.height=512,r(t.getContext(`2d`),512),this.pat=e.createPattern(t,`repeat`)}e.globalCompositeOperation=i,e.fillStyle=this.pat,e.fillRect(0,0,t,n),e.globalCompositeOperation=`source-over`}},v9=e=>`./plates/`+e,y9=e=>new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=()=>n(Error(`plate `+e)),r.src=v9(e)}),b9=async(e,t)=>{let[n,r,i]=await Promise.all([fetch(v9(e+`.json`)).then(e=>e.json()),y9(e+`.webp`),t?y9(e+`-who.png`):null]);return{...n,i:r,w:i}},x9=class{constructor(e){this.P=e,this.q=e.w.width>3e3?2:1;let t=document.createElement(`canvas`),n=t.width=Math.round(e.w.width/this.q),r=t.height=Math.round(e.w.height/this.q),i=t.getContext(`2d`,{willReadFrequently:!0});i.imageSmoothingEnabled=!1,i.drawImage(e.w,0,0,n,r);let a=i.getImageData(0,0,n,r).data,o=e.who.length,s=o>255,c=this.b=Array.from({length:o},()=>[1e9,1e9,-1,-1]);this.m=new Uint16Array(n*r),this.w=n;for(let e=0,t=0;t<r;t++)for(let r=0;r<n;r++,e++){let n=this.m[e]=a[e*4]+(s?a[e*4+1]*256:0);if(n&&n<o){let e=c[n];r<e[0]&&(e[0]=r),t<e[1]&&(e[1]=t),r>e[2]&&(e[2]=r),t>e[3]&&(e[3]=t)}}this.c={}}get(e){if(this.c[e])return this.c[e];let[t,n,r,i]=this.b[e],a=r-t+1,o=i-n+1,s=document.createElement(`canvas`),c=this.q;s.width=a,s.height=o;let l=s.getContext(`2d`),u=l.createImageData(a,o);for(let r=0;r<o;r++)for(let i=0;i<a;i++)this.m[(r+n)*this.w+i+t]===e&&(u.data[(r*a+i)*4+3]=255);l.putImageData(u,0,0);let d=document.createElement(`canvas`);d.width=a*c,d.height=o*c;let f=d.getContext(`2d`);return f.drawImage(s,0,0,a*c,o*c),f.globalCompositeOperation=`source-in`,f.drawImage(this.P.i,t*c,n*c,a*c,o*c,0,0,a*c,o*c),this.c[e]={c:d,x:t*c,y:n*c}}};function S9(e,t,{p:n,speed:r,talk:i,still:a},o=1.15){e.ph=((e.ph||0)+r*t*o)%1,e.mv=r>.15,e.face===void 0&&(e.face=n.yaw);let s=Math.atan2(Math.sin(n.yaw-e.face),Math.cos(n.yaw-e.face));e.face+=s*Math.min(1,t*12),e.talk=i>0,e.st=a}var C9=(e,t,n)=>{let r=t.dirs;return`g${(Math.round((e.face-n)/(Math.PI*2)*r)%r+r)%r}-${e.mv?Math.floor(e.ph*8):`s`}`};function w9(e,t,n){let r=t.at.get(n);if(r===void 0)return;let[i,a,o,s]=t.cell,c=t.ppm,l=Math.round(i*c),u=Math.round(a*c);e.drawImage(t.i,r%t.cols*i*c,Math.floor(r/t.cols)*a*c,l,u,-o,-s,i,a)}var T9=async e=>{let t=await b9(e);return t.at=new Map(t.names.map((e,t)=>[e,t])),t},E9=class extends _9{constructor(e,t,n){super(e,t),this.key=t,this.yaw=n.yaw,this.fps=12}async load(){let[e,t,n]=await Promise.all([b9(this.key,1),T9(this.key+`-cast`),this.fx?T9(this.key+`-fx`):null]);this.P=e,this.C=t,this.F=n,this.cut=new x9(e);let[r,i,a,o]=e.box;f9[this.key].pb=e.box,this.live(-1e6,t=>t.drawImage(e.i,r,i,a-r,o-i)),this.fore=e.who.map((e,t)=>e&&e.front&&this.cut.b[t][2]>=0?{i:t,d:this.dep(e.x,e.z)}:null).filter(Boolean),this.build?.()}fxAt(e,t,n,r={}){let[i,a]=this.p(e,0,t),o=this.live(this.dep(e,t)+(r.bias||0),e=>{e.save(),e.translate(i,a),w9(e,this.F,n(this.t)),e.restore(),r.free||this.front(e,o.d,i-this.F.cell[2],a-this.F.cell[3],i-this.F.cell[2]+this.F.cell[0],a)},{when:r.when});return o}front(e,t,n,r,i,a){let o=this.P,s=this.cut.q,c=o.ppm/s,[l,u]=o.box;for(let s of this.fore){if(s.d<=t)continue;let d=this.cut.b[s.i];if(d[2]/c+l<n||d[0]/c+l>i||d[3]/c+u<r||d[1]/c+u>a)continue;let f=this.cut.get(s.i);e.drawImage(f.c,l+f.x/o.ppm,u+f.y/o.ppm,f.c.width/o.ppm,f.c.height/o.ppm)}}tick(e,t){S9(this,e,t,this.rate),this.move?.(e,t)}shade(e){}man(e,t,n,r,i,a){let o=e.at.get(t),[s,c]=e.cell;this.men.push({x:n,y:r,w:s*i,h:c*i,u:o%e.cols*s*e.ppm/e.i.width,v:Math.floor(o/e.cols)*c*e.ppm/e.i.height,z:a})}people(e,{p:t}){let n=this.C;this.men=[];let r=(e,t,r)=>{let[i,a]=this.p(e,0,t),o=this.dep(e,t);return r[0]!==`c`&&this.ctx.S.fall||this.man(n,r,i-n.cell[2],a-n.cell[3],1,-o*this.CO),{d:o,live:e=>{e.save(),e.translate(i,a),this.shade(e,r),r[0]!==`c`&&p7(e,this.ctx.S,this.ink||`#16140f`),w9(e,n,r),e.restore(),this.front(e,o,i-n.cell[2],a-n.cell[3],i-n.cell[2]+n.cell[0],a-n.cell[3]+n.cell[1])}}},[i,a]=this.chef,o=n.names.filter(e=>e[0]===`c`).length;return[r(i,a,`c`+(this.st?0:Math.floor(this.real*(this.talk?9:2.5))%o)),r(t.x,t.z,C9(this,n,this.yaw))]}},eS=e=>`./plates/`+e,tS=`out vec2 uv0; void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}`,nS=`
precision highp float; precision highp sampler2D;
layout(location=0) out vec4 g0; layout(location=1) out vec4 g1; layout(location=2) out vec4 g2; in vec2 uv0;
uniform sampler2D tZ,tC,uShadow; uniform mat4 uPV,uShadowM; uniform vec3 uO,uR,uU,uF; uniform vec4 uBox,uMap; uniform float uPersp,uBias; uniform vec2 uZ; uniform vec4 uMan[4]; uniform vec4 uCell[2]; uniform vec2 uCw;
void main(){ // uBox: plate rectangle, uMap: screen -> plate units (scale xy, offset xy)
  vec2 q=vec2(uv0.x,1.-uv0.y)*uMap.xy+uMap.zw,k=(q-uBox.xy)/(uBox.zw-uBox.xy); float z=1e3,lit=1.; if(all(greaterThan(k,vec2(0.)))&&all(lessThan(k,vec2(1.)))){ivec2 S=textureSize(tZ,0);vec4 t=texelFetch(tZ,ivec2(k*vec2(S)),0);float h=floor(t.r*255.+.5)*256.+floor(t.g*255.+.5);z=h>65534.?1e3:uZ.x+h/65535.*uZ.y;lit=t.b;}
  for(int i=0;i<2;i++){vec4 m=uMan[i*2];vec2 e=(q-m.xy)/m.zw;if(m.z>0.&&e.x>0.&&e.y>0.&&e.x<1.&&e.y<1.){vec4 c=uCell[i];if(texture(tC,vec2(c.x+e.x*uCw.x,1.-c.y-e.y*uCw.y)).a>.5&&uMan[i*2+1].x<z+.12){z=uMan[i*2+1].x;lit=0.;}}}
  vec3 e=uR*q.x-uU*q.y,W=uPersp>.5?uO+z*(uF+e):uO+e+z*uF; vec4 p=uPV*vec4(W,1.); gl_FragDepth=clamp(p.z/p.w*.5+.5,0.,1.);
  vec4 s=uShadowM*vec4(W+vec3(0.,.015,0.),1.);vec3 c=s.xyz*.5+.5;float sh=1.;if(all(greaterThan(c,vec3(0.)))&&all(lessThan(c,vec3(1.)))){vec2 P=vec2(textureSize(uShadow,0)),t=c.xy*P-.5,f=fract(t);ivec2 b=ivec2(floor(t));float r=0.;for(int y=-1;y<=2;y++)for(int x=-1;x<=2;x++){float wx=x==-1?1.-f.x:x==2?f.x:1.,wy=y==-1?1.-f.y:y==2?f.y:1.;r+=wx*wy*step(c.z-uBias*2.5,texelFetch(uShadow,b+ivec2(x,y),0).r);}sh=r/9.;}
  g0=vec4(0.);g1=vec4(.5,.5,0.,0.);g2=vec4(sh,lit,0.,1.);
}`,rS=`
uniform float uPen;
vec2 rim(vec2 uv,float r,float crease){float z=lin(texture(tD,uv).r);vec4 n0=texture(t1,uv);bool me=n0.z>.005;float iz=1./z,un=texture(t2,uv).a,e=0.,k=0.;vec3 N=deoct(n0.xy);
  for(int i=0;i<8;i++){float a=float(i)*.7854+.2;vec2 q=vec2(cos(a),sin(a))*r/uRes;vec4 n=texture(t1,uv+q);bool you=n.z>.005;if(!me&&!you)continue;if(!me){if(lin(texture(tD,uv+q).r)<z+.02)e+=1.4;continue;}
    if(!you){if(lin(texture(tD,uv+q).r)>z)e+=1.4;continue;} e+=step(.004,abs(n.z-n0.z));k+=step(dot(deoct(n.xy),N),crease);}
  return vec2(smoothstep(.08,.4,e/8.),un>.1&&un<.3?0.:smoothstep(.08,.5,k/8.));}
`,iS={lab:`
vec4 pen(vec2 uv){vec2 px=gl_FragCoord.xy/uPen;vec2 j=(vec2(vn(px/30.),vn(px/30.+40.))-.5)*1.6*uPen/uRes;Px g=rd(uv);bool me=g.id>.005;vec2 e=rim(uv+j,1.25*uPen*(.85+.3*vn(px/40.)),.80);float line=max(e.x,e.y*step(.34,vn(px/9.)));vec3 ink=vec3(.086,.078,.059);
  if(!me){float s=(1.-smoothstep(.42,.58,g.lit))*step(.5,g.glow);vec4 c=vec4(vec3(.33,.32,.225),.80*s);return mix(c,vec4(ink,1.),line);}
  vec3 c=g.c;float t=smoothstep(.27,.31,g.lit);vec3 d=c*vec3(.44,.46,.38)+vec3(.05,.065,.05);c=mix(d,c,max(t,step(.9,g.unl)));float f=abs(fract(g.W.y*9.+g.id*7.)-.5);line=max(line,(1.-smoothstep(.05,.10,f))*step(.70,vn(vec2(g.W.x*7.+g.W.z*5.,floor(g.W.y*9.)*5.3)))*(1.-g.unl*1.0>.5?1.:0.)*step(abs(g.N.y),.6));
  c*=1.-.10*(vn(px*.8)-.5);return vec4(mix(c,ink,line),1.);}`,pastry:`
vec4 pen(vec2 uv){vec2 px=gl_FragCoord.xy/uPen;vec2 j=(vec2(vn(px/24.),vn(px/24.+40.))-.5)*1.3*uPen/uRes;Px g=rd(uv);bool me=g.id>.005;vec2 e=rim(uv+j,1.05*uPen*(.7+.6*vn(px/30.)),.74);float line=max(e.x,e.y);vec3 ink=vec3(.071,.059,.047);
  if(!me){float s=(1.-smoothstep(.42,.58,g.lit))*step(.5,g.glow);return mix(vec4(ink,s),vec4(ink,1.),line);}
  vec3 c=g.c;float dk=1.-smoothstep(.20,.25,g.lit+.10*(vn(px/3.)-.5));vec2 k=px/3.4;float dt=length(fract(k)-.5);float near=1.-smoothstep(.22,.5,g.lit);c=mix(c,ink,max(dk,step(dt,.42*near)*step(.35,vn(px/14.)))*(1.-step(.5,g.unl)));return vec4(mix(c,ink,line),1.);}`,freeze:`
vec4 pen(vec2 uv){vec2 px=gl_FragCoord.xy/uPen;vec2 j=(vec2(vn(px/40.),vn(px/40.+40.))-.5)*1.4*uPen/uRes;Px g=rd(uv);bool me=g.id>.005;vec2 e=rim(uv+j,.95*uPen*(.8+.4*vn(px/36.)),.80);float line=max(e.x*step(.16,vn(px/26.+3.)),e.y*step(.3,vn(px/12.)));vec3 ink=vec3(.106,.165,.149);
  if(!me){float s=(1.-smoothstep(.42,.58,g.lit))*step(.5,g.glow);return mix(vec4(.36,.50,.565,.62*s),vec4(ink,1.),line);}
  vec3 c=g.c;float t=smoothstep(.27,.31,g.lit);c=mix(c*vec3(.60,.70,.76)+vec3(.02,.05,.07),c,max(t,step(.9,g.unl)));c*=1.-.07*(vn(px*.8)-.5);return vec4(mix(c,ink,line),1.);}`},aS=`void main(){vec4 c=pen(uv0);o=vec4(clamp(c.rgb,0.,1.)*c.a,c.a);}`,oS=class e{static async make(t,n){let r=new e;r.key=t,r.stage=n;let i=e=>new th().loadAsync(eS(e)).then(e=>(e.colorSpace=``,e.generateMipmaps=!1,e.minFilter=e.magFilter=o,e.flipY=!1,e)),a=n.shots||[``];r.z={},await Promise.all(a.map(async e=>{let n=t+(e?`-`+e:``),a=await(await fetch(eS(n+`-z.json`))).json();r.z[e]={t:await i(n+`-z.png`),r:[a.z0,a.z1-a.z0]}}));let s=n.C,c=new lr(s.i);c.generateMipmaps=!1,c.minFilter=c.magFilter=l,c.needsUpdate=!0;let u=()=>new ur;r.d={tZ:{value:null},tC:{value:c},uShadow:d4.uShadow,uShadowM:d4.uShadowM,uBias:d4.uBias,uPV:{value:new G},uO:{value:new U},uR:{value:new U},uU:{value:new U},uF:{value:new U},uBox:{value:u()},uMap:{value:u()},uPersp:{value:0},uZ:{value:new H},uMan:{value:[u(),u(),u(),u()]},uCell:{value:[u(),u()]},uCw:{value:new H(s.cell[0]*s.ppm/s.i.width,s.cell[1]*s.ppm/s.i.height)}};let d=new nc(new ep(2,2),new mp({glslVersion:xt,vertexShader:tS,fragmentShader:nS,uniforms:r.d,depthFunc:1}));return d.frustumCulled=!1,r.deep=new Ti,r.deep.add(d),r}dispose(){for(let e in this.z)this.z[e].t.dispose();this.d.tC.value.dispose()}lay(e){let t=this.stage,n=this.d,r=innerWidth,i=innerHeight;n.uPV.value.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);let a=t.men||[];if(t.ax){let e=t.P,[a,o,s]=t.ax,c=this.z[``];n.tZ.value=c.t,n.uZ.value.set(...c.r),n.uBox.value.set(...e.box),n.uMap.value.set(r/a,i/a,-o/a,-s/a),n.uPersp.value=0;let l=e.cam.yaw,u=e.cam.pitch;n.uR.value.set(Math.cos(l),0,-Math.sin(l)),n.uU.value.set(Math.sin(l)*Math.sin(u),Math.cos(u),Math.cos(l)*Math.sin(u)),n.uF.value.set(-Math.sin(l)*Math.cos(u),Math.sin(u),-Math.cos(l)*Math.cos(u)),n.uO.value.set(0,0,0),this.pen=a*.0117}else{let e=t.P[t.k],a=this.z[t.k],[o,s]=e.size;n.tZ.value=a.t,n.uZ.value.set(...a.r),n.uBox.value.set(0,0,o,s),n.uMap.value.set(r/t.s,i/t.s,t.x0,t.y0),n.uPersp.value=1;let c=e.cam.yaw,l=e.cam.pitch,u=n.uR.value.set(Math.cos(c),0,-Math.sin(c)).divideScalar(e.f),d=n.uU.value.set(Math.sin(c)*Math.sin(l),Math.cos(l),Math.cos(c)*Math.sin(l)).divideScalar(e.f),f=n.uF.value.set(...e.fwd),p=o*(.5-(e.cam.sx||0)),m=s/2+(e.cam.sy||0)*o;f.addScaledVector(u,-p).addScaledVector(d,m),n.uO.value.set(...e.cam.pos),this.pen=t.s*o/2880*1.55}for(let e=0;e<2;e++){let t=a[e];t?(n.uMan.value[e*2].set(t.x,t.y,t.w,t.h),n.uMan.value[e*2+1].set(t.z,0,0,0),n.uCell.value[e].set(t.u,t.v,0,0)):n.uMan.value[e*2].set(0,0,0,0)}}},sS=(e,t)=>new mp({glslVersion:xt,vertexShader:tS,fragmentShader:c4+rS+iS[e]+aS,uniforms:t,depthTest:!1,depthWrite:!1}),cS=t({CROCKS:()=>lS,default:()=>dS}),lS=Array.from({length:7},(e,t)=>[-17.9+t*1.18,-19.4-Math.sin(t/6*Math.PI)*.75,.46+(6-t)*.035,.75+(6-t)*.09]),uS=`#16140f`,dS=class extends E9{static name=`Desert pen`;static chat=[-10.4,1,-21.6,1.7];constructor(e){super(e,`lab`,f9.lab),this.fx=1,this.chef=[-10.6,-22.4],this.hit={},this.burp=0,this.bg=`#edb876`}async load(e,t){let[,n]=await Promise.all([super.load(e,t),d7.make(`lab`,e,t)]);n.under=await oS.make(`lab`,this),this.play=n,this.sun=[.62,1,.3],this.flat=1,this.ss=1.5}build(){let e=e=>t=>e+Math.floor(t*7)%8;this.fxAt(-7,-21.2,e(`steam`),{bias:.2}),this.fxAt(-6.2,-14.6,e(`steam`),{bias:.2}),this.fxAt(-16.4,-22.6,e=>`pour`+Math.floor(e*9)%8,{bias:.2}),this.fxAt(-4.9,-18.4,e(`steam`),{bias:.3,free:1,when:()=>this.burp>.04}),lS.forEach(([e,t,n,r],i)=>{let[a,o]=this.p(e,r+.2,t);this.live(this.dep(e,t)+.1,e=>{let t=this.hit[i];if(!t)return;let r=1-t;e.strokeStyle=uS,e.lineWidth=.028;for(let i=0;i<3;i++){let s=r-i*.16;s<0||(e.globalAlpha=Math.min(1,t*2),e.setLineDash(i%2?[.12,.07]:[.02,.07]),e.beginPath(),e.ellipse(a,o-s*.9,n+s*.7,(n+s*.7)*.6,0,0,7),e.stroke())}e.setLineDash([]),e.globalAlpha=1})})}move(e){for(let t in this.hit)this.hit[t]=Math.max(0,this.hit[t]-e*1.1);this.burp=Math.max(0,this.burp-e*.45)}shade(e){e.fillStyle=`#6e6a4ed0`,e.beginPath(),e.ellipse(-.42,.06,.62,.2,.12,0,7),e.fill()}over(e,t,n){this.paper(e,t,n,(e,t)=>{let n=e.createImageData(t,t),r=l9(3),i=new Float32Array(t*t);for(let e=0;e<i.length;e++)i[e]=r();for(let e=0;e<t;e++)for(let r=0;r<t;r++){let a=0;for(let n=0;n<5;n++)a+=i[(e+n)%t*t+(r+n*2)%t];let o=e*t+r,s=238+(a/5-(i[(e+2)%t*t+(r+3)%t]*.5+.25))*58;n.data[o*4]=s,n.data[o*4+1]=s-1,n.data[o*4+2]=s-6,n.data[o*4+3]=255}e.putImageData(n,0,0)})}},fS={software:`Software. Freezer first, then the greenhouse.`,research:`Research. Straight down to the cellar, mind the stairs.`,film:`Films. The bar is open, it is always open.`,music:`Music. Dish pit. Bring a towel.`,design:`Design. Pastry, then up on the roof.`,fashion:`Clothes and photographs. Dry store, then the market.`},pS=[[-4.9,-2.1,.44],[-2.45,-3.9,.4],[-1.05,-4.5,.62],[.7,-4.5,.7],[3.35,-3.6,1.02]],mS={"ba-badge":1,"ba-cup1":.7047,"ba-cup2":.7047,"ba-logos":.707,"ba-momo1":.8047,"ba-momo2":.8003,"ba-pizza1":.7063,"ba-pizza2":.6664,"ba-pizza3":.7063,"boaf-broke":1,"boaf-cd":1,"boaf-cds":1,"boaf-cover":1,"boaf-s1":1,"boaf-s2":1,"boaf-s3":1,"boaf-tracklist":1,"dh-flex":.6664,"dh-poster":.707,"dh-promo":.707,"dh-standee":.5,"dh-wide":1.7778,"hir-1":1.5006,"hir-2":1.5006,"hir-3":1.5006,"hir-4":1.5006,"hir-5":1.5006,"hir-6":1.5006,"hir-cover":1,"hir-outnow":1,"hir-saaya":1,"ls-cover":1,"ls-out":1,"ls-title":1,"ls-track":1,"nz-1":.6664,"nz-2":1.5006,"nz-3":1.5006,"nz-4":1.5006,"nz-5":1.5006,"sms-2":1,"sms-3":1,"sms-4":1,"sms-5":1,"sms-6":1,"sms-cover":1,"veri-mark":1,"vk-city":1,"vk-dash":1,"vk-drive":1,"vk-silence":1,"yt-0PHmTi5nWXQ":1.7778,"yt-1kn5EEYeT2I":1.7778,"yt-4kXKVcJmSuk":1.7778,"yt-D_Uj7oHgEUM":1.7778,"yt-EBfwEjWSzNg":1.7778,"yt-EXY9Mxo2rKY":1.7778,"yt-I5elzgoRECo":1.7778,"yt-NEj2LGZV41o":1.7778,"yt-U3xQsXqUQO8":1.7778,"yt-_FgkLPqn46o":1.7778,"yt-g-SrRssqyfQ":1.7778,"yt-gu8n9WhngBA":1.7778,"yt-jWHJRdGOcuQ":1.7778,"yt-kJvX3rYOqds":1.7778,"yt-oAmL2-wg45k":1.7778},{R:hS,pick:gS,STEEL:_S,DARK:vS,LID:yS}=S8,bS={line:[[-1.2,6,1.2,9],`alley`],cold:[[-21,-1.2,-14,1.2],`line`],lab:[[-10.2,-13,-7.8,-6],`line`],office:[[-13.2,6,-10.8,12],`line`],cinema:[[14,-1.2,21,1.2],`line`],dishpit:[[7.8,-13,10.2,-6],`line`],pastry:[[10.8,6,13.2,12],`line`],dock:[[26.8,-13,29.2,-6],`cinema`]},xS={alley:[0,17.2,0],line:[0,3.6,0],cold:[-25.7,-2.5,1.45],lab:[-9.6,-17.4,.06],office:[-14.9,17.3,.3],cinema:[28.4,.2,-Math.PI/2],dishpit:[9.4,-21.4,0],pastry:[16.2,16.2,Math.PI*1.18],dock:[28.3,-18.6,0],table:[-.5,-36.6,0],street:[-1.6,44.6,0],mise:[47.7,-3,0],tandoor:[65.4,5.2,0],garden:[156.8,3.9,0],staff:[186.6,3.6,0],cave:[216.8,4.8,0],yard:[249,4.7,0],spice:[280.6,6.2,0],market:[313.3,3.4,0],freeze:[94.2,4.4,0],terrace:[126.6,3.4,0]},SS={market:[`line`],spice:[`line`],yard:[`line`],cave:[`line`],staff:[`line`],garden:[`line`],terrace:[`line`],street:[`alley`],mise:[`line`],tandoor:[`line`],freeze:[`line`],alley:[`line`,`street`],line:[`alley`,`cold`,`lab`,`office`,`cinema`,`dishpit`,`pastry`,`table`,`mise`,`tandoor`,`freeze`],cinema:[`line`,`dock`],cold:[`line`],lab:[`line`],office:[`line`],dishpit:[`line`],pastry:[`line`],dock:[`cinema`],table:[`line`]},CS={lab:{span:30,sun:[.5,.72,-.3],ahead:9},pastry:{span:30,sun:[-.52,.62,.42],ahead:9},dock:{span:32,sun:[.45,.74,.5],ahead:14}},wS={market:40,spice:52,yard:48,cave:50,staff:50,garden:46,terrace:62,lab:60,line:52,dishpit:66,pastry:64,cinema:52,alley:92,table:90,cold:56,office:60,dock:58},TS=Math.PI;TS/2,-TS/2;function ES(e,t){let n={};for(let i of Object.keys(r5)){let a=r5[i].n,o=new _i;o.name=i,e.add(o);let s=new pb(a),c=new pb(a),l={key:i,idx:a,g:o,b:s,s:c,hots:[],blocks:[],walks:[],lights:[],ticks:[],frames:[],rect:l7[i],add(e,t=0,n=0,r=0,i=0){return e.position.set(t,n,r),e.rotation.y=i,o.add(e),e},block(e,t,n,r,i=0){Math.abs(Math.sin(i))>.7&&([n,r]=[r,n]),l.blocks.push([e-n/2,t-r/2,e+n/2,t+r/2])},hot(e,t,n,r,a,o={}){let s={id:e,room:i,label:t,at:new U(...n),box:new pa().setFromCenterAndSize(new U(...n),new U(...r)),act:a,mark:!0,...o};return l.hots.push(s),s},work(e,n,r,i={}){let a=Ex[e];return l.hot(e,a.name,n,r,()=>t.open(e),{work:!0,workId:e,...i})},frame(e,n,r,i,c,u,{border:d=`#26262c`,tilt:f=0,pad:p=.035,un:m=.85}={}){let h=u*(mS[e]||1),g=t.image(e),_=new nc(new ep(h,u),g4({room:a,map:g,unlit:m}));return _.position.set(n,r,i),_.rotation.set(0,c,f,`YXZ`),o.add(_),s.at(n,r,i,c,()=>s.tilt(0,0,0,[0,0,f],()=>s.box([0,0,-.022],[h+p*2,u+p*2,.035],d))),l.frames.push({k:e,m:_}),_},sign(e,t,n,r,i,s,c,l,u){let d=Cb(a,i,s,c,l,u);return d.position.set(e,t,n),d.rotation.y=r,o.add(d),d}};l.baked=(e,n,i)=>{l.photo=!0,l.load=async()=>{l.load=null;let o=!matchMedia(`(pointer: coarse)`).matches&&t.maxTex()>=4096,s=e=>new th().loadAsync(`./baked/${e}.webp`).then(e=>(e.colorSpace=``,e.anisotropy=8,e)),c=await s(n+`-env`);c.wrapS=r,c.minFilter=d,await Promise.all(e.map(async e=>{let t=e.endsWith(`-small`)?null:await s(e+(o?``:`-s`));l.g.add(await vb(e,a,t,c,i))})),l.ready=!0}},n[i]=l,l.walks.push([l7[i][0]+.35,l7[i][1]+.35,l7[i][2]-.35,l7[i][3]-.35]);let u=bS[i];if(u){let[e,t,n,r]=u[0],i=n-e<3;l.hall=u[0],l.walks.push(i?[e+.4,t-.8,n-.4,r+.8]:[e-.8,t+.4,n+.8,r-.4])}if(rC[i](l,s,c,t,n,{hall:eC,shaker:tC,doorSign:nC,kit:S8}),o8.has(i)){o.visible=!1;continue}let f=c.mesh(!!CS[i]),p=s.mesh(!0);if(o.add(f,p),l.still=[f,p],l.hots.some(e=>e.mark)){let e=gb(`chili`,a),n=l.hots.filter(e=>e.mark),r=new tl(e.geometry,e.userData.mat,n.length),s=new gi,c=.62*(f9[i].fp?1:Math.min(2.4,f9[i].H/3.9));r.frustumCulled=!1,o.add(r),l.chili=r,l.ticks.push(e=>{n.forEach((n,i)=>{let a=n.my??n.box.max.y+.16;s.position.set(n.mx??n.at.x,a+Math.sin(e*2.4+i)*.035,n.mz??n.at.z),s.rotation.set(0,e*1.5+i,TS+.3),s.scale.setScalar(t.seen(n)?1e-4:c),s.updateMatrix(),r.setMatrixAt(i,s.matrix)}),r.instanceMatrix.needsUpdate=!0})}}return n}var eC=(e,t,n)=>{let[r,i,a,o]=bS[t][0],s=a-r<3;nx(e,[r,i,a,o],2.9,{skip:s?`ns`:`ew`,trim:vS,...n})},tC=(e,t,n,r,i)=>{let a=e.b;a.cyl([t,n+.07,r],.045,.14,`#f3ead2`,{n:12,t:.85}),a.cyl([t,n+.16,r],.042,.05,_S,{n:12,t:.8}),e.hot(`shaker-`+e.key,`Season this room: change its art style`,[t,n+.1,r],[.24,.34,.24],()=>i.season(e.key,[t,n,r]),{mark:!0})},nC=(e,t,n,r,i,a,o,s,c=2.2)=>{let l=r5[t];e.sign(n,r,i,a,c,.62,o,[[l.sign,yb.disp,.62,s],[l.what,yb.body,.36,s,`700`]]),e.hot(`door-`+t,`Go to `+l.name+`: `+l.what,[n,r-2,i],[Math.abs(Math.cos(a))>.5?2.2:.8,3.3,Math.abs(Math.cos(a))>.5?.8:2.2],()=>api.go(t),{mark:!1,door:t})},rC={alley(e,t,n,r){let[i,a,o,s]=e.rect;n.box([0,-.2,15],[18.5,.2,12.5],`#7b6473`,{pat:9}),nx(n,[i,a,o,s],7.2,{wall:`#d8694c`,wallPat:2,doors:[[`n`,0,2.2,2.6]],skip:`sew`,floor:`#7b6473`,floorPat:9}),n.box([-9.2,2,15],[.3,4,12.4],`#1d4f9e`),n.box([9.2,1.7,15],[.3,3.4,12.4],`#f0781a`),n.box([0,1.5,21.2],[18.6,3,.3],`#b8203c`);for(let e=0;e<26;e++){let t=e/26*TS*1.35-.55,r=26+hS()*16,i=7+hS()*16;n.box([Math.cos(t)*r,i/2-1,15+Math.sin(t)*r],[4+hS()*4,i,4+hS()*3],gS([`#4a4468`,`#6a4a6a`,`#8a5a62`,`#3f5a62`]),{});for(let e=0;e<5;e++)hS()>.45&&n.box([Math.cos(t)*(r-3.2),2+hS()*(i-4),15+Math.sin(t)*(r-3.2)],[.7,.8,.7],`#ffd060`,{em:.7})}n.sph([-22,24,-24],3.4,`#ffe9c2`,{em:1,n:24});for(let e=0;e<10;e++)t.box([-2.25+e*.5,3.05,9.75],[.5,.06,1.5],e%2?`#f6ead2`:`#e8432c`,{r:[.32,0,0]});for(let e of[-6.2,6.2]){t.box([e,2.1,9.06],[2.4,1.5,.1],vS),t.box([e,2.1,9.12],[2.2,1.3,.06],`#ffc45a`,{em:.75});for(let n=-2;n<=2;n++)t.line([e+n*.4,1.4,9.2],[e+n*.4,2.8,9.2],.018,vS)}for(let[e,n]of[[-3.5,3.05],[4.4,5.3],[7.4,4.8]]){t.box([e,n,9.35],[1.1,.8,.6],`#d9d4c6`),t.tor([e-.1,n,9.67],.28,vS,{t:.08});for(let r=0;r<3;r++)t.box([e-.1,n,9.67],[.5,.05,.02],yS,{r:[0,0,r*1.05]})}for(let e=3.6;e<7;e+=.35)t.line([-8.3,e,9.3],[-7.7,e,9.3],.02,vS);for(let e of[-8.3,-7.7])t.line([e,3.4,9.3],[e,7.2,9.3],.025,vS);bx(t,-9,9,3.75,9.12,2);let c=e.sign(0,4.75,9.4,0,5.4,1.7,`#17131a`,[[`BHAIDA'S`,yb.disp,.78,`#ff4f8a`],[`kitchen open late`,yb.hand,.24,`#ffe07a`,`700`]],{border:`#ff4f8a`,emit:0,unlit:1});c.material.uniforms.uInfo.value.z=.55;for(let e=0;e<22;e++){let n=e/21;t.sph([-2.75+n*5.5,5.68,9.42],.05,`#ffe07a`,{em:1,n:7}),t.sph([-2.75+n*5.5,3.82,9.42],.05,`#ffe07a`,{em:1,n:7})}t.box([0,4.75,9.28],[5.6,1.95,.16],vS),e.lights.push([0,3.6,10.6,1.1],[-6.2,2,10,.7],[6.2,2,10,.7]);for(let[n,r,i,a]of[[-7.7,12.4,TS/2,`#12a86a`],[7.6,18,-TS/2,`#1d4f9e`]])t.at(n,0,r,i,()=>{t.box([0,.65,0],[2,1,1.1],a);for(let e of[-.7,0,.7])t.box([e,.65,.56],[.08,.9,.05],a);for(let e of[-.8,.8])t.cyl([e,.09,.4],.09,.08,vS,{r:[0,0,TS/2]})}),e.block(n,r,2.1,1.25,i);t.at(-6.3,0,18.6,TS*.72,()=>{t.box([0,.28,0],[2.1,.4,.9],`#c8203a`),t.box([0,.72,-.38],[2.1,.75,.24],`#c8203a`,{r:[-.12,0,0]});for(let e of[-1.02,1.02])t.box([e,.5,0],[.24,.55,.92],`#a81a34`);t.box([-.4,.52,.02],[.85,.12,.75],`#d8334a`),t.box([.48,.52,.02],[.85,.12,.75],`#d8334a`)}),e.block(-6.3,18.6,2,1.8),xx(t,-2.6,11.3,16,1.2),xx(t,-5.2,17.6,14,1.3),xx(t,1.8,13.6,8,1.6);let l=(e,t,r,i,a,o)=>{let s=new ld;for(let e=0;e<=40;e++){let t=e/40*2*TS,n=r*(1+.16*Math.sin(t*3+o)+.1*Math.sin(t*5-o*2)+.06*Math.sin(t*8+o));s[e?`lineTo`:`moveTo`](Math.cos(t)*n*1.35,Math.sin(t)*n*.72)}n.geo(new tp(s),[e,i,t],[1,1,1],a,{r:[-TS/2,0,0]})};l(2.5,14.8,.92,.012,`#17805a`,1),l(2.65,14.75,.62,.016,`#12a86a`,1.6),l(2.35,14.9,.3,.02,`#8fe0a0`,2.5),l(3.35,14.6,.12,.02,`#8fe0a0`,.4),l(.75,15.5,.2,.012,`#17805a`,3),l(4.35,15.35,.14,.012,`#17805a`,5);for(let e of[-1,1])t.box([e*.54,1.27,8.98],[1.04,2.5,.08],`#e8143c`),t.cyl([e*.54,1.72,9.03],.27,.05,vS,{r:[TS/2,0,0],n:20}),t.cyl([e*.54,1.72,9.05],.21,.05,`#ffd060`,{r:[TS/2,0,0],n:20,em:.8}),t.box([e*.54,.3,9.03],[.9,.42,.03],`#b9a79c`),t.box([e*.13,1.12,9.05],[.05,.5,.06],`#e8dccb`);t.line([8.4,0,11],[8.4,7,11],.09,`#4a3a3a`),t.box([8.4,6.4,11],[1.6,.1,.1],`#4a3a3a`);for(let[e,n]of[[0,9.2],[1,21],[2,21]])t.rope([7.8+e*.5,6.45,11],[-7+e*5,6.95-e*.4,n],1.1,.014,vS,10);for(let e=0;e<6;e++){let n=-4.5+e*1.5;t.rope([n,5.05,20],[n+1.5,5.05,20],.12,.012,vS,3)}for(let e of[-4.5,4.5])t.line([e,0,20.6],[e,5.1,20],.04,`#4a3a3a`);let u=bb(1536,640,(e,t,n)=>{e.fillStyle=`#e6d3b8`,e.fillRect(0,0,t,n);let r=(t,n,r,i,a,o)=>{e.save(),e.translate(r,i),e.rotate(o),e.font=`${n}px ${yb.spray}`,e.fillStyle=`#17131a`,e.fillText(t,5,6),e.fillStyle=a,e.fillText(t,0,0),e.restore()};r(`NO CHEF NO RULES`,92,60,150,`#ff4f8a`,-.05),r(`yes chef`,120,880,250,`#2f7bd9`,.08),r(`2:47`,210,90,480,`#f2b51d`,-.03),r(`salt`,130,640,400,`#1f9a72`,.12),r(`EAT THE BRIEF`,84,760,560,`#e8432c`,-.04),e.strokeStyle=`#17131a`,e.lineWidth=12,e.beginPath(),e.arc(1330,450,90,0,7),e.moveTo(1290,430),e.lineTo(1310,430),e.moveTo(1350,430),e.lineTo(1370,430),e.moveTo(1290,480),e.quadraticCurveTo(1335,520,1380,470),e.stroke()}),d=new pb(e.idx),f=tb(47),p=e=>e[Math.floor(f()*e.length)];for(let[e,t,n,r,i,a]of[[-15,3,9,13,8,`#6a4a6a`],[-6.5,-3,7,17,6,`#8a5a62`],[2.5,-6,6,22,6,`#4a4468`],[10,-2,7,15,7,`#3f5a62`],[18,6,9,19,9,`#7a4b62`],[-20,14,8,21,9,`#4a4468`],[22,17,8,14,9,`#8a5a62`]]){d.box([e,r/2,t],[n,r,i],a);for(let a=0;a<r/1.5-5;a++)for(let r=0;r<n/1.3-1;r++){let o=e-n/2+1+r*1.3,s=7.6+a*1.5,c=f()<.42;d.box([o,s,t+i/2+.03],[.62,.8,.06],c?p([`#ffd060`,`#ff9f5a`,`#8fe0c0`]):`#2c2440`,{em:c?.75:0}),f()<.16&&d.box([o,s-.55,t+i/2+.28],[.7,.42,.5],`#d9d4c6`)}if(f()<.7){let i=e+(f()-.5)*n*.5;for(let e of[-.6,.6])for(let n of[-.6,.6])d.line([i+e,r,t+n],[i+e*.8,r+1.3,t+n*.8],.05,vS);d.cyl([i,r+2.1,t],1,1.6,p([`#8f4a3a`,`#5f7f7a`])),d.geo(new du(1.15,.7,14),[i,r+3.2,t],[1,1,1],`#4a3a4a`)}for(let i=0;i<4;i++){let i=e+(f()-.5)*n*.8;d.line([i,r,t],[i,r+1.4+f()*2,t],.035,vS),d.line([i-.4,r+1.2,t],[i+.4,r+1.2,t],.025,vS)}}for(let e of[3.2,5.4,7.6])d.line([e,7.2,7.2],[e,11.4,7.2],.07,vS),d.line([e,7.2,6],[e,10,7.2],.05,vS);e.g.add(d.mesh(!1)),e.sign(5.4,10,7.35,0,5.8,3,`#1f8a86`,[[`EAT NOW`,yb.disp,.4,`#ffe07a`],[`REGRET LATER`,yb.disp,.3,`#fff3dc`],[`parking at rear (you are here)`,yb.hand,.15,`#17131a`,`700`]],{border:`#17131a`});let m=bb(1024,640,(e,t,n)=>{e.fillStyle=`#c4540c`,e.fillRect(0,0,t,n);for(let[t,n]of[[620,`#e2690e`],[430,`#f58a1c`]]){e.fillStyle=n,e.beginPath();for(let n=0;n<=72;n++){let r=n/72*6.2832,i=t+(n%2?26:-26);e.lineTo(500+Math.cos(r)*i,330+Math.sin(r)*i*.8)}e.fill()}let r=(t,n)=>{e.fillStyle=n,e.beginPath();for(let n=0;n<=90;n++){let r=n/90*6.2832,i=250+34*Math.sin(r*4+.6)+20*Math.sin(r*7)+t;e.lineTo(500+Math.cos(r)*i*1.5,330+Math.sin(r)*i)}e.fill()},i=(t,n,r,i,a=1)=>{e.fillStyle=i,e.beginPath(),e.ellipse(t,n,r,r*a,0,0,7),e.fill()};r(20,`#17131a`),r(0,`#f6d9c6`),e.fillStyle=`#17131a`;for(let[e,t,n]of[[230,250,13],[205,330,8],[770,430,12],[742,212,9]])i(e,t,n,`#c98f7a`);i(490,322,178,`#17131a`),i(490,322,160,`#f0143c`);for(let t of[410,566])i(t,282,66,`#17131a`),i(t,282,53,`#f6d9c6`),i(t+14,296,21,`#17131a`),e.fillStyle=`#8f0f2a`,e.beginPath(),e.ellipse(t,282,53,53,0,Math.PI,0),e.fill(),e.fillStyle=`#17131a`,e.fillRect(t-58,276,116,12);e.strokeStyle=`#17131a`,e.lineWidth=16,e.lineCap=`round`,e.beginPath(),e.moveTo(424,402),e.quadraticCurveTo(490,372,556,408),e.stroke(),e.fillStyle=`#12a86a`,e.beginPath(),e.moveTo(690,470),e.lineTo(700,640),e.lineTo(760,640),e.lineTo(748,474),e.fill(),e.save(),e.translate(40,606),e.rotate(-.05),e.font=`88px ${yb.spray}`,e.fillStyle=`#17131a`,e.fillText(`WAS HERE`,5,6),e.fillStyle=`#f7a0f7`,e.fillText(`WAS HERE`,0,0),e.restore()});e.add(xb(e.idx,m,4.2,2.62,{unlit:0}),-5.35,5.4,9.13,0);for(let e of[-8.75,3.35,3.65]){t.line([e,0,9.2],[e,7.2,9.2],.075,`#8f8aa0`);for(let n=.9;n<7;n+=1.5)t.cyl([e,n,9.2],.11,.1,`#5f5a70`,{n:10})}t.box([7.9,3,9.45],[.9,3.4,.8],`#a9a4b4`);for(let e=0;e<6;e++)t.box([7.9,1.6+e*.56,9.45],[.98,.07,.88],`#6f6a80`);t.box([7.9,1.1,9.75],[.9,.9,1.3],`#a9a4b4`);for(let e=0;e<4;e++)t.box([7.9,.82+e*.18,10.41],[.76,.07,.03],vS);for(let[e,n,r]of[[-7.2,7.35,.5],[-3.2,7.35,-.4],[1.4,7.35,.3],[8.2,7.35,-.6]])t.at(e,n,9.3,r,()=>{t.line([0,0,0],[0,.5,0],.03,vS),t.sph([0,.75,.1],[.5,.5,.12],`#e4dfd2`,{n:14}),t.line([0,.75,.15],[0,.8,.6],.015,vS),t.sph([0,.8,.62],.05,`#e8432c`,{n:7})});for(let e=0;e<13;e++){let n=[-4.55,-4.15,2.3,2.7,4.3,4.75,-4.35][e%7]+(f()-.5)*.2,r=1+(e/7|0)*.72+f()*.2;t.box([n,r,9.045+e*.003],[.44,.62,.012],p([`#fbf3e0`,`#f2b51d`,`#ff4f8a`,`#8fe0c0`,`#2c57b8`]),{r:[0,0,(f()-.5)*.22]}),t.at(n,r,9.056+e*.003,0,()=>t.card([0,.04,.004],.34,.34,e*3%32))}t.box([8.75,1,16.6],[.26,2,1.5],`#e9d3c8`,{r:[0,0,-.14]});for(let e=0;e<5;e++)t.box([8.58,.4+e*.33,16.6],[.02,.1,1.5],`#a9c0d8`,{r:[0,0,-.14]});t.at(5.6,0,13,-.7,()=>{t.box([0,.32,0],[.85,.64,.6],`#3a3040`),t.box([-.1,.36,.305],[.52,.42,.02],`#8fe0c0`,{em:.5});for(let e=0;e<3;e++)t.cyl([.3,.5-e*.13,.31],.035,.03,`#d9d4c6`,{r:[TS/2,0,0],n:8});t.line([-.1,.64,0],[-.45,1.2,-.1],.012,vS),t.line([.05,.64,0],[.35,1.15,-.1],.012,vS),t.box([.1,.72,0],[.4,.16,.3],`#d8a85a`)}),e.block(5.6,13,.9,.8),t.box([-1.9,.02,12.2],[1.1,.04,.8],`#3a3444`);for(let e=0;e<6;e++)t.box([-2.35+e*.18,.045,12.2],[.08,.02,.7],`#17131a`);e.steam=[[-1.9,.1,12.2],[7.9,.9,10.4]];for(let e=0;e<4;e++)t.rope([-9+e*.5,7.15,9.3],[9-e*.7,7.1-e%2*.2,9.3+e%2*3],.35+e%3*.15,.013,vS,10);let h=e.add(xb(e.idx,u,7.2,3,{unlit:.25}),-9.02,1.75,16.6,TS/2);h.scale.x=1,e.hot(`spray`,`Spray the wall`,[-9,1.8,16.6],[.5,3,7.2],e=>r.spray(u,e,h),{mx:-8.6,my:3.3,repeat:!0}),t.box([3.1,.22,11.2],[.6,.44,.5],`#c69256`);let g=gb(`cat`,e.idx);e.add(g,3.1,.44,11.2,-.5),e.block(3.1,11.2,.8,.7);let _=g.getObjectByName(`catTail`);e.ticks.push(e=>{_.rotation.y=Math.sin(e*1.7)*.5,g.scale.y=1+Math.sin(e*2)*.015}),e.hot(`cat`,`The health inspector`,[3.1,.75,11.2],[.6,.8,.8],()=>{r.sfx(`meow`),r.say(`That is the health inspector. We passed.`)}),e.sign(-3.1,1.75,9.16,0,1.15,1.5,`#fbf3e0`,[[`STAFF WANTED`,yb.body,.2,`#c8202a`,`700`],[`(other way round:`,yb.hand,.15,vS,`400`],[`the cook wants`,yb.hand,.17,vS,`400`],[`a restaurant)`,yb.hand,.17,vS,`400`]]),e.hot(`about`,`Who is the cook?`,[-3.1,1.75,9.2],[1.2,1.6,.3],()=>r.open(`about`)),e.sign(1.75,1.9,9.14,0,.7,.5,`#1f7a4a`,[[`PUSH`,yb.body,.5,`#ffffff`,`700`],[`or fly in`,yb.hand,.3,`#ffffff`,`400`]]),_x(t,0,2.6,9.3),e.hot(`door-line`,`Go in: The Line, the main kitchen`,[0,1.4,9],[2.3,2.8,.7],()=>r.go(`line`),{door:`line`,my:3.1}),e.neon=c.material.uniforms.uInfo.value,t.box([9.04,1.25,14.3],[.06,2.5,2.3],vS),t.box([9,.36,14.3],[.04,.72,2.1],`#ffc45a`,{em:.75});for(let e=0;e<8;e++)t.box([8.98,.82+e*.21,14.3],[.07,.17,2.2],e%2?`#1f8a86`:`#1a7a78`);for(let e of[-1.2,1.2])t.box([8.98,1.3,14.3+e],[.12,2.6,.14],`#e8432c`);e.lights.push([8.2,.6,14.3,.6]),e.sign(8.94,2.86,14.3,-TS/2,2.4,.5,`#17131a`,[[`DELIVERIES`,yb.disp,.62,`#ffe07a`]],{border:`#ffe07a`}),e.hot(`door-yard`,`Duck under: the Delivery Yard`,[8.9,1.3,14.3],[.5,2.6,2.4],()=>r.go(`yard`),{door:`yard`,my:3.35}),e.hot(`neon`,`Tap the sign`,[0,4.75,9.4],[5.4,1.7,.4],()=>l8(`alley`)?.zap(),{mark:!1,repeat:!0}),e.hot(`tv`,`Change the channel`,[5.6,.4,13],[.9,.8,.7],()=>l8(`alley`)?.channel(),{repeat:!0,my:1.2}),e.hot(`dumpster`,`Lift the lid`,[-7.7,.75,12.4],[1.2,1.3,2.1],()=>l8(`alley`)?.lid(0),{repeat:!0,my:1.75}),e.hot(`dumpster2`,`Lift the other lid`,[7.6,.75,18],[1.2,1.3,2.1],()=>l8(`alley`)?.lid(1),{repeat:!0,my:1.75}),e.sign(0,2.35,20.9,TS,2.6,.7,`#17131a`,[[`STREET`,yb.disp,.7,`#8fe0c0`]]),e.hot(`door-street`,`Back out to the street`,[0,1.7,21],[2.8,2.6,.5],()=>r.go(`street`),{door:`street`,mark:!1})},line:function(e,t,n,r){let i=()=>l8(`line`);for(let t in r9){let[n,i,a]=r9[t],o=Math.abs(Math.sin(a))>.5;e.hot(`door-`+t,`Go to `+r5[t].name+`: `+r5[t].what,[n,1.35,i],o?[.5,2.9,2.3]:[2.3,2.9,.5],()=>r.go(t),{door:t,mark:!1,face:a})}i9.forEach(([t,n],i)=>{let[a,o,s]=a9(i);r5[t]&&e.hot(`jar-`+t,`Open the `+n+` jar: `+r5[t].name,[a,o+.24,s],[.42,.5,.4],()=>{r.sfx(`pop`),r.go(t)},{mark:!1,face:0})}),e.hot(`wok`,`Toss the wok`,[-6.5,1.12,-5.24],[.75,.4,.7],()=>{i()?.toss(),r.sfx(`sizzle`),r.sfx(`whoosh`)},{my:1.5,face:0,repeat:!0}),e.hot(`fryer`,`Drop the basket`,[-3.22,1.15,-5.3],[.62,.5,.8],()=>{let e=i()?.bask;if(e)for(let t of e)t.down=1-t.down;r.sfx(`sizzle`)},{my:1.5,face:0,repeat:!0}),e.hot(`gas`,`Turn all the gas on`,[-4.1,.87,-4.9],[1,.2,.3],()=>{let e=i();if(e){let t=e.on.every(Boolean);e.on=e.on.map((e,n)=>t?+(n%3==0):1)}r.sfx(`sizzle`)},{my:1.15,face:0,repeat:!0}),e.hot(`tickets`,`Read the whole menu`,[-1.2,1.2,-1.22],[2.6,.42,.12],()=>r.menu(),{mx:-1.2,my:1.5,mz:-1.2,face:0}),e.hot(`bell`,`Ding`,[.62,.99,-1.23],[.26,.22,.26],()=>{r.sfx(`ding`),r.chefNext()},{my:1.2,face:0,repeat:!0}),e.hot(`printer`,`New order`,[3.55,1.1,-1.38],[.3,.4,.3],()=>{let e=i();e&&(e.out=1),r.sfx(`paper`),r.say([`Table six wants it "less spicy". Fire.`,`Two pani puri, one existential dread, all day.`,`Order up: one designer who codes. Again.`,`Table nine says compliments to the chef. Table nine is my mother.`][Math.floor(Math.random()*4)])},{my:1.4,face:0,repeat:!0}),e.hot(`list`,`The 86 list`,[-5.6,1.62,5.95],[2.6,1.3,.15],()=>r.say(`Eighty-six means we are out of it. We are out of despair since Tuesday.`),{my:2.4,face:Math.PI,repeat:!0}),e.hot(`door-mise`,`Pick up the knives: `+r5.mise.name+`, `+r5.mise.what,[-1.9,1.02,-1.42],[1.6,.16,.5],()=>r.go(`mise`),{door:`mise`,my:1.2,face:0}),e.hot(`door-tandoor`,`Look into the tandoor: `+r5.tandoor.what,[-2.25,1.35,-5.4],[1.1,1.3,.9],()=>r.go(`tandoor`),{door:`tandoor`,my:2.05,face:0});for(let[t,n,r,i]of[[-4.5,-5.45,6.2,1.1],[4.6,-5.45,6,1.1],[0,-1.5,8.3,.96],[-3.6,2.3,3.5,1.1],[3.6,2.3,3.5,1.1],[-13.65,-3.7,.7,4],[-13.65,3.4,.7,3.5],[13.65,-3.7,.7,4],[13.5,3.2,.95,1.3],[13.45,4.75,.95,1.5],[-9.2,5.6,1.7,.8],[8.3,5.75,3.3,.6],[-9.6,1.4,1.1,2.3],[9.4,1.4,1.1,2.3],[-12.2,-5.3,.65,.75],[-6.9,5.35,.65,.75],[12,-5.2,.65,.75]])e.block(t,n,r,i)},cold:function(e,t,n,r){let i=()=>l8(`cold`),a=7;e.work(`veriart`,[-28.1,.95,-5],[1.2,1.4,.8],{mx:-27.62,my:1.72,mz:-4.8,face:0}),e.work(`veriho`,[-30.75,1.2,-5.2],[2.4,2,.9],{mx:-29.75,my:2.62,mz:-5,face:0}),e.hot(`copy-sweeper`,`Something small in the frost`,[-22.6,.7,-5.6],[.6,1.4,.5],()=>r.open(`sweeper`),{mark:!1,face:0,repeat:!0}),e.hot(`states`,`Move a donor file forward one state`,[-30.75,2.28,-5.05],[2.3,.34,.5],()=>{a=a>=19?0:a+1,r.sfx(`beep`,a),i()?.states(a),a===8&&r.say(`One cube, one step. The server checks every move and the audit trail remembers it.`),a===19&&r.say(`Nineteen out of nineteen. That is what compliance tastes like.`)},{mx:-31.75,my:2.62,mz:-5,face:0,repeat:!0}),e.hot(`door-freeze`,`Climb in: the Deep Freeze`,[-23.75,.6,-5.4],[1.6,1,.95],()=>r.go(`freeze`),{door:`freeze`,mx:-23.75,my:1.35,mz:-5,face:0}),e.hot(`door-tandoor`,`Still warm. It belongs in the Tandoor`,[-34.3,.75,.2],[.95,1.4,1.1],()=>r.go(`tandoor`),{door:`tandoor`,mx:-34.1,my:1.7,mz:.4,face:Math.PI/2}),e.hot(`lunch`,`Somebody's lunch`,[-27.75,1,.92],[.4,.34,.34],()=>{r.sfx(`squeak`),r.say(`That lunch has been here since version one. Nobody touches it. It is load bearing.`)},{my:1.3,face:0,body:`lunch`}),e.hot(`fan`,`Turn the fans off and on again`,[-28,2.74,-5.1],[3.2,.7,.5],()=>{let e=i();e&&(e.fan=1-e.fan),r.sfx(`wind`)},{mx:-26.6,my:2.9,mz:-5,face:0,repeat:!0}),e.hot(`hooks`,`Set the hooks swinging`,[-28.1,2.45,-.4],[6.2,.5,.3],()=>{i()?.swing(),r.sfx(`squeak`)},{mark:!1,face:0,repeat:!0}),e.hot(`temp`,`Check the temperature`,[-27.22,1.72,-5.9],[.4,.6,.2],()=>{r.sfx(`beep`,3),r.say([`Minus eighteen. Same as my enthusiasm for meetings.`,`Minus eighteen. The uptime likes it cold.`][Math.floor(Math.random()*2)])},{my:2.1,face:0,repeat:!0});for(let[t,n,r,i]of[[-33.3,-5.55,2.2,.7],[-30.75,-5.5,2.5,.95],[-28.1,-5,1.4,.95],[-25.9,-5.55,2.2,.7],[-23.75,-5.4,1.65,1],[-22.3,-5.4,1.2,.9],[-28.6,.9,2.4,.9],[-34.35,.2,.9,1.1],[-28,4.15,14,2.9]])e.block(t,n,r,i);e.hot(`door-line-f`,`Back to the Line`,[-21,1.25,0],[.5,2.6,2.4],()=>r.go(`line`),{mark:!1,door:`line`,face:-Math.PI/2})},lab:function(e,t,n,r){let i=()=>l8(`lab`);e.work(`abstraction`,[-13.1,1.4,-24.4],[3.8,2.8,1.9],{my:3.5,mz:-24.4}),e.work(`abstraction`,[-8.4,1.5,-24.6],[4,1.7,.5],{id:`abstraction2`,mark:!1}),lS.forEach(([t,n,a],o)=>{e.hot(`pot`+o,`Play a note`,[t,.55,n],[a*2.1,1.2,a*2.1],()=>{i()&&(i().hit[o]=1),r.sfx(`pluck`,o),o===3&&r.say(`That is a G. It has been in there since 2024.`)},{mark:o===3,my:1.75,repeat:!0,body:`crock`+o})}),e.hot(`ship`,`Burp the crock`,[-4.9,1.3,-18.4],[3.1,2.7,3],()=>{i()&&(i().burp=1),r.sfx(`horn`),r.say(`It breathes out once a day. It says the paper is nearly done. It always says that.`)},{my:3.4,repeat:!0}),e.hot(`door-cave`,`Climb down: the Cheese Cave`,[-12.4,.7,-14.9],[2,1.5,1.6],()=>r.go(`cave`),{door:`cave`,my:1.75}),e.hot(`door-line-l`,`Back to the Line`,[-9,1.4,-29],[2.2,2.9,.5],()=>r.go(`line`),{mark:!1,door:`line`});for(let[t,n,r,i]of[[-13.1,-24.4,3.9,2],[-8.4,-24.6,4.2,.5],[-4.9,-18.4,3.2,3],[-16.4,-22.6,2,2],[-7,-21.2,2,1.9],[-6.2,-14.6,1.7,1.6],[-10.6,-22.4,.7,.6],[-18.5,-25.3,2.2,2.4],[-19,-21.8,1.4,1.6],[-4,-26.5,2,1.3],[-4,-21.9,1.9,1.9],[-14.9,-14.4,1.8,1.2],[-4.2,-14.6,1.4,1],[-17.6,-28.3,4,1],[-14.2,-28.3,2.8,1],[-4.9,-28.3,2.8,1]])e.block(t,n,r,i)},office:function(e,t,n,r){let i=()=>l8(`office`),a=-17.2,o=0;[`xiaeste`,`xhuemn`,`xveri`,`xkh`,`xbs`].forEach((t,n)=>{let r=a+(n-2)*1.3;e.work(t,[r,2.86,12.2],[1.18,2,.3],{mx:r,my:4.02,mz:12.35,face:0})}),e.work(`edu`,[-22.45,1.6,12.3],[1.9,3.2,.4],{mx:-22.45,my:2.2,mz:12.6,face:0}),e.work(`skills`,[-22.45,1.15,17.7],[2.6,1.9,.8],{mx:-21.6,my:2.5,mz:18,face:0}),e.hot(`lobster`,`The lobster`,[-12.2,1.3,17.75],[1.9,1.1,.8],()=>{r.sfx(`meow`),r.say(`That is Kevin. Kevin does the accounts. Do not order Kevin.`)},{my:2.2,face:0}),e.hot(`bell`,`Ring for service`,[-16.279999999999998,1.25,15.22],[.34,.34,.34],()=>{r.sfx(`ding`),r.chefNext()},{my:1.62,face:0}),e.hot(`about2`,`The guest book: the short version`,[-17.939999999999998,1.2,15.25],[.6,.24,.44],()=>r.open(`about`),{my:1.55,face:0}),e.hot(`phone`,`Pick up`,[-16.84,1.27,15.12],[.42,.34,.34],()=>{i()?.pick(),r.sfx(`beep`,o),r.say([`Reception. No, the lobster is not available.`,`It is for you. They want to know when you can start.`,`Wrong number. They wanted a clinic. We build software for those.`][o++%3])},{my:1.62,face:0,repeat:!0}),e.hot(`sun`,`Switch the light`,[-15.6,1.45,15],[.5,.7,.4],()=>{i()?.dusk(),r.sfx(`chime`)},{my:2,face:0,repeat:!0}),e.hot(`door-staff`,`Staff only. You count: what I am trained in`,[-9.2,1.3,12.2],[1.4,2.7,.6],()=>r.go(`staff`),{door:`staff`,my:3.25}),e.hot(`door-line-o`,`Back to the Line`,[-12,1.4,12.2],[2,2.8,.6],()=>r.go(`line`),{mark:!1,door:`line`});for(let[t,n,r,i]of[[a,12.35,6.9,.8],[a,15.1,4.3,1.05],[-22.45,17.6,2.65,.65],[-12.1,17.6,2.5,.75],[-20.7,20.55,2.3,.85],[-18.5,20.75,1,1],[-10.95,14.2,.45,.45],[-23.35,13.4,.5,.5],[-10.6,21.7,.6,.6],[-23.2,20.9,.7,.7],[-20.35,13.35,.5,.5],[-13.75,13.35,.32,.32]])e.block(t,n,r,i)},cinema:function(e,t,n,r){let i=()=>l8(`cinema`),a=-Math.PI/2;for(let t in E7){let[n,i]=e9(t),o=Ex[t];e.hot(t,o.code+`: `+o.name+(t===`binge`?` (silver, India Film Project)`:``),[34.75,i+.45,n],[.5,.9,2.4],()=>{r.sfx(`vend`),setTimeout(()=>r.open(t),350)},{work:!0,mx:34.4,my:i+.86,mz:n,face:a})}for(let t in T7){let[n,i,a]=T7[t],o=t===`line`;e.hot(`door-`+t,o?`Back to the Line`:`Go to `+r5[t].name+`: `+r5[t].what,[n,1.35,i],o?[.5,2.9,2.3]:[2.3,2.9,.5],()=>r.go(t),{mark:!1,door:t,face:a})}let o=e=>r.say(e[Math.floor(Math.random()*e.length)]);e.hot(`taps`,`Pour one`,[31.95,1.3,-2.6],[.45,.5,.8],()=>{let e=i();e&&(e.pour=1.6),r.sfx(`glug`),o([`On the house. The house is also me.`,`This one is called Render Time. It takes a while.`,`Tastes like a deadline.`])},{my:1.75,face:a,repeat:!0}),e.hot(`juke`,`Put a record on`,[22.6,1,-5.3],[1.1,1.9,.8],()=>{let e=i();e&&(e.music=14),r.sfx(`ding`),o([`B7. A classic. I have never heard it before.`,`It only plays the B-side. We only have the B-side.`])},{my:1.9,face:0,repeat:!0}),e.hot(`claw`,`Try the claw`,[24.7,1.2,-5.3],[1,1.9,.9],()=>{let e=i();e&&e.grab>3.4&&(e.grab=0),r.sfx(`vend`),setTimeout(()=>r.sfx(`thud`),3100)},{my:2.3,face:0,repeat:!0}),e.hot(`matches`,`Buy matches`,[30.4,1.1,-5.4],[1.1,1.8,.7],()=>{r.sfx(`vend`),o([`It took the coin. It always takes the coin.`,`Strike anywhere, except here.`])},{my:2.05,face:0,repeat:!0}),e.hot(`pool`,`Take the shot`,[25.6,.85,1.4],[2.3,.18,1.2],()=>{let e=i()?.shot();r.sfx(e?`pop`:`tock`)},{my:1.15,repeat:!0}),e.hot(`darts`,`Throw a dart`,[21.1,1.75,4.6],[.3,.8,.8],()=>{let e=i()?.dart();r.sfx(`whoosh`),setTimeout(()=>{r.sfx(`tock`),e&&r.say(`Bullseye. Nobody saw it. I saw it.`)},340)},{my:2.25,face:Math.PI/2,repeat:!0}),e.hot(`lamps`,`Give the lamps a push`,[31.35,2.2,0],[.5,.4,.5],()=>{i()?.swing(),r.sfx(`ding`)},{my:2.5,mark:!1,face:a,repeat:!0}),e.hot(`till`,`Settle up`,[32,1.35,3.2],[.45,.5,.5],()=>{r.sfx(`ding`),o([`Total: one hour of your life. Tip included.`,`We only take IOUs and credit lists.`])},{my:1.8,face:a,repeat:!0});for(let[t,n,r,i]of[[34.6,0,.9,8.8],[32,0,.9,8.2],[22.6,-5.55,1.1,.8],[24.7,-5.52,1.1,1],[30.4,-5.6,1.2,.8],[25.6,1.4,2.5,1.45],[29.6,-3.3,.5,.5],[25.6,-2.7,.5,.5],...[23.3,26.8,30.3].flatMap(e=>[[e-1.3,5.15,.85,1.7],[e+1.3,5.15,.85,1.7],[e,5.2,1,1.4]])])e.block(t,n,r,i)},dishpit:function(e,t,n,r){let i=()=>l8(`dishpit`);e.work(`hiraeth`,[6.3,3.35,-26.7],[6.4,2.2,.3],{mx:9.5,my:3.9,mz:-26.6,face:0}),e.work(`mm`,[15.8,2.85,-26.6],[3.1,2,.6],{my:4.1,mx:14.6,mz:-26.4,face:0}),e.work(`hoh`,[5.41,.75,-19.25],[2.7,1.3,.6],{my:1.95,face:0}),e.hot(`spray`,`Pull the sprayer`,[7.1,1.9,-26.2],[.6,1.3,.7],()=>{let e=i();e&&(e.spray=2.4),r.sfx(`wind`)},{my:2.75,mz:-26.3,face:0,repeat:!0}),e.hot(`machine`,`Stop and start the machine`,[12,1.4,-26.1],[1.9,1.7,1.2],()=>{let e=i();e&&(e.run=1-e.run,r.say(e.run?`Say a thali. Any thali.`:`You broke it. Everyone saw.`)),r.sfx(`beep`,2)},{my:2.4,mz:-25.7,face:0,repeat:!0}),e.hot(`duck`,`Consult the duck`,[9.05,1.12,-26.25],[.34,.3,.34],()=>{r.sfx(`quack`),r.say(`The duck has reviewed your code. The duck has notes.`)},{my:1.45,mz:-26.1,face:0,repeat:!0,body:`duck`}),e.hot(`door-line-d`,`Back to the Line`,[9,1,-13.2],[2.4,2,.5],()=>r.go(`line`),{mark:!1,door:`line`,face:Math.PI});for(let[t,n,r,i]of[[6.1,-26.3,6.4,1.05],[12,-26.3,5.2,1.1],[5.6,-21.6,3.6,.9],[14.6,-21.6,4.4,.9],[4.6,-16.6,2.4,.9],[5.41,-19.3,2.8,.6],[16.9,-17.4,1.1,1.1],[16.5,-15.9,.8,.8]])e.block(t,n,r,i)},pastry:function(e,t,n,r){let i=()=>l8(`pastry`);for(let t in s5)t===`boaf`?e.work(t,[s5[t],1.5,13.15],[1.2,1.5,1],{my:2.5,mz:13.2}):e.hot(`copy-`+t,`A cake of `+Ex[t].name,[s5[t],1.5,13.15],[1.2,1.5,1],()=>r.open(t),{mark:!1,repeat:!0});e.work(`bake`,[13.6,1.4,17.5],[5.3,1.8,.7],{my:2.8,mz:17.4}),e.hot(`copy-veribrand`,`The big cake`,[21.4,1.5,18.2],[1.6,2.9,1.6],()=>r.open(`veribrand`),{mark:!1,repeat:!0}),e.hot(`copy-dhanji`,`The poster cart`,[12.9,1.6,21.2],[3.8,2.4,.9],()=>r.open(`dhanji`),{mark:!1,repeat:!0}),e.hot(`mixer`,`Turn the mixer on`,[11.5,1.2,14.95],[1.1,2.2,1.2],()=>{let e=i();e&&(e.mix=4),r.sfx(`squeak`),r.say(`Speed three. Nobody uses speed three.`)},{my:2.6,repeat:!0}),e.hot(`oven`,`Feed the oven`,[22.2,1.6,14.7],[1.7,1.5,.8],()=>{let e=i();e&&(e.hot=2.5),r.sfx(`sizzle`)},{my:2.7,mz:14.9,repeat:!0}),e.hot(`sprinkles`,`Sprinkles`,[20.5,1.1,20.9],[.8,.5,.8],()=>{i()?.sprinkle({x:18.7,z:21.4}),r.sfx(`pop`),r.say(`Garnish is a verb.`)},{my:1.5,repeat:!0}),e.hot(`door-terrace`,`Up the ladder: the Terrace`,[10.95,2.4,13.3],[.9,4.6,1.1],()=>r.go(`terrace`),{door:`terrace`,my:3.2}),e.hot(`door-line-p`,`Back to the Line`,[12,1.4,12.1],[2.2,2.8,.4],()=>r.go(`line`),{mark:!1,door:`line`});for(let[t,n,r,i]of[[19.4,22.7,8.9,.7],[12.7,22.5,4.3,1],[23.4,19.2,1,1],[10.8,17.1,.5,2.7],[17.1,13.1,6.8,1.1],[22.2,13.6,3.5,2.8],[13.6,17.6,5.3,.95],[21.4,18.2,2.1,2.1],[12.9,21.2,3.9,1.1],[18.7,20.6,4.7,1.5],[11.5,14.9,1.1,1.3],[14.9,19.4,1.5,.7],[11.2,19.3,1.3,1.4],[20.3,16.6,.8,.7],[23.4,20.7,.9,1.8],[23.6,17.4,.9,1.4]])e.block(t,n,r,i)},dock:function(e,t,n,r){let i=()=>l8(`dock`);e.work(`khc1`,[23.4,1.4,-15.4],[3.8,2.4,.8],{my:2.6}),e.work(`khfilm`,[21.7,1.3,-23.4],[.6,2.5,2.8],{mx:21.8,my:2.75}),e.work(`khvp`,[36.5,1.4,-21.6],[.9,2.8,3.1],{my:3}),e.hot(`copy-khayc`,`The booth, flat-packed`,[24.5,1.2,-23.2],[2.4,2.4,.9],()=>r.open(`khayc`),{mark:!1,face:0,repeat:!0}),e.hot(`copy-nomizo`,`Prints on a line`,[32.8,1.7,-24.7],[5,1.2,.5],()=>r.open(`nomizo`),{mark:!1,repeat:!0}),e.hot(`copy-concerts`,`A stage in boxes`,[34.8,1.9,-16.6],[4.8,2.6,1.2],()=>r.open(`concerts`),{mark:!1,repeat:!0}),e.hot(`honk`,`Horn OK please`,[28.1,1.6,-28.4],[2.5,3,1.4],()=>{let e=i();e&&(e.honk=1.8,e.play.phys.boom(28.1,0,-27.6,2.2,1.6)),r.sfx(`horn`,1),r.say(`OK TATA BYE BYE`)},{my:3.5,mz:-28,repeat:!0}),e.hot(`sound`,`Sound check`,[33.05,1.2,-16.3],[.8,2,.8],()=>{let e=i();if(e){e.thump=5;for(let t of[0,480,960,1440])setTimeout(()=>e.play.phys.boom(33.4,0,-15.2,2.6,.9),t)}r.sfx(`scratch`)},{my:2.5,repeat:!0}),e.hot(`door-spice`,`Duck under: the Spice Store`,[30.75,1.4,-29.6],[1.7,2.9,.6],()=>r.go(`spice`),{door:`spice`,my:3.4,face:0}),e.hot(`door-cinema`,`Back to the Bar`,[28,1.2,-13.1],[2.4,2.4,.5],()=>r.go(`cinema`),{mark:!1,door:`cinema`});for(let[t,n,r,i]of o5)e.block((t+r)/2,(n+i)/2,r-t-.1,i-n-.1);for(let[t,n]of a5)e.block(t,n,1.1,.95);for(let[t,n,r,i]of[[24.5,-23.25,2.4,.7],[23.4,-15.4,3.6,.3],[21.1,-23.4,.8,2.5],[36.7,-21.6,.9,2.8],[34.8,-16.1,4.6,2.2],[28.1,-29.2,3.8,2.3],[23.6,-29.5,5,.8],[34.6,-29.5,6,.8],[30.3,-24.7,.3,.3],[35.3,-24.7,.3,.3],[20.75,-25.5,.6,2]])e.block(t,n,r,i)},table:function(e,t,n,r){let i=()=>l8(`table`);[`EMAIL`,`LINKEDIN`,`GITHUB`,`INSTAGRAM`].forEach((t,n)=>{let i=-3+n*2;e.hot(`b`+t,[`Send an email`,`Open LinkedIn`,`Open GitHub`,`Open Instagram`][n],[i,2.42,-45.15],[1.66,1.2,.3],()=>r.link(n),{my:3.35,mx:i,mz:-45,face:0})}),e.hot(`finish`,`Say hello to the chef`,[0,1.3,-41.3],[1.4,1.2,.7],()=>{i()?.rockets(3),r.open(`contact`)},{my:2.15,mx:0,mz:-41.6,face:0}),e.hot(`card`,`Read the whole menu`,[-5.62,1,-39.25],[.9,1.4,.6],()=>r.menu(),{my:1.95,face:.5}),e.hot(`sun`,`Next course`,[5.6,1.05,-39.5],[1.3,1.5,.5],()=>{r.sfx(`ding`),i()?.flip()},{my:2.15,face:-.5,repeat:!0}),e.hot(`glass`,`Raise a glass`,[-3.6,.95,-40.699999999999996],[.4,.5,.4],()=>{r.sfx(`ding`),r.chefNext()},{mark:!1,repeat:!0,body:`glass`}),e.hot(`duck2`,`How did this get here`,[.35,.95,-40.55],[.34,.34,.34],()=>{r.sfx(`quack`),r.say(`It followed you from the dish pit.`)},{mark:!1,repeat:!0,body:`duck`}),e.hot(`lids`,`Lift the lids`,[0,.95,-39.949999999999996],[3.2,.4,.4],()=>{let e=i();if(!e)return;let t=r.got();t.size?e.reveal(t):r.say(`Nothing on your ticket yet. Every station puts one dish under a lid.`)},{my:1.3,mz:-39.9,repeat:!0,face:0}),e.hot(`door-line-k`,`Back to the Line`,[-6.7,1.3,-43.4],[1.5,2.6,.5],()=>r.go(`line`),{door:`line`,mark:!1,mz:-43,face:.3});for(let[t,n,r,i]of[[0,-40.4,7.95,1.55],[-4.6,-45.3,.4,.3],[4.6,-45.3,.4,.3],[-5.7,-39.4,.85,.8],[5.6,-39.5,1.5,.8],[-6.7,-43.4,1.5,.5],[-7.2,-36.4,.65,.65],[7.1,-36.3,.65,.65],[-3.6,-43.6,.65,.45],[6.9,-42.6,.65,.45],[3.9,-36.6,.65,.45],...[0,1,2,3].map(e=>[-2.7+e*1.8,-39.08,.55,.55]),[-2.7,-41.65,.55,.55],[2.7,-41.65,.55,.55],[-4.75,-40.3,.55,.55]])e.block(t,n,r,i)},street:function(e,t,n,r){e.hot(`about`,`Who cooks here?`,[2.35,1.85,40.1],[1.25,1.6,.2],()=>r.open(`about`),{my:2.75,face:0}),e.hot(`vend`,`Lucky dish: a random piece of work`,[4.35,1.2,41.4],[1.35,2,.9],()=>{let e=Object.keys(Ex).filter(e=>!Ex[e].hidden);r.sfx(`beep`,4),setTimeout(()=>r.sfx(`pop`),380),setTimeout(()=>r.open(e[Math.floor(Math.random()*e.length)]),520)},{my:2.35,face:0}),e.hot(`board`,`Read the whole menu`,[-1.1,.8,41.9],[.75,1.25,.5],()=>r.menu(),{my:1.6,face:0}),e.hot(`front`,`Try the front door`,[.35,1.4,40.2],[1.7,2.3,.4],()=>{r.sfx(`step`),r.say(`Closed. Everyone worth knowing comes in round the back. The alley is on your right.`)},{mark:!1,face:0}),e.hot(`callbox`,`Call the cook`,[5.6,1.3,40.5],[.7,1.8,.6],()=>r.open(`contact`),{my:2.5,face:0}),e.hot(`statue`,`Pet the cat`,[-7.1,.4,42.7],[.5,.55,.5],()=>{r.sfx(`meow`),r.say(`That one is concrete. The real one is round the back, inspecting.`)},{mark:!1,face:0}),e.hot(`scooter`,`Beep the delivery scooter`,[-7.4,.9,45.1],[2,1.5,.7],()=>r.sfx(`horn`,1),{mark:!1,face:0}),e.hot(`auto`,`Honk the auto`,[6.4,1.1,49],[2.8,2,1.4],()=>r.sfx(`horn`,0),{mark:!1,face:0}),e.hot(`door-market`,`Left at the crossing: the Market`,[-7.45,2.18,46.2],[1.6,.6,.4],()=>r.go(`market`),{door:`market`,my:2.75,face:0}),e.hot(`door-alley`,`Go round the back: the alley`,[7.15,1.9,40.4],[2.2,3.6,.8],()=>r.go(`alley`),{door:`alley`,my:3.75,face:0});for(let[t,n,r,i]of[[-.5,40.5,13.4,.9],[-8,41.3,2.4,.9],[-4.4,41.2,5,.5],[-1.1,41.9,.8,.5],[4.35,41.2,1.5,1.1],[5.6,40.5,.8,.8],[3.2,40.8,1,.5],[-7.4,45.1,2,.6],[6.4,49,3,1.5],[.3,46.95,4.2,.5],[5.3,45.6,.5,.5],[7.8,44.8,.9,.9],[-7.6,46.2,.3,.3],[-7.1,42.7,.4,.4]])e.block(t,n,r,i)},mise:function(e,t,n,r){for(let[t,n,r,i,a,o,s]of[[`sk-languages`,51.2,-5.05,8.2,1.2,50.1,-5.75],[`sk-ai`,46.2,-2.2,1.9,2.4,46.5,-3.1],[`sk-backend`,53,-1.48,3,3,54.1,-2.9],[`sk-frontend`,50.65,-1.5,1.4,3.5,50.65,-3.35],[`sk-automation`,48.75,-1.75,1.8,2.1,49.35,-2.65],[`sk-creative`,56.47,1.3,2.2,2.4,57.35,.2],[`sk-spoken`,47.1,.9,2.8,2.4,47.35,-.25]])e.work(t,[n,.2,r],[i,.4,a],{mx:o,my:.4,mz:s,face:0});e.hot(`lemon`,`Squeeze the lemon`,[49.7,.2,1.3],[1.6,.4,1.4],()=>{r.sfx(`splash`),r.say(`Good. Now everything tastes finished.`)},{mark:!1,face:0}),e.hot(`matches`,`Strike a match`,[54.4,.2,1.4],[1.3,.4,1.2],()=>r.sfx(`flame`),{mark:!1,face:0}),e.hot(`door-line-m`,`Back to the Line`,[57.2,.2,-3.5],[2.2,.4,1],()=>r.go(`line`),{door:`line`,mx:57.9,my:.4,mz:-3.95,face:0})},tandoor:function(e,t,n,r){for(let[t,n,r]of[[`parvarish`,62.9,5],[`subchem`,64.1,6.3],[`medicore`,70.5,6],[`itadaki`,72,4.6]])e.work(t,[n,r,0],[2.1,1.5,1],{my:r+.55,face:0,clip:1});e.hot(`fire`,`Feed the fire`,[67.2,2.6,0],[2.9,3.4,1.6],()=>{let e=l8(`tandoor`);e&&(e.jolt=1),r.sfx(`flame`),r.sfx(`scratch`)},{my:4.2,face:0,repeat:!0}),e.hot(`naan`,`Turn the naan`,[70.9,1.3,.8],[1.8,1.4,.5],()=>{r.sfx(`sizzle`),r.say(`That side is done. That side was done a while ago.`)},{mark:!1,face:0}),e.hot(`door-line-t`,`Back to the Line`,[61.7,1.2,.5],[2,2.1,1.4],()=>r.go(`line`),{door:`line`,my:2.4,face:0})},garden:function(e,t,n,r){let i=()=>l8(`garden`);e.work(`landings`,[156.4,1.55,-3.1],[4.4,1.3,.8],{my:2.4,mx:156.4,mz:-2.9,face:0}),e.work(`sweeper`,[161.7,1.2,-3.7],[1.4,1,.8],{my:1.8,face:-.42}),e.hot(`lamps`,`Switch the grow lamps`,[157.1,2.85,-3.1],[1.6,.4,.5],()=>{r.sfx(`tock`),i()?.lamps()},{my:3.15,face:0,repeat:!0}),e.hot(`water`,`Turn the tap`,[151.6,1.3,-4.3],[1.1,1.8,1.1],()=>{i()?.water(),r.sfx(`wind`),r.say(`Water on. Give it a second, it has to walk.`)},{my:2.2,face:.3,repeat:!0}),e.hot(`frog`,`Ask the manager`,[153.7,.25,1.6],[.5,.6,.5],()=>{r.sfx(`quack`),r.say(`The frog says one more round of feedback.`)},{my:.75,face:.7,repeat:!0}),e.hot(`door-terrace-g`,`Up to the Terrace`,[159.4,1.2,-5.8],[1.2,2.3,.3],()=>r.go(`terrace`),{door:`terrace`,mark:!1,face:0});for(let[t,n,r,i]of[[-.6,-3.1,5.7,1],[4.7,-3.7,1.7,1.2],[-5.6,-4.6,1.1,1.1],[-5.6,-.8,.9,.9],[5.9,-.7,.85,.85],[6.35,3,.8,1.8],[5.85,4.2,1.2,.9],[-3.3,1.6,.5,.5],[-4.9,-2.6,.8,.8],[3,-5.4,.8,.6],[-2.6,-5.4,2.6,.5]])e.block(157+t,n,r,i)},staff:function(e,t,n,r){let i=()=>l8(`staff`),a=0;t5.forEach(([t,n,,a],o)=>{let s=187.32+o%3*1.18,c=2.28-(o/3|0)*.82;e.hot(`for-`+t,`Only ${n.toLowerCase()}`,[s,c,-5.6],[1.06,.74,.3],()=>{r.sfx(`stamp`),r.taste(`staff`);let e=r.only(t);i()?.pin(e?o:-1),r.say(e?fS[t]:`Everything, then. Brave.`,e?`${a.length} thing${a.length>1?`s`:``}. Press the card again for everything.`:``)},{mark:o===0,mx:188.5,my:3.35,mz:-5.5,face:0,repeat:!0})}),e.hot(`about3`,`Who cooks here`,[185.45,2,-5.75],[1.2,1.7,.3],()=>r.open(`about`),{my:3.1,face:0}),e.hot(`contact3`,`Leave a note in the box`,[193.2,2.3,-5.7],[.6,.5,.4],()=>r.open(`contact`),{my:2.8,face:0}),e.hot(`air`,`Take ten`,[192.8,.7,-1.9],[1,1,2.2],()=>{let e=i()?.air();r.sfx(`wind`),r.say(e?`Ten minutes. Nobody can find you out here.`:`And back. The clock says that was forty.`)},{my:1.55,face:-Math.PI/2,repeat:!0}),e.hot(`cards`,`Deal yourself in`,[186.4,.85,-1.5],[2.3,.3,.9],()=>{i()?.deal(),r.sfx(`paper`),r.say([`Hit.`,`That is not a card, that is a prep list.`,`You owe the house one dishwashing shift.`,`Nobody has won this game since June.`][a++%4])},{my:1.4,face:0,repeat:!0}),[[`VERIART-TEC`,`xveri`],[`KILLHOUS3`,`xkh`],[`BLUESTITCH`,`xbs`],[`HUEMN`,`xhuemn`],[`IAESTE`,`xiaeste`]].forEach(([t,n],i)=>e.hot(`locker-`+n,`Open the locker: `+t,[180.8+i*.82,1.2,-5.4],[.76,2,.6],()=>{r.sfx(`clank`),r.open(n)},{mark:i===2,my:2.75,mx:182.5,face:0,repeat:!0})),e.hot(`fridge3`,`Whose lunch is this`,[188.8,1.2,5.3],[.9,1.8,.7],()=>{r.sfx(`knock`),r.say([`Labelled. It says not yours.`,`One tub, no label. That is how feuds start.`][a++%2])},{my:2.4,face:Math.PI,repeat:!0}),e.hot(`door-office-s`,`Back to Reception`,[193.8,1.2,3.2],[.4,2.3,1.2],()=>r.go(`office`),{door:`office`,mark:!1,face:-Math.PI/2});for(let[t,n,r,i]of[[-4.6,-5.5,4.3,.8],[-.6,-1.5,2.6,1.1],[-.6,-2.5,2.2,.35],[-.6,-.5,2.2,.35],[5.9,-1.9,1,2.5],[5.4,-5.45,2.1,.8],[-6.2,1.2,.5,1.8],[6.2,.2,.4,.4],[1.8,5.5,.9,.8],[-3.5,3.4,1.2,1.2],[4.7,4.7,.5,.5],[-.8,5.5,.5,.5]])e.block(187+t,n,r,i)},cave:function(e,t,n,r){let i=()=>l8(`cave`),a=0;n5.forEach(([t],n)=>{let[a,o,s]=pS[n],c=.34+n%2*.1;e.hot(`year-`+t,`Tap the ${t} wheel`,[217+a,c+s,o+.1],[s*2,s*2,.7],()=>{i()?.tap(n),r.sfx(`thump`,n),r.year(n)},{my:c+s*2+.3,mx:217+a,mz:o+.1,face:-a*.06,repeat:!0})}),e.hot(`lantern`,`Light the lantern`,[218.6,1.95,-.7],[.7,.9,.6],()=>{let e=i()?.lantern();r.sfx(`match`),r.say(e?`There. Now it is a proper adventure.`:`Out. It likes the dark better.`)},{my:2.65,face:0,repeat:!0}),e.hot(`beast`,`What is that`,[219.05,.4,-4.9],[.9,.9,.7],()=>{r.sfx(`meow`),r.say([`It was here before the lease.`,`It turns the wheels. It has opinions about humidity.`,`Do not name it. We named it. It is called Rennet.`][a++%3])},{mark:!1,face:0,repeat:!0}),e.hot(`door-lab-c`,`Back up to the Cellar`,[219.8,1.4,5.5],[1.4,1.2,.5],()=>r.go(`lab`),{door:`lab`,mark:!1,face:Math.PI});for(let[t,n,r]of pS)e.block(217+t,n,r*1.7,r*1.5);for(let[t,n,r,i]of[[-6.35,-1.2,.8,3.5],[-6.35,3.9,.8,2.8],[6.4,3.4,.8,3.5],[6.5,-3.4,.8,2.8],[1.95,-.75,.35,.35],[-4.7,6,.85,.85],[4.4,-2.6,.7,.8],[2.6,5.6,.3,.3]])e.block(217+t,n,r,i)},yard:function(e,t,n,r){let i=()=>l8(`yard`),a=0;e.work(`dhanji`,[246.65,.1,-1.75],[3.4,.3,2],{my:.75,face:0}),e.work(`khayc`,[243.1,1.2,-2],[2.8,2.2,1],{my:3.2,mx:243.4,mz:-1.8,face:.3});for(let[t,n,i,a,o,s]of[[`dh-a`,`The poster`,-1.75,.95,1.2,1.7],[`dh-b`,`The promo`,-.35,1.15,1.15,1.6],[`dh-c`,`The standee, lying down`,-3.35,.55,1,1.9]])e.hot(t,n,[248+i,.1,a],[o,.25,s],()=>r.open(`dhanji`),{mark:!1,face:0,repeat:!0});e.hot(`dh-d`,`The flex`,[250.6,1.3,-6.5],[1.9,2.7,.3],()=>r.open(`dhanji`),{mark:!1,face:0,repeat:!0}),e.hot(`van`,`Start the van`,[252.6,1.2,-.9],[2.2,1.8,2.4],()=>{i()?.start(),r.sfx(`engine`),r.say([`If it is smoking, it is working.`,`That noise is second gear. We do not have second gear.`,`It has not failed yet. It has only paused, on motorways.`][a++%3])},{my:2.4,mx:252.1,mz:-.6,face:0,repeat:!0}),e.hot(`horn-y`,`Honk`,[254.2,1,-.7],[.7,.8,.7],()=>{r.sfx(`horn`)},{mark:!1,face:0,repeat:!0}),e.hot(`drum-y`,`Warm your hands`,[254.5,1,5.3],[.8,1.1,.8],()=>{r.sfx(`flame`),r.say(`That is last year's stage plan. Good plan. Burns well.`)},{my:2,face:Math.PI,repeat:!0}),e.hot(`door-alley-y`,`Through to the Back Alley`,[253.7,1.2,-6.7],[3,2.3,.4],()=>r.go(`alley`),{door:`alley`,mark:!1,face:0}),e.hot(`door-dishpit-y`,`Into the Dish Pit`,[240.1,1.2,3],[.4,2.3,1.2],()=>r.go(`dishpit`),{door:`dishpit`,mark:!1,face:Math.PI/2});for(let[t,n,r,i]of[[4.5,-2.2,3,5],[-5,-2.9,3.6,2.8],[-.6,-5.5,5.2,1.2],[-7.1,.2,.9,1.3],[6.5,5.3,.7,.7],[-7.1,-6,1.3,.9],[2.4,5.2,1.3,1.3],[7,3.1,1,2.2],[-7.7,3.4,.6,.8],[2.6,-6.5,2,.5]])e.block(248+t,n,r,i)},spice:function(e,t,n,r){let i=()=>l8(`spice`),a=0;e.work(`veribrand`,[282.25,1.6,-6.1],[3.4,3.2,.7],{my:3.95,mz:-5.9,face:0});for(let[t,n,a,o,s,c]of[[0,`The donor jar`,-4.1,-2.5,1.9,`Blue, for donors. Calm, private, nobody shouting.`],[1,`The bank jar`,-2.1,-4.4,2.3,`Deep teal, for the bank. It looks after things and does not blink.`],[2,`The clinic jar`,4.55,-3.9,2.1,`Green, for clinics. Good news lives here, so it gets the light colour.`]])e.hot(`jar-`+t,n,[281+a,s/2,o],[1.6,s,1.6],()=>{i()?.open(t),r.sfx(`pop`),r.say(c)},{my:s+.45,face:-a*.06,repeat:!0});e.hot(`hour`,`Turn the timer`,[278.45,.4,.95],[1.2,1,1.2],()=>{let e=i()?.later()||0;r.sfx(`tock`),r.say([`Noon. Everyone with sense is under the awning.`,`Dust. This is what paprika does to a sky.`,`Dusk. The salt goes pink for about four minutes.`,`Night. You can hear the cumin settle.`][e])},{my:1.25,face:.3,repeat:!0}),e.hot(`beetle`,`Ask the beetle`,[280.5,.15,3.1],[3.6,.5,1.9],()=>{let e=i();e&&(e.bug=1.1),r.sfx(`squeak`),r.say([`It is taking that home. It has been taking it home since March.`,`Peppercorn. Do not offer to help. It takes it badly.`][a++%2])},{mark:!1,face:0,repeat:!0}),e.hot(`door-dock-s`,`Back to the Dry Store`,[274,1.4,3.4],[.7,2.6,2.6],()=>r.go(`dock`),{door:`dock`,mark:!1,face:Math.PI/2});for(let[t,n,r,i]of[[-4.1,-2.5,1.7,1.7],[-2.1,-4.4,2,2],[4.55,-3.9,1.9,1.9],[1.25,-6.6,4.4,1.6],[-7,2.6,1.2,4.4],[1.66,1.4,1.15,1.15],[-2.55,.95,1.1,1.1],[-7.2,-5.9,4.2,4.2],[7.2,-6.6,4.6,4.4],[7.9,1,2.8,3.2],[-5.6,-.4,.9,.9],[6,-1.9,1.3,1.3],[-3.2,-7.4,2.2,2.2],[-5.8,7.8,3.6,1.8],[6,7.6,3.6,1.8]])e.block(281+t,n,r,i)},market:function(e,t,n,r){let i=()=>l8(`market`),a=0,o=0;e.work(`nomizo`,[312.3,1.5,-4.2],[3.2,1.3,.5],{my:2.55,mz:-3.7,face:0}),e.work(`concerts`,[316.95,1,-4.85],[2.4,1,.8],{my:2.55,mz:-3.9,face:0}),e.hot(`shutter`,`Take a photograph`,[314.35,1.2,.35],[.9,1.2,.9],()=>{i()?.shoot(),r.sfx(`shutter`),r.say([`That is how it looked. This is how you will remember it.`,`Hold still. Not you, the fish.`,`Real life has too many colours. I keep five.`][a++%3])},{my:1.75,face:0,repeat:!0}),e.hot(`weigh`,`Weigh the fish`,[315.5,1.1,-1.75],[1.3,.7,.9],()=>{i()?.weigh(),r.sfx(`clank`),r.say([`Two kilos. The needle says four. We round down here.`,`It is looking at you because you are looking at it.`][o++%2])},{my:1.95,face:0,repeat:!0}),e.hot(`fruit`,`Steal a lemon`,[307.8,.9,-4.6],[2.8,.9,.9],()=>{r.sfx(`squeak`),r.say(`Everybody takes one lemon. It is priced in.`)},{my:1.75,mz:-4,face:0,repeat:!0}),e.hot(`door-street-m`,`Down to the Street`,[319.5,1.6,.7],[1.1,3,.8],()=>r.go(`street`),{door:`street`,mark:!1,face:-Math.PI/2});for(let[t,n,r,i]of[[-1.6,-6,13.6,4.3],[6.6,0,3.2,16],[1.05,-1.75,2.4,1.3],[-4.5,-1.1,2.3,1.3],[-7,2.2,1.1,2.6],[3,5.8,1.7,1.2],[3.95,5.4,.7,.7]])e.block(314+t,n,r,i)},freeze:function(e,t,n,r){e.work(`failures`,[95.4,.3,-2.7],[5,2.6,1.9],{mx:95.4,my:1.35,mz:-2.2,face:0}),e.hot(`copy-landings`,`Six seedlings, frozen`,[92.2,.3,5.7],[2.6,1.3,1],()=>r.open(`landings`),{mark:!1,face:0,repeat:!0}),e.work(`crm`,[89.7,1.1,1.4],[1.2,2.3,1],{my:2.4,face:0}),e.work(`certs`,[88.2,1.6,5.7],[1.9,2.4,5.6],{mx:88.5,my:2.8,mz:5.7,face:0});let i=()=>l8(`freeze`);e.hot(`shout`,`Shout at the mountain`,[96.5,6.4,-8],[9,4,1],()=>{i()?.avalanche()&&(r.sfx(`fall`),r.say(`I said "corner". The mountain took it personally.`))},{my:6,face:0,repeat:!0}),e.hot(`thermo`,`Turn the thermostat`,[90.85,1.35,-1.9],[.5,.6,.3],()=>{r.sfx(`beep`),r.say({clear:`Back to minus eighteen. Balmy.`,storm:`That is the defrost setting. It has never once defrosted.`,night:`Lights off. Now you can see what we pay the electricity bill for.`}[i()?.weather()]||``)},{my:1.85,face:0,repeat:!0}),e.hot(`snowman`,`The night porter`,[96.4,.3,4.4],[1.1,1.9,1.1],()=>r.say(i()?.snowman()?`Rebuilt. He says he will be taking it up with HR.`:`Night porter. Best attendance record in the building. Please do not knock him over.`),{body:`snowbig`,my:1.75,face:0,repeat:!0}),e.hot(`fish`,`Inspect the fish`,[98.4,.2,1.2],[.5,1.4,.5],()=>r.say(`Best before the last ice age. Still better than a resume with a progress bar on it.`),{body:`fish0`,mark:!1,face:0,repeat:!0}),e.hot(`door-line-z`,`Back to the Line`,[91.7,1.1,-2.2],[2,2.9,.6],()=>r.go(`line`),{door:`line`,my:3.4,face:0});for(let[t,n,r,i]of[[93.7,-2.2,1.5,1.2],[95.4,-2.7,1.4,1.1],[97.1,-3.2,1.4,1.2],[95.3,-.7,2,.3],[92.2,5.7,2.6,1.1],[89.7,1.4,1.2,1],[91.7,-2.2,2.3,.6],[87.2,3,2.6,16],[89.2,-2.6,2.6,4.6],[99,1.2,2.6,.3],[93,-4.6,13,1]])e.block(t,n,r,i)},terrace:function(e,t,n,r){let i=()=>l8(`terrace`);e.work(`sms`,[126.4,4.6,-9.5],[3.4,3.4,1],{my:2.55,mx:126,mz:-5.9,face:0}),e.work(`lost`,[131.6,5.6,-11],[3,3,1],{my:2.1,mx:129.35,mz:-5.7,face:0}),e.work(`vikrant`,[135.5,4.4,-7.5],[2.6,2.6,1],{my:1.75,mx:133.6,mz:-2.6,face:-.6}),e.hot(`wind`,`Let the wind in`,[129.4,2,-5.8],[.4,1.2,.4],()=>{i()?.gust(),r.sfx(`wind`)},{mark:!1,face:0,repeat:!0}),e.hot(`bees`,`Say hello to the bees`,[132.2,.9,-4.4],[2.9,1.7,1],()=>{i()?.swarm(),r.say(`They work nights too. Nobody told them about weekends.`)},{my:1.85,mz:-4.1,face:-.1,repeat:!0}),e.hot(`cowl`,`Spin the cowl`,[122.8,5.1,-5],[1,1,1],()=>{i()?.spin(),r.sfx(`squeak`)},{mark:!1,face:0,repeat:!0}),e.hot(`kettle`,`Sun-boiled tea`,[121.4,1.5,.6],[1.3,1.6,1.3],()=>{r.sfx(`sizzle`),r.say(`Forty minutes a cup. The sun does not take orders.`)},{my:2.35,face:1,repeat:!0}),e.hot(`skylight`,`Look down into the kitchen`,[127.1,.8,-3.5],[2.2,.8,1.6],()=>r.go(`line`),{door:`line`,my:1.4,face:0}),e.hot(`chair`,`Lie down for a minute`,[130.3,.5,1.9],[.7,.9,.9],()=>{i()?.lie(),r.chefNext()},{my:1.25,face:.55,repeat:!0}),e.hot(`door-garden`,`Down the iron stairs: the Greenhouse`,[127.25,1.3,-5.5],[1.5,2.7,.5],()=>r.go(`garden`),{door:`garden`,my:3,face:0}),e.hot(`door-pastry-t`,`Down to the Pastry Kitchen`,[123.35,1.2,-3.1],[1.2,2.2,.3],()=>r.go(`pastry`),{door:`pastry`,mark:!1,face:0});for(let[t,n,r,i]of[[-4.4,-4.5,4.3,2.8],[.1,-3.5,2.4,1.8],[4,-4.7,.75,.8],[5.2,-4.5,.75,.8],[6.3,-4,.8,.85],[-5.8,.4,1.1,1.1],[4.9,.6,.7,.7],[4.2,1,.75,.75],[5.7,1.5,.7,.9],[3.3,1.9,.7,.9],[-1.6,-5.4,1.7,.5],[1.9,-5.45,1.6,.5],[-6.3,2.7,.5,1.9],[6.35,-1.6,.5,1.9],[-3,5.3,1.8,.5],[1.2,5.35,2.1,.5],[6.8,3.4,.3,.3],[-6.8,4.6,.3,.3],[2.45,-5.8,.3,.3]])e.block(127+t,n,r,i)}},iC={alley:[2,0,12.4,.05,`smoke`],line:[0,0,-2.5,0,`plate`],cold:[-29.35,0,-2.3,.1,`cold`],lab:[-10.95,0,-23.45,0,`stir`],office:[-17.2,0,14,0,`sit`],cinema:[33.35,0,0,-Math.PI/2,`plate`],dishpit:[7.3,0,-24.5,.2,`stir`],pastry:[18.7,0,19.35,0,`plate`],dock:[26.6,0,-21.6,.9,`plate`],table:[0,0,-41.8,0,`plate`],street:[1.75,.18,42.5,0,`smoke`],mise:[50.6,0,-3.35,0,`plate`],tandoor:[70.3,0,4.6,0,`plate`],garden:[158.9,0,-1.4,-.4,`plate`],staff:[189,0,-1.4,-.4,`plate`],cave:[221.6,0,-.9,-.7,`plate`],yard:[249.9,0,.1,-.3,`plate`],spice:[283.35,0,.9,-.95,`plate`],market:[316.35,0,-.55,-.5,`plate`],freeze:[93.1,0,.9,0,`cold`],terrace:[128.9,0,-2,-.25,`plate`]},aC=(e,t)=>{let n=gb(t,0,.5),r=e=>n.getObjectByName(t+e),i={t:r(`Torso`),h:r(`Head`),aL:r(`ArmL`),aR:r(`ArmR`),fL:r(`ForeL`),fR:r(`ForeR`),lL:r(`LegL`),lR:r(`LegR`),sL:r(`ShinL`),sR:r(`ShinR`)};return e.add(n),{o:n,j:i,home:n.position.y}},oC=class{constructor(e){Object.assign(this,aC(e,`guest`)),this.o.visible=!1,this.yaw=0,this.gait=0}update(e,t,n,r,i,a){let{o,j:s}=this;if(o.visible=a,!a)return;o.userData.mat.uniforms.uRoom.value=i;let c=Math.atan2(Math.sin(n.yaw+Math.PI-this.yaw),Math.cos(n.yaw+Math.PI-this.yaw));this.yaw+=c*Math.min(1,t*10);let l=Math.min(1,r/2);this.gait+=r*t*2.6;let u=Math.sin(this.gait)*l,d=Math.cos(this.gait)*l;o.position.set(n.x,this.home+Math.abs(d)*.025,n.z),o.rotation.y=this.yaw;for(let e in s)s[e].rotation.set(0,0,0);s.lL.rotation.x=-u*.55,s.lR.rotation.x=u*.55,s.sL.rotation.x=Math.max(0,d)*.8+.04,s.sR.rotation.x=Math.max(0,-d)*.8+.04,s.aL.rotation.x=u*.45,s.aR.rotation.x=-u*.45,s.fL.rotation.x=s.fR.rotation.x=-.18-.25*l,s.t.rotation.x=.05*l,s.h.rotation.y=Math.sin(e*.5)*.2*(1-l)}},sC=class{constructor(e){this.figs={toy:aC(e,`chef`),man:aC(e,`tall`)},this.talk=0,this.room=null,this.use(`man`)}use(e){for(let t in this.figs)this.figs[t].o.visible=t===e;Object.assign(this,this.figs[e])}place(e,t){this.room!==e&&(this.room=e,this.use(e===`alley`?`toy`:`man`),this.o.userData.mat.uniforms.uRoom.value=t)}head(){let[e,t,n]=iC[this.room];return[e,t+1.75,n]}update(e,t,n,r){if(!this.room)return;r&&(e=1);let[i,a,o,s,c]=iC[this.room],l=this.j,u=this.o,d=Math.sin(e*2);for(let e in l)l[e].rotation.set(0,0,0);if(u.position.set(i,a+this.home+d*.006,o),u.rotation.set(0,s,0),l.t.rotation.set(.03+d*.012,0,0),l.aL.rotation.z=.12,l.aR.rotation.z=-.12,c===`smoke`){let t=Math.max(0,Math.sin(e*.55))**.4;l.aR.rotation.set(-.5-t*.75,0,.1+t*.25),l.fR.rotation.set(-.5-t*1.5,0,.35*t),l.aL.rotation.set(.1,0,.25),l.fL.rotation.set(-.5,0,-.5),l.lL.rotation.x=-.18,l.sL.rotation.x=.25,l.t.rotation.y=-.12}if(c===`plate`){let t=Math.sin(e*3);l.t.rotation.x=.1,l.aR.rotation.set(-.65+t*.08,0,.1),l.fR.rotation.set(-.95-t*.12,0,.3),l.aL.rotation.set(-.55-t*.06,0,-.05),l.fL.rotation.set(-1+t*.1,0,-.35)}if(c===`cold`){let t=Math.sin(e*24)*.012;l.aL.rotation.set(-.75,0,.1),l.fL.rotation.set(-1.2,0,-1.15),l.aR.rotation.set(-.85,0,-.1),l.fR.rotation.set(-1.15,0,1.15),u.position.x+=t,l.h.position.z=0}if(c===`lotus`&&(u.position.y+=Math.sin(e*.9)*.16,u.rotation.y=s+Math.sin(e*.3)*.3,l.lL.rotation.set(-1.45,.5,.55),l.lR.rotation.set(-1.45,-.5,-.55),l.sL.rotation.set(1.9,0,-.9),l.sR.rotation.set(1.9,0,.9),l.aL.rotation.set(-.5,0,.55),l.aR.rotation.set(-.5,0,-.55),l.fL.rotation.x=l.fR.rotation.x=-.7),c===`sit`&&(l.lL.rotation.set(-1.5,0,.12),l.lR.rotation.set(-1.5,0,-.12),l.sL.rotation.x=1.45,l.sR.rotation.x=1.45,l.aL.rotation.set(-.7,0,.15),l.fL.rotation.set(-.8,0,-.3),l.aR.rotation.set(-.75,0,-.1),l.fR.rotation.set(-1.3-Math.max(0,Math.sin(e*.5))*.9,0,.4)),c===`bath`&&(u.rotation.x=-.12,l.lL.rotation.set(-2.15,0,.16),l.lR.rotation.set(-2.05,0,-.16),l.sL.rotation.x=2,l.sR.rotation.x=1.9,l.aL.rotation.set(-.4,0,.5),l.aR.rotation.set(-.4,0,-.5)),c===`stir`&&(l.t.rotation.x=.12,l.aR.rotation.set(-.8+Math.sin(e*4)*.1,0,Math.cos(e*4)*.1),l.fR.rotation.set(-.8,0,.25+Math.cos(e*4)*.15),l.aL.rotation.set(-.6,0,0),l.fL.rotation.set(-1,0,-.4)),c===`traffic`){let t=Math.sin(e*2.6);l.aL.rotation.set(-.2,0,1.5+t*.1),l.fL.rotation.set(0,0,.2+t*.5),l.aR.rotation.set(-1.5,0,-.1),l.fR.rotation.set(-.5-t*.7,0,0),l.t.rotation.y=t*.14}let f=Math.atan2(n.x-i,n.z-o)-u.rotation.y;f=Math.atan2(Math.sin(f),Math.cos(f)),this.look=(this.look||0)+(Math.max(-1.1,Math.min(1.1,f))-(this.look||0))*Math.min(1,t*4),this.talk=Math.max(0,this.talk-t),l.h.rotation.set((this.talk?Math.sin(e*13)*.05:0)-l.t.rotation.x*.6+(c===`bath`?.12:0),this.look*.75,Math.sin(e*.8)*.03)}},cC=.4,lC=-36,uC=-50,dC=254,fC=class{constructor(e,t,n=()=>!0,r=.3){this.walks=e,this.blocks=t.map(e=>[e[0]-r,e[1]-r,e[2]+r,e[3]+r]),this.extra=n;let i=this.W=Math.ceil((Math.max(...e.map(e=>e[2]))-lC)/cC)+2;this.grid=new Uint8Array(i*dC);for(let e=0;e<dC;e++)for(let t=0;t<i;t++)this.grid[e*i+t]=+!!this.free(lC+t*cC,uC+e*cC);this.fill()}fill(e=100){let{W:t,grid:n}=this,r=new Uint8Array(n.length);for(let i=0;i<n.length;i++){if(!n[i]||r[i])continue;let a=[i];r[i]=1;for(let e=0;e<a.length;e++){let i=a[e]%t;for(let[o,s]of[[1,i<t-1],[-1,i>0],[t,!0],[-t,!0]]){let t=a[e]+o;s&&n[t]&&!r[t]&&(r[t]=1,a.push(t))}}if(a.length<e)for(let e of a)n[e]=0}}free(e,t){let n=n=>e>n[0]&&e<n[2]&&t>n[1]&&t<n[3];return this.walks.some(n)&&!this.blocks.some(n)&&this.extra(e,t)}move(e,t,n){let r=Math.ceil(Math.hypot(t,n)/.12);for(let i=0;i<r;i++)this.free(e.x+t/r,e.z)&&(e.x+=t/r),this.free(e.x,e.z+n/r)&&(e.z+=n/r)}nearest(e,t){let n=this.W,r=Math.round((e-lC)/cC),i=Math.round((t-uC)/cC),a=null,o=1e9;for(let s=0;s<14&&!(a&&s*cC>Math.sqrt(o)+cC);s++)for(let c=i-s;c<=i+s;c++)for(let l=r-s;l<=r+s;l++){if(Math.max(Math.abs(l-r),Math.abs(c-i))!==s||l<0||c<0||l>=n||c>=dC||!this.grid[c*n+l])continue;let u=(lC+l*cC-e)**2+(uC+c*cC-t)**2;u<o&&(o=u,a=[l,c])}return a}clear(e,t){let n=Math.hypot(t[0]-e[0],t[1]-e[1]),r=Math.ceil(n/.15);for(let n=0;n<=r;n++)if(!this.free(e[0]+(t[0]-e[0])*n/r,e[1]+(t[1]-e[1])*n/r))return!1;return!0}path(e,t,n,r){let i=this.W,a=this.nearest(e,t),o=this.nearest(n,r);if(!a||!o)return null;let s=a[1]*i+a[0],c=o[1]*i+o[0],l=new Float32Array(i*dC).fill(1e9),u=new Int32Array(i*dC).fill(-1),d=[[0,s]];l[s]=0;let f=e=>{d.push(e);let t=d.length-1;for(;t;){let e=t-1>>1;if(d[e][0]<=d[t][0])break;[d[e],d[t]]=[d[t],d[e]],t=e}},p=()=>{let e=d[0],t=d.pop();if(d.length){d[0]=t;let e=0;for(;;){let t=2*e+1;if(t>=d.length||(t+1<d.length&&d[t+1][0]<d[t][0]&&t++,d[e][0]<=d[t][0]))break;[d[t],d[e]]=[d[e],d[t]],e=t}}return e},m=new Uint8Array(i*dC);for(;d.length;){let e=p()[1];if(e===c)break;if(m[e])continue;m[e]=1;let t=e%i,n=e/i|0;for(let r=-1;r<=1;r++)for(let a=-1;a<=1;a++){if(!a&&!r)continue;let s=t+a,c=n+r,d=c*i+s;if(s<0||c<0||s>=i||c>=dC||!this.grid[d]||a&&r&&!(this.grid[n*i+s]&&this.grid[c*i+t]))continue;let p=l[e]+(a&&r?1.414:1);p<l[d]&&(l[d]=p,u[d]=e,f([p+Math.hypot(s-o[0],c-o[1]),d]))}}if(u[c]<0&&s!==c)return null;let h=[];for(let e=c;e>=0;e=u[e])h.push([lC+e%i*cC,uC+(e/i|0)*cC]);h.reverse(),this.free(e,t)&&(h[0]=[e,t]);let g=h.at(-1);this.free(n,r)&&Math.hypot(g[0]-n,g[1]-r)<cC&&(h[h.length-1]=[n,r]);let _=[h[0]],v=0;for(;v<h.length-1;){let e=h.length-1;for(;e>v+1&&!this.clear(h[v],h[e]);)e--;_.push(h[e]),v=e}return _}},pC=`#111013`,mC=256,hC=[`HALDI`,`TADKA`,`Tawa`,`GRAVY`,`late chai`,`MIRCHI`,`Onion`,`DAAL 2:47`,`SALT`,`Baingan`,`behind!`,`COPPER`,`heat`,`Jeera`,`MIXER`,`naan stop`],gC=[[`#a9cfdd`,`#f0521c`,`#ffffff`],[`#f4a3b0`,`#1f8a4c`,`#f2b51d`],[`#1668c8`,`#ffffff`,`#f4a3b0`],[`#16151a`,`#f0381c`,`#f0381c`],[`#f2b51d`,`#1668c8`,`#f0521c`],[`#f7f4ea`,`#16151a`,`#f0521c`],[`#1f8a4c`,`#f4a3b0`,`#f7f4ea`],[`#f0521c`,`#f7f4ea`,`#1668c8`]];function _C(e,t){let n=tb(t*131+5),[r,i,a]=gC[t%8],o=t%7,s=(t=5,n=pC)=>{e.lineWidth=t,e.strokeStyle=n,e.lineJoin=e.lineCap=`round`},c=(t,r,i,a=12,o=.35)=>{e.beginPath();for(let s=0;s<=a;s++){let c=s/a*6.283,l=i*(1-o/2+n()*o);e.lineTo(t+Math.cos(c)*l,r+Math.sin(c)*l)}e.closePath()};if(e.fillStyle=r,e.fillRect(0,0,mC,mC),s(),o===0){for(let t=0;t<4;t++)e.fillStyle=a,c(30+n()*200,30+n()*190,26+n()*24,14,.5),e.fill(),e.stroke();for(let t=0;t<5;t++)e.beginPath(),e.moveTo(88,96+t*15),e.lineTo(150+n()*24,96+t*15),s(4),e.stroke()}if(o===1){e.fillStyle=i,c(128,142,88,26,.18),e.fill(),e.stroke();for(let t=0;t<34;t++){let t=60+n()*136,r=75+n()*130,i=n()*6.28;e.beginPath(),e.moveTo(t,r),e.quadraticCurveTo(t+Math.cos(i)*9,r+Math.sin(i)*9-5,t+Math.cos(i)*20,r+Math.sin(i)*20),s(4),e.stroke()}}if(o===2){e.fillStyle=i,e.beginPath(),e.moveTo(0,256),e.lineTo(0,170);for(let t=0;t<9;t++)e.lineTo(t*32+10,170-n()*110);e.lineTo(256,256),e.fill(),e.stroke(),e.fillStyle=a,e.beginPath(),e.arc(186,56,26,0,7),e.fill(),e.stroke();for(let t=0;t<60;t++)e.fillStyle=pC,e.fillRect(n()*256,190+n()*66,3,3)}if(o===3){e.fillStyle=i;for(let t of[-1,1])c(128+t*42,128,34,14,.15),e.fill(),e.fillStyle=r,e.beginPath(),e.ellipse(128+t*42-11,122,5,3,0,0,7),e.ellipse(128+t*42+11,122,5,3,0,0,7),e.fill(),e.fillRect(128+t*42-9,140,18,4),e.fillStyle=i,e.beginPath(),e.moveTo(128+t*42-40,215),e.quadraticCurveTo(128+t*42,140,128+t*42+40,215),e.fill()}if(o===4)for(let t=0;t<7;t++)e.fillStyle=[i,a,r][t%3],e.beginPath(),e.arc(128,148,100-t*14,0,7),e.fill(),s(4),e.stroke();if(o===5){e.fillStyle=i,e.beginPath(),e.moveTo(74,215),e.lineTo(74,110),e.lineTo(60,60),e.lineTo(98,86),e.lineTo(150,86),e.lineTo(190,60),e.lineTo(178,112),e.lineTo(178,215),e.closePath(),e.fill(),e.stroke(),e.fillStyle=a;for(let t of[102,150])e.beginPath(),e.arc(t,124,13,0,7),e.fill(),e.stroke();e.beginPath(),e.moveTo(112,158),e.lineTo(140,158),e.stroke()}if(o===6)for(let t=0;t<6;t++)for(let r=0;r<6;r++)(t+r)%2||(e.fillStyle=n()>.5?i:a,e.fillRect(20+t*37,58+r*32,37,32),s(4),e.strokeRect(20+t*37,58+r*32,37,32));e.fillStyle=o===3?i:o===6?pC:[`#16151a`].includes(r)?`#fff`:pC,e.textAlign=`center`,e.textBaseline=`middle`;let l=hC[t%16];e.font=`${t%3?``:`700 `}${l.length>6?36:50}px ${t%3==1?yb.hand:t%3?yb.disp:yb.body}`,e.fillText(l,128,32),s(7),e.strokeRect(0,0,mC,mC)}var vC={32:e=>{e.fillStyle=`#fbfaf2`,e.fillRect(0,0,mC,mC),e.fillStyle=pC,e.font=`700 46px ${yb.body}`,e.textAlign=`left`,e.fillText(`Jazz`,24,40)},33:e=>{e.fillStyle=`#f0521c`,e.fillRect(0,0,mC,mC),e.fillStyle=`#fff`,e.font=`700 58px ${yb.body}`,e.textAlign=`center`,e.fillText(`Bhaida`,128,100),e.font=`400 34px ${yb.body}`,e.fillText(`RECIPES`,128,160)},34:e=>{e.fillStyle=`#c98f4f`,e.fillRect(0,0,mC,mC),e.fillStyle=`#fff`,e.font=`700 52px ${yb.body}`,e.textAlign=`center`,e.fillText(`Bhaida`,128,110),e.fillStyle=pC,e.beginPath(),e.roundRect(78,30,100,26,13),e.fill(),e.fillStyle=`#fff`,e.beginPath(),e.roundRect(60,168,136,44,10),e.fill(),e.strokeStyle=pC,e.lineWidth=5,e.stroke(),e.fillStyle=`#1668c8`,e.font=`700 32px ${yb.hand}`,e.fillText(`A - B2`,128,192)}},yC=[`A`,`Ache`,`Bh-`,`Chai`,`Dal`,`E-`,`Fry`,`Ghee`,`Haim`,`I-`,`Jeera`,`K/9`,`Lst`,`M`,`Oil`,`Tr.`];function bC(){d4.uAtlas.value=bb(2048,2048,e=>{for(let t=0;t<64;t++){if(e.save(),e.translate(t%8*mC,Math.floor(t/8)*mC),e.beginPath(),e.rect(0,0,mC,mC),e.clip(),e.textBaseline=`middle`,t<32)_C(e,t);else if(vC[t])vC[t](e);else if(t>=48)e.fillStyle=`#fbfaf2`,e.fillRect(0,0,mC,mC),e.fillStyle=pC,e.textAlign=`left`,e.font=`700 78px ${yb.hand}`,e.fillText(yC[t-48],22,62);else{e.fillStyle=`#fbfaf2`,e.fillRect(0,0,mC,mC);let n=tb(t*7);e.strokeStyle=pC,e.lineWidth=7;for(let t=0;t<6;t++)e.beginPath(),e.moveTo(24,40+t*36),e.lineTo(90+n()*140,40+t*36),e.stroke()}e.restore()}})}var X=e=>document.getElementById(e),xC=e=>String(e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),SC=(e,t)=>`./img/${t?`t-`:``}${e}.webp`,CC,wC,TC=()=>!X(`panel`).hidden;function EC(){TC()&&(X(`panel`).hidden=X(`shade`).hidden=!0,X(`panel`).innerHTML=``,CC?.(),(wC?.isConnected&&wC!==document.body?wC:X(`view`)).focus({preventScroll:!0}))}function ew(e,t,{wide:n,close:r,next:i,after:a}={}){let o=X(`panel`);return TC()||(wC=document.activeElement),CC=r,o.className=n?`wide`:``,o.innerHTML=`<header><span class="fine">${xC(e)}</span>${i?`<button class="nx">Next: ${xC(a)}</button>`:``}<button class="x">Close</button></header>${t}`,o.hidden=!1,X(`shade`).hidden=!1,o.scrollTop=0,o.style.animation=`none`,o.offsetWidth,o.style.animation=``,o.querySelector(`.x`).onclick=EC,i&&(o.querySelector(`.nx`).onclick=i),o.setAttribute(`aria-label`,o.querySelector(`h2`)?.textContent||e),o.focus({preventScroll:!0}),o}var tw=e=>e?.length?`<div class="btns">${e.map(([e,t],n)=>`<a class="btn${n?``:` p`}" href="${xC(t)}"${t.startsWith(`mailto`)?``:` target="_blank" rel="noopener"`}>${xC(e)}</a>`).join(``)}</div>`:``,nw=(e,t)=>`<button class="vid" data-v="${e}" style="background-image:url(${SC(`yt-`+e)})" aria-label="Play ${xC(t)}"><span>Play</span></button>`;function rw(e,t){let n=Ex[e],r=n.videos?n.videos.find(e=>e[0]===t)||n.videos[0]:n.video?[n.name,n.video]:null;return`<p class="kind">${xC(n.kind)}</p><h2>${xC(n.name)}</h2>${n.sub?`<p style="margin:0">${xC(n.sub)}</p>`:``}<p class="role">${xC(n.role)}${n.dates?`<br><span class="fine">${xC(n.dates)}</span>`:``}</p>
  ${r?`<div class="player">${nw(r[1],r[0])}</div>`:``}${n.videos?`<div class="list">${n.videos.map(e=>`<button data-pick="${e[1]}" data-t="${xC(e[0])}" aria-current="${e===r}">${xC(e[0])}</button>`).join(``)}</div>`:``}
  ${n.body.map(e=>`<p>${xC(e)}</p>`).join(``)}${n.facts?`<ul>${n.facts.map(e=>`<li class="f">${xC(e)}</li>`).join(``)}</ul>`:``}${n.groups?n.groups.map(([e,t])=>`<h3>${xC(e)}</h3><p>${xC(t)}</p>`).join(``):``}
  ${n.stack?`<p class="stack">${n.stack.map(xC).join(` + `)}</p>`:``}${n.imgs?`<div class="gal">${n.imgs.map((e,t)=>`<button data-z="${e}" aria-label="Enlarge picture ${t+1} of ${n.imgs.length}"><img src="${SC(e,t>0)}" alt="${xC(n.name)}, picture ${t+1}" loading="lazy"></button>`).join(``)}</div>`:``}${tw(n.links)}`}function iw(e){let t=(e,t,n,r=1)=>{e.innerHTML=`<iframe class="vid" src="https://www.youtube-nocookie.com/embed/${t}?autoplay=${r}&rel=0" title="${xC(n)}" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe>`};e.querySelectorAll(`.vid[data-v]`).forEach(e=>e.onclick=()=>t(e.parentNode,e.dataset.v,e.getAttribute(`aria-label`).slice(5))),e.querySelectorAll(`[data-pick]`).forEach(n=>n.onclick=()=>{e.querySelectorAll(`[data-pick]`).forEach(e=>e.setAttribute(`aria-current`,e===n)),t(e.querySelector(`.player`),n.dataset.pick,n.dataset.t),e.scrollTop=0}),e.querySelectorAll(`[data-z]`).forEach(e=>e.onclick=()=>{let t=document.createElement(`button`);t.id=`zoom`,t.setAttribute(`aria-label`,`Close picture`),t.innerHTML=`<img src="${SC(e.dataset.z)}" alt="${xC(e.firstChild.alt)}">`,t.onclick=()=>{t.remove(),e.focus()},document.body.append(t),t.focus()})}function aw(e,t,n){iw(ew(`${r5[Ex[e].room].name}`,rw(e,t),n))}function ow(e,t,n){let[r,i,a]=n5[e],o=ew(`The cheese cave`,`<h2>${r}</h2><p>${xC(i)}</p><div class="menu one"><section>${a.map(e=>`<button class="row" data-w="${e}">${xC(Ex[e].name)}<span>${xC((Ex[e].dates||``).split(`,`)[0])}</span></button>`).join(``)}</section></div><div class="btns">${n5.map(([t],n)=>n===e?``:`<button class="btn" data-y="${n}">${t}</button>`).join(``)}</div>`,n);o.querySelectorAll(`[data-w]`).forEach(e=>e.onclick=()=>t(e.dataset.w)),o.querySelectorAll(`[data-y]`).forEach(e=>e.onclick=()=>ow(+e.dataset.y,t,n))}function sw(e,t,n){let r=e.size>=t,i=Object.entries(r5).filter(([t,n])=>n.ingredient&&!e.has(t));ew(`Table 1, the bill`,`<h2>${r?`A full plate`:e.size?`Your plate so far`:`An empty plate`}</h2><ul>${Object.entries(r5).filter(([t,n])=>n.ingredient&&e.has(t)).map(([,e])=>`<li class="f">${xC(e.ingredient)}, from ${xC(e.name)}</li>`).join(``)}</ul>
  <p>${r?`You went everywhere. That is every course I know how to cook, on one plate. The bill is one email.`:`Still cooking: ${i.map(([,e])=>xC(e.name)).join(`, `)}. No rush. You can also skip straight to the bill, which is one email.`}</p>${tw(Tx.links)}`,n)}function cw(e,t){let n=ew(`The whole menu`,`<h2>${Tx.name}</h2><p>${xC(Tx.summary)}</p>${tw(Tx.links)}<div class="menu" style="margin-top:1.4rem">${Object.entries(r5).filter(([e])=>Object.values(Ex).some(t=>t.room===e&&!t.hidden)).map(([e,t])=>`<section><h3>${xC(t.name)}<small>${xC(t.what)}</small></h3>${Object.entries(Ex).filter(([,t])=>t.room===e&&!t.hidden).map(([e,t])=>`<button class="row" data-w="${e}">${xC(t.name)}<span>${xC(t.role.split(`,`)[0])}</span></button>`).join(``)}<button class="walk" data-go="${e}">Go there</button></section>`).join(``)}</div>
  <div class="btns"><button class="btn" data-go="table">Go to the chef's table</button><a class="btn" href="flat.html">Open the flat version</a></div>`,{wide:!0,...t});n.querySelectorAll(`[data-w]`).forEach(e=>e.onclick=()=>aw(e.dataset.w,null,{close:t?.close})),n.querySelectorAll(`[data-go]`).forEach(t=>t.onclick=()=>{EC(),e.go(t.dataset.go)})}var lw=new URLSearchParams(location.search),uw=matchMedia(`(prefers-reduced-motion: reduce)`).matches,dw=matchMedia(`(pointer: coarse)`).matches,fw={};r4.forEach((e,t)=>(fw[e.family]||=[]).push(t)),fw.table=[a4(`photograph`),a4(`sludge-2`),a4(`truck-art`),a4(`watercolour`),a4(`riso`)];var pw={get(e,t){try{return JSON.parse(localStorage.getItem(`kitchen.`+e))??t}catch{return t}},set(e,t){try{localStorage.setItem(`kitchen.`+e,JSON.stringify(t))}catch{}}},mw=X(`view`),hw=(e,t,n)=>Math.min(n,Math.max(t,e)),gw=(e,t,n)=>(n=hw((n-e)/(t-e),0,1))*n*(3-2*n),_w=e=>Math.atan2(Math.sin(e),Math.cos(e)),vw=Object.entries(r5).filter(([,e])=>e.ingredient).map(([e])=>e),yw=[`cold`,`lab`,`cave`,`cinema`,`dock`,`market`,`dishpit`,`yard`,`pastry`,`spice`,`terrace`,`line`,`freeze`,`garden`,`office`,`staff`,`mise`,`tandoor`,`alley`,`table`],Z={x:-1.6,z:44.6,yaw:0,pitch:0,vx:0,vz:0},Q={here:`street`,key:`street`,walk:null,playing:!1,line:{},got:new Set(pw.get(`got`,[])),seen:new Set(pw.get(`seen`,[])),hover:null,step:0},$,bw,xw,Sw,Cw,ww,Tw,Ew=new g9,eT=new Map,tT=new th;function nT(e){if(eT.has(e))return eT.get(e).t;let t=document.createElement(`canvas`);t.width=t.height=4;let n=t.getContext(`2d`);n.fillStyle=`#cfc6b4`,n.fillRect(0,0,4,4);let r=new lr(t);return r.needsUpdate=!0,r.anisotropy=8,eT.set(e,{t:r,state:0}),r}function rT(e){let t=eT.get(e);t.state||(t.state=1,tT.load(`./img/t-${e}.webp`,e=>{t.t.dispose(),t.t.image=e.image,t.t.needsUpdate=!0,t.state=2},void 0,()=>{t.state=0}))}function iT(e){bw[e].load?.().catch(e=>console.warn(e));for(let{k:t}of bw[e].frames)rT(t)}var aT={maxTex:()=>$.r.capabilities.maxTextureSize,image:nT,pic:e=>{let t=nT(e);return rT(e),t},sfx:w5,say:vT,link:e=>{let t=Tx.links[e][1];t.startsWith(`mailto`)?location.href=t:window.open(t,`_blank`,`noopener`)},seen:e=>e.work&&Q.seen.has(e.workId||e.id),got:()=>Q.got,current:()=>o8.has(Q.key)?-1:$.u.uCur.value[r5[Q.key].n],styleOf:e=>l8(e)?.constructor.name||r5[e].style,go:e=>eE(e),menu:()=>{sT(`line`),cw(aT,{close:mT})},open(e,t){let n=mT;yT(),w5(`paper`),e===`about`?function(e){ew(`Staff file`,`<h2>${Tx.name}</h2><p class="role">Also cooks as ${Tx.alias}. ${Tx.place}.</p><p>${xC(Tx.summary)}</p><p>Two sides, one kitchen: software, research and paperwork on one, films, music, design and clothes on the other. Every room is drawn in its own art style.</p>${tw(Tx.links)}`,e)}({close:n}):e===`contact`?sw(Q.got,vw.length,{close:n}):(Q.seen.add(e),pw.set(`seen`,[...Q.seen]),sT(Ex[e].room),aw(e,t,{close:n,next:lT()&&(()=>{EC(),pT()}),after:uT()}),history.replaceState(null,``,`#`+e))},year(e){sT(`cave`),ow(e,e=>aT.open(e),{close:mT})},taste:e=>sT(e),only(e){return Q.only=Q.only===e?``:e,xT(),!!Q.only},chefNext:bT,resetStyles(){for(let e in i4)$.setStyle(r5[e].n,a4(i4[e]),e===Q.key?oT():null);xT()},season(e,t,n){e||=Q.key;let r=r5[e].n,i=fw[e]||fw.line,a=$.u.uCur.value[r];(n??=i[(i.indexOf(a)+1)%i.length])!==a&&($.setStyle(r,n,uw?null:t?{x:t[0],y:t[1],z:t[2]}:oT()),w5(`stamp`),e===`line`&&sT(`line`),gT(`${r4[n].name}: ${r4[n].note}`,3200),xT())},spray(e,t,n){let r=n.worldToLocal(t.clone()),{c:i,x:a}=e.userData,o=(r.x/7.2+.5)*i.width,s=(.5-r.y/3)*i.height,c=[`#ff4f8a`,`#2f7bd9`,`#f2b51d`,`#1f9a72`,`#e8432c`,`#7a3f9a`],l=[`BHAIDA`,`hire`,`yes`,`chilli`,`86 it`,`fresh`,`★`,`♥`,`behind!`,`oui`],u=Q.step++;a.save(),a.translate(o,s),a.rotate((Math.random()-.5)*.5),a.textAlign=`center`,a.font=`${90+Math.random()*90}px ${yb.spray}`,a.fillStyle=`#17131a`,a.fillText(l[u%l.length],6,7),a.fillStyle=c[u%c.length],a.fillText(l[u%l.length],0,0);for(let e=0;e<34;e++){let e=Math.random()*6.3,t=40+Math.random()*130;a.beginPath(),a.arc(Math.cos(e)*t,Math.sin(e)*t*.6,1+Math.random()*5,0,7),a.fill()}a.restore(),e.needsUpdate=!0,w5(`spray`)},paint(e,t,n){let{c:r,x:i}=e.userData,a=r.width;e.userData.on||(e.userData.on=1,i.fillStyle=`#f7ecd2`,i.fillRect(0,0,a,a)),i.save(),i.globalAlpha=.82,i.translate(a*(.15+Math.random()*.7),a*(.15+Math.random()*.7)),i.rotate(Math.random()*6.3);let o=a*(.26-t*.023);if(i.fillStyle=i.strokeStyle=n,i.lineWidth=5+(7-t)*3,i.beginPath(),t%4==0)for(let e=0;e<9;e++){let t=e/9*6.28,n=o*(.7+Math.random()*.6);i.lineTo(Math.cos(t)*n,Math.sin(t)*n)}else t%4==1?i.arc(0,0,o,0,3.6):t%4==2?(i.moveTo(-o*1.6,0),i.bezierCurveTo(-o,-o*2,o,o*2,o*1.6,0)):i.rect(-o,-o*.25,o*2,o*.5);t%4==2?i.stroke():i.fill(),i.globalAlpha=1,i.strokeStyle=`#141210`,i.lineWidth=3,i.stroke(),i.restore(),e.needsUpdate=!0,sT(`lab`)}},oT=()=>({x:Z.x,y:1.6,z:Z.z});function sT(e){!Q.got.has(e)&&r5[e].ingredient&&(Q.got.add(e),pw.set(`got`,[...Q.got]),w5(`ding`),bw.table.showPlate?.(Q.got),gT(Q.got.size===vw.length?`Plate full. The chef is waiting at the table.`:`On your plate: ${r5[e].ingredient}`,3600),xT())}var cT=e=>e.work&&!Q.seen.has(e.workId||e.id)&&(!Q.only||t5.find(e=>e[0]===Q.only)[3].includes(e.workId||e.id));function lT(){let e=yw.length,t=Math.max(0,yw.indexOf(Q.key));Q.only&&!yw.some(e=>bw?.[e].hots.some(cT))&&(Q.only=``,gT(`That is all of it. Everything else is back on the route.`));for(let n=0;n<e;n++){let r=yw[(t+n)%e],i=bw?.[r].hots.find(cT);if(i)return{k:r,h:i}}return null}var uT=()=>{let e=lT();return e?Ex[e.h.workId||e.h.id].name:`the bill`},dT=0,fT=()=>{clearTimeout(dT),dT=setTimeout(()=>{let e=yw.length,t=yw.indexOf(Q.key),n=[...Array(e)].map((n,r)=>yw[(t+1+r)%e]).find(e=>bw[e].hots.some(cT));n&&h8(n)},2500)};function pT(){let e=lT(),t=()=>{yT(),e?rE(e.h,e.h.at):aT.open(`contact`)};if((Q.met||=new Set).add(e?e.k:`table`),!e)return Q.key===`table`?t():eE(`table`,t);if(e.k===Q.key)return EC(),yT(),t();eE(e.k,()=>setTimeout(t,uw?0:350))}function mT(){history.replaceState(null,``,location.pathname+location.search)}var hT;function gT(e,t=5e3){X(`hint`).textContent=e,X(`hint`).style.opacity=1,clearTimeout(hT),hT=setTimeout(()=>X(`hint`).style.opacity=0,t)}var _T;function vT(e,t){if(X(`say`).innerHTML=``,X(`say`).append(e),t){let e=document.createElement(`small`);e.textContent=t,X(`say`).append(e)}X(`say`).hidden=!1,Sw&&(Sw.talk=Math.min(4,e.length*.05)),clearTimeout(_T),_T=setTimeout(yT,3200+e.length*70)}function yT(){X(`say`).hidden=!0,Q.chat&&l8(Q.key)?.constructor.chat&&(Ew.look=null,Ew.zoomT=1),Q.chat=!1}function bT(){let e=i5[Q.key],t=Q.line[Q.key]??0;Q.line[Q.key]=(t+1)%e.length,vT(e[t],t+1<e.length?`click for more`:``),Q.chat=Q.playing;let n=l8(Q.key)?.constructor.chat;n&&Q.playing&&(Ew.look=new U(n[0],n[1],n[2]),Ew.zoomT=n[3]),Q.key===`line`&&sT(`line`)}function xT(){fT(),X(`bTour`).textContent=`Next: `+uT();let e=r5[Q.key];document.body.dataset.room=Q.key,X(`where`).innerHTML=`<b>${e.name}</b><span>${e.what}</span><em>${e.style}</em><i>${vw.map(e=>`<u class="${Q.got.has(e)?`on`:``}" title="${r5[e].name}"></u>`).join(``)}</i>`,X(`where`).setAttribute(`aria-label`,`${e.name}. ${Q.got.size} of ${vw.length} stations tasted. Open your plate`)}function ST(){let e=(e,t=0)=>Z.x>=e[0]-t&&Z.x<=e[2]+t&&Z.z>=e[1]-t&&Z.z<=e[3]+t;for(let t in l7)if(e(l7[t]))return[t,null];for(let t in bS)if(e(bS[t][0],.2))return[t,bS[t][0]];return[Q.key,null]}function CT(e){Q.key=e,d8(e),mw.classList.toggle(`over`,!!l8(e)?.play?.under);let t=l8(e)?.ss||1;$.ss!==t&&($.ss=t,$.resize()),l8(e)?.play?.phys.tidy(),Ew.enter(e);let n=new Set(f9[e].fp||Q.hall?[e,...SS[e]]:[e]);Q.hall&&n.add(bS[e][1]);for(let e in bw)bw[e].g.visible=n.has(e),n.has(e)&&iT(e);$.rooms=[...n].map(e=>r5[e].n),$.u.uHere.value=r5[e].n,Sw.place(e,r5[e].n),function(e){b5=y5[e]||b5,p5&&(p5.gain.setTargetAtTime(b5[2],d5.currentTime,.6),p5.f.frequency.setTargetAtTime(b5[3],d5.currentTime,.6))}(e),xT(),Q.playing&&!Q.met?.has(e)&&((Q.met||=new Set).add(e),setTimeout(()=>Q.key===e&&!TC()&&bT(),700))}function wT(e,t,n,r,i=3){let a=xw.path(Z.x,Z.z,e,t);if(!a)return r?.();let o=0,s=a.slice(1).map((e,t)=>{let n=Math.hypot(e[0]-a[t][0],e[1]-a[t][1]);return o+=n,n});if(uw||o<.05)return[Z.x,Z.z]=a[a.length-1],n&&(Z.yaw=n[0],Z.pitch=n[1]??0),Q.walk=null,r?.();Q.walk={pts:a,seg:s,L:o,t:0,T:hw(o/7.5,.4,i),look:n,done:r,from:[Z.yaw,Z.pitch]}}function TT(){Ew.look&&(Ew.look=null,Ew.zoomT=1)}function ET(e,t){Q.cutting||(Q.cutting=!0,Q.walk=null,$.want=async()=>{$.want=null,await g8(mw,async()=>{await f8(e,$.r,bw[e],aT).catch(e=>console.error(e));let[t,n,r]=xS[e];Object.assign(Z,{x:t,z:n,yaw:r,pitch:0,vx:0,vz:0}),Q.snap=1,CT(e)},uw),Q.cutting=!1,t?.()})}function eE(e,t){if(TT(),EC(),yT(),w5(`whoosh`),e!==Q.key)return ET(e,t);let[n,r,i]=xS[e];wT(n,r,[i,0],t)}function tE(e,t){let[n,r,i,a]=l7[e.room]||l7[Q.key],{x:o,z:s}=e.at;if(e.face!==void 0)return e.face;if(e.room===`lab`||e.room===`table`)return 0;if(t.x<t.z*.5)return o<(n+i)/2?Math.PI/2:-Math.PI/2;if(t.z<t.x*.5)return s<(r+a)/2?0:Math.PI;let c=[[o-n,Math.PI/2],[i-o,-Math.PI/2],[s-r,0],[a-s,Math.PI]].sort((e,t)=>e[0]-t[0])[0];return c[0]<2.6?c[1]:Math.atan2(Z.x-o,Z.z-s)}function nE(e,t){let n=Math.hypot(e.at.x-Z.x,e.at.z-Z.z),r=e.box.getSize(new U),i=hw(Math.max(r.y,Math.max(r.x,r.z)*.55)*1.15+.7,1.7,4.4);if(n<i+1.1&&n>.9&&e.repeat)return f9[Q.key].shots&&(Ew.look=e.at.clone()),t();let a=null,o=1e9,s=tE(e,r),[c,,l]=iC[Q.key];for(let t of[1,1.5,2.1])for(let n=0;n<24;n++){let r=i*t,u=s+(n%2?1:-1)*Math.ceil(n/2)*.262,d=e.at.x+Math.sin(u)*r,f=e.at.z+Math.cos(u)*r;if(!xw.free(d,f)||!xw.clear([d,f],[d+(e.at.x-d)*.25,f+(e.at.z-f)*.25]))continue;let p=hw(((c-d)*(e.at.x-d)+(l-f)*(e.at.z-f))/(r*r),0,1),m=Math.hypot(d+(e.at.x-d)*p-c,f+(e.at.z-f)*p-l),h=n*.3+(t-1)*1.6+Math.hypot(d-Z.x,f-Z.z)*.04+(m<.75?3:0);h<o&&(o=h,a=[d,f])}a||=[Z.x,Z.z],!f9[Q.key].fp&&!Q.hall&&(Ew.face(s),Ew.look=e.at.clone(),Ew.hot=e,Ew.zoomT=hw(Math.max(r.y*1.9,r.x,r.z,1.5)/Math.max(f9[Q.key].H,f9[Q.key].W/$.cam.aspect),.22,.8));let u=Math.atan2(-(e.at.x-a[0]),-(e.at.z-a[1])),d=Math.atan2(e.at.y-1.6,Math.hypot(e.at.x-a[0],e.at.z-a[1]))*.8;wT(a[0],a[1],[u,d],t,1.7)}function rE(e,t){if(e.door||e.id===`chef`)return e.act();nE(e,()=>e.act(t))}var iE=new Set,aE={x:0,y:0};function oE(e,t){Q.cutting&&!$.want&&(Z.vx=Z.vz=0);let n=e=>iE.has(e),r=hw((n(`KeyD`)||n(`ArrowRight`)&&n(`ShiftLeft`)?1:0)-(n(`KeyA`)||n(`ArrowLeft`)&&n(`ShiftLeft`)?1:0)+aE.x,-1,1),i=hw((n(`KeyW`)||n(`ArrowUp`)?1:0)-(n(`KeyS`)||n(`ArrowDown`)?1:0)-aE.y,-1,1),a=Ew.out;if(!TC()&&Q.playing){let t=((n(`ArrowLeft`)||n(`KeyQ`)?1:0)-(n(`ArrowRight`)||n(`KeyC`)?1:0))*(n(`ShiftLeft`)?0:1.9)*e;a?Ew.drag(t,0):Z.yaw+=t}(r||i)&&!TC()&&Q.playing&&(Q.walk=null,TT()),Q.fall&&(Q.fall.t+=e)>1.5&&(Q.fall=null);let o=Q.fall&&Q.fall.t<1.3,s=Q.walk;if(o)Z.vx=Z.vz=0;else if(s){s.t+=e/s.T;let t=gw(0,1,s.t)*s.L,n=t,r=0;for(;r<s.seg.length-1&&n>s.seg[r];)n-=s.seg[r++];let i=s.seg[r]?hw(n/s.seg[r],0,1):1,a=s.pts[r],o=s.pts[r+1];Z.x=a[0]+(o[0]-a[0])*i,Z.z=a[1]+(o[1]-a[1])*i;let c=Math.atan2(-(o[0]-a[0]),-(o[1]-a[1])),l=0,u=s.look?gw(hw(1-3.4/s.L,0,.55),1,t/s.L):0;s.look&&(c+=_w(s.look[0]-c)*u,l=(s.look[1]??0)*u);let d=Math.min(1,e*(s.t>.85?13:6.5));Z.yaw+=_w(c-Z.yaw)*d,Z.pitch+=(l-Z.pitch)*d,s.t>=1&&(Q.walk=null,s.look&&(Z.yaw=s.look[0],Z.pitch=s.look[1]??0),s.done?.())}else if(Q.playing&&!TC()){let t=5.2*(n(`ShiftLeft`)?1.7:1)*(Q.load||1),o=Math.max(1,Math.hypot(r,i)),s=a?Ew.yaw:Z.yaw,c=Math.sin(s),l=Math.cos(s),u=(r*l-i*c)/o*t,d=(-r*c-i*l)/o*t,f=1-Math.exp(-e*11);Z.vx+=(u-Z.vx)*f,Z.vz+=(d-Z.vz)*f,Math.abs(Z.vx)+Math.abs(Z.vz)>.02&&xw.move(Z,Z.vx*e,Z.vz*e),a&&o&&(r||i)&&(Z.yaw+=_w(Math.atan2(-Z.vx,-Z.vz)-Z.yaw)*Math.min(1,e*12))}let[c,l]=ST();l&&!Q.cutting&&ET(Q.key===c?bS[c][1]:c),l&&(l=null,c=Q.key);let u=Q.hall;Q.hall=l,(c!==Q.key||u===null!=(l===null))&&CT(c);let d=0,f=l?72:wS[c]||72,p=innerWidth<innerHeight?f+12:f,m=0;if(l&&!uw){let e=l[2]-l[0]<3?(Z.z-l[1])/(l[3]-l[1]):(Z.x-l[0])/(l[2]-l[0]),n=Math.sin(hw(e,0,1)*Math.PI),r=gw(.06,.94,e)*Math.PI*2;(c===`cold`||c===`dock`)&&(d=r),c===`dishpit`&&(d=gw(0,.42,e)*(1-gw(.58,1,e))*Math.PI),c===`lab`&&(d=-n*Math.PI/2),c===`office`&&(p+=n*38),c===`pastry`&&(d=Math.sin(e*12)*.16*n,p+=n*16),c===`cinema`&&(d=Math.sin(t*9)*.012*n,m=Math.abs(Math.sin(Z.x*5))*.05*n),c===`table`&&(d=r,p+=n*22),c===`line`&&(p+=n*10)}let h=o?0:s?s.L/s.T:Math.hypot(Z.vx,Z.vz);Q.bob=(Q.bob||0)+h*e*1.75,h>1&&Math.floor(Q.bob/Math.PI)!==Q.foot&&(Q.foot=Math.floor(Q.bob/Math.PI),w5(`step`)),Q.fov=uw||!Q.fov?p:Q.fov+(p-Q.fov)*Math.min(1,e*8),f9[c].skew&&!l&&!uw&&(d=f9[c].skew*.35+Math.sin(t*.7)*.012);let g=$.cam,_=Q.intro===void 0?0:1-gw(0,1,Q.intro),v=Ew.step(e,Z,1.6+m+(uw?0:Math.abs(Math.sin(Q.bob))*Math.min(h,4)*.009),l,Q.fov,d,g.aspect,uw||Q.snap);Q.snap2=Q.snap,Q.snap=0,g.position.set(v.pos[0]-_*4.5,v.pos[1]+_*2.9,v.pos[2]+_*2.6),g.rotation.set(v.pitch-_*.06,v.yaw-_*.3,v.roll,`YXZ`),g.fov=v.fov,g.near=v.near,g.far=v.far,g.updateProjectionMatrix(),g.updateMatrixWorld(),d4.uOff.value=v.off,Ew.clip.forEach((e,t)=>d4.uClip.value[t].set(...e)),Q.sp=h;let y=l8(c),b=Q.snap2;if(Q.snap2=0,y?.camera){let n=f9[c];y.camera(g,Z,e,{look:Ew.look,zoom:Ew.zoom,S:Q,view:Ew,drag:{x:Ew.yaw-n.yaw,y:Ew.pitch-n.pitch},snap:b,aspect:g.aspect,t}),d4.uOff.value=Ew.off=0,n.live&&(Ew.off=0)}Cw.update(t,e,Z,h,r5[c].n,v.k>.55&&!(Ew.look&&!f9[c].top));let x=f9[c].bars&&!l?Math.min(.13,Math.max(0,(1-g.aspect/2.2)/2)*.8):0;$.f.uBars.value+=(x-$.f.uBars.value)*Math.min(1,e*4);let[S,C,w]=iC[c];d4.uWho.value[0].set(S,C,w,+!!bw[c].photo),d4.uWho.value[1].set(Z.x,0,Z.z,bw[c].photo&&v.k>.55?1:0)}var sE=new pg,cE=new H,lE=new U,uE={id:`chef`,label:`Talk to Bhaida`,box:new pa,at:new U,act:bT},dE=()=>[...bw[Q.key].hots,...Q.hall?bw[bS[Q.key][1]].hots:[],uE];function fE(e,t){cE.set(e/innerWidth*2-1,1-t/innerHeight*2),sE.setFromCamera(cE,$.cam);let n=null,r=1e9,i;for(let e of dE()){let t=sE.ray.intersectBox(e.box,lE);if(!t)continue;let a=e.box.containsPoint($.cam.position)?0:Math.max(0,t.distanceTo($.cam.position)-Ew.off);if(!Ew.out&&a>(e.door?24:17))continue;let o=e.box.getSize(new U).length();a+=o*.12,e.door&&(a+=.8),a<r&&(r=a,n=e,i=t.clone())}return n&&{h:n,pt:i}}function pE(e,t,n){if(e!==Q.hover&&(Q.hover=e,mw.classList.toggle(`hot`,!!e),X(`label`).classList.toggle(`on`,!!e),e&&(X(`label`).textContent=e.label)),e){let e=X(`label`),r=e.offsetWidth;e.style.transform=`translate(${hw(t+16,6,innerWidth-r-6)}px,${hw(n-40,6,innerHeight-40)}px)`}}function mE(){let e=null,t=null,n=(e,t)=>{let n=l8(Q.key),r=n?.play?.phys;if(!r||TC()||Q.cutting)return null;cE.set(e/innerWidth*2-1,1-t/innerHeight*2),sE.setFromCamera(cE,$.cam);let i=r.hit(sE.ray);return i&&{L:r,h:i,st:n}};mw.addEventListener(`pointerdown`,t=>{!e&&Q.playing&&(mw.setPointerCapture(t.pointerId),e={id:t.pointerId,x:t.clientX,y:t.clientY,m:0,toss:n(t.clientX,t.clientY)},mw.focus({preventScroll:!0}))}),mw.addEventListener(`pointermove`,t=>{if(e&&t.pointerId===e.id){let n=t.clientX-e.x,r=t.clientY-e.y;if(e.m+=Math.abs(n)+Math.abs(r),e.x=t.clientX,e.y=t.clientY,e.toss){if(e.m>7){let{L:n,h:r,st:i}=e.toss;cE.set(t.clientX/innerWidth*2-1,1-t.clientY/innerHeight*2),sE.setFromCamera(cE,$.cam),e.held||(e.held=1,n.grab(r,sE.ray,i.flat),mw.classList.add(`held`),pE(null)),n.drag(sE.ray)}}else if(e.m>7){Q.walk&&Q.walk.look&&!Q.walk.done&&(Q.walk.look=null);let e=dw?.0052:.0036;Ew.out?(TT(),Ew.touched=performance.now(),Ew.drag(-n*e*1.2,-r*e*.8)):(Z.yaw+=n*e,Z.pitch=hw(Z.pitch+r*e,-1.1,1.1)),mw.classList.add(`drag`),pE(null)}}else Q.playing&&t.pointerType!==`touch`&&(Q.mx=t.clientX,Q.my=t.clientY)});let r=t=>{if(!e||t.pointerId!==e.id)return;let n=e.m<=7&&t.type===`pointerup`,r=e.toss;if(e.held){r.L.drop(),e=null,mw.classList.remove(`held`);return}if(e=null,mw.classList.remove(`drag`),!n||TC())return;let i=fE(t.clientX,t.clientY);if(r&&!(i&&(i.h===r.h.o.hot||(i.h.id===`chef`||i.h.work)&&i.pt.distanceTo($.cam.position)<r.h.t))){r.L.kick(r.h.o,Z,1),E5(r.h.o.q.snd,.8,r.h.o.q.mass);return}if(i)return yT(),r&&i.h===r.h.o.hot&&r.L.kick(r.h.o,Z,.3),rE(i.h,i.pt);let a=sE.ray.intersectPlane(new rs(new U(0,1,0),0),lE);a&&Math.hypot(a.x-Z.x,a.z-Z.z)<40&&xw.nearest(a.x,a.z)&&(Tw.position.set(a.x,.03,a.z),Tw.userData.t=1,TT(),wT(a.x,a.z,null))};mw.addEventListener(`pointerup`,r),mw.addEventListener(`pointercancel`,r),mw.addEventListener(`pointerleave`,()=>{Q.mx=null,pE(null)}),addEventListener(`keydown`,e=>{if(!(e.ctrlKey||e.metaKey||e.altKey)){if(e.key===`Escape`){if(X(`zoom`))return X(`zoom`).click();EC(),yT()}else if(TC()){if(e.key===`Tab`){let t=[...X(`panel`).querySelectorAll(`button,a,iframe`)];if(!t.length)return;e.shiftKey&&(document.activeElement===t[0]||document.activeElement===X(`panel`))?(e.preventDefault(),t.at(-1).focus()):!e.shiftKey&&document.activeElement===t.at(-1)&&(e.preventDefault(),t[0].focus())}}else if(Q.playing&&!e.target.closest?.(`button`)){if(e.code===`KeyM`)return aT.menu();if(e.code===`KeyN`)return pT();if(e.code===`KeyE`||e.code===`Enter`){let e=Q.hover?{h:Q.hover,pt:Q.hover.at.clone()}:fE(innerWidth/2,innerHeight/2);e&&rE(e.h,e.pt)}else/^(Key[WASDQC]|Arrow|Shift)/.test(e.code)&&(iE.add(e.code),e.code.startsWith(`Arrow`)&&e.preventDefault())}}}),mw.addEventListener(`wheel`,e=>{Ew.out&&!TC()&&(e.preventDefault(),Ew.zoomT=hw(Ew.zoomT*Math.exp(e.deltaY*.0012),.25,1.6))},{passive:!1}),addEventListener(`keyup`,e=>iE.delete(e.code)),addEventListener(`blur`,()=>iE.clear());let i=X(`stick`),a=i.firstElementChild,o=e=>{let t=i.getBoundingClientRect(),n=(e.clientX-t.left-t.width/2)/44,r=(e.clientY-t.top-t.height/2)/44,o=Math.hypot(n,r);o>1&&(n/=o,r/=o),aE.x=n,aE.y=r,a.style.transform=`translate(${n*34}px,${r*34}px)`};i.addEventListener(`pointerdown`,e=>{t=e.pointerId,i.setPointerCapture(t),o(e)}),i.addEventListener(`pointermove`,e=>e.pointerId===t&&o(e));for(let e of[`pointerup`,`pointercancel`])i.addEventListener(e,()=>{t=null,aE.x=aE.y=0,a.style.transform=``});X(`say`).onclick=()=>{yT(),(Q.line[Q.key]??0)>0&&bT()},X(`shade`).onclick=EC,X(`bMenu`).onclick=aT.menu,X(`where`).onclick=()=>aT.open(`contact`),X(`bSound`).onclick=()=>{let e=_5();X(`bSound`).textContent=`Sound: `+(e?`on`:`off`),X(`bSound`).setAttribute(`aria-pressed`,e)},X(`bTour`).onclick=pT,addEventListener(`resize`,()=>$.resize()),X(`enter`).onclick=()=>hE()}function hE(e){X(`intro`).classList.add(`gone`),setTimeout(()=>X(`intro`).hidden=!0,650),X(`hud`).hidden=!1,dw&&(X(`stick`).hidden=!1),Q.playing=!0,Q.soundSet||(Q.soundSet=1,_5(!0),X(`bSound`).textContent=`Sound: on`,X(`bSound`).setAttribute(`aria-pressed`,!0)),mw.focus({preventScroll:!0}),e||(Q.met=new Set([Q.key]),setTimeout(()=>!TC()&&bT(),900),gT(dw?`Yellow marks show what you can touch. Tap the alley sign to go round the back.`:`Yellow marks show what you can touch. Click the alley sign to go round the back.`,9e3))}var gE=0,_E=0,vE=0;function yE(e){requestAnimationFrame(yE);let t=(e-gE)/1e3;if(gE=e,document.hidden)return;let n=Math.min(t,.05),r=d4.uTime.value=Q.freeze??(uw?0:e/1e3);Q.intro!==void 0&&Q.playing&&(Q.intro=Math.min(1,Q.intro+n/(uw?.01:2.4))),oE(n,r);let i=bw[Q.key];for(let e in bw)if(bw[e].g.visible)for(let t of bw[e].ticks)t(r,n);Sw.update(r,n,Z,uw);let[a,o,s]=iC[Q.key];uE.at.set(a,o+1.5,s),uE.box.setFromCenterAndSize(uE.at,lE.set(.8,1.5,.8));let c=d4.uLights.value;for(let e=0;e<6;e++){let t=i.lights[e];t?c[e].set(t[0],t[1],t[2],t[3]*(1+.06*Math.sin(r*9+e*3))):c[e].set(0,-99,0,0)}bE(r),Tw.userData.t=Math.max(0,(Tw.userData.t||0)-n*1.6),Tw.scale.setScalar(Tw.userData.t?.25+(1-Tw.userData.t)*.3:1e-4),Q.playing&&Q.mx!=null&&!TC()&&!dw&&vE%3==0&&!mw.classList.contains(`drag`)&&pE(fE(Q.mx,Q.my)?.h||null,Q.mx,Q.my),TC()&&pE(null);let l=l8(Q.key);x8(o8.has(Q.key)?Q.key:null,o8.has(Q.key)?bw[Q.key].hots:[],$.cam,aT.seen,Q.hover,o8.has(Q.key)&&Q.playing&&!TC()),l?.play&&l.play.step(n,Z,Q),l&&l.frame($.cam,r,n,{p:Z,S:Q,speed:Q.sp||0,talk:Sw.talk,still:uw,hover:Q.hover,got:Q.got}),l?.play?.under?$.over(l.play.under,l.play.scene,Z,l.sun,sS):l?.look?$.live(l,$.cam,Z):o8.has(Q.key)||$.render(n,Z,CS[Q.key]),$.want&&$.want(),vE++,!lw.has(`q`)&&vE>30&&t<.2&&(_E=_E*.96+t*.04)>.027&&$.scale>.5&&($.scale*=.84,$.resize(),_E=.012,vE=0)}function bE(e){let t=bw[Q.key].photo?[]:bw[Q.key].steam||[],n=bE.d||=new gi;for(let r=0;r<36;r++){let i=t[r%Math.max(1,t.length)],a=(e*.22+r*.137)%1;i?(n.position.set(i[0]+Math.sin(r*9+a*3)*.16*(1+a),i[1]+a*1.5,i[2]+Math.cos(r*5+a*2)*.14),n.scale.setScalar(Math.sin(a*Math.PI)*(.035+.085*a)+1e-4)):n.scale.setScalar(1e-4),n.updateMatrix(),ww.setMatrixAt(r,n.matrix)}ww.instanceMatrix.needsUpdate=!0,ww.material.uniforms.uRoom.value=r5[Q.key].n}function xE(){document.body.dataset.ready=`flat`,location.replace(`flat.html`)}(async function(){mE();try{$=new C4(mw)}catch(e){return console.warn(e),xE()}+lw.get(`q`)&&($.scale=+lw.get(`q`),$.resize()),await Promise.all([hb(`./props.glb`),hb(`./people.glb`),...[`600 40px "Hanken Grotesk"`,`800 40px "Bricolage Grotesque"`,`900 40px "Zen Kaku Gothic New"`,`400 40px "Rubik Wet Paint"`,`700 40px "Barlow Condensed"`].map(e=>document.fonts.load(e,`Aa`))]),bC(),bw=ES($.scene,aT),xw=new fC(Object.values(bw).flatMap(e=>e.walks),Object.values(bw).flatMap(e=>e.blocks),void 0),Sw=new sC($.scene),Cw=new oC($.scene),ww=new tl(new rp(1,9,7),g4({color:`#fbfaf4`,unlit:.55}),36),ww.frustumCulled=!1,$.scene.add(ww),(Tw=new nc(new ip(1,.12,6,28).rotateX(Math.PI/2),g4({color:`#ffe14a`,emit:.6}))).scale.setScalar(1e-4),$.scene.add(Tw),bw.table.showPlate?.(Q.got);let e=a4(lw.get(`style`));for(let t in i4)$.setStyle(r5[t].n,e>=0?e:a4(i4[t]));let t=location.hash.slice(1),n=Ex[t]?.room||r5[lw.get(`room`)]&&lw.get(`room`);Q.intro=+!!n,n&&([Z.x,Z.z,Z.yaw]=xS[n]),await f8(n||`street`,$.r,bw[n||`street`],aT),CT(n||`street`),Q.snap=1,window.kitchen={use:rE,stage:l8,p:Z,S:Q,P:$,world:bw,nav:xw,api:aT,chef:Sw,view:Ew,STYLES:r4,async tp(e){await f8(e,$.r,bw[e],aT),Q.walk=null,Q.snap=1,[Z.x,Z.z,Z.yaw]=xS[e],Z.pitch=0}};let r=$.u.uCur.value,i=[...new Set(Object.keys(i4).map(e=>r[r5[e].n]))];o8.has(Q.key)||await $.warm([r[r5[Q.key].n]],!0),setTimeout(async()=>{for(let e of i)await $.warm([e])},1500),requestAnimationFrame(e=>{gE=e,yE(e),requestAnimationFrame(()=>{let e=X(`enter`);e.disabled=!1,e.textContent=`Walk in`,document.body.dataset.ready=1,(n||lw.has(`skip`))&&(hE(!0),t&&Ex[t]&&aT.open(t))})}),mw.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),location.reload()})})().catch(e=>{console.error(e),xE()});export{U as $,Su as A,wf as B,tb as C,So as D,ao as E,bt as F,ep as G,G as H,wr as I,tp as J,bn as K,xf as L,K as M,du as N,ru as O,uu as P,H as Q,q as R,bb as S,su as T,o as U,tl as V,Ef as W,ip as X,rp as Y,ap as Z,Ex as _,w9 as a,fx as b,T9 as c,l9 as d,ur as et,C7 as f,p7 as g,f7 as h,E9 as i,lu as j,cu as k,C9 as l,d7 as m,oS as n,S9 as o,y7 as p,ld as q,x9 as r,b9 as s,mS as t,f9 as u,Cx as v,g4 as w,pb as x,px as y,_i as z};