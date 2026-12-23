var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var n=`attached`,r=1e3,i=1001,a=1002,o=1003,s=1004,c=1005,l=1006,u=1007,d=1008,f=1009,p=1010,m=1011,h=1012,g=1013,_=1014,v=1015,y=1016,b=1017,x=1018,S=1020,C=35902,w=35899,T=1021,E=1022,D=1023,O=1026,k=1027,A=1028,ee=1029,te=1030,ne=1031,j=1033,re=33776,M=33777,ie=33778,ae=33779,oe=35840,se=35841,ce=35842,le=35843,ue=36196,de=37492,fe=37496,pe=37488,me=37489,he=37490,ge=37491,_e=37808,ve=37809,ye=37810,be=37811,xe=37812,Se=37813,Ce=37814,we=37815,Te=37816,Ee=37817,et=37818,tt=37819,nt=37820,rt=37821,it=36492,at=36494,ot=36495,st=36283,ct=36284,lt=36285,N=36286,ut=2300,dt=2301,ft=2302,P=2303,pt=2400,F=2401,mt=2402,ht=2500,gt=3200,_t=`srgb`,vt=`srgb-linear`,yt=`linear`,bt=`srgb`,xt=7680,St=35044,Ct=`300 es`,wt=2e3;function Tt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Et(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function en(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function tn(){let e=en(`canvas`);return e.style.display=`block`,e}var nn={};function rn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function an(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function I(...e){e=an(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function L(...e){e=an(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function on(...e){let t=e.join(` `);t in nn||(nn[t]=!0,I(...e))}function sn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var cn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ln=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},un=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),dn=1234567,fn=Math.PI/180,pn=180/Math.PI;function mn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(un[e&255]+un[e>>8&255]+un[e>>16&255]+un[e>>24&255]+`-`+un[t&255]+un[t>>8&255]+`-`+un[t>>16&15|64]+un[t>>24&255]+`-`+un[n&63|128]+un[n>>8&255]+`-`+un[n>>16&255]+un[n>>24&255]+un[r&255]+un[r>>8&255]+un[r>>16&255]+un[r>>24&255]).toLowerCase()}function R(e,t,n){return Math.max(t,Math.min(n,e))}function hn(e,t){return(e%t+t)%t}function gn(e,t,n){return(1-n)*e+n*t}function _n(e){return 2**Math.floor(Math.log2(e))}function vn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function yn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=vn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function bn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=vn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var xn={DEG2RAD:fn,RAD2DEG:pn,generateUUID:mn,clamp:R,euclideanModulo:hn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:gn,damp:function(e,t,n,r){return gn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(hn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(dn=e);let t=dn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*fn},radToDeg:function(e){return e*pn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:_n,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:I(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:bn,denormalize:yn},z=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(R(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:I(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(R(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this.z=R(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this.z=R(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Cn.copy(this).projectOnVector(e),this.sub(Cn)}reflect(e){return this.sub(Cn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(R(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cn=new B,wn=new Sn,V=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return on(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Tn.makeScale(e,t)),this}rotate(e){return on(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Tn.makeRotation(-e)),this}translate(e,t){return on(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Tn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Tn=new V,En=new V().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),er=new V().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),tr=function(){let e={enabled:!0,workingColorSpace:vt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=nr(e.r),e.g=nr(e.g),e.b=nr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=rr(e.r),e.g=rr(e.g),e.b=rr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?yt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[vt]:{primaries:t,whitePoint:r,transfer:yt,toXYZ:En,fromXYZ:er,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:t,whitePoint:r,transfer:bt,toXYZ:En,fromXYZ:er,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}}),e}();function nr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function rr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ir,ar=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ir===void 0&&(ir=en(`canvas`)),ir.width=e.width,ir.height=e.height;let t=ir.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ir}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=en(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=nr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(nr(t[e]/255)*255):t[e]=nr(t[e]);return{data:t,width:e.width,height:e.height}}return I(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},or=0,sr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:or++}),this.uuid=mn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(cr(r[t].image)):e.push(cr(r[t]))}else e=cr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function cr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ar.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(I(`Texture: Unable to serialize Texture.`),{})}var lr=0,ur=new B,dr=class e extends ln{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=i,a=i,o=l,s=d,c=D,u=f,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lr++}),this.uuid=mn(),this.name=``,this.source=new sr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=o,this.minFilter=s,this.anisotropy=p,this.format=c,this.internalFormat=null,this.type=u,this.offset=new z(0,0),this.repeat=new z(1,1),this.center=new z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new V,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ur).x}get height(){return this.source.getSize(ur).y}get depth(){return this.source.getSize(ur).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){I(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case r:e.x-=Math.floor(e.x);break;case i:e.x=e.x<0?0:1;break;case a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case r:e.y-=Math.floor(e.y);break;case i:e.y=e.y<0?0:1;break;case a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dr.DEFAULT_IMAGE=null,dr.DEFAULT_MAPPING=300,dr.DEFAULT_ANISOTROPY=1;var fr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=R(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this.z=R(this.z,e.z,t.z),this.w=R(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this.z=R(this.z,e,t),this.w=R(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pr=class extends ln{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:l,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new fr(0,0,e,t),this.scissorTest=!1,this.viewport=new fr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new dr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:l,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new sr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},mr=class extends pr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},hr=class extends dr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=o,this.minFilter=o,this.wrapR=i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},gr=class extends dr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=o,this.minFilter=o,this.wrapR=i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},H=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/_r.setFromMatrixColumn(e,0).length(),i=1/_r.setFromMatrixColumn(e,1).length(),a=1/_r.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yr,e,br)}lookAt(e,t,n){let r=this.elements;return Cr.subVectors(e,t),Cr.lengthSq()===0&&(Cr.z=1),Cr.normalize(),xr.crossVectors(n,Cr),xr.lengthSq()===0&&(Math.abs(n.z)===1?Cr.x+=1e-4:Cr.z+=1e-4,Cr.normalize(),xr.crossVectors(n,Cr)),xr.normalize(),Sr.crossVectors(Cr,xr),r[0]=xr.x,r[4]=Sr.x,r[8]=Cr.x,r[1]=xr.y,r[5]=Sr.y,r[9]=Cr.y,r[2]=xr.z,r[6]=Sr.z,r[10]=Cr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],te=r[14],ne=r[3],j=r[7],re=r[11],M=r[15];return i[0]=a*x+o*T+s*k+c*ne,i[4]=a*S+o*E+s*A+c*j,i[8]=a*C+o*D+s*ee+c*re,i[12]=a*w+o*O+s*te+c*M,i[1]=l*x+u*T+d*k+f*ne,i[5]=l*S+u*E+d*A+f*j,i[9]=l*C+u*D+d*ee+f*re,i[13]=l*w+u*O+d*te+f*M,i[2]=p*x+m*T+h*k+g*ne,i[6]=p*S+m*E+h*A+g*j,i[10]=p*C+m*D+h*ee+g*re,i[14]=p*w+m*O+h*te+g*M,i[3]=_*x+v*T+y*k+b*ne,i[7]=_*S+v*E+y*A+b*j,i[11]=_*C+v*D+y*ee+b*re,i[15]=_*w+v*O+y*te+b*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=_r.set(r[0],r[1],r[2]).length(),o=_r.set(r[4],r[5],r[6]).length(),s=_r.set(r[8],r[9],r[10]).length();i<0&&(a=-a),vr.copy(this);let c=1/a,l=1/o,u=1/s;return vr.elements[0]*=c,vr.elements[1]*=c,vr.elements[2]*=c,vr.elements[4]*=l,vr.elements[5]*=l,vr.elements[6]*=l,vr.elements[8]*=u,vr.elements[9]*=u,vr.elements[10]*=u,t.setFromRotationMatrix(vr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=wt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=wt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_r=new B,vr=new H,yr=new B(0,0,0),br=new B(1,1,1),xr=new B,Sr=new B,Cr=new B,wr=new H,Tr=new Sn,Er=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(R(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-R(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(R(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-R(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(R(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-R(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:I(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tr.setFromEuler(this),this.setFromQuaternion(Tr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Er.DEFAULT_ORDER=`XYZ`;var ei=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ti=0,ni=new B,ri=new Sn,ii=new H,ai=new B,oi=new B,si=new B,ci=new Sn,li=new B(1,0,0),ui=new B(0,1,0),di=new B(0,0,1),fi={type:`added`},pi={type:`removed`},mi={type:`childadded`,child:null},hi={type:`childremoved`,child:null},gi=!0,_i=!0,vi=class e extends ln{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ti++}),this.uuid=mn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new Er,r=new Sn,i=new B(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new H},normalMatrix:{value:new V}}),this.matrix=new H,this.matrixWorld=new H,this.matrixAutoUpdate=gi,this.matrixWorldAutoUpdate=_i,this.matrixWorldNeedsUpdate=!1,this.layers=new ei,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ri.setFromAxisAngle(e,t),this.quaternion.multiply(ri),this}rotateOnWorldAxis(e,t){return ri.setFromAxisAngle(e,t),this.quaternion.premultiply(ri),this}rotateX(e){return this.rotateOnAxis(li,e)}rotateY(e){return this.rotateOnAxis(ui,e)}rotateZ(e){return this.rotateOnAxis(di,e)}translateOnAxis(e,t){return ni.copy(e).applyQuaternion(this.quaternion),this.position.add(ni.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(li,e)}translateY(e){return this.translateOnAxis(ui,e)}translateZ(e){return this.translateOnAxis(di,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ai.copy(e):ai.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),oi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(oi,ai,this.up):ii.lookAt(ai,oi,this.up),this.quaternion.setFromRotationMatrix(ii),r&&(ii.extractRotation(r.matrixWorld),ri.setFromRotationMatrix(ii),this.quaternion.premultiply(ri.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(L(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(fi),mi.child=e,this.dispatchEvent(mi),mi.child=null):L(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pi),hi.child=e,this.dispatchEvent(hi),hi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(fi),mi.child=e,this.dispatchEvent(mi),mi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oi,e,si),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oi,ci,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return on(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),gi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){on(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),gi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return on(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),_i}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){on(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),_i=e}};vi.DEFAULT_UP=new B(0,1,0);var yi=class extends vi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},bi={type:`move`},xi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new yi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Si={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Ci={h:0,s:0,l:0},wi={h:0,s:0,l:0};function Ti(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tr.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=tr.workingColorSpace){return this.r=e,this.g=t,this.b=n,tr.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=tr.workingColorSpace){if(e=hn(e,1),t=R(t,0,1),n=R(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Ti(i,r,e+1/3),this.g=Ti(i,r,e),this.b=Ti(i,r,e-1/3)}return tr.colorSpaceToWorking(this,r),this}setStyle(e,t=_t){function n(t){t!==void 0&&parseFloat(t)<1&&I(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:I(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);I(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let n=Si[e.toLowerCase()];return n===void 0?I(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}copyLinearToSRGB(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return tr.workingToColorSpace(Ei.copy(this),e),Math.round(R(Ei.r*255,0,255))*65536+Math.round(R(Ei.g*255,0,255))*256+Math.round(R(Ei.b*255,0,255))}getHexString(e=_t){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tr.workingColorSpace){tr.workingToColorSpace(Ei.copy(this),t);let n=Ei.r,r=Ei.g,i=Ei.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=tr.workingColorSpace){return tr.workingToColorSpace(Ei.copy(this),t),e.r=Ei.r,e.g=Ei.g,e.b=Ei.b,e}getStyle(e=_t){tr.workingToColorSpace(Ei.copy(this),e);let t=Ei.r,n=Ei.g,r=Ei.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(wi),Ci.s===0&&(Ci.h=wi.h),wi.s===0&&(wi.h=Ci.h);let n=gn(Ci.h,wi.h,t),r=gn(Ci.s,wi.s,t),i=gn(Ci.l,wi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ei=new U;U.NAMES=Si;var ea=class extends vi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Er,this.environmentIntensity=1,this.environmentRotation=new Er,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ta=new B,na=new B,ra=new B,ia=new B,aa=new B,oa=new B,sa=new B,ca=new B,la=new B,ua=new B,da=new fr,fa=new fr,pa=new fr,ma=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ta.subVectors(e,t),r.cross(ta);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ta.subVectors(r,t),na.subVectors(n,t),ra.subVectors(e,t);let a=ta.dot(ta),o=ta.dot(na),s=ta.dot(ra),c=na.dot(na),l=na.dot(ra),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ia)!==null&&ia.x>=0&&ia.y>=0&&ia.x+ia.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ia)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ia.x),s.addScaledVector(a,ia.y),s.addScaledVector(o,ia.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return da.setScalar(0),fa.setScalar(0),pa.setScalar(0),da.fromBufferAttribute(e,t),fa.fromBufferAttribute(e,n),pa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(da,i.x),a.addScaledVector(fa,i.y),a.addScaledVector(pa,i.z),a}static isFrontFacing(e,t,n,r){return ta.subVectors(n,t),na.subVectors(e,t),ta.cross(na).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ta.subVectors(this.c,this.b),na.subVectors(this.a,this.b),ta.cross(na).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;aa.subVectors(r,n),oa.subVectors(i,n),ca.subVectors(e,n);let s=aa.dot(ca),c=oa.dot(ca);if(s<=0&&c<=0)return t.copy(n);la.subVectors(e,r);let l=aa.dot(la),u=oa.dot(la);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(aa,a);ua.subVectors(e,i);let f=aa.dot(ua),p=oa.dot(ua);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(oa,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return sa.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(sa,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(aa,a).addScaledVector(oa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ha=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_a.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_a.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_a.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,_a):_a.fromBufferAttribute(r,t),_a.applyMatrix4(e.matrixWorld),this.expandByPoint(_a);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),va.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),va.copy(e.boundingBox)),va.applyMatrix4(e.matrixWorld),this.union(va)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,_a),_a.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ta),Ea.subVectors(this.max,Ta),ya.subVectors(e.a,Ta),ba.subVectors(e.b,Ta),xa.subVectors(e.c,Ta),!ro(no,ya,ba,xa,Ea)))return!1;Sa.subVectors(ba,ya),Ca.subVectors(xa,ba),wa.subVectors(ya,xa);let t=[0,-Sa.z,Sa.y,0,-Ca.z,Ca.y,0,-wa.z,wa.y,Sa.z,0,-Sa.x,Ca.z,0,-Ca.x,wa.z,0,-wa.x,-Sa.y,Sa.x,0,-Ca.y,Ca.x,0,-wa.y,wa.x,0];return ro(t,ya,ba,xa,Ea)?(eo.crossVectors(Sa,Ca),t=[eo.x,eo.y,eo.z],ro(t,ya,ba,xa,Ea)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_a).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_a).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ga[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ga[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ga[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ga[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ga[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ga[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ga[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ga[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ga)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ga=[new B,new B,new B,new B,new B,new B,new B,new B],_a=new B,va=new ha,ya=new B,ba=new B,xa=new B,Sa=new B,Ca=new B,wa=new B,Ta=new B,Ea=new B,eo=new B,to=new B,no=[1,0,0,0,1,0,0,0,1];function ro(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){to.fromArray(e,a);let o=i.x*Math.abs(to.x)+i.y*Math.abs(to.y)+i.z*Math.abs(to.z),s=t.dot(to),c=n.dot(to),l=r.dot(to);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var io=new B,ao=new z,oo=0,so=class extends ln{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:oo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=St,this.updateRanges=[],this.gpuType=v,this.version=0,this._normalizationScale=e===void 0?void 0:vn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyMatrix3(e),this.setXY(t,ao.x,ao.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.applyMatrix3(e),this.setXYZ(t,io.x,io.y,io.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.applyMatrix4(e),this.setXYZ(t,io.x,io.y,io.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.applyNormalMatrix(e),this.setXYZ(t,io.x,io.y,io.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.transformDirection(e),this.setXYZ(t,io.x,io.y,io.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?yn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?bn(e,this.array):Math.round(e*t)}},co=class extends so{constructor(e,t,n){super(new Uint16Array(e),t,n)}},lo=class extends so{constructor(e,t,n){super(new Uint32Array(e),t,n)}},uo=class extends so{constructor(e,t,n){super(new Float32Array(e),t,n)}},fo=new ha,po=new B,mo=new B,ho=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?fo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;po.subVectors(e,this.center);let t=po.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(po,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(po.copy(e.center).add(mo)),this.expandByPoint(po.copy(e.center).sub(mo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},go=0,_o=new H,vo=new vi,yo=new B,bo=new ha,xo=new ha,So=new B,Co=new B,wo=new B,To=class e extends ln{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:go++}),this.uuid=mn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Tt(e)?lo:co)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new V().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _o.makeRotationFromQuaternion(e),this.applyMatrix4(_o),this}rotateX(e){return _o.makeRotationX(e),this.applyMatrix4(_o),this}rotateY(e){return _o.makeRotationY(e),this.applyMatrix4(_o),this}rotateZ(e){return _o.makeRotationZ(e),this.applyMatrix4(_o),this}translate(e,t,n){return _o.makeTranslation(e,t,n),this.applyMatrix4(_o),this}scale(e,t,n){return _o.makeScale(e,t,n),this.applyMatrix4(_o),this}lookAt(e){return vo.lookAt(e),vo.updateMatrix(),this.applyMatrix4(vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yo).negate(),this.translate(yo.x,yo.y,yo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new uo(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&I(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ha);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];bo.setFromBufferAttribute(n),this.morphTargetsRelative?(Co.addVectors(this.boundingBox.min,bo.min),wo.addVectors(this.boundingBox.max,bo.max),this.boundingBox.expandByPoint(Co),this.boundingBox.expandByPoint(wo)):(this.boundingBox.expandByPoint(bo.min),this.boundingBox.expandByPoint(bo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&L(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ho);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(bo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];xo.setFromBufferAttribute(n),this.morphTargetsRelative?(Co.addVectors(bo.min,xo.min),wo.addVectors(bo.max,xo.max),bo.expandByPoint(Co),bo.expandByPoint(wo)):(bo.expandByPoint(xo.min),bo.expandByPoint(xo.max))}bo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)So.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(So));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)So.fromBufferAttribute(a,t),o&&(yo.fromBufferAttribute(e,t),So.add(yo)),r=Math.max(r,n.distanceToSquared(So))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&L(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){L(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new so(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let l=new B,u=new B,d=new B,f=new z,p=new z,m=new z,h=new B,g=new B;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new B,b=new B,x=new B,S=new B;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new so(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)So.fromBufferAttribute(e,t),So.normalize(),e.setXYZ(t,So.x,So.y,So.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new so(a,r,i)}if(this.index===null)return I(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Eo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=St,this.updateRanges=[],this.version=0,this.uuid=mn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=es(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=es(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function es(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=mn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var ts=new B,ns=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:vn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ts.fromBufferAttribute(this,t),ts.applyMatrix4(e),this.setXYZ(t,ts.x,ts.y,ts.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ts.fromBufferAttribute(this,t),ts.applyNormalMatrix(e),this.setXYZ(t,ts.x,ts.y,ts.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ts.fromBufferAttribute(this,t),ts.transformDirection(e),this.setXYZ(t,ts.x,ts.y,ts.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){rn(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new so(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){rn(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?yn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?bn(e,this.data.array):Math.round(e*t)}},rs=new B,is=new B,as=new V,os=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=rs.subVectors(n,t).cross(is.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(rs),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||as.getNormalMatrix(e),r=this.coplanarPoint(rs).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ss=0,cs=class extends ln{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ss++}),this.uuid=mn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xt,this.stencilZFail=xt,this.stencilZPass=xt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){I(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new os().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new z().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new z().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ls=new B,us=new B,ds=new B,fs=new B,ps=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ls)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ls.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ls.copy(this.origin).addScaledVector(this.direction,t),ls.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){us.copy(e).add(t).multiplyScalar(.5),ds.copy(t).sub(e).normalize(),fs.copy(this.origin).sub(us);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ds),o=fs.dot(this.direction),s=-fs.dot(ds),c=fs.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(us).addScaledVector(ds,d),f}intersectSphere(e,t){if(e.radius<0)return null;ls.subVectors(e.center,this.origin);let n=ls.dot(this.direction),r=ls.dot(ls)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ls)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,te,ne;if(y>=b&&y>=x?(w=s,D=u,A=p,ne=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,te=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,te=_)):b>=x?(w=c,D=d,A=m,ne=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,te=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,te=v)):(w=l,D=f,A=h,ne=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,te=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,te=g)),w===0)return null;let j=S/w,re=C/w,M=1/w,ie=T-j*D,ae=E-re*D,oe=O-j*A,se=k-re*A,ce=ee-j*ne,le=te-re*ne,ue=ce*se-le*oe,de=ie*le-ae*ce,fe=oe*ae-se*ie;if(r){if(ue<0||de<0||fe<0)return null}else if((ue<0||de<0||fe<0)&&(ue>0||de>0||fe>0))return null;let pe=ue+de+fe;if(pe===0)return null;let me=M*(ue*D+de*A+fe*ne);return(pe>0?me<0:me>0)?null:this.at(me/pe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ms=class extends cs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Er,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hs=new H,gs=new ps,_s=new ho,vs=new B,ys=new B,bs=new B,xs=new B,Ss=new B,Cs=new B,ws=new B,Ts=new z,Es=new z,ec=new z,tc=new fr,nc=new fr,rc=new B,ic=new B,ac=class extends vi{constructor(e=new To,t=new ms){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){nc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(tc.fromBufferAttribute(a[e],t),o?nc.addScaledVector(tc,r):nc.addScaledVector(tc.sub(n),r))}n.add(nc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_s.copy(n.boundingSphere),_s.applyMatrix4(i),gs.copy(e.ray).recast(e.near),_s.containsPoint(gs.origin)===!1&&(gs.intersectSphere(_s,vs)===null||gs.origin.distanceToSquared(vs)>(e.far-e.near)**2)||(hs.copy(i).invert(),gs.copy(e.ray).applyMatrix4(hs),(n.boundingBox===null||gs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,gs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=sc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=sc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=sc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=sc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function oc(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ic.copy(s),ic.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ic);return c<n.near||c>n.far?null:{distance:c,point:ic.clone(),object:e}}function sc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ys),e.getVertexAttribute(`position`,c,bs),e.getVertexAttribute(`position`,l,xs);let u=oc(e,t,n,r,ys,bs,xs,rc);if(u){let t=new B;ma.getBarycoord(rc,ys,bs,xs,t),i&&(e.getVertexAttribute(`uv`,s,Ts),e.getVertexAttribute(`uv`,c,Es),e.getVertexAttribute(`uv`,l,ec),u.uv=new z().addScaledVector(Ts,t.x).addScaledVector(Es,t.y).addScaledVector(ec,t.z)),a&&(e.getVertexAttribute(`uv1`,s,Ts),e.getVertexAttribute(`uv1`,c,Es),e.getVertexAttribute(`uv1`,l,ec),u.uv1=new z().addScaledVector(Ts,t.x).addScaledVector(Es,t.y).addScaledVector(ec,t.z)),o&&(e.getVertexAttribute(`normal`,s,Ss),e.getVertexAttribute(`normal`,c,Cs),e.getVertexAttribute(`normal`,l,ws),u.normal=new B().addScaledVector(Ss,t.x).addScaledVector(Cs,t.y).addScaledVector(ws,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new B,materialIndex:0};ma.getNormal(ys,bs,xs,n.normal),u.face=n,u.barycoord=t}return u}var cc=new fr,lc=new fr,uc=new fr,dc=new fr,fc=new fr,pc=new B,mc=new ho,hc=new H,gc=new ps,_c=class extends ac{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=n,this.bindMatrix=new H,this.bindMatrixInverse=new H,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ha),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,pc),this.boundingBox.expandByPoint(pc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ho),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,pc),this.boundingSphere.expandByPoint(pc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mc.copy(this.boundingSphere),mc.applyMatrix4(r),e.ray.intersectsSphere(mc)!==!1&&(hc.copy(r).invert(),gc.copy(e.ray).applyMatrix4(hc),this.boundingBox===null||gc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,gc))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(fc.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,fc),n.x=fc.x,n.y=fc.y,n.z=fc.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new fr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():I(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;lc.fromBufferAttribute(r.attributes.skinIndex,e),uc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(cc.copy(t),t.set(0,0,0,0)):(cc.set(t.x,t.y,t.z,1),t.set(0,0,0)),cc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=uc.getComponent(e);if(r!==0){let i=lc.getComponent(e);dc.copy(cc).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(dc,r)}}return t.isVector4&&(t.w=cc.w),t.applyMatrix4(this.bindMatrixInverse)}},vc=class extends vi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},yc=class extends dr{constructor(e=null,t=1,n=1,r,i,a,s,c,l=o,u=o,d,f){super(null,a,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bc=new H,xc=new H,Sc=class e{constructor(e=[],t=[]){this.uuid=mn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){I(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new H)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new H;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:xc;bc.multiplyMatrices(i,t[r]),bc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new yc(t,e,e,D,v);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(I(`Skeleton: No bone found with UUID:`,r),i=new vc),this.bones.push(i),this.boneInverses.push(new H().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Cc=class extends so{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},wc=new H,Tc=new H,Ec=[],el=new ha,tl=new H,nl=new ac,rl=new ho,il=class extends ac{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,tl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ha),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wc),el.copy(e.boundingBox).applyMatrix4(wc),this.boundingBox.union(el)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ho),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wc),rl.copy(e.boundingSphere).applyMatrix4(wc),this.boundingSphere.union(rl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(nl.geometry=this.geometry,nl.material=this.material,nl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rl.copy(this.boundingSphere),rl.applyMatrix4(n),e.ray.intersectsSphere(rl)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,wc),Tc.multiplyMatrices(n,wc),nl.matrixWorld=Tc,nl.raycast(e,Ec);for(let e=0,n=Ec.length;e<n;e++){let n=Ec[e];n.instanceId=i,n.object=this,t.push(n)}Ec.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Cc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new yc(new Float32Array(r*this.count),r,this.count,A,v));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},al=new ho,ol=new z(.5,.5),sl=new B,cl=class{constructor(e=new os,t=new os,n=new os,r=new os,i=new os,a=new os){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),al.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),al.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(al)}intersectsSprite(e){return al.center.set(0,0,0),al.radius=.7071067811865476+ol.distanceTo(e.center),al.applyMatrix4(e.matrixWorld),this.intersectsSphere(al)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(sl.x=r.normal.x>0?e.max.x:e.min.x,sl.y=r.normal.y>0?e.max.y:e.min.y,sl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(sl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ll=new H,ul=class e{constructor(){this.coordinateSystem=wt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ll.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new cl),n[e].setFromProjectionMatrix(ll,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new cl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},dl=class extends cs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},fl=new B,pl=new B,ml=new H,hl=new ps,gl=new ho,_l=new B,vl=new B,yl=class extends vi{constructor(e=new To,t=new dl){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)fl.fromBufferAttribute(t,e-1),pl.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=fl.distanceTo(pl);e.setAttribute(`lineDistance`,new uo(n,1))}else I(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gl.copy(n.boundingSphere),gl.applyMatrix4(r),gl.radius+=i,e.ray.intersectsSphere(gl)===!1)return;ml.copy(r).invert(),hl.copy(e.ray).applyMatrix4(ml);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=bl(this,e,hl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=bl(this,e,hl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=bl(this,e,hl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=bl(this,e,hl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function bl(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(fl.fromBufferAttribute(s,i),pl.fromBufferAttribute(s,a),n.distanceSqToSegment(fl,pl,_l,vl)>r)return;_l.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(_l);if(!(c<t.near||c>t.far))return{distance:c,point:vl.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var xl=new B,Sl=new B,Cl=class extends yl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)xl.fromBufferAttribute(t,e),Sl.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+xl.distanceTo(Sl);e.setAttribute(`lineDistance`,new uo(n,1))}else I(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},wl=class extends yl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},Tl=class extends cs{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},El=new H,eu=new ps,tu=new ho,nu=new B,ru=class extends vi{constructor(e=new To,t=new Tl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tu.copy(n.boundingSphere),tu.applyMatrix4(r),tu.radius+=i,e.ray.intersectsSphere(tu)===!1)return;El.copy(r).invert(),eu.copy(e.ray).applyMatrix4(El);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);nu.fromBufferAttribute(l,n),iu(nu,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)nu.fromBufferAttribute(l,a),iu(nu,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function iu(e,t,n,r,i,a,o){let s=eu.distanceSqToPoint(e);if(s<n){let n=new B;eu.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var au=class extends dr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ou=class extends dr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},su=class extends dr{constructor(e,t,n=_,r,i,a,s=o,c=o,l,u=O,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,a,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},cu=class extends su{constructor(e,t=_,n=301,r,i,a=o,s=o,c,l=O){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,a,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},lu=class extends dr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},uu=class e extends To{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new uo(c,3)),this.setAttribute(`normal`,new uo(l,3)),this.setAttribute(`uv`,new uo(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},du=class e extends To{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new B,l=new z;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new uo(a,3)),this.setAttribute(`normal`,new uo(o,3)),this.setAttribute(`uv`,new uo(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},fu=class e extends To{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new B,_=new B,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new uo(u,3)),this.setAttribute(`normal`,new uo(d,3)),this.setAttribute(`uv`,new uo(f,2));function _(n){let i=p,a=new z,m=new B,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pu=class e extends fu{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},mu=class e extends To{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new B,r=new B,i=new B;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new B;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new B;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new uo(i,3)),this.setAttribute(`normal`,new uo(i.slice(),3)),this.setAttribute(`uv`,new uo(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new B,t=new B,n=new B,r=new B,o=new z,s=new z,c=new z;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},hu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){I(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new z:new B);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,r=[],i=[],a=[],o=new B,s=new H;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new B)}i[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(R(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(R(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},gu=class extends hu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new z){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},_u=class extends gu{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function vu(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var yu=new B,bu=new B,xu=new vu,Su=new vu,Cu=new vu,wu=class extends hu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(bu.subVectors(r[0],r[1]).add(r[0]),c=bu);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(yu.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=yu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),xu.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Su.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Cu.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(xu.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Su.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Cu.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(xu.calc(s),Su.calc(s),Cu.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Tu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Eu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function ed(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var td=class extends hu{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ed(e,r.x,i.x,a.x,o.x),ed(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nd=class extends hu{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ed(e,r.x,i.x,a.x,o.x),ed(e,r.y,i.y,a.y,o.y),ed(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rd=class extends hu{constructor(e=new z,t=new z){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},id=class extends hu{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ad=class extends hu{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Eu(e,r.x,i.x,a.x),Eu(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},od=class extends hu{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Eu(e,r.x,i.x,a.x),Eu(e,r.y,i.y,a.y),Eu(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sd=class extends hu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new z){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Tu(o,s.x,c.x,l.x,u.x),Tu(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this}},cd=Object.freeze({__proto__:null,ArcCurve:_u,CatmullRomCurve3:wu,CubicBezierCurve:td,CubicBezierCurve3:nd,EllipseCurve:gu,LineCurve:rd,LineCurve3:id,QuadraticBezierCurve:ad,QuadraticBezierCurve3:od,SplineCurve:sd}),ld=class extends hu{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new cd[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new cd[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},ud=class extends ld{constructor(e){super(),this.type=`Path`,this.currentPoint=new z,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new rd(this.currentPoint.clone(),new z(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new ad(this.currentPoint.clone(),new z(e,t),new z(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new td(this.currentPoint.clone(),new z(e,t),new z(n,r),new z(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new sd([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new gu(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},dd=class extends ud{constructor(e){super(e),this.uuid=mn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new ud().fromJSON(n))}return this}};function fd(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=pd(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=bd(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return hd(a,o,n,s,c,l,0),o}function pd(e,t,n,r,i){let a;if(i===vf(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=hf(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=hf(i/r|0,e[i],e[i+1],a);return a&&sf(a,a.next)&&(gf(a),a=a.next),a}function md(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(sf(n,n.next)||of(n.prev,n,n.next)===0)){if(gf(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function hd(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Td(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?_d(e,r,i,a):gd(e))t.push(c.i,e.i,l.i),gf(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=vd(md(e),t),hd(e,t,n,r,i,a,2)):o===2&&yd(e,t,n,r,i,a):hd(md(e),t,n,r,i,a,1);break}}}function gd(e){let t=e.prev,n=e,r=e.next;if(of(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&rf(i,s,a,c,o,l,m.x,m.y)&&of(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function _d(e,t,n,r){let i=e.prev,a=e,o=e.next;if(of(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=ef(p,m,t,n,r),v=ef(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&rf(s,u,c,d,l,f,y.x,y.y)&&of(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&rf(s,u,c,d,l,f,b.x,b.y)&&of(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&rf(s,u,c,d,l,f,y.x,y.y)&&of(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&rf(s,u,c,d,l,f,b.x,b.y)&&of(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function vd(e,t){let n=e;do{let r=n.prev,i=n.next.next;!sf(r,i)&&cf(r,n,n.next,i)&&ff(r,i)&&ff(i,r)&&(t.push(r.i,n.i,i.i),gf(n),gf(n.next),n=e=i),n=n.next}while(n!==e);return md(n)}function yd(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&af(o,e)){let s=mf(o,e);o=md(o,o.next),s=md(s,s.next),hd(o,t,n,r,i,a,0),hd(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function bd(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=pd(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(tf(o))}i.sort(xd);for(let e=0;e<i.length;e++)n=Sd(i[e],n);return n}function xd(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function Sd(e,t){let n=Cd(e,t);if(!n)return t;let r=mf(n,e);return md(r,r.next),md(n,n.next)}function Cd(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(sf(e,n))return n;do{if(sf(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&nf(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);ff(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&wd(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function wd(e,t){return of(e.prev,e,t.prev)<0&&of(t.next,e,e.next)<0}function Td(e,t,n,r){let i=e;do i.z===0&&(i.z=ef(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Ed(i)}function Ed(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function ef(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function tf(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function nf(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function rf(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&nf(e,t,n,r,i,a,o,s)}function af(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!df(e,t)&&(ff(e,t)&&ff(t,e)&&pf(e,t)&&(of(e.prev,e,t.prev)||of(e,t.prev,t))||sf(e,t)&&of(e.prev,e,e.next)>0&&of(t.prev,t,t.next)>0)}function of(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function sf(e,t){return e.x===t.x&&e.y===t.y}function cf(e,t,n,r){let i=uf(of(e,t,n)),a=uf(of(e,t,r)),o=uf(of(n,r,e)),s=uf(of(n,r,t));return!!(i!==a&&o!==s||i===0&&lf(e,n,t)||a===0&&lf(e,r,t)||o===0&&lf(n,e,r)||s===0&&lf(n,t,r))}function lf(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function uf(e){return e>0?1:e<0?-1:0}function df(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&cf(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function ff(e,t){return of(e.prev,e,e.next)<0?of(e,t,e.next)>=0&&of(e,e.prev,t)>=0:of(e,t,e.prev)<0||of(e,e.next,t)<0}function pf(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function mf(e,t){let n=_f(e.i,e.x,e.y),r=_f(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function hf(e,t,n,r){let i=_f(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function gf(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function _f(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function vf(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var yf=class{static triangulate(e,t,n=2){return fd(e,t,n)}},bf=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];xf(e),Sf(n,e);let a=e.length;t.forEach(xf);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Sf(n,t[e]);let o=yf.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function xf(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Sf(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Cf=class e extends To{constructor(e=new dd([new z(.5,.5),new z(-.5,.5),new z(-.5,-.5),new z(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new uo(r,3)),this.setAttribute(`uv`,new uo(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?wf:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new B,b=new B,x=new B}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;bf.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];bf.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||L(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new z(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new z(r/a,i/a)}let ee=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ee[e]=A(D[e],D[n],D[r]);let te=[],ne,j=ee.concat();for(let e=0,t=E;e<t;e++){let t=w[e];ne=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),ne[e]=A(t[e],t[r],t[i]);te.push(ne),j=j.concat(ne)}let re;if(p===0)re=bf.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],ee[t],a);oe(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];ne=te[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],ne[e],a);oe(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}re=bf.triangulateShape(e,t)}let M=re.length,ie=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],j[e],ie):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),oe(x.x,x.y,x.z)):oe(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],j[t],ie):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),oe(x.x,x.y,x.z)):oe(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],ee[e],r);oe(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];ne=te[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],ne[e],r);_?oe(i.x,i.y+g[s-1].y,g[s-1].x+n):oe(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<M;e++){let n=re[e];se(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<M;e++){let n=re[e];se(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<M;e++){let t=re[e];se(t[2],t[1],t[0])}for(let e=0;e<M;e++){let t=re[e];se(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ae(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ae(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ae(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ce(t+r+n,t+i+n,t+i+a,t+r+a)}}}function oe(e,t,n){a.push(e),a.push(t),a.push(n)}function se(e,t,i){le(e),le(t),le(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ue(o[0]),ue(o[1]),ue(o[2])}function ce(e,t,i,a){le(e),le(t),le(a),le(t),le(i),le(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ue(s[0]),ue(s[1]),ue(s[3]),ue(s[1]),ue(s[2]),ue(s[3])}function le(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ue(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Tf(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new cd[i.type]().fromJSON(i)),new e(r,t.options)}},wf={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new z(a,o),new z(s,c),new z(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new z(o,1-c),new z(l,1-d),new z(f,1-m),new z(h,1-_)]:[new z(s,1-c),new z(u,1-d),new z(p,1-m),new z(g,1-_)]}};function Tf(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var Ef=class e extends mu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ep=class e extends To{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new uo(p,3)),this.setAttribute(`normal`,new uo(m,3)),this.setAttribute(`uv`,new uo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},tp=class e extends To{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new B,d=new B,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new uo(p,3)),this.setAttribute(`normal`,new uo(m,3)),this.setAttribute(`uv`,new uo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},np=class e extends To{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new B,f=new B,p=new B;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new uo(c,3)),this.setAttribute(`normal`,new uo(l,3)),this.setAttribute(`uv`,new uo(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},rp=class e extends To{constructor(e=new od(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new B,s=new B,c=new z,l=new B,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new uo(u,3)),this.setAttribute(`normal`,new uo(d,3)),this.setAttribute(`uv`,new uo(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new cd[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ip(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(op(i))i.isRenderTargetTexture?(I(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(op(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ap(e){let t={};for(let n=0;n<e.length;n++){let r=ip(e[n]);for(let e in r)t[e]=r[e]}return t}function op(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function sp(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function cp(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:tr.workingColorSpace}var lp={clone:ip,merge:ap},up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fp=class extends cs{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=up,this.fragmentShader=dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ip(e.uniforms),this.uniformsGroups=sp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new fr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new H().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},pp=class extends fp{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},mp=class extends cs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new U(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Er,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hp=class extends mp{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new z(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new U(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new U(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new U(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return R(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return on(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){on(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},gp=class extends cs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=gt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_p=class extends cs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vp(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function yp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function bp(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function xp(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function Sp(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var Cp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},wp=class extends Cp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pt,endingEnd:pt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case F:i=e,o=2*t-n;break;case mt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case F:a=e,s=2*n-t;break;case mt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Tp=class extends Cp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Ep=class extends Cp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},em=class extends Cp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=rm(n,t,g,y,r);i[p]=tm(x,o,_,b,m)}return i}};function tm(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function nm(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function rm(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=tm(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=nm(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var im=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=vp(t,this.TimeBufferType),this.values=vp(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vp(e.times,Array),values:vp(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),yp(e.settings)&&(n.settings={inTangents:vp(e.settings.inTangents,Array),outTangents:vp(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ep(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new em(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ut:t=this.InterpolantFactoryMethodDiscrete;break;case dt:t=this.InterpolantFactoryMethodLinear;break;case ft:t=this.InterpolantFactoryMethodSmooth;break;case P:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return I(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ut;case this.InterpolantFactoryMethodLinear:return dt;case this.InterpolantFactoryMethodSmooth:return ft;case this.InterpolantFactoryMethodBezier:return P}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;yp(this.settings)&&(am(this.settings.inTangents,e),am(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;yp(this.settings)&&(om(this.settings.inTangents,e),om(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(L(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(L(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){L(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){L(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Et(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){L(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ft,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,yp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function am(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function om(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}im.prototype.ValueTypeName=``,im.prototype.TimeBufferType=Float32Array,im.prototype.ValueBufferType=Float32Array,im.prototype.DefaultInterpolation=dt;var sm=class extends im{constructor(e,t,n){super(e,t,n)}};sm.prototype.ValueTypeName=`bool`,sm.prototype.ValueBufferType=Array,sm.prototype.DefaultInterpolation=ut,sm.prototype.InterpolantFactoryMethodLinear=void 0,sm.prototype.InterpolantFactoryMethodSmooth=void 0;var cm=class extends im{constructor(e,t,n,r){super(e,t,n,r)}};cm.prototype.ValueTypeName=`color`;var lm=class extends im{constructor(e,t,n,r){super(e,t,n,r)}};lm.prototype.ValueTypeName=`number`;var um=class extends Cp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Sn.slerpFlat(i,0,a,c-o,a,c,s);return i}},dm=class extends im{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new um(this.times,this.values,this.getValueSize(),e)}};dm.prototype.ValueTypeName=`quaternion`,dm.prototype.InterpolantFactoryMethodSmooth=void 0;var fm=class extends im{constructor(e,t,n){super(e,t,n)}};fm.prototype.ValueTypeName=`string`,fm.prototype.ValueBufferType=Array,fm.prototype.DefaultInterpolation=ut,fm.prototype.InterpolantFactoryMethodLinear=void 0,fm.prototype.InterpolantFactoryMethodSmooth=void 0;var pm=class extends im{constructor(e,t,n,r){super(e,t,n,r)}};pm.prototype.ValueTypeName=`vector`;var mm=class{constructor(e=``,t=-1,n=[],r=ht){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=mn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(gm(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(im.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=bp(o);o=xp(o,1,c),s=xp(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new lm(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function hm(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return lm;case`vector`:case`vector2`:case`vector3`:case`vector4`:return pm;case`color`:return cm;case`quaternion`:return dm;case`bool`:case`boolean`:return sm;case`string`:return fm}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function gm(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=hm(e.type),n;if(e.times===void 0){let t=[],n=[];Sp(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),yp(e.settings)&&(n.settings={inTangents:vp(e.settings.inTangents,Float32Array),outTangents:vp(e.settings.outTangents,Float32Array)}),n}var _m={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(vm(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!vm(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function vm(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var ym=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},bm=class{constructor(e){this.manager=e===void 0?ym:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};bm.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var xm={},Sm=class extends Error{constructor(e,t){super(e),this.response=t}},Cm=class extends bm{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=_m.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(xm[e]!==void 0){xm[e].push({onLoad:t,onProgress:n,onError:r});return}xm[e]=[],xm[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&I(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=xm[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new Sm(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{_m.add(`file:${e}`,t);let n=xm[e];delete xm[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=xm[e];if(n===void 0)throw this.manager.itemError(e),t;delete xm[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},wm=new WeakMap,Tm=class extends bm{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=_m.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=wm.get(a);e===void 0&&(e=[],wm.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=en(`img`);function s(){l(),t&&t(this);let n=wm.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}wm.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),_m.remove(`image:${e}`);let n=wm.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}wm.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),_m.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},Em=class extends bm{constructor(e){super(e)}load(e,t,n,r){let i=new dr,a=new Tm(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},eh=class extends vi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},th=new H,nh=new B,rh=new B,ih=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new z(512,512),this.mapType=f,this.map=null,this.mapPass=null,this.matrix=new H,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cl,this._frameExtents=new z(1,1),this._viewportCount=1,this._viewports=[new fr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;nh.setFromMatrixPosition(e.matrixWorld),t.position.copy(nh),rh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){th.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(th,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(th)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ah=new B,oh=new Sn,sh=new B,ch=class extends vi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new H,this.projectionMatrix=new H,this.projectionMatrixInverse=new H,this.coordinateSystem=wt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ah,oh,sh),sh.x===1&&sh.y===1&&sh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ah,oh,sh.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ah,oh,sh),sh.x===1&&sh.y===1&&sh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ah,oh,sh.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},lh=new B,uh=new z,dh=new z,fh=class extends ch{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pn*2*Math.atan(Math.tan(fn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){lh.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(lh.x,lh.y).multiplyScalar(-e/lh.z),lh.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(lh.x,lh.y).multiplyScalar(-e/lh.z)}getViewSize(e,t){return this.getViewBounds(e,uh,dh),t.subVectors(dh,uh)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ph=class extends ih{constructor(){super(new fh(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=pn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},mh=class extends eh{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(vi.DEFAULT_UP),this.updateMatrix(),this.target=new vi,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new ph}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},hh=class extends ih{constructor(){super(new fh(90,1,.5,500)),this.isPointLightShadow=!0}},gh=class extends eh{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new hh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},_h=class extends ch{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vh=class extends ih{constructor(){super(new _h(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yh=class extends eh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(vi.DEFAULT_UP),this.updateMatrix(),this.target=new vi,this.shadow=new vh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},bh=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},xh=new WeakMap,Sh=class extends bm{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&I(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&I(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=_m.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{xh.has(a)===!0?(r&&r(xh.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return _m.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),xh.set(s,t),_m.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});_m.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Ch=-90,wh=1,Th=class extends vi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new fh(Ch,wh,e,t);r.layers=this.layers,this.add(r);let i=new fh(Ch,wh,e,t);i.layers=this.layers,this.add(i);let a=new fh(Ch,wh,e,t);a.layers=this.layers,this.add(a);let o=new fh(Ch,wh,e,t);o.layers=this.layers,this.add(o);let s=new fh(Ch,wh,e,t);s.layers=this.layers,this.add(s);let c=new fh(Ch,wh,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Eh=class extends fh{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},eg=RegExp(`[\\[\\]\\.:\\/]`,`g`),tg=`[^\\[\\]\\.:\\/]`,ng=`((?:WC+[\\/:])*)`.replace(`WC`,tg),rg=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,tg),ig=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,tg),ag=RegExp(`^`+ng+`([^\\[\\]:\\/]+)?`+rg+ig+`$`),og=[`material`,`materials`,`bones`,`map`],sg=[`__proto__`,`constructor`,`prototype`],cg=class{constructor(e,t,n){let r=n||lg.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},lg=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(eg,``)}static parseTrackName(e){let t=ag.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);og.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){I(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(sg.includes(r)||sg.includes(n.objectIndex)||sg.includes(i)||sg.includes(a)){L(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){L(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){L(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){L(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){L(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){L(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){L(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){L(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lg.Composite=cg,lg.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},lg.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},lg.prototype.GetterByBindingType=[lg.prototype._getValue_direct,lg.prototype._getValue_array,lg.prototype._getValue_arrayElement,lg.prototype._getValue_toArray],lg.prototype.SetterByBindingTypeAndVersioning=[[lg.prototype._setValue_direct,lg.prototype._setValue_direct_setNeedsUpdate,lg.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lg.prototype._setValue_array,lg.prototype._setValue_array_setNeedsUpdate,lg.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lg.prototype._setValue_arrayElement,lg.prototype._setValue_arrayElement_setNeedsUpdate,lg.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lg.prototype._setValue_fromArray,lg.prototype._setValue_fromArray_setNeedsUpdate,lg.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ug=new H,dg=class{constructor(e,t,n=0,r=1/0){this.ray=new ps(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ei,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):L(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return ug.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ug),this}intersectObject(e,t=!0,n=[]){return pg(e,this,n,t),n.sort(fg),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)pg(e[r],this,n,t);return n.sort(fg),n}};function fg(e,t){return e.distance-t.distance}function pg(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)pg(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function mg(e,t,n,r){let i=hg(r);switch(n){case T:return e*t;case A:case ee:return e*t/i.components*i.byteLength;case te:case ne:return e*t*2/i.components*i.byteLength;case E:return e*t*3/i.components*i.byteLength;case D:case j:return e*t*4/i.components*i.byteLength;case re:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ie:case ae:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case se:case le:return Math.max(e,16)*Math.max(t,8)/4;case oe:case ce:return Math.max(e,8)*Math.max(t,8)/2;case ue:case de:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case fe:case he:case ge:case _e:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ve:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ye:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case et:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case tt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case nt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case rt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case it:case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*16;case st:case ct:return Math.ceil(e/4)*Math.ceil(t/4)*8;case lt:case N:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function hg(e){switch(e){case f:case p:return{byteLength:1,components:1};case h:case m:case y:return{byteLength:2,components:1};case b:case x:return{byteLength:2,components:4};case _:case g:case v:return{byteLength:4,components:1};case C:case w:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?I(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function gg(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function _g(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var vg={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},yg=class extends mr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new au(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new uu(5,5,5),i=new fp({name:`CubemapFromEquirect`,uniforms:ip(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ac(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=l),new Th(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},bg=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Th(1,10,null),this._boxMesh=new ac(new uu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=wg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function xg(e,t,n){return new yg(e,{minFilter:d,generateMipmaps:t,type:y,colorSpace:vt,depthBuffer:n})}function Sg(e,t,n){return new fp({name:e,uniforms:t,vertexShader:vg.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Cg(e){return Sg(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function wg(e){return Sg(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Tg=256,Eg=256,e_=512,t_=class{constructor(e){this._cubeMapGenerator=new bg(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(_n(6/i),16),Tg),o=Math.min(2*a,Eg),s=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=xg(a,!1,!1),n.texture.minFilter=l);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=n_());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(_n(n),Eg),e_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=xg(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function n_(){return Sg(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var W={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new V}},envmap:{envMap:{value:null},envMapRotation:{value:new V},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new V}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new V}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new V},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new V},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new V},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new V}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new V}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new V}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0},uvTransform:{value:new V}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}}},r_={basic:{uniforms:ap([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:vg.meshbasic_vert,fragmentShader:vg.meshbasic_frag},lambert:{uniforms:ap([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:vg.meshlambert_vert,fragmentShader:vg.meshlambert_frag},phong:{uniforms:ap([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vg.meshphong_vert,fragmentShader:vg.meshphong_frag},standard:{uniforms:ap([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vg.meshphysical_vert,fragmentShader:vg.meshphysical_frag},toon:{uniforms:ap([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new U(0)}}]),vertexShader:vg.meshtoon_vert,fragmentShader:vg.meshtoon_frag},matcap:{uniforms:ap([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:vg.meshmatcap_vert,fragmentShader:vg.meshmatcap_frag},points:{uniforms:ap([W.points,W.fog]),vertexShader:vg.points_vert,fragmentShader:vg.points_frag},dashed:{uniforms:ap([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vg.linedashed_vert,fragmentShader:vg.linedashed_frag},depth:{uniforms:ap([W.common,W.displacementmap]),vertexShader:vg.depth_vert,fragmentShader:vg.depth_frag},normal:{uniforms:ap([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:vg.meshnormal_vert,fragmentShader:vg.meshnormal_frag},sprite:{uniforms:ap([W.sprite,W.fog]),vertexShader:vg.sprite_vert,fragmentShader:vg.sprite_frag},background:{uniforms:{uvTransform:{value:new V},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vg.background_vert,fragmentShader:vg.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new V}},vertexShader:vg.backgroundCube_vert,fragmentShader:vg.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vg.cube_vert,fragmentShader:vg.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vg.equirect_vert,fragmentShader:vg.equirect_frag},distance:{uniforms:ap([W.common,W.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vg.distance_vert,fragmentShader:vg.distance_frag},shadow:{uniforms:ap([W.lights,W.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:vg.shadow_vert,fragmentShader:vg.shadow_frag}};r_.physical={uniforms:ap([r_.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new V},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new V},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new V},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new V},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new V},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new V},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new V},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new V},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new V},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new V},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new V},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new V},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new V}}]),vertexShader:vg.meshphysical_vert,fragmentShader:vg.meshphysical_frag};var i_={r:0,b:0,g:0},a_=new H,o_=new V;o_.set(-1,0,0,0,1,0,0,0,1);function s_(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new t_(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(i_,cp(e)),n.buffers.color.setClear(i_.r,i_.g,i_.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new ac(new uu(1,1,1),new fp({name:`BackgroundCubeMaterial`,uniforms:ip(r_.backgroundCube.uniforms),vertexShader:r_.backgroundCube.vertexShader,fragmentShader:r_.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(a_.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(o_),l.material.toneMapped=tr.getTransfer(i.colorSpace)!==bt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ac(new ep(2,2),new fp({name:`BackgroundMaterial`,uniforms:ip(r_.background.uniforms),vertexShader:r_.background.vertexShader,fragmentShader:r_.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=tr.getTransfer(i.colorSpace)!==bt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function c_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function l_(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function u_(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(I(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&I(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&I(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function d_(e){let t=this,n=null,r=0,i=!1,a=!1,o=new os,s=new V,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var f_=256,p_=3,m_=20,h_=256,g_=16,__=3,v_=new B,y_=new U,b_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bg(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=v_}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(y_));let h=new Th(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(f_,_n(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?f_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=xg(e,!1,!1),n=Math.log2(e)-p_;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xg(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=x_(),this._integrationMaterial=S_());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/g_);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-__)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(h_*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=C_());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function x_(){return Sg(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${h_}u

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
	`)}function S_(){return Sg(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:g_}},`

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
	`)}function C_(){return Sg(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${m_}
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
	`)}function w_(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new yg(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new b_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new b_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function T_(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&on(`WebGLRenderer: `+e+` extension not supported.`),t}}}function E_(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?lo:co)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function e1(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function t1(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:L(`WebGLInfo: Unknown draw mode:`,r)}}}}function n1(e,t,n){let r=new WeakMap,i=new fr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new hr(h,p,m,u);g.type=v,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new z(p,m)},r.set(o,d);function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function r1(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var i1={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function a1(e,t,n,r,i,a){let o=new mr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new To;u.setAttribute(`position`,new uo([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new uo([0,2,0,0,2,0],2));let d=new pp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ac(u,d),p=new _h(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,b=[],x=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,x=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new mr(t,n,{type:y,depthBuffer:!1,stencilBuffer:!1}),c=new mr(t,n,{type:y,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new su(t,n),a===!0&&(l.format=k,l.type=S)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<b.length;t++){let a=b[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},tr.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=i1[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var o1=new dr,s1=new su(1,1),c1=new cu(1),l1=new hr,u1=new gr,d1=new au,f1=[],p1=[],m1=new Float32Array(16),h1=new Float32Array(9),g1=new Float32Array(4);function _1(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=f1[i];if(a===void 0&&(a=new Float32Array(i),f1[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function v1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function y1(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function b1(e,t){let n=p1[t];n===void 0&&(n=new Int32Array(t),p1[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function x1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function S1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(v1(n,t))return;e.uniform2fv(this.addr,t),y1(n,t)}}function C1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(v1(n,t))return;e.uniform3fv(this.addr,t),y1(n,t)}}function w1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(v1(n,t))return;e.uniform4fv(this.addr,t),y1(n,t)}}function T1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(v1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),y1(n,t)}else{if(v1(n,r))return;g1.set(r),e.uniformMatrix2fv(this.addr,!1,g1),y1(n,r)}}function E1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(v1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),y1(n,t)}else{if(v1(n,r))return;h1.set(r),e.uniformMatrix3fv(this.addr,!1,h1),y1(n,r)}}function e0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(v1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),y1(n,t)}else{if(v1(n,r))return;m1.set(r),e.uniformMatrix4fv(this.addr,!1,m1),y1(n,r)}}function t0(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function n0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(v1(n,t))return;e.uniform2iv(this.addr,t),y1(n,t)}}function r0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(v1(n,t))return;e.uniform3iv(this.addr,t),y1(n,t)}}function i0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(v1(n,t))return;e.uniform4iv(this.addr,t),y1(n,t)}}function a0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function o0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(v1(n,t))return;e.uniform2uiv(this.addr,t),y1(n,t)}}function s0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(v1(n,t))return;e.uniform3uiv(this.addr,t),y1(n,t)}}function c0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(v1(n,t))return;e.uniform4uiv(this.addr,t),y1(n,t)}}function l0(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function u0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?l0(s1):o1,n.setTexture2D(t||a,i)}function d0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||u1,i)}function f0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?l0(c1):d1,n.setTextureCube(t||a,i)}function p0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||l1,i)}function m0(e){switch(e){case 5126:return x1;case 35664:return S1;case 35665:return C1;case 35666:return w1;case 35674:return T1;case 35675:return E1;case 35676:return e0;case 5124:case 35670:return t0;case 35667:case 35671:return n0;case 35668:case 35672:return r0;case 35669:case 35673:return i0;case 5125:return a0;case 36294:return o0;case 36295:return s0;case 36296:return c0;case 35678:case 36198:case 36298:case 36306:case 35682:return u0;case 35679:case 36299:case 36307:return d0;case 35680:case 36300:case 36308:case 36293:return f0;case 36289:case 36303:case 36311:case 36292:return p0}}function h0(e,t){e.uniform1fv(this.addr,t)}function g0(e,t){let n=_1(t,this.size,2);e.uniform2fv(this.addr,n)}function _0(e,t){let n=_1(t,this.size,3);e.uniform3fv(this.addr,n)}function v0(e,t){let n=_1(t,this.size,4);e.uniform4fv(this.addr,n)}function y0(e,t){let n=_1(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function b0(e,t){let n=_1(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function x0(e,t){let n=_1(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function S0(e,t){e.uniform1iv(this.addr,t)}function C0(e,t){e.uniform2iv(this.addr,t)}function w0(e,t){e.uniform3iv(this.addr,t)}function T0(e,t){e.uniform4iv(this.addr,t)}function E0(e,t){e.uniform1uiv(this.addr,t)}function ev(e,t){e.uniform2uiv(this.addr,t)}function tv(e,t){e.uniform3uiv(this.addr,t)}function nv(e,t){e.uniform4uiv(this.addr,t)}function rv(e,t,n){let r=this.cache,i=t.length,a=b1(n,i),o;v1(r,a)||(e.uniform1iv(this.addr,a),y1(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?l0(s1):o1;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function iv(e,t,n){let r=this.cache,i=t.length,a=b1(n,i);v1(r,a)||(e.uniform1iv(this.addr,a),y1(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||u1,a[e])}function av(e,t,n){let r=this.cache,i=t.length,a=b1(n,i),o;v1(r,a)||(e.uniform1iv(this.addr,a),y1(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?l0(c1):d1;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ov(e,t,n){let r=this.cache,i=t.length,a=b1(n,i);v1(r,a)||(e.uniform1iv(this.addr,a),y1(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||l1,a[e])}function sv(e){switch(e){case 5126:return h0;case 35664:return g0;case 35665:return _0;case 35666:return v0;case 35674:return y0;case 35675:return b0;case 35676:return x0;case 5124:case 35670:return S0;case 35667:case 35671:return C0;case 35668:case 35672:return w0;case 35669:case 35673:return T0;case 5125:return E0;case 36294:return ev;case 36295:return tv;case 36296:return nv;case 35678:case 36198:case 36298:case 36306:case 35682:return rv;case 35679:case 36299:case 36307:return iv;case 35680:case 36300:case 36308:case 36293:return av;case 36289:case 36303:case 36311:case 36292:return ov}}var cv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=m0(t.type)}},lv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sv(t.type)}},uv=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},dv=/(\w+)(\])?(\[|\.)?/g;function fv(e,t){e.seq.push(t),e.map[t.id]=t}function pv(e,t,n){let r=e.name,i=r.length;for(dv.lastIndex=0;;){let a=dv.exec(r),o=dv.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){fv(n,l===void 0?new cv(s,e,t):new lv(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new uv(s),fv(n,e)),n=e}}}var mv=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);pv(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function hv(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var gv=37297,_v=0;function vv(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var yv=new V;function bv(e){tr._getMatrix(yv,tr.workingColorSpace,e);let t=`mat3( ${yv.elements.map(e=>e.toFixed(4))} )`;switch(tr.getTransfer(e)){case yt:return[t,`LinearTransferOETF`];case bt:return[t,`sRGBTransferOETF`];default:return I(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function xv(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+vv(e.getShaderSource(t),r)}return i}var Sv={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},Cv=new B;function wv(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Tv(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Ev(e){return e!==``}function ey(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ty(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ny=/^[ \t]*#include +<([\w\d./]+)>/gm;function ry(e){return e.replace(ny,iy)}function iy(e,t){let n=vg[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ry(n)}var ay=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function oy(e){return e.replace(ay,sy)}function sy(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function cy(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var ly={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},uy={302:`ENVMAP_MODE_REFRACTION`},dy={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function fy(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return ly[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:uy[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:dy[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Ev).join(`
`),p=wv(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ev).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ev).join(`
`)).length>0&&(g+=`
`)):(h=[cy(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Ev).join(`
`),g=[cy(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:vg.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=Sv[t];return n===void 0?(I(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,vg.colorspace_pars_fragment,function(e,t){let n=bv(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(tr.getLuminanceCoefficients(Cv),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Cv.x.toFixed(4)}, ${Cv.y.toFixed(4)}, ${Cv.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Ev).join(`
`)),o=ry(o),o=ey(o,n),o=ty(o,n),s=ry(s),s=ey(s,n),s=ty(s,n),o=oy(o),s=oy(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=hv(i,i.VERTEX_SHADER,v),x=hv(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=xv(i,b,`vertex`),n=xv(i,x,`fragment`);L(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):I(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new mv(i,m),w=Tv(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,gv)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=_v++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var py=0,my=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new hy(e),t.set(e,n)),n}},hy=class{constructor(e){this.id=py++,this.code=e,this.usedTimes=0}};function gy(e,t,n,r,i,a){let o=new ei,s=new my,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&I(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=r_[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let ee=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),ne=m.isInstancedMesh===!0,j=m.isBatchedMesh===!0,re=!!i.map,M=!!i.matcap,ie=!!x,ae=ie&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,fe=!!i.metalnessMap,pe=!!i.roughnessMap,me=i.anisotropy>0,he=i.clearcoat>0,ge=i.diffuseRoughness>0,_e=i.dispersion>0,ve=i.retroreflectivity>0,ye=i.iridescence>0,be=i.sheen>0,xe=i.transmission>0,Se=me&&!!i.anisotropyMap,Ce=he&&!!i.clearcoatMap,we=he&&!!i.clearcoatNormalMap,Te=he&&!!i.clearcoatRoughnessMap,Ee=ge&&!!i.diffuseRoughnessMap,et=ye&&!!i.iridescenceMap,tt=ye&&!!i.iridescenceThicknessMap,nt=be&&!!i.sheenColorMap,rt=be&&!!i.sheenRoughnessMap,it=!!i.specularMap,at=!!i.specularColorMap,ot=!!i.specularIntensityMap,st=xe&&!!i.transmissionMap,ct=xe&&!!i.thicknessMap,lt=!!i.gradientMap,N=!!i.alphaMap,ut=i.alphaTest>0,dt=!!i.alphaHash,ft=!!i.extensions,P=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(P=e.toneMapping);let pt=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,F={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:j,batchingColor:j&&m._colorsTexture!==null,instancing:ne,instancingColor:ne&&m.instanceColor!==null,instancingMorph:ne&&m.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:tr.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:re,matcap:M,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?pt.length-1:null,envMapSize:ae?pt[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:fe,roughnessMap:pe,anisotropy:me,anisotropyMap:Se,clearcoat:he,clearcoatMap:Ce,clearcoatNormalMap:we,clearcoatRoughnessMap:Te,diffuseRoughness:ge,diffuseRoughnessMap:Ee,dispersion:_e,retroreflection:ve,iridescence:ye,iridescenceMap:et,iridescenceThicknessMap:tt,sheen:be,sheenColorMap:nt,sheenRoughnessMap:rt,specularMap:it,specularColorMap:at,specularIntensityMap:ot,transmission:xe,transmissionMap:st,thicknessMap:ct,gradientMap:lt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:N,alphaTest:ut,alphaHash:dt,combine:i.combine,mapUv:re&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:ue&&p(i.displacementMap.channel),emissiveMapUv:de&&p(i.emissiveMap.channel),metalnessMapUv:fe&&p(i.metalnessMap.channel),roughnessMapUv:pe&&p(i.roughnessMap.channel),anisotropyMapUv:Se&&p(i.anisotropyMap.channel),clearcoatMapUv:Ce&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:we&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ee&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:et&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:rt&&p(i.sheenRoughnessMap.channel),specularMapUv:it&&p(i.specularMap.channel),specularColorMapUv:at&&p(i.specularColorMap.channel),specularIntensityMapUv:ot&&p(i.specularIntensityMap.channel),transmissionMapUv:st&&p(i.transmissionMap.channel),thicknessMapUv:ct&&p(i.thicknessMap.channel),alphaMapUv:N&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||me),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(re||N),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:P,decodeVideoTexture:re&&i.map.isVideoTexture===!0&&tr.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&tr.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ft&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ft&&i.extensions.multiDraw===!0||j)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return F.vertexUv1s=c.has(1),F.vertexUv2s=c.has(2),F.vertexUv3s=c.has(3),c.clear(),F},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=r_[t];n=lp.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new fy(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function _y(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function vy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function yy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function by(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||vy),r.length>1&&r.sort(t||yy),i.length>1&&i.sort(t||yy)}}}function xy(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new by,e.set(t,[i])):n>=r.length?(i=new by,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function Sy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new U};break;case`SpotLight`:n={position:new B,direction:new B,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}function Cy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var wy=0;function Ty(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Ey(e){let t=new Sy,n=Cy(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new B,a=new H,o=new H;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(Ty);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=W.LTC_FLOAT_1,r.rectAreaLTC2=W.LTC_FLOAT_2):(r.rectAreaLTC1=W.LTC_HALF_1,r.rectAreaLTC2=W.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=wy++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function e2(e){let t=new Ey(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function t2(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new e2(e),t.set(n,[a])):r>=i.length?(a=new e2(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var n2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r2=`uniform sampler2D shadow_pass;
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
}`,i2=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],a2=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],o2=new H,s2=new B,c2=new B;function l2(e,t,n){let r=new cl,i=new z,a=new z,s=new fr,c=new gp,u=new _p,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new fp({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new z},radius:{value:4}},vertexShader:n2,fragmentShader:r2}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new To;g.setAttribute(`position`,new so(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ac(g,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,c){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(I(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){I(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let g=p.getFrameExtents();i.multiply(g),a.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(a.x=Math.floor(f/g.x),i.x=a.x*g.x,p.mapSize.x=a.x),i.y>f&&(a.y=Math.floor(f/g.y),i.y=a.y*g.y,p.mapSize.y=a.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){I(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new mr(i.x,i.y,{format:te,type:y,minFilter:l,magFilter:l,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new su(i.x,i.y,v),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=O,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o}else d.isPointLight?(p.map=new yg(i.x),p.map.depthTexture=new cu(i.x,_)):(p.map=new mr(i.x,i.y),p.map.depthTexture=new su(i.x,i.y,_)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=O,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=l,p.map.depthTexture.magFilter=l):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,c);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:c.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),s2.setFromMatrixPosition(d.matrixWorld),e.position.copy(s2),c2.copy(e.position),c2.add(i2[t]),e.up.copy(a2[t]),e.lookAt(c2),e.updateMatrixWorld(),n.makeTranslation(-s2.x,-s2.y,-s2.z),o2.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(o2,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),m.viewport(s)}r=p.getFrustum(t),T(n,c,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,c),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let a=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new mr(i.x,i.y,{format:te,type:y}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,b,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function u2(e,t){let n=new function(){let t=!1,n=new fr,r=null,i=new fr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=cn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,ee=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),A=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(te)[1]),A=ee>=1);let ne=null,j={},re=e.getParameter(e.SCISSOR_BOX),M=e.getParameter(e.VIEWPORT),ie=new fr().fromArray(re),ae=new fr().fromArray(M);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),pe(!1),me(1),ce(e.CULL_FACE),fe(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:L(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:L(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:L(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:L(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ue[n],ue[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function pe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function me(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function he(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:me,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:he,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),ne!==t&&(e.activeTexture(t),ne=t)},bindTexture:function(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+k-1:ne);let i=j[r];i===void 0&&(i={type:void 0,texture:void 0},j[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=j[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},ne=null,j={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function d2(e,t,n,f,p,m,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new z,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):en(`canvas`)}function D(e,t,n){let r=1,i=at(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),I(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&I(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function A(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function te(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];I(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||I(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?yt:tr.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ne(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,I(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function j(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function re(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function M(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ie(e){oe(e.target)}function ae(e){se(e.target)}function oe(e){e.removeEventListener(`dispose`,ie),M(e),ce(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function se(e){e.removeEventListener(`dispose`,ae),M(e),ue(e)}function ce(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&le(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function le(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function ue(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&oe(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let de=0;function fe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function pe(t,r){let i=f.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&i.__version!==t.version){let e=t.image;if(e===null)I(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)I(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Se(i,t,r);return}}else t.isExternalTexture&&(i.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,i.__webglTexture,e.TEXTURE0+r)}function me(t,r){let i=f.get(t);t.version>0&&i.__version!==t.version?Ce(i,t,r):n.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture,e.TEXTURE0+r)}let he={[r]:e.REPEAT,[i]:e.CLAMP_TO_EDGE,[a]:e.MIRRORED_REPEAT},ge={[o]:e.NEAREST,[s]:e.NEAREST_MIPMAP_NEAREST,[c]:e.NEAREST_MIPMAP_LINEAR,[l]:e.LINEAR,[u]:e.LINEAR_MIPMAP_NEAREST,[d]:e.LINEAR_MIPMAP_LINEAR},_e={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ve(n,r){let i=r.magFilter,a=r.minFilter;if(r.type===1015&&r.format!==1026&&r.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((i!==1003||a!==1003&&a!==1004)&&on(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),i=o,a=a!==1003&&a!==1006&&r.mipmaps.length>0?s:o),e.texParameteri(n,e.TEXTURE_WRAP_S,he[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,he[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,he[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ge[i]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ge[a]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,_e[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||f.get(r).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,p.getMaxAnisotropy())),f.get(r).__currentAnisotropy=r.anisotropy}}}function ye(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ie),re(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=fe(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&le(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function be(e,t,n){return Math.floor(Math.floor(e/n)/t)}function xe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=be(n.start,r.width,4),c=be(t.start,r.width,4);n.start<=i+1&&a===c&&be(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function Se(t,r,i){let a=e.TEXTURE_2D;(r.isDataArrayTexture||r.isCompressedArrayTexture)&&(a=e.TEXTURE_2D_ARRAY),r.isData3DTexture&&(a=e.TEXTURE_3D);let o=ye(t,r),s=r.source;n.bindTexture(a,t.__webglTexture,e.TEXTURE0+i);let c=f.get(s);if(s.version!==c.__version||o===!0){if(n.activeTexture(e.TEXTURE0+i),!(typeof ImageBitmap<`u`&&r.image instanceof ImageBitmap)){let t=tr.getPrimaries(tr.workingColorSpace),i=r.colorSpace===``?null:tr.getPrimaries(r.colorSpace),a=r.colorSpace===``||t===i?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment);let l=D(r.image,!1,p.maxTextureSize);l=it(r,l);let u=m.convert(r.format,r.colorSpace),d=m.convert(r.type),f=te(r.internalFormat,u,d,r.normalized,r.colorSpace,r.isVideoTexture);ve(a,r);let h,g=r.mipmaps,_=r.isVideoTexture!==!0,v=c.__version===void 0||o===!0,y=s.dataReady,x=j(r,l);if(r.isDepthTexture)f=ne(r.format===k,r.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,f,l.width,l.height):n.texImage2D(e.TEXTURE_2D,0,f,l.width,l.height,0,u,d,null));else if(r.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,d,h.data):n.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,u,d,h.data);r.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,x,f,l.width,l.height),y&&xe(r,l,u,d)):n.texImage2D(e.TEXTURE_2D,0,f,l.width,l.height,0,u,d,l.data)}else if(r.isCompressedTexture){if(r.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,g[0].width,g[0].height,l.depth);for(let t=0,i=g.length;t<i;t++)if(h=g[t],r.format!==1023){if(u!==null){if(_){if(y){if(r.layerUpdates.size>0){let i=mg(h.width,h.height,r.format,r.type);for(let a of r.layerUpdates){let r=h.data.subarray(a*i/h.data.BYTES_PER_ELEMENT,(a+1)*i/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,u,r)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,l.depth,u,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,l.depth,0,h.data,0,0)}else I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,l.depth,u,d,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,l.depth,0,u,d,h.data);r.layerUpdates.size>0&&r.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],r.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,d,h.data):n.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,u,d,h.data):u===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,u,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,h.data)}}else if(r.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,l.width,l.height,l.depth),y){if(r.layerUpdates.size>0){let t=mg(l.width,l.height,r.format,r.type);for(let i of r.layerUpdates){let r=l.data.subarray(i*t/l.data.BYTES_PER_ELEMENT,(i+1)*t/l.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,l.width,l.height,1,u,d,r)}r.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,l.width,l.height,l.depth,u,d,l.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,f,l.width,l.height,l.depth,0,u,d,l.data)}else if(r.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,x,f,l.width,l.height,l.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,l.width,l.height,l.depth,u,d,l.data)):n.texImage3D(e.TEXTURE_3D,0,f,l.width,l.height,l.depth,0,u,d,l.data);else if(r.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,x,f,l.width,l.height);else{let t=l.width,r=l.height;for(let i=0;i<x;i++)n.texImage2D(e.TEXTURE_2D,i,f,t,r,0,u,d,null),t>>=1,r>>=1}}}else if(r.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),l.hasAttribute(`drawable`)||l.setAttribute(`drawable`,``),l.parentNode!==i){i.appendChild(l),b.add(r),i.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(l)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let o=Math.ceil(a.width),s=Math.ceil(a.height);if(o===0||s===0)return;(v||t.__width!==o||t.__height!==s)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,o,s,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=o,t.__height=s),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,l,{width:o,height:s}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=at(g[0]);n.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,u,d,h):n.texImage2D(e.TEXTURE_2D,t,f,u,d,h);r.generateMipmaps=!1}else if(_){if(v){let t=at(l);n.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,u,d,l)}else n.texImage2D(e.TEXTURE_2D,0,f,u,d,l);O(r)&&r.mipmapsAutoUpdate===!0&&A(a),c.__version=s.version,r.onUpdate&&r.onUpdate(r)}t.__version=r.version}function Ce(t,r,i){if(r.image.length!==6)return;let a=ye(t,r),o=r.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+i);let s=f.get(o);if(o.version!==s.__version||a===!0){n.activeTexture(e.TEXTURE0+i);let t=tr.getPrimaries(tr.workingColorSpace),c=r.colorSpace===``?null:tr.getPrimaries(r.colorSpace),l=r.colorSpace===``||t===c?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=r.isCompressedTexture||r.image[0].isCompressedTexture,d=r.image[0]&&r.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!u&&!d?f[e]=D(r.image[e],!0,p.maxCubemapSize):f[e]=d?r.image[e].image:r.image[e],f[e]=it(r,f[e]);let h=f[0],g=m.convert(r.format,r.colorSpace),_=m.convert(r.type),v=te(r.internalFormat,g,_,r.normalized,r.colorSpace),y=r.isVideoTexture!==!0,b=s.__version===void 0||a===!0,x=o.dataReady,S=j(r,h),C;if(ve(e.TEXTURE_CUBE_MAP,r),r.isDepthTexture){if(v=ne(r.format===k,r.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(u){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let i=0;i<C.length;i++){let a=C[i];r.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,v,a.width,a.height,0,g,_,a.data):g===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,v,a.width,a.height,0,a.data)}}}else{if(C=r.mipmaps,y&&b){C.length>0&&S++;let t=at(f[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(d){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(r)&&r.mipmapsAutoUpdate===!0&&A(e.TEXTURE_CUBE_MAP),s.__version=o.version,r.onUpdate&&r.onUpdate(r)}t.__version=r.version}function we(t,r,i,a,o,s){let c=m.convert(i.format,i.colorSpace),l=m.convert(i.type),u=te(i.internalFormat,c,l,i.normalized,i.colorSpace),d=f.get(r),p=f.get(i);if(p.__renderTarget=r,!d.__hasExternalTextures){let t=Math.max(1,r.width>>s),i=Math.max(1,r.height>>s);o===e.TEXTURE_3D||o===e.TEXTURE_2D_ARRAY?n.texImage3D(o,s,u,t,i,r.depth,0,c,l,null):n.texImage2D(o,s,u,t,i,0,c,l,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),rt(r)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,a,o,p.__webglTexture,0,nt(r)):(o===e.TEXTURE_2D||o>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&o<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,a,o,p.__webglTexture,s),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Te(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ne(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;rt(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,nt(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,nt(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=te(a.internalFormat,o,s,a.normalized,a.colorSpace);rt(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,nt(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,nt(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ee(t,r,i){let a=r.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(r.depthTexture&&r.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let o=f.get(r.depthTexture);o.__renderTarget=r;let s=a?r.depthTexture.image[0]:r.depthTexture.image;o.__webglTexture&&s.width===r.width&&s.height===r.height||(s.width=r.width,s.height=r.height,r.depthTexture.needsUpdate=!0),a?me(r.depthTexture,0):pe(r.depthTexture,0);let c=o.__webglTexture,l=nt(r),u=a?e.TEXTURE_CUBE_MAP_POSITIVE_X+i:e.TEXTURE_2D,d=r.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(r.depthTexture.format===1026)rt(r)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,d,u,c,0,l):e.framebufferTexture2D(e.FRAMEBUFFER,d,u,c,0);else if(r.depthTexture.format===1027)rt(r)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,d,u,c,0,l):e.framebufferTexture2D(e.FRAMEBUFFER,d,u,c,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function et(t){let r=f.get(t),i=t.isWebGLCubeRenderTarget===!0;if(r.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(r.__depthDisposeCallback&&r.__depthDisposeCallback(),e){let t=()=>{delete r.__boundDepthTexture,delete r.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),r.__depthDisposeCallback=t}r.__boundDepthTexture=e}if(t.depthTexture&&!r.__autoAllocateDepthBuffer){if(i)for(let e=0;e<6;e++)Ee(r.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Ee(r.__webglFramebuffer[0],t,0):Ee(r.__webglFramebuffer,t,0)}else if(i){r.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[i]),r.__webglDepthbuffer[i]===void 0)r.__webglDepthbuffer[i]=e.createRenderbuffer(),Te(r.__webglDepthbuffer[i],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=r.__webglDepthbuffer[i];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer),r.__webglDepthbuffer===void 0)r.__webglDepthbuffer=e.createRenderbuffer(),Te(r.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=r.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,i)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let tt=[];function nt(e){return Math.min(p.maxSamples,e.samples)}function rt(e){let n=f.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function it(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(tr.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&I(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):L(`WebGLTextures: Unsupported texture color space:`,n)),t}function at(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=de;return e>=p.maxTextures&&I(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),de+=1,e},this.resetTextureUnits=function(){de=0},this.getTextureUnits=function(){return de},this.setTextureUnits=function(e){de=e},this.setTexture2D=pe,this.setTexture2DArray=function(t,r){let i=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&i.__version!==t.version?Se(i,t,r):(t.isExternalTexture&&(i.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,i.__webglTexture,e.TEXTURE0+r))},this.setTexture3D=function(t,r){let i=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&i.__version!==t.version?Se(i,t,r):n.bindTexture(e.TEXTURE_3D,i.__webglTexture,e.TEXTURE0+r)},this.setTextureCube=me,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&we(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&et(t)},this.setupRenderTarget=function(t){let r=t.texture,i=f.get(t),a=f.get(r);t.addEventListener(`dispose`,ae),re(t);let o=t.textures,s=t.isWebGLCubeRenderTarget===!0,c=o.length>1;if(c||(a.__webglTexture===void 0&&(a.__webglTexture=e.createTexture()),a.__version=r.version,h.memory.textures++),s){i.__webglFramebuffer=[];for(let t=0;t<6;t++)if(r.mipmaps.length>0){i.__webglFramebuffer[t]=[];for(let n=0;n<r.mipmaps.length;n++)i.__webglFramebuffer[t][n]=e.createFramebuffer()}else i.__webglFramebuffer[t]=e.createFramebuffer()}else{if(r.mipmaps.length>0){i.__webglFramebuffer=[];for(let t=0;t<r.mipmaps.length;t++)i.__webglFramebuffer[t]=e.createFramebuffer()}else i.__webglFramebuffer=e.createFramebuffer();if(c)for(let t=0,n=o.length;t<n;t++){let n=f.get(o[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&rt(t)===!1){i.__webglMultisampledFramebuffer=e.createFramebuffer(),i.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,i.__webglMultisampledFramebuffer);for(let n=0;n<o.length;n++){let r=o[n];i.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,i.__webglColorRenderbuffer[n]);let a=m.convert(r.format,r.colorSpace),s=m.convert(r.type),c=te(r.internalFormat,a,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=nt(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,i.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(i.__webglDepthRenderbuffer=e.createRenderbuffer(),Te(i.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(s){n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture),ve(e.TEXTURE_CUBE_MAP,r);for(let n=0;n<6;n++)if(r.mipmaps.length>0)for(let a=0;a<r.mipmaps.length;a++)we(i.__webglFramebuffer[n][a],t,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,a);else we(i.__webglFramebuffer[n],t,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(r)?A(e.TEXTURE_CUBE_MAP):r.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),n.unbindTexture()}else if(c){for(let r=0,a=o.length;r<a;r++){let a=o[r],s=f.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),ve(c,a),we(i.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+r,c,0),O(a)&&A(c)}n.unbindTexture()}else{let o=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(o=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(o,a.__webglTexture),ve(o,r),r.mipmaps.length>0)for(let n=0;n<r.mipmaps.length;n++)we(i.__webglFramebuffer[n],t,r,e.COLOR_ATTACHMENT0,o,n);else we(i.__webglFramebuffer,t,r,e.COLOR_ATTACHMENT0,o,0);O(r)?A(o):r.mipmaps.length>0&&e.texParameteri(o,e.TEXTURE_MAX_LEVEL,r.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&et(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let r=0,i=t.length;r<i;r++){let i=t[r];if(O(i)&&i.mipmapsAutoUpdate===!0){let t=ee(e),r=f.get(i).__webglTexture;n.bindTexture(t,r),A(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(rt(t)===!1){let r=t.textures,i=t.width,a=t.height,o=e.COLOR_BUFFER_BIT,s=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,c=f.get(t),l=r.length>1;if(l)for(let t=0;t<r.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,c.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,c.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,c.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,c.__webglFramebuffer);for(let n=0;n<r.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(o|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(o|=e.STENCIL_BUFFER_BIT)),l){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,c.__webglColorRenderbuffer[n]);let t=f.get(r[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,i,a,0,0,i,a,o,e.NEAREST),_===!0&&(tt.length=0,tt.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&tt.push(s),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,tt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),l)for(let t=0;t<r.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,c.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,c.__webglColorRenderbuffer[t]);let i=f.get(r[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,i,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,c.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=we,this.useMultisampledRTT=rt,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?se(t):oe(t))}C.clear(),b.clear()}}function f2(e,t){return{convert:function(n,r=``){let i,a=tr.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var p2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m2=`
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

}`,h2=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new lu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new fp({vertexShader:p2,fragmentShader:m2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ac(new ep(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},g2=class extends ln{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,g=new h2,v={},y=t.getContextAttributes(),b=null,x=null,C=[],w=[],T=new z,E=null,A=null,ee=new fh;ee.viewport=new fr;let te=new fh;te.viewport=new fr;let ne=[ee,te],j=new Eh,re=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new xi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new xi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new xi,C[e]=t),t.getHandSpace()};function ie(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ae(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,ae),r.removeEventListener(`inputsourceschange`,oe);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}re=null,M=null,g.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,d=null,u=null,r=null,x=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?p:d},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,ae),r.addEventListener(`inputsourceschange`,oe),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?k:O,a=y.stencil?S:_);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new mr(d.textureWidth,d.textureHeight,{format:D,type:f,depthTexture:new su(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new mr(p.framebufferWidth,p.framebufferHeight,{format:D,type:f,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ue.setContext(r),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function oe(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),j.near=te.near=ee.near=t,j.far=te.far=ee.far=n,(re!==j.near||M!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),re=j.near,M=j.far),j.layers.mask=e.layers.mask|6,ee.layers.mask=j.layers.mask&-5,te.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;se(j,i);for(let e=0;e<a.length;e++)se(a[e],i);j.projectionMatrix.copy(ee.projectionMatrix),j.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ce(e,j,i)};function ce(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=pn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||p!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(j)},this.getCameraTexture=function(e){return v[e]};let le=null,ue=new gg;ue.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=ne[n];o===void 0&&(o=new fh,o.layers.enable(n),o.viewport=new fr,ne[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new lu,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},_2=new H,v2=new V;v2.set(-1,0,0,0,1,0,0,0,1);function y2(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(_2.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(v2),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,cp(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function b2(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?I(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):I(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var x2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),S2=null;function C2(){return S2===null&&(S2=new yc(x2,16,16,te,y),S2.name=`DFG_LUT`,S2.minFilter=l,S2.magFilter=l,S2.wrapS=i,S2.wrapT=i,S2.generateMipmaps=!1,S2.needsUpdate=!0),S2}var w2=class{constructor(e={}){let{canvas:t=tn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:m=f}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);g=n.getContextAttributes().alpha}else g=a;let v=m,C=new Set([j,ne,ee]),w=new Set([f,_,h,S,b,x]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},O=null,k=null,A=[],te=[],re=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,ie=!1,ae=null,oe=null,se=null,ce=null;this._outputColorSpace=_t;let le=0,ue=0,de=null,fe=-1,pe=null,me=new fr,he=new fr,ge=null,_e=new U(0),ve=0,ye=t.width,be=t.height,xe=1,Se=null,Ce=null,we=new fr(0,0,ye,be),Te=new fr(0,0,ye,be),Ee=!1,et=new cl,tt=new ul,nt=!1,rt=!1,it=new H,at=new B,ot=new fr,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function lt(){return de===null?xe:1}let N=n;function ut(e,n){return t.getContext(e,n)}let dt,ft,P,pt,F,mt,ht,gt,vt,yt,bt,xt,St,Ct,Tt,Et,en,nn,an,on,cn,ln,un;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,pn,!1),t.addEventListener(`webglcontextrestored`,mn,!1),t.addEventListener(`webglcontextcreationerror`,R,!1),N===null){let t=`webgl2`;if((N=ut(t,e))===null)throw ut(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}dn()}catch(e){throw t.removeEventListener(`webglcontextlost`,pn,!1),t.removeEventListener(`webglcontextrestored`,mn,!1),t.removeEventListener(`webglcontextcreationerror`,R,!1),L(`WebGLRenderer: `+e.message),e}function dn(){dt=new T_(N),dt.init(),cn=new f2(N,dt),ft=new u_(N,dt,e,cn),P=new u2(N,dt),ft.reversedDepthBuffer&&p&&P.buffers.depth.setReversed(!0),oe=N.createFramebuffer(),se=N.createFramebuffer(),ce=N.createFramebuffer(),pt=new t1(N),F=new _y,mt=new d2(N,dt,P,F,ft,cn,pt),ht=new w_(M),gt=new _g(N),ln=new c_(N,gt),vt=new E_(N,gt,pt,ln),yt=new r1(N,vt,gt,ln,pt),nn=new n1(N,ft,mt),Tt=new d_(F),bt=new gy(M,ht,dt,ft,ln,Tt),xt=new y2(M,F),St=new xy,Ct=new t2(dt),en=new s_(M,ht,P,yt,g,s),Et=new l2(M,yt,ft),un=new b2(N,pt,ft,P),an=new l_(N,dt,pt),on=new e1(N,dt,pt),pt.programs=bt.programs,M.capabilities=ft,M.extensions=dt,M.properties=F,M.renderLists=St,M.shadowMap=Et,M.state=P,M.info=pt}v!==1009&&(re=new a1(v,t.width,t.height,o,r,i));let fn=new g2(M,N);this.xr=fn,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(e){e!==void 0&&e!==xe&&(xe=e,this.setSize(ye,be,!1))},this.getSize=function(e){return e.set(ye,be)},this.setSize=function(e,n,r=!0){fn.isPresenting?I(`WebGLRenderer: Can't change size while VR device is presenting.`):(ye=e,be=n,t.width=Math.floor(e*xe),t.height=Math.floor(n*xe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),re!==null&&re.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ye*xe,be*xe).floor()},this.setDrawingBufferSize=function(e,n,r){ye=e,be=n,xe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),re!==null&&re.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(v===1009)L(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){I(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}re.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(me)},this.getViewport=function(e){return e.copy(we)},this.setViewport=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),P.viewport(me.copy(we).multiplyScalar(lt()).round())},this.getScissor=function(e){return e.copy(Te)},this.setScissor=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),P.scissor(he.copy(Te).multiplyScalar(lt()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(e){P.setScissorTest(Ee=e)},this.setOpaqueSort=function(e){Se=e},this.setTransparentSort=function(e){Ce=e},this.getClearColor=function(e){return e.copy(en.getClearColor())},this.setClearColor=function(){en.setClearColor(...arguments)},this.getClearAlpha=function(){return en.getClearAlpha()},this.setClearAlpha=function(){en.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(de!==null){let t=de.texture.format;e=C.has(t)}if(e){let e=de.texture.type,t=w.has(e),n=en.getClearColor(),r=en.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,N.clearBufferuiv(N.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,N.clearBufferiv(N.COLOR,0,E))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ae=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,pn,!1),t.removeEventListener(`webglcontextrestored`,mn,!1),t.removeEventListener(`webglcontextcreationerror`,R,!1),re!==null&&re.dispose(),en.dispose(),St.dispose(),Ct.dispose(),mt.dispose(),F.dispose(),ht.dispose(),yt.dispose(),vt.dispose(),ln.dispose(),un.dispose(),bt.dispose(),fn.dispose(),fn.removeEventListener(`sessionstart`,vn),fn.removeEventListener(`sessionend`,yn),bn.stop()};function pn(e){e.preventDefault(),rn(`WebGLRenderer: Context Lost.`),ie=!0}function mn(){rn(`WebGLRenderer: Context Restored.`),ie=!1;let e=pt.autoReset,t=Et.enabled,n=Et.autoUpdate,r=Et.needsUpdate,i=Et.type;dn(),pt.autoReset=e,Et.enabled=t,Et.autoUpdate=n,Et.needsUpdate=r,Et.type=i}function R(e){L(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function hn(e){let t=e.target;t.removeEventListener(`dispose`,hn),function(e){(function(e){let t=F.get(e).programs;t!==void 0&&(t.forEach(function(e){bt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&bt.releaseShaderCache(e)})(e),F.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=st);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=rr(e,t,n,r,i);P.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=vt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ln.setup(i,r,s,n,c);let h,g=an;if(c!==null&&(h=gt.get(c),(g=on).setIndex(h)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*lt()),g.setMode(N.LINES)):g.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*lt()),i.isLineSegments?g.setMode(N.LINES):i.isLineLoop?g.setMode(N.LINE_LOOP):g.setMode(N.LINE_STRIP)}else i.isPoints?g.setMode(N.POINTS):i.isSprite&&g.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(dt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?gt.get(c).bytesPerElement:1,o=F.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function gn(e,t,n,r){ae!==null&&e.isNodeMaterial&&ae.setObject(r,e),nt===!0&&Tt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tn(e,t,r),e.side=0,e.needsUpdate=!0,Tn(e,t,r),e.side=2):Tn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ae!==null&&ae.renderStart(e,t,n),k=Ct.get(n),k.init(t),te.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),ae!==null&&ae.updateLights(k.state.lightsArray),rt=this.localClippingEnabled,(nt=Tt.init(this.clippingPlanes,rt))===!0&&Tt.setGlobalState(this.clippingPlanes,t),ae!==null&&Et.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];gn(o,n,t,e),r.add(o)}else gn(i,n,t,e),r.add(i)}}),k=te.pop(),ae!==null&&ae.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=F.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}dt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let _n=null;function vn(){bn.stop()}function yn(){bn.start()}let bn=new gg;bn.setAnimationLoop(function(e){_n&&_n(e)}),typeof self<`u`&&bn.setContext(self),this.setAnimationLoop=function(e){_n=e,fn.setAnimationLoop(e),e===null?bn.stop():bn.start()},fn.addEventListener(`sessionstart`,vn),fn.addEventListener(`sessionend`,yn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){L(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ie===!0)return;ae!==null&&ae.renderStart(e,t);let n=fn.enabled===!0&&fn.isPresenting===!0,r=re!==null&&(de===null||n)&&re.begin(M,de);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),fn.enabled===!0&&fn.isPresenting===!0&&(re===null||re.isCompositing()===!1)&&(fn.cameraAutoUpdate===!0&&fn.updateCamera(t),t=fn.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,de),k=Ct.get(e,te.length),k.init(t),k.state.textureUnits=mt.getTextureUnits(),te.push(k),it.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?tt.setFromArrayCamera(t):et.setFromProjectionMatrix(it,wt,t.reversedDepth),rt=this.localClippingEnabled,nt=Tt.init(this.clippingPlanes,rt),O=St.get(e,A.length),O.init(),A.push(O),this.info.render.frame++,fn.enabled===!0&&fn.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&xn(e,t,-1/0,M.sortObjects)}xn(e,t,0,M.sortObjects),O.finish(),ae!==null&&ae.updateLights(k.state.lightsArray),M.sortObjects===!0&&O.sort(Se,Ce),(ct=fn.enabled===!1||fn.isPresenting===!1||fn.hasDepthSensing()===!1)&&en.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),nt===!0&&Tt.beginShadows();let i=k.state.shadowsArray;if(Et.render(i,e,t),nt===!0&&Tt.endShadows(),(r&&re.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Sn(n,r,e,i[t]);ct&&en.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];z(O,e,n,n.viewport)}}else r.length>0&&Sn(n,r,e,t),ct&&en.render(e),z(O,e,t)}de!==null&&ue===0&&(mt.updateMultisampleRenderTarget(de),mt.updateRenderTargetMipmap(de)),r&&re.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),ln.resetDefaultState(),fe=-1,pe=null,te.pop(),te.length>0?(k=te[te.length-1],mt.setTextureUnits(k.state.textureUnits),nt===!0&&Tt.setGlobalState(M.clippingPlanes,k.state.camera)):k=null,A.pop(),O=A.length>0?A[A.length-1]:null,ae!==null&&ae.renderEnd()};function xn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?tt:et;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ot.setFromMatrixPosition(e.matrixWorld).applyMatrix4(it);let i=yt.update(e),a=e.material;a.visible&&O.push(e,i,a,n,ot.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?tt:et;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=yt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ot.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ot.copy(e.boundingSphere.center)),ot.applyMatrix4(e.matrixWorld).applyMatrix4(it)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,ot.z,s,t)}}else a.visible&&O.push(e,i,a,n,ot.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)xn(i[e],t,n,r)}function z(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),nt===!0&&Tt.setGlobalState(M.clippingPlanes,n),r&&P.viewport(me.copy(r)),i.length>0&&Cn(i,t,n),a.length>0&&Cn(a,t,n),o.length>0&&Cn(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function Sn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=dt.has(`EXT_color_buffer_half_float`)||dt.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new mr(1,1,{generateMipmaps:!0,type:e?y:f,minFilter:d,samples:Math.max(4,ft.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tr.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||me;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),c=M.getActiveCubeFace(),l=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(_e),(ve=M.getClearAlpha())<1&&M.setClearColor(0xffffff,.5),M.clear(),ct&&en.render(n);let u=M.toneMapping;M.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),nt===!0&&Tt.setGlobalState(M.clippingPlanes,r),Cn(e,n,r),mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a),dt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,wn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a))}M.setRenderTarget(s,c,l),M.setClearColor(_e,ve),p!==void 0&&(r.viewport=p),M.toneMapping=u}function Cn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&wn(o,t,n,s,l,c)}}function wn(e,t,n,r,i,a){ae!==null&&i.isNodeMaterial&&ae.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function V(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tn(e,t,n){t.isScene!==!0&&(t=st);let r=F.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=bt.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=bt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ht.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,hn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return nr(e,s),d}else s.uniforms=bt.getUniforms(e),ae!==null&&e.isNodeMaterial&&ae.build(e,n,s),e.onBeforeCompile(s,M),d=bt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Tt.uniform),nr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=V(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function En(e,t,n,r,i){let a=F.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function er(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=mv.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function nr(e,t){let n=F.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function rr(e,t,n,r,i){t.isScene!==!0&&(t=st),mt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=de===null?M.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:tr.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ht.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(h=M.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=F.get(r),y=k.state.lights;if(nt===!0&&(rt===!0||e!==pe)){let t=e===pe&&r.id===fe;Tt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Tt.numPlanes||v.numIntersection!==Tt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===V(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?En(r,t,i,s,h):Tn(r,t,i),ae&&r.isNodeMaterial&&ae.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(P.useProgram(S.program)&&(T=w=C=!0),r.id!==fe&&(fe=r.id,w=!0),C||pe!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(N,`projectionMatrix`,e.projectionMatrix),E.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(N,at.setFromMatrixPosition(e.matrixWorld)),ft.logarithmicDepthBuffer&&E.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),pe!==e&&(pe=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(N,`sunShadowMap`,y.state.sunShadowMap,mt),y.state.directionalShadowMap.length>0&&E.setValue(N,`directionalShadowMap`,y.state.directionalShadowMap,mt),y.state.spotShadowMap.length>0&&E.setValue(N,`spotShadowMap`,y.state.spotShadowMap,mt),y.state.pointShadowMap.length>0&&E.setValue(N,`pointShadowMap`,y.state.pointShadowMap,mt)),i.isSkinnedMesh){E.setOptional(N,i,`bindMatrix`),E.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(N,`boneTexture`,e.boneTexture,mt))}i.isBatchedMesh&&(E.setOptional(N,i,`batchingTexture`),E.setValue(N,`batchingTexture`,i._matricesTexture,mt),E.setOptional(N,i,`batchingIdTexture`),E.setValue(N,`batchingIdTexture`,i._indirectTexture,mt),E.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(N,`batchingColorTexture`,i._colorsTexture,mt));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&nn.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(N,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=C2()),w){if(E.setValue(N,`toneMappingExposure`,M.toneMappingExposure),v.needsLights&&ir(O,T),a&&r.fog===!0&&xt.refreshFogUniforms(O,a),xt.refreshMaterialUniforms(O,r,xe,be,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}mv.upload(N,er(v),O,mt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(mv.upload(N,er(v),O,mt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(N,`center`,i.center),E.setValue(N,`modelViewMatrix`,i.modelViewMatrix),E.setValue(N,`normalMatrix`,i.normalMatrix),E.setValue(N,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];un.update(n,S),un.bind(n,S)}}return S}function ir(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return ue},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(e,t,n){let r=F.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),F.get(e.texture).__webglTexture=t,F.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=F.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){de=e,le=t,ue=n;let r=null,i=!1,a=!1;if(e){let o=F.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest,P.viewport(me),P.scissor(he),P.setScissorTest(ge),fe=-1;return}if(o.__webglFramebuffer===void 0)mt.setupRenderTarget(e);else if(o.__hasExternalTextures)mt.rebindTextures(e,F.get(e.texture).__webglTexture,F.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&F.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);mt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=F.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&mt.useMultisampledRTT(e)===!1?F.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest}else me.copy(we).multiplyScalar(xe).round(),he.copy(Te).multiplyScalar(xe).round(),ge=Ee;if(n!==0&&(r=oe),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(me),P.scissor(he),P.setScissorTest(ge),i){let r=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=F.get(e.textures[t]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}fe=-1};function ar(e){let t=F.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ft.textureFormatReadable(e.format),t.__typeReadable=ft.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let u=ar(o);if(u.__formatReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,cn.convert(c),cn.convert(l),a)}finally{P.bindFramebuffer(N.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let f=ar(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,cn.convert(u),cn.convert(d),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),P.bindFramebuffer(N.READ_FRAMEBUFFER,o);let m=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await sn(N,m,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(p),N.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;mt.setTexture2D(e,0),P.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=cn.convert(t.format),_=cn.convert(t.type),v;t.isData3DTexture?(mt.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(mt.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(mt.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=F.get(e),r=F.get(t),h=F.get(n.__renderTarget),g=F.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||F.has(e)){let n=F.get(e),r=F.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,se),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,ce);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){F.get(e).__webglFramebuffer===void 0&&mt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?mt.setTextureCube(e,0):e.isData3DTexture?mt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?mt.setTexture2DArray(e,0):mt.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){le=0,ue=0,de=null,P.reset(),ln.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return wt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tr._getDrawingBufferColorSpace(e),t.unpackColorSpace=tr._getUnpackColorSpace()}},T2=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255),E2={line:`#111111`,lw:1.6,wobble:0,breakup:0,inner:1,detail:1,shadow:`#6a6070`,shadeMix:.5,steps:2,shade:0,scale:1,shadeStr:.6,sat:1,contrast:1,grain:.03,paper:0,ramp:null,rampAmt:0,fog:`#cccccc`,fogD:0,skyA:`#88aacc`,skyB:`#eeddcc`,special:0,gloss:0,levels:0,scan:0,chroma:0,vig:.15,boil:0,bloom:0,pixel:1,clouds:0,warm:1,stars:0,tint:`#ffffff`,glow:`#ffb060`},e4=(e,t,n,r,i)=>({slug:e,name:t,note:n,family:r,...E2,...i}),t4=[e4(`sludge`,`Sludge`,`after the game Sludge Life`,`alley`,{line:`#1c1220`,lw:1.25,shadow:`#6a3f6e`,shadeMix:.66,sat:1.12,contrast:1.08,tint:`#fff2e4`,fog:`#a8906a`,fogD:.016,skyA:`#5f8a5c`,skyB:`#f0a184`,scan:.1,chroma:1.3,pixel:2,grain:.05,vig:.3,special:5,levels:14}),e4(`sludge-2`,`Ciggy Beach`,`after Sludge Life 2`,`alley`,{line:`#1a0f22`,lw:1.3,shadow:`#7a2f7e`,shadeMix:.62,sat:1.25,tint:`#fff0ee`,fog:`#ff9fc4`,fogD:.012,skyA:`#1f9a72`,skyB:`#ffa0d0`,chroma:.9,grain:.035,vig:.2,pixel:1.5,special:5,levels:18,clouds:.3}),e4(`photograph`,`Photograph`,`path-traced light, a real lens`,`table`,{lw:0,sat:1,grain:.02}),e4(`record-shop`,`Flat Pack`,`flat fills, black contour`,`line`,{line:`#0b0b0d`,lw:1.9,shadow:`#1f2f3c`,shadeMix:.2,sat:1.12,contrast:1.05,grain:.045,paper:.25,skyA:`#a8cfdc`,skyB:`#e9e2d0`,fog:`#e5e0d2`,vig:.04}),e4(`ligne-claire`,`Ligne Claire`,`one even line, no hatching`,`office`,{line:`#17130f`,lw:1.55,shadow:`#c9b98f`,shadeMix:.16,steps:1,sat:.92,tint:`#fffaf0`,paper:.5,grain:.02,skyA:`#9fd0e4`,skyB:`#fbeecb`,fog:`#f7ecd0`,fogD:.004,vig:0,clouds:.8}),e4(`mars-express`,`Mars Express`,`after the film`,`cold`,{line:`#101a26`,lw:1,inner:.75,shadow:`#243f63`,shadeMix:.68,sat:.86,contrast:1.06,tint:`#eaf6ff`,gloss:.5,bloom:.8,fog:`#2c5f74`,fogD:.018,skyA:`#0f2036`,skyB:`#e58a57`,vig:.2,grain:.012,glow:`#ff9a52`}),e4(`desert-ink`,`Desert Ink`,`after Moebius`,`lab`,{line:`#141210`,lw:1.9,wobble:1.5,breakup:.22,shadow:`#66705f`,shadeMix:.72,shade:5,shadeStr:.7,sat:.95,paper:1,grain:.03,tint:`#fff4e2`,skyA:`#6fa9bd`,skyB:`#f6d9b0`,fog:`#f1cfa0`,fogD:.006,vig:.05,clouds:1}),e4(`bathhouse`,`Pink Scratch`,`scratchy line, coloured noise`,`dishpit`,{line:`#1b1626`,lw:1.15,wobble:2.6,breakup:.12,detail:1,shadow:`#b03a78`,shadeMix:.42,sat:1.12,grain:.085,tint:`#fff2f6`,skyA:`#e2508f`,skyB:`#f7b3cf`,fog:`#e97fae`,fogD:.004,boil:6,vig:.04}),e4(`gridlock`,`Dense Pen`,`dense, dirty, hand-hatched`,`dock`,{line:`#1d1713`,lw:1.15,wobble:1.1,breakup:.05,shadow:`#4d4338`,shadeMix:.5,shade:6,scale:1.5,shadeStr:.55,sat:.88,tint:`#f6ecda`,paper:.7,grain:.05,skyA:`#8b9aa0`,skyB:`#dccfb4`,fog:`#b9ad97`,fogD:.01,vig:.14,clouds:.5}),e4(`bottle-ink`,`Bottle Ink`,`spotted blacks, loud primaries`,`pastry`,{line:`#050505`,lw:1.9,wobble:.7,shadow:`#000000`,shadeMix:1,shade:3,shadeStr:1,sat:1.32,contrast:1.1,paper:.2,grain:.02,skyA:`#f9bd12`,skyB:`#f9bd12`,fog:`#f9bd12`,vig:0}),e4(`night-vendor`,`Pulp Manga`,`pulp manga after dark`,`cinema`,{line:`#05030c`,lw:2.1,wobble:.5,shadow:`#3a1f86`,shadeMix:.74,shade:4,scale:1,shadeStr:.8,sat:1.28,contrast:1.16,tint:`#fbeaff`,gloss:1,bloom:.5,grain:.03,skyA:`#0a14b8`,skyB:`#3a1c9c`,fog:`#1626c8`,fogD:.012,vig:.2,stars:.5,glow:`#ff3a4a`}),e4(`terminal`,`Terminal`,`every pixel is a character`,`cold`,{line:`#000000`,lw:1,special:1,ramp:[`#020a06`,`#07371f`,`#1f9e55`,`#c6ffd0`],rampAmt:1,scan:.15,vig:.35,skyA:`#02110a`,skyB:`#063018`,fog:`#02110a`,fogD:.01,contrast:1.2}),e4(`blueprint`,`Blueprint`,`white line on cyan`,`office`,{line:`#eef6ff`,lw:1.1,wobble:.4,special:2,ramp:[`#0c2f78`,`#124096`,`#1a4da8`,`#2a62bf`],rampAmt:1,shade:1,scale:.8,shadeStr:0,shadow:`#0c2f78`,shadeMix:.5,paper:.8,skyA:`#124096`,skyB:`#124096`,fog:`#124096`,fogD:.008,vig:.15}),e4(`thermal`,`Thermal`,`who touched the pan`,`cold`,{line:`#120030`,lw:.8,inner:.4,special:7,ramp:[`#0a0050`,`#a01090`,`#ff7a18`,`#fff8b0`],rampAmt:1,contrast:1.2,grain:.06,scan:.08,skyA:`#0a0050`,skyB:`#3a0a78`,fog:`#0a0050`,fogD:.015,bloom:.6}),e4(`riso`,`Risograph`,`two inks, badly aligned`,`pastry`,{line:`#1d3fa8`,lw:1.5,ramp:[`#1d3fa8`,`#8a4aa0`,`#ff5f6d`,`#fff3dc`],rampAmt:.92,shade:4,scale:.75,shadeStr:.55,shadow:`#1d3fa8`,shadeMix:.5,chroma:2.6,grain:.12,paper:.6,skyA:`#ffb8a8`,skyB:`#fff3dc`,fog:`#fff3dc`,vig:0}),e4(`woodblock`,`Woodblock`,`after ukiyo-e prints`,`lab`,{line:`#1d2a44`,lw:1.7,wobble:1.2,breakup:.1,special:6,ramp:[`#1f3a5f`,`#6b8f8c`,`#e0b98a`,`#f4e6c8`],rampAmt:.5,shadow:`#3c5a74`,shadeMix:.4,sat:.8,paper:1,grain:.04,skyA:`#2b5a86`,skyB:`#f4dfc0`,fog:`#f0ddc0`,fogD:.008,vig:.06,clouds:1}),e4(`noir`,`Noir`,`only the light is white`,`cinema`,{line:`#000000`,lw:1.5,ramp:[`#000000`,`#101010`,`#c8c4bc`,`#f6f2ea`],rampAmt:1,contrast:1.7,shade:3,shadeStr:1,shadow:`#000000`,shadeMix:1,grain:.1,skyA:`#000000`,skyB:`#1a1a1a`,fog:`#000000`,fogD:.02,vig:.4,gloss:.6}),e4(`newsprint`,`Newsprint`,`four-colour comic dots`,`line`,{line:`#141018`,lw:2.2,shade:4,scale:1.5,shadeStr:.7,shadow:`#e4303a`,shadeMix:.45,sat:1.3,contrast:1.12,paper:.9,tint:`#fff3d6`,levels:5,chroma:1.2,skyA:`#48b4e0`,skyB:`#ffe27a`,fog:`#fff0c8`,vig:.02,clouds:.6}),e4(`watercolour`,`Watercolour`,`pigment that wandered off`,`dishpit`,{line:`#4a4654`,lw:1,wobble:2.2,breakup:.4,inner:.5,special:3,shadow:`#7f8fb8`,shadeMix:.42,sat:.82,tint:`#fffdf6`,paper:1,grain:.03,skyA:`#a9c8df`,skyB:`#fdf3e4`,fog:`#fbf4e8`,fogD:.014,vig:0,clouds:.7}),e4(`pencil`,`Pencil Test`,`drawn on twos`,`office`,{line:`#33312f`,lw:1.2,wobble:2.2,breakup:.25,ramp:[`#8c8a86`,`#c9c6c0`,`#efece5`,`#fbf9f4`],rampAmt:.93,shade:1,scale:1.2,shadeStr:.6,shadow:`#77746e`,shadeMix:.35,paper:1,grain:.05,boil:8,skyA:`#f7f5ef`,skyB:`#fbf9f4`,fog:`#fbf9f4`,fogD:.012,vig:0}),e4(`engraving`,`Banknote`,`cut into copper`,`lab`,{line:`#1f3a2c`,lw:1,ramp:[`#1f3a2c`,`#5f7f63`,`#c8d2b0`,`#eef0d8`],rampAmt:.94,shade:6,scale:.7,shadeStr:1,shadow:`#1f3a2c`,shadeMix:.4,paper:.7,skyA:`#b9c9a4`,skyB:`#eef0d8`,fog:`#dfe5c6`,fogD:.006,vig:.08,clouds:.8}),e4(`disc-one`,`Disc One`,`32-bit, no memory card`,`alley`,{line:`#000000`,lw:0,inner:0,special:5,levels:7,pixel:4.5,shadow:`#28304c`,shadeMix:.6,steps:4,sat:.9,fog:`#4a5470`,fogD:.045,skyA:`#2c3450`,skyB:`#8a7a8c`,grain:.02,vig:.15}),e4(`truck-art`,`Truck Art`,`Horn OK Please`,`dock`,{line:`#160a18`,lw:2.2,special:4,shadow:`#7a1040`,shadeMix:.5,sat:1.6,contrast:1.15,levels:6,tint:`#fff4d8`,skyA:`#0a8f8a`,skyB:`#ffc62a`,fog:`#ff7a3a`,vig:.05,gloss:.3,clouds:.5})],n4={alley:`sludge`,line:`record-shop`,cold:`mars-express`,lab:`desert-ink`,office:`ligne-claire`,cinema:`night-vendor`,dishpit:`bathhouse`,pastry:`bottle-ink`,dock:`gridlock`,table:`photograph`},r4=e=>t4.findIndex(t=>t.slug===e);function i4(){let e=t4.length,t=new Float32Array(e*14*4);return t4.forEach((n,r)=>{let i=(n.ramp||[`#000000`,`#555555`,`#aaaaaa`,`#ffffff`]).map(T2);[[...T2(n.line),n.lw],[n.wobble,n.breakup,n.inner,n.detail],[...T2(n.shadow),n.shadeMix],[n.steps,n.shade,n.scale,n.shadeStr],[n.sat,n.contrast,n.grain,n.paper],[...i[0],n.rampAmt],[...i[1],n.special],[...i[2],n.gloss],[...i[3],n.bloom],[...T2(n.fog),n.fogD],[...T2(n.skyA),n.clouds],[...T2(n.skyB),n.stars],[...T2(n.tint),n.levels],[...T2(n.glow),n.boil]].forEach((n,i)=>t.set(n,(i*e+r)*4))}),t}var a4=`
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return .5*vn(p)+.3*vn(p*2.1+7.)+.2*vn(p*4.3+3.);}
vec2 vor(vec2 p){vec2 n=floor(p),f=fract(p);float a=8.,b=8.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(i,j);vec2 o=vec2(h1(n+g),h1(n+g+31.7));vec2 r=g+o-f;float d=dot(r,r);if(d<a){b=a;a=d;}else if(d<b)b=d;}return vec2(sqrt(a),sqrt(b));}
`,o4=`
precision highp float; precision highp sampler2D; precision highp int;
in vec2 uv0; out vec4 o;
uniform sampler2D t0,t1,t2,tD; uniform vec2 uRes; uniform mat4 uInvPV; uniform vec3 uCam; uniform float uNear,uFar,uTime,uPx;
uniform int uCur[10],uPrev[10]; uniform vec4 uWipe[10]; uniform int uHere; uniform vec3 uSun; uniform vec4 uWho[2];
${a4}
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
    float cut=smoothstep(.03,.06,abs(zp+zm-2.*z)/z);
    e+=max(step(.004,abs(np.z-n0.z)),cut)+max(step(.004,abs(nm.z-n0.z)),cut);
    k+=step(dot(deoct(np.xy),N),crease)+step(dot(deoct(nm.xy),N),crease);}
  return vec2(smoothstep(.04,.42,e/12.),smoothstep(.1,.5,k/12.));}
/** Flat coordinates on whatever surface this is, so marks sit on things and not on the glass. */
vec2 flatten(vec3 W,vec3 N){vec3 a=abs(N);return a.y>.6?W.xz:(a.x>a.z?W.zy:W.xy);}
/** Soft contact shadow under whoever stands in a baked room. */
float feet(vec3 W,vec3 N){float k=1.;for(int i=0;i<2;i++){vec3 d=W-uWho[i].xyz;if(uWho[i].w>0.&&d.y>-.3&&d.y<.35)k*=mix(1.,.38+.62*smoothstep(.05,.62,length(d.xz*vec2(1.,1.15))),step(.6,N.y));}return k;}
float lod(float d,float k){return exp2(floor(log2(max(d,.6)*k)));}
`,s4=e=>`
void main(){
  float d0=texture(tD,uv0).r;vec4 a0=texture(t0,uv0);int room=d0>=1.?uHere:int(a0.a*32.);room=clamp(room,0,9);
  vec4 wh=uInvPV*vec4(uv0*2.-1.,d0*2.-1.,1.);vec3 W0=wh.xyz/wh.w;vec4 wi=uWipe[room];
  float wd=d0>=1.?length(uCam-wi.xyz)+14.:distance(W0,wi.xyz);wd+=1.1*(fbm(W0.xz*.9+W0.y*.7)-.5);
  int s=wd<wi.w?uCur[room]:uPrev[room];if(s!=${e})discard;
  float ring=wi.w>0.&&uCur[room]!=uPrev[room]?1.-smoothstep(0.,.13,abs(wd-wi.w)):0.;
  Px g=rd(uv0);vec3 c=look(g);c=mix(c,vec3(1.,.96,.86),ring*.85);
  o=vec4(clamp(c,0.,1.),(${e}.+(g.unl>.7&&!g.sky?32.:0.))/64.);
}`,c4={sludge:`
vec3 look(Px g0){
  vec2 b=vec2(3.*uPx);vec2 uv=(floor(gl_FragCoord.xy/b)+.5)*b/uRes;Px g=rd(uv);
  vec2 e=edge(uv,3.*uPx,.5);float line=step(.5,max(e.x*1.1,e.y*.8))*step(g.z,46.);
  vec3 top=vec3(.95,.55,.52),bot=vec3(.98,.83,.55),fogc=mix(vec3(.80,.46,.60),vec3(.97,.70,.52),smoothstep(-.1,.3,g.V.y));
  if(g.sky){float y=clamp(g.V.y*1.6,0.,1.);vec3 s=mix(bot,top,smoothstep(0.,.45,y));s=mix(s,vec3(.44,.30,.56),smoothstep(.4,1.,y));return floor(s*26.+.5)/26.;}
  vec3 c=mix(g.c,vec3(Lu(g.c)),.18);
  float up=g.N.y*.5+.5;c*=mix(vec3(.52,.42,.72),vec3(1.05,1.,.93),clamp(up*.55+g.lit*.75,0.,1.)*(1.-g.unl)+g.unl);
  c+=g.glow*vec3(.35,.2,.1)*(1.-g.unl);c=mix(c,vec3(1.,.95,.7),g.em*.4);
  c=mix(c,fogc,(1.-exp(-max(g.dist-7.,0.)*.021))*.86);
  c=mix(c,vec3(.10,.05,.13),line);
  float dt=(mod(floor(gl_FragCoord.x/b.x)+2.*floor(gl_FragCoord.y/b.y),4.)/4.-.375)/22.;return floor((c+dt)*22.+.5)/22.;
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
}`};tr.enabled=!1;var l4={uBias:{value:.002},uOpen:{value:0},uAtlas:{value:null},uTime:{value:0},uShadow:{value:null},uShadowM:{value:new H},uSun:{value:new B(.42,.84,.34).normalize()},uOff:{value:0},uClip:{value:[0,1,2].map(()=>new fr(0,0,0,9))},uWho:{value:[new fr(0,-99,0,0),new fr(0,-99,0,0)]},uLights:{value:Array.from({length:6},()=>new fr(0,-99,0,1))}},u4=`
#ifdef BAKED
in float gloss; out float vG;
#endif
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
}`,d4=`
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
${a4}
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
  else if(pat==15.){vec2 f=fract(q*vec2(1.,1.))-.5;c=mix(c,vec3(1.,.9,.55),step(length(f),.04));}
  ink*=far;
  #endif
  float nl=max(dot(n,uSun),0.),sh=nl>0.?shadow(vW,nl):0.; float lit=min(nl,mix(0.,nl,sh)); if(uOpen>.5)lit=min(nl*1.6,sh)*.62; lit=clamp(.16+.92*lit+.12*n.y*.5+.36*max(dot(n,vec3(-.52,.1,-.85)),0.),0.,1.); // weak fill from the far side
  for(int i=0;i<6;i++){vec3 d=uLights[i].xyz-vW;float l=length(d);glow+=uLights[i].w*max(dot(n,d/l),.12)/(1.+l*l*.55);}
  g0=vec4(c+uFlash,(uRoom+.5)/32.); g1=vec4(oct(n),fract(vI.x*.61803)*.98+.01,vI.z); g2=vec4(lit,clamp(glow*.5,0.,1.),clamp(ink,0.,1.),vI.w);
}`,f4=new yc(new Uint8Array([255,255,255,255]),1,1);f4.needsUpdate=!0;var p4=1;function m4({room:e=0,color:t=`#ffffff`,map:n=null,batch:r=!1,emit:i=0,unlit:a=0,pat:o=0,side:s=0,instancing:c=!1,baked:l=null}={}){return new fp({glslVersion:Ct,vertexShader:u4,fragmentShader:d4,side:s,defines:{...(r||o)&&!l&&{PAT:1},...r&&{BATCH:1},...n&&{MAP:1},...l&&{BAKED:1},...l?.tinted&&{TINTED:1}},uniforms:{...l4,uRoom:{value:e},uColor:{value:new U(t)},uOid:{value:p4+=1.37},uInfo:{value:new fr(0,o,i,a)},uFlash:{value:new B},map:{value:n||f4},...l&&{uEnv:{value:l.env},uBoxA:{value:new B(...l.a)},uBoxB:{value:new B(...l.b)},uBoxC:{value:new B(...l.c)}}}})}var h4=`out vec2 uv0; void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}`,g4=`
precision highp float; precision highp sampler2D; precision highp int;
in vec2 uv0; out vec4 o;
uniform sampler2D t0,t1,t2,tD,tS; uniform vec2 uRes; uniform mat4 uInvPV; uniform vec3 uCam; uniform float uNear,uFar,uTime,uPx;
uniform int uCur[10],uPrev[10]; uniform vec4 uWipe[10]; uniform int uHere;
${a4}
const int LOOKED[${t4.length}]=int[${t4.length}](${t4.map(e=>+(e.slug in c4)).join()});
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
    float bend=abs(zp+zm-2.*z)/z; float cut=smoothstep(.035,.07,bend);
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
}`,_4=`
precision highp float; in vec2 uv0; out vec4 o; uniform sampler2D tC; uniform vec2 uRes; uniform float uTime,uPx,uFade,uVig[24],uScan[24],uChroma[24],uPixel[24],uLevels[24]; uniform vec3 uFadeC; uniform float uBars;
${a4}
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
}`,v4=class{constructor(e){this.r=new w2({canvas:e,antialias:!1,powerPreference:`high-performance`,stencil:!1}),this.r.outputColorSpace=vt,this.r.toneMapping=0,this.r.autoClear=!1,this.r.info.autoReset=!1,this.scene=new ea,this.cam=new fh(72,1,.06,160);let t=new yc(i4(),t4.length,14,D,v);t.needsUpdate=!0;let n={minFilter:o,magFilter:o};this.gb=new mr(4,4,{count:3,...n,depthTexture:new su(4,4,_)}),this.rc=new mr(4,4,{depthBuffer:!1}),this.sm=new mr(2048,2048,{...n,depthTexture:new su(2048,2048,_)}),l4.uShadow.value=this.sm.depthTexture,this.sun=new _h(-20,20,20,-20,.1,80),this.sun.layers.set(1),this.flat=new ms({side:2,colorWrite:!1}),this.u={t0:{value:this.gb.textures[0]},t1:{value:this.gb.textures[1]},t2:{value:this.gb.textures[2]},tD:{value:this.gb.depthTexture},tS:{value:t},uRes:{value:new z},uInvPV:{value:new H},uCam:{value:new B},uNear:{value:.06},uFar:{value:160},uTime:l4.uTime,uPx:{value:1},uOff:l4.uOff,uWho:l4.uWho,uCur:{value:new Int32Array(10)},uPrev:{value:new Int32Array(10)},uWipe:{value:Array.from({length:10},()=>new fr(0,0,0,1e3))},uHere:{value:0}};let r=e=>{let t=new Float32Array(24);return t4.forEach((n,r)=>t[r]=n[e]),{value:t}};this.f={tC:{value:this.rc.texture},uRes:this.u.uRes,uTime:l4.uTime,uPx:this.u.uPx,uFade:{value:0},uBars:{value:0},uFadeC:{value:new U(`#0b0b0d`)},uVig:r(`vig`),uScan:r(`scan`),uChroma:r(`chroma`),uPixel:r(`pixel`),uLevels:r(`levels`)};let i=(e,t)=>{let n=new ac(new ep(2,2),new fp({glslVersion:Ct,vertexShader:h4,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1}));n.frustumCulled=!1;let r=new ea;return r.add(n),r};this.u.uSun=l4.uSun,this.q1=i(g4,this.u),this.looks={};for(let e in c4){let t=t4.findIndex(t=>t.slug===e);this.looks[t]=i(o4+c4[e]+s4(t),this.u)}this.q2=i(_4,this.f),this.ortho=new ch,this.scale=1,this.rooms=[0],this.resize()}resize(){let e=innerWidth,t=innerHeight,n=Math.min(devicePixelRatio||1,2)*this.scale;this.r.setPixelRatio(1);let r=Math.max(2,Math.round(e*n)),i=Math.max(2,Math.round(t*n));this.r.setSize(r,i,!1),this.gb.setSize(r,i),this.rc.setSize(r,i),this.u.uRes.value.set(r,i),this.u.uPx.value=Math.max(.6,Math.min(i,r*1.1)/900),this.cam.aspect=e/t,this.cam.updateProjectionMatrix()}setStyle(e,t,n){let r=this.u;n?(r.uPrev.value[e]=r.uCur.value[e],r.uCur.value[e]=t,r.uWipe.value[e].set(n.x,n.y,n.z,0)):(r.uCur.value[e]=r.uPrev.value[e]=t,r.uWipe.value[e].w=1e3)}async warm(e,t){let{r:n}=this,r=(e,t,r)=>{n.setRenderTarget(r),n.compile(e,t),n.setRenderTarget(null)};t&&(r(this.scene,this.cam,this.gb),r(this.q2,this.ortho,null));for(let t of e)r(this.looks[t]||this.q1,this.ortho,this.rc);for(let e=0;e<900&&!n.info.programs.every(e=>e.isReady());e++)await new Promise(e=>setTimeout(e,20))}render(e,t,n){let{r,u:i,cam:a,sun:o}=this;i.uWipe.value.forEach((t,n)=>{t.w<1e3&&(t.w+=e*(6+t.w*1.4),t.w>70&&(t.w=1e3,i.uPrev.value[n]=i.uCur.value[n]))});let s=n?n.span:20,c=l4.uSun.value.set(...n?.sun||[.42,.84,.34]).normalize(),l=s/1024*8,u=n?.ahead||0,d=Math.round(t.x/l)*l,f=Math.round((t.z-u)/l)*l,p=s*2;o.right!==s&&(o.left=o.bottom=-s,o.right=o.top=s,o.far=p*2,o.updateProjectionMatrix()),o.position.set(d+c.x*p,c.y*p,f+c.z*p),o.lookAt(d,0,f),o.updateMatrixWorld(),l4.uBias.value=n?.0011:.0021,l4.uOpen.value=+!!n;let m=n?3072:2048;this.sm.width!==m&&this.sm.setSize(m,m),l4.uShadowM.value.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),r.info.reset(),this.scene.overrideMaterial=this.flat,r.setRenderTarget(this.sm),r.clear(),r.render(this.scene,o),this.scene.overrideMaterial=null,r.setRenderTarget(this.gb),r.setClearColor(0,0),r.clear(),r.render(this.scene,a),i.uInvPV.value.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse).invert(),a.getWorldPosition(i.uCam.value),i.uNear.value=a.near,i.uFar.value=a.far,r.setRenderTarget(this.rc);let h=new Set;i.uHere.value,this.rooms.forEach(e=>{h.add(i.uCur.value[e]),h.add(i.uPrev.value[e])});let g=!1;for(let e of h)this.looks[e]?r.render(this.looks[e],this.ortho):g=!0;g&&r.render(this.q1,this.ortho),r.setRenderTarget(null),r.render(this.q2,this.ortho)}},y4=new Float64Array(1),b4=new Int32Array(y4.buffer);function x4(e,t=1e-4){t=Math.max(t,2**-52);let n=e.getIndex(),r=Object.values(e.attributes),i=0;for(let e of r)i+=e.itemSize;let a=r.length>0?r[0].count:0,o=n?n.count:a,s=t*.5,c=10**Math.log10(1/t),l=s*c,u=new Float64Array(a*i),d=0;for(let e of r){let t=e.itemSize;for(let n=0;n<a;n++)for(let r=0;r<t;r++){let t=Math.trunc(e.getComponent(n,r)*c+l)+0;u[n*i+d+r]=t===t?t:.5}d+=t}let f=1;for(;f<a*2;)f<<=1;let p=f-1,m=new Uint32Array(f).fill(0xffffffff),h=new Uint32Array(a).fill(0xffffffff),g=new Uint32Array(a),_=new Uint32Array(o),v=0;for(let e=0;e<o;e++){let t=n?n.getX(e):e,r=h[t];if(r===0xffffffff){let e=t*i,n=-0x7ee3623b;for(let t=0;t<i;t++)y4[0]=u[e+t],n^=b4[0]^b4[1],n=Math.imul(n,0x9e3779b1),n^=n>>>16;n=Math.imul(n,0x85ebca6b),n^=n>>>13,n=Math.imul(n,0xc2b2ae35),n^=n>>>16;let a=n&p;for(;;){let n=m[a];if(n===0xffffffff){g[v]=t,r=v++,m[a]=t;break}let o=n*i,s=!0;for(let t=0;t<i;t++)if(u[o+t]!==u[e+t]){s=!1;break}if(s){r=h[n];break}a=a+1&p}h[t]=r}_[e]=r}let y=g.subarray(0,v),b=new Map,x=e.clone();for(let t in e.attributes)x.setAttribute(t,C4(e.attributes[t],y,b));for(let t in e.morphAttributes)x.morphAttributes[t]=e.morphAttributes[t].map(e=>C4(e,y,b));return x.setIndex(v>65535?new lo(_.buffer,1):new co(_,1)),x}function S4(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function C4(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];(o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute)).setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}function w4(e){let t=new Map,n=new Map,r=e.clone();return T4(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function T4(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)T4(e.children[r],t.children[r],n)}var E4=class extends bm{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new o3(e)}),this.register(function(e){return new s3(e)}),this.register(function(e){return new c3(e)}),this.register(function(e){return new _3(e)}),this.register(function(e){return new v3(e)}),this.register(function(e){return new y3(e)}),this.register(function(e){return new u3(e)}),this.register(function(e){return new d3(e)}),this.register(function(e){return new f3(e)}),this.register(function(e){return new p3(e)}),this.register(function(e){return new a3(e)}),this.register(function(e){return new m3(e)}),this.register(function(e){return new l3(e)}),this.register(function(e){return new g3(e)}),this.register(function(e){return new h3(e)}),this.register(function(e){return new r3(e)}),this.register(function(e){return new b3(e,n3.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new b3(e,n3.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new x3(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=bh.extractUrlBase(e);a=bh.resolveURL(t,this.path)}else a=bh.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new Cm(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===S3){try{a[n3.KHR_BINARY_GLTF]=new T3(e)}catch(e){r&&r(e);return}i=JSON.parse(a[n3.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new w6(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case n3.KHR_MATERIALS_UNLIT:a[t]=new i3;break;case n3.KHR_DRACO_MESH_COMPRESSION:a[t]=new E3(i,this.dracoLoader);break;case n3.KHR_TEXTURE_TRANSFORM:a[t]=new e6;break;case n3.KHR_MESH_QUANTIZATION:a[t]=new t6;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function e3(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function t3(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var n3={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},r3=class{constructor(e){this.parser=e,this.name=n3.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new U(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],vt);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new yh(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new gh(s),o.distance=c;break;case`spot`:o=new mh(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),g6(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},i3=class{constructor(){this.name=n3.KHR_MATERIALS_UNLIT}getMaterialType(){return ms}extendParams(e,t,n){let r=[];e.color=new U(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],vt),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,_t))}return Promise.all(r)}},a3=class{constructor(e){this.parser=e,this.name=n3.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=t3(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},o3=class{constructor(e){this.parser=e,this.name=n3.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return t3(this.parser,e,this.name)===null?null:hp}extendMaterialParams(e,t){let n=t3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new z(e,e)}return Promise.all(r)}},s3=class{constructor(e){this.parser=e,this.name=n3.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return t3(this.parser,e,this.name)===null?null:hp}extendMaterialParams(e,t){let n=t3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},c3=class{constructor(e){this.parser=e,this.name=n3.KHR_MATERIALS_DISPERSION}getMaterialType(e){return t3(this.parser,e,this.name)===null?null:hp}extendMaterialParams(e,t){let n=t3(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},l3=class{constructor(e){this.parser=e,this.name=n3.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return t3(this.parser,e,this.name)===null?null:hp}extendMaterialParams(e,t){let n=t3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},u3=class{constructor(e){this.parser=e,this.name=n3.KHR_MATERIALS_SHEEN}getMaterialType(e){return t3(this.parser,e,this.name)===null?null:hp}extendMaterialParams(e,t){let n=t3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new U(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],vt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,_t)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},d3=class{constructor(e){this.parser=e,this.name=n3.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return t3(this.parser,e,this.name)===null?null:hp}extendMaterialParams(e,t){let n=t3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},f3=class{constructor(e){this.parser=e,this.name=n3.KHR_MATERIALS_VOLUME}getMaterialType(e){return t3(this.parser,e,this.name)===null?null:hp}extendMaterialParams(e,t){let n=t3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new U().setRGB(i[0],i[1],i[2],vt),Promise.all(r)}},p3=class{constructor(e){this.parser=e,this.name=n3.KHR_MATERIALS_IOR}getMaterialType(e){return t3(this.parser,e,this.name)===null?null:hp}extendMaterialParams(e,t){let n=t3(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},m3=class{constructor(e){this.parser=e,this.name=n3.KHR_MATERIALS_SPECULAR}getMaterialType(e){return t3(this.parser,e,this.name)===null?null:hp}extendMaterialParams(e,t){let n=t3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new U().setRGB(i[0],i[1],i[2],vt),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,_t)),Promise.all(r)}},h3=class{constructor(e){this.parser=e,this.name=n3.EXT_MATERIALS_BUMP}getMaterialType(e){return t3(this.parser,e,this.name)===null?null:hp}extendMaterialParams(e,t){let n=t3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},g3=class{constructor(e){this.parser=e,this.name=n3.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return t3(this.parser,e,this.name)===null?null:hp}extendMaterialParams(e,t){let n=t3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},_3=class{constructor(e){this.parser=e,this.name=n3.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},v3=class{constructor(e){this.parser=e,this.name=n3.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},y3=class{constructor(e){this.parser=e,this.name=n3.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},b3=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},x3=class{constructor(e){this.name=n3.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==a6.TRIANGLES&&e.mode!==a6.TRIANGLE_STRIP&&e.mode!==a6.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new H,n=new B,a=new Sn,s=new B(1,1,1),c=new il(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new Cc(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new To,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new Cc(t.array,t.itemSize,t.normalized))}vi.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},S3=`glTF`,C3=12,w3={JSON:0x4e4f534a,BIN:5130562},T3=class{constructor(e){this.name=n3.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,C3),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==S3)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-C3,i=new DataView(e,C3),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===w3.JSON){let r=new Uint8Array(e,C3+a,t);this.content=n.decode(r)}else if(r===w3.BIN){let n=C3+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},E3=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=n3.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=u6[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=u6[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=o6[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,vt,n)})})}},e6=class{constructor(){this.name=n3.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},t6=class{constructor(){this.name=n3.KHR_MESH_QUANTIZATION}},n6=class extends Cp{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},r6=new Sn,i6=class extends n6{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return r6.fromArray(i).normalize().toArray(i),i}},a6={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},o6={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},s6={9728:o,9729:l,9984:s,9985:u,9986:c,9987:d},c6={33071:i,33648:a,10497:r},l6={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},u6={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},d6={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},f6={CUBICSPLINE:void 0,LINEAR:dt,STEP:ut},p6={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function m6(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new mp({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function h6(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function g6(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function _6(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function v6(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function y6(e){let t,n=e.extensions&&e.extensions[n3.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+b6(n.attributes):e.indices+`:`+b6(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+b6(e.targets[n]);return t}function b6(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function x6(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function S6(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var C6=new H,w6=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new e3,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new Em(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Sh(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Cm(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return h6(i,a,r),g6(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[n3.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(bh.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=l6[r.type],t=o6[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new so(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=l6[r.type],o=o6[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new Eo(f,u/s),t.cache.add(n,c)),p=new ns(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new so(f,a,d);if(r.sparse!==void 0){let t=l6.SCALAR,n=o6[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new so(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=s6[n.magFilter]||1006,t.minFilter=s6[n.minFilter]||1008,t.wrapS=c6[n.wrapS]||1e3,t.wrapT=c6[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new dr(e);t.needsUpdate=!0,n(t)}),t.load(bh.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),g6(e,a),e.userData.mimeType=a.mimeType||S6(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[n3.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[n3.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[n3.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Tl,cs.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new dl,cs.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return mp}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[n3.KHR_MATERIALS_UNLIT]){let e=r[n3.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new U(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],vt),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,_t)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||p6.OPAQUE;if(l===p6.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===p6.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==ms&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new z(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==ms&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==ms){let e=i.emissiveFactor;o.emissive=new U().setRGB(e[0],e[1],e[2],vt)}return i.emissiveTexture!==void 0&&a!==ms&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,_t)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),g6(n,i),t.associations.set(n,{materials:e}),i.extensions&&h6(r,n,i),n})}createUniqueName(e){let t=lg.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[n3.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return E6(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=y6(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[n3.KHR_DRACO_MESH_COMPRESSION]?i(o):E6(new To,o,t),o.mode===a6.TRIANGLE_STRIP?e=e.then(e=>S4(e,1)):o.mode===a6.TRIANGLE_FAN&&(e=e.then(e=>S4(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?m6(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===a6.TRIANGLES||u.mode===a6.TRIANGLE_STRIP||u.mode===a6.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new _c(l,f):new ac(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===a6.LINES)d=new Cl(l,f);else if(u.mode===a6.LINE_STRIP)d=new yl(l,f);else if(u.mode===a6.LINE_LOOP)d=new wl(l,f);else if(u.mode===a6.POINTS)d=new ru(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&v6(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),g6(d,i),u.extensions&&h6(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&h6(r,c[0],i),c[0];let l=new yi;i.extensions&&h6(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new fh(xn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new _h(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),g6(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new H;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new Sc(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new mm(i,void 0,l);return g6(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,C6)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new B().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new vc:t.length>1?new yi:t.length===1?t[0]:new vi)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),g6(o,i),i.extensions&&h6(n,o,i),i.matrix!==void 0){let e=new H;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new yi;n.name&&(i.name=r.createUniqueName(n.name)),g6(i,n),n.extensions&&h6(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(w4(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof cs||e instanceof dr)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(d6[i.path]===d6.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),d6[i.path]){case d6.weights:c=lm;break;case d6.rotation:c=dm;break;case d6.translation:case d6.scale:c=pm;break;default:c=n.itemSize===1?lm:pm}let u=r.interpolation===void 0?dt:f6[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+d6[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=x6(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof dm?i6:n6)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function T6(e,t,n){let r=t.attributes,i=new ha;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new B(t[0],t[1],t[2]),new B(a[0],a[1],a[2])),e.normalized){let t=x6(o6[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new B,t=new B;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=x6(o6[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new ho;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function E6(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=u6[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return tr.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${tr.workingColorSpace}" not supported.`),g6(e,t),T6(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:_6(e,t.targets,n)})}var eb=e=>()=>(((e=Math.imul(e^e>>>15,1|e)+0x6d2b79f5|0)^e>>>14)>>>0)/4294967296,tb={},nb=(e,t)=>tb[e]||=t().toNonIndexed(),rb={box:()=>nb(`b`,()=>new uu(1,1,1)),cyl:(e,t)=>nb(`c${e},${t}`,()=>new fu(t,1,1,e)),sph:e=>nb(`s`+e,()=>new tp(1,e,Math.ceil(e*.7))),tor:e=>nb(`t`+e,()=>new np(1,e,6,20)),pla:()=>nb(`p`,()=>new ep(1,1))},ib=new H,ab=new Sn,ob=new Er,sb=new B,cb=new B,lb=new V,ub=new U,db=1,fb=class{constructor(e){this.room=e,this.p=[],this.n=[],this.c=[],this.i=[],this.u=[],this.stack=[new H]}at(e,t,n,r,i){let a=new H().makeRotationY(r||0).setPosition(e,t,n);return this.stack.push(this.top.clone().multiply(a)),i(this),this.stack.pop(),this}tilt(e,t,n,r,i){let a=new H().makeRotationFromEuler(ob.set(...r)).setPosition(e,t,n);return this.stack.push(this.top.clone().multiply(a)),i(this),this.stack.pop(),this}get top(){return this.stack[this.stack.length-1]}put(e,t,n,r,{r:i=[0,0,0],pat:a=0,em:o=0,un:s=0,oid:c}={}){ib.compose(sb.set(...t),ab.setFromEuler(ob.set(...i)),cb.set(...n)).premultiply(this.top),lb.getNormalMatrix(ib),ub.set(r);let l=c??db++,u=e.attributes.position,d=e.attributes.normal,f=ib.determinant()<0;for(let e=0;e<u.count;e++){let t=f?e-e%3+2-e%3:e;sb.fromBufferAttribute(u,t).applyMatrix4(ib),this.p.push(sb.x,sb.y,sb.z),sb.fromBufferAttribute(d,t).applyMatrix3(lb).normalize(),this.n.push(sb.x,sb.y,sb.z),this.c.push(ub.r,ub.g,ub.b),this.i.push(l,a,o,s),this.u.push(0,0)}return this}box(e,t,n,r){return this.put(rb.box(),e,t,n,r)}bx(e,t,n,r,i,a,o,s){return this.put(rb.box(),[e,t+i/2,n],[r,i,a],o,s)}cyl(e,t,n,r,i={}){return this.put(rb.cyl(i.n||14,i.t??1),e,[t,n,t],r,i)}sph(e,t,n,r={}){return this.put(rb.sph(r.n||12),e,Array.isArray(t)?t:[t,t,t],n,r)}tor(e,t,n,r={}){return this.put(rb.tor(r.t||.12),e,[t,t,r.d||t],n,r)}pla(e,t,n,r,i){return this.put(rb.pla(),e,[t,n,1],r,i)}line(e,t,n,r,i={}){let a=sb.set(t[0]-e[0],t[1]-e[1],t[2]-e[2]).clone(),o=a.length(),s=new Er().setFromQuaternion(new Sn().setFromUnitVectors(new B(0,1,0),a.normalize()));return this.cyl([(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2],n,o,r,{n:7,...i,r:[s.x,s.y,s.z]})}rope(e,t,n,r,i,a=7){let o=e,s=db++;for(let c=1;c<=a;c++){let l=c/a,u=[e[0]+(t[0]-e[0])*l,e[1]+(t[1]-e[1])*l-Math.sin(l*Math.PI)*n,e[2]+(t[2]-e[2])*l];this.line(o,u,r,i,{n:5,oid:s}),o=u}return this}geo(e,t,n,r,i){return this.put(e.index?e.toNonIndexed():e,t,n,r,i)}card(e,t,n,r,i={}){let a=this.u.length;this.put(rb.pla(),e,[t,n,1],`#ffffff`,{pat:18,...i});let o=rb.pla().attributes.uv,s=i.crop||[0,0,1,1];for(let e=0;e<o.count;e++)this.u[a+e*2]=(r%8+s[0]+o.getX(e)*(s[2]-s[0]))/8,this.u[a+e*2+1]=1-(Math.floor(r/8)+1-(s[1]+o.getY(e)*(s[3]-s[1])))/8;return this}warp(e){for(let t=0;t<this.p.length;t+=3){let n=e(this.p[t],this.p[t+1],this.p[t+2]);this.p[t]=n[0],this.p[t+1]=n[1],this.p[t+2]=n[2]}return this}mesh(e=!0){let t=new To,n=(e,t)=>new uo(e,t);t.setAttribute(`position`,n(this.p,3)),t.setAttribute(`normal`,n(this.n,3)),t.setAttribute(`tint`,n(this.c,3)),t.setAttribute(`info`,n(this.i,4)),t.setAttribute(`uv`,n(this.u,2));let r=new ac(t,m4({room:this.room,batch:!0}));return e&&r.layers.enable(1),r.matrixAutoUpdate=!1,this.p=this.n=this.c=this.i=this.u=null,r}},pb={};async function mb(e){let{scene:t}=await new E4().loadAsync(e);t.updateMatrixWorld(!0);let n=e=>{let t=new vi;t.name=e.name.replace(/\.?\d{3}$/,``),t.position.copy(e.position);let r=[],i=[],a=[],o=[];for(let s of e.children){let e=[];if(s.isMesh)e.push(s);else if(s.name.includes(`__`))s.traverse(t=>t.isMesh&&e.push(t));else{t.add(n(s));continue}for(let t of e){let e=t.geometry.index?t.geometry.toNonIndexed():t.geometry,n=db++,s=t.material.color.clone(),c=[s.r,s.g,s.b].map(e=>e<=.0031308?e*12.92:1.055*e**(1/2.4)-.055),l=c[0]>.97&&c[1]>.33&&c[1]<.43&&c[2]<.15?.9:0;for(let t=0;t<e.attributes.position.count;t++)sb.fromBufferAttribute(e.attributes.position,t),r.push(sb.x,sb.y,sb.z),sb.fromBufferAttribute(e.attributes.normal,t),i.push(sb.x,sb.y,sb.z),a.push(...c),o.push(n,0,l,0)}}if(r.length){let e=new To,n=(e,t)=>new uo(e,t);e.setAttribute(`position`,n(r,3)),e.setAttribute(`normal`,n(i,3)),e.setAttribute(`tint`,n(a,3)),e.setAttribute(`info`,n(o,4)),e.setAttribute(`uv`,n(new Float32Array(r.length/3*2),2)),t.userData.geo=e}return t};for(let e of[...t.children]){let t=n(e);pb[t.name]=t}}function hb(e,t,n=0){let r=pb[e];if(!r)throw Error(`no prop `+e);let i=m4({room:t,batch:!0,unlit:n}),a=e=>{let t=e.userData.geo?new ac(e.userData.geo,i):new vi;return t.layers.enable(1),t.name=e.name,t.position.copy(e.position),e.children.forEach(e=>t.add(a(e))),t},o=a(r);return o.userData.mat=i,o}function gb(e,t,n,r,i,a=0,o=1,s){let c=(t,n)=>{let r=n.clone().multiply(new H().makeTranslation(t.position));if(t.userData.geo){let n=t.userData.geo,i=e.top.clone().multiply(r),a=new V().getNormalMatrix(i),o=db;for(let t=0;t<n.attributes.position.count;t++){sb.fromBufferAttribute(n.attributes.position,t).applyMatrix4(i),e.p.push(sb.x,sb.y,sb.z),sb.fromBufferAttribute(n.attributes.normal,t).applyMatrix3(a).normalize(),e.n.push(sb.x,sb.y,sb.z);let r=n.attributes.tint,c=n.attributes.info,l=[r.getX(t),r.getY(t),r.getZ(t)];s&&(l=s(l)),e.c.push(...l),e.i.push(c.getX(t)+o*.013,0,c.getZ(t),0),e.u.push(0,0)}db++}t.children.forEach(e=>c(e,r))};return c(pb[t],new H().makeRotationY(a).scale(new B(o,o,o)).setPosition(n,r,i)),e}async function _b(e,t,n,r,i){let a=await fetch(`./baked/${e}.bin`);if(!a.ok)throw Error(`no baked `+e);let o=await new Response(a.body.pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer(),[s,c]=new Uint32Array(o,0,2),l=s&0x7fffffff,u=s>>>31,[d,f,p,m]=new Float32Array(o,8,4),h=24,g=(e,t)=>{let n=new e(o,h,t);return h+=n.byteLength,n},_=new To,v=(e,t,n)=>_.setAttribute(e,new so(t,n,!0));v(`position`,g(Uint16Array,l*3),3),v(`gloss`,g(Uint16Array,l),1);let y=g(Int8Array,l*3),b=new Int8Array(l*4);for(let e=0;e<l;e++)b.set(y.subarray(e*3,e*3+3),e*4);h=Math.ceil(h/4)*4;let x=new Eo(b,4);_.setAttribute(`normal`,new ns(x,3,0,!0)),u?v(`tint`,g(Uint8Array,l*4),4):v(`uv`,g(Uint16Array,l*2),2),h=Math.ceil(h/4)*4,_.setIndex(new so(g(Uint32Array,c),1));let S=new ac(_,m4({room:t,map:u?null:n,baked:{env:r,tinted:u,...i}}));return S.position.set(d,f,p),S.scale.setScalar(m),S.frustumCulled=!1,S}var G={disp:`Modak`,body:`Mukta`,hand:`Kalam`,mono:`"Martian Mono"`,spray:`"Rubik Wet Paint"`};function vb(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t;let i=r.getContext(`2d`);n(i,e,t);let a=new ou(r);return a.colorSpace=``,a.anisotropy=8,a.userData={c:r,x:i},a}function yb(e,t,n,r,i={}){return new ac(new ep(n,r),m4({room:e,map:t,unlit:.8,side:i.double?2:0,...i}))}function bb(e,t,n,r,i,a=``){do e.font=`${a} ${r}px ${n}`,r-=2;while(e.measureText(t).width>i&&r>8);return r+2}function xb(e,t,n,r,i,a={}){let o=a.res||256;return yb(e,vb(Math.round(t*o),Math.round(n*o),(e,t,n)=>{r?(e.fillStyle=r,e.fillRect(0,0,t,n)):e.clearRect(0,0,t,n),a.border&&(e.strokeStyle=a.border,e.lineWidth=n*.035,e.strokeRect(n*.05,n*.05,t-n*.1,n-n*.1)),e.textAlign=a.align||`center`,e.textBaseline=`middle`;let o=i.reduce((e,t)=>e+t[2],0),s=n/2-o*n/2*.94;for(let[r,o,c,l,u]of i){let i=c*n;bb(e,r,o,i*.9,a.border?t-n*.2:t*.9,u||``),e.fillStyle=l,e.fillText(r,a.align===`left`?t*.05:t/2,s+i*.52),s+=i*.94}}),t,n,a)}var Sb=t({DARK:()=>Eb,JARS:()=>t8,LID:()=>e8,R:()=>Cb,STEEL:()=>Tb,bag:()=>C8,bake:()=>gb,bottle:()=>o8,butts:()=>x8,chai:()=>w8,counter:()=>r8,crate:()=>p8,cylinder:()=>f8,fridge:()=>d8,garland:()=>g8,hood:()=>u8,jar:()=>a8,knives:()=>h8,lampH:()=>v8,nimbuMirchi:()=>_8,pick:()=>wb,pipes:()=>b8,plates:()=>s8,pot:()=>i8,shelf:()=>c8,shell:()=>n8,stool:()=>S8,stove:()=>l8,tubeLight:()=>y8,utensils:()=>m8}),Cb=eb(77),wb=e=>e[Math.floor(Cb()*e.length)],Tb=`#b9bfc2`,Eb=`#26262c`,e8=`#8f979c`,t8=[`#d9331f`,`#f2b51d`,`#8a4b22`,`#5f7f2c`,`#e8742a`,`#c9a673`,`#3a2a22`,`#efe6cf`];function n8(e,[t,n,r,i],a,{wall:o=`#e8e2d2`,dado:s,dadoPat:c=1,dadoH:l=1.3,floor:u=`#8a8a8a`,floorPat:d=3,ceil:f,wallPat:p=0,doors:m=[],trim:h=`#26262c`,skip:g=``,un:_=f?.56:0}){let v=.24,y=r-t,b=i-n,x=(t+r)/2,S=(n+i)/2;e.box([x,-.1,S],[y+v*2,.2,b+v*2],u,{pat:d}),f&&e.box([x,a+.1,S],[y+v*2,.2,b+v*2],f,{un:_,pat:16});for(let u of`nsew`){if(g.includes(u))continue;let d=u===`n`||u===`s`,f=d?t:n,y=d?r:i,b=u===`n`?n-v/2:u===`s`?i+v/2:u===`w`?t-v/2:r+v/2,x=u===`n`||u===`w`?1:-1,S=(t,n,r,i,a,o,s=0,c=v)=>{n-t>.01&&i>r&&(d?e.box([(t+n)/2,(r+i)/2,b+s*x],[n-t,i-r,c],a,{pat:o,un:_}):e.box([b+s*x,(r+i)/2,(t+n)/2],[c,i-r,n-t],a,{pat:o,un:_}))},C=f,w=m.filter(e=>e[0]===u).sort((e,t)=>e[1]-t[1]);for(let[,e,t,n]of[...w,[``,y+9,18,0]]){let r=Math.min(e-t/2,y);if(S(C,r,0,a,o,p),s&&(S(C,r,0,l,s,c,.13,.05),S(C,r,l,l+.06,h,0,.14,.08)),S(C,r,0,.12,h,0,.14,.09),n){let r=e-t/2,i=e+t/2;S(r,i,n,a,o,p),S(r-.1,r,0,n+.1,h,0,.06,.33999999999999997),S(i,i+.1,0,n+.1,h,0,.06,.33999999999999997),S(r-.1,i+.1,n,n+.1,h,0,.06,.33999999999999997),C=i}else break}}}function r8(e,t,{top:n=Tb,body:r=`#d8a85a`,d:i=.8,h:a=.92,doors:o=!0,shelf:s=!1}={}){if(e.box([0,a-.03,0],[t,.06,i],n),s){e.box([0,.3,0],[t-.1,.04,i-.1],n);for(let n of[-1,1])for(let r of[-1,1])e.box([n*(t/2-.05),a/2-.03,r*(i/2-.05)],[.06,a-.06,.06],e8);for(let n=-t/2+.3;n<t/2-.2;n+=.42)i8(e,n,.32,(Cb()-.5)*.2,.11+Cb()*.07)}else if(e.box([0,a/2-.03,0],[t,a-.06,i-.08],r),e.box([0,.05,.02],[t,.1,i-.1],Eb),o){let n=Math.max(1,Math.round(t/.7));for(let o=0;o<n;o++){let s=-t/2+(o+.5)*t/n;e.box([s,a/2,i/2-.025],[t/n-.06,a-.28,.03],r),e.box([s+t/n*.32,a*.62,i/2],[.03,.16,.03],Eb)}}}function i8(e,t,n,r,i=.16,a){a||=wb([Tb,Tb,`#c9c4b8`,`#c9793a`]);let o=i*(1+Cb()*.8);e.cyl([t,n+o/2,r],i,o,a,{n:16}),e.cyl([t,n+o,r],i*1.05,.02,e8,{n:16}),Cb()>.4&&(e.cyl([t,n+o+.02,r],i*.98,.03,a,{n:16,t:.7}),e.sph([t,n+o+.05,r],.022,Eb,{n:8}));for(let a of[-1,1])e.tor([t+a*i*1.08,n+o*.72,r],.035,Eb,{t:.25,r:[Math.PI/2,0,0]})}function a8(e,t,n,r,i=1,a){a||=wb(t8);let o=.17*i,s=.062*i;e.cyl([t,n+o*.42,r],s,o*.84,a,{n:10}),e.cyl([t,n+o*.78,r],s*1.02,o*.3,`#e6ecea`,{n:10}),e.cyl([t,n+o,r],s*1.08,.035*i,wb([Eb,`#c8202a`,e8]),{n:10})}function o8(e,t,n,r,i){i||=wb([`#2f6b35`,`#8a4b1e`,`#c8202a`,`#f2b51d`,`#2c57b8`]),e.cyl([t,n+.11,r],.042,.22,i,{n:9}),e.cyl([t,n+.26,r],.04,.08,i,{n:9,t:.4}),e.cyl([t,n+.33,r],.016,.07,i,{n:7}),e.cyl([t,n+.37,r],.02,.025,Eb,{n:7}),e.cyl([t,n+.12,r],.044,.09,`#f3ead2`,{n:9})}function s8(e,t,n,r,i=7,a=.15){for(let o=0;o<i;o++)e.cyl([t+(Cb()-.5)*.014,n+.012+o*.021,r],a,.012,o%3==1?`#dfe7e8`:`#fbf8ee`,{n:18,t:1.12})}function c8(e,t,n=3,{gap:r=.46,d:i=.3,wood:a=`#c8924a`,fill:o=`mix`,y:s=1.25}={}){for(let c=0;c<n;c++){let n=s+c*r;e.box([0,n,0],[t,.04,i],a);for(let r of[-.8,.8])e.box([r*t/2,n-.09,-.02],[.03,.15,i*.7],Eb);for(let r=-t/2+.13;r<t/2-.1;){let t=o===`mix`?Cb():o===`jars`?.1:.5;t<.45?(a8(e,r,n+.02,(Cb()-.5)*.08,1+Cb()*.35),r+=.165):t<.65?(o8(e,r,n+.02,(Cb()-.5)*.08),r+=.12):t<.8?(e.bx(r+.06,n+.02,0,.2,.16+Cb()*.14,.2,wb([`#e8742a`,`#2c57b8`,`#f4bd1b`,`#c8202a`,`#1f8a86`,`#f2a3b4`]),{r:[0,(Cb()-.5)*.3,0]}),r+=.27):t<.92?(s8(e,r+.1,n+.02,0,4+Math.floor(Cb()*5),.12),r+=.3):r+=.15}}}function l8(e,t=1.5,n=`#3a3a42`){e.box([0,.45,0],[t,.9,.85],n),e.box([0,.91,0],[t+.04,.05,.89],Tb),e.box([0,.42,.43],[t-.16,.5,.03],`#17161b`),e.box([0,.42,.45],[t-.4,.3,.02],`#e0651c`,{em:.5}),e.line([-t/2+.15,.72,.47],[t/2-.15,.72,.47],.018,Tb);let r=Math.round(t/.5);for(let n=0;n<r;n++){let i=-t/2+(n+.5)*t/r;e.cyl([i,.8,.44],.03,.05,`#c8202a`,{r:[Math.PI/2,0,0],n:10});for(let t of[-.2,.18]){e.tor([i,.955,t],.13,Eb,{t:.1,r:[Math.PI/2,0,0],d:.13});for(let n=0;n<4;n++)e.box([i+Math.cos(n*1.571)*.11,.965,t+Math.sin(n*1.571)*.11],[.1,.018,.018],Eb,{r:[0,-n*1.571,0]});e.cyl([i,.95,t],.05,.03,`#4aa6ff`,{em:.7,n:10})}}}function u8(e,t,{y:n=2.45,c:r=Tb}={}){e.box([0,n,0],[t,.34,1.05],r),e.box([0,n-.19,0],[t+.06,.05,1.1],e8),e.box([0,n+.55,-.15],[t*.5,.8,.55],r),e.box([0,n-.2,0],[t-.2,.02,.8],`#5c6266`,{pat:10}),e.cyl([t*.15,n+1.2,-.15],.24,1.2,e8,{n:14})}function d8(e,t=1,n=2.1,r=`#dfe6e6`){e.box([0,n/2,0],[t,n,.8],r),e.box([0,n*.36,.41],[t-.06,n*.6,.04],r),e.box([0,n*.83,.41],[t-.06,n*.27,.04],r);for(let r of[.5,.76])e.box([-t*.36,n*r,.46],[.03,.28,.04],Eb);e.box([0,.06,.02],[t,.1,.76],Eb)}function f8(e,t,n,r=`#c8202a`){e.cyl([t,.36,n],.17,.5,r,{n:16}),e.sph([t,.6,n],[.17,.1,.17],r,{n:14}),e.cyl([t,.07,n],.15,.12,r,{n:14}),e.tor([t,.76,n],.1,r,{t:.12,r:[Math.PI/2,0,0],d:.1}),e.cyl([t,.72,n],.03,.1,`#c9a24a`,{n:8}),e.box([t,.42,n+.168],[.16,.07,.01],`#f3ead2`)}function p8(e,t,n,r,i=0,a=`#d8a85a`,o){e.at(t,n,r,i,()=>{for(let t of[-1,1])for(let n=0;n<3;n++)e.box([0,.06+n*.11,t*.19],[.56,.085,.02],a),e.box([t*.28,.06+n*.11,0],[.02,.085,.38],a);if(e.box([0,.02,0],[.54,.02,.36],a),o)for(let t=0;t<12;t++)e.sph([(Cb()-.5)*.42,.27+Cb()*.07,(Cb()-.5)*.26],.058+Cb()*.015,o,{n:9})})}function m8(e,t,n=1.95){e.line([-t/2,n,0],[t/2,n,0],.014,Eb);for(let r=-t/2+.12;r<t/2;r+=.19){let t=Cb(),i=.22+Cb()*.14;e.line([r,n,0],[r,n-i,.01],.009,e8),t<.35?e.sph([r,n-i-.04,.01],[.055,.05,.03],Tb,{n:10}):t<.6?e.cyl([r,n-i-.08,.01],.1,.02,Eb,{r:[Math.PI/2,0,0],n:16}):t<.8?e.box([r,n-i-.07,.01],[.075,.15,.008],Tb):e.sph([r,n-i-.06,.01],[.04,.09,.04],`#c9c4b8`,{n:8})}}function h8(e,t=.8){e.box([0,0,0],[t,.05,.02],Eb);for(let n=-t/2+.06;n<t/2;n+=.095){let t=.16+Cb()*.12;e.box([n,t/2-.03,.016],[.035,t,.006],`#dfe5e6`),e.box([n,-.09,.018],[.028,.11,.02],wb([Eb,`#7a3b1e`]))}}function g8(e,t,n,r=26,i=.35){for(let a=0;a<=r;a++){let o=a/r;e.sph([t[0]+(n[0]-t[0])*o,t[1]+(n[1]-t[1])*o-Math.sin(o*Math.PI*3)**2*i,t[2]+(n[2]-t[2])*o],.062,a%2?`#f59a1a`:`#f7c81e`,{n:8})}}function _8(e,t,n,r){e.line([t,n,r],[t,n-.42,r],.005,Eb),e.sph([t,n-.4,r],[.045,.055,.045],`#f7d628`,{n:9});for(let i=0;i<6;i++)e.line([t,n-.1-i*.04,r],[t+(i%2?1:-1)*.06,n-.16-i*.04,r+.02],.011,`#3f9b3a`)}function v8(e,t,n,r,i=1.2,a=`#c8202a`){e.line([t,r,n],[t,r-i,n],.012,Eb),e.cyl([t,r-i-.1,n],.24,.22,a,{t:.28,n:18}),e.sph([t,r-i-.2,n],.08,`#fff0b8`,{em:1,n:10})}function y8(e,t,n,r,i=1.2,a=0){e.at(t,n,r,a,()=>{e.box([0,.05,0],[i+.12,.06,.1],`#d9d4c6`),e.line([-i/2,0,0],[i/2,0,0],.025,`#f4fff8`,{em:1})})}function b8(e,t,n,r,i,a=3){for(let o=0;o<a;o++){let a=[`#c8202a`,`#d9d4c6`,`#f2b51d`,`#2c57b8`][o%4];e.line([t,r-o*.13,i],[n,r-o*.13,i],.035+o%2*.015,a);for(let a=t+.8;a<n;a+=2.1)e.cyl([a,r-o*.13,i],.07,.05,Eb,{r:[0,0,Math.PI/2],n:10})}}function x8(e,t,n,r=9,i=.6,a=0){for(let o=0;o<r;o++){let r=Cb()*6.28,o=t+(Cb()-.5)*i,s=n+(Cb()-.5)*i;e.line([o,a+.012,s],[o+Math.cos(r)*.05,a+.012,s+Math.sin(r)*.05],.009,`#fbf7ea`,{n:5}),e.line([o+Math.cos(r)*.05,a+.012,s+Math.sin(r)*.05],[o+Math.cos(r)*.075,a+.012,s+Math.sin(r)*.075],.01,`#e08a35`,{n:5})}}function S8(e,t,n,r=`#c8202a`,i=.5){e.cyl([t,i,n],.19,.06,r,{n:16});for(let r=0;r<4;r++){let a=r*1.571+.78;e.line([t+Math.cos(a)*.13,i,n+Math.sin(a)*.13],[t+Math.cos(a)*.2,0,n+Math.sin(a)*.2],.015,Eb)}e.tor([t,i*.4,n],.17,Eb,{t:.07,r:[Math.PI/2,0,0],d:.17})}function C8(e,t,n,r=1,i=`#1c1b22`){e.sph([t,.22*r,n],[.3*r,.25*r,.27*r],i,{n:9}),e.cyl([t,.5*r,n],.07*r,.14*r,i,{n:7,t:1.8})}function w8(e,t,n,r){e.cyl([t,n+.045,r],.026,.09,`#c98d55`,{n:10,t:1.25}),e.cyl([t,n+.085,r],.034,.02,`#eef3f0`,{n:10})}var T8={name:`Arunav Ganguly`,alias:`Bhaida`,place:`Gurugram, India`,email:`arunavgangulyis@gmail.com`,links:[[`Email`,`mailto:arunavgangulyis@gmail.com`],[`LinkedIn`,`https://www.linkedin.com/in/arunav-ganguly-9a3194311`],[`GitHub`,`https://github.com/weblaze`],[`Instagram, @bhaidabaaz`,`https://www.instagram.com/bhaidabaaz`],[`Behance`,`https://www.behance.net/arunavganguly`]],summary:`Computer science and engineering graduate, class of 2026. I lead software at a healthcare compliance SaaS, build AI operations tools used in the field, and research turning music into images. I also write and make films, direct shoots and design under the name Bhaida.`},E8={veriart:{room:`cold`,kind:`Main course`,name:`VeriART-Tec`,role:`Software Lead, brand design`,dates:`Feb 2026 to now`,body:[`Compliance software for fertility clinics and donor banks, built around India's ART (Regulation) Act and Rules 2022. The law is the recipe, and the server does not let anyone skip a step.`,`I lead software in a team of four developers, built most of it, and lead the brand design and tone of voice.`],facts:[`19-state donor and 8-state bank workflow, with transitions enforced on the server`,`4 services in production on Railway: 2 FastAPI, 2 Next.js`,`100+ endpoint REST API, JWT auth, role-based access, full audit trail`,`Patient portal, with time-limited signed links for medical documents`],stack:[`FastAPI`,`SQLAlchemy`,`PostgreSQL`,`Supabase`,`Next.js`,`Railway`],imgs:[`veri-mark`],links:[[`veriart-tec.in`,`https://veriart-tec.in`]]},veriho:{room:`cold`,kind:`Main course`,name:`VeriHO`,sub:`formerly Tensor`,role:`Developer`,dates:`Oct 2026 to now, in live testing`,body:[`An operations system for a contractor who builds IVF clinics. Supervisors send photos, texts and Hindi voice notes from site. An LLM transcribes and tags them, a coordinator approves with one click, and each update goes where it belongs.`,`The planner works out tasks and order-by dates from templates, dependencies and learned lead times, then complains hourly when something slips.`],facts:[`Hindi voice notes in, sorted updates out`,`Exceptions-first view for the head of operations`,`Tests and CI`],stack:[`Next.js 15`,`TypeScript`,`Supabase`,`Gemini API`,`Cloudflare Workers`,`Vitest`],links:[[`Code on GitHub`,`https://github.com/weblaze/veriho`]]},crm:{room:`cold`,kind:`Side`,name:`Operations CRM`,role:`Developer`,dates:`Aug to Sep 2026`,body:[`Daily updates and a lead pipeline for a turnkey contracting business. I built four working versions, from Google Forms and Apps Script up to Next.js and Supabase, all feeding one manager dashboard for red flags. VeriHO grew out of it.`],stack:[`Next.js`,`Supabase`,`Apps Script`]},sweeper:{room:`cold`,kind:`Snack`,name:`Desk Sweeper`,role:`Maker`,dates:`Mini project`,body:[`A pixel-art squeegee for the Windows desktop. Pull it across the screen and it drags your real icons into a corner, where you sort them into folders. Nothing is deleted and every sort can be undone.`],stack:[`TypeScript`,`Win32 calls`],links:[[`Code on GitHub`,`https://github.com/weblaze/desk-sweeper`]]},failures:{room:`cold`,kind:`Slow cook`,name:`Museum of Failures`,role:`Maker`,dates:`On hold`,body:[`An endless 3D museum hallway of failure stories you scroll through. A large project, resting for now. Yes, the failure museum is unfinished.`],stack:[`React Three Fiber`,`Express`,`Prisma`],links:[[`Code on GitHub`,`https://github.com/weblaze/museum-of-failures`]]},landings:{room:`cold`,kind:`Tasting plate`,name:`Landing pages`,role:`Designer and developer`,dates:`Explorations`,body:[`Three explorations: early landing pages for VeriART, one for 515 House studio, and one for Thryv, a fitness-tech start-up project that has since closed.`],links:[[`515 House`,`https://515-landing.vercel.app`],[`Thryv`,`https://thryv-landing.vercel.app`],[`VeriART version, code`,`https://github.com/weblaze/landingveriart`]]},leftovers:{room:`cold`,kind:`Staff meal`,name:`College leftovers`,role:`Developer`,dates:`Student projects`,body:[`Parvarish: a daycare booking and monitoring platform.`,`Subchem: an AI-driven sustainable chemistry system.`,`Medicore: an AI health chatbot.`,`Itadaki-Masu: an AI recipe generator that recognises ingredients. In a kitchen portfolio, that one was destiny.`]},abstraction:{room:`lab`,kind:`Signature dish`,name:`Abstraction`,role:`Lead researcher`,dates:`2024 to now, paper in preparation`,body:[`Can a machine paint what a song feels like if nobody ever tells it what anything means? Abstraction generates abstract images from music with no text, no CLIP or CLAP and no human labels in training.`,`It listens with one self-supervised model (MERT), looks with another (DINOv2), and learns to carry the shape of a music collection over to a collection of paintings.`],facts:[`7,994 tracks and 5,832 paintings`,`0.82 structure-transfer Mantel correlation, stable across 3 seeds, against 0.42 for a PCA baseline`,`VAE and GAN generators, mappers, baselines and metrics in one modular pipeline`,`Runs and negative results logged in public`],stack:[`PyTorch`,`Hugging Face`,`MERT`,`DINOv2`,`Kaggle GPUs`],links:[[`Code and run logs`,`https://github.com/weblaze/minor`]]},xveri:{room:`office`,kind:`Shift`,name:`VeriART-Tec`,role:`Software Lead`,dates:`Feb 2026 to now, Gurugram`,body:[`Leading software in a four-developer team on healthcare compliance SaaS for assisted reproduction, plus the brand design. The full plate is in the Walk-in Freezer.`],links:[[`veriart-tec.in`,`https://veriart-tec.in`]]},xkh:{room:`office`,kind:`Shift`,name:`Killhous3`,role:`Co-founder, Creative and Operations Director`,dates:`Feb 2026 to now, New Delhi`,body:[`A clothing label and creative studio. With the team I run each collection end to end: concept and styling sketches, shoots, photography, video, commercials, e-commerce and the website.`],facts:[`Creative-directed 2 collections`,`Operations with 3 select stores, 2 overseas and 1 in Mumbai`,`Launched the second collection at AYC Mumbai in June 2026 with our own booth`],links:[[`killhous3.com`,`https://killhous3.com`]]},xbs:{room:`office`,kind:`Shift`,name:`BlueStitch AI`,role:`Generative AI Artist`,dates:`Mar to Sep 2026, Gurugram`,body:[`An AI-native film studio. I went from intern to studio operations in six months.`],facts:[`Wrote 4 AI short films and generated 3 of them, plus 3+ vertical micro-dramas`,`Co-built the studio's LLM production pipeline, from logline to shot lists and prompts`,`6 reusable prompt modules and SOPs`,`Silver at India Film Project with the team's film Binge`],stack:[`Claude`,`Kling`,`Higgsfield`,`WAN`,`Recraft`],links:[[`bluestitchai.com`,`https://bluestitchai.com`]]},xhuemn:{room:`office`,kind:`Shift`,name:`HUEMN`,role:`Design and Automation Intern`,dates:`Aug to Nov 2025, New Delhi`,body:[`A ready-to-wear fashion brand. I ran the Meta Ads system, designed social campaign graphics and automated the boring parts.`],facts:[`Inventory automated with Shopify-linked spreadsheets shared across departments`,`n8n and Make workflows linking Google Drive, Dropbox, Notion and Discord`],links:[[`huemn.in`,`https://huemn.in`]]},xiaeste:{room:`office`,kind:`Shift`,name:`IAESTE India`,role:`IT and Data Analytics Head`,dates:`Sep 2022 to Sep 2024, Jaipur`,body:[`Student-run international exchange, at the Manipal University Jaipur chapter. Coordinator first, then head: I led data analytics and IT operations for programmes with 50+ participants.`]},edu:{room:`office`,kind:`Training`,name:`Education`,role:`B.Tech (Hons.), Computer Science and Engineering`,dates:`2022 to 2026`,body:[`Manipal University Jaipur, specialising in IoT and Intelligent Systems. Coursework in computer vision, NLP, social network analysis, HCI, data structures and algorithms.`,`Before that: Shri Ram Centennial School, Dehradun, 2014 to 2022.`],facts:[`Certificates: Machine Learning with Python; Python for Data Science, AI and Development; Databases and SQL for Data Science; Data Visualization with Python; Web Application Technologies and Django`]},skills:{room:`office`,kind:`Mise en place`,name:`Skills`,role:`What is always within reach`,dates:``,body:[],groups:[[`Languages`,`Python, TypeScript, JavaScript, SQL, C++, Java`],[`AI and ML`,`PyTorch, TensorFlow, Hugging Face Transformers, LLM APIs (Gemini, Claude), RAG, self-supervised learning, VAEs, GANs, computer vision, NLP`],[`Backend and data`,`FastAPI, SQLAlchemy, Pydantic, PostgreSQL, Supabase, Firebase, JWT, finite state machines`],[`Frontend and DevOps`,`React, Next.js, Tailwind CSS, Figma, GitHub Actions, Vercel, Railway, Cloudflare Workers, Vitest`],[`Automation`,`n8n, Make, Google Apps Script, Shopify, Meta Ads, Telegram Bot API`],[`Creative`,`Kling, Higgsfield, WAN, Recraft, Photoshop, Illustrator, Premiere Pro, DaVinci Resolve, TouchDesigner, Blender`],[`Spoken`,`English, Hindi`]]},binge:{room:`cinema`,code:`A1`,kind:`Award winner`,name:`Binge`,role:`Writing and AI generation, with team BlueStitch AI`,dates:`2026`,body:[`Silver Film of the Year in the AI category at the India Film Project 50 Hour Filmmaking Challenge.`],video:`D_Uj7oHgEUM`},hotel:{room:`cinema`,code:`A2`,kind:`AI short film`,name:`Hotel California`,role:`Writer, AI generation`,dates:`2026, BlueStitch AI`,body:[`One of four AI short films I wrote at BlueStitch AI.`],video:`EXY9Mxo2rKY`},egos:{room:`cinema`,code:`A3`,kind:`AI short film`,name:`Altered Egos`,role:`Writer, AI generation`,dates:`2026, BlueStitch AI`,body:[`One of four AI short films I wrote at BlueStitch AI.`],video:`U3xQsXqUQO8`},templar:{room:`cinema`,code:`B1`,kind:`Vertical micro-drama`,name:`Knights Templar`,role:`AI generation`,dates:`2026, BlueStitch AI`,body:[`A short-form drama made for phones. I worked on the generation, not the writing.`],video:`_FgkLPqn46o`},tooty:{room:`cinema`,code:`B2`,kind:`Short film`,name:`Tooty Fruity`,role:`Director`,dates:`Dec 2024`,body:[`A coming-of-age short about a girl's first period and her brother's support. An India Film Project season 14 entry, made with a team of friends at Aperture MUJ.`],video:`gu8n9WhngBA`},leftright:{room:`cinema`,code:`B3`,kind:`Short film`,name:`Left? Right`,role:`Assistant director`,dates:`Jul 2024`,body:[`An India Film Project short by Cinefilia, the dramatics and storytelling society of Manipal University Jaipur.`],video:`oAmL2-wg45k`},hoh:{room:`dishpit`,kind:`Full set`,name:`House of Hashbass Vol. 1`,role:`Assistant director`,dates:`Feb to May 2025`,body:[`Six music videos released by Hashbass with Misfits Inc. Directed, shot and edited by yungwuz.`],videos:[[`Cinema Score, with yungsta`,`NEj2LGZV41o`],[`Pain & Pride, with The Siege`,`0PHmTi5nWXQ`],[`Majra, with Saniya MQ`,`I5elzgoRECo`],[`Habit, with Spitfire`,`kJvX3rYOqds`],[`Sullan, with RAK`,`EBfwEjWSzNg`],[`Don't Hit My Line, with PYRX`,`1kn5EEYeT2I`]]},mm:{room:`dishpit`,kind:`Single`,name:`MM, by HYKE and Dopeoman`,role:`Assistant director and second camera`,dates:`Sep 2026`,body:[`Official music video, produced by Warm White Entertainment and directed by Yung Wuz.`],video:`4kXKVcJmSuk`},hiraeth:{room:`dishpit`,kind:`Unreleased`,name:`Hiraeth`,sub:`a project by Lvkshay`,role:`Full creative direction`,dates:`Apr to Jul 2026`,body:[`Five full-length visualisers, the cover, the tracklist and the lead-track cover, with the shoot and photography made as a team.`],facts:[`Creative direction and visuals: @bhaidabaaz`,`DOP: @gupta.__.ansh`,`Additional photography and video: @lakao.png, @yungwuz`,`Production and logistics: @yungwuz`],imgs:[`hir-cover`,`hir-saaya`,`hir-outnow`,`hir-1`,`hir-2`,`hir-3`,`hir-4`,`hir-5`,`hir-6`]},sms:{room:`pastry`,kind:`Cover art`,name:`Sing My Song`,role:`Cover artist`,dates:`Jun 2026`,body:[`Illustrated cover for Arnav Rayjew, Aseem and Lil Kabeer, with the variants I liked too much to bin.`],imgs:[`sms-cover`,`sms-2`,`sms-3`,`sms-4`,`sms-5`,`sms-6`]},boaf:{room:`pastry`,kind:`Release design`,name:`Birds of a Feather`,role:`Graphic design for RayJew`,dates:`Nov 2024 to Jan 2025`,body:[`A nine-track release, out 17 January 2025. Main cover, tracklist, the Broke Days lead cover, and CD and sweatshirt mock-ups.`],imgs:[`boaf-cover`,`boaf-broke`,`boaf-tracklist`,`boaf-cd`,`boaf-cds`,`boaf-s1`,`boaf-s2`,`boaf-s3`]},bake:{room:`pastry`,kind:`Brand design`,name:`Bake Away by Shef`,role:`Brand and promotional designer`,dates:`2026`,body:[`An actual food business. Logo, flyers, posters, Instagram posts, menu, packaging and stickers.`,`The imagery is AI-generated; the direction, selection and layout are mine.`],imgs:[`ba-pizza1`,`ba-pizza2`,`ba-momo1`,`ba-momo2`,`ba-cup1`,`ba-cup2`,`ba-pizza3`,`ba-logos`,`ba-badge`]},lost:{room:`pastry`,kind:`Cover art`,name:`Lost Souls`,role:`Cover artist`,dates:``,body:[`Cover, tracklist and release posts for a client.`],imgs:[`ls-title`,`ls-cover`,`ls-track`,`ls-out`]},vikrant:{room:`pastry`,kind:`Cover art`,name:`Silence Shame and Drive Glow`,role:`Cover artist, for Vikrant`,dates:``,body:[`Cover artworks for a client who had just started making music.`],imgs:[`vk-silence`,`vk-drive`,`vk-dash`,`vk-city`]},dhanji:{room:`pastry`,kind:`Event design`,name:`Dhanji, live on campus`,role:`Promotional design`,dates:``,body:[`Posters, standee and flex for a Dhanji event at my college, hosted by Litmus.`],imgs:[`dh-poster`,`dh-promo`,`dh-standee`,`dh-wide`,`dh-flex`]},veribrand:{room:`pastry`,kind:`Brand system`,name:`VeriART-Tec, the brand`,role:`Brand design and tone of voice`,dates:`2026`,body:[`The same product as the one in the Walk-in Freezer, from the other side: one design system with its own face for each portal, so a donor, a bank and a clinic each get their own room in the same house.`],imgs:[`veri-mark`],links:[[`veriart-tec.in`,`https://veriart-tec.in`]]},khfilm:{room:`dock`,kind:`Collection film`,name:`final foundfootage`,role:`C2 creative direction, film shoot and post-production`,dates:`Jul 2026`,body:[`The film for the second Killhous3 collection. The garments were designed by the rest of the team.`],video:`g-SrRssqyfQ`,links:[[`killhous3.com`,`https://killhous3.com`]]},khvp:{room:`dock`,kind:`Film`,name:`Mohima, in Visually Pleasing`,role:`Writer, post-production and co-creative direction`,dates:`Mar 2026`,body:[`A film for Killhous3. Media production and editing with the team.`],video:`jWHJRdGOcuQ`},khc1:{room:`dock`,kind:`Capsule`,name:`Killhous3 C1`,role:`Creative direction, photography, lighting and post-production`,dates:``,body:[`The first capsule collection shoot. The garments were designed by the rest of the team.`,`Pictures and full team credits are on their way.`]},khayc:{room:`dock`,kind:`Booth and takeover`,name:`Killhous3 at AYC`,role:`Booth production, design and sales; edit lead on the takeover`,dates:`Jun 2026, Mumbai`,body:[`Our own booth at AYC Mumbai for the second collection, and a collaborative takeover.`,`Pictures and full team credits are on their way.`]},nomizo:{room:`dock`,kind:`Photography`,name:`Nomizo`,role:`Photographer`,dates:``,body:[`A fashion party, shot from inside it.`],imgs:[`nz-1`,`nz-2`,`nz-3`,`nz-4`,`nz-5`]},concerts:{room:`dock`,kind:`Photography`,name:`Concerts`,role:`Photographer`,dates:``,body:[`Gunda, Baijoo and Unkill Ji, live. The full sets are on Behance.`],links:[[`See them on Behance`,`https://www.behance.net/arunavganguly`]]}},ex={alley:{n:0,name:`Back Alley`,sign:`BHAIDA'S`,what:`Start here`,side:null,ingredient:null},line:{n:1,name:`The Line`,sign:`THE LINE`,what:`The main kitchen`,side:null,ingredient:`Salt`},cold:{n:2,name:`Walk-in Freezer`,sign:`WALK-IN`,what:`Software and AI products`,side:`tech`,ingredient:`Ice, 19 cubes`},lab:{n:3,name:`Fermentation Cellar`,sign:`CELLAR`,what:`Research`,side:`tech`,ingredient:`A pickled song`},office:{n:4,name:`Reception`,sign:`RECEPTION`,what:`Experience, education, skills`,side:`tech`,ingredient:`Good paper`},cinema:{n:5,name:`The Bar`,sign:`BAR`,what:`Films`,side:`art`,ingredient:`Silver leaf`},dishpit:{n:6,name:`Dish Pit`,sign:`DISH PIT`,what:`Music videos and visuals`,side:`art`,ingredient:`Bass, reduced`},pastry:{n:7,name:`Pastry Kitchen`,sign:`PASTRY`,what:`Covers, posters, brands`,side:`art`,ingredient:`Icing`},dock:{n:8,name:`Dry Store`,sign:`DRY STORE`,what:`Killhous3 and photography`,side:`art`,ingredient:`Selvedge`},table:{n:9,name:`Chef's Table`,sign:`CHEF'S TABLE`,what:`Say hello`,side:null,ingredient:null}},tx={alley:[`Kitchen closed at one. It is 2:47. You are either lost or hiring.`,`I'm Bhaida. The paperwork says Arunav Ganguly. Same person, different apron.`,`Your ticket is blank. Every station in there puts one thing on your plate.`,`Fill it and bring it to my table. Or skip the queue, there is a menu in the corner.`],line:[`Behind! Sorry. Habit.`,`Blue tape on the floor is tech. Pink tape is everything my mother calls "the other thing".`,`Touch the spice rack if you want the walls to taste different.`,`You hire one cook, you get the whole brigade. It is just me in different hats.`],cold:[`Close the door, you are letting the uptime out.`,`Everything in here is in production or on ice. Some of it is both.`,`That big fridge has nineteen states. No, you cannot go from three to nine. Lawyers checked.`],lab:[`Everything down here is alive. Say hello to the crocks, they gossip.`,`You feed it a song. It paints. Nobody tells it what a song is.`,`Hit the pots. That one is a toy, the real one needs GPUs.`],office:[`Do you have a booking? Nobody has a booking. Sit.`,`Behind me, every kitchen I have worked in. All real. Even the plant.`,`The lobster is staff. Do not order the lobster.`],cinema:[`Last orders was an hour ago. Sit down anyway, I pour films.`,`A1 won silver at India Film Project. I check on it every night.`,`Four short films written in six months. I was also asleep at some point.`],dishpit:[`Seven music videos went through this sink.`,`Mind the water. Actually, let the water mind you.`,`The records are clean. The bass is not.`],pastry:[`Every cover is a cake. People do judge it by the outside.`,`The posters on the wall are for a real bakery. The momos are better than the posters, and I made the posters.`,`Lick the icing and you owe me a brief.`],dock:[`That is not a stockroom, that is a collection launch.`,`We make clothes at Killhous3. I point the camera and count the crates.`,`Honk if you understand fabric sourcing.`],table:[`There you are. The good table, by the window.`,`That is the whole menu. One person cooked it.`,`If you want seconds, the address is on the table.`]},nx=Math.PI,rx=`#10181c`,ix=`#c6fff2`,ax=new B;function ox(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;ax.copy(t),ax[r]=0,ax.normalize();let l=.5*o/(o+s),u=1-ax.angleTo(e)/c;return Math.sign(ax[n])===1?u*l:s/(o+s)+l+l*(1-u)}var sx=class e extends uu{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new B,c=new B,l=new B(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new B,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=ox(m,c,`z`,`y`,i,n),f[a+1]=1-ox(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-ox(m,c,`z`,`y`,i,n),f[a+1]=1-ox(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-ox(m,c,`x`,`z`,i,e),f[a+1]=ox(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-ox(m,c,`x`,`z`,i,e),f[a+1]=1-ox(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-ox(m,c,`x`,`y`,i,e),f[a+1]=1-ox(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=ox(m,c,`x`,`y`,i,e),f[a+1]=1-ox(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},cx=(...e)=>new B(...e),lx=new Map,ux=(e,t)=>{let n=lx.get(e);return n||((n=t()).index&&(n=n.toNonIndexed()),lx.set(e,n)),n},K=(e,t,n,r=.04,i=2)=>ux(`rb${[e,t,n,r,i]}`,()=>new sx(e,t,n,i,Math.min(r,e/2.01,t/2.01,n/2.01))),q=(e,t,n=.02,r=[],i=1)=>{let a=new dd(e.map(e=>new z(...e)));for(let e of r)a.holes.push(new ud(e.map(e=>new z(...e))));let o=new Cf(a,{depth:t-n*2,bevelEnabled:n>0,bevelThickness:n,bevelSize:n,bevelOffset:-n,bevelSegments:i});return o.translate(0,0,-(t-n*2)/2),o};function J(e,t=24){let n=[],r=[],i=e.slice(1).map((t,n)=>{let r=e[n],i=Math.hypot(t[0]-r[0],t[1]-r[1])||1;return[(t[1]-r[1])/i,-(t[0]-r[0])/i]}),a=(e,t)=>{let n=i[Math.max(0,e-1)],r=i[Math.min(i.length-1,e)],a=t?r:n;return n[0]*r[0]+n[1]*r[1]>.76?[(n[0]+r[0])/2,(n[1]+r[1])/2]:a};for(let i=0;i+1<e.length;i++)for(let o=0;o<t;o++){let s=o/t*6.28318,c=(o+1)/t*6.28318,l=e[i],u=e[i+1],d=a(i,1),f=a(i+1,0),p=(e,t,i)=>{n.push(e[0]*Math.cos(i),e[1],e[0]*Math.sin(i)),r.push(t[0]*Math.cos(i),t[1],t[0]*Math.sin(i))};p(l,d,s),p(u,f,s),p(u,f,c),p(l,d,s),p(u,f,c),p(l,d,c)}let o=new To;return o.setAttribute(`position`,new uo(n,3)),o.setAttribute(`normal`,new uo(r,3)),o}var dx=(e,t,n=8,r=0,i=!1)=>new rp(new wu(e.map(e=>cx(...e)),i),r||e.length*5,t,n,i).toNonIndexed(),fx=(e,{detail:t=3,sq:n=.8,cuts:r=9,rough:i=.035}={})=>ux(`rk${[e,t,n,r,i]}`,()=>{let a=eb(e*977+13),o=x4(new Ef(1,t*3-1).deleteAttribute(`uv`).deleteAttribute(`normal`),1e-4),s=o.attributes.position,c=cx(),l=[[cx(0,1,0),n],[cx(0,-1,0),n*.9]];for(let e=0;e<r;e++)l.push([cx(a()-.5,(a()-.5)*.7,a()-.5).normalize(),.74+a()*.22]);let u=[a()*9,a()*9,a()*9];for(let e=0;e<s.count;e++){c.fromBufferAttribute(s,e).normalize();let t=0;for(let[e,n]of l)t+=Math.exp(-9*Math.min(4,n/Math.max(.02,c.dot(e))));let n=Math.min(1,-Math.log(t+Math.exp(-9))/9)+.07;n+=i*(Math.sin(c.x*4.1+u[0])+Math.sin(c.y*5.3+u[1]+c.x*2)+Math.sin(c.z*4.7+u[2]))*.6+i*.5*Math.sin(c.x*11+u[1])*Math.sin(c.z*9+u[0]),c.multiplyScalar(n),s.setXYZ(e,c.x,c.y,c.z)}return o.computeVertexNormals(),o});function px(e,t,n,r,i,a,o,s,c,l=26,u={}){let d=eb(c),f=5e4+c*1.31;for(let c=0;c<l;c++){c/l;let p=d()*6.283,m=Math.sqrt(d()),h=(1-m*m)*a*(.55+d()*.5),g=(.15+.17*(1-m)+d()*.08)*Math.min(i*.75,a*2.3);e.sph([t+Math.cos(p)*m*i*.5,n+h,r+Math.sin(p)*m*o*.5],[g,g*(.86+d()*.2),Math.min(g,o)],s,{n:14,oid:f,...u})}}var mx=Math.PI,hx=[1,1,1];function gx(e,t,n,r,i,a,o,s=`#0d0c10`,{lid:c=!0,o:l={}}={}){e.geo(J([[0,0],[i*.95,0],[i,.015],[i,a],[i*1.05,a+.008],[i*1.05,a+.022],...c?[[i*.92,a+.03],[i*.35,a+i*.24],[0,a+i*.26]]:[[i*.94,a+.022],[i*.93,a*.5],[0,a*.5]]],26),[t,n,r],hx,o,l),c&&e.geo(J([[0,0],[i*.06,0],[i*.06,.02],[i*.15,.03],[i*.15,.045],[0,.055]],14),[t,n+a+i*.25,r],hx,s,l);for(let o of[-1,1])e.geo(dx([[o*i*.97,a*.7,-i*.3],[o*i*1.28,a*.73,-i*.22],[o*i*1.28,a*.73,i*.22],[o*i*.97,a*.7,i*.3]],i*.055+.003,6),[t,n,r],hx,s,l)}function _x(e,t,n,r,i,a,o,{hang:s=!1,a:c=0,o:l={}}={}){let u=()=>{e.geo(J([[0,0],[i*.8,0],[i,i*.28],[i*1.03,i*.28],[i*.98,i*.3],[i*.77,.012],[0,.012]],26),[0,0,0],hx,a,l),e.geo(dx([[0,i*.2,i*.92],[0,i*.34,i*1.25],[0,i*.4,i*2.1],[0,i*.38,i*2.4]],i*.075,7),[0,0,0],hx,o,l)};s?e.tilt(t,n-i*2.35,r,[mx/2,0,0],()=>e.at(0,0,0,mx,u)):e.at(t,n,r,c,u)}function vx(e,t,n,r,i,a,o,s={}){if(e.geo(dx([[0,0,.02],[0,-.03,0],[0,-i*.7,0],[0,-i,.01]],.007,6),[t,n,r],hx,o,s),a===0)e.geo(J([[0,0],[.045,.01],[.058,.045],[.054,.045],[.04,.018],[0,.01]],18),[t,n-i-.03,r+.035],hx,o,s);else if(a===1)e.geo(q([[-.04,0],[.04,0],[.045,-.12],[-.045,-.12]],.006,0),[t,n-i,r],hx,o,s);else if(a===2)for(let a=0;a<4;a++)e.geo(dx([[0,0,0],[Math.cos(a*.785)*.04,-.07,Math.sin(a*.785)*.04],[0,-.15,0],[-Math.cos(a*.785)*.04,-.07,-Math.sin(a*.785)*.04]],.003,4,14,!0),[t,n-i,r],hx,o,s);else e.geo(J([[0,0],[.07,0],[.07,.006],[0,.008]],20),[t,n-i-.06,r],hx,o,{...s,r:[mx/2,0,0]})}var yx=[[[0,0],[.038,0],[.04,.01],[.04,.19],[.032,.225],[.015,.25],[.014,.305],[.017,.307],[.017,.32],[0,.32]],[[0,0],[.046,0],[.048,.012],[.048,.17],[.04,.2],[.018,.225],[.018,.265],[.022,.267],[.022,.295],[0,.295]],[[0,0],[.055,0],[.06,.02],[.056,.1],[.03,.15],[.016,.165],[.016,.2],[.025,.203],[.025,.225],[0,.23]],[[0,0],[.026,0],[.028,.01],[.028,.24],[.012,.3],[.012,.35],[.015,.352],[.015,.37],[0,.37]],[[0,0],[.03,0],[.062,.035],[.066,.07],[.05,.115],[.018,.145],[.015,.2],[.02,.205],[.028,.235],[0,.255]],[[0,0],[.03,0],[.032,.01],[.032,.13],[.014,.185],[.013,.225],[.016,.226],[.016,.236],[0,.238]],[[0,0],[.035,0],[.036,.006],[.036,.23],[.014,.245],[.014,.285],[.02,.286],[.02,.315],[0,.316]]];function bx(e,t,n,r,i,a,o,s,c=1,l={}){let u=yx[i],d=i===6?4:18;if(e.geo(J(u,d),[t,n,r],[c,c,c],a,{...l,r:i===6?[0,mx/4,0]:[0,0,0]}),o){let a=Math.max(...u.map(e=>e[0]))+.0015,s=i===4?.045:i===2?.03:.05,d=i===4||i===2?.085:.13;i!==6&&e.geo(J([[a,s],[a,d]],18),[t,n,r],[c,c,c],o,l)}if(s){let i=u.at(-1)[1];e.cyl([t,n+(i-.012)*c,r],(u.at(-2)[0]+.002)*c,.03*c,s,{n:12,...l})}}var xx={rocks:[[0,0],[.034,0],[.04,.085],[.037,.085],[.032,.012],[0,.012]],wine:[[0,0],[.034,0],[.034,.003],[.005,.01],[.004,.08],[.012,.088],[.036,.12],[.037,.15],[.029,.185],[.027,.185],[.034,.15],[0,.095]],martini:[[0,0],[.036,0],[.036,.003],[.005,.01],[.004,.1],[.055,.165],[.052,.165],[0,.104]],pint:[[0,0],[.03,0],[.036,.09],[.041,.1],[.041,.15],[.038,.15],[.028,.01],[0,.01]]},Sx=(e,t,n,r,i,a,o=1,s={})=>e.geo(J(xx[t],20),[n,r,i],[o,o,o],a,s);function Cx(e,t,n,r,i,a=.74,o={}){e.geo(J([[0,0],[.17,0],[.19,.02],[.19,.06],[.17,.08],[0,.085]],24),[t,a,n],hx,r,o),e.geo(J([[.024,0],[.024,a]],12),[t,0,n],hx,i,o),e.geo(J([[0,0],[.2,0],[.2,.015],[.03,.04]],24),[t,0,n],hx,i,o),e.tor([t,a*.35,n],.15,i,{t:.07,r:[mx/2,0,0],d:.15,...o})}function wx(e,t,n,r,i,a,o,s,c,l,u,{slats:d=3,o:f={}}={}){e.at(t,n,r,i,()=>{let t=o/d;for(let n=0;n<d;n++){let r=t*(n+.5);for(let i of[-1,1])e.box([0,r,i*(s/2-.01)],[a,t*.8,.018],n%2?c:l||c,f),e.box([i*(a/2-.01),r,0],[.018,t*.8,s-.04],n%2&&l||c,f)}for(let t of[-1,1])for(let n of[-1,1])e.box([t*(a/2-.035),o/2,n*(s/2-.035)],[.035,o,.035],c,f);e.box([0,.012,0],[a-.02,.02,s-.02],c,f),u?.(a-.09,o,s-.09)})}function Tx(e,t,n,r,i,a,o,{ry:s=0,sx:c=1,o:l={}}={}){let u=o?[[0,0],[.26,0],[.32,.06],[.33,.3],[.27,.5],[.25,.56],[.3,.6],[.32,.66],[.27,.67],[.22,.6],[0,.58]]:[[0,0],[.26,0],[.33,.08],[.32,.34],[.2,.52],[.07,.58],[.06,.62],[.13,.72],[0,.69]];e.geo(J(u,14),[t,n,r],[i*c,i,i*.86],a,{r:[0,s,0],...l}),o&&e.geo(J([[.235,.58],[.15,.635],[0,.65]],14),[t,n,r],[i*c,i,i*.86],o,{r:[0,s,0],...l})}function Ex(e,t,n,r,i,a,o,s,c,l,{open:u=!1,o:d={}}={}){e.at(t,n,r,i,()=>{if(e.box([0,o/2,0],[a,o,s],c,d),e.box([0,o+.002,0],[a*.16,.004,s],l,d),e.box([0,o*.86,s/2+.001],[a*.16,o*.28,.003],l,d),u)for(let t of[-1,1])e.box([t*a*.62,o+.05,0],[a*.38,.012,s],c,{r:[0,0,t*.5],...d})})}function e5(e,t,n,r,i,a,o,s){for(let c=0;c<i;c++)e.geo(J([[0,0],[a*.6,0],[a,.014],[a,.019],[a*.6,.006],[0,.006]],26),[t,n+c*.013,r],hx,c%4==2&&s?s:o)}var t5=(e,t,n,r,i,a,o,s)=>e.geo(J([[0,0],[i,0],[0,a]],14),[t,n,r],hx,o,s),n5=Math.PI,Y=[1,1,1],r5=`#d8392c`,i5=`#14131c`,a5=`#dfe79a`,o5=`#d0893a`,s5=`#b56f28`,c5=`#5f9e4e`,l5=`#3f7a45`,u5=`#8fb4e4`,d5=`#4b72b4`,f5=`#e2592c`,p5=`#fbf8ec`,m5=`#f5d65c`,h5=`#c9cfcb`,g5=Math.PI,_5=`#19171a`,v5=`#2c2a2d`,y5=`#b9bcbd`,b5=`#5f6f78`,x5=`#3a4248`,S5=`#a98a5f`,C5=`#b5322b`,w5=`#e9e5da`,T5=(e,t=5)=>new wu(e.map(e=>new B(e[0],e[1],0)),!1,`centripetal`).getPoints(e.length*t).map(e=>[e.x,e.y]);function E5(e,t,n,r,i=w5){let a=eb(r*71+3),o=e=>e[Math.floor(a()*e.length)],s=(t,n,r,i=.22,a=y5,o)=>{let s=Math.sign(n);e.geo(J([[r*.55,-i/2],[r*.93,-i/2],[r,-i/2+.03],[r,i/2-.03],[r*.93,i/2],[r*.55,i/2],[r*.5,i/2-.05],[0,i/2-.05]],20),[t,r,n],[1,1,1],v5,{r:[s*g5/2,0,0]}),e.cyl([t,r,n+s*(i/2-.02)],r*.5,.03,a,{r:[g5/2,0,0],n:14});for(let a=0;a<5;a++){let o=a*1.257;e.cyl([t+Math.cos(o)*r*.28,r+Math.sin(o)*r*.28,n+s*i/2],.028,.03,_5,{r:[g5/2,0,0],n:7})}if(e.cyl([t,r,n+s*i/2],r*.13,.04,_5,{r:[g5/2,0,0],n:9}),o)for(let a=0;a<16;a++){let o=a/16*6.283;e.box([t+Math.cos(o)*r,r+Math.sin(o)*r,n],[.09,.13,i*.96],v5,{r:[0,0,o]})}},c=(t,n,r)=>{for(let i of[-1,1])e.cyl([t,n*.96,i*(r/2-.06)],n*1.17,.16,_5,{r:[g5/2,0,0],n:20})},l=(t,n,r,i,a,o=0,s=.82,c)=>{let l=n[0]-t[0],u=n[1]-t[1],d=Math.hypot(l,u);e.box([(t[0]+n[0])/2,(t[1]+n[1])/2,o],[d*s,i,r],a,{r:[0,0,Math.atan2(u,l)],...c})},u=(t,n,r,i=.1,a=`#f3e9c0`)=>{e.geo(J([[0,0],[i*1.2,0],[i*1.2,.05],[i,.08],[0,.08]],14),[t,n,r],[1,1,1],y5,{r:[0,0,-Math.sign(t)*g5/2]}),e.cyl([t+Math.sign(t)*.085,n,r],i*.85,.02,a,{r:[0,0,g5/2],n:14})},d=(t,n,r,i)=>{for(let a of[-1,1])e.box([t,(n+r)/2,a*i/2],[.014,r-n,.012],_5),e.box([t-.16,r-.12,a*(i/2+.012)],[.13,.03,.03],y5)},f=(t,n,r,i=y5)=>{e.geo(K(.12,.13,r+.06,.05,2),[t,n,0],[1,1,1],i);for(let a of[-.3,.3])e.box([t,n+.02,a*r],[.16,.18,.06],i)},p=(t,n)=>e.box([t,n,0],[.02,.12,.42],`#e6c84a`),m=(t,n,r,i,a=6)=>{e.box([t,n,0],[.03,i,r],_5);for(let o=0;o<a;o++)e.box([t+Math.sign(t)*.012,n-i/2+(o+.5)*i/a,0],[.025,i/a*.35,r*.96],y5)},h=(t,n)=>{for(let r of[-1,1]){e.geo(q(t,.03,0),[0,0,r*n/2],[1,1,1],x5);let i=t.reduce((e,t)=>e+t[0],0)/t.length,a=t.reduce((e,t)=>e+t[1],0)/t.length;e.geo(q(t.map(e=>[i+(e[0]-i)*.9,a+(e[1]-a)*.86]),.035,0),[0,0,r*n/2],[1,1,1],b5),e.box([i+.1,a,r*(n/2+.02)],[.02,Math.abs(t[0][1]-a)*1.3,.008],`#a9b8bd`,{r:[0,0,-.5]})}},g=(t,n,r)=>{for(let i of[-1,1])e.line([t,n,i*r/2],[t+.03,n+.1,i*(r/2+.14)],.013,_5),e.geo(K(.05,.13,.16,.02,1),[t+.03,n+.14,i*(r/2+.18)],[1,1,1],_5)},_=(t,n,r,i)=>{for(let a of[-1,1]){e.line([t-r/2,n+.12,a*i/2],[t+r/2,n+.12,a*i/2],.018,_5);for(let o=0;o<4;o++)e.line([t-r/2+o*r/3,n,a*i/2],[t-r/2+o*r/3,n+.12,a*i/2],.014,_5)}for(let a=0;a<6;a++)e.line([t-r/2+a*r/5,n+.1,-i/2],[t-r/2+a*r/5,n+.1,i/2],.013,_5);let c=3+Math.floor(a()*4);for(let l=0;l<c;l++){let c=t-r/2+.3+a()*(r-.6),l=(a()-.5)*(i-.4),u=a();if(u<.4){e.geo(K(.6,.24,.42,.05,2),[c,n+.24,l],[1,1,1],o([S5,`#6a4a34`,`#3f6a55`,C5]),{r:[0,a()*.6,0]});for(let t of[-.16,.16])e.box([c+t,n+.24,l],[.03,.25,.44],_5,{r:[0,0,0]})}else u<.65?e.geo(J([[0,-.45],[.15,-.45],[.17,-.4],[.17,.4],[.15,.45],[0,.45]],12),[c,n+.29,l],[1,1,1],o([`#4d7a42`,`#3f7fa0`,C5]),{r:[0,a(),g5/2]}):u<.85?s(c,.001+l,.001,.001):e.box([c,n+.35,l],[.45,.45,.4],`#b9925c`,{r:[0,a(),0]})}e.rope([t-r/2,n+.13,-i/2],[t+r/2,n+.13,i/2],-.38,.012,w5,8)},v=(t,n,r,i=o([`#7a4a2f`,`#c69472`,`#5a3823`,`#e0b08a`]))=>{e.geo(K(.34,.42,.4,.1,2),[t,n,r],[1,1,1],o([`#5b6fa0`,`#a04a3a`,`#d9d2bf`,`#4a5a44`])),e.sph([t+.02,n+.36,r],[.14,.17,.14],i),e.sph([t-.02,n+.44,r],[.16,.13,.16],o([_5,`#8a2f24`,`#c9a23a`])),e.line([t+.1,n+.1,r+.18],[t+.42,n+.08,r+.1],.045,i),e.tor([t+.45,n+.1,r],.17,_5,{t:.1,r:[0,g5/2-.3,0],d:.17})},y=(t,n,r,i,o,s)=>e.at(t,n,r,o>0?0:g5,()=>e.card([0,0,.004],i,i,s??Math.floor(a()*32))),b=(t,n,r,i=`#e6b32a`)=>{for(let o of[-1,1])for(let s=0;s<4;s++)e.geo(q(T5([[t,n-.16+s*.09],[t-.5-a()*.4,n-.14+s*.1],[t-.9-a()*.6,n-.02+s*.07],[t-.45,n-.06+s*.1],[t,n-.08+s*.09]],3),.012,0),[0,0,o*(r/2+.004)],[1,1,1],s%2?`#c8552a`:i)},x=(e,t,n,r)=>{for(let i=0;i+1<e.length;i++)l(e[i],e[i+1],n,.02,r,t,.97)},S=(t,r,{hood:o=.9,roof:_=1.42,tail:v=.92,r:y=.33,squash:b=0}={})=>{let x=t/2,S=T5([[-x,.34],[-x-.03,.62],[-x+.08,v-.05],[-x+.5,v],[-.2,v+.03],[x-1.25,o+.03],[x-.35,o-.07],[x,.68],[x,.34]],4);e.geo(q(S,r,.06),[0,0,0],[1,1,1],n),e.box([0,.3,0],[t-.5,.14,r-.2],_5);let C=[-x+.62,v],w=[-x+1.15,_],T=[x-2,_-b],E=[x-1.3,o+.02];e.geo(q(T5([C,[w[0]-.1,_-.06],w,T,[T[0]+.1,_-.06-b],E],4),r*.84,.05),[0,0,0],[1,1,1],n);let D=(w[0]+T[0])/2;h([[C[0]+.28,v+.07],[w[0]+.06,_-.1],[D-.05,_-.08],[D-.05,v+.07]],r*.84+.004),h([[D+.05,v+.07],[D+.05,_-.08],[T[0]-.02,_-.1-b],[E[0]-.22,v+.07]],r*.84+.004),l([E[0]+.03,E[1]+.04],[T[0]+.1,T[1]-.04],r*.72,.03,b5),l([C[0]-.02,C[1]+.04],[w[0]-.1,_-.06],r*.7,.03,b5);for(let e of[-x+.8,x-.78]){c(e,y,r);for(let t of[-1,1])s(e,t*(r/2-.08),y,.2,a()<.5?y5:i)}d(D,.42,v,r),d(D+.95,.42,v,r),d(D-.85,.5,v,r),f(x+.02,.45,r),f(-x-.02,.47,r);for(let t of[-1,1])u(x-.02,.66,t*r*.36,.1),e.box([-x-.01,.7,t*r*.36],[.05,.13,.26],C5);return m(x+.005,.66,r*.48,.16),p(x+.09,.45),p(-x-.09,.5),g(E[0]-.1,v,r*.9),e.line([-x-.1,.28,r*.3],[-x+.4,.28,r*.3],.035,y5),l([x-1.2,o+.035],[x-.35,o-.03],.02,.012,_5,r*.28,1),l([x-1.2,o+.035],[x-.35,o-.03],.02,.012,_5,-r*.28,1),{h:x,mid:D,roof:_,tail:v,W:r,d:T,c:w,e:E,hood:o}},C={sedan(){let e=S(4.3,1.68);a()<.6&&_(e.mid,e.roof,1.3,1.2);for(let e of[-1,1])for(let t=0;t<3;t++)y(-1.4+t*1.1+a()*.3,.66,e*.846,.2+a()*.1,e)},finned(){let t=S(5.2,1.8,{roof:1.36,hood:.88,tail:.95});for(let t of[-1,1]){e.geo(q([[-2.65,.8],[-2.7,1.2],[-1.2,.98],[-1.2,.85]],.08,.02),[0,0,t*.84],[1,1,1],n);for(let n of[.98,.84])e.sph([-2.66,n+.04,t*.84],[.09,.05,.05],C5,{n:9});e.geo(q([[-2.4,.6],[2.3,.66],[2.3,.72],[-2.4,.74]],.02,0),[0,0,t*.905],[1,1,1],i);for(let e=0;e<7;e++)y(-2+e*.55,.52,t*.905,.16,t,[2,9,16,23][e%4])}e.geo(K(1.3,.07,1.2,.03,2),[t.mid,t.roof+.02,0],[1,1,1],i)},muscle(){S(4.7,1.82,{roof:1.22,hood:.86,tail:.94,r:.36}),b(2.25,.66,1.82),e.geo(K(.62,.34,.56,.05,2),[1.25,1.06,0],[1,1,1],y5);for(let t of[-1,1])for(let n=0;n<4;n++)e.geo(dx([[1.02+n*.15,1.05,t*.28],[1+n*.15,1.12,t*.42],[.96+n*.15,.98,t*.5]],.03,6),[0,0,0],[1,1,1],y5);e.cyl([1.25,1.31,0],.17,.12,C5,{n:14});for(let e of[-.2,.2])x([[-2.25,.97],[-1.85,.97]],e,.2,i);e.geo(q([[-2.4,1.18],[-1.95,1.22],[-1.95,1.25],[-2.45,1.24]],1.7,0),[0,0,0],[1,1,1],n);for(let t of[-.6,.6])e.box([-2.15,1.08,t],[.1,.26,.04],_5)},beetle(t=0){let r=t;e.at(0,r,0,0,()=>{e.geo(q(T5([[-1.85,.34],[-1.98,.6],[-1.75,.98],[-1.15,1.3],[-.4,1.52],[.3,1.5],[.72,1.12],[1.35,1.02],[1.8,.74],[1.86,.34]],5),1.28,.1,[],2),[0,0,0],[1,1,1],n);for(let t of[-1.2,1.22])for(let n of[-1,1])e.geo(q(T5([[t-.56,.3],[t-.5,.66],[t,.88],[t+.5,.64],[t+.56,.3]],5),.32,.08,[],2),[0,0,n*.74],[1,1,1],i);h([[-1.02,1.02],[-.86,1.27],[-.28,1.38],[-.24,1.02]],1.29),h([[-.16,1.02],[-.16,1.38],[.2,1.38],[.5,1.02]],1.29),l([.76,1.12],[.34,1.47],1.04,.03,b5),l([-1.12,1.33],[-.52,1.5],.8,.03,b5),f(1.98,.42,1.4),f(-2.04,.44,1.4);for(let t of[-1,1])u(1.72,.72,t*.74,.13),e.sph([-1.72,.68,t*.74],[.06,.09,.06],C5,{n:9}),e.box([.02,.55,t*.665],[1.1,.12,.1],_5);if(d(-.2,.5,1,1.29),!t)for(let e of[-1.2,1.22])for(let t of[-1,1])s(e,t*.78,.32,.2)})},monster(){C.beetle(.78);for(let t of[-1.32,1.36]){for(let n of[-1,1])s(t,n*1.12,.72,.56,`#8d8f90`,!0),e.line([t,.72,n*.8],[t*.7,1.25,n*.3],.05,C5),e.geo(dx([[t*.96,.8,n*.6],[t*.9,1,n*.56],[t*.86,1.15,n*.52]],.08,6),[0,0,0],[1,1,1],`#c9a23a`);e.line([t,.72,-.9],[t,.72,.9],.08,_5)}e.at(0,.78,0,0,()=>{for(let t of[-1,1]){y(-.2,.78,t*.66,.42,t,11);for(let n=0;n<5;n++)e.geo(q([[-1.7+n*.3,.85+n*.06],[-1.2+n*.3,1.02+n*.07],[-1.45+n*.3,.8+n*.07]],.012,0),[0,0,t*.646],[1,1,1],`#5fae3a`)}})},van(){if(e.geo(q(T5([[-2.1,.36],[-2.14,1.6],[-2.02,1.96],[-1.6,2.02],[1,2],[1.5,1.72],[1.95,1.14],[2.14,.92],[2.16,.36]],4),1.74,.08,[],2),[0,0,0],[1,1,1],n),h([[.75,1.22],[.75,1.78],[1.2,1.76],[1.62,1.22]],1.744),a()<.5)h([[-.4,1.22],[-.4,1.76],[.55,1.76],[.55,1.22]],1.744),h([[-1.8,1.22],[-1.8,1.76],[-.6,1.76],[-.6,1.22]],1.744);else for(let t of[-1,1])e.box([-.7,1.25,t*.872],[1.9,.82,.01],i),y(-.95,1.28,t*.88,.66,t,33),y(-.25,1.28,t*.88,.6,t);l([1.9,1.24],[1.42,1.82],1.5,.03,b5);for(let e of[-1.35,1.35]){c(e,.33,1.74);for(let t of[-1,1])s(e,t*.79,.33)}d(.65,.5,1.9,1.74),d(-.5,.5,1.9,1.74),e.box([-.9,1.08,.88],[2,.035,.02],_5),f(2.2,.46,1.7),f(-2.18,.48,1.7);for(let t of[-1,1])u(2.1,.82,t*.62,.12),e.box([-2.15,.95,t*.74],[.04,.34,.12],C5);m(2.16,.8,.8,.16),p(2.28,.46),g(1.62,1.2,1.74),_(-.6,2,2.2,1.35)},stepvan(){e.geo(q([[-2.4,.45],[2,.45],[2.4,.55],[2.4,1.12],[2,1.3],[1.75,2.5],[1.6,2.62],[-2.35,2.62],[-2.45,2.5]],1.95,.07,[],2),[0,0,0],[1,1,1],n),h([[.85,1.4],[.85,2.25],[1.55,2.25],[1.72,1.4]],1.954),l([2.05,1.36],[1.78,2.42],1.7,.03,b5),e.box([2,1.85,0],[.3,1,.05],n,{r:[0,0,.25]});for(let t of[-1,1])y(-1.4,1.75,t*.982,.9,t,33),y(-.4,1.6,t*.982,.62,t),y(-1.9,.9,t*.982,.4,t),y(.2,1,t*.982,.46,t),e.box([-.7,.72,t*.98],[3.1,.05,.02],_5);for(let e of[-1.5,1.6]){c(e,.38,1.95);for(let t of[-1,1])s(e,t*.9,.38,.24)}e.tilt(-.3,2.64,0,[0,0,0],()=>{e.geo(K(1,.62,.1,.04,1),[0,.44,0],[1,1,1],`#e6c84a`);for(let e of[-1,1])y(0,.44,e*.055,.56,e,6);e.line([-.3,0,0],[-.3,.2,0],.03,_5),e.line([.3,0,0],[.3,.2,0],.03,_5)}),e.geo(K(.6,.24,.7,.04,1),[-1.6,2.74,0],[1,1,1],y5),f(2.46,.5,1.9,_5);for(let e of[-1,1])u(2.36,.86,e*.7,.12);m(2.42,.84,.9,.3),d(.75,.6,2.4,1.95),g(1.85,1.6,1.95)},pickup(){e.geo(q(T5([[-2.2,.5],[-2.22,.98],[.2,1],[1,1],[2,.94],[2.18,.8],[2.18,.5]],3),1.72,.05),[0,0,0],[1,1,1],n),e.box([-1.18,.96,0],[1.8,.1,1.46],_5);for(let t of[-1,1])e.box([-1.2,1.12,t*.8],[2,.26,.1],n);e.box([-2.17,1.1,0],[.08,.28,1.62],n),e.geo(q(T5([[-.22,.98],[-.2,1.6],[.1,1.68],[.62,1.62],[1.02,1]],4),1.5,.05),[0,0,0],[1,1,1],n),h([[-.06,1.08],[-.06,1.52],[.55,1.52],[.84,1.08]],1.504),l([1.05,1.03],[.68,1.6],1.3,.03,b5),e.box([-.23,1.34,0],[.03,.36,1.1],b5);for(let e of[-1.42,1.42]){c(e,.4,1.72);for(let t of[-1,1])s(e,t*.8,.4,.26,i,!0)}for(let t=0;t<7;t++)e.box([-1.9+a()*1.3,1.12+a()*.2,(a()-.5)*1.1],[.3+a()*.3,.26,.3],o([S5,`#4d7a42`,`#7a7f82`,C5,`#3f7fa0`]),{r:[a()*.3,a()*3,a()*.3]});e.geo(K(.5,.14,.6,.04,1),[1.45,1.02,0],[1,1,1],_5),f(2.26,.6,1.7),f(-2.28,.6,1.7);for(let t of[-1,1])u(2.14,.8,t*.66,.1),e.box([-2.22,.85,t*.76],[.04,.2,.1],C5);m(2.19,.8,.9,.18),d(-.2,.6,1,1.72),d(.85,.6,1,1.72),e.line([-.3,1,.7],[-.3,1.85,.7],.035,y5),e.line([-.3,1,-.7],[-.3,1.85,-.7],.035,y5),e.line([-.3,1.85,-.7],[-.3,1.85,.7],.035,y5);for(let t=0;t<4;t++)e.at(-.28,1.93,-.5+t*.33,0,()=>u(.02,0,0,.08));g(.95,1.02,1.6)},bus(){e.geo(q(T5([[-3.7,.5],[-3.76,1.5],[-3.6,2.35],[-3.2,2.6],[2.9,2.6],[3.5,2.3],[3.72,1.4],[3.74,.5]],4),2.1,.12,[],2),[0,0,0],[1,1,1],n),e.geo(K(6.4,.12,1.5,.04,2),[-.2,2.64,0],[1,1,1],i);for(let e=0;e<7;e++)h([[-3.3+e*.9,1.5],[-3.3+e*.9,2.15],[-2.52+e*.9,2.15],[-2.52+e*.9,1.5]],2.104);l([3.74,1.45],[3.5,2.28],1.8,.03,b5);for(let t of[-1,1]){e.box([0,1.32,t*1.052],[7.2,.09,.015],i),e.box([0,.95,t*1.052],[7.2,.2,.015],i);for(let e=0;e<6;e++)v(-2.9+e*.9,1.62,t*.72);y(-1.6,.98,t*1.064,.42,t)}for(let e of[-2.3,2.3]){c(e,.44,2.1);for(let t of[-1,1])s(e,t*.96,.44,.26)}f(3.82,.6,2.1),f(-3.82,.6,2.1);for(let e of[-1,1])u(3.7,.95,e*.78,.14),u(3.72,1.22,e*.5,.08);m(3.75,.98,.9,.3),_(-1.4,2.66,3.2,1.5)},truck(){e.geo(q([[.9,.55],[3.2,.55],[3.3,.7],[3.28,1.6],[3.05,2.55],[2.9,2.75],[1,2.8],[.9,2.7]],2.1,.08,[],2),[0,0,0],[1,1,1],n),l([3.3,1.7],[3.1,2.5],1.8,.03,b5),h([[1.9,1.65],[1.9,2.45],[2.85,2.45],[3.05,1.65]],2.104),e.box([3.32,1.28,0],[.03,.1,2],C5),m(3.3,.95,1.3,.44,8),e.box([-1.5,.75,0],[4.7,.2,1],_5),e.geo(K(4.4,1.9,2.1,.05,1),[-1.6,1.85,0],[1,1,1],i);for(let t=0;t<13;t++)for(let n of[-1,1])e.box([-3.6+t*.33,1.85,n*1.056],[.02,1.8,.012],_5);for(let t of[-1,1]){y(-1.6,1.95,t*1.07,1.3,t,33),y(-3,1.6,t*1.07,.7,t),y(-.4,1.4,t*1.07,.6,t);for(let e of[-3.1,-2.2,2.2])s(e,t*.92,.46,.28);e.geo(dx([[.75,.8,t*.9],[.75,1.6,t*.95],[.75,3.2,t*.95]],.07,8),[0,0,0],[1,1,1],y5),u(3.28,.82,t*.84,.13),e.line([2.9,2.85,t*.55],[2.2,2.85,t*.55],.06,y5)}for(let t=0;t<5;t++)e.sph([2.95,2.8,-.7+t*.35],.055,`#e6a32a`,{n:8});f(3.4,.5,2.1),g(3.05,1.7,2.1)},buggy(){e.geo(q(T5([[-1.5,.42],[-1.4,.72],[.1,.62],[1.3,.7],[1.65,.52],[1.5,.4]],4),1,.08,[],2),[0,0,0],[1,1,1],n);for(let e of[-1.15,1.2])for(let t of[-1,1])s(e,t*.86,e<0?.42:.34,e<0?.36:.24,i,!0);let t=t=>e.geo(dx(t,.035,7),[0,0,0],[1,1,1],_5);for(let n of[-1,1])t([[-1.2,.7,n*.5],[-.6,1.4,n*.46],[.2,1.45,n*.44],[.8,.72,n*.48]]),e.line([-.6,1.4,n*.46],[-.7,.62,n*.46],.03,_5),u(1.42,.8,n*.3,.12),e.box([-.45,.8,n*.26],[.14,.7,.42],C5,{r:[0,0,.2]});e.line([-.6,1.4,-.46],[-.6,1.4,.46],.035,_5),e.line([.2,1.45,-.44],[.2,1.45,.44],.035,_5),v(-.3,.85,.26),v(-.3,.85,-.26),e.geo(K(.5,.4,.6,.05,2),[-1.3,.92,0],[1,1,1],y5);for(let t of[-1,1])e.geo(dx([[-1.3,.9,t*.3],[-1.6,1,t*.4],[-1.9,1.3,t*.4]],.05,7),[0,0,0],[1,1,1],y5);e.line([-1.3,1.1,.4],[-1.45,2.5,.4],.012,_5),e.box([-1.6,2.35,.4],[.36,.22,.01],C5)},racer(){e.geo(q(T5([[-1.9,.3],[-1.95,.75],[-1.2,.9],[-.6,.74],[.3,.7],[1.4,.78],[2,.4],[2.05,.26]],4),1.75,.08,[],2),[0,0,0],[1,1,1],n);for(let e of[-1.25,1.25]){c(e,.35,1.8);for(let t of[-1,1])s(e,t*.8,.35,.3,i)}v(-.35,.72,.3),e.line([-.8,.8,-.5],[-.8,1.25,-.4],.035,_5),e.line([-.8,.8,.6],[-.8,1.25,.5],.035,_5),e.line([-.8,1.25,-.4],[-.8,1.25,.5],.035,_5),e.geo(q([[-2.1,1.12],[-1.6,1.2],[-1.6,1.24],[-2.15,1.2]],1.8,0),[0,0,0],[1,1,1],i);for(let t of[-.6,.6])e.box([-1.85,.98,t],[.12,.34,.04],_5);for(let t of[-1,1])e.cyl([.15,.58,t*.882],.24,.02,w5,{r:[g5/2,0,0],n:22}),y(.15,.58,t*.89,.24,t,43),u(1.86,.56,t*.62,.09);x([[1.95,.47],[1.42,.82],[.5,.75]],0,.4,i);for(let t=0;t<6;t++)e.geo(dx([[-1.5+t*.12,.88,.1],[-1.5+t*.12,1.08,.06],[-1.54+t*.12,1.16,.02]],.035,6),[0,0,0],[1,1,1],y5)},camper(){C.van(),e.geo(K(2.6,.5,1.6,.12,2),[-.7,2.3,0],[1,1,1],i),h([[-1.6,2.2],[-1.6,2.4],[-.2,2.4],[-.2,2.2]],1.61)},jeep(){e.geo(q([[-1.7,.5],[1.75,.5],[1.78,1],[.5,1.08],[.4,.95],[-1.7,1.05]],1.45,.05),[0,0,0],[1,1,1],n);for(let t of[-1.1,1.15])for(let r of[-1,1])s(t,r*.82,.44,.3,n,!0),e.geo(q([[t-.55,.8],[t-.35,1],[t+.35,1],[t+.55,.8],[t+.5,.76],[t+.3,.93],[t-.3,.93],[t-.5,.76]],.34,.01),[0,0,r*.84],[1,1,1],_5);e.box([.52,1.35,0],[.05,.56,1.36],_5,{r:[0,0,.2]}),e.box([.53,1.36,0],[.055,.44,1.2],b5,{r:[0,0,.2]}),m(1.78,.8,.7,.3,1);for(let t=0;t<7;t++)e.box([1.8,.8,-.3+t*.1],[.02,.28,.03],n);for(let e of[-1,1])u(1.75,.82,e*.52,.12);v(-.1,1.05,.32),v(-.95,1.05,-.3),e.at(-1.95,1,0,g5/2,()=>s(0,.01,.001,.001)),e.geo(J([[.2,-.12],[.4,-.12],[.42,.12],[.2,.12]],18),[-1.88,.98,0],[1,1,1],v5,{r:[0,0,g5/2]});for(let t=0;t<26;t++)e.sph([-1.6+a()*2.9,.62+a()*.38,(a()>.5?1:-1)*.722],[.16+a()*.1,.08+a()*.06,.012],o([`#33492f`,`#8a7a4a`,`#22301f`]),{n:9});for(let t=0;t<5;t++)e.geo(K(.4,.3,.34,.1,2),[-1.5+t*.2,1.25+t%2*.18,(a()-.5)*.8],[1,1,1],o([S5,`#4d5a42`,`#7a4a34`]));f(1.9,.6,1.5,_5)},auto(){e.geo(q(T5([[-1.25,.4],[-1.3,1],[-1.15,1.75],[-.6,1.86],[.35,1.8],[.72,1.3],[.95,.95],[1.1,.55],[.95,.4]],4),1.2,.08,[[[-.95,.75],[-.95,1.5],[-.2,1.55],[-.2,.75]],[[0,.75],[0,1.55],[.3,1.55],[.55,1.15],[.6,.75]]],2),[0,0,0],[1,1,1],n),e.geo(q(T5([[-1.24,1.5],[-1.15,1.82],[-.6,1.93],[.4,1.86],[.52,1.6]],4),1.3,.05),[0,0,0],[1,1,1],_5),l([.86,1.12],[.5,1.74],.95,.03,b5),e.box([-.5,.7,0],[1.4,.3,.95],_5),v(.1,.98,0),s(.9,.01,.26,.14);for(let e of[-1,1])s(-.8,e*.58,.26,.14);u(1,.92,0,.11);for(let t of[-1,1])e.box([-.1,.6,t*.61],[2,.08,.015],i),y(-.95,.58,t*.625,.26,t);g(.7,1.25,1.1)}};C[t]()}var e7=[`sedan`,`finned`,`muscle`,`beetle`,`monster`,`van`,`stepvan`,`pickup`,`bus`,`truck`,`buggy`,`racer`,`camper`,`jeep`,`auto`];function t7(e,t=1){let n=[`#5f86a8`,`#7a4a9a`,`#c9a02f`,`#5f9a4a`,`#b8b4a8`,`#c4683a`,`#a83a34`,`#d9a0ae`,`#3f5f8f`,`#4a4c50`,`#7fb0b0`,`#8a7a5a`],r=[`#e9e5da`,`#5f9a4a`,`#c9a02f`,`#8a8f90`,`#a83a34`,`#7fb0b0`],i={};for(let[a,o]of e7.entries())i[o]=[0,1].map(i=>{let s=new fb(e);return E5(s,o,n[(a*5+i*7+t)%12],a*3+i+t,r[(a+i*2)%6]),s.mesh(!0)});return{get:(e,t=0)=>{let n=i[e][t%2],r=new ac(n.geometry,n.material);return r.layers.enable(1),r}}}var n7=Math.PI,r7=[1,1,1],i7=`#19171a`,a7=`#a98a5f`,o7=`#8a6a44`,s7=`#b5322b`,c7=`#3f6f9f`,l7=`#5f8a4a`,u7=`#d9a92f`,d7=`#e9e5da`,f7=`#8f9294`,p7=`#55585c`,m7=`#5f9a96`,h7=`#7a4a9a`,g7=`#cf6a2f`,_7=`#b9935f`,v7=Math.PI,y7={},b7=(e,t)=>y7[e]||=t(),x7=()=>b7(`cr`,()=>{let e=new np(.1,.05,9,15,v7*1.15),t=e.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e),i=t.getZ(e),a=Math.atan2(r,n),o=Math.min(1,Math.max(0,a/(v7*1.15)||0)),s=Math.sin(v7*Math.min(1,Math.max(0,o)))**.6*(1+.16*Math.sign(Math.sin(o*40)))+.06,c=Math.cos(a)*.1,l=Math.sin(a)*.1;t.setXYZ(e,c+(n-c)*s,i*s+.04,l+(r-l)*s)}return e.computeVertexNormals(),e}),S7=()=>b7(`ba`,()=>new tp(1,12,8)),C7=()=>b7(`ri`,()=>new np(.075,.042,9,18).rotateX(v7/2)),w7=()=>b7(`ic`,()=>new np(.075,.044,7,18).rotateX(v7/2).scale(1,.7,1).translate(0,.016,0));function T7(e,t,n,r,i,a=1,o=`#e8232a`,s=[0,0,0],c=`#fff6e6`){e.tilt(n,r,i,s,()=>{let n=[a,a,a],r=(t,r,i,o=n,s)=>e.geo(t,r.map(e=>e*a),o,i,s?{r:s}:{});if(t===`donut`){r(C7(),[0,.042,0],`#d98a3c`),r(w7(),[0,.046,0],o);for(let t=0;t<5;t++)e.box([Math.cos(t*1.3)*.075*a,.092*a,Math.sin(t*1.3)*.075*a],[.022*a,.01*a,.008*a],c,{r:[0,t*2,0]})}else if(t===`croissant`)r(x7(),[0,0,0],o===`#e8232a`?`#e09a3a`:o);else if(t===`macaron`)r(J([[0,0],[.058,.002],[.07,.02],[.068,.034]],16),[0,0,0],o),r(J([[.064,.03],[.064,.05]],16),[0,0,0],c),r(J([[.068,.046],[.07,.06],[.055,.078],[0,.084]],16),[0,0,0],o);else if(t===`cupcake`)r(J([[0,0],[.055,0],[.075,.075],[0,.075]],14),[0,0,0],c),r(J([[.085,.07],[.09,.09],[.06,.115],[.066,.13],[.035,.155],[0,.185]],14),[0,0,0],o),r(J([[0,0],[.018,.008],[.018,.025],[0,.034]],8),[0,.178,0],`#e8232a`);else if(t===`eclair`)r(S7(),[0,.04,0],`#d98a3c`,[.15*a,.045*a,.055*a]),r(S7(),[0,.056,0],o,[.135*a,.038*a,.046*a]);else if(t===`loaf`)r(q([[-.08,0],[.08,0],[.09,.07],[.11,.11],[.07,.16],[0,.175],[-.07,.16],[-.11,.11],[-.09,.07]],.3,.015),[0,0,0],`#d98a3c`);else if(t===`tart`){r(J([[0,0],[.08,0],[.11,.04],[.1,.045],[0,.035]],14),[0,0,0],`#d98a3c`);for(let e=0;e<6;e++)r(S7(),[Math.cos(e)*.055*!!e,.052,Math.sin(e)*.055*!!e],e%3?o:c,[.03*a,.026*a,.03*a])}else r(J([[0,0],[.07,.004],[.085,.035],[.06,.075],[0,.09]],14),[0,0,0],`#e09a3a`)})}function E7(e,t,n,r,i,a,o,s,c,l,u=1.25){for(let d=0;d<s;d++){let s=t()*6.283,d=Math.sqrt(t())*1.08,f=Math.max(0,o*(1-d*d)*(.55+.5*t())),p=f>.03?1:.35;T7(e,c[Math.floor(t()*c.length)],n+Math.cos(s)*i*d,f,r+Math.sin(s)*a*d,u*(.88+t()*.3),l[Math.floor(t()*l.length)],[(t()-.5)*1.7*p,t()*6.28,(t()-.5)*1.7*p],l[Math.floor(t()*l.length)])}}var e9=Math.PI,t9=[1,1,1],n9=`#0c0a0c`,r9=`#e8232a`,i9=`#f9bd12`,a9=`#2f86d8`,o9=`#1f9a4a`,s9=`#fff8e8`,c9=`#ff8ab0`,l9=`#dfe3e6`,u9=`#d98f45`,d9=`#6a3420`,f9=`#f3dfb4`,p9=[r9,i9,a9,o9,s9,`#f07a1a`,c9,d9,r9,i9],m9=Math.PI,h9=[1,1,1],g9=`#0d0818`,_9=`#e2331c`,v9=`#ff6a12`,y9=`#14608a`,b9=`#1428d8`,x9=`#5a34b8`,S9=`#b9aed2`,C9=`#fff4ea`,w9=`#ffc21a`,T9=`#aeb8c8`,E9=`#ff5a86`,eS=`#7a2a1c`,tS=`#a83c20`,nS=`#3ad07a`,rS=`#cfeaff`,iS=Math.PI,aS=[1,1,1],X=`#0d0c10`,oS=`#35333a`,sS=`#e8472a`,cS=`#1c5fb0`,lS=`#f4a6b4`,uS=`#2d7a7c`,dS=`#f0e8d4`,fS=`#fbfaf3`,pS=`#1f8f5a`,mS=`#f3b21f`,hS=`#b9dccb`,gS=`#d5dadb`,_S=`#8f959c`,vS=`#d9a45c`,yS=`#d9793f`,bS=`#b5402a`,xS=Math.PI,SS=[1,1,1],CS=`#1b1424`,wS=`#e8629c`,TS=`#e43a78`,ES=`#f2a9c6`,eC=`#f6cbd6`,tC=`#8fc9b3`,nC=`#6fae9a`,rC=`#5fb2da`,iC=`#3b86b4`,aC=`#1f5fa8`,oC=`#a99fb0`,sC=`#7a6e80`,cC=`#fdf6fa`,lC=`#f2c230`,uC=`#c9d3dc`,dC=`#b9a3d0`,fC=(e,t,n=7,r=.45,i=1,a=1)=>{let o=[];for(let s=0;s<n;s++){let c=(s+(e()-.5)*.7)/n*6.283,l=t*(1-r/2+e()*r);o.push([Math.cos(c)*l*i,Math.sin(c)*l*a])}return o},pC=(e,t=1)=>{let n=eb(e),r=new Ef(1,t),i=r.attributes.position,a=new Map;for(let e=0;e<i.count;e++){let t=[i.getX(e),i.getY(e),i.getZ(e)].map(e=>e.toFixed(3)).join(),r=a.get(t)||a.set(t,.82+n()*.3).get(t);i.setXYZ(e,i.getX(e)*r,i.getY(e)*r,i.getZ(e)*r)}return r.computeVertexNormals(),r},mC=Math.PI,hC=[1,1,1],gC=`#f3bd80`,_C=`#eba452`,vC=`#e39a48`,yC=`#17130f`,bC=`#f3cf1c`,xC=`#c5cdce`,SC=`#5d666b`,CC=`#c4512f`,wC=`#b9753c`,TC=`#8d5a38`,EC=`#f1e4c8`,ew=`#5e9a92`,tw=`#7f6a96`,nw=`#8fb9c4`,rw=`#8f9a4c`,iw=[[0,0],[.2,0],[.27,.05],[.4,.24],[.43,.4],[.37,.56],[.24,.66],[.215,.71],[.29,.77],[.27,.8],[.19,.75],[0,.74]],aw=Math.PI,ow=`#231a16`,sw=`#f4ead6`,cw={"ba-badge":1,"ba-cup1":.7047,"ba-cup2":.7047,"ba-logos":.707,"ba-momo1":.8047,"ba-momo2":.8003,"ba-pizza1":.7063,"ba-pizza2":.6664,"ba-pizza3":.7063,"boaf-broke":1,"boaf-cd":1,"boaf-cds":1,"boaf-cover":1,"boaf-s1":1,"boaf-s2":1,"boaf-s3":1,"boaf-tracklist":1,"dh-flex":.6664,"dh-poster":.707,"dh-promo":.707,"dh-standee":.5,"dh-wide":1.7778,"hir-1":1.5006,"hir-2":1.5006,"hir-3":1.5006,"hir-4":1.5006,"hir-5":1.5006,"hir-6":1.5006,"hir-cover":1,"hir-outnow":1,"hir-saaya":1,"ls-cover":1,"ls-out":1,"ls-title":1,"ls-track":1,"nz-1":.6664,"nz-2":1.5006,"nz-3":1.5006,"nz-4":1.5006,"nz-5":1.5006,"sms-2":1,"sms-3":1,"sms-4":1,"sms-5":1,"sms-6":1,"sms-cover":1,"veri-mark":1,"vk-city":1,"vk-dash":1,"vk-drive":1,"vk-silence":1,"yt-0PHmTi5nWXQ":1.7778,"yt-1kn5EEYeT2I":1.7778,"yt-4kXKVcJmSuk":1.7778,"yt-D_Uj7oHgEUM":1.7778,"yt-EBfwEjWSzNg":1.7778,"yt-EXY9Mxo2rKY":1.7778,"yt-I5elzgoRECo":1.7778,"yt-NEj2LGZV41o":1.7778,"yt-U3xQsXqUQO8":1.7778,"yt-_FgkLPqn46o":1.7778,"yt-g-SrRssqyfQ":1.7778,"yt-gu8n9WhngBA":1.7778,"yt-jWHJRdGOcuQ":1.7778,"yt-kJvX3rYOqds":1.7778,"yt-oAmL2-wg45k":1.7778},lw={alley:[-9,9,9,21],line:[-14,-6,14,6],cold:[-35,-6,-21,6],lab:[-20,-29,-2.5,-13],office:[-24,12,-10.5,22],cinema:[21,-6,35,6],dishpit:[2.5,-27,18,-13],pastry:[10.5,12,24,23],dock:[20,-30,38,-13],table:[-9,-48,9,-32]},uw=Math.PI/180,dw={alley:{fp:92},cold:{fp:54,bars:1},dishpit:{fp:74,skew:.16},line:{fov:17,yaw:0,pitch:-2.4*uw,y:1.72,H:4.05,W:4.6,fx:1,fz:.2,orbit:Math.PI,cut:.22},office:{fov:3,yaw:45*uw,pitch:-33*uw,y:.9,H:9.4,W:8,fx:.6,fz:.5,orbit:Math.PI,cut:.14,top:1,lid:3.5},cinema:{fov:24,yaw:-90*uw,pitch:1.5*uw,y:1.78,H:3,W:3,fx:.4,fz:1,orbit:Math.PI,cut:.22,roll:-.04},pastry:{fov:5,yaw:32*uw,pitch:-38*uw,y:.7,H:7.4,W:6.4,fx:.8,fz:.8,orbit:Math.PI,cut:.3,top:1,lid:2.94},lab:{fov:26,yaw:-26*uw,pitch:-44*uw,y:.6,H:8.2,W:6.6,fx:.75,fz:.62,orbit:Math.PI,cut:.3,top:1,lid:3.6},dock:{fov:6,yaw:-30*uw,pitch:-40*uw,y:.7,H:7.8,W:6.6,fx:.75,fz:.5,orbit:Math.PI,cut:.3,top:1,lid:3.3},table:{fov:26,yaw:0,pitch:-89.4*uw,y:.76,H:3.7,W:1.9,fx:0,fz:0,at:[0,-41.22],orbit:Math.PI,cut:1,top:1,lid:3.6}},fw=(e,t,n)=>Math.min(n,Math.max(t,e)),pw=(e,t,n)=>e+(t-e)*n,mw=e=>Math.atan2(Math.sin(e),Math.cos(e)),hw=class{constructor(){this.m=0,this.key=null,this.yaw=this.yawT=this.pitch=this.pitchT=0,this.zoom=this.zoomT=1,this.at=[0,1,0],this.look=null,this.clip=[[0,0,0,9],[0,0,0,9],[0,0,0,9]],this.off=0}get out(){return this.m>.5}enter(e){if(this.key===e)return;this.key=e;let t=dw[e];this.look=null,this.zoom=this.zoomT=1,t.fp||(this.yaw=this.yawT=t.yaw,this.pitch=this.pitchT=t.pitch),this.fresh=!0}drag(e,t){let n=dw[this.key];this.yawT+=e,this.pitchT=fw(this.pitchT+t,-89*uw,-2*uw),Math.abs(this.yawT-n.yaw)>n.orbit*40&&(this.yawT=n.yaw)}face(e){let t=mw(e-this.yawT);Math.abs(t)>75*uw&&(this.yawT+=t-Math.sign(t)*(dw[this.key].top?38*uw:0))}step(e,t,n,r,i,a,o,s){let c=dw[this.key],l=r||c.fp?0:1;this.m=s?l:fw(this.m+Math.sign(l-this.m)*e/1.5,0,1);let u=this.m*this.m*(3-2*this.m),d=s||this.fresh?1:1-Math.exp(-e*5),f={p:[t.x-Math.sin(t.yaw)*Math.cos(t.pitch)*3,n+Math.sin(t.pitch)*3,t.z-Math.cos(t.yaw)*Math.cos(t.pitch)*3],yaw:t.yaw,pitch:t.pitch,fov:i*uw,H:6*Math.tan(i*uw/2)},p=f;if(!c.fp){this.yaw+=(this.yawT-this.yaw)*d,this.pitch+=(this.pitchT-this.pitch)*d,this.zoom+=(this.zoomT-this.zoom)*d;let e=lw[this.key],n=(e[0]+e[2])/2,r=c.at?c.at[1]:(e[1]+e[3])/2,i=this.look,a=i?[i.x,i.y,i.z]:[pw(n,t.x,c.fx),c.y,pw(r,t.z,c.fz)];for(let e=0;e<3;e++)this.at[e]+=(a[e]-this.at[e])*d;this.fresh=!1,p={p:this.at,yaw:this.yaw,pitch:this.pitch,fov:c.fov*uw,H:Math.max(c.H,c.W/o)*this.zoom}}let m=f.yaw+mw(p.yaw-f.yaw)*u,h=pw(f.pitch,p.pitch,u),g=Math.exp(pw(Math.log(f.fov),Math.log(p.fov),u)),_=Math.exp(pw(Math.log(f.H),Math.log(p.H),u)),v=_/2/Math.tan(g/2),y=[0,1,2].map(e=>pw(f.p[e],p.p[e],u)),b=[Math.sin(m)*Math.cos(h),-Math.sin(h),Math.cos(m)*Math.cos(h)],x=lw[this.key],S=!c.fp&&c.cut&&u>.04,C=c.cut>0&&c.cut<1?c.cut:.02,w=this.clip;if(w[0]=S&&Math.abs(b[0])>.1?b[0]>0?[1,0,0,x[2]-C]:[-1,0,0,-x[0]-C]:[0,0,0,9],w[1]=S&&Math.abs(b[2])>.1?b[2]>0?[0,0,1,x[3]-C]:[0,0,-1,-x[1]-C]:[0,0,0,9],w[2]=S&&c.top?[0,1,0,c.lid??2.86]:[0,0,0,9],S&&!c.top){let e=Math.abs(b[0])>.5?w[0]:w[1],t=this.look,n=t?Math.min(e[3],e[0]*t.x+e[2]*t.z+.85):e[3];this.fore=this.fore===void 0||s?n:this.fore+(n-this.fore)*d,e[3]=this.fore}else this.fore=void 0;let T=Math.max(0,v-3-_*.5);return this.off=T,{pos:[y[0]+b[0]*v,y[1]+b[1]*v,y[2]+b[2]*v],yaw:m,pitch:h,roll:pw(a,c.roll||0,u),fov:g/uw,near:u>0?Math.max(.06,v-40):.06,far:u>0?Math.max(160,v+160):160,off:T,k:u,d:v}}},{R:gw,pick:_w,STEEL:vw,DARK:yw,LID:bw}=Sb,xw={line:[[-1.2,6,1.2,9],`alley`],cold:[[-21,-1.2,-14,1.2],`line`],lab:[[-10.2,-13,-7.8,-6],`line`],office:[[-13.2,6,-10.8,12],`line`],cinema:[[14,-1.2,21,1.2],`line`],dishpit:[[7.8,-13,10.2,-6],`line`],pastry:[[10.8,6,13.2,12],`line`],dock:[[26.8,-13,29.2,-6],`cinema`],table:[[-1.2,-32,1.2,-6],`line`]},Sw={alley:[0,17.2,0],line:[2.3,2.6,0],cold:[-22.6,0,Math.PI/2],lab:[-9.6,-17.4,.06],office:[-13.2,14.6,Math.PI*.8],cinema:[26.2,0,-Math.PI/2],dishpit:[9.2,-15.6,.3],pastry:[12,13.4,Math.PI*1.18],dock:[28,-14.4,0],table:[0,-35.4,0]},Cw={alley:[`line`],line:[`alley`,`cold`,`lab`,`office`,`cinema`,`dishpit`,`pastry`,`table`],cinema:[`line`,`dock`],cold:[`line`],lab:[`line`],office:[`line`],dishpit:[`line`],pastry:[`line`],dock:[`cinema`],table:[`line`]},ww={lab:{span:30,sun:[.5,.72,-.3],ahead:9},pastry:{span:30,sun:[-.52,.62,.42],ahead:9},dock:{span:32,sun:[.45,.74,.5],ahead:14}},Tw={lab:60,line:52,dishpit:66,pastry:64,cinema:58,alley:92,table:90,cold:56,office:60,dock:58},Ew=Math.PI;Ew/2,-Ew/2;function eT(e,t){let n={};for(let i of Object.keys(ex)){let a=ex[i].n,o=new yi;o.name=i,e.add(o);let s=new fb(a),c=new fb(a),l={key:i,idx:a,g:o,b:s,s:c,hots:[],blocks:[],walks:[],lights:[],ticks:[],frames:[],rect:lw[i],add(e,t=0,n=0,r=0,i=0){return e.position.set(t,n,r),e.rotation.y=i,o.add(e),e},block(e,t,n,r,i=0){Math.abs(Math.sin(i))>.7&&([n,r]=[r,n]),l.blocks.push([e-n/2,t-r/2,e+n/2,t+r/2])},hot(e,t,n,r,a,o={}){let s={id:e,room:i,label:t,at:new B(...n),box:new ha().setFromCenterAndSize(new B(...n),new B(...r)),act:a,mark:!0,...o};return l.hots.push(s),s},work(e,n,r,i={}){let a=E8[e];return l.hot(e,a.name,n,r,()=>t.open(e),{work:!0,...i})},frame(e,n,r,i,c,u,{border:d=`#26262c`,tilt:f=0,pad:p=.035,un:m=.85}={}){let h=u*(cw[e]||1),g=t.image(e),_=new ac(new ep(h,u),m4({room:a,map:g,unlit:m}));return _.position.set(n,r,i),_.rotation.set(0,c,f,`YXZ`),o.add(_),s.at(n,r,i,c,()=>s.tilt(0,0,0,[0,0,f],()=>s.box([0,0,-.022],[h+p*2,u+p*2,.035],d))),l.frames.push({k:e,m:_}),_},sign(e,t,n,r,i,s,c,l,u){let d=xb(a,i,s,c,l,u);return d.position.set(e,t,n),d.rotation.y=r,o.add(d),d}};l.baked=(e,n,i)=>{l.photo=!0,l.load=async()=>{l.load=null;let o=!matchMedia(`(pointer: coarse)`).matches&&t.maxTex()>=4096,s=e=>new Em().loadAsync(`./baked/${e}.webp`).then(e=>(e.colorSpace=``,e.anisotropy=8,e)),c=await s(n+`-env`);c.wrapS=r,c.minFilter=d,await Promise.all(e.map(async e=>{let t=e.endsWith(`-small`)?null:await s(e+(o?``:`-s`));l.g.add(await _b(e,a,t,c,i))})),l.ready=!0}},n[i]=l,l.walks.push([lw[i][0]+.35,lw[i][1]+.35,lw[i][2]-.35,lw[i][3]-.35]);let u=xw[i];if(u){let[e,t,n,r]=u[0],i=n-e<3;l.hall=u[0],l.walks.push(i?[e+.4,t-.8,n-.4,r+.8]:[e-.8,t+.4,n+.8,r-.4])}iT[i](l,s,c,t,n,{hall:tT,shaker:nT,doorSign:rT,kit:Sb});let f=c.mesh(!!ww[i]),p=s.mesh(!0);if(o.add(f,p),l.hots.some(e=>e.mark)){let e=hb(`chili`,a),n=l.hots.filter(e=>e.mark),r=new il(e.geometry,e.userData.mat,n.length),s=new vi,c=.62*(dw[i].fp?1:Math.min(2.4,dw[i].H/3.9));r.frustumCulled=!1,o.add(r),l.chili=r,l.ticks.push(e=>{n.forEach((n,i)=>{let a=n.my??n.box.max.y+.16;s.position.set(n.mx??n.at.x,a+Math.sin(e*2.4+i)*.035,n.mz??n.at.z),s.rotation.set(0,e*1.5+i,Ew+.3),s.scale.setScalar(t.seen(n)?1e-4:c),s.updateMatrix(),r.setMatrixAt(i,s.matrix)}),r.instanceMatrix.needsUpdate=!0})}}return n}var tT=(e,t,n)=>{let[r,i,a,o]=xw[t][0],s=a-r<3;n8(e,[r,i,a,o],2.9,{skip:s?`ns`:`ew`,trim:yw,...n})},nT=(e,t,n,r,i)=>{let a=e.b;a.cyl([t,n+.07,r],.045,.14,`#f3ead2`,{n:12,t:.85}),a.cyl([t,n+.16,r],.042,.05,vw,{n:12,t:.8}),e.hot(`shaker-`+e.key,`Season this room: change its art style`,[t,n+.1,r],[.24,.34,.24],()=>i.season(e.key,[t,n,r]),{mark:!0})},rT=(e,t,n,r,i,a,o,s,c=2.2)=>{let l=ex[t];e.sign(n,r,i,a,c,.62,o,[[l.sign,G.disp,.62,s],[l.what,G.body,.36,s,`700`]]),e.hot(`door-`+t,`Go to `+l.name+`: `+l.what,[n,r-2,i],[Math.abs(Math.cos(a))>.5?2.2:.8,3.3,Math.abs(Math.cos(a))>.5?.8:2.2],()=>api.go(t),{mark:!1,door:t})},iT={alley(e,t,n,r){let[i,a,o,s]=e.rect;n.box([0,-.1,15],[18.5,.2,12.5],`#7b6473`,{pat:9}),n8(n,[i,a,o,s],7.2,{wall:`#c96f58`,wallPat:2,doors:[[`n`,0,2.2,2.6]],skip:`sew`,floor:`#7b6473`,floorPat:9}),n.box([-9.2,2,15],[.3,4,12.4],`#7a4b62`,{pat:2}),n.box([9.2,1.7,15],[.3,3.4,12.4],`#c98a5e`,{pat:10}),n.box([0,1.5,21.2],[18.6,3,.3],`#5f5a78`,{pat:10});for(let e=0;e<26;e++){let t=e/26*Ew*1.35-.55,r=26+gw()*16,i=7+gw()*16;n.box([Math.cos(t)*r,i/2-1,15+Math.sin(t)*r],[4+gw()*4,i,4+gw()*3],_w([`#4a4468`,`#6a4a6a`,`#8a5a62`,`#3f5a62`]),{});for(let e=0;e<5;e++)gw()>.45&&n.box([Math.cos(t)*(r-3.2),2+gw()*(i-4),15+Math.sin(t)*(r-3.2)],[.7,.8,.7],`#ffd060`,{em:.7})}n.sph([-22,24,-24],3.4,`#ffe9c2`,{em:1,n:24});for(let e=0;e<10;e++)t.box([-2.25+e*.5,3.05,9.75],[.5,.06,1.5],e%2?`#f6ead2`:`#e8432c`,{r:[.32,0,0]});for(let e of[-6.2,6.2]){t.box([e,2.1,9.06],[2.4,1.5,.1],yw),t.box([e,2.1,9.12],[2.2,1.3,.06],`#ffc45a`,{em:.75});for(let n=-2;n<=2;n++)t.line([e+n*.4,1.4,9.2],[e+n*.4,2.8,9.2],.018,yw)}for(let[e,n]of[[-4.6,5],[4.4,5.3],[7.4,4.8]]){t.box([e,n,9.35],[1.1,.8,.6],`#d9d4c6`),t.tor([e-.1,n,9.67],.28,yw,{t:.08});for(let r=0;r<3;r++)t.box([e-.1,n,9.67],[.5,.05,.02],bw,{r:[0,0,r*1.05]})}for(let e=3.6;e<7;e+=.35)t.line([-8.3,e,9.3],[-7.7,e,9.3],.02,yw);for(let e of[-8.3,-7.7])t.line([e,3.4,9.3],[e,7.2,9.3],.025,yw);b8(t,-9,9,3.75,9.12,2);let c=e.sign(0,4.75,9.4,0,5.4,1.7,`#17131a`,[[`BHAIDA'S`,G.disp,.78,`#ff4f8a`],[`kitchen open late`,G.hand,.24,`#ffe07a`,`700`]],{border:`#ff4f8a`,emit:0,unlit:1});c.material.uniforms.uInfo.value.z=.55;for(let e=0;e<22;e++){let n=e/21;t.sph([-2.75+n*5.5,5.68,9.42],.05,`#ffe07a`,{em:1,n:7}),t.sph([-2.75+n*5.5,3.82,9.42],.05,`#ffe07a`,{em:1,n:7})}t.box([0,4.75,9.28],[5.6,1.95,.16],yw),e.lights.push([0,3.6,10.6,1.1],[-6.2,2,10,.7],[6.2,2,10,.7]);for(let[n,r,i,a]of[[-7.7,12.4,Ew/2,`#2f7a5e`],[7.6,18,-Ew/2,`#3f4f8a`]])t.at(n,0,r,i,()=>{t.box([0,.65,0],[2,1,1.1],a),t.box([0,1.2,-.12],[2.08,.08,1.2],`#26262c`,{r:[-.22,0,0]});for(let e of[-.7,0,.7])t.box([e,.65,.56],[.08,.9,.05],a);for(let e of[-.8,.8])t.cyl([e,.09,.4],.09,.08,yw,{r:[0,0,Ew/2]})}),e.block(n,r,2.1,1.25,i);for(let[e,n,r]of[[-7.2,14.2,1.2],[-7.9,14.8,1],[-6.6,14.8,.8],[7.3,15.9,1.1],[6.7,16.2,.8]])C8(t,e,n,r,_w([`#1c1b22`,`#2c57b8`,`#1c1b22`]));e.block(-7.3,14.6,1.8,1.4),e.block(7.1,16,1.3,1),t.at(-6.3,0,18.6,Ew*.72,()=>{t.box([0,.28,0],[2.1,.4,.9],`#c8203a`),t.box([0,.72,-.38],[2.1,.75,.24],`#c8203a`,{r:[-.12,0,0]});for(let e of[-1.02,1.02])t.box([e,.5,0],[.24,.55,.92],`#a81a34`);t.box([-.4,.52,.02],[.85,.12,.75],`#d8334a`),t.box([.48,.52,.02],[.85,.12,.75],`#d8334a`)}),e.block(-6.3,18.6,2,1.8);for(let[e,n]of[[4.9,11.2],[5.6,11.7],[-4.2,19.9]])t.box([e,.03,n],[.5,.06,.5],`#e8621c`),t.cyl([e,.38,n],.19,.66,`#f0701c`,{t:.18}),t.cyl([e,.42,n],.135,.14,`#fff3dc`,{t:.8});p8(t,4.2,0,10.1,.3,`#c8202a`),p8(t,4.2,.36,10.12,-.1,`#2c57b8`,`#e8742a`),p8(t,4.85,0,10.05,0,`#d8a85a`,`#5f9b3a`),e.block(4.5,10,1.4,.8),f8(t,6.3,9.7),f8(t,6.75,9.75,`#2c57b8`),e.block(6.5,9.7,1,.7),x8(t,-2.6,11.3,16,1.2),x8(t,-5.2,17.6,14,1.3),x8(t,1.8,13.6,8,1.6),n.box([2.4,.012,14.6],[2.4,.012,1.3],`#4f8a8c`,{pat:8}),n.box([3.2,.012,15.2],[1.2,.012,.9],`#4f8a8c`,{pat:8}),t.line([8.4,0,11],[8.4,7,11],.09,`#4a3a3a`),t.box([8.4,6.4,11],[1.6,.1,.1],`#4a3a3a`);for(let[e,n]of[[0,9.2],[1,21],[2,21]])t.rope([7.8+e*.5,6.45,11],[-7+e*5,6.95-e*.4,n],1.1,.014,yw,10);for(let e=0;e<6;e++){let n=-4.5+e*1.5;t.rope([n,5.05,20],[n+1.5,5.05,20],.12,.012,yw,3),t.box([n+.75,4.66,20],[.62,.7,.02],[`#e8432c`,`#fbf3e0`,`#2c57b8`,`#f2b51d`,`#1f8a86`,`#f2a3b4`][e],{r:[0,0,(gw()-.5)*.18]})}for(let e of[-4.5,4.5])t.line([e,0,20.6],[e,5.1,20],.04,`#4a3a3a`);let l=vb(1536,640,(e,t,n)=>{e.fillStyle=`#e6d3b8`,e.fillRect(0,0,t,n);let r=(t,n,r,i,a,o)=>{e.save(),e.translate(r,i),e.rotate(o),e.font=`${n}px ${G.spray}`,e.fillStyle=`#17131a`,e.fillText(t,5,6),e.fillStyle=a,e.fillText(t,0,0),e.restore()};r(`NO CHEF NO RULES`,92,60,150,`#ff4f8a`,-.05),r(`yes chef`,120,880,250,`#2f7bd9`,.08),r(`2:47`,210,90,480,`#f2b51d`,-.03),r(`salt`,130,640,400,`#1f9a72`,.12),r(`EAT THE BRIEF`,84,760,560,`#e8432c`,-.04),e.strokeStyle=`#17131a`,e.lineWidth=12,e.beginPath(),e.arc(1330,450,90,0,7),e.moveTo(1290,430),e.lineTo(1310,430),e.moveTo(1350,430),e.lineTo(1370,430),e.moveTo(1290,480),e.quadraticCurveTo(1335,520,1380,470),e.stroke()}),u=new fb(e.idx),d=eb(47),f=e=>e[Math.floor(d()*e.length)];for(let[e,t,n,r,i,a]of[[-15,3,9,13,8,`#6a4a6a`],[-6.5,-3,7,17,6,`#8a5a62`],[2.5,-6,6,22,6,`#4a4468`],[10,-2,7,15,7,`#3f5a62`],[18,6,9,19,9,`#7a4b62`],[-20,14,8,21,9,`#4a4468`],[22,17,8,14,9,`#8a5a62`]]){u.box([e,r/2,t],[n,r,i],a);for(let a=0;a<r/1.5-5;a++)for(let r=0;r<n/1.3-1;r++){let o=e-n/2+1+r*1.3,s=7.6+a*1.5,c=d()<.42;u.box([o,s,t+i/2+.03],[.62,.8,.06],c?f([`#ffd060`,`#ff9f5a`,`#8fe0c0`]):`#2c2440`,{em:c?.75:0}),d()<.16&&u.box([o,s-.55,t+i/2+.28],[.7,.42,.5],`#d9d4c6`)}if(d()<.7){let i=e+(d()-.5)*n*.5;for(let e of[-.6,.6])for(let n of[-.6,.6])u.line([i+e,r,t+n],[i+e*.8,r+1.3,t+n*.8],.05,yw);u.cyl([i,r+2.1,t],1,1.6,f([`#8f4a3a`,`#5f7f7a`])),u.geo(new pu(1.15,.7,14),[i,r+3.2,t],[1,1,1],`#4a3a4a`)}for(let i=0;i<4;i++){let i=e+(d()-.5)*n*.8;u.line([i,r,t],[i,r+1.4+d()*2,t],.035,yw),u.line([i-.4,r+1.2,t],[i+.4,r+1.2,t],.025,yw)}}for(let e of[3.2,5.4,7.6])u.line([e,7.2,7.2],[e,11.4,7.2],.07,yw),u.line([e,7.2,6],[e,10,7.2],.05,yw);e.g.add(u.mesh(!1)),e.sign(5.4,10,7.35,0,5.8,3,`#1f8a86`,[[`EAT NOW`,G.disp,.4,`#ffe07a`],[`REGRET LATER`,G.disp,.3,`#fff3dc`],[`parking at rear (you are here)`,G.hand,.15,`#17131a`,`700`]],{border:`#17131a`});let p=vb(1024,512,(e,t,n)=>{e.clearRect(0,0,t,n),e.fillStyle=`#31306a`,e.fillRect(0,0,t,n);let r=(t,n,r,i,a,o)=>{e.save(),e.translate(r,i),e.rotate(o),e.font=`${n}px ${G.spray}`,e.fillStyle=`#17131a`,e.fillText(t,6,8),e.fillStyle=a,e.fillText(t,0,0),e.restore()};r(`BHAIDA`,250,40,250,`#8fe0c0`,-.06),r(`was here (staff)`,96,260,400,`#ffe07a`,.03),e.fillStyle=`#ff4f8a`;for(let t=0;t<11;t++)e.fillRect(80+t*83,250+t*37%60,7,40+t*53%110)});e.add(yb(e.idx,p,4.4,2.2,{unlit:0}),-5.2,6.05,9.13,0);for(let e of[-8.75,3.35,3.65]){t.line([e,0,9.2],[e,7.2,9.2],.075,`#8f8aa0`);for(let n=.9;n<7;n+=1.5)t.cyl([e,n,9.2],.11,.1,`#5f5a70`,{n:10})}t.box([7.9,3,9.45],[.9,3.4,.8],`#a9a4b4`);for(let e=0;e<6;e++)t.box([7.9,1.6+e*.56,9.45],[.96,.07,.86],`#6f6a80`);t.box([7.9,1.1,9.75],[.9,.9,1.3],`#a9a4b4`);for(let e=0;e<4;e++)t.box([7.9,.82+e*.18,10.41],[.76,.07,.03],yw);for(let[e,n,r]of[[-7.2,7.35,.5],[-3.2,7.35,-.4],[1.4,7.35,.3],[8.2,7.35,-.6]])t.at(e,n,9.3,r,()=>{t.line([0,0,0],[0,.5,0],.03,yw),t.sph([0,.75,.1],[.5,.5,.12],`#e4dfd2`,{n:14}),t.line([0,.75,.15],[0,.8,.6],.015,yw),t.sph([0,.8,.62],.05,`#e8432c`,{n:7})});for(let e=0;e<13;e++){let n=[-4.55,-4.15,2.3,2.7,4.3,4.75,-4.35][e%7]+(d()-.5)*.2,r=1+(e/7|0)*.72+d()*.2;t.box([n,r,9.045+e*.003],[.44,.62,.012],f([`#fbf3e0`,`#f2b51d`,`#ff4f8a`,`#8fe0c0`,`#2c57b8`]),{r:[0,0,(d()-.5)*.22]}),t.at(n,r,9.056+e*.003,0,()=>t.card([0,.04,.004],.34,.34,e*3%32))}for(let[e,n,r,i]of[[-8.2,10.6,1.3,`#1c1b22`],[-7.5,10.3,1,`#2f7a5e`],[-8.4,11.2,.8,`#1c1b22`],[8.2,13.6,1.3,`#1c1b22`],[8.5,14.5,1.1,`#c8203a`],[7.7,14.2,.8,`#1c1b22`],[-3.4,10,.9,`#1c1b22`]])C8(t,e,n,r,i);e.block(-8,10.6,1.4,1.4),e.block(8.2,14,1.3,1.7),e.block(-3.4,10,.8,.7);for(let e=0;e<4;e++)t.tor([8.3-e%2*.05,.14+e*.23,12.3],.36,`#26232c`,{t:.34,r:[Ew/2,0,e],d:.36});e.block(8.3,12.3,1,1),t.box([8.75,1,16.6],[.26,2,1.5],`#e9d3c8`,{r:[0,0,-.14]});for(let e=0;e<5;e++)t.box([8.58,.4+e*.33,16.6],[.02,.1,1.5],`#a9c0d8`,{r:[0,0,-.14]});t.at(5.6,0,13,-.7,()=>{t.box([0,.32,0],[.85,.64,.6],`#3a3040`),t.box([-.1,.36,.305],[.52,.42,.02],`#8fe0c0`,{em:.5});for(let e=0;e<3;e++)t.cyl([.3,.5-e*.13,.31],.035,.03,`#d9d4c6`,{r:[Ew/2,0,0],n:8});t.line([-.1,.64,0],[-.45,1.2,-.1],.012,yw),t.line([.05,.64,0],[.35,1.15,-.1],.012,yw),t.box([.1,.72,0],[.4,.16,.3],`#d8a85a`)}),e.block(5.6,13,.9,.8);for(let e=0;e<16;e++){let n=(d()-.5)*16,r=10.4+d()*9;Math.abs(n)<1.2||(e%3?t.cyl([n,.04,r],.04,.24,f([`#2f7a5e`,`#8f4a2a`,`#8fe0c0`]),{r:[Ew/2,0,d()*6],n:8}):t.box([n,.02,r],[.5,.03,.4],`#c89a68`,{r:[0,d()*6,0]}))}t.box([-1.9,.02,12.2],[1.1,.04,.8],`#3a3444`);for(let e=0;e<6;e++)t.box([-2.35+e*.18,.045,12.2],[.08,.02,.7],`#17131a`);e.steam=[[-1.9,.1,12.2],[7.9,.9,10.4]];for(let e=0;e<4;e++)t.rope([-9+e*.5,7.15,9.3],[9-e*.7,7.1-e%2*.2,9.3+e%2*3],.35+e%3*.15,.013,yw,10);let m=e.add(yb(e.idx,l,7.2,3,{unlit:.25}),-9.02,1.75,16.6,Ew/2);m.scale.x=1,e.hot(`spray`,`Spray the wall`,[-9,1.8,16.6],[.5,3,7.2],e=>r.spray(l,e,m),{mx:-8.6,my:3.3,repeat:!0});for(let[e,n,r]of[[-8.4,13.9,`#ff4f8a`],[-8.3,14.05,`#2f7bd9`]])t.cyl([e,.1,n],.04,.2,r);t.box([3.1,.22,11.2],[.6,.44,.5],`#c69256`);let h=hb(`cat`,e.idx);e.add(h,3.1,.44,11.2,-.5),e.block(3.1,11.2,.8,.7);let g=h.getObjectByName(`catTail`);e.ticks.push(e=>{g.rotation.y=Math.sin(e*1.7)*.5,h.scale.y=1+Math.sin(e*2)*.015}),e.hot(`cat`,`The health inspector`,[3.1,.75,11.2],[.6,.8,.8],()=>{r.sfx(`meow`),r.say(`That is the health inspector. We passed.`)}),e.sign(-3.1,1.75,9.16,0,1.15,1.5,`#fbf3e0`,[[`STAFF WANTED`,G.body,.2,`#c8202a`,`700`],[`(other way round:`,G.hand,.15,yw,`400`],[`the cook wants`,G.hand,.17,yw,`400`],[`a restaurant)`,G.hand,.17,yw,`400`]]),e.hot(`about`,`Who is the cook?`,[-3.1,1.75,9.2],[1.2,1.6,.3],()=>r.open(`about`)),e.sign(1.75,1.9,9.14,0,.7,.5,`#1f7a4a`,[[`PUSH`,G.body,.5,`#ffffff`,`700`],[`or fly in`,G.hand,.3,`#ffffff`,`400`]]),_8(t,0,2.6,9.3),e.hot(`door-line`,`Go in: The Line, the main kitchen`,[0,1.4,9],[2.3,2.8,.7],()=>r.go(`line`),{door:`line`,my:3.1}),nT(e,5.1,.4,10.1,r)},line:function(e,t,n,r,i,{hall:a,doorSign:o,kit:s}){let c=eb(31),l=e=>e[Math.floor(c()*e.length)];s.shell(n,e.rect,4.3,{wall:hS,dado:fS,dadoPat:1,dadoH:2.25,floor:bS,floorPat:19,ceil:`#dedaca`,trim:X,doors:[[`s`,0,2.2,2.6],[`s`,-12,2.2,2.6],[`s`,12,2.2,2.6],[`n`,-9,2.2,2.6],[`n`,9,2.2,2.6],[`n`,0,2.2,2.6],[`w`,0,2.2,2.6],[`e`,0,2.2,2.6]]}),a(n,`line`,{wall:lS,floor:oS,floorPat:3,ceil:oS});for(let e=0;e<9;e++)t.box([-1+e*.25,1.35,6.35+e%2*.05],[.235,2.5,.015],e%3?`#a9cfdd`:lS,{r:[0,0,(c()-.5)*.05]});let u=(e,n,r,i)=>{t.line([e-i/2,n,r],[e+i/2,n,r],.014,X);for(let a of[-1,0,1])t.line([e+a*i*.46,n,r],[e+a*i*.46,n+.03,r-.1],.012,X)},d=(e,n,r,i,a,o,{doors:s=0,shelf:c=0,h:l=.9}={})=>t.at(e,0,n,0,()=>{if(t.box([0,l,0],[r,.06,i],o),c){t.box([0,.26,0],[r-.1,.04,i-.1],o);for(let e of[-1,1])for(let n of[-1,1])t.box([e*(r/2-.05),l/2,n*(i/2-.06)],[.05,l,.05],_S)}else{t.box([0,l/2+.03,0],[r-.06,l-.1,i-.08],a),t.box([0,.05,0],[r-.16,.1,i-.14],X);for(let e=0;e<s;e++){let n=(r-.16)/s,o=-r/2+.08+n*(e+.5);t.box([o,l/2+.03,i/2-.03],[n-.06,l-.2,.03],a),t.box([o,l-.16,i/2-.005],[n*.4,.03,.03],X)}}}),f={onion:(e,n,r)=>{t.geo(J([[0,0],[.03,.004],[.046,.03],[.036,.06],[.01,.078],[0,.1]],14),[e,n,r],aS,lS)},tomato:(e,n,r)=>{t.geo(J([[0,0],[.03,0],[.045,.025],[.035,.055],[0,.05]],14),[e,n,r],aS,sS),t.sph([e,n+.054,r],[.018,.005,.018],pS,{n:6})},lime:(e,n,r)=>t.sph([e,n+.03,r],[.034,.03,.03],pS,{n:10}),brinjal:(e,n,r)=>{t.geo(J([[0,0],[.035,.01],[.042,.05],[.025,.12],[0,.14]],12),[e,n+.04,r],aS,`#5a2a6a`,{r:[1.3,c()*6,0]})},corn:(e,n,r)=>t.geo(J([[0,0],[.026,.02],[.028,.1],[0,.18]],10),[e,n+.03,r],aS,mS,{r:[1.45,c()*6,0]})},p=(e,t,n,r,i,a,o)=>{for(let s=0;s<o;s++)f[e](t+(c()-.5)*i,n+(s>o*.6?.05:0),r+(c()-.5)*a)};t.at(-4.55,0,-5.42,0,()=>{t.box([0,.47,0],[5.9,.82,.86],oS),t.box([0,.9,0],[6,.07,.92],gS),t.box([0,.05,0],[5.7,.1,.8],X);for(let e=0;e<4;e++){let n=-2.2+e*1.47;t.geo(K(1.3,.56,.04,.05,2),[n,.4,.44],aS,e===2?sS:`#26242a`),t.geo(K(.86,.28,.03,.05,2),[n,.38,.47],aS,e===2?mS:`#4a4650`,e===2?{em:.5}:{}),t.line([n-.5,.63,.5],[n+.5,.63,.5],.018,gS)}for(let e=0;e<14;e++)t.cyl([-2.7+e*.415,.8,.45],.05,.04,e%4?fS:sS,{r:[iS/2,0,0],n:16}),t.box([-2.7+e*.415,.823,.475],[.013,.036,.01],X);for(let e=0;e<10;e++){let n=-2.62+e*.582;t.geo(J([[.17,0],[.18,.02],[.15,.02]],20),[n,.935,.12],aS,X);for(let e=0;e<6;e++)t5(t,n+Math.cos(e)*.07,.94,.12+Math.sin(e)*.07,.016,.045,`#3a9be8`,{em:.5})}[[`p`,.2,.34,gS],[`p`,.22,.2,cS],[`w`],[`p`,.17,.36,yS],[`p`,.21,.22,sS],[`f`,.2,X],[`p`,.2,.3,pS],[`f`,.19,yS],[`p`,.23,.4,gS],[`p`,.16,.2,mS]].forEach((e,n)=>{let r=-2.62+n*.582;if(e[0]===`p`&&gx(t,r,.965,.1,e[1],e[2],e[3],X),e[0]===`f`){_x(t,r,.965,.1,e[1],e[2],X,{a:.5});for(let e=0;e<5;e++)t.sph([r+(c()-.5)*.2,.985,.1+(c()-.5)*.2],[.035,.015,.03],e%2?mS:sS,{n:9})}}),t.geo(q([[-3.05,0],[3.05,0],[3.05,.24],[1.3,.78],[1.3,1.7],[-1.3,1.7],[-1.3,.78],[-3.05,.24]],1.02,.01),[0,2.5,0],aS,sS),t.box([0,2.48,0],[6.16,.09,1.1],X);for(let e=0;e<9;e++){t.box([-2.6+e*.65,2.63,.515],[.42,.16,.012],bS);for(let n=0;n<3;n++)t.box([-2.6+e*.65,2.585+n*.045,.523],[.36,.012,.008],X)}u(0,2.02,-.36,5.7);for(let e=0;e<24;e++)e%6==2?_x(t,-2.72+e*.237,2,-.33,.13,l([yS,X,yS]),X,{hang:!0}):e%6==3||vx(t,-2.72+e*.237,2,-.33,.26+c()*.16,e%4,l([gS,gS,yS,X]))}),e.block(-4.55,-5.42,6.1,1),e.sign(-4.55,3.42,-4.88,0,2.3,.95,null,[[`रसोई`,G.disp,.62,fS]]);let m=hb(`wok`,e.idx);e.add(m,-6,1,-5.2,.5),m.scale.setScalar(1.15);let h=new ac(J([[.02,1.05],[.1,.75],[.05,.6],[.24,.3],[.2,.1],[.28,0],[0,0]].reverse(),9),m4({room:e.idx,color:`#ff7a1a`,emit:1,side:2}));h.scale.setScalar(.001),e.add(h,-6,1.15,-5.15);let g=0;e.ticks.push((e,t)=>{g=Math.max(0,g-t*.7);let n=g>0?Math.sin(g*iS)*(1+.2*Math.sin(e*40)):.001;h.scale.set(n,n*1.2,n),h.rotation.y=Math.floor(e*12)*1.3,m.position.y=1+(g>0?Math.abs(Math.sin(g*9))*.16:0),m.rotation.x=g>0?Math.sin(g*18)*.12:0}),e.hot(`wok`,`Toss the wok`,[-6,1.15,-5.15],[.7,.5,.8],()=>{g=1,r.sfx(`flame`)},{face:0});let _=[2.32,1.55];t.box([4.55,2.42,-5.95],[6.05,1.98,.05],uS);for(let e of _){t.box([4.55,e-.03,-5.76],[6.05,.05,.4],vS);for(let n of[1.62,7.48])t.box([n,e-.12,-5.78],[.05,.16,.32],X)}t.box([4.55,3.42,-5.8],[6.2,.07,.44],X),e.sign(4.55,3.18,-5.9,0,4.4,.36,null,[[t4.length+` jars, `+t4.length+` art styles. Take one.`,G.body,.9,fS,`700`]]);let v=Math.ceil(t4.length/2);t4.forEach((n,i)=>{let a=1.98+i%v*(5.15/(v-1)),o=_[Math.floor(i/v)],s=(n.ramp||[n.shadow])[Math.min(2,(n.ramp||[1]).length-1)];t.geo(J([[0,0],[.145,0],[.16,.02],[.16,.36],[.115,.42],[.115,.44],[0,.44]],24),[a,o,-5.74],aS,fS),t.geo(J([[.163,.03],[.163,.2]],24),[a,o,-5.74],aS,n.skyA),t.geo(J([[.163,.2],[.163,.3]],24),[a,o,-5.74],aS,n.ramp?s:n.skyB),t.geo(J([[.125,.43],[.135,.44],[.135,.5],[.12,.52],[0,.52]],24),[a,o,-5.74],aS,i%2?X:sS),e.sign(a,o+.155,-5.565,0,.3,.13,fS,[[n.name,G.body,.95,X,`700`]],{res:460}),e.hot(`jar-`+n.slug,n.name+`, `+n.note,[a,o+.25,-5.7],[.4,.54,.5],()=>r.season(`line`,[a,o,-5.4],i),{mark:i===5||i===16,my:o+.66,face:0})}),d(4.55,-5.45,5.9,.9,pS,vS,{doors:5}),e.block(4.55,-5.45,6,1);for(let e=0;e<7;e++)gb(t,`naan`,2.2+e%2*.03,.94+e*.035,-5.35,e*.8);gb(t,`mixer`,3.1,.93,-5.4,.2),t.geo(K(.62,.035,.4,.012,1),[3.95,.95,-5.3],aS,`#c48e48`),p(`tomato`,3.85,.97,-5.3,.3,.2,5),t.box([4.22,.985,-5.22],[.06,.02,.3],gS),t.box([4.22,.99,-5.03],[.03,.03,.13],X),gx(t,4.95,.93,-5.4,.17,.2,mS,X),gb(t,`cooker`,5.55,.93,-5.4,.4,1),gb(t,`kettle`,6.15,.93,-5.35,.7);for(let e=0;e<5;e++)s.chai(t,6.55+e%3*.1,.93,-5.3+(e/3|0)*.11);gb(t,`matka`,7.15,.93,-5.45,0,.8),d(-12,-5.5,3.3,.8,0,gS,{shelf:1});for(let e of[-12.7,-11.95])t.box([e,.72,-5.45],[.62,.36,.5],_S),t.box([e,.925,-5.45],[.58,.02,.46],`#7fb7cf`);t.geo(dx([[-12.32,.93,-5.75],[-12.32,1.5,-5.78],[-12.32,1.72,-5.6],[-12.32,1.5,-5.4],[-12.32,1.42,-5.4]],.022,8),[0,0,0],aS,_S),p(`lime`,-11.1,.95,-5.4,.4,.3,9);for(let e=0;e<4;e++)wx(t,-13.1+e*.74,.28,-5.5,0,.6,.26,.44,vS,`#c48e48`,(t,n,r)=>p([`onion`,`tomato`,`brinjal`,`corn`][e],0,n-.02,0,t*.8,r*.7,11));e.block(-12,-5.5,3.4,.9),t.box([-12,2.44,-5.8],[3.2,.05,.4],vS);for(let e of[-13.3,-10.7])t.box([e,2.34,-5.8],[.05,.16,.32],X);[[.17,.2,cS],[.14,.28,gS],[.18,.16,yS],[.13,.24,sS],[.16,.22,gS]].forEach(([e,n,r],i)=>gx(t,-13.2+i*.6,2.47,-5.8,e,n,r,X)),s.garland(t,[-13.5,3.35,-5.9],[-10.4,3.35,-5.9],26,.22),e5(t,10.9,.93,-5.5,26,.17,fS,cS),e5(t,11.4,.93,-5.45,17,.15,fS,sS),e5(t,11.85,.93,-5.5,31,.16,`#ffe6b8`,fS),d(11.45,-5.5,1.9,.8,cS,gS,{doors:2}),e.block(11.45,-5.5,2,.9),t.box([11.45,2.3,-5.8],[1.9,.05,.36],vS);for(let e=0;e<6;e++)Sx(t,`pint`,10.75+e*.27,2.33,-5.78,e%2?`#cfe6ea`:fS,1.5);t.geo(J([[0,0],[.52,0],[.6,.1],[.64,.5],[.55,.9],[.42,1.05],[.38,1.12],[.44,1.16],[.44,1.2],[.3,1.2],[.28,.9],[0,.9]],32),[13.1,0,-5.2],aS,yS),t.sph([13.1,.95,-5.2],[.28,.1,.28],mS,{em:.8});for(let e of[.35,.7])t.tor([13.1,e,-5.2],.635-Math.abs(e-.5)*.1,X,{t:.025,r:[iS/2,0,0],d:.635});e.block(13.1,-5.2,1.3,1.3);for(let e=0;e<4;e++)t.line([13.5+e*.07,.1,-5.75],[13.45+e*.09,2,-5.9],.009,X);for(let[n,r,i]of[[-7.2,[`onion`,`brinjal`],sS],[7.2,[`corn`,`lime`],lS]])d(n,-2.6,3.4,.95,i,gS,{doors:3}),e.block(n,-2.6,3.5,1.05),t.geo(K(.7,.04,.42,.012,1),[n-.1,.955,-2.5],aS,`#c48e48`),p(r[0],n-.1,.975,-2.5,.5,.25,7),wx(t,n+1.2,.93,-2.65,.1,.56,.26,.4,vS,`#c48e48`,(e,t,n)=>p(r[1],0,t-.02,0,e*.8,n*.7,12)),gx(t,n-1.25,.93,-2.6,.24,.34,gS,X),gx(t,n-.72,.93,-2.75,.13,.16,i===sS?cS:pS,X);t.at(0,0,.2,0,()=>{t.box([0,.46,0],[6.2,.8,.92],cS),t.box([0,.9,0],[6.36,.07,1.06],gS),t.box([0,.05,0],[6.1,.1,.86],X);for(let e=0;e<7;e++)t.geo(K(.78,.62,.04,.05,2),[-2.58+e*.86,.47,.46],aS,e%2?`#2a70c4`:`#17508f`),t.geo(q([[-.2,0],[0,.23],[.2,0],[0,-.23]],.02,0),[-2.58+e*.86,.47,.49],aS,e%2?mS:lS);for(let e of[-3,3])t.box([e,1.62,-.3],[.05,1.42,.05],X);t.box([0,2.33,-.1],[6.3,.05,.5],gS),t.box([0,2.25,.17],[6.1,.1,.03],_S);for(let e of[-2.5,-1.5,1.5,2.5])t.line([e,2.2,.02],[e,1.98,.02],.008,X),t.geo(J([[.02,.16],[.05,.14],[.17,0],[.15,0],[0,.08]],22),[e,1.84,.02],aS,Math.abs(e)>2?sS:mS),t.sph([e,1.85,.02],.05,`#fff2b8`,{em:1});e5(t,-2.75,.94,.1,15,.16,fS,sS),e5(t,-2.36,.94,.02,9,.14,fS,cS),e5(t,-2.6,2.36,-.1,10,.16,fS),[[-2,.15,.2,yS],[-1.55,.13,.26,gS],[1.45,.16,.18,pS],[1.95,.14,.26,gS],[2.5,.17,.2,sS]].forEach(([e,n,r,i])=>gx(t,e,2.36,-.1,n,r,i,X)),gb(t,`tiffin`,2.75,.94,.05,.4,1);let e=(e,n,r)=>{e5(t,e,.94,n,1,.19,fS),r===0?(t.sph([e,.965,n],[.09,.05,.09],mS,{n:12}),t.sph([e+.06,.98,n+.04],[.04,.03,.04],sS,{n:10}),t.box([e-.05,1,n],[.05,.01,.02],pS)):r===1?[0,1,2].forEach(r=>t.geo(J([[0,0],[.045,0],[.05,.02],[.02,.05],[0,.055]],12),[e-.07+r*.07,.95,n+r%2*.05],aS,dS)):(t.geo(J([[0,0],[.09,0],[.1,.05],[.09,.05],[0,.03]],20),[e,.95,n],aS,yS),t.geo(J([[0,0],[.088,0]].reverse(),20),[e,.99,n],aS,sS),t.box([e,1,n],[.06,.01,.012],fS))};e(-1.7,.15,0),e(-1.15,.2,1),e(1.15,.2,2),e(1.65,.12,0),e(2.15,.2,1)}),e.block(0,.2,6.4,1.1),e.lights.push([0,1.8,.9,.4]),[`19 states, no skipping`,`1 silver, IFP`,`7 music videos`,`4 films, all writer`,`1 song, pickled`,`2 collections`,`9 tracks, 1 cover`,`table 1: hire?`].forEach((t,n)=>{let r=e.sign((n<4?-2.72:1.08)+n%4*.56,1.97-n%3*.02,.43,0,.5,.5,fS,[[`#`+(247+n),G.mono,.2,sS,`700`],[t,G.mono,.16,X,`400`],[`- - - - - -`,G.mono,.14,_S]],{res:320});r.rotation.z=(c()-.5)*.1,e.ticks.push(e=>{r.rotation.x=Math.sin(e*1.3+n*1.7)*.06})}),e.hot(`tickets`,`Read the whole menu`,[1.92,1.95,.45],[2.4,.6,.25],()=>r.menu(),{mx:1.92,my:1.55,mz:.55,face:0}),t.geo(J([[0,0],[.09,0],[.09,.03],[.07,.04],[.075,.06],[.06,.1],[.015,.12],[.015,.14],[0,.145]],24),[.62,.935,.5],aS,mS),e.hot(`bell`,`Ding`,[.62,1.02,.5],[.22,.24,.22],()=>{r.sfx(`ding`),r.chefNext()},{my:1.18,face:0}),e.sign(0,2.5,.26,0,1.3,.24,X,[[`YES CHEF`,G.body,.95,mS,`700`]],{unlit:1}),t.box([0,2.5,.22],[1.36,.3,.05],X);let y=(e,t)=>{for(let r=0;r+1<e.length;r++){let[i,a]=e[r],[o,s]=e[r+1];n.box([(i+o)/2,.008,(a+s)/2],[Math.abs(o-i)+.1,.012,Math.abs(s-a)+.1],t)}};y([[-.3,5.6],[-.3,3.9],[-10.9,3.9],[-10.9,.2],[-13.8,.2]],cS),y([[-10.9,.2],[-10.9,-3.6],[-9,-3.6],[-9,-5.8]],cS),y([[-10.9,3.9],[-12,3.9],[-12,5.8]],cS),y([[.3,5.6],[.3,4.15],[10.9,4.15],[10.9,.2],[13.8,.2]],lS),y([[10.9,.2],[10.9,-3.6],[9,-3.6],[9,-5.8]],lS),y([[10.9,4.15],[12,4.15],[12,5.8]],lS),y([[4,-.3],[4,-3.4],[0,-3.4],[0,-5.8]],mS),[[`boaf-cover`,-7.4],[`ls-title`,-6],[`sms-cover`,-4.6],[`vk-silence`,-3.2],[`dh-poster`,3.2],[`hir-cover`,4.6],[`hir-saaya`,6],[`boaf-broke`,7.4]].forEach(([t,n])=>e.frame(t,n,3,5.95,iS,1.1,{border:X,pad:.03}));for(let[n,r,i]of[[-5.9,mS,uS],[5.9,uS,sS]])t.at(n,0,5.36,iS,()=>{t.box([0,.46,0],[7.4,.84,.7],r),t.box([0,.9,0],[7.5,.06,.8],gS),t.box([0,.05,0],[7.2,.1,.64],X);for(let e=0;e<8;e++)t.geo(K(.82,.64,.03,.04,2),[-3.22+e*.92,.48,.36],aS,e%2?r:i);for(let e=0;e<9;e++)gx(t,-3.3+e*.8,.93,0,.13+c()*.1,.16+c()*.22,l([gS,sS,cS,yS,pS,mS]),X)}),e.block(n,5.4,7.6,.85);for(let[n,r,i,a]of[[-13.5,3.4,iS/2,cS],[13.5,3.4,-iS/2,lS],[-13.5,-3.2,iS/2,mS],[13.5,-3,-iS/2,pS]])t.at(n,0,r,i,()=>{t.geo(K(1.3,2.2,.8,.09,3),[0,1.12,0],aS,a),t.box([0,1.5,.405],[1.3,.015,.01],X);for(let e of[1.2,1.72])t.box([-.52,e,.44],[.035,.26,.04],fS);for(let e=0;e<3;e++)t.card([-.2+e*.3,1+e%2*.16,.41],.22,.22,e*6+1)}),e.block(n,r,.95,1.4);e.sign(-1.75,2,5.88,iS,.7,.9,fS,[[`Days since`,G.hand,.2,X],[`last pivot`,G.hand,.2,X],[`0`,G.disp,.55,sS]]),s.butts(t,3.6,4.7,6,.7);for(let e=-12;e<=12;e+=3)n.box([e,4.22,0],[.16,.16,12],`#cfcab8`);for(let e of[-10.6,-7.2,-3.8,3.8,7.2,10.6])t.line([e,4.3,-2.6],[e,3.4,-2.6],.012,X),t.geo(J([[.03,.26],[.05,.22],[.34,.02],[.35,0],[.3,0],[0,.1]],26),[e,3.14,-2.6],aS,[cS,sS,mS][Math.abs(Math.round(e))%3]),t.sph([e,3.16,-2.6],.08,`#fff2b8`,{em:1});let b=[cS,fS],x=[lS,X];o(e,`cold`,-13.84,3.46,0,iS/2,...b),o(e,`lab`,-9,3.2,-5.84,0,...b),o(e,`office`,-12,3.2,5.84,iS,...b),o(e,`cinema`,13.84,3.46,0,-iS/2,...x),o(e,`dishpit`,9,3.2,-5.84,0,...x),o(e,`pastry`,12,3.2,5.84,iS,...x),o(e,`table`,0,3.2,-5.84,0,mS,X),e.hot(`door-alley`,`Back to the alley`,[0,1.4,6],[2.2,2.8,.5],()=>r.go(`alley`),{mark:!1,door:`alley`})},cold:function(e,t,n,r,i,{hall:a,shaker:o}){e.baked([`freezer-shell`,`freezer-big`,`freezer-small`],`freezer`,{a:[-35,0,-6],b:[-21,3.6,6],c:[-28,1.5,1.4]}),a(n,`cold`,{wall:`#8b9da1`,floor:`#5d6d70`,ceil:`#9aa7a8`,dado:`#a9b3ae`});for(let e=-20.4;e<-14;e+=1.6)y8(t,e,2.8,0,1.1);let s=(n,r,i,a,o,s)=>{let c=r*5.24,l=r<0?0:nx;e.sign(n,2.83,c,l,1.75,.3,o,[[i,G.body,.92,`#ffffff`,`700`]],{res:480}),t.box([n,2.83,c+r*.015],[1.8,.34,.02],rx),e.sign(n+(r<0?.72:-.72),1.56,c,l,.3,.4,`#f4f1e6`,[[`STOCK`,G.mono,.16,rx,`700`],...a.map(e=>[e,G.body,.19,rx,`700`])],{res:700}),e.work(s,[n,1.5,r*5.45],[2.1,2.7,.8],{mx:n,mz:r*5,my:3.12})};s(-24.6,-1,`VeriHO`,[`shelf`],`#a8552f`,`veriho`),s(-26.98,-1,`Operations CRM`,[`shelf`],`#1f5c70`,`crm`),s(-29.36,-1,`Museum of Failures`,[`shelf`],`#4d3a63`,`failures`),s(-24.6,1,`Landing pages`,[`shelf`],`#1f5c70`,`landings`),s(-26.98,1,`Desk Sweeper`,[`shelf`],`#8f3f34`,`sweeper`),s(-29.36,1,`College leftovers`,[`shelf`],`#50622f`,`leftovers`);let c=[];for(let t=0;t<19;t++){let n=-nx/2+t/19*nx*2,r=new ac(new fu(.062,.07,.05,20).rotateZ(nx/2),m4({room:e.idx,color:`#2a5a60`,unlit:.85}));e.add(r,-34.77,1.72+Math.sin(n)*1.1,-Math.cos(n)*1.1),c.push(r)}let l=0,u=vb(1024,1024,()=>{});e.add(yb(e.idx,u,1.8,1.8,{unlit:1}),-34.85,1.72,0,nx/2);let d=e=>{let{x:t}=u.userData,n=t.createRadialGradient(512,512,40,512,512,512);n.addColorStop(0,`#0d3338`),n.addColorStop(1,`#061416`),t.clearRect(0,0,1024,1024),t.fillStyle=n,t.beginPath(),t.arc(512,512,508,0,7),t.fill(),t.strokeStyle=`#1f6f70`,t.lineWidth=3;for(let e=0;e<95;e++){let n=e/95*6.283,r=e%5?478:458;t.beginPath(),t.moveTo(512+Math.cos(n)*r,512+Math.sin(n)*r),t.lineTo(512+Math.cos(n)*496,512+Math.sin(n)*496),t.stroke()}t.fillStyle=ix,t.textAlign=`center`,t.font=`330px ${G.disp}`,t.fillText(l,512,560),t.font=`700 62px ${G.body}`,t.fillText(`of 19 `+e,512,670),t.fillStyle=`#6fd6cb`,t.font=`700 70px ${G.body}`,t.fillText(`VeriART-Tec`,512,250),t.font=`400 40px ${G.body}`,t.fillText(`in production`,512,305),u.needsUpdate=!0,c.forEach((e,t)=>{e.material.uniforms.uColor.value.set(t<l?`#9dffe9`:`#29464b`),e.material.uniforms.uInfo.value.z=t<l?.9:0})};d(`donor states`),e.redraw=()=>d(`donor states`),e.hot(`states`,`Move a donor file forward one state`,[-34.75,1.72,0],[.5,2.5,2.5],()=>{l=l>=19?0:l+1,r.sfx(`beep`,l),d(l===19?`complete`:l?`server says ok`:`donor states`),l===1&&r.say(`One step at a time. The server checks every move and the audit trail remembers it.`),l===19&&r.say(`Nineteen out of nineteen. That is what compliance tastes like.`)},{mx:-34.2,my:3.45,repeat:!0}),e.sign(-34.3,1.72,1.74,nx/2,.26,.44,`#0a6e70`,[[`open`,G.body,.3,`#fff`,`700`],[`the file`,G.body,.22,ix]],{res:600}),e.work(`veriart`,[-34.5,1.7,1.75],[.8,1.1,.5],{mx:-34.2,my:2.45});for(let[t,n,r,i]of[[-27.4,0,3.2,1.3],[-34.1,0,1.7,7.8],[-34.1,5.2,1.7,1.2],[-34.1,-5.2,1.7,1.2],[-32.4,-3.5,1.1,.7],[-32.3,3.7,.9,.9],[-28.6,1.25,.45,.45]])e.block(t,n,r,i);for(let t of[-5.5,5.5])e.block(-27,t,12,.9);o(e,-26.1,.925,.42,r),e.sign(-21.12,2.98,0,-nx/2,2,.3,`#1c3036`,[[`back to the Line`,G.hand,.85,ix,`700`]]),e.hot(`door-line-f`,`Back to the Line`,[-21,1.4,0],[.5,2.6,2.2],()=>r.go(`line`),{mark:!1,door:`line`}),e.lights.push([-28,3.2,0,.5]),e.steam=[[-28.2,.95,0],[-26.6,.95,.2],[-33.8,.2,1.4],[-33.8,.2,-1.4]],e.cold=!0},lab:function(e,t,n,r,i,{hall:a,shaker:o}){let s=eb(77),c=e=>e[Math.floor(s()*e.length)],[l,u,d,f]=e.rect,p=(e,t,n,r,i,a=0,o={})=>e.geo(t,n,Array.isArray(r)?r:[r,r,r],i,{r:[0,a,0],...o});a(n,`lab`,{wall:`#e9c08c`,floor:gC,ceil:`#dca15e`,trim:`#b9753c`}),n.box([-11.25,-.2,-21],[17.5,.2,16],`#c98c50`);for(let e=u,t=0;e<f-.05;t++){let t=Math.min(f-e,1+s()*.7);for(let r=l-s()*.8;r<d;){let i=1.1+s()*1.5,a=Math.max(l,r),o=Math.min(d,r+i);o-a>.1&&n.geo(K(o-a-.035,.12,t-.035,.05,2),[(a+o)/2,-.06-s()*.012,e+t/2],hC,c([gC,gC,`#efb576`,`#f6c68e`])),r+=i}e+=t}let m=new fb(e.idx),h=(e,t,n)=>{let r=[[e-t/2,.02],[e-t/2,n-t/2]];for(let i=1;i<14;i++){let a=mC-i/14*mC;r.push([e+Math.cos(a)*t/2,n-t/2+Math.sin(a)*t/2])}return r.push([e+t/2,n-t/2],[e+t/2,.02]),r},g=(e,t,n)=>{let r=eb(n),i=[];for(let n=0;n<=15;n++)i.push([e/2-n/15*e,t+(r()-.5)*.3]);return i};m.at(-11.25,0,u,0,()=>{m.geo(q([[-8.75,0],[8.75,0],...g(17.5,3.05,5),[-8.75,3]],.9,.05,[h(-7.1,2,2.35),h(4.3,2.3,2.45),h(7.2,2,2.3)]),[0,0,.42],hC,_C),m.box([0,1.4,-.1],[17.5,2.8,.2],`#c07a3c`)}),m.at(d,0,-21,-mC/2,()=>{m.geo(q([[-8,0],[8,0],...g(16,3.05,8),[-8,3]],.6,.05),[0,0,.1],hC,vC)});for(let[e,t,n,r]of[[l,u+.4,d,u+.4],[d-.1,u,d-.1,f]])for(let i=0;i<17;i++){let a=i/16+(s()-.5)*.03,o=.45+s()*.45;p(m,fx(20+i+(e>-10?40:0),{sq:.62}),[e+(n-e)*a,2.95+s()*.12,t+(r-t)*a],[o,o*.5,o*.7],c([_C,vC,`#f0b060`]),s()*6)}m.box([l-.1,1.45,-21],[.2,2.9,16],vC);for(let[e,t]of[[-15.05,9.9],[-5.2,5.4]])m.box([e,1.45,f+.1],[t,2.9,.2],vC);m.box([-9,2.75,f+.1],[2.3,.3,.2],vC),e.g.add(m.mesh(!1));let _=[CC,`#e9b23a`,ew,tw,`#e2834a`,rw,`#bd6577`,`#7c944d`,`#c9502a`],v=(e,n,r,i,a,o)=>{t.geo(J([[0,0],[.1,0],[.115,.02],[.115,.2],[.08,.245],[.08,.27],[0,.27]],18),[e,n,r],[i,i,i],`#dfe8dc`),t.geo(J([[.117,.02],[.117,.17]],18),[e,n,r],[i,i,i],a),t.geo(J([[.09,.26],[.1,.27],[.1,.305],[.08,.32],[0,.32]],18),[e,n,r],[i,i,i],o)};for(let[e,n]of[[-18.35,1.9],[-6.95,2.2],[-4.05,1.9]])for(let r=0;r<4;r++){t.box([e,.12+r*.53,u+.45],[n,.06,.62],wC);let i=Math.floor((n-(r>2?.7:.12))/.265);for(let t=0;t<i;t++){let n=e-i*.1325+(t+.5)*.265;s()<.1||(v(n,.15+r*.53,u+.58,.95+s()*.22,c(_),c([TC,EC,xC])),s()<.6&&v(n+.05,.15+r*.53,u+.32,1,c(_),EC))}}t.at(-13.2,0,-26.4,.12,()=>{let e=[[-.12,0],[.12,0],[.2,.9],[-.2,.9]];for(let n of[-3,-1,1,3])for(let r of[-.5,.5])t.geo(q(e,.16,.02),[n,0,r],[1,1,1],SC);t.geo(K(7.2,.34,1.5,.1,3),[0,1.02,0],[1,1,1],`#d9d2bf`),t.geo(K(6.6,.2,1.2,.06),[0,.74,0],[1,1,1],CC);for(let e=0;e<7;e++)t.cyl([-2.9+e*.96,1.02,.77],.12,.07,e%3?`#e9dfc6`:bC,{r:[mC/2,0,0],n:18}),t.box([-2.9+e*.96,1.05,.82],[.02,.1,.01],yC,{r:[0,0,e]});for(let e=0;e<24;e++)t.cyl([-3.45+e*.3,1.02,.76],.018,.03,yC,{r:[mC/2,0,0],n:6});t.geo(J([[0,0],[.42,0],[.46,.07],[.4,.16],[.16,.2],[.12,.5],[.18,.56],[.1,.62],[0,.62]],20),[-2.7,1.19,0],[1,1,1],`#8d5a38`),t.geo(dx([[-2.7,1.75,0],[-2.72,2.15,-.12],[-2.9,2.45,-.1],[-3.05,2.5,.15]],.085,10),[0,0,0],[1,1,1],`#d0a43c`);let n=J([[.08,0],[.12,.3],[.22,.62],[.42,.9],[.78,1.12],[1.02,1.2],[1.05,1.24],[.98,1.23],[.72,1.1],[.36,.86],[.16,.5],[.05,.2]],28);t.geo(n,[-3.02,2.48,.1],[1,1,1],CC,{r:[mC/2-.3,0,.18]});for(let e=0;e<4;e++){let n=-1.35+e*.98,r=[`#e9b23a`,CC,`#5e9a92`,`#7f6a96`][e];t.geo(J([[0,0],[.38,0],[.4,.05],[.36,.1],[.34,.1]],24),[n,1.19,0],[1,1,1],`#8d5a38`),t.geo(J([[0,0],[.33,0],[.33,.42],[0,.42]],24),[n,1.29,0],[1,1,1],r),t.geo(J([[.335,.42],[.335,.78],[.3,.95],[.18,1.07],[.07,1.11],[.07,1.2],[.1,1.24],[0,1.26]],24),[n,1.29,0],[1,1,1],`#e4ebe2`);for(let e=0;e<5;e++)t.sph([n-.18+e*.09,1.78+e%2*.06,.3-Math.abs(e-2)*.03],.035+e%3*.012,r,{n:9});e<3&&t.geo(dx([[n,2.52,0],[n+.1,2.78,0],[n+.49,2.86,0],[n+.88,2.78,0],[n+.98,2.52,0]],.04,8),[0,0,0],[1,1,1],xC)}t.geo(dx([[-2.7,1.7,-.2],[-2.3,1.55,-.3],[-1.9,1.8,-.2],[-1.5,1.5,-.1]],.06,8),[0,0,0],[1,1,1],`#5e9a92`),t.geo(J([[0,0],[.3,0],[.3,.5],[.2,.7],[.2,2.1],[.27,2.14],[.27,2.3],[.2,2.34],[0,2.34]],18),[2.9,1.19,-.2],[1,1,1],SC),t.geo(J([[0,0],[.42,0],[.1,.25],[0,.27]],18),[2.9,3.62,-.2],[1,1,1],CC);for(let e=0;e<3;e++)t.line([2.9+Math.cos(e*2.1)*.2,3.5,-.2+Math.sin(e*2.1)*.2],[2.9+Math.cos(e*2.1)*.24,3.66,-.2+Math.sin(e*2.1)*.24],.02,yC);for(let[e,n]of[[2.35,1.62],[2.35,2.05]])t.cyl([e,n,.2],.19,.1,`#d0a43c`,{r:[mC/2,0,0],n:22}),t.cyl([e,n,.26],.15,.02,`#f5ecd6`,{r:[mC/2,0,0],n:22}),t.box([e+.04,n+.04,.28],[.13,.014,.01],yC,{r:[0,0,.7]});t.line([2.35,1.19,.2],[2.35,2,.2],.035,SC),t.tor([3.72,1.05,.2],.32,CC,{t:.12,r:[0,mC/2,0]});for(let e=0;e<3;e++)t.line([3.72,1.05,.2],[3.72,1.05+Math.sin(e*2.1)*.3,.2+Math.cos(e*2.1)*.3],.025,CC)}),e.block(-13.2,-26.4,7.7,1.9),e.sign(-13.2,2.75,-28.02,0,5,.56,bC,[[`ABSTRACTION`,G.disp,.62,yC],[`song in, painting out, nobody explains anything`,G.body,.32,yC,`700`]],{border:yC}),e.work(`abstraction`,[-13.2,1.9,-26.3],[5.6,1.7,1.6],{my:3.05,mz:-25.4});let y=vb(768,768,(e,t,n)=>{e.fillStyle=`#f7ecd2`,e.fillRect(0,0,t,n),e.fillStyle=`#6d3b2a`,e.textAlign=`center`,e.font=`60px ${G.hand}`,e.fillText(`hit the pots`,t/2,n/2)}),b=[-5.6,-24.6];t.at(b[0],0,b[1],-.62,()=>{t.geo(q([[-1.32,-1.32],[1.32,-1.32],[1.32,1.32],[-1.32,1.32]],.12,.02),[0,2,0],[1,1,1],`#8d5a38`);for(let e of[-1,1])t.geo(dx([[e*.2,3.75,-.12],[e*.7,1.9,.02],[e*1.25,0,.2]],.05,7),[0,0,0],[1,1,1],`#8d5a38`);t.geo(dx([[0,3.7,-.1],[0,0,-1.1]],.05,7),[0,0,0],[1,1,1],`#8d5a38`),t.box([0,.66,.14],[2.5,.07,.2],`#8d5a38`)}),e.block(b[0],b[1],2.9,1),e.add(yb(e.idx,y,2.44,2.44,{unlit:.9}),b[0],2,b[1],-.62).translateZ(.075);let x=J(iw,28),S=[],C=[CC,`#e9b23a`,`#5e9a92`,`#7f6a96`,`#e2834a`,`#4f7893`,`#bd6577`,`#7c944d`];for(let n=0;n<8;n++){let i=mC*(.1+n/7*.8),a=-11-Math.cos(i)*3.4,o=-22.9+Math.sin(i)*2.3,s=1.35-n*.085,c=new fb(e.idx);c.geo(x,[0,0,0],[s,s,s],`#cf7a45`),c.geo(J([[.425,.3],[.437,.4],[.42,.46]],28),[0,0,0],[s,s,s],C[n]),c.geo(J([[0,.1],[.12,.1],[.27,.04],[.31,0],[.3,-.06]],20),[0,.8*s,0],[s,s,s],`#f1e4c8`),c.tor([0,.77*s,0],.285*s,C[n],{t:.07,r:[mC/2,0,0],d:.285*s});let l=c.mesh();l.matrixAutoUpdate=!0,e.add(l,a,.03,o),p(t,fx(150+n,{sq:.4}),[a,0,o],[.62*s,.16,.56*s],vC,n),e.block(a,o,.6,.6),S.push(l),e.hot(`pot`+n,`Play a note`,[a,.45,o],[.8,.95,.8],()=>{l.userData.hit=1,r.sfx(`pluck`,n),r.paint(y,n,C[n])},{mark:n===3,my:1.25,repeat:!0})}e.ticks.push((e,t)=>S.forEach(e=>{e.userData.hit=Math.max(0,(e.userData.hit||0)-t*3),e.rotation.z=Math.sin(e.userData.hit*14)*.14*e.userData.hit}));let w=(e,n,r,i,a,o)=>t.tilt(e,n,r,o?[0,0,0]:[0,a,mC/2],()=>{let e=[[0,-.5],[.3,-.5],[.32,-.47],[.38,-.22],[.4,0],[.38,.22],[.32,.47],[.3,.5],[0,.5]].map(e=>e.map(e=>e*i));t.geo(J(e,22),[0,0,0],hC,c([wC,`#c4813f`,`#ad6c34`]));for(let[e,n]of[[-.42,.335],[-.2,.385],[.2,.385],[.42,.335]])t.geo(J([[n*i,(e-.035)*i],[(n+.012)*i,(e-.03)*i],[(n+.012)*i,(e+.03)*i],[n*i,(e+.035)*i]],22),[0,0,0],hC,SC)});for(let e=0;e<3;e++)for(let n=0;n<7-e;n++){let r=-26.4+n*.98+e*.49,i=.5+e*.78;w(-3.35,i,r,1.1,0,!1),t.cyl([-3.93,i+.02,r],.05,.06,TC,{r:[0,0,mC/2],n:10})}for(let e of[-3.7,-3])t.box([e,.06,-23.5],[.14,.12,7.4],TC);e.block(-3.35,-23.5,1.4,7.4),e.sign(-3.95,1.32,-20.52,-mC/2,.62,.3,null,[[`2024`,G.hand,.9,EC,`700`]]);let T=(e,n,r,i,a,o)=>t.geo(J([[0,0],[i*.9,0],[i,a*.18],[i*1.02,a*.5],[i,a*.82],[i*.9,a],[0,a]],26),[e,n,r],hC,o,{r:[(s()-.5)*.05,s()*6,(s()-.5)*.05]});for(let[e,t,n,r]of[[-4,-17.6,.74,4],[-5.3,-16.9,.6,3],[-4.3,-16,.66,3],[-5.6,-15.8,.5,2],[-3.7,-14.6,.7,3]]){let i=0;for(let a=0;a<r;a++){let r=n*(1-a*.09)*(.95+s()*.1),o=r*(.42+s()*.1);T(e+(s()-.5)*.16,i,t+(s()-.5)*.16,r,o,c([_C,`#f2c063`,vC,`#e9b050`])),i+=o}}e.block(-4.4,-16.2,3,4),t.geo(q([[0,0],[.6,.16],[.6,-.16]],.24,.015),[-6.6,.14,-16.6],hC,`#f7dd8a`,{r:[mC/2,0,.4]}),t.geo(K(4,.16,5.7,.07,2),[-17.7,.02,-17],hC,`#d99a5c`);let E=J(iw,30),D=[-17.5,-19];for(let e=0;e<12;e++){let n=-19.05+e%3*1.32+(s()-.5)*.1,r=-19+(e/3|0)*1.32,i=1.42+s()*.2,a=e===1;t.geo(E,[n,.06,r],[i,i*.92,i],c([`#cf7a45`,`#d98a52`,`#b9683a`,`#a85a34`])),t.geo(J([[.43,.37],[.437,.4],[.43,.43]],30),[n,.06,r],[i,i*.92,i],EC),a||(e%3==2?(t.geo(J([[0,.1],[.14,.1],[.3,.03],[.33,-.02],[.32,-.1]],22),[n,.78*i,r],[i,i,i],c([EC,nw,`#e9b23a`])),t.tor([n,.755*i,r],.3*i,TC,{t:.07,r:[mC/2,0,0],d:.3*i})):(t.geo(J([[0,.1],[.05,.1],[.05,.05],[.3,.03],[.33,0],[0,0]],24),[n,.75*i,r],[i,i,i],c([wC,`#cf7a45`,`#b9683a`])),s()<.5&&p(t,fx(300+e,{sq:.7}),[n+.06,.75*i+.2,r],[.17,.11,.15],`#c9bba0`,e)))}e.block(-17.75,-17,4,5.2),px(t,D[0]-.1,1.15,D[1]-.2,1.5,1.2,1.1,`#f2e2c6`,71,22,{un:.5}),px(t,D[0]-.9,1.9,D[1]-.9,2.6,1.5,1.6,`#f2e2c6`,72,30,{un:.5});for(let e=0;e<9;e++)t.sph([D[0]+(s()-.5)*1.5,1.35+s()*.8,D[1]+.3+s()*.5],.05+s()*.07,`#e9b23a`,{n:9});e.hot(`ship`,`Burp the crock`,[D[0],.8,D[1]],[1.2,1.5,1.2],()=>{r.sfx(`horn`),r.say(`That crock went down in 2024 and it is still working. Research.`)},{my:2.1}),t.geo(J([[0,0],[.7,0],[.76,.06],[.8,.72],[.86,.78],[.8,.84],[.74,.78],[.72,.66],[0,.66]],30),[-11,0,-22.35],hC,`#cf7a45`),t.geo(J([[0,.68],[.735,.68]],30),[-11,0,-22.35],hC,`#e9b23a`);for(let e=0;e<15;e++){let n=s()*6.28,r=s()*.6;t.sph([-11+Math.cos(n)*r,.69,-22.35+Math.sin(n)*r],.03+s()*.05,e%3?EC:CC,{n:8})}t.line([-11.2,.5,-22.3],[-10.8,1.5,-22.85],.025,TC),e.block(-11,-22.35,1.7,1.7);let O=(e,n)=>(r,i,a)=>{for(let o=0;o<16;o++)p(t,fx(500+o%5,{sq:.8,rough:.02}),[(s()-.5)*r*.85,i-.04+s()*.08,(s()-.5)*a*.8],n,e,o)};wx(t,-8,0,-18.4,.3,.9,.42,.62,wC,`#d59a58`,O(`#a8bc5c`,.15)),wx(t,-7.1,0,-19.1,-.2,.9,.42,.62,wC,`#d59a58`,O(CC,.09)),wx(t,-7.75,.44,-18.75,.1,.9,.4,.62,`#d59a58`,wC,O(`#e9b23a`,.1)),e.block(-7.6,-18.75,1.7,1.4),t.geo(K(.9,.5,.7,.04),[-14.6,.25,-20.4],hC,wC);for(let e=0;e<3;e++)t.box([-14.6,.1+e*.16,-20.04],[.92,.1,.03],`#d59a58`);e.block(-14.6,-20.4,1,.8),o(e,-14.6,.5,-20.3,r);for(let[n,r,i]of[[-14.4,-15.6,1],[-13.7,-15,.85],[-13.4,-15.9,.9]])Tx(t,n,0,r,i,`#e6cfa4`,EC,{ry:n}),e.block(n,r,.6,.6);e.sign(-14.4,.3,-15.29,0,.36,.2,null,[[`SALT`,G.hand,.9,yC,`700`]]);for(let e=0;e<4;e++)t.tor([-10.6,.05+e*.07,-16.3],.32-e%2*.03,`#cda46a`,{t:.14,r:[mC/2,0,0],d:.32});for(let e of[-1,1])t.line([-9.75+e*.22,0,-27.6],[-9.75+e*.2,2.7,-28.06],.035,TC);for(let e=0;e<8;e++)t.line([-9.97,.25+e*.31,-27.64-e*.052],[-9.53,.25+e*.31,-27.64-e*.052],.025,wC);for(let e of[-8.55,-8.35,-5.45]){t.line([e,2.6,u+.92],[e,1.5,u+.95],.015,TC);for(let n=0;n<13;n++)t.geo(J([[0,0],[.05,.005],[.06,.04],[.02,.085],[0,.11]],10),[e+Math.cos(n*2.2)*.05,1.45+n*.085,u+.99+Math.sin(n*2.2)*.03],hC,n%4?EC:tw)}for(let e=0;e<44;e++){let n=.02+s()**3*.12;p(t,fx(600+e%9,{sq:.7}),[l+.6+s()*15,n*.3,u+3.4+s()*11.6],[n,n*.7,n*.9],c([_C,vC,`#c9bba0`]),e)}t.at(-11.3,0,-17.9,.12,()=>{t.geo(K(3.4,.09,.95,.03,2),[0,.8,0],hC,wC);for(let e of[-1.35,1.35])t.line([e-.22,0,-.36],[e+.1,.78,.3],.04,TC),t.line([e-.22,0,.36],[e+.1,.78,-.3],.04,TC);for(let e=0;e<9;e++)v(-1.45+e%5*.3,.845,-.2+(e/5|0)*.32,1.05,_[e],e%3?EC:xC);t.geo(J([[0,0],[.2,0],[.33,.15],[.35,.17],[.31,.17],[.18,.03],[0,.03]],22),[.45,.845,.05],hC,nw),t.geo(K(.6,.04,.4,.012,1),[1.2,.865,.02],hC,`#d59a58`);for(let e=0;e<5;e++)p(t,fx(500+e,{sq:.8,rough:.02}),[1.05+e%3*.13,.94,-.05+e%2*.15],.075,`#a8bc5c`,e);t.box([1.38,.895,.08],[.05,.012,.34],xC)}),e.block(-11.3,-17.9,3.5,1.1,.12);for(let[e,n]of[[-14.2,-18.6],[-7.4,-22.4]])t.line([e,5,n],[e,2.75,n],.02,yC),t.geo(J([[0,0],[.16,.02],[.2,.16],[.16,.3],[.07,.36],[.05,.42],[0,.42]],18),[e,2.4,n],hC,bC,{em:.4});e.sign(-9,2.7,-13.24,mC,2,.32,TC,[[`back to the Line`,G.hand,.8,`#f7ecd2`,`700`]]),e.hot(`door-line-l`,`Back to the Line`,[-9,1.4,-13],[2.2,2.8,.5],()=>r.go(`line`),{mark:!1,door:`line`}),e.lights.push([-11,2.6,-24,.05])},office:function(e,t,n,r,i,{hall:a,shaker:o,kit:s}){let c=eb(1929),l=e=>e[Math.floor(c()*e.length)],[u,d,f,p]=e.rect,m=3.9,h=(u+f)/2,g=(d+p)/2;for(let e=0;e<25;e++){let t=d+.2+e*.4,r=u;for(;r<f;){let i=Math.min(f-r,2.2+c()*2.4);n.box([r+i/2,-.05,t],[i,.1,.4],(e+(r*3|0))%5?o5:`#c67f33`),r+=i}}n.box([h,4,g],[f-u,.2,p-d],p5);let _=(e,t,r,i,a,o)=>n.box([e,t,r],[i,a,o],a5);_(-18.65,m/2,d-.1,10.7,m,.2),_(-10.7,m/2,d-.1,.4,m,.2),_(-12,3.25,d-.1,2.2,1.3,.2),_(h,m/2,p+.1,f-u,m,.2),_(f+.1,m/2,g,.2,m,p-d),a(n,`office`,{wall:a5,floor:o5,floorPat:0,ceil:p5});for(let e=0;e<7;e++){let n=6.7+e*.8;for(let r of[-1,1])t.box([-12+r*1.15,1.45,n],[.08,2.9,.12],[f5,p5][e%2]);t.box([-12,2.82,n],[2.4,.12,.12],[f5,p5][e%2])}for(let[e,t,r,i]of[[-18.65,d+.03,10.7,.06],[h,p-.03,f-u,.06],[f-.03,g,.06,p-d]])n.box([e,.12,t],[r,.24,i],p5),n.box([e,3.35,t],[r,.09,i],p5);_(u-.1,m/2,12.5,.2,m,1),_(u-.1,m/2,20,.2,m,4),_(u-.1,.32,15.5,.2,.64,5),n.box([u-.1,3.75,15.5],[.2,.3,5],a5),n.box([u+.08,.68,15.5],[.44,.07,5.2],p5);for(let e=0;e<=6;e++)n.box([u-.08,2.15,13+e*5/6],[.1,3,e%3?.05:.1],p5);for(let e of[1.55,2.6])n.box([u-.08,e,15.5],[.08,.05,5],p5);let v=new fb(e.idx);v.box([-25.4,-.3,17],[2.6,.5,10.4],`#e9dfb4`);for(let e=0;e<9;e++)v.box([-25.4,-.045,12.4+e*1.15],[2.6,.012,.03],`#cbbf95`);v.box([-26.75,-.25,17],[.3,.7,10.4],h5),v.box([-29.6,-.85,17],[5.6,.5,10.4],u5);for(let e=0;e<22;e++)v.box([-27.6-c()*4.4,-.595,12.2+c()*9.6],[.06,.012,.5+c()*.9],p5);for(let[e,t]of[[-25.9,13.2],[-25.9,20.6]])v.line([e,0,t],[e,2.7,t],.045,l5),v.geo(J([[0,0],[.1,.02],[.17,.3],[.2,.32],[0,.46]],14),[e,2.7,t],Y,m5);for(let e of[14.6,16.6,18.6])v.geo(J([[0,0],[.09,0],[.07,.34],[.11,.38],[.11,.46],[0,.5]],12),[-26.75,.1,e],Y,i5);let y=new fb(e.idx),b=e=>[[-2.1*e,0],[-1.6*e,.62*e],[.9*e,.7*e],[2.3*e,0],[.9*e,-.7*e],[-1.6*e,-.62*e]];y.geo(q(b(1),.42,.05),[0,.1,0],Y,f5,{r:[-n5/2,0,0]}),y.geo(q(b(.86),.03,0),[0,.34,0],Y,o5,{r:[-n5/2,0,0]}),y.geo(K(1.5,.6,.9,.08,2),[-.55,.62,0],Y,p5),y.geo(K(1.7,.08,1.05,.03,1),[-.55,.95,0],Y,d5);for(let e of[-1,1])for(let t=0;t<3;t++)y.box([-1+t*.45,.66,e*.455],[.28,.26,.02],d5);for(let e=0;e<3;e++)wx(y,.65+e%2*.5,.36,-.2+(e/2|0)*.42,.1*e,.42,.26,.36,s5,o5,(e,t,n)=>{for(let r=0;r<7;r++)y.sph([(c()-.5)*e*.8,t,(c()-.5)*n*.7],.07,l([f5,c5,m5]),{n:7})});let x=y.mesh();x.matrixAutoUpdate=!0,e.add(x,-28.2,-.62,16.4,n5/2+.06),e.ticks.push(e=>{x.position.y=-.62+Math.sin(e*.9)*.035,x.rotation.x=Math.sin(e*.7)*.02}),e.g.add(v.mesh(!1)),t.at(-20.4,0,16.9,n5/2,()=>{t.geo(q([[-1.5,-.6],[1,-.6],[1.45,-.35],[1.55,.1],[1.3,.55],[.8,.7],[-.4,.5],[-1.5,.62]],.07,.02),[0,.86,0],Y,f5,{r:[n5/2,0,0]});let e=[[1.36,-.3],[1.45,.1],[1.22,.48],[.78,.6],[-.4,.4],[-1.42,.52]];for(let n=0;n+1<e.length;n++){let[r,i]=[e[n],e[n+1]],a=Math.hypot(i[0]-r[0],i[1]-r[1]),o=-Math.atan2(i[1]-r[1],i[0]-r[0]);t.box([(r[0]+i[0])/2,.42,(r[1]+i[1])/2],[a+.03,.8,.05],p5,{r:[0,o,0]}),t.box([(r[0]+i[0])/2,.06,(r[1]+i[1])/2],[a+.05,.12,.07],d5,{r:[0,o,0]})}for(let e of[-1,1])t.box([.35+e*.2,.905,.05],[.39,.03,.52],p5,{r:[0,0,e*-.05]});t.box([.35,.885,.05],[.84,.012,.56],d5);for(let e=0;e<6;e++)for(let n of[-.2,.2])t.box([.35+n,.927,-.13+e*.07],[.27,.004,.01],e%3?u5:i5);t.geo(J([[0,0],[.1,0],[.1,.015],[.085,.02],[.07,.06],[0,.08]],20),[-.25,.88,.3],Y,m5),t.sph([-.25,.97,.3],.014,i5,{n:8}),t.geo(q([[-.24,0],[.26,0],[.26,.05],[.02,.13],[-.04,.3],[-.24,.3]],.46,.02),[-.95,.88,-.02],Y,c5,{r:[0,-n5/2,0]}),t.box([-.95,1.24,-.2],[.4,.13,.05],p5),t.box([-.95,1.24,-.17],[.3,.07,.01],i5);for(let e=0;e<3;e++)for(let n=0;n<5;n++)t.cyl([-1.07+n*.06,.955+e*.03,.18-e*.055],.021,.02,n>3?f5:p5,{n:8});t.geo(J([[0,0],[.15,0],[.15,.03],[0,.04]],20),[1.15,.87,-.15],Y,c5),t.geo(dx([[1.15,.88,-.15],[1.2,1.28,-.2],[.95,1.5,-.1]],.014,7),[0,0,0],Y,i5),t.geo(J([[.03,.16],[.17,.02],[.17,0],[0,.05]],20),[.9,1.41,-.08],Y,c5,{r:[.2,0,.35]}),t.geo(q([[-.13,0],[.13,0],[.08,.1],[-.08,.1]],.18,.02),[-.4,.88,-.3],Y,i5),t.geo(dx([[-.58,1.03,-.3],[-.5,1.06,-.3],[-.3,1.06,-.3],[-.22,1.03,-.3]],.03,8),[0,0,0],Y,i5),s.chai(t,.85,.88,.34)}),e.block(-20.4,16.9,3.1,1.4,n5/2),e.sign(-19.8,.5,16.68,n5/2-.165,1.1,.3,null,[[`RECEPTION`,G.disp,.8,f5]]);let S=(n,r,i,a)=>{t.at(n,0,r,i,()=>{for(let e of[-1,1])t.geo(dx([[e*.26,.95,-.3],[e*.26,.5,-.26],[e*.26,.46,.2],[e*.26,.42,.26],[e*.26,.04,.24],[e*.26,.02,.2],[e*.26,.02,-.3]],.016,7),[0,0,0],Y,i5);t.line([-.26,.02,-.3],[.26,.02,-.3],.016,i5),t.geo(K(.52,.05,.48,.02,2),[0,.49,0],Y,a),t.geo(K(.52,.34,.04,.02,2),[0,.82,-.29],Y,a,{r:[-.08,0,0]})}),e.block(n,r,.55,.6)};S(-14,19,.5,u5),S(-16.2,19.2,-.5,u5),t.at(-22,0,16.6,n5/2,()=>{t.geo(K(.62,.12,.6,.05,2),[0,.5,0],Y,c5),t.geo(q([[-.3,0],[.3,0],[.26,.66],[0,.76],[-.26,.66]],.08,.03),[0,.62,-.3],Y,c5),t.cyl([0,.26,0],.04,.44,i5);for(let e=0;e<5;e++)t.line([0,.1,0],[Math.cos(e*1.257)*.3,.04,Math.sin(e*1.257)*.3],.02,i5)}),e.block(-22,16.6,.7,.7),e.hot(`about2`,`The short version`,[-20.3,1,16.6],[1.2,.5,1.6],()=>r.open(`about`),{my:1.75}),o(e,-20.2,.9,18.15,r),n.box([-12,.004,12.05],[2.4,.014,.34],s5);let C=(e,t,r,i,a)=>n.cyl([e,a,t],r,.012,i,{n:44});n.box([-17.3,.008,16.9],[4.2,.012,3.8],d5),n.box([-17.3,.014,16.9],[3.9,.012,3.5],p5),C(-17.9,16.4,1.1,f5,.022),C(-17.9,16.4,.7,m5,.03),n.box([-16.2,.022,17.3],[.5,.012,3.1],c5),n.box([-16.9,.03,18.1],[2.6,.012,.3],i5);let w=[[`xiaeste`,`2022 to 24`,l5],[`xhuemn`,`2025`,s5],[`xveri`,`Feb 2026`,d5],[`xkh`,`Feb 2026`,i5],[`xbs`,`Mar 2026`,f5]];e.sign(-19.6,3.03,12.05,0,5.2,.5,f5,[[`PREVIOUS KITCHENS`,G.disp,.85,p5]]),t.box([-19.6,1.9,12.03],[7.5,1.78,.05],d5),w.forEach(([n,r,i],a)=>{let o=-22.5+a*1.45,s=E8[n];t.box([o,1.9,12.08],[1.26,1.58,.05],i),e.sign(o,1.9,12.115,0,1.2,1.52,p5,[[r,G.mono,.13,i,`700`],[s.name,G.disp,.24,i5],[s.role.split(`,`)[0],G.body,.12,i5,`700`],[s.dates.includes(`now`)?`still on shift`:`clocked out`,G.hand,.14,i,`700`]],{border:i,res:320}),e.work(n,[o,1.9,12.25],[1.25,1.6,.3],{my:1.12,mz:12.36})}),t.box([-19.6,.47,12.25],[7.4,.94,.4],p5),t.box([-19.6,.96,12.26],[7.5,.05,.46],f5);for(let e=0;e<2;e++)for(let n=0;n<14;n++){let r=-23+n*.523,i=.26+e*.42;t.box([r,i,12.44],[.46,.36,.03],d5);let a=c();if(a<.4)t.cyl([r,i+.08,12.47],.022,.02,m5,{r:[n5/2,0,0],n:10}),t.box([r,i-.04,12.47],[.03,.16,.015],m5),t.box([r+.02,i-.1,12.475],[.05,.03,.015],m5);else if(a<.7)for(let e=0;e<3;e++)t.box([r-.1+e*.09,i-.04,12.465+e*.008],[.13,.24,.01],l([p5,f5,m5]),{r:[0,0,(c()-.5)*.3]});else for(let e=0;e<4;e++)t.box([r-.15+e*.09,i-.05,12.47],[.075,.22+c()*.06,.03],l([f5,c5,m5,p5,u5]))}for(let e=0;e<9;e++)t.geo(J([[0,0],[.09,0],[.012,.02],[.012,.13],[.07,.19],[.075,.26],[.06,.31]],16),[-17.6+e%5*.22,.985,12.18+(e/5|0)*.16],Y,p5);e.block(-19.6,12.25,7.5,.6),t.at(-14.5,0,12.5,0,()=>{t.box([0,.42,0],[1.9,.84,.7],f5);for(let e of[-.47,.47])t.box([e,.44,.36],[.86,.7,.02],s5),t.sph([e*.3,.5,.38],.025,p5,{n:8});t.box([0,.9,0],[1.96,.1,.76],p5),t.box([0,1.36,-.02],[1.8,.8,.6],`#a9d3ea`),t.box([0,1,.29],[1.78,.1,.02],m5);for(let[e,n]of[[-.9,1.36],[.9,1.36]])t.box([e,n,.29],[.05,.86,.06],i5);t.box([0,1.8,0],[1.9,.1,.7],i5);for(let e=0;e<7;e++)t.cyl([-.72+e%3*.07,1.12+e*.09,.29],.022+e%2*.012,.012,p5,{r:[n5/2,0,0],n:12});for(let e=0;e<4;e++)t.geo(dx([[.55+e*.08,1.02,.29],[.5+e*.09,1.2,.3],[.6+e*.06,1.36+e*.04,.29]],.018,5),[0,0,0],Y,c5);t.at(-.05,1.17,.31,0,()=>{t.geo(q([[-.36,-.03],[-.3,.06],[-.1,.1],[.14,.1],[.24,.03],[.22,-.05],[0,-.08],[-.2,-.07]],.05,.01),[0,0,0],Y,r5);for(let e=0;e<4;e++)t.box([-.3+e*.08,.02,.035],[.012,.13,.01],i5);for(let e of[-1,1])t.geo(dx([[.18,.02,.01],[.32,.05+e*.08,.01],[.42,.1+e*.1,.01]],.02,6),[0,0,0],Y,r5),t.geo(q([[-.02,-.05],[.1,-.06],[.2,0],[.11,-.005],[.19,.06],[.06,.08],[-.03,.04]],.04,.008),[.44,.12+e*.1,.01],Y,r5),t.geo(dx([[.23,.04,.02],[.4,.3+e*.03,.02],[.62,.34+e*.1,.02]],.006,5),[0,0,0],Y,i5);for(let e=0;e<4;e++)t.line([-.1+e*.08,-.06,.02],[-.14+e*.09,-.16,.02],.01,r5);t.sph([.2,.07,.03],.018,i5,{n:8})});for(let[e,n,r]of[[-.5,1.55,m5],[.35,1.62,p5],[.1,1.5,m5]])t.geo(q([[-.1,.05],[-.05,0],[-.1,-.05],[0,-.045],[.08,0],[0,.045]],.015,0),[e,n,.3],Y,r)}),e.block(-14.5,12.5,2,.9),e.sign(-14.5,2.6,12.05,0,1.7,.95,p5,[[`VISITORS`,G.disp,.3,d5],[`Recruiters: sit`,G.hand,.2,i5],[`Clients: also sit`,G.hand,.2,i5],[`Lobster: staff`,G.hand,.2,i5]],{border:i5}),t.box([u+.05,2.5,19.9],[.06,1.36,2.1],s5),e.sign(u+.09,2.5,19.9,n5/2,1.9,1.16,p5,[[`Manipal University Jaipur`,G.body,.14,i5,`700`],[`B.Tech (Hons.)`,G.disp,.3,f5],[`Computer Science and Engineering`,G.body,.12,i5,`400`],[`2022 to 2026`,G.mono,.11,i5]],{border:m5}),e.work(`edu`,[u+.3,2.5,19.9],[.4,1.4,2.1],{mx:u+.3,my:2.5,mz:18.62});let T=u+.45;for(let e=0;e<4;e++){let n=18.8+e*.74,r=[c5,u5,f5,m5][e];t.geo(K(.8,1.3,.7,.03,1),[T,.65,n],Y,r);for(let e=0;e<3;e++)t.geo(K(.04,.36,.6,.015,1),[T+.41,.24+e*.41,n],Y,r),t.box([T+.44,.32+e*.41,n],[.02,.08,.22],p5),t.geo(dx([[T+.43,.18+e*.41,n-.08],[T+.47,.18+e*.41,n-.06],[T+.47,.18+e*.41,n+.06],[T+.43,.18+e*.41,n+.08]],.01,6),[0,0,0],Y,i5)}e.block(T,19.9,.95,3.1),e.sign(T+.1,1.55,19.9,n5/2,2.2,.4,p5,[[`SKILLS, A to Z`,G.body,.9,i5,`700`]]),e.work(`skills`,[T+.1,.8,19.9],[.9,1.5,2.9],{mx:T+.7,my:1.95});let E=[[-13.6,14.5],[-15.1,14.9],[-16.6,15.1],[-18.1,15]];E.forEach(([n,r],i)=>{if(t.geo(J([[0,0],[.17,0],[.17,.03],[.025,.06],[.025,.9],[.05,.93],[.05,.97],[0,1]],18),[n,0,r],Y,m5),e.block(n,r,.3,.3),i){let[e,a]=E[i-1];t.geo(dx([[e,.88,a],[(e+n)/2,.62,(a+r)/2],[n,.88,r]],.028,8),[0,0,0],Y,r5)}}),t.line([-13,0,15.3],[-13,1.05,15.3],.025,i5),t.geo(J([[0,0],[.2,0],[.2,.03],[0,.05]],20),[-13,0,15.3],Y,i5),e.sign(-13,1.35,15.33,.7,.72,.8,l5,[[`PLEASE`,G.body,.2,p5,`700`],[`WAIT`,G.disp,.38,m5],[`or hire me`,G.hand,.2,p5]],{border:p5,double:!0}),e.block(-13,15.3,.4,.4),t.geo(J([[0,0],[.3,0],[.3,.03],[.04,.06],[.04,.5],[.5,.52],[.5,.56],[0,.56]],28),[-15.1,0,18.6],Y,m5);for(let e=0;e<3;e++)t.at(-15.3+e*.2,.57,18.45+e%2*.22,.3+e*.8,()=>{t.box([0,.01,0],[.22,.02,.32],[f5,d5,l5][e]),t.box([0,.022,-.05],[.12,.004,.05],p5)});e.block(-15.1,18.6,1,1),gb(t,`cat`,-14,.52,18.95,.5,.85),n.cyl([-15.1,.008,18.7],2,.012,c5,{n:48}),n.cyl([-15.1,.014,18.7],1.8,.012,p5,{n:48}),n.cyl([-15.1,.02,18.7],1.3,.012,a5,{n:48}),t.at(-11.6,0,19.6,0,()=>{t.geo(J([[0,0],[.24,0],[.24,.04],[.03,.07],[.03,1.85],[0,1.9]],16),[0,0,0],Y,s5);for(let e=0;e<4;e++){let n=e*1.57+.4,r=[d5,f5,i5,m5][e],i=Math.cos(n)*.2,a=Math.sin(n)*.2;t.line([0,1.7,0],[i*1.2,1.78,a*1.2],.015,s5),t.geo(q([[-.2,-.95],[.2,-.95],[.15,-.1],[.05,0],[-.05,0],[-.15,-.1]],.1,.03),[i,1.7,a],Y,r,{r:[0,n5/2-n,0]})}t.geo(J([[0,.16],[.1,.15],[.12,.03],[.2,.02],[.2,0],[0,0]],18),[.06,1.9,0],Y,i5)}),e.block(-11.6,19.6,.6,.6),t.geo(J([[0,0],[.15,0],[.17,.5],[.15,.5],[.14,.04],[0,.04]],18),[-11.3,0,17.8],Y,u5),[f5,c5,m5].forEach((e,n)=>t.geo(J([[0,0],[.03,.05],[.045,.5],[.012,.55],[.012,.8],[0,.8]],10),[-11.36+n*.07,.05,17.76+n%2*.08],Y,e,{r:[(n-1)*.12,0,(n-1)*-.12]})),e.block(-11.3,17.8,.4,.4),t.at(-18.6,0,20.4,.3,()=>{for(let e of[.3,.86]){t.geo(K(1.3,.05,.7,.02,1),[0,e,0],Y,e>.5?o5:s5);for(let n of[-1,1])t.geo(dx([[-.62,e+.1,n*.33],[.62,e+.1,n*.33]],.012,6),[0,0,0],Y,m5)}for(let e of[-.58,.58])for(let n of[-.3,.3])t.line([e,.08,n],[e,.98,n],.018,m5),t.geo(J([[0,-.02],[.09,-.02],[.09,.02],[0,.02]],16),[e,.09,n],Y,i5,{r:[n5/2,0,0]});let e=J([[.21,0],[.22,.04],[.17,.17],[.05,.24],[.03,.24],[.035,.29],[0,.3]],24);t.geo(e,[-.35,.89,0],Y,u5),t.geo(J([[0,0],[.16,0],[.16,.13],[0,.13]],22),[.12,.89,-.05],Y,m5),t.geo(J([[0,0],[.12,0],[.12,.08],[0,.08]],22),[.44,.89,.08],Y,p5),t.geo(q([[0,0],[.24,.07],[.24,-.07]],.1,.01),[.14,.94,.2],Y,f5,{r:[n5/2,0,0]});for(let e=0;e<4;e++)t.geo(J([[0,0],[.045,0],[.045,.2],[.018,.27],[.018,.35],[0,.35]],14),[-.4+e*.24,.33,0],Y,[l5,i5,f5,l5][e])}),e.block(-18.6,20.4,1.4,.8,.3);for(let[n,r]of[[-23.2,17.7],[-11.4,21.4],[-20.9,21.4]]){t.geo(J([[0,0],[.22,0],[.3,.44],[.33,.44],[.33,.5],[0,.46]],20),[n,0,r],Y,f5);for(let e=0;e<8;e++){let i=e*.785+.2,a=.55+e%3*.16;t.geo(dx([[n,.45,r],[n+Math.cos(i)*a*.4,.95+e%3*.2,r+Math.sin(i)*a*.4],[n+Math.cos(i)*a*.85,1.12+e%3*.22,r+Math.sin(i)*a*.85]],.014,5),[0,0,0],Y,l5),t.geo(q([[-.32,0],[-.12,.11],[.1,.12],[.34,0],[.1,-.12],[-.12,-.11]],.012,0),[n+Math.cos(i)*a,1.12+e%3*.22,r+Math.sin(i)*a],Y,e%2?c5:`#7fb45a`,{r:[n5/2-.5,0,-i]})}e.block(n,r,.7,.7)}e.sign(-12,2.95,12.03,0,2,.38,p5,[[`back to the Line`,G.hand,.85,f5,`700`]]),e.hot(`door-line-o`,`Back to the Line`,[-12,1.4,12],[2.2,2.8,.5],()=>r.go(`line`),{mark:!1,door:`line`})},cinema:function(e,t,n,r,i,{hall:a,shaker:o,doorSign:s,kit:c}){let l=eb(909),u=e=>e[Math.floor(l()*e.length)],d=4.4;c.shell(n,e.rect,d,{wall:`#2a1a6a`,dado:eS,dadoPat:0,floor:`#4a2a86`,floorPat:3,ceil:`#141060`,trim:g9,doors:[[`w`,0,2.2,2.6],[`n`,28,2.2,2.6]]}),a(n,`cinema`,{wall:`#1a1640`,floor:_9,floorPat:3,ceil:g9});for(let e of[-1.16,1.16])for(let n=0;n<12;n++){let r=14.4+n*.56;t.box([r,1.55,e],[.46,.7,.04],[w9,E9,`#4ad0ff`,C9][n%4],{em:.55});for(let n of[1.02,2.08])t.box([r,n,e],[.14,.1,.04],C9,{em:.3})}let f=[`#c8641a`,`#e8a020`,`#1f8a4c`,`#5a1a7a`,`#a81a2a`,`#2a4ad8`,`#e8d8b0`,`#3a1a12`,`#18a0a8`,`#e85a8a`,`#d8e8f0`],p=[C9,w9,_9,g9,`#ffd9b0`,`#4ad0ff`,C9],m=[g9,_9,w9,T9,C9],h=(e,n,r,i,a=1,o=.098)=>{for(let s=e;s<n;s+=o*a*(.92+l()*.22)){let e=Math.floor(l()*7);bx(t,s,r,i+(l()-.5)*.035,e,u(f),l()<.86?u(p):null,u(m),a*(.94+l()*.14)),(e===2||e===4)&&(s+=.035*a)}},g=(e,n,r,i,a)=>{t.box([(e+n)/2,r-.02,i],[n-e,.035,a],tS),t.box([(e+n)/2,r-.022,i+a/2+.004],[n-e,.022,.008],w9,{em:.75})};t.at(34.9,0,0,-m9/2,()=>{t.box([0,1.95,.02],[11.4,3.3,.05],`#3a1a5a`),t.box([0,.52,.34],[11.2,1,.66],eS),t.box([0,1.05,.36],[11.3,.07,.76],tS),t.box([0,1.015,.75],[11.3,.02,.012],w9);for(let e=0;e<9;e++){let n=-4.9+e*1.22;t.geo(K(1.08,.82,.04,.03,2),[n,.5,.68],h9,e%2?`#12244a`:`#0e1c3c`),t.box([n+.44,.5,.72],[.03,.4,.03],T9);for(let e=0;e<6;e++)bx(t,n-.38+e*.14,.16,.58,5,e%2?`#1f8a4c`:`#a85a1a`,C9,w9,1);for(let e=0;e<6;e++)bx(t,n-.38+e*.14,.55,.58,5,e%3?`#c8641a`:`#2a4ad8`,w9,_9,1)}for(let e=0;e<3;e++)for(let n=0;n<2;n++){let r=-2.3+e*2.3,i=1.25+n*.9;t.box([r,i+.43,.06],[2.12,.86,.03],e+n&1?`#a89ac8`:S9),t.box([r-.55,i+.44,.08],[.62,.74,.01],`#e8def4`,{em:.22});for(let e of[-1,1])t.geo(q([[0,0],[.42,0],[.42,.86],[0,.86]],.03,0),[r+e*1.08,i,.08],h9,x9,{r:[0,-m9/2,0]});t.box([r,i-.03,.3],[2.26,.06,.5],tS),t.geo(K(2.26,.15,.05,.02,1),[r,i-.035,.56],h9,`#d8cfe6`),t.box([r,i+.845,.5],[2.1,.03,.03],`#fff6d8`,{em:1})}for(let e of[-3.5,-1.15,1.15,3.5])t.geo(K(.13,2.1,.2,.03,2),[e,2.06,.5],h9,tS),t.geo(J([[0,0],[.09,0],[.09,.03],[.04,.06],[.07,.12],[.07,.16],[0,.2]],16),[e,3.1,.5],h9,w9);for(let[e,t]of[[-5.6,-3.64],[3.64,5.6]])for(let n=0;n<4;n++){let r=1.12+n*.49;(e>0||n<2)&&(g(e,t,r,.3,.42),h(e+.08,t-.05,r,.2,1.06),h(e+.12,t-.05,r,.4,1,.12))}t.geo(K(7.3,.1,.62,.03,2),[0,3.1,.3],h9,tS),t.geo(q([[-3.5,0],[3.5,0],[3.5,.62],[2.6,.74],[1.4,.92],[0,1],[-1.4,.92],[-2.6,.74],[-3.5,.62]],.12,.02),[0,3.14,.3],h9,_9),t.geo(q([[-3.36,.07],[3.36,.07],[3.36,.55],[2.55,.66],[1.36,.84],[0,.91],[-1.36,.84],[-2.55,.66],[-3.36,.55]],.02,0),[0,3.14,.38],h9,g9);for(let e=0;e<40;e++){let n=e/39*2-1,r=3.75+.355*(1-Math.abs(n)**1.4);t.sph([n*3.43,r-.02,.39],.038,e%2?w9:C9,{em:1,n:8})}h(-3.3,-2,3.15,.1,.9);for(let[e,n]of[[-1.72,_9],[3.1,`#c81f1a`],[.62,`#c81f1a`]])for(let r=0;r<6;r++){let r=.08+l()*.3,i=e+(l()-.5)*.42,a=1.06+(e>1?1.03:.14);t.box([i,a-r/2,.592],[.028,r,.01],n),t.sph([i,a-r,.592],[.024,.04,.01],n,{n:8})}}),e.block(34.5,0,1.2,11.6),t.at(32.35,0,0,-m9/2,()=>{t.box([0,.52,0],[9.6,1,.5],eS),t.geo(K(9.9,.09,.84,.035,3),[0,1.07,.04],h9,`#c84a20`),t.geo(K(9.92,.1,.14,.05,3),[0,1.06,.46],h9,_9);for(let e=0;e<16;e++)t.geo(K(.56,.66,.08,.035,3),[-4.5+e*.6,.56,.27],h9,e%2?_9:`#b8241a`),t.sph([-4.5+e*.6,.56,.32],.022,w9,{n:8});t.geo(dx([[-4.9,.2,.5],[0,.2,.52],[4.9,.2,.5]],.03,10),[0,0,0],h9,w9);for(let e=0;e<6;e++)t.line([-4.5+e*1.8,.2,.5],[-4.5+e*1.8,.1,.25],.02,w9);t.at(-3.9,1.11,-.05,0,()=>{for(let e of[-.28,.28])t.geo(J([[0,0],[.08,0],[.055,.04],[.05,.34],[0,.34]],18),[e,0,0],h9,T9);t.geo(K(.8,.13,.13,.06,4),[0,.38,0],h9,T9);for(let e=0;e<4;e++){let n=[_9,w9,nS,E9][e];t.geo(dx([[-.3+e*.2,.38,.06],[-.3+e*.2,.36,.15],[-.3+e*.2,.28,.16]],.014,8),[0,0,0],h9,w9),t.geo(J([[.012,0],[.03,.05],[.036,.2],[.02,.24],[0,.25]],14),[-.3+e*.2,.44,.07],h9,n)}t.box([0,.01,.14],[.8,.02,.24],`#4a4458`)});for(let e=0;e<3;e++)Sx(t,`pint`,-3.25+e*.13,1.115,.1+e%2*.1,`#ffb020`,1.15),t.sph([-3.25+e*.13,1.285,.1+e%2*.1],[.045,.025,.045],C9,{n:12});for(let[e,n,r,i]of[[-2.35,`martini`,`#ff7aa8`,_9],[-1,`rocks`,`#e8881a`,v9],[-.86,`rocks`,`#c8641a`,w9],[.42,`wine`,`#a81a2a`,null],[1.75,`martini`,`#8ae0a0`,nS],[3,`pint`,`#3a9be8`,w9],[4.35,`wine`,`#ffd060`,null]])Sx(t,n,e,1.115,.22,r,1.25),i&&t.sph([e+.03,1.115+(n===`martini`||n===`pint`?.2:.12),.22],.02,i,{n:8});t.geo(J([[0,0],[.045,0],[.06,.17],[.05,.2],[.04,.24],[.026,.26],[.026,.3],[0,.305]],22),[-1.55,1.115,-.12],h9,T9),t.geo(K(.5,.035,.3,.01,1),[2.4,1.13,.02],h9,`#d89a50`);for(let e=0;e<6;e++)t.geo(J([[0,0],[.034,.008],[.04,.035],[.03,.062],[0,.075]],12),[2.24+e%3*.085,1.145,-.02+(e/3|0)*.09],h9,e%2?w9:nS);t.box([2.56,1.155,.02],[.03,.012,.2],T9),t.geo(J([[0,0],[.17,0],[.21,.19],[.22,.2],[.2,.2],[.16,.02],[0,.02]],24),[-.2,1.115,-.1],h9,T9);for(let e=0;e<14;e++)t.box([-.2+(l()-.5)*.24,1.27+l()*.07,-.1+(l()-.5)*.24],[.06,.06,.06],rS,{r:[l(),l(),l()]});bx(t,-.16,1.2,-.12,0,`#1f5a34`,w9,w9,1.05),t.geo(J([[0,0],[.09,0],[.1,.035],[.085,.035],[.075,.01],[0,.01]],20),[1.1,1.115,.28],h9,_9),c.butts(t,1.1,.28,6,.05,1.13),t.geo(K(.06,.09,.022,.004,1),[1.28,1.16,.28],h9,C9,{r:[0,.3,0]});for(let e=0;e<7;e++)t.box([3.62+e*.012,1.118+e*.003,.22],[.12,.003,.18],C9,{r:[0,e*.09,0]})}),e.block(32.35,0,.95,9.9);for(let n of[-3.6,-2.5,-1.4,1.4,2.5,3.6])Cx(t,31.35,n,_9,T9,.76),e.block(31.35,n,.4,.4);let _={binge:()=>{bx(t,0,0,0,1,`#8a1fd0`,C9,C9,2.15),t.box([0,.3,.108],[.13,.05,.006],v9),Sx(t,`rocks`,.26,0,.1,`#b050f0`,1.7)},hotel:()=>{Sx(t,`martini`,0,0,.02,`#3ac8b8`,3.6),t.geo(J([[0,0],[.05,.01],[.06,.05],[0,.1]],14),[.05,.53,.02],h9,_9),t.line([-.12,.66,.02],[.2,.5,.02],.008,C9),t.geo(q([[-.13,0],[.13,0],[.09,.035],[0,.09],[-.09,.035]],.1,0),[-.13,.62,.02],h9,E9,{r:[0,.3,.5]})},egos:()=>{for(let e of[-1,1])t.at(e*.14,0,0,e*.16,()=>bx(t,0,0,0,4,e>0?y9:v9,C9,e>0?v9:y9,2.4))},templar:()=>{t.geo(J([[0,0],[.16,0],[.16,.02],[.04,.07],[.035,.22],[.06,.25],[.035,.28],[.17,.4],[.2,.62],[.18,.62],[.15,.42],[0,.4]],26),[0,0,0],h9,w9),t.geo(J([[.19,.5],[.197,.56]],26),[0,0,0],h9,C9),t.box([0,.49,.19],[.045,.16,.015],_9),t.box([0,.51,.192],[.13,.045,.015],_9),t.sph([0,.6,0],[.175,.02,.175],`#a81a2a`,{n:18})},tooty:()=>{t.geo(J([[0,0],[.13,0],[.13,.02],[.04,.06],[.05,.1],[.12,.2],[.17,.5],[.18,.5],[0,.5]],24),[0,0,0],h9,E9);for(let[e,n,r,i,a]of[[-.07,.55,.03,.1,C9],[.08,.55,.02,.1,w9],[0,.65,0,.1,C9]])t.sph([e,n,r],i,a,{n:14});t.sph([0,.76,.02],.04,_9,{n:10}),t.line([.08,.5,-.02],[.2,.86,-.04],.014,_9)},leftright:()=>{for(let e of[-1,1])t.geo(J([[0,0],[.085,0],[.12,.34],[.11,.34],[0,.3]],20),[e*.16,0,.04],h9,e>0?w9:b9),t.geo(q([[e*.07,0],[e*-.05,.075],[e*-.05,-.075]],.02,0),[e*.16,.17,.165],h9,C9),t.box([e*.1,.17,.165],[.09,.045,.015],C9);t.box([0,.46,-.02],[.62,.03,.16],tS)}},v={binge:`ビンジ`,hotel:`ホテル`,egos:`エゴ`,templar:`テンプル`,tooty:`トゥーティ`,leftright:`ミギヒダリ`};for(let[n,i,a]of[[`binge`,0,1],[`hotel`,1,1],[`egos`,2,1],[`templar`,0,0],[`tooty`,1,0],[`leftright`,2,0]]){let o=E8[n],s=-2.3+i*2.3,c=1.26+a*.9;t.at(34.56,c,s-.56,-m9/2,()=>{t.stack.push(t.top.clone().multiply(new H().makeScale(.94,.94,.94))),_[n](),t.stack.pop()}),e.frame(`yt-`+o.video,34.79,c+.44,s+.4,-m9/2,.62,{pad:.03,border:g9}),e.sign(34.305,c-.045,s-.66,-m9/2,.72,.13,`#241a4a`,[[v[n],`"Yu Gothic UI","Noto Sans JP",sans-serif`,.8,C9,`700`]],{res:420}),e.sign(34.305,c-.045,s+.36,-m9/2,1.12,.13,g9,[[o.code+`  `+o.name,G.body,.86,w9,`700`]],{res:520}),e.hot(n,o.code+`: `+o.name+(n===`binge`?` (silver, India Film Project)`:``),[34.5,c+.42,s],[.8,.9,2.1],()=>{r.sfx(`vend`),e.pour=1,e.pz=s,setTimeout(()=>r.open(n),700)},{work:!0,mx:34.3,my:c+.82,face:-m9/2})}let y=new ac(J(xx.rocks,18),m4({room:e.idx,color:w9}));y.scale.setScalar(1.5),y.layers.enable(1),e.add(y,32.1,-1,0),e.ticks.push((t,n)=>{if(e.pour>0){e.pour=Math.max(0,e.pour-n*.5);let t=1-e.pour;y.position.set(32.05,t<1?1.12:-1,4.2+(e.pz-4.2)*(1-(1-t)**3)),y.rotation.y=t*3}});for(let[e,n]of[[-3,.05],[-2.7,.13],[-.2,.05],[1.9,.15],[2.2,.05]])for(let r of[1.69,2.58])t.at(34.33,r,e,-m9/2,()=>t.box([0,0,0],[n*.4,.84,.003],`#ffffff`,{r:[0,0,-.55],un:1}));e.sign(34.18,3.62,0,-m9/2,6.4,.62,null,[[`MOVING PICTURES`,G.disp,.98,w9]]),t.at(34.62,2.62,-4.62,-m9/2,()=>{t.geo(K(1.86,1.02,.06,.03,2),[0,0,0],h9,tS)}),e.sign(34.57,2.62,-4.62,-m9/2,1.74,.9,g9,[[`4 AI short films written`,G.hand,.24,w9],[`3 of them generated`,G.hand,.2,C9],[`3+ vertical micro-dramas`,G.hand,.2,C9],[`BlueStitch AI, Mar to Sep 2026`,G.body,.15,E9,`700`]]),t.at(34.45,3.13,4.6,-m9/2,()=>{t.geo(J([[0,0],[.14,0],[.14,.06],[.04,.1],[.035,.2],[.08,.24],[.2,.42],[.22,.54],[.2,.54],[0,.34]],26),[0,0,0],h9,`#dfe6f2`);for(let e of[-1,1])t.geo(dx([[e*.2,.49,0],[e*.33,.46,0],[e*.29,.3,0],[e*.13,.3,0]],.02,8),[0,0,0],h9,`#dfe6f2`)}),t.at(34.9,0,4.6,-m9/2,()=>g(-.95,.95,3.12,.3,.5)),e.sign(34.2,3.02,4.6,-m9/2,1.8,.2,g9,[[`SILVER, India Film Project, AI category`,G.body,.74,w9,`700`]],{res:700}),e.work(`binge`,[34.45,3.4,4.6],[.6,.6,1.2],{id:`binge`,face:-m9/2}),t.box([32.5,3.05,0],[.5,.05,8],tS);for(let e of[-3.9,3.9])t.line([32.5,d,e],[32.5,3.05,e],.02,g9);for(let e=0;e<30;e++){let n=-3.8+e*.262;t.geo(J(xx.wine,16),[32.42+e%2*.18,3.02,n],[1.15,-1.15,1.15],e%5?`#8fb4d8`:rS)}for(let e of[-3.45,-1.15,1.15,3.45])t.line([32.1,3.02,e],[32.1,2.86,e],.012,g9),t.geo(J([[.03,.16],[.05,.14],[.16,0],[.145,0],[0,.06]],20),[32.1,2.7,e],h9,v9),t.sph([32.1,2.71,e],.05,`#fff0b8`,{em:1});e.lights.push([33.2,3,0,1.6],[33.6,1.8,-4.4,1],[33.6,1.8,4.4,1],[31.5,2.6,0,.9]);for(let n of[-3.6,3.6]){t.at(24.2,0,n,n<0?0:m9,()=>{t.geo(K(4.4,.46,.8,.08,3),[0,.25,-1.5],h9,_9),t.geo(K(4.4,1,.24,.1,3),[0,.8,-1.92],h9,`#b8241a`);for(let e=0;e<9;e++)t.sph([-2+e*.5,.85,-1.79],.025,w9,{n:8});for(let e of[-1.1,1.1])t.geo(J([[0,0],[.42,0],[.44,.02],[.44,.05],[0,.06]],28),[e,.72,-.7],h9,tS),t.geo(J([[0,0],[.24,0],[.2,.03],[.04,.06],[.04,.72],[0,.72]],18),[e,0,-.7],h9,g9),Sx(t,`rocks`,e-.12,.78,-.7,v9,1.2),bx(t,e+.12,.78,-.78,5,`#1f8a4c`,C9,w9,1)}),e.block(24.2,n*1.42,4.5,1.3);for(let t of[23.1,25.3])e.block(t,n+(n<0?-.7:.7),.8,.8)}for(let[e,n,r,i]of[[30.4,5.3,1,g9],[31,5.35,.85,x9],[29.8,5.45,.7,g9]])t.geo(J([[0,0],[.26,.02],[.36,.16],[.33,.36],[.16,.5],[.05,.56],[.12,.68],[0,.64]],9),[e,0,n],[r,r*1.1,r],i);e.block(30.4,5.4,1.8,.8),c.butts(t,30.2,4.7,14,.9),o(e,32.1,1.115,-4.5,r),s(e,`dock`,28,3.2,-5.84,0,w9,g9),e.hot(`door-line-c`,`Back to the Line`,[21,1.4,0],[.5,2.8,2.2],()=>r.go(`line`),{mark:!1,door:`line`}),e.sign(21.16,3,0,m9/2,2,.38,g9,[[`back to the Line`,G.hand,.85,w9,`700`]])},dishpit:function(e,t,n,r,i,{hall:a,shaker:o}){let s=eb(404),c=e=>e[Math.floor(s()*e.length)],[l,u,d,f]=e.rect,p=(e,n,r,i=.03,a={})=>{let[o,c,l]=n,u=()=>(s()-.5)*i*2;t.geo(q([[-o/2+u(),-c/2],[o/2+u(),-c/2],[o/2+u(),c/2+u()],[-o/2+u(),c/2+u()]],l,0),e,SS,r,a)},m=(e,n,r,i,a,o=1,c=1,l=9,u=.6)=>t.tilt(e,n,r,[-xS/2,0,0],()=>t.geo(q(fC(s,a,l,u,o,c),.006,0),[0,0,0],SS,i)),h=(e,t,r,i,a,o,s=wS)=>n.at(e,t,r,o,()=>n.box([0,0,-.1],[i,a,.2],s,{pat:20}));h(10.25,2,u,15.5,4,0),h(l,2,-20,14,4,xS/2),h(d,2,-20,14,4,-xS/2);for(let[e,t]of[[5.2,5.4],[14.05,7.9]])h(e,2,f,t,4,xS);n.at(9,3.3,f,xS,()=>n.box([0,0,-.1],[2.3,1.4,.2],wS,{pat:20})),n.box([10.25,4.1,-20],[15.6,.2,14.2],ES,{pat:20}),n.box([10.25,-.1,-20],[15.6,.2,14.2],`#79bfe0`,{pat:21});let g=(e,t,r,i,a,o,c=9,l=1,u=1)=>n.at(e,t,r,i,()=>n.geo(q(fC(s,a,c,.6,l,u),.012,0),[0,0,.008],SS,o));for(let e=0;e<9;e++)g(l+1.5+e*1.7,2.9+s()*.9,u,0,.25+s()*.5,c([ES,TS,ES]),9,1.5,.8);for(let[e,t]of[[l,xS/2],[d,-xS/2]]){for(let n=0;n<6;n++)g(e,2.4+s()*1.4,-14.6-n*2.1,t,.3+s()*.5,c([ES,TS]),9,1.4,.9);g(e,.6,-17-s()*5,t,1.6,TS,12,1.9,.5);for(let n=0;n<16;n++)g(e,.9+s()*2.8,-13.8-s()*12.4,t,.04+s()*.08,eC,5,.7,1.5)}for(let e=0;e<20;e++)g(l+.6+s()*14,1.5+s()*2.3,u,0,.04+s()*.08,eC,5,.7,1.5);a(n,`dishpit`,{wall:wS,wallPat:20,floor:ES,floorPat:20,ceil:rC}),n.box([9,2.88,-9.5],[2.4,.03,7],rC,{pat:21});let _=[];for(let t=0;t<62;t++){let n=t<20,r=new fb(e.idx);r.tilt(0,0,0,[-xS/2,0,0],()=>r.geo(q(fC(s,n?.7+s()*.8:.16+s()*.4,9,.7,n?1.8:2.4,n?.5:.3),.01,0),[0,0,0],SS,c(n?[iC,`#4a9cc9`,`#d77aa6`,iC]:[cC,cC,`#bfe3f2`,`#9fd3ea`])));let i=r.mesh(!1);i.matrixAutoUpdate=!0,i.position.set(l+1+s()*13.5,.008+t*4e-4,u+2.3+s()*11),i.rotation.y=(s()-.5)*.5,e.g.add(i),_.push([i,i.position.x,s()*9])}e.ticks.push(e=>_.forEach(([t,n,r])=>{t.position.x=n+Math.sin(e*.25+r)*.35,t.scale.z=1+Math.sin(e*.7+r)*.12}));for(let e=0;e<13;e++)p([9+(s()-.5)*.08,.045,-14.6-e*.42],[2.3,.07,.35],e%3?tC:nC,.03);for(let e=0;e<26;e++)p([4+e*.47,.045,-23.6+(s()-.5)*.08],[.4,.07,1],e%3?tC:nC,.03);t.tilt(12.2,.02,-19.6,[-xS/2,0,0],()=>{t.geo(q(fC(s,.34,11,.1),.03,0),[0,0,0],SS,sC);for(let e=-3;e<4;e++)t.box([e*.08,0,.02],[.03,.5,.02],CS)});let v=-26.1;t.box([8.1,.84,-25.580000000000002],[9.6,.42,.06],uC);for(let e of[3.45,6,8.1,10.2,12.75])p([e,.42,-25.66],[.09,.84,.09],oC,.01);p([8.1,1.32,-26.720000000000002],[9.8,.5,.07],uC,.02),p([8.1,.2,v],[9.2,.05,.8],oC,.01);for(let[e,n,r,i]of[[4.25,1.6,`#4a9cc9`,.88],[8.1,1.7,rC,.94],[10,1.7,`#8ccbe6`,.9],[6.2,1.7,iC,.86]]){p([e,.8,v],[n,.5,1.02],oC,.02),t.box([e,i,v],[n-.14,.02,.88],r,{pat:21});for(let t=0;t<6;t++)m(e+(s()-.5)*(n-.6),i+.014+t*.001,v+(s()-.5)*.5,c([cC,`#bfe3f2`,iC]),.1+s()*.16,2,.5)}for(let[e,t]of[[3.4,.14],[5.2,.32],[7.16,.28],[9.05,.22],[11,.3]])p([e,1.03,v],[t,.08,1.12],uC,.015);p([12.15,1.03,v],[2.1,.07,1.12],uC,.02);for(let e of[-1,1])p([8.1,1.03,v+e*.52],[9.7,.08,.1],uC,.015);let y=(e,n=1)=>t.at(e,1.3,-26.62,0,()=>{t.geo(dx([[0,0,0],[0,.34*n,0],[.02,.5*n,.2],[0,.44*n,.46],[0,.3*n,.5]],.034,6,12),[0,0,0],SS,oC);for(let e of[-1,1])t.geo(pC(3+e),[e*.2,.06,.06],[.07,.06,.07],e>0?TS:aC),p([e*.1,.03,.03],[.2,.05,.05],oC,.005)});y(5.2),y(9.05),t.geo(dx([[7.15,1.3,-26.6],[7.12,2.7,-26.6],[7.2,2.95,-26.400000000000002],[7.35,2.8,v],[7.5,2.2,-26]],.03,6,22),[0,0,0],SS,oC);for(let e=0;e<20;e++){let n=e/19;t.tor([7.14+n*.3,2.45+Math.sin(n*xS)*.5-n*.1,-26.6+n*.55],.06,sC,{t:.18,r:[xS/2+n*2.6,0,0],d:.06})}p([7.52,2.05,-25.98],[.09,.3,.1],CS,.01),t.geo(pC(77,0),[7.52,1.88,-25.98],[.1,.06,.1],sC);for(let e=0;e<90;e++){let n=[4.25,6.2,8.1][e%3]+(s()-.5)*1.3;t.geo(pC(60+e,0),[n,.93+s()*.16,v+(s()-.5)*.7],[,,,].fill(.04+s()*.12),c([cC,cC,cC,`#dff1fa`,eC]),{r:[s()*3,s()*3,0]})}let b=(e,n,r,i,a,o=-xS/2,c=0,l=0)=>t.tilt(e,n,r,[o,c,l],()=>{t.geo(q(fC(s,i,13,.06),.02,0),[0,0,0],SS,a),t.geo(q(fC(s,i*.66,11,.06),.008,0),[0,0,.012],SS,a===cC?eC:cC)}),x=(e,t,n,r,i,a)=>{let o=0,c=0;for(let l=0;l<r;l++)o+=(s()-.5)*.02,c+=(s()-.5)*.02,b(e+o,t+l*.034,n+c,i*(.94+s()*.1),a[l%a.length],-xS/2+(s()-.5)*.09,(s()-.5)*.09,s()*6)};x(11.7,1.09,-26.200000000000003,15,.19,[cC,cC,rC]),x(12.25,1.09,-26,9,.22,[cC,ES]),x(12.8,1.09,-26.200000000000003,21,.17,[cC,cC,lC]);for(let e=0;e<6;e++)b(5.75+e*.16,1.02+s()*.05,-26,.2,cC,-.35,s()-.5,0);for(let[e,n,r,i]of[[4,.24,.3,uC],[9.7,.2,.26,TS],[10.35,.24,.34,dC]])gx(t,e,.8,v,n,r,i,CS,{lid:!1});let S=[],C=(t,n,i,a,o,l,u)=>{let d=new fb(e.idx);d.geo(q(fC(s,a,21,.04),.035,0),[0,0,0],SS,cC),d.geo(q(fC(s,a*.93,19,.04),.006,0),[0,0,.02],SS,c([ES,rC,tC,dC])),d.geo(q(fC(s,a*.8,19,.03),.006,0),[0,0,.025],SS,cC);let f=d.mesh();f.matrixAutoUpdate=!0;let p=new yi;p.add(f);let m=r.image(o),h=new ac(new du(a*.72,13),m4({room:e.idx,map:m,unlit:.85})),g=h.geometry.attributes.uv;for(let e=0;e<g.count;e++)g.setX(e,.5+(g.getX(e)-.5)*.5625);h.position.z=.036,e.frames.push({k:o,m:h}),p.add(h),e.add(p,t,n,i,0),p.rotation.x=-.1,p.userData.v=0,S.push(p),e.hot(u,`House of Hashbass: `+u,[t,n,i],[a*1.7,a*2,.5],()=>{p.userData.v=11,r.sfx(`scratch`),setTimeout(()=>r.open(l,u),450)},{my:n+a+.12,workId:l})};E8.hoh.videos.forEach(([e,t],n)=>C(3.75+n*1.42,2.24+n%2*.05,-26.720000000000002,.6,`yt-`+t,`hoh`,e)),e.ticks.push((e,t)=>S.forEach(e=>{let n=e.userData;n.v*=Math.exp(-t*1.1),e.children.forEach(e=>{e.rotation.z-=t*n.v,n.v<.6&&(e.rotation.z+=(Math.round(e.rotation.z/(2*xS))*2*xS-e.rotation.z)*Math.min(1,t*3))})})),t.line([3,1.62,-26.6],[13,1.6,-26.6],.028,oC,{n:4}),t.line([3,1.66,-26.880000000000003],[13,1.64,-26.880000000000003],.028,oC,{n:4});for(let e=0;e<34;e++)t.line([3.1+e*.295,1.62,-26.62],[3.08+e*.295+s()*.05,1.82+s()*.05,-26.700000000000003],.014,oC,{n:4});e.sign(8,3.27,u+.06,0,6.6,.74,cC,[[`7 MUSIC VIDEOS, RINSED TWICE`,G.hand,.58,aC,`700`],[`click a platter to spin it`,G.hand,.36,TS,`700`]]),e.block(8.1,v,10,1.3),t.at(14.7,0,-25.9,0,()=>{p([0,.45,0],[1.1,.86,1],uC,.03),p([0,.93,0],[1.2,.08,1.1],oC,.02);for(let e of[-.52,.52])p([e,1.6,-.42],[.08,1.5,.1],oC,.01);p([0,1.86,0],[1.12,.78,1.02],cC,.03),p([0,1.86,.53],[.8,.46,.02],`#dfe8ee`,.03),t.geo(dx([[-.6,1.6,-.3],[-.66,1.45,.5],[0,1.4,.72],[.66,1.45,.5],[.6,1.6,-.3]],.03,6,18),[0,0,0],SS,TS),p([0,.5,.515],[.7,.34,.02],CS,.02);for(let e=0;e<3;e++)t.geo(pC(31+e,0),[-.2+e*.2,.54,.54],[.045,.045,.03],[TS,lC,tC][e]);p([0,1.01,0],[.84,.1,.84],rC,.02);for(let e=0;e<6;e++)b(-.3+e*.12,1.2,0,.19,cC,0,xS/2-.25,0);t.geo(dx([[.3,2.2,-.3],[.3,3.2,-.35],[.7,3.7,-.4]],.1,8,12),[0,0,0],SS,oC)}),e.block(14.7,-25.9,1.3,1.2),e.sign(14.7,1.88,-25.35,0,.7,.34,null,[[`HOBNOB`,G.disp,.5,aC],[`60 racks an hour`,G.hand,.34,CS]]),t.at(16.7,0,-25.9,0,()=>{p([0,.9,0],[2.2,.07,1],uC,.02);for(let e of[-1,1])for(let t of[-.42,.42])p([e,.44,t],[.07,.88,.07],oC,.01);for(let[e,n,r]of[[-.5,.95,TS],[.5,.95,rC],[.5,1.2,lC]]){for(let t of[-.38,.38])p([e,n+.08,t],[.8,.18,.03],r,.02);for(let i of[-.4,.4])t.at(e+i,n+.08,0,xS/2,()=>p([0,0,0],[.76,.18,.03],r,.02));for(let i=0;i<5;i++)r===rC||(r===TS?b(e-.3+i*.14,n+.22,0,.2,cC,0,xS/2-.3,0):t.geo(J([[0,0],[.06,.02],[.075,.16],[.065,.16],[0,.05]],7),[e-.28+i*.14,n+.04,i%2*.2-.1],SS,eC))}}),e.block(16.6,-25.9,2.4,1.1),e.frame(`yt-`+E8.mm.video,17.94,2.4,-20.2,-xS/2,1.1,{border:CS,tilt:.02}),t.at(17.2,0,-20.2,-xS/2,()=>{for(let e of[.3,.8,1.3])p([0,e,0],[2.2,.05,.8],uC,.02),p([0,e+.07,.4],[2.2,.05,.03],oC,.01);for(let e of[-1.05,1.05])for(let n of[-.36,.36])p([e,.72,n],[.05,1.36,.05],oC,.01),t.geo(pC(9,0),[e,.07,n],[.07,.07,.05],CS);gx(t,-.7,1.33,0,.22,.26,TS,CS,{lid:!1}),gx(t,-.1,1.33,.05,.28,.2,uC,CS,{lid:!1}),gx(t,-.1,1.45,.05,.24,.2,dC,CS,{lid:!1}),_x(t,.65,1.35,0,.26,CS,sC,{a:.3}),_x(t,.67,1.4,.02,.24,rC,sC,{a:.5})});for(let e=0;e<4;e++)x(17.2+e%2*.1,.83,-19.4-e*.48,7+e*2,.18,[cC,eC,cC,tC]);e.block(17.25,-20.2,1,2.4),e.work(`mm`,[17.6,2.2,-20.2],[.9,1.4,2.2],{mx:17.2,my:3.1}),t.at(17.75,0,-15.6,-xS/2,()=>{for(let e of[1.2,1.85])p([0,e,0],[2.6,.06,.36],oC,.03);for(let e=0;e<11;e++){let t=1.23+e%2*.65,n=-1.1+e*.22,r=c([TS,rC,tC,cC,aC,lC]),i=.2+s()*.14;p([n,t+i/2,0],[.15,i,.13],r,.02),p([n,t+i*.45,.068],[.11,i*.4,.006],cC,.01),p([n,t+i+.025,0],[.06,.06,.06],CS,.006),e%3==0&&p([n+.04,t+i+.06,.02],[.13,.035,.04],CS,.006)}});for(let[e,n]of[[-23.1,rC],[-22.3,lC]])t.geo(pC(4,0),[17.92,2,e],[.05,.05,.05],CS),t.at(17.88,0,e,-xS/2,()=>{t.geo(q([[-.12,2],[.12,2],[.17,1.65],[.32,1.5],[.36,.85],[-.33,.8],[-.3,1.5],[-.16,1.65]],.05,0),[0,0,0],SS,n),t.geo(q([[-.15,1.25],[.16,1.27],[.15,1.02],[-.14,1]],.02,0),[0,0,.035],SS,cC)});t.at(3.15,0,-17.6,xS/2,()=>{p([0,.72,0],[2.7,.07,.95],uC,.02);for(let e of[-1.25,1.25])for(let t of[-.4,.4])p([e,.36,t],[.07,.72,.07],oC,.01);p([0,.22,0],[2.5,.05,.8],oC,.02)});for(let[e,n,r,i]of[[-18.5,.3,.5,uC],[-17.7,.26,.36,TS],[-17,.22,.3,tC]]){gx(t,3.2,.76,e,n,r,i,CS,{lid:!1});for(let i=0;i<7;i++)t.geo(pC(i*5+(n*100|0),0),[3.2+(s()-.5)*n*1.4,.78+r+s()*.05,e+(s()-.5)*n*1.4],[,,,].fill(.05+s()*.07),cC)}for(let e=0;e<3;e++)_x(t,3.2,.26+e*.07,-17.9+e*.3,.28,c([CS,uC,rC]),CS,{a:1.5});e.block(3.15,-17.6,1.1,2.9),t.line([2.62,3.4,-23.4],[2.62,3.34,-18],.012,CS,{n:4}),t.line([2.62,3.34,-18],[2.62,3.42,-13.8],.012,CS,{n:4}),[`hir-cover`,`hir-saaya`,`hir-1`,`hir-3`,`hir-5`,`hir-2`].forEach((t,n)=>{let r=n<2?1.2:.82;e.frame(t,2.64,2.95-r/2+.2,-14.7-n*1.55,xS/2,r,{border:cC,tilt:(n%2?1:-1)*.045}),p([2.68,3.34,-14.7-n*1.55],[.05,.16,.05],n%2?TS:rC,.01)}),e.work(`hiraeth`,[2.75,2.4,-18.2],[.5,1.6,8.6],{mx:3.1,my:3.6,mz:-17.4}),e.sign(2.6,1.7,-21.2,xS/2,2.6,.5,CS,[[`HIRAETH`,G.hand,.62,`#ff9a78`,`700`],[`by Lvkshay, not out yet`,G.hand,.34,eC,`700`]]),t.at(6.4,0,-18.4,.5,()=>{for(let e of[-1,1])t.tilt(0,.42,e*.14,[e*-.24,0,0],()=>t.geo(q([[-.24,-.42],[.24,-.42],[.15,.42],[-.15,.42]],.03,0),[0,0,0],SS,lC))}),e.sign(6.4+Math.sin(.5)*.19,.46,-18.4+Math.cos(.5)*.19,.5,.3,.42,null,[[`WET`,G.hand,.3,CS,`700`],[`obviously`,G.hand,.2,CS]]),e.block(6.4,-18.4,.5,.5);for(let[e,n,r,i,a]of[[15.6,-16.2,0,sC,.2],[15.65,-16.15,.24,sC,.1],[15.1,-22.4,0,aC,1.4]])t.at(e,r,n,a,()=>{p([0,.03,0],[.7,.05,.5],i,.02);for(let e of[-1,1])p([0,.14,e*.25],[.74,.24,.03],i,.03),t.at(e*.36,0,0,xS/2,()=>p([0,.14,0],[.5,.24,.03],i,.02));for(let e=0;e<8;e++)b((s()-.5)*.4,.16+s()*.12,(s()-.5)*.2,.15,c([cC,eC,rC]),-xS/2+(s()-.5)*1.6,s()-.5,0)});e.block(15.6,-16.2,.9,.8),e.block(15.1,-22.4,.7,.9),t.at(4.1,0,-22.7,0,()=>{t.geo(J([[0,0],[.2,0],[.27,.36],[.25,.36],[0,.3]],9),[0,0,0],SS,TS),t.line([.05,.25,0],[-.7,2,-.5],.025,`#d9a45c`,{n:5});for(let e=0;e<12;e++)t.line([.05,.34,0],[.05+Math.cos(e)*.16,.16,Math.sin(e)*.16],.02,cC,{n:4})}),e.block(4.1,-22.7,.6,.6);let w=new fb(e.idx);w.geo(pC(5,1),[0,.3,0],[.36,.27,.5],lC),w.geo(pC(8,1),[0,.74,.22],[.26,.25,.27],lC),w.geo(q([[-.14,0],[.14,0],[0,.24]],.07,0),[0,.68,.44],SS,`#e8703a`,{r:[xS/2-.2,0,0]}),w.geo(q([[-.13,0],[.13,0],[0,.34]],.1,0),[0,.42,-.4],SS,`#e0aa20`,{r:[-.7,0,0]});for(let e of[-1,1])w.geo(q(fC(s,.07,7,.2),.03,0),[e*.15,.82,.42],SS,cC,{r:[0,e*.5,0]}),w.geo(q(fC(s,.035,5,.2),.03,0),[e*.155,.82,.435],SS,aC,{r:[0,e*.5,0]}),w.geo(pC(20+e,0),[e*.33,.36,-.05],[.08,.16,.28],`#e0aa20`);let T=w.mesh();T.matrixAutoUpdate=!0,T.scale.setScalar(.62),e.add(T,9.95,.88,-26),e.ticks.push(e=>{T.position.y=.87+Math.sin(e*1.1)*.025,T.rotation.set(Math.sin(e*.9)*.07,.2+Math.sin(e*.3)*.5,Math.sin(e*1.2)*.07,`YXZ`)}),e.hot(`duck`,`Consult the duck`,[9.95,1.15,-26],[.6,.7,.7],()=>{r.sfx(`squeak`),r.say(c([`The duck has debugged more than I have.`,`The duck is credited as emotional support.`]))},{my:1.62});for(let e of[6.5,13.5])p([e,3.8,-20],[.34,.12,5.4],cC,.02),t.box([e,3.7199999999999998,-20],[.2,.05,5],`#fff6d8`,{em:1});for(let e=0;e<3;e++)t.geo(dx([[l,3.86-e*.02,u+.3+e*.13],[9,3.84-e*.02,u+.32+e*.13],[d,3.87-e*.02,u+.3+e*.13]],.05,6,10),[0,0,0],SS,[oC,nC,TS][e]);t.warp((e,t,n)=>{let r=.03;return[e+r*Math.sin(t*2.7+n*1.3),t+r*.6*Math.sin(e*1.9+n*1.1)*Math.min(1,t*2),n+r*Math.sin(e*1.6+t*2.1)]}),o(e,11.1,1.075,-25.8,r),e.lights.push([10,3,-24,.12]),e.steam=[[14.7,1.5,-25.4],[6.2,1.1,-26],[3.2,1.4,-18.5]],e.sign(9,2.98,-13.14,xS,2,.38,cC,[[`back to the Line`,G.hand,.85,TS,`700`]]),e.hot(`door-line-d`,`Back to the Line`,[9,1.4,-13],[2.2,2.8,.5],()=>r.go(`line`),{mark:!1,door:`line`})},pastry:function(e,t,n,r,i,{hall:a,shaker:o}){let s=eb(616),c=e=>e[Math.floor(s()*e.length)],[l,u,d,f]=e.rect,p=(l+d)/2,m=(u+f)/2;n.box([p,-.1,m],[d-l,.2,f-u],f9,{pat:22}),a(n,`pastry`,{wall:r9,floor:f9,floorPat:22,ceil:i9});let h=new fb(e.idx),g=(e,t,n,r,i=0,a=2.95)=>h.at(e,0,t,r,()=>{h.box([0,i+a/2,-.1],[n,a,.2],s9),i||(h.box([0,.5,.015],[n,1,.03],r9),h.box([0,1.02,.03],[n,.08,.07],n9),h.box([0,.06,.03],[n,.12,.06],n9))});g(10.7,u,.4,0),g(18.55,u,10.9,0),g(12,u,2.2,0,2.6,.3500000000000001),g(l,m,f-u,e9/2),g(d,m,f-u,-e9/2),g(p,f,d-l,e9);for(let e of[10.9,13.1])h.box([e,1.3,u+.02],[.14,2.6,.16],n9);h.box([12,2.62,u+.02],[2.34,.14,.16],n9),e.g.add(h.mesh(!1)),t.at(21.4,0,14,0,()=>{t.geo(K(3.3,2.5,1.7,.08,3),[0,1.36,0],t9,r9),t.box([0,.08,0],[3,.16,1.5],n9);for(let e=0;e<3;e++){let n=.62+e*.72;t.geo(K(2.3,.56,.08,.04,2),[-.36,n,.87],t9,`#c41820`),t.box([-.36,n-.02,.92],[2,.34,.02],`#ffcf3a`,{em:1}),t.box([-.36,n-.15,.935],[2,.02,.02],n9);for(let r=0;r<7;r++)t.geo(J([[0,0],[.09,.004],[.1,.04],[.07,.085],[0,.1]],12),[-1.2+r*.28,n-.145,.935],[1,1,.4],e===1?`#c8641a`:`#e09a3a`);t.geo(dx([[-1.35,n+.24,.92],[-1.35,n+.24,1.03],[.63,n+.24,1.03],[.63,n+.24,.92]],.028,8),[0,0,0],t9,l9);for(let e=0;e<2;e++)t.cyl([1.02+e*.28,n+.06,.87],.09,.08,s9,{r:[e9/2,0,0],n:18}),t.box([1.02+e*.28,n+.1,.915],[.02,.07,.01],n9);t.box([1.16,n-.16,.865],[.44,.12,.02],n9),t.box([1.05,n-.16,.88],[.08,.06,.01],`#5aff9a`,{em:1})}t.geo(K(3.4,.12,1.8,.04,2),[0,2.66,0],t9,n9);for(let e of[-.9,.6])t.geo(J([[0,0],[.2,0],[.2,.5],[.28,.52],[.28,.6],[0,.6]],18),[e,2.7,-.3],t9,l9);for(let e=0;e<9;e++)t.box([1.652,.6+e*.16,0],[.02,.06,1],n9)}),e.block(21.4,14,3.5,1.9),e.sign(21.4,2.49,14.875,0,2.3,.28,null,[[`PROOF OF LIFE`,G.disp,.98,i9]]),t.box([16.55,.48,12.62],[5.3,.86,.9],a9),t.box([16.55,.94,12.64],[5.5,.07,1],s9),t.box([16.55,.06,12.62],[5.1,.12,.8],n9);for(let e=0;e<5;e++)t.geo(K(.94,.64,.04,.03,2),[14.5+e*1.03,.5,13.08],t9,e%2?`#2570ba`:`#3f96e6`),t.box([14.5+e*1.03,.72,13.12],[.3,.04,.04],i9);e.block(16.55,12.65,5.6,1.1),[[`sms`,`sms-cover`,r9],[`boaf`,`boaf-cover`,i9],[`lost`,`ls-title`,o9],[`vikrant`,`vk-silence`,c9]].forEach(([n,r,i],a)=>{let o=14.65+a*1.27,s=12.72;t.geo(J([[0,0],[.19,0],[.06,.05],[.05,.16],[.4,.2],[.42,.24],[0,.24]],26),[o,.98,s],t9,l9);let c=new fb(e.idx);c.geo(J([[0,0],[.34,0],[.36,.03],[.36,.2],[.32,.24],[0,.24]],26),[0,0,0],t9,i),c.geo(J([[0,.24],[.24,.24],[.25,.27],[.25,.4],[.21,.44],[0,.44]],26),[0,0,0],t9,s9);for(let e=0;e<13;e++){let t=e/13*6.283;c.sph([Math.cos(t)*.355,.2-e%3*.03,Math.sin(t)*.355],[.05,.07,.05],s9,{n:8}),c.sph([Math.cos(t)*.235,.425,Math.sin(t)*.235],.036,e%2?r9:i,{n:8})}c.sph([0,.49,0],.05,r9,{n:10});let l=c.mesh();l.matrixAutoUpdate=!0,e.add(l,o,1.22,s),e.ticks.push((e,t)=>l.rotation.y+=t*.4),e.frame(r,o,2.3,12.06,0,1.12,{border:n9,pad:.02}),e.work(n,[o,1.6,12.6],[1.2,1.9,.9],{my:2.62,mz:13})}),e.sign(10.56,2.72,18.1,e9/2,4.4,.34,r9,[[`BAKE AWAY BY SHEF`,G.disp,.94,s9]]),[[`ba-pizza1`,0],[`ba-momo1`,1],[`ba-cup1`,2],[`ba-pizza2`,3],[`ba-momo2`,4]].forEach(([t,n])=>e.frame(t,10.56,1.85,20.35-n*1.13,e9/2,1.3,{border:n9,pad:.015})),e.work(`bake`,[10.7,1.8,18.1],[.5,1.7,5.7],{mx:11.1,my:2.62}),t.at(11.05,0,18.1,e9/2,()=>{t.box([0,.42,0],[5.6,.76,.8],o9),t.box([0,.84,0],[5.7,.07,.9],s9),t.box([0,.05,0],[5.4,.1,.7],n9);for(let e=0;e<5;e++)t.geo(K(1,.58,.04,.03,2),[-2.2+e*1.1,.44,.41],t9,e%2?`#178040`:`#2fb45c`)});for(let e=0;e<26;e++)T7(t,c([`cupcake`,`tart`,`cupcake`,`macaron`]),10.85+e%3*.2,.875,15.6+(e/3|0)*.58+s()*.1,1.15,c(p9),[0,s()*6,0]);e.block(11.05,18.1,1,5.8),t.at(13.75,0,20.9,.5,()=>{for(let e of[-1,1])t.tilt(0,.8,e*.22,[e*-.26,0,0],()=>{t.geo(K(1.24,1.6,.05,.03,2),[0,0,0],t9,e>0?`#122b41`:u9),t.box([0,.78,0],[1.3,.08,.08],u9);for(let e of[-1,1])t.box([e*.62,0,0],[.07,1.62,.08],u9)})});{let t=13.75+Math.sin(.5)*.27,n=20.9+Math.cos(.5)*.27;e.frame(`veri-mark`,t,.9,n,.5,.86,{border:`#122b41`})}e.sign(13.75+Math.sin(.5)*.39,.3,20.9+Math.cos(.5)*.39,.5,1.05,.18,`#122b41`,[[`VeriART-Tec, brand system`,G.body,.9,`#c2eded`,`700`]]),e.work(`veribrand`,[13.85,.9,21.1],[1.3,1.7,1],{my:1.85}),e.block(13.75,20.9,1.3,1),t.at(18.9,0,20.6,.62,()=>{for(let e of[-.56,.56])for(let n of[-.42,.42])t.box([e,1.08,n],[.05,1.9,.05],l9),t.sph([e,.07,n],.07,n9,{n:10});for(let e=0;e<6;e++){t.box([0,.3+e*.32,0],[1.1,.03,.86],`#c4c9ce`);for(let n=0;n<12;n++)T7(t,`bun`,-.42+n%4*.28,.315+e*.32,-.28+(n/4|0)*.28,1.15)}t.box([0,2.03,0],[1.2,.05,.94],l9)});{let t=(e,t,n)=>[18.9+Math.cos(.62)*e+Math.sin(.62)*t,20.6-Math.sin(.62)*e+Math.cos(.62)*t,.62+n],[n,r,i]=t(0,.5,0);e.frame(`dh-poster`,n,1.16,r,i,1.5,{border:n9,pad:.02});let[a,o,s]=t(-.63,0,-e9/2);e.frame(`dh-promo`,a,1.16,o,s,1.1,{border:n9,pad:.02})}e.work(`dhanji`,[18.9,1.1,20.6],[1.5,1.9,1.4],{my:2.3}),e.block(18.9,20.6,1.3,1.1),t.at(16.9,0,17.75,0,()=>{t.geo(K(3.2,.1,1.25,.03,2),[0,.9,0],t9,s9);for(let e of[-1.4,1.4])for(let n of[-.48,.48])t.box([e,.43,n],[.1,.86,.1],u9);t.box([0,.24,0],[2.9,.05,1],u9);for(let e=0;e<4;e++)gx(t,-1.1+e*.72,.27,0,.2+e%2*.05,.22,[a9,r9,l9,i9][e],n9,{lid:e%2==0})}),t.geo(q([[-.5,-.3],[.4,-.36],[.56,-.05],[.44,.3],[-.3,.36],[-.6,.1]],.025,.01),[16.7,.965,17.75],t9,`#f6e2b0`,{r:[-e9/2,0,0]});for(let e=0;e<9;e++)t.cyl([16.35+e%3*.24,.985,17.58+(e/3|0)*.17],.075,.02,e%4?`#ffeec4`:f9,{n:16});t.geo(J([[0,0],[.018,.01],[.02,.1],[.042,.11],[.042,.46],[.02,.47],[.018,.56],[0,.57]],14),[17.1,1,18.1],t9,u9,{r:[0,.3,e9/2]}),t.geo(J([[0,0],[.13,0],[.2,.13],[.21,.15],[.18,.15],[.12,.02],[0,.02]],24),[17.75,.95,17.6],t9,r9),t.sph([17.75,1.06,17.6],[.17,.05,.17],s9,{n:16}),gb(t,`mixer`,18.2,.95,17.85,-.3,1.25),t.geo(J([[0,0],[.055,.16],[.03,.2],[.045,.26],[0,.27]],12),[15.7,.97,17.9],t9,c9,{r:[0,0,1.45]}),e.block(16.9,17.75,3.3,1.35),E7(t,s,21.4,17.9,2.2,2,1.15,420,[`donut`,`croissant`,`macaron`,`cupcake`,`tart`,`loaf`,`eclair`,`donut`],p9,1.35),e.block(21.5,17.9,3.3,2.8),E7(t,s,15.9,21.6,1.7,1,.5,150,[`croissant`,`macaron`,`eclair`,`bun`,`donut`],p9,1.3),e.block(15.9,21.8,2.2,1),E7(t,s,22.4,21.5,1.6,1.2,.8,190,[`macaron`,`donut`,`cupcake`],p9,1.35),e.block(22.4,21.5,2.2,1.6),E7(t,s,13.2,14.2,.8,.7,.2,34,[`croissant`,`bun`],p9,1.3);for(let e=0;e<46;e++)T7(t,c([`donut`,`croissant`,`macaron`,`tart`]),l+.8+s()*12,0,13.6+s()*8.8,1.25,c(p9),[0,s()*6,0]);for(let e=0;e<150;e++)t.box([l+.5+s()*12.6,.008,u+1+s()*9.6],[.03+s()*.05,.012,.03+s()*.03],c([u9,d9,s9,r9]),{r:[0,s()*3,0]});let _=[];for(let e=0;e<22;e++){let t=e/22*6.283,n=1+.22*Math.sin(t*3+1)+.12*Math.sin(t*5);_.push([Math.cos(t)*1.35*n,Math.sin(t)*.72*n])}t.geo(q(_,.02,.015,[],2),[12.9,.012,16.4],t9,`#5fc0f0`,{r:[-e9/2,0,.5]}),t.geo(q(_.map(e=>[e[0]*.5+.2,e[1]*.45]),.008,0),[12.9,.045,16.4],t9,`#a8e2fb`,{r:[-e9/2,0,.5]}),t.geo(J([[0,0],[.3,0],[.32,.03],[.3,.05],[.3,.3],[.32,.32],[.3,.34],[.3,.6],[.32,.63],[.29,.64],[.27,.5],[0,.5]],24),[13.85,.32,15.55],t9,a9,{r:[e9/2,0,.7]});for(let[n,r,i,a]of[[19,13.2,s9,1],[13.55,12.75,`#f0cf8a`,.95],[23.4,19.6,s9,1]])Tx(t,n,0,r,a,i,s9,{ry:n}),e.block(n,r,.6,.6);e.sign(13.55,.36,13.07,0,.4,.22,null,[[`MAIDA`,G.disp,.8,r9]]),t.at(23.3,0,16.1,-e9/2,()=>{for(let e of[-.5,.5])for(let n of[-.35,.35])t.box([e,1.05,n],[.05,2,.05],n9);for(let e=0;e<6;e++){t.box([0,.25+e*.33,0],[1,.03,.74],l9);for(let n=0;n<9;n++)T7(t,[`donut`,`cupcake`,`tart`][e%3],-.34+n%3*.33,.265+e*.33,-.22+(n/3|0)*.22,1.05,p9[(e*3+n)%10],[0,n,0])}}),e.block(23.3,16.1,.9,1.2);let v=new yi;for(let t=0;t<9;t++){let t=hb(`cupcake`,e.idx);t.scale.setScalar(1.1),v.add(t)}e.g.add(v),e.ticks.push(e=>v.children.forEach((t,n)=>{let r=e*.7+n*.7;t.position.set(12+Math.cos(r)*.92,1.55+Math.sin(r)*.92,6.8+n*.55),t.rotation.z=r-e9/2})),o(e,15.75,.955,17.4,r),e.steam=[[20.6,2.7,13.7],[22,2.7,13.7]],e.sign(12,2.8,12.06,0,2,.26,n9,[[`back to the Line`,G.hand,.85,i9,`700`]]),e.hot(`door-line-p`,`Back to the Line`,[12,1.4,12],[2.2,2.8,.5],()=>r.go(`line`),{mark:!1,door:`line`})},dock:function(e,t,n,r,i,{hall:a,shaker:o,kit:s}){let c=eb(818),l=e=>e[Math.floor(c()*e.length)],[u,d,f,p]=e.rect,m=(u+f)/2,h=(d+p)/2,g=new fb(e.idx);a(n,`dock`,{wall:`#8d877b`,wallPat:2,floor:`#6f6a62`,floorPat:9,ceil:`#6f6a62`}),n.box([m,-.1,h],[f-u,.2,p-d],`#aaa598`,{pat:9}),n.box([26.4,-.62,d-4],[15,1,7.9],`#8b877e`,{pat:9});let _=(e,t,n,r,i=0,a=3.3)=>g.at(e,0,t,r,()=>{g.box([0,i+a/2,-.12],[n,a,.24],`#b7a58d`,{pat:2}),i||g.box([0,.5,.01],[n,1,.03],`#6f8f86`)});_(20.55,d,1.1,0),_(26.1,d,1.2,0),_(34.3,d,7.4,0);for(let e of[23.3,28.65])_(e,d,e<25?4.4:3.9,0,2.95,.34999999999999964);_(f,h,p-d,-n7/2),_(u,h,p-d,n7/2),_(23.4,p,6.8,n7),_(33.6,p,8.8,n7),_(28,p,2.4,n7,2.6,.6999999999999997),e.g.add(g.mesh(!1));for(let[e,n]of[[23.3,4.4],[28.65,3.9]]){t.geo(K(n+.3,.46,.5,.08,2),[e,2.98,d+.3],r7,f7);for(let r=0;r<5;r++)t.box([e,2.72-r*.1,d+.14],[n,.085,.05],r%2?`#9aa09f`:f7);for(let r of[-1,1]){t.box([e+r*(n/2+.06),1.4,d+.14],[.12,2.8,.2],u7);for(let i=0;i<7;i++)t.box([e+r*(n/2+.06),.2+i*.4,d+.25],[.125,.16,.01],i7);t.box([e+r*(n/2-.25),.32,d+.22],[.26,.4,.16],i7)}}for(let[e,t]of[[21.05,.1],[25.55,.1],[26.65,.1],[30.65,.1]])n.box([e,.006,-26.2],[t,.01,7.2],u7);for(let e=0;e<16;e++)n.box([21.4+e*.6,.006,-22.95],[.34,.01,.14],u7,{r:[0,.7,0]});let v=t7(e.idx,3),y=(t,n,i,a,o,s,c,l,u,d=0)=>{let f=v.get(t,n);e.add(f,i,d,a,o);let p=0;return e.ticks.push((e,t)=>{p=Math.max(0,p-t*1.6),f.position.y=d+Math.abs(Math.sin(p*12))*p*.13+Math.sin(e*34+i)*.003}),e.block(i,a,c,l,o),s&&e.work(s,[i,d+u/2,a],[l,u,c],{act:()=>{p=1,r.sfx(`horn`),setTimeout(()=>r.open(s),380)},my:d+u+.15}),()=>{p=1}};y(`stepvan`,0,23.3,-27.7,n7/2+.03,`khayc`,5,2.1,2.7);let b=y(`auto`,0,28.7,-28,n7/2-.12,null,3,1.6,1.9);e.hot(`honk`,`Horn OK please`,[28.7,1,-28],[1.7,1.9,2.8],()=>{b(),r.sfx(`horn`),setTimeout(()=>r.sfx(`horn`,3),260)},{my:2.15}),e.sign(22.18,1.72,-28,-n7/2+.03,2.7,.42,`#3f5f8f`,[[`KILLHOUS3 x AYC`,G.disp,.95,d7]]),t.geo(q([[-.9,0],[.9,0],[.9,.06],[-.9,.06]],1.7,0),[23.35,.16,-24.35],r7,f7,{r:[.17,0,0]});for(let e=0;e<7;e++)Ex(t,22.7+e%3*.6,.02+(e>2?.42:0)+(e>5?.4:0),-23.55+e%2*.08,c()*.3,.54,.4,.46,_7,`#d9c9a0`);let x=(e,n,r=7)=>(i,a,o)=>{let s=Math.min(26,Math.round(i*o/(n*n*2.1)));for(let u=0;u<s;u++)t.sph([(c()-.5)*(i-n),a-n*.5+c()*n*.7,(c()-.5)*(o-n)],[n,n*.9,n],Array.isArray(e)?l(e):e,{n:r})},S=[[s7,.045],[g7,.06],[l7,.1],[u7,.055],[h7,.055],[`#c9b25a`,.05],[d7,.055],[[s7,l7],.04],[`#7a3a2a`,.05]],C=[[a7,o7],[a7,o7],[s7,`#8f2620`],[c7,`#2f5680`],[l7,`#466a36`],[u7,`#b0841f`]],w=()=>{for(let e of[-1,0,1])t.box([0,.045,e*.46],[1.12,.08,.1],o7);for(let e=0;e<5;e++)t.box([-.46+e*.23,.105,0],[.17,.03,1.08],a7)},T=(e,n,r,i)=>{t.geo(K(.25,.36,.25,.025,1),[e,n+.18,r],r7,i),t.box([e,n+.19,r+.127],[.17,.2,.006],l([d7,u7,s7])),t.geo(dx([[e-.07,n+.36,r],[e-.05,n+.41,r],[e+.05,n+.41,r],[e+.07,n+.36,r]],.011,5),[0,0,0],r7,i7)},E=(e,n,r,i,a=1)=>t.geo(J([[0,0],[.25,0],[.265,.02],[.25,.04],[.25,.25],[.268,.27],[.25,.29],[.25,.52],[.268,.54],[.25,.56],[.25,.77],[.265,.79],[.25,.81],[.23,.79],[0,.79]],18),[e,n,r],[a,a,a],i),D=[()=>{w();for(let e=0;e<3+(c()<.4);e++)for(let n of[-.28,.28])for(let r of[-.27,.27]){if(e>1&&c()<.3)continue;let[i,a]=l(C),o=l(S);wx(t,n,.12+e*.31,r,(c()-.5)*.08,.54,.28,.5,i,a,e>1||c()<.35?x(...o):null,{slats:2})}},()=>{w();let e=l([`#cbb68c`,`#d9cdb0`,`#b9a070`,`#a9b0a0`]),n=l([s7,c7,l7]);for(let r=0;r<4;r++)for(let i=0;i<2;i++){let a=r%2;t.geo(K(a?.5:1,.21,a?1:.5,.095,3),[a?-.26+i*.52:0,.23+r*.2,a?0:-.26+i*.52],r7,e,{r:[0,(c()-.5)*.07,0]}),t.box([a?-.26+i*.52:0,.338+r*.2,a?0:-.26+i*.52],[.26,.008,.26],n)}},()=>{w();let e=.12;for(let n=0;n<2+(c()<.5);n++){let r=.3+c()*.14;for(let i of[-.27,.27])for(let a of[-.26,.26])n>1&&c()<.4||(Ex(t,i,e,a,(c()-.5)*.1,.52,r-.01,.5,l([_7,`#c9a878`,`#a9824f`,d7,`#c4b08a`]),l([`#d9c9a0`,s7,m7]),{open:n>1&&c()<.5}),c()<.7&&t.at(i,e+r*.42,a+.254,0,()=>t.card([0,0,0],.24,.24,Math.floor(c()*32))),c()<.6&&t.at(i-.264,e+r*.42,a,-n7/2,()=>t.card([0,0,0],.24,.24,32+Math.floor(c()*20))));e+=r}},()=>{for(let e of[-.29,.29])for(let t of[-.29,.29])E(e,0,t,l([c7,s7,l7,u7,m7,g7])),c()<.45&&E(e,.81,t,l([c7,s7,l7,d7]),.85)},()=>{w();for(let e=0;e<2;e++)for(let t=0;t<16;t++)(!e||c()<.72)&&T(-.4+t%4*.268,.12+e*.365,-.4+(t/4|0)*.268,l([u7,l7,s7,`#c9c9c4`,c7]))},()=>{for(let e=0;e<4;e++)Tx(t,-.3+e%2*.6,0,-.3+(e/2|0)*.6,.88+c()*.1,l([`#cbb68c`,`#d9cdb0`,d7,`#b9a070`]),l([g7,u7,d7,l7,`#7a3a2a`,s7]),{ry:c()*6})},()=>{w();for(let e=0;e<3;e++)for(let n=0;n<9;n++)t.geo(J([[0,0],[.13,0],[.14,.02],[.14,.2],[.05,.28],[.05,.32],[0,.32]],12),[-.34+n%3*.34,.12+e*.33,-.34+(n/3|0)*.34],r7,e%2?`#8fb7c4`:`#a7c9d2`),t.cyl([-.34+n%3*.34,.445+e*.33,-.34+(n/3|0)*.34],.052,.03,c7,{n:8})},()=>{for(let e=0;e<5;e++)s.cylinder(t,-.36+e%3*.36,e>2?.22:-.22,l([s7,s7,u7,c7,m7]));Tx(t,.35,0,.28,.7,d7,null)},()=>{w();for(let e=0;e<7;e++)t.geo(K(.52,.07,.52,.02,1),[-.28,.16+e*.085,-.26],r7,e%2?`#a9a59a`:`#c4c0b2`),t.geo(K(.52,.07,.52,.02,1),[.28,.16+e*.085,.24],r7,e%2?`#c4c0b2`:`#a9a59a`);for(let e=0;e<32;e++)t.sph([(e>15?.28:-.28)-.18+e%4*.12,.76,(e>15?.24:-.26)-.18+(e%16/4|0)*.12],[.045,.055,.045],l([`#e0c0a0`,d7,`#c99a72`]),{n:7});wx(t,.28,.12,-.3,0,.5,.3,.46,s7,`#8f2620`,x(u7,.05)),wx(t,-.28,.12,.3,0,.5,.3,.46,c7,`#2f5680`,x(l7,.08))}],O=[[26.7,29.4,-23.8,-13],[20,38,-20.5,-19],[21,31,-31,-22.6],[31.6,35.2,-17.1,-13],[20,24.6,-16.6,-13]],k=(e,t)=>!O.some(([n,r,i,a])=>e>n&&e<r&&t>i&&t<a),A=0;for(let n=20.85;n<37;n+=1.27)for(let r=-28.9;r<-14;r+=1.27)k(n,r)&&(t.at(n,0,r,(c()-.5)*.1,D[(A*4+Math.floor(c()*3))%D.length]),e.block(n,r,1.15,1.15),A++);for(let e=0;e<90;e++){let e=u+.5+c()*17,n=d+6+c()*10.6;t.box([e,.012,n],[.05+c()*.16,.014,.04+c()*.1],l([_7,d7,s7,l7,a7]),{r:[0,c()*3,0]})}for(let e=0;e<16;e++)t.sph([26.6+c()*3,.045,-23.4+c()*9],.045,l([s7,g7,l7,u7]),{n:8});t.at(27.2,0,-22.2,.35,()=>{for(let e of[-.18,.18])t.box([0+e,.1,.1],[.13,.06,1.2],g7);t.geo(K(.5,.5,.22,.05,2),[0,.32,-.6],r7,g7),t.geo(dx([[0,.5,-.66],[0,.95,-.95],[0,1.2,-1.05]],.03,7),[0,0,0],r7,i7),t.tor([0,1.26,-1.07],.13,i7,{t:.16});for(let e of[-.1,.1])t.cyl([e,.09,-.66],.09,.07,i7,{r:[0,0,n7/2],n:14})}),e.block(27.2,-22.2,.7,1.5,.35),t.line([21,2.1,-14.6],[24.3,2.1,-14.6],.035,i7);for(let e of[21,24.3])t.line([e,0,-14.6],[e,2.1,-14.6],.035,i7),t.line([e,.05,-15],[e,.05,-14.2],.03,i7);[`#2a292c`,d7,`#5a5a62`,s7,`#2a292c`,`#8a8f6a`,`#3f5f8f`].forEach((e,n)=>{let r=21.35+n*.44;t.line([r,2.1,-14.6],[r,1.9,-14.6],.012,i7),t.geo(K(.42,.84,.16,.06,2),[r,1.44,-14.6],r7,e,{r:[0,.8,0]});for(let n of[-1,1])t.geo(K(.16,.56,.13,.05,2),[r+n*.16,1.56,-14.6-n*.17],r7,e,{r:[0,.8,n*.28]});t.at(r,1.5,-14.6,-n7/2+.8-.28,()=>t.card([0,0,.1],.2,.2,n*4+1))}),t.box([22.65,.34,-14.6],[3.2,.04,.5],a7);for(let e=0;e<5;e++)for(let n of[-.07,.07])t.geo(K(.1,.1,.28,.04,2),[21.4+e*.62+n,.41,-14.6],r7,e%2?i7:d7);e.sign(22.65,2.36,-14.6,-.5,2.5,.36,i7,[[`KILLHOUS3  C1`,G.disp,.9,d7]],{double:!0}),e.work(`khc1`,[22.65,1.3,-14.6],[3.4,1.7,.7],{my:2.75}),e.block(22.65,-14.6,3.6,.7),t.at(33.35,0,-15,-.25,()=>{let e=(e,n,r,i,a,o,s=0)=>t.at(e,n,r,s,()=>{t.geo(K(i,a,o,.02,1),[0,a/2,0],r7,`#2e2f33`);for(let e of[-1,1]){for(let n of[.02,a-.02])t.box([0,n,e*o/2],[i+.02,.04,.03],f7);for(let n of[-1,1])t.box([e*i/2,a/2,n*o/2],[.035,a,.035],f7),t.sph([e*i/2,a,n*o/2],.035,d7,{n:8})}t.box([0,a*.62,o/2+.01],[i,.02,.01],i7),t.card([-i*.22,a*.32,o/2+.012],.22,.22,Math.floor(c()*32)),t.card([i*.2,a*.34,o/2+.012],.26,.26,Math.floor(c()*32)),t.at(-i/2-.012,a*.45,0,-n7/2,()=>t.card([0,0,0],.28,.28,Math.floor(c()*32)))});e(-.75,0,0,1.2,.7,.8),e(.65,0,.05,1.3,.55,.85,.06),e(-.7,.7,0,1,.5,.65,-.07),e(.55,.55,0,.7,.75,.6,.12),t.at(.1,1.2,.1,.5,()=>{t.geo(K(.3,.2,.16,.03,2),[-.8,.12,0],r7,i7),t.geo(J([[0,0],[.075,0],[.075,.1],[.09,.12],[.09,.24],[.07,.24],[0,.2]],16),[-.8,.12,.08],r7,p7,{r:[n7/2,0,0]}),t.box([-.8,.24,0],[.09,.05,.1],i7)});for(let e=0;e<3;e++)t.line([1.65,1.35,0],[1.65+Math.cos(e*2.1)*.42,0,Math.sin(e*2.1)*.42],.022,i7);t.geo(K(.2,.24,.16,.03,1),[1.65,1.45,0],r7,u7)}),e.sign(33.2,1.78,-15,-.5,1.7,.3,i7,[[`CONCERTS, LIVE`,G.disp,.9,u7]],{double:!0}),t.line([32.6,1.2,-15.2],[32.6,1.7,-15.2],.02,i7),t.line([33.8,1.2,-14.9],[33.8,1.7,-14.9],.02,i7),e.work(`concerts`,[33.3,.8,-15],[3.2,1.7,1.2],{my:2.15}),e.block(33.35,-15,3.2,1.3,-.25),e.frame(`yt-`+E8.khfilm.video,33,1.75,d+.06,0,1.35,{border:i7}),e.sign(33,2.68,d+.07,0,2.6,.34,i7,[[`C2: final foundfootage`,G.disp,.9,`#e6b32a`]]),e.work(`khfilm`,[33,1.8,d+.2],[2.8,1.8,.5],{my:3,mz:d+.6}),e.frame(`yt-`+E8.khvp.video,f-.06,1.75,-27,-n7/2,1.35,{border:i7}),e.sign(f-.07,2.68,-27,-n7/2,2.4,.34,i7,[[`Visually Pleasing`,G.disp,.95,d7]]),e.work(`khvp`,[f-.2,1.8,-27],[.5,1.8,2.6],{my:3,mx:f-.6}),t.box([f-.05,1.75,-22.4],[.08,1.9,4.7],a7,{pat:4}),[`nz-1`,`nz-4`,`nz-5`].forEach((t,n)=>e.frame(t,f-.11,1.75,-20.9-n*1.5,-n7/2,t===`nz-1`?1.35:1.05,{border:d7,tilt:(n-1)*.04})),e.work(`nomizo`,[f-.2,1.75,-22.4],[.5,1.7,4.4],{my:2.95,mx:f-.6}),t.at(f-.5,0,-16.6,-n7/2,()=>{for(let e of[-2.6,-.9,.8,2.5])for(let n of[-.35,.35])t.box([e,1.3,n],[.08,2.6,.08],c7);for(let e=0;e<3;e++){t.box([-.05,.5+e*.85,0],[5.2,.08,.78],g7);let n=-2.45;for(;n<2.2;){let r=.34+c()*.3,i=.3+c()*.36;c()<.3?E(n+.25,.54+e*.85,0,l([s7,c7,d7,u7]),.7):c()<.3?T(n+.16,.54+e*.85,.1,l([u7,s7,l7])):Ex(t,n+r/2,.54+e*.85,.03,(c()-.5)*.12,r,i,.5,l([_7,`#c9a878`,d7]),l([s7,m7,`#d9c9a0`])),n+=r+.08}}}),e.block(f-.5,-16.6,1,5.4),o(e,26.3,.42,-21.9,r),wx(t,26.3,0,-21.95,.2,.5,.4,.4,u7,`#b0841f`),t.box([26.3,.405,-21.95],[.5,.02,.4],a7),e.block(26.3,-21.95,.5,.5),e.sign(28,2.8,p-.16,n7,2.4,.32,i7,[[`back to the Bar`,G.hand,.85,`#e6b32a`,`700`]]),e.hot(`door-cinema`,`Back to the Bar`,[28,1.4,p],[2.2,2.8,.5],()=>r.go(`cinema`),{mark:!1,door:`cinema`})},table:function(e,t,n,r,i,{shaker:a}){e.baked([`dining-shell`,`dining-big`,`dining-small`,`chefs-shell`,`chefs-big`,`chefs-small`],`dining`,{a:[-9,0,-48],b:[9,3.7,-32],c:[0,1.5,-40.4]}),n.box([0,-.1,-19],[2.4,.2,26],`#5a3b2a`,{pat:4}),n.box([0,3,-19],[2.4,.2,26],`#d8c9ac`);for(let e of[-1,1]){n.box([e*1.3,1.45,-19],[.2,2.9,26],`#33463f`),n.box([e*1.18,.5,-19],[.06,1,26],`#22332d`),n.box([e*1.17,1.02,-19],[.08,.05,26],`#c1913f`);for(let n=-8;n>-31;n-=3.2)t.sph([e*1.08,1.95,n],.09,`#ffd9a0`,{em:1}),t.box([e*1.16,1.8,n],[.05,.3,.12],`#c1913f`)}for(let e=0;e<7;e++)t.box([0,2.88,-8.4-e*3.4],[.5,.03,1.1],`#fff0d0`,{em:.8});let o=vb(64,256,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`#dcecf5`),r.addColorStop(.6,`#fff4df`),r.addColorStop(1,`#ffdca6`),e.fillStyle=r,e.fillRect(0,0,t,n)});e.add(yb(e.idx,o,18,5,{unlit:1}),-9.7,2,-40,aw/2);let s=(t,n,r,i,a,o,s=900,c=1.4)=>{let l=vb(Math.round(r*s),Math.round(i*s),(e,n,r)=>{e.fillStyle=sw,e.fillRect(0,0,n,r);let i=eb(t*99+5);for(let t=0;t<900;t++)e.fillStyle=`rgba(${i()<.5?`120,90,60`:`255,255,255`},${i()*.07})`,e.fillRect(i()*n,i()*r,1+i()*9,1+i()*2);o(e,n,r)}),u=yb(e.idx,l,r,i,{unlit:.85});return u.rotation.order=`YXZ`,u.position.set(t,.7685,n),u.rotation.set(-aw/2,a,0),u.scale.setScalar(c),e.g.add(u),u},c=(e,t,n,r,i,a,o=ow,s=`center`)=>{e.font=`${r}px ${n}`,e.textAlign=s,e.fillStyle=o,e.fillText(t,i,a)};s(-.62,-39.83,.21,.3,.16,(e,t,n)=>{e.strokeStyle=`#9c3b22`,e.lineWidth=3,e.strokeRect(10,10,t-20,n-20),c(e,`BHAIDA'S`,G.disp,34,t/2,56,`#9c3b22`),c(e,`one cook, eight courses`,G.hand,13,t/2,78),[`1 Salt`,`2 Ice, 19 cubes`,`3 A pickled song`,`4 Good paper`,`5 Silver leaf`,`6 Bass, reduced`,`7 Icing`,`8 Selvedge`].forEach((n,r)=>c(e,n,G.hand,16,t/2,106+r*18)),c(e,`the bill is a conversation`,G.hand,13,t/2,n-20,`#9c3b22`)}),[[`Email`,`say hello`,-.48,-40.21,.12,`#1f6a4a`],[`LinkedIn`,`the ironed shirt`,.48,-40.2,-.1,`#1f4f8a`],[`GitHub`,`the recipes`,-.2,-40.4,-.05,`#231a16`],[`Instagram`,`the plating`,.11,-40.41,.05,`#a02a63`]].forEach(([t,n,i,a,o,l],u)=>{s(i,a,.2,.09,o,(e,r,i)=>{e.fillStyle=l,e.fillRect(0,0,10,i),c(e,t,G.disp,t.length>8?28:34,22,42,l,`left`),c(e,n,G.hand,17,22,66,ow,`left`)}),e.hot(`b`+t.toUpperCase(),[`Send an email`,`Open LinkedIn`,`Open GitHub`,`Open Instagram`][u],[i,.8,a],[.3,.12,.16],()=>r.link(u),{mark:!1})});let l=.785,u=[0,-40.04],d=[`line`,`cold`,`lab`,`office`,`cinema`,`dishpit`,`pastry`,`dock`],f=[e=>{for(let t=0;t<9;t++)e.geo(K(.008,.007,.009,.002,1),[Math.cos(t*2.4)*.004*t,.004,Math.sin(t*2.4)*.004*t],[1,1,1],`#fbf8f2`)},e=>{for(let t=0;t<4;t++)e.geo(K(.021,.02,.021,.004,2),[t%2*.023-.011,.01+(t===3?.02:0),(t>>1)*.022-.01],[1,1,1],`#cfeaf0`,{r:[0,t*.4,0]})},e=>{for(let t=0;t<5;t++)e.geo(dx([[-.022,.006,0],[-.008,.014,.006],[.01,.008,-.004],[.022,.012,.004]],.0045,8),[0,0,t*.009-.018],[1,1,1],[`#b5327a`,`#d9548f`,`#8f2a6a`][t%3],{r:[0,t*.25,0]})},e=>{for(let t=0;t<4;t++)e.geo(K(.044,.0022,.03,.001,1),[0,.002+t*.0026,0],[1,1,1],t%2?`#f7efdd`:`#e6cf9f`,{r:[0,t*.2,0]})},e=>{e.geo(J([[0,0],[.02,0],[.022,.006],[.02,.018],[.012,.022],[0,.023]],24),[0,0,0],[1,1,1],`#6b3a22`),e.geo(K(.014,.001,.012,4e-4,1),[0,.0235,0],[1,1,1],`#e4e9ee`,{r:[.1,.4,.12]})},e=>{e.geo(J([[0,.002],[.024,.003],[.026,.001],[0,0]],30),[0,0,0],[1,1,1],`#3a1220`);for(let t=0;t<6;t++)e.sph([Math.cos(t)*.031,.002,Math.sin(t*1.3)*.031],[.004,.002,.004],`#3a1220`,{n:10})},e=>{e.geo(J([[0,0],[.016,0],[.02,.016],[0,.018]],20),[0,0,0],[1,1,1],`#c98a4a`),e.geo(J([[.02,.016],[.021,.021],[.015,.027],[.014,.031],[.006,.037],[0,.043]],20),[0,0,0],[1,1,1],`#f3b6c6`),e.sph([0,.045,0],.006,`#c4243a`,{n:12})},e=>{for(let t=0;t<3;t++)e.geo(K(.036,.005,.014,.002,1),[0,.003+t*.005,0],[1,1,1],[`#27406e`,`#ece6d8`,`#27406e`][t],{r:[0,t*.15,0]})}].map((t,n)=>{let r=new fb(e.idx);t(r);let i=r.mesh();i.matrixAutoUpdate=!0;let a=n/8*6.283-aw/2;return i.scale.setScalar(1.45),e.add(i,u[0]+Math.cos(a)*.098,l,u[1]+Math.sin(a)*.098,-a),i.visible=!1,i});e.showPlate=e=>f.forEach((t,n)=>t.visible=e.has(d[n])),e.dish=[0,l,u[1]],e.hot(`finish`,`Your plate: say hello`,[0,.8,u[1]],[.44,.12,.44],()=>r.open(`contact`),{my:1.05}),e.block(0,-41,3,3);for(let[t,n]of[[-1.62,-41.98],[1.62,-41.98],[-1.62,-40.02],[1.62,-40.02],[-5.4,-44.9],[5.4,-45],[-5.6,-38.6],[5.6,-39]])e.block(t,n,t*t>9?1.5:.7,t*t>9?1.5:.7);e.block(8.7,-40,.8,3.4),a(e,.56,.76,-40.95,r),e.sign(0,2.95,-32.02,aw,2,.3,`#22332d`,[[`back to the Line`,G.hand,.85,`#f0d79a`,`700`]]),e.hot(`door-line-t`,`Back to the Line`,[0,1.4,-31.6],[2.2,2.8,.5],()=>r.go(`line`),{mark:!1,door:`line`}),e.lights.push([0,2.2,-41,.5])}},aT={alley:[2,0,12.4,.05,`smoke`],line:[0,0,-.8,0,`plate`],cold:[-27.3,0,-1.55,1.25,`cold`],lab:[-10.95,0,-23.45,0,`stir`],office:[-22,-.36,16.6,Math.PI/2,`sit`],cinema:[33.35,0,3.62,-Math.PI/2,`smoke`],dishpit:[7.3,0,-24.55,2.5,`stir`],pastry:[16.6,0,16.75,.25,`stir`],dock:[25.9,0,-23.2,.3,`traffic`],table:[0,-.36,-42.8,0,`sit`]},oT=(e,t)=>{let n=hb(t,0,.5),r=e=>n.getObjectByName(t+e),i={t:r(`Torso`),h:r(`Head`),aL:r(`ArmL`),aR:r(`ArmR`),fL:r(`ForeL`),fR:r(`ForeR`),lL:r(`LegL`),lR:r(`LegR`),sL:r(`ShinL`),sR:r(`ShinR`)};return e.add(n),{o:n,j:i,home:n.position.y}},sT=class{constructor(e){Object.assign(this,oT(e,`guest`)),this.o.visible=!1,this.yaw=0,this.gait=0}update(e,t,n,r,i,a){let{o,j:s}=this;if(o.visible=a,!a)return;o.userData.mat.uniforms.uRoom.value=i;let c=Math.atan2(Math.sin(n.yaw+Math.PI-this.yaw),Math.cos(n.yaw+Math.PI-this.yaw));this.yaw+=c*Math.min(1,t*10);let l=Math.min(1,r/2);this.gait+=r*t*2.6;let u=Math.sin(this.gait)*l,d=Math.cos(this.gait)*l;o.position.set(n.x,this.home+Math.abs(d)*.025,n.z),o.rotation.y=this.yaw;for(let e in s)s[e].rotation.set(0,0,0);s.lL.rotation.x=-u*.55,s.lR.rotation.x=u*.55,s.sL.rotation.x=Math.max(0,d)*.8+.04,s.sR.rotation.x=Math.max(0,-d)*.8+.04,s.aL.rotation.x=u*.45,s.aR.rotation.x=-u*.45,s.fL.rotation.x=s.fR.rotation.x=-.18-.25*l,s.t.rotation.x=.05*l,s.h.rotation.y=Math.sin(e*.5)*.2*(1-l)}},cT=class{constructor(e){this.figs={toy:oT(e,`chef`),man:oT(e,`tall`)},this.talk=0,this.room=null,this.use(`man`)}use(e){for(let t in this.figs)this.figs[t].o.visible=t===e;Object.assign(this,this.figs[e])}place(e,t){this.room!==e&&(this.room=e,this.use(e===`alley`?`toy`:`man`),this.o.userData.mat.uniforms.uRoom.value=t)}head(){let[e,t,n]=aT[this.room];return[e,t+1.75,n]}update(e,t,n,r){if(!this.room)return;r&&(e=1);let[i,a,o,s,c]=aT[this.room],l=this.j,u=this.o,d=Math.sin(e*2);for(let e in l)l[e].rotation.set(0,0,0);if(u.position.set(i,a+this.home+d*.006,o),u.rotation.set(0,s,0),l.t.rotation.set(.03+d*.012,0,0),l.aL.rotation.z=.12,l.aR.rotation.z=-.12,c===`smoke`){let t=Math.max(0,Math.sin(e*.55))**.4;l.aR.rotation.set(-.5-t*.75,0,.1+t*.25),l.fR.rotation.set(-.5-t*1.5,0,.35*t),l.aL.rotation.set(.1,0,.25),l.fL.rotation.set(-.5,0,-.5),l.lL.rotation.x=-.18,l.sL.rotation.x=.25,l.t.rotation.y=-.12}if(c===`plate`){let t=Math.sin(e*3);l.t.rotation.x=.1,l.aR.rotation.set(-.65+t*.08,0,.1),l.fR.rotation.set(-.95-t*.12,0,.3),l.aL.rotation.set(-.55-t*.06,0,-.05),l.fL.rotation.set(-1+t*.1,0,-.35)}if(c===`cold`){let t=Math.sin(e*24)*.012;l.aL.rotation.set(-.75,0,.1),l.fL.rotation.set(-1.2,0,-1.15),l.aR.rotation.set(-.85,0,-.1),l.fR.rotation.set(-1.15,0,1.15),u.position.x+=t,l.h.position.z=0}if(c===`lotus`&&(u.position.y+=Math.sin(e*.9)*.16,u.rotation.y=s+Math.sin(e*.3)*.3,l.lL.rotation.set(-1.45,.5,.55),l.lR.rotation.set(-1.45,-.5,-.55),l.sL.rotation.set(1.9,0,-.9),l.sR.rotation.set(1.9,0,.9),l.aL.rotation.set(-.5,0,.55),l.aR.rotation.set(-.5,0,-.55),l.fL.rotation.x=l.fR.rotation.x=-.7),c===`sit`&&(l.lL.rotation.set(-1.5,0,.12),l.lR.rotation.set(-1.5,0,-.12),l.sL.rotation.x=1.45,l.sR.rotation.x=1.45,l.aL.rotation.set(-.7,0,.15),l.fL.rotation.set(-.8,0,-.3),l.aR.rotation.set(-.75,0,-.1),l.fR.rotation.set(-1.3-Math.max(0,Math.sin(e*.5))*.9,0,.4)),c===`bath`&&(u.rotation.x=-.12,l.lL.rotation.set(-2.15,0,.16),l.lR.rotation.set(-2.05,0,-.16),l.sL.rotation.x=2,l.sR.rotation.x=1.9,l.aL.rotation.set(-.4,0,.5),l.aR.rotation.set(-.4,0,-.5)),c===`stir`&&(l.t.rotation.x=.12,l.aR.rotation.set(-.8+Math.sin(e*4)*.1,0,Math.cos(e*4)*.1),l.fR.rotation.set(-.8,0,.25+Math.cos(e*4)*.15),l.aL.rotation.set(-.6,0,0),l.fL.rotation.set(-1,0,-.4)),c===`traffic`){let t=Math.sin(e*2.6);l.aL.rotation.set(-.2,0,1.5+t*.1),l.fL.rotation.set(0,0,.2+t*.5),l.aR.rotation.set(-1.5,0,-.1),l.fR.rotation.set(-.5-t*.7,0,0),l.t.rotation.y=t*.14}let f=Math.atan2(n.x-i,n.z-o)-u.rotation.y;f=Math.atan2(Math.sin(f),Math.cos(f)),this.look=(this.look||0)+(Math.max(-1.1,Math.min(1.1,f))-(this.look||0))*Math.min(1,t*4),this.talk=Math.max(0,this.talk-t),l.h.rotation.set((this.talk?Math.sin(e*13)*.05:0)-l.t.rotation.x*.6+(c===`bath`?.12:0),this.look*.75,Math.sin(e*.8)*.03)}},lT=.4,uT=-36,dT=-50,fT=192,pT=184,mT=class{constructor(e,t,n=()=>!0,r=.3){this.walks=e,this.blocks=t.map(e=>[e[0]-r,e[1]-r,e[2]+r,e[3]+r]),this.extra=n,this.grid=new Uint8Array(35328);for(let e=0;e<pT;e++)for(let t=0;t<fT;t++)this.grid[e*fT+t]=+!!this.free(uT+t*lT,dT+e*lT)}free(e,t){let n=n=>e>n[0]&&e<n[2]&&t>n[1]&&t<n[3];return this.walks.some(n)&&!this.blocks.some(n)&&this.extra(e,t)}move(e,t,n){let r=Math.ceil(Math.hypot(t,n)/.12);for(let i=0;i<r;i++)this.free(e.x+t/r,e.z)&&(e.x+=t/r),this.free(e.x,e.z+n/r)&&(e.z+=n/r)}nearest(e,t){let n=Math.round((e-uT)/lT),r=Math.round((t-dT)/lT),i=null,a=1e9;for(let o=0;o<14&&!(i&&o*lT>Math.sqrt(a)+lT);o++)for(let s=r-o;s<=r+o;s++)for(let c=n-o;c<=n+o;c++){if(Math.max(Math.abs(c-n),Math.abs(s-r))!==o||c<0||s<0||c>=fT||s>=pT||!this.grid[s*fT+c])continue;let l=(uT+c*lT-e)**2+(dT+s*lT-t)**2;l<a&&(a=l,i=[c,s])}return i}clear(e,t){let n=Math.hypot(t[0]-e[0],t[1]-e[1]),r=Math.ceil(n/.15);for(let n=0;n<=r;n++)if(!this.free(e[0]+(t[0]-e[0])*n/r,e[1]+(t[1]-e[1])*n/r))return!1;return!0}path(e,t,n,r){let i=this.nearest(e,t),a=this.nearest(n,r);if(!i||!a)return null;let o=i[1]*fT+i[0],s=a[1]*fT+a[0],c=new Float32Array(35328).fill(1e9),l=new Int32Array(35328).fill(-1),u=[[0,o]];c[o]=0;let d=e=>{u.push(e);let t=u.length-1;for(;t;){let e=t-1>>1;if(u[e][0]<=u[t][0])break;[u[e],u[t]]=[u[t],u[e]],t=e}},f=()=>{let e=u[0],t=u.pop();if(u.length){u[0]=t;let e=0;for(;;){let t=2*e+1;if(t>=u.length||(t+1<u.length&&u[t+1][0]<u[t][0]&&t++,u[e][0]<=u[t][0]))break;[u[t],u[e]]=[u[e],u[t]],e=t}}return e},p=new Uint8Array(35328);for(;u.length;){let e=f()[1];if(e===s)break;if(p[e])continue;p[e]=1;let t=e%fT,n=e/fT|0;for(let r=-1;r<=1;r++)for(let i=-1;i<=1;i++){if(!i&&!r)continue;let o=t+i,s=n+r,u=s*fT+o;if(o<0||s<0||o>=fT||s>=pT||!this.grid[u]||i&&r&&!(this.grid[n*fT+o]&&this.grid[s*fT+t]))continue;let f=c[e]+(i&&r?1.414:1);f<c[u]&&(c[u]=f,l[u]=e,d([f+Math.hypot(o-a[0],s-a[1]),u]))}}if(l[s]<0&&o!==s)return null;let m=[];for(let e=s;e>=0;e=l[e])m.push([uT+e%fT*lT,dT+(e/fT|0)*lT]);m.reverse(),this.free(e,t)&&(m[0]=[e,t]),this.free(n,r)&&(m[m.length-1]=[n,r]);let h=[m[0]],g=0;for(;g<m.length-1;){let e=m.length-1;for(;e>g+1&&!this.clear(m[g],m[e]);)e--;h.push(m[e]),g=e}return h}},hT=`#111013`,gT=256,_T=[`HALDI`,`TADKA`,`Tawa`,`GRAVY`,`late chai`,`MIRCHI`,`Onion`,`DAAL 2:47`,`SALT`,`Baingan`,`behind!`,`COPPER`,`heat`,`Jeera`,`MIXER`,`naan stop`],vT=[[`#a9cfdd`,`#f0521c`,`#ffffff`],[`#f4a3b0`,`#1f8a4c`,`#f2b51d`],[`#1668c8`,`#ffffff`,`#f4a3b0`],[`#16151a`,`#f0381c`,`#f0381c`],[`#f2b51d`,`#1668c8`,`#f0521c`],[`#f7f4ea`,`#16151a`,`#f0521c`],[`#1f8a4c`,`#f4a3b0`,`#f7f4ea`],[`#f0521c`,`#f7f4ea`,`#1668c8`]];function yT(e,t){let n=eb(t*131+5),[r,i,a]=vT[t%8],o=t%7,s=(t=5,n=hT)=>{e.lineWidth=t,e.strokeStyle=n,e.lineJoin=e.lineCap=`round`},c=(t,r,i,a=12,o=.35)=>{e.beginPath();for(let s=0;s<=a;s++){let c=s/a*6.283,l=i*(1-o/2+n()*o);e.lineTo(t+Math.cos(c)*l,r+Math.sin(c)*l)}e.closePath()};if(e.fillStyle=r,e.fillRect(0,0,gT,gT),s(),o===0){for(let t=0;t<4;t++)e.fillStyle=a,c(30+n()*200,30+n()*190,26+n()*24,14,.5),e.fill(),e.stroke();for(let t=0;t<5;t++)e.beginPath(),e.moveTo(88,96+t*15),e.lineTo(150+n()*24,96+t*15),s(4),e.stroke()}if(o===1){e.fillStyle=i,c(128,142,88,26,.18),e.fill(),e.stroke();for(let t=0;t<34;t++){let t=60+n()*136,r=75+n()*130,i=n()*6.28;e.beginPath(),e.moveTo(t,r),e.quadraticCurveTo(t+Math.cos(i)*9,r+Math.sin(i)*9-5,t+Math.cos(i)*20,r+Math.sin(i)*20),s(4),e.stroke()}}if(o===2){e.fillStyle=i,e.beginPath(),e.moveTo(0,256),e.lineTo(0,170);for(let t=0;t<9;t++)e.lineTo(t*32+10,170-n()*110);e.lineTo(256,256),e.fill(),e.stroke(),e.fillStyle=a,e.beginPath(),e.arc(186,56,26,0,7),e.fill(),e.stroke();for(let t=0;t<60;t++)e.fillStyle=hT,e.fillRect(n()*256,190+n()*66,3,3)}if(o===3){e.fillStyle=i;for(let t of[-1,1])c(128+t*42,128,34,14,.15),e.fill(),e.fillStyle=r,e.beginPath(),e.ellipse(128+t*42-11,122,5,3,0,0,7),e.ellipse(128+t*42+11,122,5,3,0,0,7),e.fill(),e.fillRect(128+t*42-9,140,18,4),e.fillStyle=i,e.beginPath(),e.moveTo(128+t*42-40,215),e.quadraticCurveTo(128+t*42,140,128+t*42+40,215),e.fill()}if(o===4)for(let t=0;t<7;t++)e.fillStyle=[i,a,r][t%3],e.beginPath(),e.arc(128,148,100-t*14,0,7),e.fill(),s(4),e.stroke();if(o===5){e.fillStyle=i,e.beginPath(),e.moveTo(74,215),e.lineTo(74,110),e.lineTo(60,60),e.lineTo(98,86),e.lineTo(150,86),e.lineTo(190,60),e.lineTo(178,112),e.lineTo(178,215),e.closePath(),e.fill(),e.stroke(),e.fillStyle=a;for(let t of[102,150])e.beginPath(),e.arc(t,124,13,0,7),e.fill(),e.stroke();e.beginPath(),e.moveTo(112,158),e.lineTo(140,158),e.stroke()}if(o===6)for(let t=0;t<6;t++)for(let r=0;r<6;r++)(t+r)%2||(e.fillStyle=n()>.5?i:a,e.fillRect(20+t*37,58+r*32,37,32),s(4),e.strokeRect(20+t*37,58+r*32,37,32));e.fillStyle=o===3?i:o===6?hT:[`#16151a`].includes(r)?`#fff`:hT,e.textAlign=`center`,e.textBaseline=`middle`;let l=_T[t%16];e.font=`${t%3?``:`700 `}${l.length>6?36:50}px ${t%3==1?G.hand:t%3?G.disp:G.body}`,e.fillText(l,128,32),s(7),e.strokeRect(0,0,gT,gT)}var bT={32:e=>{e.fillStyle=`#fbfaf2`,e.fillRect(0,0,gT,gT),e.fillStyle=hT,e.font=`700 46px ${G.body}`,e.textAlign=`left`,e.fillText(`Jazz`,24,40)},33:e=>{e.fillStyle=`#f0521c`,e.fillRect(0,0,gT,gT),e.fillStyle=`#fff`,e.font=`700 58px ${G.body}`,e.textAlign=`center`,e.fillText(`Bhaida`,128,100),e.font=`400 34px ${G.body}`,e.fillText(`RECIPES`,128,160)},34:e=>{e.fillStyle=`#c98f4f`,e.fillRect(0,0,gT,gT),e.fillStyle=`#fff`,e.font=`700 52px ${G.body}`,e.textAlign=`center`,e.fillText(`Bhaida`,128,110),e.fillStyle=hT,e.beginPath(),e.roundRect(78,30,100,26,13),e.fill(),e.fillStyle=`#fff`,e.beginPath(),e.roundRect(60,168,136,44,10),e.fill(),e.strokeStyle=hT,e.lineWidth=5,e.stroke(),e.fillStyle=`#1668c8`,e.font=`700 32px ${G.hand}`,e.fillText(`A - B2`,128,192)}},xT=[`A`,`Ache`,`Bh-`,`Chai`,`Dal`,`E-`,`Fry`,`Ghee`,`Haim`,`I-`,`Jeera`,`K/9`,`Lst`,`M`,`Oil`,`Tr.`];function ST(){l4.uAtlas.value=vb(2048,2048,e=>{for(let t=0;t<64;t++){if(e.save(),e.translate(t%8*gT,Math.floor(t/8)*gT),e.beginPath(),e.rect(0,0,gT,gT),e.clip(),e.textBaseline=`middle`,t<32)yT(e,t);else if(bT[t])bT[t](e);else if(t>=48)e.fillStyle=`#fbfaf2`,e.fillRect(0,0,gT,gT),e.fillStyle=hT,e.textAlign=`left`,e.font=`700 78px ${G.hand}`,e.fillText(xT[t-48],22,62);else{e.fillStyle=`#fbfaf2`,e.fillRect(0,0,gT,gT);let n=eb(t*7);e.strokeStyle=hT,e.lineWidth=7;for(let t=0;t<6;t++)e.beginPath(),e.moveTo(24,40+t*36),e.lineTo(90+n()*140,40+t*36),e.stroke()}e.restore()}})}var CT,wT,TT,ET=!1,eE,tE=e=>440*2**((e-69)/12);function nE(e=!ET){if((ET=e)&&!CT){CT=new(window.AudioContext||window.webkitAudioContext),wT=CT.createGain(),wT.gain.value=0;let e=CT.createDynamicsCompressor();wT.connect(e),e.connect(CT.destination);let t=CT.createBuffer(1,CT.sampleRate*2,CT.sampleRate),n=t.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;CT.noise=t;let r=CT.createBufferSource(),i=CT.createBiquadFilter();r.buffer=t,r.loop=!0,i.type=`bandpass`,i.frequency.value=3800,i.Q.value=.5,TT=CT.createGain(),TT.gain.value=.02,r.connect(i),i.connect(TT),TT.connect(wT),TT.f=i,r.start(),lE()}return CT&&(CT.resume(),wT.gain.setTargetAtTime(ET?.7:0,CT.currentTime,.08)),ET}var rE=(e,t,n,r=.2,i=`sine`,a)=>{let o=CT.createOscillator(),s=CT.createGain();o.type=i,o.frequency.setValueAtTime(e,t),a&&o.frequency.exponentialRampToValueAtTime(a,t+n),s.gain.setValueAtTime(0,t),s.gain.linearRampToValueAtTime(r,t+.006),s.gain.exponentialRampToValueAtTime(4e-4,t+n),o.connect(s),s.connect(wT),o.start(t),o.stop(t+n+.02)},iE=(e,t,n,r,i=1,a=`bandpass`)=>{let o=CT.createBufferSource(),s=CT.createBiquadFilter(),c=CT.createGain();o.buffer=CT.noise,o.loop=!0,s.type=a,s.frequency.value=r,s.Q.value=i,c.gain.setValueAtTime(n,e),c.gain.exponentialRampToValueAtTime(4e-4,e+t),o.connect(s),s.connect(c),c.connect(wT),o.start(e,Math.random()),o.stop(e+t+.02)},aE={alley:[45,74,.03,900],line:[48,84,.05,3800],cold:[41,66,.035,500],lab:[50,60,.03,700],office:[53,92,.008,3e3],cinema:[43,78,.02,260],dishpit:[46,72,.04,1500],pastry:[55,96,.02,4200],dock:[44,88,.05,420],table:[52,64,.02,900]},oE=aE.alley,sE=0,cE=0;function lE(){cE=CT.currentTime+.1,eE||=setInterval(()=>{if(!ET||document.hidden)cE=CT.currentTime+.1;else for(;cE<CT.currentTime+.2;){let e=sE%16,[t,n]=oE,r=t+[0,-4,3,-2][Math.floor(sE/16)%4];(e===0||e===7||e===10)&&rE(118,cE,.16,.28,`sine`,42),(e===4||e===12)&&(iE(cE,.13,.09,1900,.8),rE(900,cE,.04,.05,`triangle`)),e%2==0&&iE(cE,.03,e%4?.018:.032,8800,1.4),(e===0||e===6||e===10)&&rE(tE(r-12),cE,.34,.17,`triangle`),(e===2||e===9)&&[0,3,7,10].forEach((e,t)=>rE(tE(r+12+e),cE+t*.012,.7,.028,`sine`)),sE*7%11==0&&rE(tE(r+24+[0,3,5,7,10][sE%5]),cE,.5,.03,`sine`),cE+=60/n/4*(e%2?.9:1.1),sE++}},60)}function uE(e,t=0){if(!ET||!CT)return;let n=CT.currentTime;if(e===`ding`)rE(2093,n,1.4,.2),rE(4227.86,n,.7,.07);else if(e===`step`)iE(n,.06,.05,320+Math.random()*120,1.2);else if(e===`pluck`){let e=tE([57,60,62,64,67,69,72,74][t]);rE(e,n,1.1,.22,`triangle`),rE(e*2.01,n,.5,.07),rE(e*.5,n,.3,.1,`sine`,e*.42)}else e===`beep`?rE(520+t*44,n,.12,.1,`square`):e===`flame`?(iE(n,1,.3,520,.5,`lowpass`),iE(n+.1,.8,.12,5200)):e===`horn`?[349,440,523].forEach((e,r)=>rE(e*(1+t*.06),n+(t?r*.09:0),.32,.07,`sawtooth`)):e===`scratch`?(iE(n,.12,.2,1400,3),iE(n+.16,.2,.18,900,3)):e===`vend`?(iE(n,.3,.09,180,1,`lowpass`),rE(180,n+.32,.1,.25,`triangle`,60),rE(140,n+.52,.12,.22,`triangle`,50)):e===`meow`?(rE(620,n,.16,.09,`sawtooth`,920),rE(920,n+.15,.36,.08,`sawtooth`,520)):e===`squeak`?(rE(1200,n,.09,.15,`square`,1900),rE(1700,n+.11,.1,.12,`square`,1e3)):e===`paper`?(iE(n,.14,.1,5200,.7),iE(n+.07,.1,.07,3200,.7)):e===`spray`?iE(n,.32,.16,6200,.6):e===`stamp`?(rE(120,n,.1,.3,`triangle`,50),iE(n,.05,.12,900)):e===`whoosh`&&iE(n,.7,.12,700,.7)}var Z=e=>document.getElementById(e),dE=e=>String(e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),fE=(e,t)=>`./img/${t?`t-`:``}${e}.webp`,pE,mE,hE=()=>!Z(`panel`).hidden;function gE(){hE()&&(Z(`panel`).hidden=Z(`shade`).hidden=!0,Z(`panel`).innerHTML=``,pE?.(),(mE?.isConnected&&mE!==document.body?mE:Z(`view`)).focus({preventScroll:!0}))}function _E(e,t,{wide:n,close:r}={}){let i=Z(`panel`);return hE()||(mE=document.activeElement),pE=r,i.className=n?`wide`:``,i.innerHTML=`<header><span class="mono">${dE(e)}</span><button class="x">Close</button></header>${t}`,i.hidden=!1,Z(`shade`).hidden=!1,i.scrollTop=0,i.style.animation=`none`,i.offsetWidth,i.style.animation=``,i.querySelector(`.x`).onclick=gE,i.setAttribute(`aria-label`,i.querySelector(`h2`)?.textContent||e),i.focus({preventScroll:!0}),i}var vE=e=>e?.length?`<div class="btns">${e.map(([e,t],n)=>`<a class="btn${n?``:` p`}" href="${dE(t)}"${t.startsWith(`mailto`)?``:` target="_blank" rel="noopener"`}>${dE(e)}</a>`).join(``)}</div>`:``,yE=(e,t)=>`<button class="vid" data-v="${e}" style="background-image:url(${fE(`yt-`+e)})" aria-label="Play ${dE(t)}"><span>Play</span></button>`;function bE(e,t){let n=E8[e],r=n.videos?n.videos.find(e=>e[0]===t)||n.videos[0]:n.video?[n.name,n.video]:null;return`<p class="mono" style="margin:0">${dE(n.kind)}</p><h2>${dE(n.name)}</h2>${n.sub?`<p style="margin:0">${dE(n.sub)}</p>`:``}<p class="role">${dE(n.role)}${n.dates?`<br><span class="mono">${dE(n.dates)}</span>`:``}</p>
  ${r?`<div class="player">${yE(r[1],r[0])}</div>`:``}${n.videos?`<div class="list">${n.videos.map(e=>`<button data-pick="${e[1]}" data-t="${dE(e[0])}" aria-current="${e===r}">${dE(e[0])}</button>`).join(``)}</div>`:``}
  ${n.body.map(e=>`<p>${dE(e)}</p>`).join(``)}${n.facts?`<ul>${n.facts.map(e=>`<li class="f">${dE(e)}</li>`).join(``)}</ul>`:``}${n.groups?n.groups.map(([e,t])=>`<h3>${dE(e)}</h3><p>${dE(t)}</p>`).join(``):``}
  ${n.stack?`<p class="stack">${n.stack.map(dE).join(` + `)}</p>`:``}${n.imgs?`<div class="gal">${n.imgs.map((e,t)=>`<button data-z="${e}" aria-label="Enlarge picture ${t+1} of ${n.imgs.length}"><img src="${fE(e,t>0)}" alt="${dE(n.name)}, picture ${t+1}" loading="lazy"></button>`).join(``)}</div>`:``}${vE(n.links)}`}function xE(e){let t=(e,t,n,r=1)=>{e.innerHTML=`<iframe class="vid" src="https://www.youtube-nocookie.com/embed/${t}?autoplay=${r}&rel=0" title="${dE(n)}" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe>`};e.querySelectorAll(`.vid[data-v]`).forEach(e=>e.onclick=()=>t(e.parentNode,e.dataset.v,e.getAttribute(`aria-label`).slice(5))),e.querySelectorAll(`[data-pick]`).forEach(n=>n.onclick=()=>{e.querySelectorAll(`[data-pick]`).forEach(e=>e.setAttribute(`aria-current`,e===n)),t(e.querySelector(`.player`),n.dataset.pick,n.dataset.t),e.scrollTop=0}),e.querySelectorAll(`[data-z]`).forEach(e=>e.onclick=()=>{let t=document.createElement(`button`);t.id=`zoom`,t.setAttribute(`aria-label`,`Close picture`),t.innerHTML=`<img src="${fE(e.dataset.z)}" alt="${dE(e.firstChild.alt)}">`,t.onclick=()=>{t.remove(),e.focus()},document.body.append(t),t.focus()})}function SE(e,t,n){xE(_E(`${ex[E8[e].room].name} / ${String(Object.keys(E8).indexOf(e)+1).padStart(3,`0`)}`,bE(e,t),n))}function CE(e,t,n){let r=e.size>=t,i=Object.entries(ex).filter(([t,n])=>n.ingredient&&!e.has(t));_E(`Table 1, the bill`,`<h2>${r?`A full plate`:e.size?`Your plate so far`:`An empty plate`}</h2><ul>${Object.entries(ex).filter(([t,n])=>n.ingredient&&e.has(t)).map(([,e])=>`<li class="f">${dE(e.ingredient)}, from ${dE(e.name)}</li>`).join(``)}</ul>
  <p>${r?`You went everywhere. That is every course I know how to cook, on one plate. The bill is one email.`:`Still cooking: ${i.map(([,e])=>dE(e.name)).join(`, `)}. No rush. You can also skip straight to the bill, which is one email.`}</p>${vE(T8.links)}`,n)}function wE(e,t){let n=_E(`The whole menu`,`<h2>${T8.name}</h2><p>${dE(T8.summary)}</p>${vE(T8.links)}<div class="menu" style="margin-top:1.4rem">${Object.entries(ex).filter(([e])=>Object.values(E8).some(t=>t.room===e)).map(([e,t])=>`<section><h3>${dE(t.name)}<small>${dE(t.what)}</small></h3>${Object.entries(E8).filter(([,t])=>t.room===e).map(([e,t])=>`<button class="row" data-w="${e}">${dE(t.name)}<span>${dE(t.role.split(`,`)[0])}</span></button>`).join(``)}<div class="btns" style="margin-top:.5rem"><button class="btn" data-go="${e}">Walk there</button></div></section>`).join(``)}</div>
  <h3>Change the art style of the room you are in</h3><div class="styles">${t4.map((t,n)=>`<button data-s="${n}" style="--a:${t.skyA};--b:${t.skyB}" title="${dE(t.note)}" aria-pressed="${e.current()===n}">${dE(t.name)}</button>`).join(``)}</div><div class="btns"><button class="btn" data-reset>Put every room back in its own style</button><button class="btn" data-go="table">Go to the chef's table</button></div>`,{wide:!0,...t});n.querySelectorAll(`[data-w]`).forEach(e=>e.onclick=()=>SE(e.dataset.w,null,{close:t?.close})),n.querySelectorAll(`[data-go]`).forEach(t=>t.onclick=()=>{gE(),e.go(t.dataset.go)}),n.querySelectorAll(`[data-s]`).forEach(t=>t.onclick=()=>{gE(),e.season(null,null,+t.dataset.s)}),n.querySelector(`[data-reset]`).onclick=()=>{gE(),e.resetStyles()}}var TE=new URLSearchParams(location.search),EE=matchMedia(`(prefers-reduced-motion: reduce)`).matches,eD=matchMedia(`(pointer: coarse)`).matches,tD={};t4.forEach((e,t)=>(tD[e.family]||=[]).push(t)),tD.table=[r4(`photograph`),r4(`sludge-2`),r4(`truck-art`),r4(`watercolour`),r4(`riso`)];var nD={get(e,t){try{return JSON.parse(localStorage.getItem(`kitchen.`+e))??t}catch{return t}},set(e,t){try{localStorage.setItem(`kitchen.`+e,JSON.stringify(t))}catch{}}},rD=Z(`view`),iD=(e,t,n)=>Math.min(n,Math.max(t,e)),aD=(e,t,n)=>(n=iD((n-e)/(t-e),0,1))*n*(3-2*n),oD=e=>Math.atan2(Math.sin(e),Math.cos(e)),sD=Object.entries(ex).filter(([,e])=>e.ingredient).map(([e])=>e),cD=[`line`,`cold`,`lab`,`office`,`cinema`,`dock`,`dishpit`,`pastry`,`table`],Q={x:0,z:17.2,yaw:0,pitch:0,vx:0,vz:0},$={here:`alley`,key:`alley`,walk:null,playing:!1,tour:-1,line:{},got:new Set(nD.get(`got`,[])),seen:new Set(nD.get(`seen`,[])),hover:null,step:0},lD,uD,dD,fD,pD,mD,hD,gD=new hw,_D=new Map,vD=new Em;function yD(e){uD[e].load?.().catch(e=>console.warn(e));for(let{k:t}of uD[e].frames){let e=_D.get(t);e.state||(e.state=1,vD.load(`./img/t-${t}.webp`,t=>{e.t.dispose(),e.t.image=t.image,e.t.needsUpdate=!0,e.state=2},void 0,()=>{e.state=0}))}}var bD={maxTex:()=>lD.r.capabilities.maxTextureSize,image:function(e){if(_D.has(e))return _D.get(e).t;let t=document.createElement(`canvas`);t.width=t.height=4;let n=t.getContext(`2d`);n.fillStyle=`#cfc6b4`,n.fillRect(0,0,4,4);let r=new dr(t);return r.needsUpdate=!0,r.anisotropy=8,_D.set(e,{t:r,state:0}),r},sfx:uE,say:eO,link:e=>{let t=T8.links[e][1];t.startsWith(`mailto`)?location.href=t:window.open(t,`_blank`,`noopener`)},seen:e=>e.work&&$.seen.has(e.workId||e.id),current:()=>lD.u.uCur.value[ex[$.key].n],go:e=>function(e){sO(),gE(),tO(),uE(`whoosh`);let[t,n,r]=Sw[e];oO(t,n,[r,0])}(e),menu:()=>{SD(`line`),wE(bD,{close:CD})},open(e,t){let n=CD;tO(),uE(`paper`),e===`about`?function(e){_E(`Staff file`,`<h2>${T8.name}</h2><p class="role">Also cooks as ${T8.alias}. ${T8.place}.</p><p>${dE(T8.summary)}</p><p>Two sides, one kitchen. The blue tape on the floor leads to the software, the research and the paperwork. The pink tape leads to the films, music, design and clothes.</p>${vE(T8.links)}`,e)}({close:n}):e===`contact`?CE($.got,sD.length,{close:n}):($.seen.add(e),nD.set(`seen`,[...$.seen]),SD(E8[e].room),SE(e,t,{close:n}),history.replaceState(null,``,`#`+e))},chefNext:nO,resetStyles(){for(let e in n4)lD.setStyle(ex[e].n,r4(n4[e]),e===$.key?xD():null);rO()},season(e,t,n){e||=$.key;let r=ex[e].n,i=tD[e]||tD.line,a=lD.u.uCur.value[r];(n??=i[(i.indexOf(a)+1)%i.length])!==a&&(lD.setStyle(r,n,EE?null:t?{x:t[0],y:t[1],z:t[2]}:xD()),uE(`stamp`),e===`line`&&SD(`line`),TD(`${t4[n].name}: ${t4[n].note}`,3200),rO())},spray(e,t,n){let r=n.worldToLocal(t.clone()),{c:i,x:a}=e.userData,o=(r.x/7.2+.5)*i.width,s=(.5-r.y/3)*i.height,c=[`#ff4f8a`,`#2f7bd9`,`#f2b51d`,`#1f9a72`,`#e8432c`,`#7a3f9a`],l=[`BHAIDA`,`hire`,`yes`,`chilli`,`86 it`,`fresh`,`★`,`♥`,`behind!`,`oui`],u=$.step++;a.save(),a.translate(o,s),a.rotate((Math.random()-.5)*.5),a.textAlign=`center`,a.font=`${90+Math.random()*90}px ${G.spray}`,a.fillStyle=`#17131a`,a.fillText(l[u%l.length],6,7),a.fillStyle=c[u%c.length],a.fillText(l[u%l.length],0,0);for(let e=0;e<34;e++){let e=Math.random()*6.3,t=40+Math.random()*130;a.beginPath(),a.arc(Math.cos(e)*t,Math.sin(e)*t*.6,1+Math.random()*5,0,7),a.fill()}a.restore(),e.needsUpdate=!0,uE(`spray`)},paint(e,t,n){let{c:r,x:i}=e.userData,a=r.width;e.userData.on||(e.userData.on=1,i.fillStyle=`#f7ecd2`,i.fillRect(0,0,a,a)),i.save(),i.globalAlpha=.82,i.translate(a*(.15+Math.random()*.7),a*(.15+Math.random()*.7)),i.rotate(Math.random()*6.3);let o=a*(.26-t*.023);if(i.fillStyle=i.strokeStyle=n,i.lineWidth=5+(7-t)*3,i.beginPath(),t%4==0)for(let e=0;e<9;e++){let t=e/9*6.28,n=o*(.7+Math.random()*.6);i.lineTo(Math.cos(t)*n,Math.sin(t)*n)}else t%4==1?i.arc(0,0,o,0,3.6):t%4==2?(i.moveTo(-o*1.6,0),i.bezierCurveTo(-o,-o*2,o,o*2,o*1.6,0)):i.rect(-o,-o*.25,o*2,o*.5);t%4==2?i.stroke():i.fill(),i.globalAlpha=1,i.strokeStyle=`#141210`,i.lineWidth=3,i.stroke(),i.restore(),e.needsUpdate=!0,SD(`lab`)}},xD=()=>({x:Q.x,y:1.6,z:Q.z});function SD(e){!$.got.has(e)&&ex[e].ingredient&&($.got.add(e),nD.set(`got`,[...$.got]),uE(`ding`),uD.table.showPlate($.got),TD($.got.size===sD.length?`Plate full. The chef is waiting at the table.`:`On your plate: ${ex[e].ingredient}`,3600),rO())}function CD(){history.replaceState(null,``,location.pathname+location.search)}var wD;function TD(e,t=5e3){Z(`hint`).textContent=e,Z(`hint`).style.opacity=1,clearTimeout(wD),wD=setTimeout(()=>Z(`hint`).style.opacity=0,t)}var ED;function eO(e,t){if(Z(`say`).innerHTML=``,Z(`say`).append(e),t){let e=document.createElement(`small`);e.textContent=t,Z(`say`).append(e)}Z(`say`).hidden=!1,fD&&(fD.talk=Math.min(4,e.length*.05)),clearTimeout(ED),ED=setTimeout(tO,3200+e.length*70)}function tO(){Z(`say`).hidden=!0}function nO(){let e=tx[$.key],t=$.line[$.key]??0;$.line[$.key]=(t+1)%e.length,eO(e[t],t+1<e.length?`click for more`:``),$.key===`line`&&SD(`line`)}function rO(){let e=ex[$.key],t=t4[bD.current()];Z(`where`).innerHTML=`<b>${e.name}</b><span>${e.what}. Style: ${t.name}</span><i>${sD.map(e=>`<u class="${$.got.has(e)?`on`:``}" title="${ex[e].name}"></u>`).join(``)}</i>`,Z(`where`).setAttribute(`aria-label`,`${e.name}. ${$.got.size} of ${sD.length} stations tasted. Open your plate`)}function iO(){let e=(e,t=0)=>Q.x>=e[0]-t&&Q.x<=e[2]+t&&Q.z>=e[1]-t&&Q.z<=e[3]+t;for(let t in lw)if(e(lw[t]))return[t,null];for(let t in xw)if(e(xw[t][0],.2))return[t,xw[t][0]];return[$.key,null]}function aO(e){$.key=e,gD.enter(e);let t=new Set(dw[e].fp||$.hall?[e,...Cw[e]]:[e]);$.hall&&t.add(xw[e][1]);for(let e in uD)uD[e].g.visible=t.has(e),t.has(e)&&yD(e);lD.rooms=[...t].map(e=>ex[e].n),lD.u.uHere.value=ex[e].n,fD.place(e,ex[e].n),function(e){oE=aE[e]||oE,TT&&(TT.gain.setTargetAtTime(oE[2],CT.currentTime,.6),TT.f.frequency.setTargetAtTime(oE[3],CT.currentTime,.6))}(e),rO(),$.playing&&!$.met?.has(e)&&(($.met||=new Set).add(e),$.tour<0&&setTimeout(()=>$.key===e&&!hE()&&nO(),700))}function oO(e,t,n,r,i=5.2){let a=dD.path(Q.x,Q.z,e,t);if(!a)return r?.();let o=0,s=a.slice(1).map((e,t)=>{let n=Math.hypot(e[0]-a[t][0],e[1]-a[t][1]);return o+=n,n});if(EE||o<.05)return[Q.x,Q.z]=a[a.length-1],n&&(Q.yaw=n[0],Q.pitch=n[1]??0),$.walk=null,r?.();$.walk={pts:a,seg:s,L:o,t:0,T:iD(o/5.5,.45,i),look:n,done:r,from:[Q.yaw,Q.pitch]}}function sO(){gD.look&&(gD.look=null,gD.zoomT=1)}function cO(e,t){let[n,r,i,a]=lw[e.room]||lw[$.key],{x:o,z:s}=e.at;if(e.face!==void 0)return e.face;if(e.room===`lab`||e.room===`table`)return 0;if(t.x<t.z*.5)return o<(n+i)/2?Math.PI/2:-Math.PI/2;if(t.z<t.x*.5)return s<(r+a)/2?0:Math.PI;let c=[[o-n,Math.PI/2],[i-o,-Math.PI/2],[s-r,0],[a-s,Math.PI]].sort((e,t)=>e[0]-t[0])[0];return c[0]<2.6?c[1]:Math.atan2(Q.x-o,Q.z-s)}function lO(e,t){let n=Math.hypot(e.at.x-Q.x,e.at.z-Q.z),r=e.box.getSize(new B),i=iD(Math.max(r.y,Math.max(r.x,r.z)*.55)*1.15+.7,1.7,4.4);if(n<i+1.1&&n>.9&&e.repeat)return t();let a=null,o=1e9,s=cO(e,r),[c,,l]=aT[$.key];for(let t of[1,1.5,2.1])for(let n=0;n<24;n++){let r=i*t,u=s+(n%2?1:-1)*Math.ceil(n/2)*.262,d=e.at.x+Math.sin(u)*r,f=e.at.z+Math.cos(u)*r;if(!dD.free(d,f)||!dD.clear([d,f],[d+(e.at.x-d)*.25,f+(e.at.z-f)*.25]))continue;let p=iD(((c-d)*(e.at.x-d)+(l-f)*(e.at.z-f))/(r*r),0,1),m=Math.hypot(d+(e.at.x-d)*p-c,f+(e.at.z-f)*p-l),h=n*.3+(t-1)*1.6+Math.hypot(d-Q.x,f-Q.z)*.04+(m<.75?3:0);h<o&&(o=h,a=[d,f])}a||=[Q.x,Q.z],!dw[$.key].fp&&!$.hall&&(gD.face(s),gD.look=e.at.clone(),gD.zoomT=iD(Math.max(r.y*1.9,r.x,r.z,1.5)/Math.max(dw[$.key].H,dw[$.key].W/lD.cam.aspect),.22,.8));let u=Math.atan2(-(e.at.x-a[0]),-(e.at.z-a[1])),d=Math.atan2(e.at.y-1.6,Math.hypot(e.at.x-a[0],e.at.z-a[1]))*.8;oO(a[0],a[1],[u,d],t,3)}function uO(e,t){if(e.door||e.id===`chef`)return e.act();lO(e,()=>e.act(t))}var dO=new Set,fO={x:0,y:0};function pO(e,t){let n=e=>dO.has(e),r=iD((n(`KeyD`)||n(`ArrowRight`)&&n(`ShiftLeft`)?1:0)-(n(`KeyA`)||n(`ArrowLeft`)&&n(`ShiftLeft`)?1:0)+fO.x,-1,1),i=iD((n(`KeyW`)||n(`ArrowUp`)?1:0)-(n(`KeyS`)||n(`ArrowDown`)?1:0)-fO.y,-1,1),a=gD.out;if(!hE()&&$.playing){let t=((n(`ArrowLeft`)||n(`KeyQ`)?1:0)-(n(`ArrowRight`)||n(`KeyC`)?1:0))*(n(`ShiftLeft`)?0:1.9)*e;a?gD.drag(t,0):Q.yaw+=t}(r||i)&&!hE()&&$.playing&&($.walk=null,sO());let o=$.walk;if(o){o.t+=e/o.T;let t=aD(0,1,o.t)*o.L,n=t,r=0;for(;r<o.seg.length-1&&n>o.seg[r];)n-=o.seg[r++];let i=o.seg[r]?iD(n/o.seg[r],0,1):1,a=o.pts[r],s=o.pts[r+1];Q.x=a[0]+(s[0]-a[0])*i,Q.z=a[1]+(s[1]-a[1])*i;let c=Math.atan2(-(s[0]-a[0]),-(s[1]-a[1])),l=0,u=o.look?aD(iD(1-3.4/o.L,0,.55),1,t/o.L):0;o.look&&(c+=oD(o.look[0]-c)*u,l=(o.look[1]??0)*u);let d=Math.min(1,e*(o.t>.85?13:6.5));Q.yaw+=oD(c-Q.yaw)*d,Q.pitch+=(l-Q.pitch)*d,o.t>=1&&($.walk=null,o.look&&(Q.yaw=o.look[0],Q.pitch=o.look[1]??0),o.done?.())}else if($.playing&&!hE()){let t=4.3*(n(`ShiftLeft`)?1.7:1),o=Math.max(1,Math.hypot(r,i)),s=a?gD.yaw:Q.yaw,c=Math.sin(s),l=Math.cos(s),u=(r*l-i*c)/o*t,d=(-r*c-i*l)/o*t,f=1-Math.exp(-e*11);Q.vx+=(u-Q.vx)*f,Q.vz+=(d-Q.vz)*f,Math.abs(Q.vx)+Math.abs(Q.vz)>.02&&dD.move(Q,Q.vx*e,Q.vz*e),a&&o&&(r||i)&&(Q.yaw+=oD(Math.atan2(-Q.vx,-Q.vz)-Q.yaw)*Math.min(1,e*12))}let[s,c]=iO(),l=$.hall;$.hall=c,(s!==$.key||l===null!=(c===null))&&aO(s);let u=0,d=c?72:Tw[s]||72,f=innerWidth<innerHeight?d+12:d,p=0;if(c&&!EE){let e=c[2]-c[0]<3?(Q.z-c[1])/(c[3]-c[1]):(Q.x-c[0])/(c[2]-c[0]),n=Math.sin(iD(e,0,1)*Math.PI),r=aD(.06,.94,e)*Math.PI*2;(s===`cold`||s===`dock`)&&(u=r),s===`dishpit`&&(u=aD(0,.42,e)*(1-aD(.58,1,e))*Math.PI),s===`lab`&&(u=-n*Math.PI/2),s===`office`&&(f+=n*38),s===`pastry`&&(u=Math.sin(e*12)*.16*n,f+=n*16),s===`cinema`&&(u=Math.sin(t*9)*.012*n,p=Math.abs(Math.sin(Q.x*5))*.05*n),s===`table`&&(u=r,f+=n*22),s===`line`&&(f+=n*10)}let m=o?o.L/o.T:Math.hypot(Q.vx,Q.vz);$.bob=($.bob||0)+m*e*1.75,m>1&&Math.floor($.bob/Math.PI)!==$.foot&&($.foot=Math.floor($.bob/Math.PI),uE(`step`)),$.fov=EE||!$.fov?f:$.fov+(f-$.fov)*Math.min(1,e*8),dw[s].skew&&!c&&!EE&&(u=dw[s].skew*.35+Math.sin(t*.7)*.012);let h=lD.cam,g=$.intro===void 0?0:1-aD(0,1,$.intro),_=gD.step(e,Q,1.6+p+(EE?0:Math.abs(Math.sin($.bob))*Math.min(m,4)*.009),c,$.fov,u,h.aspect,EE||$.snap);$.snap=0,h.position.set(_.pos[0]-g*4.5,_.pos[1]+g*2.9,_.pos[2]+g*2.6),h.rotation.set(_.pitch-g*.06,_.yaw-g*.3,_.roll,`YXZ`),h.fov=_.fov,h.near=_.near,h.far=_.far,h.updateProjectionMatrix(),h.updateMatrixWorld(),l4.uOff.value=_.off,gD.clip.forEach((e,t)=>l4.uClip.value[t].set(...e)),pD.update(t,e,Q,m,ex[s].n,_.k>.55&&!(gD.look&&!dw[s].top));let v=dw[s].bars&&!c?Math.min(.13,Math.max(0,(1-h.aspect/2.2)/2)*.8):0;lD.f.uBars.value+=(v-lD.f.uBars.value)*Math.min(1,e*4);let[y,b,x]=aT[s];l4.uWho.value[0].set(y,b,x,+!!uD[s].photo),l4.uWho.value[1].set(Q.x,0,Q.z,uD[s].photo&&_.k>.55?1:0)}var mO=new dg,hO=new z,gO=new B,_O={id:`chef`,label:`Talk to Bhaida`,box:new ha,at:new B,act:nO},vO=()=>[...uD[$.key].hots,...$.hall?uD[xw[$.key][1]].hots:[],_O];function yO(e,t){hO.set(e/innerWidth*2-1,1-t/innerHeight*2),mO.setFromCamera(hO,lD.cam);let n=null,r=1e9,i;for(let e of vO()){let t=mO.ray.intersectBox(e.box,gO);if(!t)continue;let a=e.box.containsPoint(lD.cam.position)?0:Math.max(0,t.distanceTo(lD.cam.position)-gD.off);if(!gD.out&&a>(e.door?24:17))continue;let o=e.box.getSize(new B).length();a+=o*.12,e.door&&(a+=.8),a<r&&(r=a,n=e,i=t.clone())}return n&&{h:n,pt:i}}function bO(e,t,n){if(e!==$.hover&&($.hover=e,rD.classList.toggle(`hot`,!!e),Z(`label`).classList.toggle(`on`,!!e),e&&(Z(`label`).textContent=e.label)),e){let e=Z(`label`),r=e.offsetWidth;e.style.transform=`translate(${iD(t+16,6,innerWidth-r-6)}px,${iD(n-40,6,innerHeight-40)}px)`}}function xO(){let e=null,t=null;rD.addEventListener(`pointerdown`,t=>{!e&&$.playing&&(rD.setPointerCapture(t.pointerId),e={id:t.pointerId,x:t.clientX,y:t.clientY,m:0},rD.focus({preventScroll:!0}))}),rD.addEventListener(`pointermove`,t=>{if(e&&t.pointerId===e.id){let n=t.clientX-e.x,r=t.clientY-e.y;if(e.m+=Math.abs(n)+Math.abs(r),e.x=t.clientX,e.y=t.clientY,e.m>7){$.walk&&$.walk.look&&!$.walk.done&&($.walk.look=null);let e=eD?.0052:.0036;gD.out?(sO(),gD.drag(-n*e*1.2,-r*e*.8)):(Q.yaw+=n*e,Q.pitch=iD(Q.pitch+r*e,-1.1,1.1)),rD.classList.add(`drag`),bO(null)}}else $.playing&&t.pointerType!==`touch`&&($.mx=t.clientX,$.my=t.clientY)});let n=t=>{if(!e||t.pointerId!==e.id)return;let n=e.m<=7&&t.type===`pointerup`;if(e=null,rD.classList.remove(`drag`),!n||hE())return;let r=yO(t.clientX,t.clientY);if(r)return tO(),uO(r.h,r.pt);let i=mO.ray.intersectPlane(new os(new B(0,1,0),0),gO);i&&i.distanceTo(lD.cam.position)-gD.off<40&&dD.nearest(i.x,i.z)&&(hD.position.set(i.x,.03,i.z),hD.userData.t=1,sO(),oO(i.x,i.z,null))};rD.addEventListener(`pointerup`,n),rD.addEventListener(`pointercancel`,n),rD.addEventListener(`pointerleave`,()=>{$.mx=null,bO(null)}),addEventListener(`keydown`,e=>{if(!(e.ctrlKey||e.metaKey||e.altKey)){if(e.key===`Escape`){if(Z(`zoom`))return Z(`zoom`).click();gE(),tO()}else if(hE()){if(e.key===`Tab`){let t=[...Z(`panel`).querySelectorAll(`button,a,iframe`)];if(!t.length)return;e.shiftKey&&(document.activeElement===t[0]||document.activeElement===Z(`panel`))?(e.preventDefault(),t.at(-1).focus()):!e.shiftKey&&document.activeElement===t.at(-1)&&(e.preventDefault(),t[0].focus())}}else if($.playing&&!e.target.closest?.(`button`)){if(e.code===`KeyM`)return bD.menu();if(e.code===`KeyE`||e.code===`Enter`){let e=$.hover?{h:$.hover,pt:$.hover.at.clone()}:yO(innerWidth/2,innerHeight/2);e&&uO(e.h,e.pt)}else/^(Key[WASDQC]|Arrow|Shift)/.test(e.code)&&(dO.add(e.code),e.code.startsWith(`Arrow`)&&e.preventDefault())}}}),rD.addEventListener(`wheel`,e=>{gD.out&&!hE()&&(e.preventDefault(),gD.zoomT=iD(gD.zoomT*Math.exp(e.deltaY*.0012),.25,1.6))},{passive:!1}),addEventListener(`keyup`,e=>dO.delete(e.code)),addEventListener(`blur`,()=>dO.clear());let r=Z(`stick`),i=r.firstElementChild,a=e=>{let t=r.getBoundingClientRect(),n=(e.clientX-t.left-t.width/2)/44,a=(e.clientY-t.top-t.height/2)/44,o=Math.hypot(n,a);o>1&&(n/=o,a/=o),fO.x=n,fO.y=a,i.style.transform=`translate(${n*34}px,${a*34}px)`};r.addEventListener(`pointerdown`,e=>{t=e.pointerId,r.setPointerCapture(t),a(e)}),r.addEventListener(`pointermove`,e=>e.pointerId===t&&a(e));for(let e of[`pointerup`,`pointercancel`])r.addEventListener(e,()=>{t=null,fO.x=fO.y=0,i.style.transform=``});Z(`say`).onclick=()=>{tO(),($.tour>=0||($.line[$.key]??0)>0)&&nO()},Z(`shade`).onclick=gE,Z(`bMenu`).onclick=bD.menu,Z(`where`).onclick=()=>bD.open(`contact`),Z(`bSound`).onclick=()=>{let e=nE();Z(`bSound`).textContent=`Sound: `+(e?`on`:`off`),Z(`bSound`).setAttribute(`aria-pressed`,e)},Z(`bTour`).onclick=SO,addEventListener(`resize`,()=>lD.resize()),Z(`enter`).onclick=()=>CO(),Z(`quick`).onclick=()=>{CO(!0),bD.menu()}}function SO(){$.tour=($.tour+1)%cD.length;let e=cD[$.tour];Z(`bTour`).textContent=$.tour+1<cD.length?`Next: `+ex[cD[$.tour+1]].name:`Tour again`;let[t,n,r]=Sw[e];gE(),tO(),uE(`whoosh`),$.line[e]=0,oO(t,n,[r,0],()=>setTimeout(nO,200)),$.tour+1===cD.length&&($.tour=-1)}function CO(e){Z(`intro`).classList.add(`gone`),setTimeout(()=>Z(`intro`).hidden=!0,650),Z(`hud`).hidden=!1,eD&&(Z(`stick`).hidden=!1),$.playing=!0,$.soundSet||($.soundSet=1,nE(!0),Z(`bSound`).textContent=`Sound: on`,Z(`bSound`).setAttribute(`aria-pressed`,!0)),rD.focus({preventScroll:!0}),e||($.met=new Set([$.key]),setTimeout(()=>!hE()&&nO(),900),TD(eD?`Chillies mark things you can touch. Tap the door to go in.`:`Chillies mark things you can touch. Click the door to go in.`,9e3))}var wO=0,TO=0,EO=0;function ek(e){requestAnimationFrame(ek);let t=(e-wO)/1e3;if(wO=e,document.hidden)return;let n=Math.min(t,.05),r=l4.uTime.value=$.freeze??(EE?0:e/1e3);$.intro!==void 0&&$.playing&&($.intro=Math.min(1,$.intro+n/(EE?.01:2.4))),pO(n,r);let i=uD[$.key];for(let e in uD)if(uD[e].g.visible)for(let t of uD[e].ticks)t(r,n);fD.update(r,n,Q,EE);let[a,o,s]=aT[$.key];_O.at.set(a,o+1.5,s),_O.box.setFromCenterAndSize(_O.at,gO.set(.8,1.5,.8));let c=l4.uLights.value;for(let e=0;e<6;e++){let t=i.lights[e];t?c[e].set(t[0],t[1],t[2],t[3]*(1+.06*Math.sin(r*9+e*3))):c[e].set(0,-99,0,0)}tk(r),hD.userData.t=Math.max(0,(hD.userData.t||0)-n*1.6),hD.scale.setScalar(hD.userData.t?.25+(1-hD.userData.t)*.3:1e-4),$.playing&&$.mx!=null&&!hE()&&!eD&&EO%3==0&&!rD.classList.contains(`drag`)&&bO(yO($.mx,$.my)?.h||null,$.mx,$.my),hE()&&bO(null),lD.render(n,Q,$.hall?null:ww[$.key]),EO++,!TE.has(`q`)&&EO>30&&t<.2&&(TO=TO*.96+t*.04)>.027&&lD.scale>.5&&(lD.scale*=.84,lD.resize(),TO=.012,EO=0)}function tk(e){let t=uD[$.key].photo?[]:uD[$.key].steam||[],n=tk.d||=new vi;for(let r=0;r<36;r++){let i=t[r%Math.max(1,t.length)],a=(e*.22+r*.137)%1;i?(n.position.set(i[0]+Math.sin(r*9+a*3)*.16*(1+a),i[1]+a*1.5,i[2]+Math.cos(r*5+a*2)*.14),n.scale.setScalar(Math.sin(a*Math.PI)*(.035+.085*a)+1e-4)):n.scale.setScalar(1e-4),n.updateMatrix(),mD.setMatrixAt(r,n.matrix)}mD.instanceMatrix.needsUpdate=!0,mD.material.uniforms.uRoom.value=ex[$.key].n}function nk(){document.body.dataset.ready=`flat`,Z(`enter`).hidden=!0,Z(`quick`).textContent=`Open the menu`,Z(`quick`).onclick=()=>{Z(`intro`).hidden=!0,wE({go(){},season(){},resetStyles(){},current:()=>-1},{close:()=>{Z(`intro`).hidden=!1}})}}(async function(){xO();try{lD=new v4(rD)}catch(e){return console.warn(e),nk()}+TE.get(`q`)&&(lD.scale=+TE.get(`q`),lD.resize()),await Promise.all([mb(`./props.glb`),mb(`./people.glb`),...[`40px Modak`,`700 40px Mukta`,`40px Mukta`,`40px Kalam`,`700 40px Kalam`,`40px "Martian Mono"`,`700 40px "Martian Mono"`,`40px "Rubik Wet Paint"`].map(e=>document.fonts.load(e,`Aa`))]),ST(),uD=eT(lD.scene,bD),dD=new mT(Object.values(uD).flatMap(e=>e.walks),Object.values(uD).flatMap(e=>e.blocks),void 0),fD=new cT(lD.scene),pD=new sT(lD.scene),mD=new il(new tp(1,9,7),m4({color:`#fbfaf4`,unlit:.55}),36),mD.frustumCulled=!1,lD.scene.add(mD),(hD=new ac(new np(1,.12,6,28).rotateX(Math.PI/2),m4({color:`#ffe14a`,emit:.6}))).scale.setScalar(1e-4),lD.scene.add(hD),uD.table.showPlate($.got);let e=r4(TE.get(`style`));for(let t in n4)lD.setStyle(ex[t].n,e>=0?e:r4(n4[t]));let t=location.hash.slice(1),n=E8[t]?.room||ex[TE.get(`room`)]&&TE.get(`room`);$.intro=+!!n,n&&([Q.x,Q.z,Q.yaw]=Sw[n]),aO(n||`alley`),$.snap=1,window.kitchen={use:uO,p:Q,S:$,P:lD,world:uD,nav:dD,api:bD,chef:fD,view:gD,STYLES:t4,tp(e){$.walk=null,$.snap=1,[Q.x,Q.z,Q.yaw]=Sw[e],Q.pitch=0}};let r=lD.u.uCur.value,i=[...new Set(Object.keys(n4).map(e=>r[ex[e].n]))];await lD.warm([r[ex[$.key].n]],!0),setTimeout(async()=>{for(let e of i)await lD.warm([e])},1500),requestAnimationFrame(e=>{wO=e,ek(e),requestAnimationFrame(()=>{let e=Z(`enter`);e.disabled=!1,e.textContent=`Walk in`,document.body.dataset.ready=1,(n||TE.has(`skip`))&&(CO(!0),t&&E8[t]&&bD.open(t))})}),rD.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),location.reload()})})().catch(e=>{console.error(e),nk()});