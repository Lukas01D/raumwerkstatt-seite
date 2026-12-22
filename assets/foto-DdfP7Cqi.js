import{Dt as e,Nt as t,Pt as n,Wt as r,Zt as i,h as a,m as o,st as s}from"./index-lcr19rcq.js";var c=1e3,l=1001,u=1002,d=1003,f=1004,p=1005,m=1006,h=1007,g=1008,_=1009,v=1010,y=1011,b=1012,x=1013,S=1014,C=1015,w=1016,T=1017,E=1018,D=1020,O=35902,k=35899,A=1021,j=1022,M=1023,N=1026,ee=1027,P=1028,te=1029,ne=1030,re=1031,ie=1033,ae=33776,oe=33777,se=33778,ce=33779,le=35840,ue=35841,de=35842,fe=35843,pe=36196,me=37492,he=37496,ge=37488,_e=37489,ve=37490,ye=37491,be=37808,xe=37809,Se=37810,Ce=37811,we=37812,Te=37813,Ee=37814,et=37815,tt=37816,nt=37817,rt=37818,it=37819,at=37820,ot=37821,st=36492,F=36494,ct=36495,lt=36283,ut=36284,I=36285,dt=36286,L=2300,ft=2301,pt=2302,mt=2303,ht=2400,gt=2401,_t=2402,vt=3200,yt=`srgb`,bt=`srgb-linear`,xt=`linear`,St=`srgb`,Ct=7680,wt=35044,Tt=35048,Et=`300 es`,en=2e3;function tn(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function nn(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function rn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function an(){let e=rn(`canvas`);return e.style.display=`block`,e}var on={};function sn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function cn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=cn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=cn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ln(...e){let t=e.join(` `);t in on||(on[t]=!0,R(...e))}function un(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var dn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},fn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},pn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),mn=Math.PI/180,hn=180/Math.PI;function gn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(pn[e&255]+pn[e>>8&255]+pn[e>>16&255]+pn[e>>24&255]+`-`+pn[t&255]+pn[t>>8&255]+`-`+pn[t>>16&15|64]+pn[t>>24&255]+`-`+pn[n&63|128]+pn[n>>8&255]+`-`+pn[n>>16&255]+pn[n>>24&255]+pn[r&255]+pn[r>>8&255]+pn[r>>16&255]+pn[r>>24&255]).toLowerCase()}function _n(e,t,n){return Math.max(t,Math.min(n,e))}function vn(e,t){return(e%t+t)%t}function yn(e,t,n){return(1-n)*e+n*t}function bn(e){return 2**Math.floor(Math.log2(e))}function xn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function Sn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=xn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Cn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=xn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_n(this.x,e.x,t.x),this.y=_n(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_n(this.x,e,t),this.y=_n(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_n(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_n(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_n(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(En.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(En.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_n(this.x,e.x,t.x),this.y=_n(this.y,e.y,t.y),this.z=_n(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_n(this.x,e,t),this.y=_n(this.y,e,t),this.z=_n(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_n(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Tn.copy(this).projectOnVector(e),this.sub(Tn)}reflect(e){return this.sub(Tn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_n(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tn=new V,En=new wn,H=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ln(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(er.makeScale(e,t)),this}rotate(e){return ln(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(er.makeRotation(-e)),this}translate(e,t){return ln(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(er.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},er=new H,tr=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nr=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),rr=function(){let e={enabled:!0,workingColorSpace:bt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ir(e.r),e.g=ir(e.g),e.b=ir(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ar(e.r),e.g=ar(e.g),e.b=ar(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?xt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[bt]:{primaries:t,whitePoint:r,transfer:xt,toXYZ:tr,fromXYZ:nr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:t,whitePoint:r,transfer:St,toXYZ:tr,fromXYZ:nr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}}),e}();function ir(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ar(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var or,sr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{or===void 0&&(or=rn(`canvas`)),or.width=e.width,or.height=e.height;let t=or.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=or}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=rn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ir(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ir(t[e]/255)*255):t[e]=ir(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},cr=0,lr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cr++}),this.uuid=gn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ur(r[t].image)):e.push(ur(r[t]))}else e=ur(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ur(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?sr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var dr=0,fr=new V,pr=class e extends fn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=l,i=l,a=m,o=g,s=M,c=_,u=e.DEFAULT_ANISOTROPY,d=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dr++}),this.uuid=gn(),this.name=``,this.source=new lr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=u,this.format=s,this.internalFormat=null,this.type=c,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fr).x}get height(){return this.source.getSize(fr).y}get depth(){return this.source.getSize(fr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case c:e.x-=Math.floor(e.x);break;case l:e.x=e.x<0?0:1;break;case u:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case c:e.y-=Math.floor(e.y);break;case l:e.y=e.y<0?0:1;break;case u:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pr.DEFAULT_IMAGE=null,pr.DEFAULT_MAPPING=300,pr.DEFAULT_ANISOTROPY=1;var mr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=_n(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_n(this.x,e.x,t.x),this.y=_n(this.y,e.y,t.y),this.z=_n(this.z,e.z,t.z),this.w=_n(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_n(this.x,e,t),this.y=_n(this.y,e,t),this.z=_n(this.z,e,t),this.w=_n(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_n(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hr=class extends fn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:m,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mr(0,0,e,t),this.scissorTest=!1,this.viewport=new mr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new pr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:m,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new lr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},gr=class extends hr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_r=class extends pr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=d,this.minFilter=d,this.wrapR=l,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},vr=class extends pr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=d,this.minFilter=d,this.wrapR=l,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},yr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/br.setFromMatrixColumn(e,0).length(),i=1/br.setFromMatrixColumn(e,1).length(),a=1/br.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sr,e,Cr)}lookAt(e,t,n){let r=this.elements;return Er.subVectors(e,t),Er.lengthSq()===0&&(Er.z=1),Er.normalize(),wr.crossVectors(n,Er),wr.lengthSq()===0&&(Math.abs(n.z)===1?Er.x+=1e-4:Er.z+=1e-4,Er.normalize(),wr.crossVectors(n,Er)),wr.normalize(),Tr.crossVectors(Er,wr),r[0]=wr.x,r[4]=Tr.x,r[8]=Er.x,r[1]=wr.y,r[5]=Tr.y,r[9]=Er.y,r[2]=wr.z,r[6]=Tr.z,r[10]=Er.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],P=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=br.set(r[0],r[1],r[2]).length(),o=br.set(r[4],r[5],r[6]).length(),s=br.set(r[8],r[9],r[10]).length();i<0&&(a=-a),xr.copy(this);let c=1/a,l=1/o,u=1/s;return xr.elements[0]*=c,xr.elements[1]*=c,xr.elements[2]*=c,xr.elements[4]*=l,xr.elements[5]*=l,xr.elements[6]*=l,xr.elements[8]*=u,xr.elements[9]*=u,xr.elements[10]*=u,t.setFromRotationMatrix(xr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=en,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=en,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},br=new V,xr=new yr,Sr=new V(0,0,0),Cr=new V(1,1,1),wr=new V,Tr=new V,Er=new V,ei=new yr,ti=new wn,ni=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(_n(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-_n(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(_n(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-_n(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(_n(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-_n(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ei.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ei,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ti.setFromEuler(this),this.setFromQuaternion(ti,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER=`XYZ`;var ri=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ii=0,ai=new V,oi=new wn,si=new yr,ci=new V,li=new V,ui=new V,di=new wn,fi=new V(1,0,0),pi=new V(0,1,0),mi=new V(0,0,1),hi={type:`added`},gi={type:`removed`},_i={type:`childadded`,child:null},vi={type:`childremoved`,child:null},yi=!0,bi=!0,xi=class e extends fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ii++}),this.uuid=gn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new ni,r=new wn,i=new V(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new yr},normalMatrix:{value:new H}}),this.matrix=new yr,this.matrixWorld=new yr,this.matrixAutoUpdate=yi,this.matrixWorldAutoUpdate=bi,this.matrixWorldNeedsUpdate=!1,this.layers=new ri,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return oi.setFromAxisAngle(e,t),this.quaternion.multiply(oi),this}rotateOnWorldAxis(e,t){return oi.setFromAxisAngle(e,t),this.quaternion.premultiply(oi),this}rotateX(e){return this.rotateOnAxis(fi,e)}rotateY(e){return this.rotateOnAxis(pi,e)}rotateZ(e){return this.rotateOnAxis(mi,e)}translateOnAxis(e,t){return ai.copy(e).applyQuaternion(this.quaternion),this.position.add(ai.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fi,e)}translateY(e){return this.translateOnAxis(pi,e)}translateZ(e){return this.translateOnAxis(mi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ci.copy(e):ci.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),li.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(li,ci,this.up):si.lookAt(ci,li,this.up),this.quaternion.setFromRotationMatrix(si),r&&(si.extractRotation(r.matrixWorld),oi.setFromRotationMatrix(si),this.quaternion.premultiply(oi.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(z(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hi),_i.child=e,this.dispatchEvent(_i),_i.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gi),vi.child=e,this.dispatchEvent(vi),vi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),si.multiply(e.parent.matrixWorld)),e.applyMatrix4(si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hi),_i.child=e,this.dispatchEvent(_i),_i.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(li,e,ui),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(li,di,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ln(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),yi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ln(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),yi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ln(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),bi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ln(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),bi=e}};xi.DEFAULT_UP=new V(0,1,0);var Si=class extends xi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Ci={type:`move`},wi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ci)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Si;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ti={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Ei={h:0,s:0,l:0},ea={h:0,s:0,l:0};function ta(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rr.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=rr.workingColorSpace){return this.r=e,this.g=t,this.b=n,rr.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=rr.workingColorSpace){if(e=vn(e,1),t=_n(t,0,1),n=_n(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ta(i,r,e+1/3),this.g=ta(i,r,e),this.b=ta(i,r,e-1/3)}return rr.colorSpaceToWorking(this,r),this}setStyle(e,t=yt){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let n=Ti[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}copyLinearToSRGB(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return rr.workingToColorSpace(na.copy(this),e),Math.round(_n(na.r*255,0,255))*65536+Math.round(_n(na.g*255,0,255))*256+Math.round(_n(na.b*255,0,255))}getHexString(e=yt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rr.workingColorSpace){rr.workingToColorSpace(na.copy(this),t);let n=na.r,r=na.g,i=na.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=rr.workingColorSpace){return rr.workingToColorSpace(na.copy(this),t),e.r=na.r,e.g=na.g,e.b=na.b,e}getStyle(e=yt){rr.workingToColorSpace(na.copy(this),e);let t=na.r,n=na.g,r=na.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Ei),this.setHSL(Ei.h+e,Ei.s+t,Ei.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ei),e.getHSL(ea),Ei.s===0&&(Ei.h=ea.h),ea.s===0&&(ea.h=Ei.h);let n=yn(Ei.h,ea.h,t),r=yn(Ei.s,ea.s,t),i=yn(Ei.l,ea.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},na=new U;U.NAMES=Ti;var ra=class extends xi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ia=new V,aa=new V,oa=new V,sa=new V,ca=new V,la=new V,ua=new V,da=new V,fa=new V,pa=new V,ma=new mr,ha=new mr,ga=new mr,_a=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ia.subVectors(e,t),r.cross(ia);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ia.subVectors(r,t),aa.subVectors(n,t),oa.subVectors(e,t);let a=ia.dot(ia),o=ia.dot(aa),s=ia.dot(oa),c=aa.dot(aa),l=aa.dot(oa),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,sa)!==null&&sa.x>=0&&sa.y>=0&&sa.x+sa.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,sa)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,sa.x),s.addScaledVector(a,sa.y),s.addScaledVector(o,sa.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ma.setScalar(0),ha.setScalar(0),ga.setScalar(0),ma.fromBufferAttribute(e,t),ha.fromBufferAttribute(e,n),ga.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ma,i.x),a.addScaledVector(ha,i.y),a.addScaledVector(ga,i.z),a}static isFrontFacing(e,t,n,r){return ia.subVectors(n,t),aa.subVectors(e,t),ia.cross(aa).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ia.subVectors(this.c,this.b),aa.subVectors(this.a,this.b),ia.cross(aa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ca.subVectors(r,n),la.subVectors(i,n),da.subVectors(e,n);let s=ca.dot(da),c=la.dot(da);if(s<=0&&c<=0)return t.copy(n);fa.subVectors(e,r);let l=ca.dot(fa),u=la.dot(fa);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ca,a);pa.subVectors(e,i);let f=ca.dot(pa),p=la.dot(pa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(la,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ua.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ua,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ca,a).addScaledVector(la,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},va=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ba.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ba.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ba.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ba):ba.fromBufferAttribute(r,t),ba.applyMatrix4(e.matrixWorld),this.expandByPoint(ba);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),xa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),xa.copy(e.boundingBox)),xa.applyMatrix4(e.matrixWorld),this.union(xa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ba),ba.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(to),no.subVectors(this.max,to),Sa.subVectors(e.a,to),Ca.subVectors(e.b,to),wa.subVectors(e.c,to),!oo(ao,Sa,Ca,wa,no)))return!1;Ta.subVectors(Ca,Sa),Ea.subVectors(wa,Ca),eo.subVectors(Sa,wa);let t=[0,-Ta.z,Ta.y,0,-Ea.z,Ea.y,0,-eo.z,eo.y,Ta.z,0,-Ta.x,Ea.z,0,-Ea.x,eo.z,0,-eo.x,-Ta.y,Ta.x,0,-Ea.y,Ea.x,0,-eo.y,eo.x,0];return oo(t,Sa,Ca,wa,no)?(ro.crossVectors(Ta,Ea),t=[ro.x,ro.y,ro.z],oo(t,Sa,Ca,wa,no)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ba).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ba).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ya[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ya[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ya[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ya[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ya[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ya[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ya[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ya[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ya)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ya=[new V,new V,new V,new V,new V,new V,new V,new V],ba=new V,xa=new va,Sa=new V,Ca=new V,wa=new V,Ta=new V,Ea=new V,eo=new V,to=new V,no=new V,ro=new V,io=new V,ao=[1,0,0,0,1,0,0,0,1];function oo(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){io.fromArray(e,a);let o=i.x*Math.abs(io.x)+i.y*Math.abs(io.y)+i.z*Math.abs(io.z),s=t.dot(io),c=n.dot(io),l=r.dot(io);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var so=new V,co=new B,lo=0,uo=class extends fn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=wt,this.updateRanges=[],this.gpuType=C,this.version=0,this._normalizationScale=e===void 0?void 0:xn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)co.fromBufferAttribute(this,t),co.applyMatrix3(e),this.setXY(t,co.x,co.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.applyMatrix3(e),this.setXYZ(t,so.x,so.y,so.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.applyMatrix4(e),this.setXYZ(t,so.x,so.y,so.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.applyNormalMatrix(e),this.setXYZ(t,so.x,so.y,so.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)so.fromBufferAttribute(this,t),so.transformDirection(e),this.setXYZ(t,so.x,so.y,so.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Sn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Cn(e,this.array):Math.round(e*t)}},fo=class extends uo{constructor(e,t,n){super(new Uint16Array(e),t,n)}},po=class extends uo{constructor(e,t,n){super(new Uint32Array(e),t,n)}},mo=class extends uo{constructor(e,t,n){super(new Float32Array(e),t,n)}},ho=new va,go=new V,_o=new V,vo=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ho.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;go.subVectors(e,this.center);let t=go.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(go,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_o.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(go.copy(e.center).add(_o)),this.expandByPoint(go.copy(e.center).sub(_o))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yo=0,bo=new yr,xo=new xi,So=new V,Co=new va,wo=new va,To=new V,Eo=new V,es=new V,ts=class e extends fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yo++}),this.uuid=gn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(tn(e)?po:fo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return bo.makeRotationFromQuaternion(e),this.applyMatrix4(bo),this}rotateX(e){return bo.makeRotationX(e),this.applyMatrix4(bo),this}rotateY(e){return bo.makeRotationY(e),this.applyMatrix4(bo),this}rotateZ(e){return bo.makeRotationZ(e),this.applyMatrix4(bo),this}translate(e,t,n){return bo.makeTranslation(e,t,n),this.applyMatrix4(bo),this}scale(e,t,n){return bo.makeScale(e,t,n),this.applyMatrix4(bo),this}lookAt(e){return xo.lookAt(e),xo.updateMatrix(),this.applyMatrix4(xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(So).negate(),this.translate(So.x,So.y,So.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new mo(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new va);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Co.setFromBufferAttribute(n),this.morphTargetsRelative?(Eo.addVectors(this.boundingBox.min,Co.min),es.addVectors(this.boundingBox.max,Co.max),this.boundingBox.expandByPoint(Eo),this.boundingBox.expandByPoint(es)):(this.boundingBox.expandByPoint(Co.min),this.boundingBox.expandByPoint(Co.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(Co.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];wo.setFromBufferAttribute(n),this.morphTargetsRelative?(Eo.addVectors(Co.min,wo.min),es.addVectors(Co.max,wo.max),Co.expandByPoint(Eo),Co.expandByPoint(es)):(Co.expandByPoint(wo.min),Co.expandByPoint(wo.max))}Co.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)To.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(To));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)To.fromBufferAttribute(a,t),o&&(So.fromBufferAttribute(e,t),To.add(So)),r=Math.max(r,n.distanceToSquared(To))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new uo(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new uo(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)To.fromBufferAttribute(e,t),To.normalize(),e.setXYZ(t,To.x,To.y,To.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new uo(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ns=new V,rs=new V,is=new H,as=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ns.subVectors(n,t).cross(rs.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ns),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||is.getNormalMatrix(e),r=this.coplanarPoint(ns).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},os=0,ss=class extends fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:os++}),this.uuid=gn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ct,this.stencilZFail=Ct,this.stencilZPass=Ct,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new as().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},cs=new V,ls=new V,us=new V,ds=new V,fs=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=cs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cs.copy(this.origin).addScaledVector(this.direction,t),cs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ls.copy(e).add(t).multiplyScalar(.5),us.copy(t).sub(e).normalize(),ds.copy(this.origin).sub(ls);let i=e.distanceTo(t)*.5,a=-this.direction.dot(us),o=ds.dot(this.direction),s=-ds.dot(us),c=ds.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ls).addScaledVector(us,d),f}intersectSphere(e,t){if(e.radius<0)return null;cs.subVectors(e.center,this.origin);let n=cs.dot(this.direction),r=cs.dot(cs)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,cs)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,P=C/w,te=1/w,ne=T-ee*D,re=E-P*D,ie=O-ee*A,ae=k-P*A,oe=j-ee*N,se=M-P*N,ce=oe*ae-se*ie,le=ne*se-re*oe,ue=ie*re-ae*ne;if(r){if(ce<0||le<0||ue<0)return null}else if((ce<0||le<0||ue<0)&&(ce>0||le>0||ue>0))return null;let de=ce+le+ue;if(de===0)return null;let fe=te*(ce*D+le*A+ue*N);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ps=class extends ss{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ms=new yr,hs=new fs,gs=new vo,_s=new V,vs=new V,ys=new V,bs=new V,xs=new V,Ss=new V,Cs=new V,ws=new B,Ts=new B,Es=new B,ec=new mr,tc=new mr,nc=new V,rc=new V,ic=class extends xi{constructor(e=new ts,t=new ps){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){tc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ec.fromBufferAttribute(a[e],t),o?tc.addScaledVector(ec,r):tc.addScaledVector(ec.sub(n),r))}n.add(tc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gs.copy(n.boundingSphere),gs.applyMatrix4(i),hs.copy(e.ray).recast(e.near),gs.containsPoint(hs.origin)===!1&&(hs.intersectSphere(gs,_s)===null||hs.origin.distanceToSquared(_s)>(e.far-e.near)**2)||(ms.copy(i).invert(),hs.copy(e.ray).applyMatrix4(ms),(n.boundingBox===null||hs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,hs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=oc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=oc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=oc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=oc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ac(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;rc.copy(s),rc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(rc);return c<n.near||c>n.far?null:{distance:c,point:rc.clone(),object:e}}function oc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,vs),e.getVertexAttribute(`position`,c,ys),e.getVertexAttribute(`position`,l,bs);let u=ac(e,t,n,r,vs,ys,bs,nc);if(u){let t=new V;_a.getBarycoord(nc,vs,ys,bs,t),i&&(e.getVertexAttribute(`uv`,s,ws),e.getVertexAttribute(`uv`,c,Ts),e.getVertexAttribute(`uv`,l,Es),u.uv=new B().addScaledVector(ws,t.x).addScaledVector(Ts,t.y).addScaledVector(Es,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ws),e.getVertexAttribute(`uv1`,c,Ts),e.getVertexAttribute(`uv1`,l,Es),u.uv1=new B().addScaledVector(ws,t.x).addScaledVector(Ts,t.y).addScaledVector(Es,t.z)),o&&(e.getVertexAttribute(`normal`,s,xs),e.getVertexAttribute(`normal`,c,Ss),e.getVertexAttribute(`normal`,l,Cs),u.normal=new V().addScaledVector(xs,t.x).addScaledVector(Ss,t.y).addScaledVector(Cs,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new V,materialIndex:0};_a.getNormal(vs,ys,bs,n.normal),u.face=n,u.barycoord=t}return u}var sc=class extends pr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=d,l=d,u,f){super(null,a,o,s,c,l,r,i,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cc=class extends uo{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},lc=new yr,uc=new yr,dc=[],fc=new va,pc=new yr,mc=new ic,hc=new vo,gc=class extends ic{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,pc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new va),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lc),fc.copy(e.boundingBox).applyMatrix4(lc),this.boundingBox.union(fc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lc),hc.copy(e.boundingSphere).applyMatrix4(lc),this.boundingSphere.union(hc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(mc.geometry=this.geometry,mc.material=this.material,mc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hc.copy(this.boundingSphere),hc.applyMatrix4(n),e.ray.intersectsSphere(hc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,lc),uc.multiplyMatrices(n,lc),mc.matrixWorld=uc,mc.raycast(e,dc);for(let e=0,n=dc.length;e<n;e++){let n=dc[e];n.instanceId=i,n.object=this,t.push(n)}dc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new cc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new sc(new Float32Array(r*this.count),r,this.count,P,C));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_c=new vo,vc=new B(.5,.5),yc=new V,bc=class{constructor(e=new as,t=new as,n=new as,r=new as,i=new as,a=new as){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=en,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_c.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_c.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_c)}intersectsSprite(e){return _c.center.set(0,0,0),_c.radius=.7071067811865476+vc.distanceTo(e.center),_c.applyMatrix4(e.matrixWorld),this.intersectsSphere(_c)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(yc.x=r.normal.x>0?e.max.x:e.min.x,yc.y=r.normal.y>0?e.max.y:e.min.y,yc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(yc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xc=new yr,Sc=class e{constructor(){this.coordinateSystem=en,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];xc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new bc),n[e].setFromProjectionMatrix(xc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new bc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Cc=class extends pr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wc=class extends pr{constructor(e,t,n=S,r,i,a,o=d,s=d,c,l=N,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new lr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Tc=class extends wc{constructor(e,t=S,n=301,r,i,a=d,o=d,s,c=N){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ec=class extends pr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},el=class e extends ts{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new mo(c,3)),this.setAttribute(`normal`,new mo(l,3)),this.setAttribute(`uv`,new mo(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function tl(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=nl(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=ll(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return il(a,o,n,s,c,l,0),o}function nl(e,t,n,r,i){let a;if(i===ou(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=ru(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=ru(i/r|0,e[i],e[i+1],a);return a&&Sl(a,a.next)&&(iu(a),a=a.next),a}function rl(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Sl(n,n.next)||xl(n.prev,n,n.next)===0)){if(iu(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function il(e,t,n,r,i,a,o){if(!e)return;!o&&a&&ml(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?ol(e,r,i,a):al(e))t.push(c.i,e.i,l.i),iu(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=sl(rl(e),t),il(e,t,n,r,i,a,2)):o===2&&cl(e,t,n,r,i,a):il(rl(e),t,n,r,i,a,1);break}}}function al(e){let t=e.prev,n=e,r=e.next;if(xl(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&yl(i,s,a,c,o,l,m.x,m.y)&&xl(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ol(e,t,n,r){let i=e.prev,a=e,o=e.next;if(xl(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=gl(p,m,t,n,r),v=gl(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&yl(s,u,c,d,l,f,y.x,y.y)&&xl(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&yl(s,u,c,d,l,f,b.x,b.y)&&xl(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&yl(s,u,c,d,l,f,y.x,y.y)&&xl(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&yl(s,u,c,d,l,f,b.x,b.y)&&xl(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function sl(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Sl(r,i)&&Cl(r,n,n.next,i)&&eu(r,i)&&eu(i,r)&&(t.push(r.i,n.i,i.i),iu(n),iu(n.next),n=e=i),n=n.next}while(n!==e);return rl(n)}function cl(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&bl(o,e)){let s=nu(o,e);o=rl(o,o.next),s=rl(s,s.next),il(o,t,n,r,i,a,0),il(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function ll(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=nl(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(_l(o))}i.sort(ul);for(let e=0;e<i.length;e++)n=dl(i[e],n);return n}function ul(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function dl(e,t){let n=fl(e,t);if(!n)return t;let r=nu(n,e);return rl(r,r.next),rl(n,n.next)}function fl(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Sl(e,n))return n;do{if(Sl(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&vl(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);eu(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&pl(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function pl(e,t){return xl(e.prev,e,t.prev)<0&&xl(t.next,e,e.next)<0}function ml(e,t,n,r){let i=e;do i.z===0&&(i.z=gl(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,hl(i)}function hl(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function gl(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function _l(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function vl(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function yl(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&vl(e,t,n,r,i,a,o,s)}function bl(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!El(e,t)&&(eu(e,t)&&eu(t,e)&&tu(e,t)&&(xl(e.prev,e,t.prev)||xl(e,t.prev,t))||Sl(e,t)&&xl(e.prev,e,e.next)>0&&xl(t.prev,t,t.next)>0)}function xl(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Sl(e,t){return e.x===t.x&&e.y===t.y}function Cl(e,t,n,r){let i=Tl(xl(e,t,n)),a=Tl(xl(e,t,r)),o=Tl(xl(n,r,e)),s=Tl(xl(n,r,t));return!!(i!==a&&o!==s||i===0&&wl(e,n,t)||a===0&&wl(e,r,t)||o===0&&wl(n,e,r)||s===0&&wl(n,t,r))}function wl(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Tl(e){return e>0?1:e<0?-1:0}function El(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Cl(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function eu(e,t){return xl(e.prev,e,e.next)<0?xl(e,t,e.next)>=0&&xl(e,e.prev,t)>=0:xl(e,t,e.prev)<0||xl(e,e.next,t)<0}function tu(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function nu(e,t){let n=au(e.i,e.x,e.y),r=au(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function ru(e,t,n,r){let i=au(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function iu(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function au(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ou(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var su=class{static triangulate(e,t,n=2){return tl(e,t,n)}},cu=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];lu(e),uu(n,e);let a=e.length;t.forEach(lu);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,uu(n,t[e]);let o=su.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function lu(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function uu(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var du=class e extends ts{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new mo(p,3)),this.setAttribute(`normal`,new mo(m,3)),this.setAttribute(`uv`,new mo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function fu(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(mu(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(mu(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function pu(e){let t={};for(let n=0;n<e.length;n++){let r=fu(e[n]);for(let e in r)t[e]=r[e]}return t}function mu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function hu(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function gu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:rr.workingColorSpace}var _u={clone:fu,merge:pu},vu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bu=class extends ss{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vu,this.fragmentShader=yu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fu(e.uniforms),this.uniformsGroups=hu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new mr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new yr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xu=class extends bu{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},W=class extends ss{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new U(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Su=class extends W{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new B(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new U(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new U(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new U(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return _n(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ln(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ln(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Cu=class extends ss{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=vt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wu=class extends ss{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Tu(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Eu(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ed=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},td=class extends ed{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ht,endingEnd:ht}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case gt:i=e,o=2*t-n;break;case _t:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case gt:a=e,s=2*n-t;break;case _t:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},nd=class extends ed{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},rd=class extends ed{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},id=class extends ed{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=sd(n,t,g,y,r);i[p]=ad(x,o,_,b,m)}return i}};function ad(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function od(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function sd(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ad(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=od(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var cd=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Tu(t,this.TimeBufferType),this.values=Tu(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Tu(e.times,Array),values:Tu(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Eu(e.settings)&&(n.settings={inTangents:Tu(e.settings.inTangents,Array),outTangents:Tu(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new rd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new td(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new id(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case L:t=this.InterpolantFactoryMethodDiscrete;break;case ft:t=this.InterpolantFactoryMethodLinear;break;case pt:t=this.InterpolantFactoryMethodSmooth;break;case mt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return L;case this.InterpolantFactoryMethodLinear:return ft;case this.InterpolantFactoryMethodSmooth:return pt;case this.InterpolantFactoryMethodBezier:return mt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Eu(this.settings)&&(ld(this.settings.inTangents,e),ld(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Eu(this.settings)&&(ud(this.settings.inTangents,e),ud(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&nn(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===pt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Eu(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ld(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function ud(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}cd.prototype.ValueTypeName=``,cd.prototype.TimeBufferType=Float32Array,cd.prototype.ValueBufferType=Float32Array,cd.prototype.DefaultInterpolation=ft;var dd=class extends cd{constructor(e,t,n){super(e,t,n)}};dd.prototype.ValueTypeName=`bool`,dd.prototype.ValueBufferType=Array,dd.prototype.DefaultInterpolation=L,dd.prototype.InterpolantFactoryMethodLinear=void 0,dd.prototype.InterpolantFactoryMethodSmooth=void 0;var fd=class extends cd{constructor(e,t,n,r){super(e,t,n,r)}};fd.prototype.ValueTypeName=`color`;var pd=class extends cd{constructor(e,t,n,r){super(e,t,n,r)}};pd.prototype.ValueTypeName=`number`;var md=class extends ed{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)wn.slerpFlat(i,0,a,c-o,a,c,s);return i}},hd=class extends cd{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new md(this.times,this.values,this.getValueSize(),e)}};hd.prototype.ValueTypeName=`quaternion`,hd.prototype.InterpolantFactoryMethodSmooth=void 0;var gd=class extends cd{constructor(e,t,n){super(e,t,n)}};gd.prototype.ValueTypeName=`string`,gd.prototype.ValueBufferType=Array,gd.prototype.DefaultInterpolation=L,gd.prototype.InterpolantFactoryMethodLinear=void 0,gd.prototype.InterpolantFactoryMethodSmooth=void 0;var _d=class extends cd{constructor(e,t,n,r){super(e,t,n,r)}};_d.prototype.ValueTypeName=`vector`;var vd=new V,yd=new wn,bd=new V,xd=class extends xi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new yr,this.projectionMatrix=new yr,this.projectionMatrixInverse=new yr,this.coordinateSystem=en,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vd,yd,bd),bd.x===1&&bd.y===1&&bd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vd,yd,bd.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(vd,yd,bd),bd.x===1&&bd.y===1&&bd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vd,yd,bd.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Sd=new V,Cd=new B,wd=new B,Td=class extends xd{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hn*2*Math.atan(Math.tan(mn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Sd.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Sd.x,Sd.y).multiplyScalar(-e/Sd.z),Sd.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Sd.x,Sd.y).multiplyScalar(-e/Sd.z)}getViewSize(e,t){return this.getViewBounds(e,Cd,wd),t.subVectors(wd,Cd)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ed=class extends xd{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ef=-90,tf=1,nf=class extends xi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Td(ef,tf,e,t);r.layers=this.layers,this.add(r);let i=new Td(ef,tf,e,t);i.layers=this.layers,this.add(i);let a=new Td(ef,tf,e,t);a.layers=this.layers,this.add(a);let o=new Td(ef,tf,e,t);o.layers=this.layers,this.add(o);let s=new Td(ef,tf,e,t);s.layers=this.layers,this.add(s);let c=new Td(ef,tf,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},rf=class extends Td{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},af=RegExp(`[\\[\\]\\.:\\/]`,`g`),of=`[^\\[\\]\\.:\\/]`,sf=`((?:WC+[\\/:])*)`.replace(`WC`,of),cf=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,of),lf=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,of),uf=RegExp(`^`+sf+`([^\\[\\]:\\/]+)?`+cf+lf+`$`),df=[`material`,`materials`,`bones`,`map`],ff=[`__proto__`,`constructor`,`prototype`],pf=class{constructor(e,t,n){let r=n||mf.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mf=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(af,``)}static parseTrackName(e){let t=uf.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);df.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(ff.includes(r)||ff.includes(n.objectIndex)||ff.includes(i)||ff.includes(a)){z(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){z(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mf.Composite=pf,mf.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},mf.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},mf.prototype.GetterByBindingType=[mf.prototype._getValue_direct,mf.prototype._getValue_array,mf.prototype._getValue_arrayElement,mf.prototype._getValue_toArray],mf.prototype.SetterByBindingTypeAndVersioning=[[mf.prototype._setValue_direct,mf.prototype._setValue_direct_setNeedsUpdate,mf.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mf.prototype._setValue_array,mf.prototype._setValue_array_setNeedsUpdate,mf.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mf.prototype._setValue_arrayElement,mf.prototype._setValue_arrayElement_setNeedsUpdate,mf.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mf.prototype._setValue_fromArray,mf.prototype._setValue_fromArray_setNeedsUpdate,mf.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hf=new yr,gf=class{constructor(e,t,n=0,r=1/0){this.ray=new fs(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ri,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):z(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return hf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hf),this}intersectObject(e,t=!0,n=[]){return vf(e,this,n,t),n.sort(_f),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)vf(e[r],this,n,t);return n.sort(_f),n}};function _f(e,t){return e.distance-t.distance}function vf(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)vf(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var yf=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}();function bf(e){Math.abs(e)>65504&&R(`DataUtils.toHalfFloat(): Value out of range.`),e=_n(e,-65504,65504),yf.floatView[0]=e;let t=yf.uint32View[0],n=t>>23&511;return yf.baseTable[n]+((t&8388607)>>yf.shiftTable[n])}function xf(e){let t=e>>10;return yf.uint32View[0]=yf.mantissaTable[yf.offsetTable[t]+(e&1023)]+yf.exponentTable[t],yf.floatView[0]}var Sf=class{static toHalfFloat(e){return bf(e)}static fromHalfFloat(e){return xf(e)}};function Cf(e,t,n,r){let i=wf(r);switch(n){case A:return e*t;case P:case te:return e*t/i.components*i.byteLength;case ne:case re:return e*t*2/i.components*i.byteLength;case j:return e*t*3/i.components*i.byteLength;case M:case ie:return e*t*4/i.components*i.byteLength;case ae:case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case se:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ue:case fe:return Math.max(e,16)*Math.max(t,8)/4;case le:case de:return Math.max(e,8)*Math.max(t,8)/2;case pe:case me:case ge:case _e:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case he:case ve:case ye:case be:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case xe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Se:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Te:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ee:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case et:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case tt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case nt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case rt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case it:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case at:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ot:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case st:case F:case ct:return Math.ceil(e/4)*Math.ceil(t/4)*16;case lt:case ut:return Math.ceil(e/4)*Math.ceil(t/4)*8;case I:case dt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function wf(e){switch(e){case _:case v:return{byteLength:1,components:1};case b:case y:case w:return{byteLength:2,components:1};case T:case E:return{byteLength:2,components:4};case S:case x:case C:return{byteLength:4,components:1};case O:case k:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function Tf(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ef(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var ep={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},tp=class extends gr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Cc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new el(5,5,5),i=new bu({name:`CubemapFromEquirect`,uniforms:fu(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ic(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=m),new nf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},np=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new nf(1,10,null),this._boxMesh=new ic(new el(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=op(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ap(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=op(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ap(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function rp(e,t,n){return new tp(e,{minFilter:g,generateMipmaps:t,type:w,colorSpace:bt,depthBuffer:n})}function ip(e,t,n){return new bu({name:e,uniforms:t,vertexShader:ep.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function ap(e){return ip(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function op(e){return ip(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var sp=256,cp=256,lp=512,up=class{constructor(e){this._cubeMapGenerator=new np(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(bn(6/i),16),sp),o=Math.min(2*a,cp),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=rp(a,!1,!1),n.texture.minFilter=m);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=dp());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(bn(n),cp),lp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rp(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function dp(){return ip(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var G={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},fp={basic:{uniforms:pu([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:ep.meshbasic_vert,fragmentShader:ep.meshbasic_frag},lambert:{uniforms:pu([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:ep.meshlambert_vert,fragmentShader:ep.meshlambert_frag},phong:{uniforms:pu([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ep.meshphong_vert,fragmentShader:ep.meshphong_frag},standard:{uniforms:pu([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ep.meshphysical_vert,fragmentShader:ep.meshphysical_frag},toon:{uniforms:pu([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new U(0)}}]),vertexShader:ep.meshtoon_vert,fragmentShader:ep.meshtoon_frag},matcap:{uniforms:pu([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:ep.meshmatcap_vert,fragmentShader:ep.meshmatcap_frag},points:{uniforms:pu([G.points,G.fog]),vertexShader:ep.points_vert,fragmentShader:ep.points_frag},dashed:{uniforms:pu([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ep.linedashed_vert,fragmentShader:ep.linedashed_frag},depth:{uniforms:pu([G.common,G.displacementmap]),vertexShader:ep.depth_vert,fragmentShader:ep.depth_frag},normal:{uniforms:pu([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:ep.meshnormal_vert,fragmentShader:ep.meshnormal_frag},sprite:{uniforms:pu([G.sprite,G.fog]),vertexShader:ep.sprite_vert,fragmentShader:ep.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ep.background_vert,fragmentShader:ep.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:ep.backgroundCube_vert,fragmentShader:ep.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ep.cube_vert,fragmentShader:ep.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ep.equirect_vert,fragmentShader:ep.equirect_frag},distance:{uniforms:pu([G.common,G.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ep.distance_vert,fragmentShader:ep.distance_frag},shadow:{uniforms:pu([G.lights,G.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:ep.shadow_vert,fragmentShader:ep.shadow_frag}};fp.physical={uniforms:pu([fp.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:ep.meshphysical_vert,fragmentShader:ep.meshphysical_frag};var pp={r:0,b:0,g:0},mp=new yr,hp=new H;hp.set(-1,0,0,0,1,0,0,0,1);function gp(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new up(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(pp,gu(e)),n.buffers.color.setClear(pp.r,pp.g,pp.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new ic(new el(1,1,1),new bu({name:`BackgroundCubeMaterial`,uniforms:fu(fp.backgroundCube.uniforms),vertexShader:fp.backgroundCube.vertexShader,fragmentShader:fp.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(mp.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(hp),l.material.toneMapped=rr.getTransfer(i.colorSpace)!==St,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ic(new du(2,2),new bu({name:`BackgroundMaterial`,uniforms:fu(fp.background.uniforms),vertexShader:fp.background.vertexShader,fragmentShader:fp.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=rr.getTransfer(i.colorSpace)!==St,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function _p(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function vp(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function yp(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function bp(e){let t=this,n=null,r=0,i=!1,a=!1,o=new as,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var xp=256,Sp=3,Cp=20,wp=256,Tp=16,Ep=3,em=new V,tm=new U,nm=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new np(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=em}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(tm));let h=new nf(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(xp,bn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?xp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=rp(e,!1,!1),n=Math.log2(e)-Sp;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rp(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=rm(),this._integrationMaterial=im());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Tp);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Ep)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(wp*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=am());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function rm(){return ip(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wp}u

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
	`)}function im(){return ip(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tp}},`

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
	`)}function am(){return ip(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cp}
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
	`)}function om(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new tp(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new nm(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new nm(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function sm(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ln(`WebGLRenderer: `+e+` extension not supported.`),t}}}function cm(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?po:fo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function lm(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function um(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function dm(e,t,n){let r=new WeakMap,i=new mr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new _r(h,p,m,u);g.type=C,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new B(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function fm(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var pm={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function mm(e,t,n,r,i,a){let o=new gr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ts;u.setAttribute(`position`,new mo([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new mo([0,2,0,0,2,0],2));let d=new xu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ic(u,d),p=new Ed(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new gr(t,n,{type:w,depthBuffer:!1,stencilBuffer:!1}),c=new gr(t,n,{type:w,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new wc(t,n),a===!0&&(l.format=ee,l.type=D)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},rr.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=pm[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var hm=new pr,gm=new wc(1,1),_m=new Tc(1),vm=new _r,ym=new vr,bm=new Cc,xm=[],Sm=[],Cm=new Float32Array(16),wm=new Float32Array(9),Tm=new Float32Array(4);function Em(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=xm[i];if(a===void 0&&(a=new Float32Array(i),xm[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function eh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function th(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function nh(e,t){let n=Sm[t];n===void 0&&(n=new Int32Array(t),Sm[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function rh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ih(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(eh(n,t))return;e.uniform2fv(this.addr,t),th(n,t)}}function ah(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(eh(n,t))return;e.uniform3fv(this.addr,t),th(n,t)}}function oh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(eh(n,t))return;e.uniform4fv(this.addr,t),th(n,t)}}function sh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(eh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),th(n,t)}else{if(eh(n,r))return;Tm.set(r),e.uniformMatrix2fv(this.addr,!1,Tm),th(n,r)}}function ch(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(eh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),th(n,t)}else{if(eh(n,r))return;wm.set(r),e.uniformMatrix3fv(this.addr,!1,wm),th(n,r)}}function lh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(eh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),th(n,t)}else{if(eh(n,r))return;Cm.set(r),e.uniformMatrix4fv(this.addr,!1,Cm),th(n,r)}}function uh(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function dh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(eh(n,t))return;e.uniform2iv(this.addr,t),th(n,t)}}function fh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(eh(n,t))return;e.uniform3iv(this.addr,t),th(n,t)}}function ph(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(eh(n,t))return;e.uniform4iv(this.addr,t),th(n,t)}}function mh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function hh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(eh(n,t))return;e.uniform2uiv(this.addr,t),th(n,t)}}function gh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(eh(n,t))return;e.uniform3uiv(this.addr,t),th(n,t)}}function _h(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(eh(n,t))return;e.uniform4uiv(this.addr,t),th(n,t)}}function vh(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function yh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?vh(gm):hm,n.setTexture2D(t||a,i)}function bh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ym,i)}function xh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?vh(_m):bm,n.setTextureCube(t||a,i)}function Sh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||vm,i)}function Ch(e){switch(e){case 5126:return rh;case 35664:return ih;case 35665:return ah;case 35666:return oh;case 35674:return sh;case 35675:return ch;case 35676:return lh;case 5124:case 35670:return uh;case 35667:case 35671:return dh;case 35668:case 35672:return fh;case 35669:case 35673:return ph;case 5125:return mh;case 36294:return hh;case 36295:return gh;case 36296:return _h;case 35678:case 36198:case 36298:case 36306:case 35682:return yh;case 35679:case 36299:case 36307:return bh;case 35680:case 36300:case 36308:case 36293:return xh;case 36289:case 36303:case 36311:case 36292:return Sh}}function wh(e,t){e.uniform1fv(this.addr,t)}function Th(e,t){let n=Em(t,this.size,2);e.uniform2fv(this.addr,n)}function Eh(e,t){let n=Em(t,this.size,3);e.uniform3fv(this.addr,n)}function eg(e,t){let n=Em(t,this.size,4);e.uniform4fv(this.addr,n)}function tg(e,t){let n=Em(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ng(e,t){let n=Em(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function rg(e,t){let n=Em(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ig(e,t){e.uniform1iv(this.addr,t)}function ag(e,t){e.uniform2iv(this.addr,t)}function og(e,t){e.uniform3iv(this.addr,t)}function sg(e,t){e.uniform4iv(this.addr,t)}function cg(e,t){e.uniform1uiv(this.addr,t)}function lg(e,t){e.uniform2uiv(this.addr,t)}function ug(e,t){e.uniform3uiv(this.addr,t)}function dg(e,t){e.uniform4uiv(this.addr,t)}function fg(e,t,n){let r=this.cache,i=t.length,a=nh(n,i),o;eh(r,a)||(e.uniform1iv(this.addr,a),th(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?vh(gm):hm;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function pg(e,t,n){let r=this.cache,i=t.length,a=nh(n,i);eh(r,a)||(e.uniform1iv(this.addr,a),th(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ym,a[e])}function mg(e,t,n){let r=this.cache,i=t.length,a=nh(n,i),o;eh(r,a)||(e.uniform1iv(this.addr,a),th(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?vh(_m):bm;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function hg(e,t,n){let r=this.cache,i=t.length,a=nh(n,i);eh(r,a)||(e.uniform1iv(this.addr,a),th(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||vm,a[e])}function gg(e){switch(e){case 5126:return wh;case 35664:return Th;case 35665:return Eh;case 35666:return eg;case 35674:return tg;case 35675:return ng;case 35676:return rg;case 5124:case 35670:return ig;case 35667:case 35671:return ag;case 35668:case 35672:return og;case 35669:case 35673:return sg;case 5125:return cg;case 36294:return lg;case 36295:return ug;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return fg;case 35679:case 36299:case 36307:return pg;case 35680:case 36300:case 36308:case 36293:return mg;case 36289:case 36303:case 36311:case 36292:return hg}}var _g=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ch(t.type)}},vg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gg(t.type)}},yg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},bg=/(\w+)(\])?(\[|\.)?/g;function xg(e,t){e.seq.push(t),e.map[t.id]=t}function Sg(e,t,n){let r=e.name,i=r.length;for(bg.lastIndex=0;;){let a=bg.exec(r),o=bg.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){xg(n,l===void 0?new _g(s,e,t):new vg(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new yg(s),xg(n,e)),n=e}}}var Cg=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Sg(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function wg(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Tg=37297,Eg=0;function e_(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var t_=new H;function n_(e){rr._getMatrix(t_,rr.workingColorSpace,e);let t=`mat3( ${t_.elements.map(e=>e.toFixed(4))} )`;switch(rr.getTransfer(e)){case xt:return[t,`LinearTransferOETF`];case St:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function r_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+e_(e.getShaderSource(t),r)}return i}var i_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},a_=new V;function o_(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function s_(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function c_(e){return e!==``}function l_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function u_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var d_=/^[ \t]*#include +<([\w\d./]+)>/gm;function f_(e){return e.replace(d_,p_)}function p_(e,t){let n=ep[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return f_(n)}var m_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function h_(e){return e.replace(m_,g_)}function g_(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function __(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var v_={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},y_={302:`ENVMAP_MODE_REFRACTION`},b_={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function x_(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return v_[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:y_[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:b_[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(c_).join(`
`),p=o_(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(c_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(c_).join(`
`)).length>0&&(g+=`
`)):(h=[__(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(c_).join(`
`),g=[__(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:ep.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=i_[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,ep.colorspace_pars_fragment,function(e,t){let n=n_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(rr.getLuminanceCoefficients(a_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${a_.x.toFixed(4)}, ${a_.y.toFixed(4)}, ${a_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(c_).join(`
`)),o=f_(o),o=l_(o,n),o=u_(o,n),s=f_(s),s=l_(s,n),s=u_(s,n),o=h_(o),s=h_(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=wg(i,i.VERTEX_SHADER,v),x=wg(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=r_(i,b,`vertex`),n=r_(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Cg(i,m),w=s_(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Tg)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Eg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var S_=0,C_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new w_(e),t.set(e,n)),n}},w_=class{constructor(e){this.id=S_++,this.code=e,this.usedTimes=0}};function T_(e,t,n,r,i,a){let o=new ri,s=new C_,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=fp[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,P=!!i.map,te=!!i.matcap,ne=!!x,re=ne&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,et=ve&&!!i.sheenColorMap,tt=ve&&!!i.sheenRoughnessMap,nt=!!i.specularMap,rt=!!i.specularColorMap,it=!!i.specularIntensityMap,at=ye&&!!i.transmissionMap,ot=ye&&!!i.thicknessMap,st=!!i.gradientMap,F=!!i.alphaMap,ct=i.alphaTest>0,lt=!!i.alphaHash,ut=!!i.extensions,I=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(I=e.toneMapping);let dt=re?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,L={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:rr.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:te,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:re,envMapMaxLod:re?dt.length-1:null,envMapSize:re?dt[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:et,sheenRoughnessMap:tt,specularMap:nt,specularColorMap:rt,specularIntensityMap:it,transmission:ye,transmissionMap:at,thicknessMap:ot,gradientMap:st,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:F,alphaTest:ct,alphaHash:lt,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(i.sheenRoughnessMap.channel),specularMapUv:nt&&p(i.specularMap.channel),specularColorMapUv:rt&&p(i.specularColorMap.channel),specularIntensityMapUv:it&&p(i.specularIntensityMap.channel),transmissionMapUv:at&&p(i.transmissionMap.channel),thicknessMapUv:ot&&p(i.thicknessMap.channel),alphaMapUv:F&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(se||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||F),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:I,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&rr.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&rr.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ut&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ut&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return L.vertexUv1s=c.has(1),L.vertexUv2s=c.has(2),L.vertexUv3s=c.has(3),c.clear(),L},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=fp[t];n=_u.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new x_(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function E_(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function e1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function t1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function n1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||e1),r.length>1&&r.sort(t||t1),i.length>1&&i.sort(t||t1)}}}function r1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new n1,e.set(t,[i])):n>=r.length?(i=new n1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function i1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new U};break;case`SpotLight`:n={position:new V,direction:new V,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}function a1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var o1=0;function s1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function c1(e){let t=new i1,n=a1(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,a=new yr,o=new yr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(s1);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=G.LTC_FLOAT_1,r.rectAreaLTC2=G.LTC_FLOAT_2):(r.rectAreaLTC1=G.LTC_HALF_1,r.rectAreaLTC2=G.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=o1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function l1(e){let t=new c1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function u1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new l1(e),t.set(n,[a])):r>=i.length?(a=new l1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var d1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f1=`uniform sampler2D shadow_pass;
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
}`,p1=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],m1=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],h1=new yr,g1=new V,_1=new V;function v1(e,t,n){let r=new bc,i=new B,a=new B,o=new mr,s=new Cu,c=new wu,l={},u=n.maxTextureSize,f={0:1,1:0,2:2},p=new bu({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:d1,fragmentShader:f1}),h=p.clone();h.defines.HORIZONTAL_PASS=1;let g=new ts;g.setAttribute(`position`,new uo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ic(g,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let h=y!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],f=l.shadow;if(f===void 0){R(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let g=f.getFrameExtents();i.multiply(g),a.copy(f.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/g.x),i.x=a.x*g.x,f.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/g.y),i.y=a.y*g.y,f.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=_,f.map===null||h===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(l.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new gr(i.x,i.y,{format:ne,type:w,minFilter:m,magFilter:m,generateMipmaps:!1}),f.map.texture.name=l.name+`.shadowMap`,f.map.depthTexture=new wc(i.x,i.y,C),f.map.depthTexture.name=l.name+`.shadowMapDepth`,f.map.depthTexture.format=N,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=d,f.map.depthTexture.magFilter=d}else l.isPointLight?(f.map=new tp(i.x),f.map.depthTexture=new Tc(i.x,S)):(f.map=new gr(i.x,i.y),f.map.depthTexture=new wc(i.x,i.y,S)),f.map.depthTexture.name=l.name+`.shadowMap`,f.map.depthTexture.format=N,this.type===1?(f.map.depthTexture.compareFunction=_?518:515,f.map.depthTexture.minFilter=m,f.map.depthTexture.magFilter=m):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=d,f.map.depthTexture.magFilter=d);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let v=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();l.isPointLight!==!0&&f.updateMatrices(l,s);let y=f.camera.layers.mask&0xfffffffe?f.camera.layers:s.layers;for(let t=0;t<v;t++){let i=f.getCamera(t);if(l.isPointLight){let e=f.camera,n=f.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),g1.setFromMatrixPosition(l.matrixWorld),e.position.copy(g1),_1.copy(e.position),_1.add(p1[t]),e.up.copy(m1[t]),e.lookAt(_1),e.updateMatrixWorld(),n.makeTranslation(-g1.x,-g1.y,-g1.z),h1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(h1,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(o)}r=f.getFrustum(t),T(n,s,i,l,y,this.type)}f.isPointLightShadow!==!0&&this.type===3&&b(f,s),f.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,f)};function b(n,r){let a=t.update(_);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new gr(i.x,i.y,{format:ne,type:w}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,_,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,_,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function y1(e,t){let n=new function(){let t=!1,n=new mr,r=null,i=new mr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=dn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},P=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new mr().fromArray(P),re=new mr().fromArray(te);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),oe(e.CULL_FACE),ue(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function se(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(se(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ce[n],ce[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?se(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function pe(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):se(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:se,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?se(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):se(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function b1(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new B,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):rn(`canvas`)}function D(e,t,n){let r=1,i=rt(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?xt:rr.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function P(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function te(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ne(e){ie(e.target)}function re(e){ae(e.target)}function ie(e){e.removeEventListener(`dispose`,ne),te(e),oe(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ae(e){e.removeEventListener(`dispose`,re),te(e),ce(e)}function oe(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&se(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function se(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}function ce(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ie(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let le=0;function ue(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function de(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{be(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function fe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?xe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let pe={[c]:e.REPEAT,[l]:e.CLAMP_TO_EDGE,[u]:e.MIRRORED_REPEAT},me={[d]:e.NEAREST,[f]:e.NEAREST_MIPMAP_NEAREST,[p]:e.NEAREST_MIPMAP_LINEAR,[m]:e.LINEAR,[h]:e.LINEAR_MIPMAP_NEAREST,[g]:e.LINEAR_MIPMAP_LINEAR},he={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ge(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&ln(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=d,s=s!==1003&&s!==1006&&a.mipmaps.length>0?f:d),e.texParameteri(n,e.TEXTURE_WRAP_S,pe[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,pe[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,pe[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,me[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,me[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,he[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function _e(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ne),P(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=ue(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&se(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ve(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ye(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ve(n.start,r.width,4),c=ve(t.start,r.width,4);n.start<=i+1&&a===c&&ve(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function be(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=_e(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=rr.getPrimaries(rr.workingColorSpace),r=o.colorSpace===``?null:rr.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=D(o.image,!1,i.maxTextureSize);r=nt(o,r);let f=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=j(o.internalFormat,f,p,o.normalized,o.colorSpace,o.isVideoTexture);ge(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,v=d.__version===void 0||l===!0,y=u.dataReady,x=N(o,r);if(o.isDepthTexture)m=M(o.format===ee,o.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(o.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);o.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),y&&ye(o,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,i=g.length;t<i;t++)if(h=g[t],o.format!==1023){if(f!==null){if(_){if(y){if(o.layerUpdates.size>0){let r=Cf(h.width,h.height,o.format,o.type);for(let i of o.layerUpdates){let a=h.data.subarray(i*r/h.data.BYTES_PER_ELEMENT,(i+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,h.width,h.height,1,f,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],o.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),y){if(o.layerUpdates.size>0){let t=Cf(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,f,p,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(o.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(o.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),b.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(v||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=rt(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);o.generateMipmaps=!1}else if(_){if(v){let t=rt(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function xe(t,o,s){if(o.image.length!==6)return;let c=_e(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=rr.getPrimaries(rr.workingColorSpace),r=o.colorSpace===``?null:rr.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=nt(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=N(o,h),C;if(ge(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=M(o.format===ee,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=rt(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Se(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),tt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,et(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ce(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;tt(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,et(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,et(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);tt(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,et(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,et(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function we(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?fe(i.depthTexture,0):de(i.depthTexture,0);let u=c.__webglTexture,d=et(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)tt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)tt(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Te(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)we(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?we(i.__webglFramebuffer[0],t,0):we(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),Ce(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),Ce(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Ee=[];function et(e){return Math.min(i.maxSamples,e.samples)}function tt(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function nt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(rr.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function rt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=le;return e>=i.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),le+=1,e},this.resetTextureUnits=function(){le=0},this.getTextureUnits=function(){return le},this.setTextureUnits=function(e){le=e},this.setTexture2D=de,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?be(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?be(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=fe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&Se(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Te(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,re),P(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&tt(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=et(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),Ce(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ge(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)Se(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else Se(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ge(c,a),Se(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ge(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)Se(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else Se(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Te(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(tt(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),_===!0&&(Ee.length=0,Ee.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Ee.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ee))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=tt,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):ie(t))}C.clear(),b.clear()}}function x1(e,t){return{convert:function(n,r=``){let i,a=rr.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var S1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C1=`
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

}`,w1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ec(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bu({vertexShader:S1,fragmentShader:C1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ic(new du(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},T1=class extends fn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new w1,g={},v=t.getContextAttributes(),y=null,b=null,x=[],C=[],w=new B,T=null,E=null,O=new Td;O.viewport=new mr;let k=new Td;k.viewport=new mr;let A=[O,k],j=new rf,P=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new wi,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new wi,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new wi,x[e]=t),t.getHandSpace()};function ne(e){let t=C.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){r.removeEventListener(`select`,ne),r.removeEventListener(`selectstart`,ne),r.removeEventListener(`selectend`,ne),r.removeEventListener(`squeeze`,ne),r.removeEventListener(`squeezestart`,ne),r.removeEventListener(`squeezeend`,ne),r.removeEventListener(`end`,re),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<x.length;e++){let t=C[e];t!==null&&(C[e]=null,x[e].disconnect(t))}P=null,te=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(y),f=null,d=null,u=null,r=null,b=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,ne),r.addEventListener(`selectstart`,ne),r.addEventListener(`selectend`,ne),r.addEventListener(`squeeze`,ne),r.addEventListener(`squeezestart`,ne),r.addEventListener(`squeezeend`,ne),r.addEventListener(`end`,re),r.addEventListener(`inputsourceschange`,ie),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;v.depth&&(o=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=v.stencil?ee:N,a=v.stencil?D:S);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new gr(d.textureWidth,d.textureHeight,{format:M,type:_,depthTexture:new wc(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new gr(f.framebufferWidth,f.framebufferHeight,{format:M,type:_,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=C.indexOf(n);r>=0&&(C[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=C.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=C.length){C.push(n),r=e;break}else if(C[e]===null){C[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),j.near=k.near=O.near=t,j.far=k.far=O.far=n,(P!==j.near||te!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),P=j.near,te=j.far),j.layers.mask=e.layers.mask|6,O.layers.mask=j.layers.mask&-5,k.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;ae(j,i);for(let e=0;e<a.length;e++)ae(a[e],i);j.projectionMatrix.copy(O.projectionMatrix),j.projectionMatrixInverse.copy(O.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),oe(e,j,i)};function oe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=hn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(j)},this.getCameraTexture=function(e){return g[e]};let se=null,ce=new Tf;ce.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=A[n];o===void 0&&(o=new Td,o.layers.enable(n),o.viewport=new mr,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Ec,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=C[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},E1=new yr,e0=new H;e0.set(-1,0,0,0,1,0,0,0,1);function t0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(E1.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(e0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,gu(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function n0(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var r0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),i0=null;function a0(){return i0===null&&(i0=new sc(r0,16,16,ne,w),i0.name=`DFG_LUT`,i0.minFilter=m,i0.magFilter=m,i0.wrapS=l,i0.wrapT=l,i0.generateMipmaps=!1,i0.needsUpdate=!0),i0}var o0=class{constructor(e={}){let{canvas:t=an(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=_}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ie,re,te]),v=new Set([_,S,b,D,T,E]),y=new Uint32Array(4),x=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},O=null,k=null,A=[],j=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,ee=!1,P=null,ne=null,ae=null,oe=null;this._outputColorSpace=yt;let se=0,ce=0,le=null,ue=-1,de=null,fe=new mr,pe=new mr,me=null,he=new U(0),ge=0,_e=t.width,ve=t.height,ye=1,be=null,xe=null,Se=new mr(0,0,_e,ve),Ce=new mr(0,0,_e,ve),we=!1,Te=new bc,Ee=new Sc,et=!1,tt=!1,nt=new yr,rt=new V,it=new mr,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function st(){return le===null?ye:1}let F=n;function ct(e,n){return t.getContext(e,n)}let lt,ut,I,dt,L,ft,pt,mt,ht,gt,_t,vt,bt,xt,St,Ct,wt,Tt,Et,tn,nn,rn,on;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,dn,!1),t.addEventListener(`webglcontextrestored`,fn,!1),t.addEventListener(`webglcontextcreationerror`,pn,!1),F===null){let t=`webgl2`;if((F=ct(t,e))===null)throw ct(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}cn()}catch(e){throw t.removeEventListener(`webglcontextlost`,dn,!1),t.removeEventListener(`webglcontextrestored`,fn,!1),t.removeEventListener(`webglcontextcreationerror`,pn,!1),z(`WebGLRenderer: `+e.message),e}function cn(){lt=new sm(F),lt.init(),nn=new x1(F,lt),ut=new yp(F,lt,e,nn),I=new y1(F,lt),ut.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),ne=F.createFramebuffer(),ae=F.createFramebuffer(),oe=F.createFramebuffer(),dt=new um(F),L=new E_,ft=new b1(F,lt,I,L,ut,nn,dt),pt=new om(N),mt=new Ef(F),rn=new _p(F,mt),ht=new cm(F,mt,dt,rn),gt=new fm(F,ht,mt,rn,dt),Tt=new dm(F,ut,ft),St=new bp(L),_t=new T_(N,pt,lt,ut,rn,St),vt=new t0(N,L),bt=new r1,xt=new u1(lt),wt=new gp(N,pt,I,gt,p,s),Ct=new v1(N,gt,ut),on=new n0(F,dt,ut,I),Et=new vp(F,lt,dt),tn=new lm(F,lt,dt),dt.programs=_t.programs,N.capabilities=ut,N.extensions=lt,N.properties=L,N.renderLists=bt,N.shadowMap=Ct,N.state=I,N.info=dt}m!==1009&&(M=new mm(m,t.width,t.height,o,r,i));let ln=new T1(N,F);this.xr=ln,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=lt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=lt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&e!==ye&&(ye=e,this.setSize(_e,ve,!1))},this.getSize=function(e){return e.set(_e,ve)},this.setSize=function(e,n,r=!0){ln.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,ve=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(_e*ye,ve*ye).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,ve=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}M.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),I.viewport(fe.copy(Se).multiplyScalar(st()).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),I.scissor(pe.copy(Ce).multiplyScalar(st()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){I.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(le!==null){let t=le.texture.format;e=h.has(t)}if(e){let e=le.texture.type,t=v.has(e),n=wt.getClearColor(),r=wt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(y[0]=i,y[1]=a,y[2]=o,y[3]=r,F.clearBufferuiv(F.COLOR,0,y)):(x[0]=i,x[1]=a,x[2]=o,x[3]=r,F.clearBufferiv(F.COLOR,0,x))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),P=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,dn,!1),t.removeEventListener(`webglcontextrestored`,fn,!1),t.removeEventListener(`webglcontextcreationerror`,pn,!1),M!==null&&M.dispose(),wt.dispose(),bt.dispose(),xt.dispose(),ft.dispose(),L.dispose(),pt.dispose(),gt.dispose(),ht.dispose(),rn.dispose(),on.dispose(),_t.dispose(),ln.dispose(),ln.removeEventListener(`sessionstart`,_n),ln.removeEventListener(`sessionend`,vn),yn.stop()};function dn(e){e.preventDefault(),sn(`WebGLRenderer: Context Lost.`),ee=!0}function fn(){sn(`WebGLRenderer: Context Restored.`),ee=!1;let e=dt.autoReset,t=Ct.enabled,n=Ct.autoUpdate,r=Ct.needsUpdate,i=Ct.type;cn(),dt.autoReset=e,Ct.enabled=t,Ct.autoUpdate=n,Ct.needsUpdate=r,Ct.type=i}function pn(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function mn(e){let t=e.target;t.removeEventListener(`dispose`,mn),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){_t.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&_t.releaseShaderCache(e)})(e),L.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=at);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=tr(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ht.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rn.setup(i,r,s,n,c);let h,g=Et;if(c!==null&&(h=mt.get(c),(g=tn).setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*st()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*st()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(lt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?mt.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function hn(e,t,n,r){P!==null&&e.isNodeMaterial&&P.setObject(r,e),et===!0&&St.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tn(e,t,r),e.side=0,e.needsUpdate=!0,Tn(e,t,r),e.side=2):Tn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),P!==null&&P.renderStart(e,t,n),k=xt.get(n),k.init(t),j.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),P!==null&&P.updateLights(k.state.lightsArray),tt=this.localClippingEnabled,(et=St.init(this.clippingPlanes,tt))===!0&&St.setGlobalState(this.clippingPlanes,t),P!==null&&Ct.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];hn(o,n,t,e),r.add(o)}else hn(i,n,t,e),r.add(i)}}),k=j.pop(),P!==null&&P.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}lt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let gn=null;function _n(){yn.stop()}function vn(){yn.start()}let yn=new Tf;yn.setAnimationLoop(function(e){gn&&gn(e)}),typeof self<`u`&&yn.setContext(self),this.setAnimationLoop=function(e){gn=e,ln.setAnimationLoop(e),e===null?yn.stop():yn.start()},ln.addEventListener(`sessionstart`,_n),ln.addEventListener(`sessionend`,vn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ee===!0)return;P!==null&&P.renderStart(e,t);let n=ln.enabled===!0&&ln.isPresenting===!0,r=M!==null&&(le===null||n)&&M.begin(N,le);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ln.enabled===!0&&ln.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(ln.cameraAutoUpdate===!0&&ln.updateCamera(t),t=ln.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,le),k=xt.get(e,j.length),k.init(t),k.state.textureUnits=ft.getTextureUnits(),j.push(k),nt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ee.setFromArrayCamera(t):Te.setFromProjectionMatrix(nt,en,t.reversedDepth),tt=this.localClippingEnabled,et=St.init(this.clippingPlanes,tt),O=bt.get(e,A.length),O.init(),A.push(O),this.info.render.frame++,ln.enabled===!0&&ln.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&bn(e,t,-1/0,N.sortObjects)}bn(e,t,0,N.sortObjects),O.finish(),P!==null&&P.updateLights(k.state.lightsArray),N.sortObjects===!0&&O.sort(be,xe),(ot=ln.enabled===!1||ln.isPresenting===!1||ln.hasDepthSensing()===!1)&&wt.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),et===!0&&St.beginShadows();let i=k.state.shadowsArray;if(Ct.render(i,e,t),et===!0&&St.endShadows(),(r&&M.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Sn(n,r,e,i[t]);ot&&wt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xn(O,e,n,n.viewport)}}else r.length>0&&Sn(n,r,e,t),ot&&wt.render(e),xn(O,e,t)}le!==null&&ce===0&&(ft.updateMultisampleRenderTarget(le),ft.updateRenderTargetMipmap(le)),r&&M.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),rn.resetDefaultState(),ue=-1,de=null,j.pop(),j.length>0?(k=j[j.length-1],ft.setTextureUnits(k.state.textureUnits),et===!0&&St.setGlobalState(N.clippingPlanes,k.state.camera)):k=null,A.pop(),O=A.length>0?A[A.length-1]:null,P!==null&&P.renderEnd()};function bn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&it.setFromMatrixPosition(e.matrixWorld).applyMatrix4(nt);let i=gt.update(e),a=e.material;a.visible&&O.push(e,i,a,n,it.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=gt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),it.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),it.copy(e.boundingSphere.center)),it.applyMatrix4(e.matrixWorld).applyMatrix4(nt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,it.z,s,t)}}else a.visible&&O.push(e,i,a,n,it.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bn(i[e],t,n,r)}function xn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),et===!0&&St.setGlobalState(N.clippingPlanes,n),r&&I.viewport(fe.copy(r)),i.length>0&&Cn(i,t,n),a.length>0&&Cn(a,t,n),o.length>0&&Cn(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function Sn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=lt.has(`EXT_color_buffer_half_float`)||lt.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new gr(1,1,{generateMipmaps:!0,type:e?w:_,minFilter:g,samples:Math.max(4,ut.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rr.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),l=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(he),(ge=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),ot&&wt.render(n);let u=N.toneMapping;N.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),et===!0&&St.setGlobalState(N.clippingPlanes,r),Cn(e,n,r),ft.updateMultisampleRenderTarget(a),ft.updateRenderTargetMipmap(a),lt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,B(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ft.updateMultisampleRenderTarget(a),ft.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,l),N.setClearColor(he,ge),d!==void 0&&(r.viewport=d),N.toneMapping=u}function Cn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&B(o,t,n,s,l,c)}}function B(e,t,n,r,i,a){P!==null&&i.isNodeMaterial&&P.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function wn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tn(e,t,n){t.isScene!==!0&&(t=at);let r=L.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=_t.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=_t.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=pt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,mn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return er(e,s),d}else s.uniforms=_t.getUniforms(e),P!==null&&e.isNodeMaterial&&P.build(e,n,s),e.onBeforeCompile(s,N),d=_t.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=St.uniform),er(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wn(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function En(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function H(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Cg.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function er(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function tr(e,t,n,r,i){t.isScene!==!0&&(t=at),ft.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=le===null?N.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:rr.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=pt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),y=k.state.lights;if(et===!0&&(tt===!0||e!==de)){let t=e===de&&r.id===ue;St.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==St.numPlanes||v.numIntersection!==St.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===wn(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?En(r,t,i,s,h):Tn(r,t,i),P&&r.isNodeMaterial&&P.onUpdateProgram(r,S,v));let w=!1,T=!1,E=!1,D=S.getUniforms(),O=v.uniforms;if(I.useProgram(S.program)&&(E=T=w=!0),r.id!==ue&&(ue=r.id,T=!0),w||de!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(F,`projectionMatrix`,e.projectionMatrix),D.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(F,rt.setFromMatrixPosition(e.matrixWorld)),ut.logarithmicDepthBuffer&&D.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,E=T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&D.setValue(F,`sunShadowMap`,y.state.sunShadowMap,ft),y.state.directionalShadowMap.length>0&&D.setValue(F,`directionalShadowMap`,y.state.directionalShadowMap,ft),y.state.spotShadowMap.length>0&&D.setValue(F,`spotShadowMap`,y.state.spotShadowMap,ft),y.state.pointShadowMap.length>0&&D.setValue(F,`pointShadowMap`,y.state.pointShadowMap,ft)),i.isSkinnedMesh){D.setOptional(F,i,`bindMatrix`),D.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(F,`boneTexture`,e.boneTexture,ft))}i.isBatchedMesh&&(D.setOptional(F,i,`batchingTexture`),D.setValue(F,`batchingTexture`,i._matricesTexture,ft),D.setOptional(F,i,`batchingIdTexture`),D.setValue(F,`batchingIdTexture`,i._indirectTexture,ft),D.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(F,`batchingColorTexture`,i._colorsTexture,ft));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Tt.update(i,n,S),(T||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,D.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=a0()),T){if(D.setValue(F,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&nr(O,E),a&&r.fog===!0&&vt.refreshFogUniforms(O,a),vt.refreshMaterialUniforms(O,r,ye,ve,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=C,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}Cg.upload(F,H(v),O,ft)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Cg.upload(F,H(v),O,ft),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(F,`center`,i.center),D.setValue(F,`modelViewMatrix`,i.modelViewMatrix),D.setValue(F,`normalMatrix`,i.normalMatrix),D.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];on.update(n,S),on.bind(n,S)}}return S}function nr(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return ce},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){le=e,se=t,ce=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,I.viewport(fe),I.scissor(pe),I.setScissorTest(me),ue=-1;return}if(o.__webglFramebuffer===void 0)ft.setupRenderTarget(e);else if(o.__hasExternalTextures)ft.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ft.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ft.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else fe.copy(Se).multiplyScalar(ye).round(),pe.copy(Ce).multiplyScalar(ye).round(),me=we;if(n!==0&&(r=ne),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(fe),I.scissor(pe),I.setScissorTest(me),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=L.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}ue=-1};function ir(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ut.textureFormatReadable(e.format),t.__typeReadable=ut.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=ir(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,nn.convert(c),nn.convert(l),a)}finally{I.bindFramebuffer(F.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let f=ir(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,nn.convert(u),nn.convert(d),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),I.bindFramebuffer(F.READ_FRAMEBUFFER,o);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await un(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(p),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ft.setTexture2D(e,0),I.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=nn.convert(t.format),_=nn.convert(t.type),v;t.isData3DTexture?(ft.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ft.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(ft.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,ae),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,oe);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&ft.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ft.setTextureCube(e,0):e.isData3DTexture?ft.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ft.setTexture2DArray(e,0):ft.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){se=0,ce=0,le=null,I.reset(),rn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return en}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rr._getDrawingBufferColorSpace(e),t.unpackColorSpace=rr._getUnpackColorSpace()}},K=class e{p=[];n=[];u=[];i=[];get anzahl(){return this.p.length/3}ecke(e,t,n,r){return this.p.push(e[0],e[1],e[2]),this.n.push(t[0],t[1],t[2]),this.u.push(n,r),this.p.length/3-1}dreieck(e,t,n){this.i.push(e,t,n)}viereck(e,t,n,r){this.i.push(e,t,n,e,n,r)}dazu(...e){for(let t of e){let e=this.anzahl;for(let e of t.p)this.p.push(e);for(let e of t.n)this.n.push(e);for(let e of t.u)this.u.push(e);for(let n of t.i)this.i.push(n+e)}return this}kopie(){return new e().dazu(this)}hin(e,t=0,n=0){for(let r=0;r<this.p.length;r+=3)this.p[r]+=e,this.p[r+1]+=t,this.p[r+2]+=n;return this}um(e,t){let n=t*Math.PI/180,[r,i]=[Math.cos(n),Math.sin(n)],[a,o]=e===`x`?[1,2]:e===`y`?[2,0]:[0,1];for(let e of[this.p,this.n])for(let t=0;t<e.length;t+=3){let[n,s]=[e[t+a],e[t+o]];e[t+a]=n*r-s*i,e[t+o]=n*i+s*r}return this}mal(e,t=e,n=e){for(let r=0;r<this.p.length;r+=3){this.p[r]*=e,this.p[r+1]*=t,this.p[r+2]*=n;let[i,a,o]=[this.n[r]/e,this.n[r+1]/t,this.n[r+2]/n],s=Math.hypot(i,a,o)||1;this.n[r]=i/s,this.n[r+1]=a/s,this.n[r+2]=o/s}return e*t*n<0&&this.wenden(),this}gespiegelt(e){return this.kopie().mal(e===`x`?-1:1,e===`y`?-1:1,e===`z`?-1:1)}wenden(){for(let e=0;e<this.i.length;e+=3)[this.i[e+1],this.i[e+2]]=[this.i[e+2],this.i[e+1]];return this}verformt(e){for(let t=0;t<this.p.length;t+=3)[this.p[t],this.p[t+1],this.p[t+2]]=e(this.p[t],this.p[t+1],this.p[t+2]);return this.glatt()}glatt(e=60){let t=Math.cos(e*Math.PI/180),{p:n,i:r}=this,i=[],a=new Map,o=e=>`${Math.round(n[e*3]*1e5)},${Math.round(n[e*3+1]*1e5)},${Math.round(n[e*3+2]*1e5)}`,s=Array.from({length:this.anzahl},(e,t)=>o(t));for(let e=0;e<r.length;e+=3){let[t,o,c]=[r[e]*3,r[e+1]*3,r[e+2]*3],[l,u,d]=[n[o]-n[t],n[o+1]-n[t+1],n[o+2]-n[t+2]],[f,p,m]=[n[c]-n[t],n[c+1]-n[t+1],n[c+2]-n[t+2]];i.push([u*m-d*p,d*f-l*m,l*p-u*f]);for(let t of[r[e],r[e+1],r[e+2]]){let n=s[t],r=a.get(n);r?r.push(e/3):a.set(n,[e/3])}}let c=Array.from({length:this.anzahl},()=>[]);for(let e=0;e<r.length;e+=1)c[r[e]].push(Math.floor(e/3));for(let e=0;e<this.anzahl;e+=1){let[n,r,o]=[0,0,0];for(let t of c[e])n+=i[t][0],r+=i[t][1],o+=i[t][2];let l=Math.hypot(n,r,o)||1,[u,d,f]=[n/l,r/l,o/l];[n,r,o]=[0,0,0];for(let c of a.get(s[e])??[]){let[e,a,s]=i[c],l=Math.hypot(e,a,s)||1;(e*u+a*d+s*f)/l>t&&(n+=e,r+=a,o+=s)}let p=Math.hypot(n,r,o);p>0&&(this.n[e*3]=n/p,this.n[e*3+1]=r/p,this.n[e*3+2]=o/p)}return this}quer(){for(let e=0;e<this.u.length;e+=2)[this.u[e],this.u[e+1]]=[this.u[e+1],this.u[e]];return this}rahmen(){let e={x1:1/0,x2:-1/0,y1:1/0,y2:-1/0,z1:1/0,z2:-1/0};for(let t=0;t<this.p.length;t+=3)e.x1=Math.min(e.x1,this.p[t]),e.x2=Math.max(e.x2,this.p[t]),e.y1=Math.min(e.y1,this.p[t+1]),e.y2=Math.max(e.y2,this.p[t+1]),e.z1=Math.min(e.z1,this.p[t+2]),e.z2=Math.max(e.z2,this.p[t+2]);return e}geometrie(){let e=new ts;return e.setAttribute(`position`,new uo(new Float32Array(this.p),3)),e.setAttribute(`normal`,new uo(new Float32Array(this.n),3)),e.setAttribute(`uv`,new uo(new Float32Array(this.u),2)),e.setIndex(new uo(this.anzahl>65535?new Uint32Array(this.i):new Uint16Array(this.i),1)),e.computeBoundingBox(),e.computeBoundingSphere(),e}},s0=i({Sammler:()=>rv,ausrunden:()=>l0,bild:()=>_0,drehkoerper:()=>S0,einruecken:()=>h0,fusskreuz:()=>ev,gasfeder:()=>tv,gleiter:()=>nv,kasten:()=>J,kreis:()=>f0,kugel:()=>C0,kurve:()=>x0,oval:()=>d0,platte:()=>q,polster:()=>T0,profil:()=>v0,rechteck:()=>u0,rohr:()=>Y,rolle:()=>E0,schale:()=>w0,tafel:()=>g0,umrissVon:()=>m0,viermal:()=>iv,weichesRechteck:()=>p0,zieh:()=>y0,zufall:()=>av,zylinder:()=>X}),c0=e=>e.reduce((t,[n,r],i)=>{let[a,o]=e[(i+1)%e.length];return t+n*o-a*r},0)/2;function l0(e,t,n=4){let r=e.length,i=[];for(let a=0;a<r;a+=1){let[o,s,c]=[e[(a+r-1)%r],e[a],e[(a+1)%r]],l=typeof t==`number`?t:t[a%t.length],[u,d]=[o[0]-s[0],o[1]-s[1]],[f,p]=[c[0]-s[0],c[1]-s[1]],[m,h]=[Math.hypot(u,d),Math.hypot(f,p)],g=Math.acos(Math.max(-1,Math.min(1,(u*f+d*p)/(m*h))));if(l<=1e-5||g>Math.PI-.02){i.push([...s]);continue}let _=Math.min(l/Math.tan(g/2),m*.49,h*.49),v=_*Math.tan(g/2),[y,b]=[u/m+f/h,d/m+p/h],x=Math.hypot(y,b)||1,S=[s[0]+y/x*(v/Math.sin(g/2)),s[1]+b/x*(v/Math.sin(g/2))],C=Math.atan2(s[1]+d/m*_-S[1],s[0]+u/m*_-S[0]),w=Math.atan2(s[1]+p/h*_-S[1],s[0]+f/h*_-S[0]);w-C>Math.PI&&(w-=2*Math.PI),w-C<-Math.PI&&(w+=2*Math.PI);for(let e=0;e<=n;e+=1){let t=C+(w-C)*e/n;i.push([S[0]+v*Math.cos(t),S[1]+v*Math.sin(t)])}}return i}var u0=(e,t,n=.004,r=4)=>l0([[-e/2,-t/2],[e/2,-t/2],[e/2,t/2],[-e/2,t/2]],n,r),d0=(e,t,n=48)=>Array.from({length:n},(r,i)=>{let a=i/n*2*Math.PI;return[e/2*Math.cos(a),t/2*Math.sin(a)]}),f0=(e,t=40)=>d0(e,e,t),p0=(e,t,n=5,r=40)=>Array.from({length:r},(i,a)=>{let o=a/r*2*Math.PI,[s,c]=[Math.cos(o),Math.sin(o)];return[e/2*Math.sign(s)*Math.abs(s)**(2/n),t/2*Math.sign(c)*Math.abs(c)**(2/n)]});function m0(e,n=0){let r=t(e.form,e.b,e.t,{b2_cm:e.b2,schenkel_cm:e.schenkel});return n?h0(e.form===`kreis`||e.form===`oval`?d0(e.b,e.t,64):r,n):e.form===`kreis`||e.form===`oval`?d0(e.b,e.t,64):r}function h0(e,t){let n=c0(e)<0?e.toReversed():[...e],r=n.length;return n.map((e,i)=>{let[a,o]=[n[(i+r-1)%r],n[(i+1)%r]],[s,c]=[ov(e[0]-a[0],e[1]-a[1]),ov(o[0]-e[0],o[1]-e[1])],[l,u]=ov(-s[1]-c[1],s[0]+c[0]),d=Math.max(.3,l*-s[1]+u*s[0]);return[e[0]+l*t/d,e[1]+u*t/d]})}function q(e,t,n,r={}){let i=new K,a=c0(e)<0?e.toReversed():[...e],o=a.length,s=n-t,c=Math.min(r.kante??.0025,s/2.01),l=Math.min(r.kanteUnten??r.kante??.0025,s/2.01),u=r.schritte??2,d=a.map((e,t)=>{let[n,r]=[a[(t+o-1)%o],a[(t+1)%o]],i=ov(e[0]-n[0],e[1]-n[1]),s=ov(r[0]-e[0],r[1]-e[1]),[c,l]=ov(i[1]+s[1],-(i[0]+s[0]));return[c,l,1/Math.max(.35,c*i[1]-l*i[0])]}),f=[0];for(let e=1;e<=o;e+=1)f.push(f[e-1]+Math.hypot(a[e%o][0]-a[e-1][0],a[e%o][1]-a[e-1][1]));let p=fv(a),m=p.x2-p.x1>=p.z2-p.z1!=!!r.quer,h=[];for(let e=0;e<=u;e+=1){let n=e/u*(Math.PI/2);h.push({ein:l*(1-Math.sin(n)),y:t+l*(1-Math.cos(n)),nh:Math.sin(n),ny:-Math.cos(n),v:l*n})}for(let e=0;e<=u;e+=1){let t=e/u*(Math.PI/2);h.push({ein:c*(1-Math.cos(t)),y:n-c*(1-Math.sin(t)),nh:Math.cos(t),ny:Math.sin(t),v:s-c+c*t})}let g=h.map(e=>{let t=[];for(let n=0;n<=o;n+=1){let[r,s]=a[n%o],[c,l,u]=d[n%o];t.push(i.ecke([r-c*e.ein*u,e.y,s-l*e.ein*u],[c*e.nh,e.ny,l*e.nh],f[n],e.v))}return t});if(r.nur!==`flaeche`)for(let e=0;e+1<h.length;e+=1)for(let t=0;t<o;t+=1)i.viereck(g[e][t],g[e+1][t],g[e+1][t+1],g[e][t+1]);if(r.nur===`rand`)return i;let _=(r.loecher??[]).map(e=>c0(e)>0?e.toReversed():[...e]);for(let[e,r,o]of[[c,n,1],[l,t,-1]]){let t=a.map(([t,n],r)=>[t-d[r][0]*e*d[r][2],n-d[r][1]*e*d[r][2]]),n=[...t,..._.flat()].map(([e,t])=>i.ecke([e,r,t],[0,o,0],m?e:t,m?t:e));for(let[e,r,a]of cu.triangulateShape(t.map(e=>new B(e[0],e[1])),_.map(e=>e.map(e=>new B(e[0],e[1])))))o>0?i.dreieck(n[e],n[a],n[r]):i.dreieck(n[e],n[r],n[a])}for(let e of _)for(let r=0;r<e.length;r+=1){let[a,o]=[e[r],e[(r+1)%e.length]],[c,l]=ov(o[0]-a[0],o[1]-a[1]),u=[l,0,-c],d=Math.hypot(o[0]-a[0],o[1]-a[1]);i.viereck(i.ecke([a[0],t,a[1]],u,0,0),i.ecke([a[0],n,a[1]],u,0,s),i.ecke([o[0],n,o[1]],u,d,s),i.ecke([o[0],t,o[1]],u,d,0))}return i}var J=(e,t,n,r,i=.004,a={})=>q(u0(e,t,Math.max(i,8e-4),i>.02?6:3),n,r,{kante:Math.min(i*.8,.004),...a});function g0(e,t,n,r,i,a=.004,o=.002){return q(u0(e,n-t,a),-i,0,{kante:o}).um(`x`,90).hin(0,(t+n)/2,r)}function _0(e,t,n=0,r=0){let i=new K,a=[0,0,1];return i.viereck(i.ecke([-e/2,n-t/2,r],a,0,0),i.ecke([e/2,n-t/2,r],a,1,0),i.ecke([e/2,n+t/2,r],a,1,1),i.ecke([-e/2,n+t/2,r],a,0,1)),i}var Y=(e,t,n={})=>y0(e,f0(2*t,n.n??10),!0,n),v0=(e,t,n,r={})=>y0(e,u0(t,n,r.ecke??Math.min(t,n)*.12,2),!1,e.length>2?{...r,bogen:Math.max(r.bogen??0,Math.max(t,n)*.52)}:r);function y0(e,t,n,r={}){let i=b0(e,r.bogen??0,r.schritte??5,!!r.geschlossen),a=new K,o=i.length,s=c0(t)<0?t.toReversed():[...t],c=s.length,l=!!r.geschlossen,u=i.map((e,t)=>{let n=l?i[(t+o-1)%o]:i[Math.max(0,t-1)],r=l?i[(t+1)%o]:i[Math.min(o-1,t+1)];return lv([r[0]-n[0],r[1]-n[1],r[2]-n[2]])}),d=Math.abs(u[0][1])>.9?lv(cv(u[0],[0,0,1])):lv(cv(u[0],[0,1,0])),f=s.map((e,t)=>{let[n,r]=[s[(t+c-1)%c],s[(t+1)%c]];return ov(r[1]-n[1],-(r[0]-n[0]))}),p=0,m=[0];for(let e=1;e<=c;e+=1)m.push(m[e-1]+Math.hypot(s[e%c][0]-s[e-1][0],s[e%c][1]-s[e-1][1]));let h=[],g=l?o+1:o;for(let e=0;e<g;e+=1){let t=e%o,l=u[t],_=sv(d,l);d=lv([d[0]-l[0]*_,d[1]-l[1]*_,d[2]-l[2]*_]);let v=cv(d,l);e>0&&(p+=uv(i[t],i[(e-1)%o]));let y=r.r2===void 0?1:1+(r.r2/(Math.hypot(...s[0])||1)-1)*(e/(g-1));h.push(Array.from({length:c+1},(e,r)=>{let[o,l]=s[r%c],[u,h]=n?ov(o,l):f[r%c];return a.ecke([i[t][0]+(d[0]*o+v[0]*l)*y,i[t][1]+(d[1]*o+v[1]*l)*y,i[t][2]+(d[2]*o+v[2]*l)*y],[d[0]*u+v[0]*h,d[1]*u+v[1]*h,d[2]*u+v[2]*h],p,m[r])}))}for(let e=0;e+1<h.length;e+=1)for(let t=0;t<c;t+=1)a.viereck(h[e][t],h[e+1][t],h[e+1][t+1],h[e][t+1]);if(!l)for(let[e,t]of[[0,-1],[g-1,1]]){let n=u[e],r=[n[0]*t,n[1]*t,n[2]*t],o=a.ecke(i[e],r,0,0),s=h[e].map(e=>a.ecke([a.p[e*3],a.p[e*3+1],a.p[e*3+2]],r,0,0));for(let e=0;e<c;e+=1)t<0?a.dreieck(o,s[e],s[e+1]):a.dreieck(o,s[e+1],s[e])}return a}function b0(e,t,n,r){if(t<=0)return e.map(e=>[...e]);let i=e.length,a=[];for(let o=0;o<i;o+=1){if(!r&&(o===0||o===i-1)){a.push([...e[o]]);continue}let[s,c,l]=[e[(o+i-1)%i],e[o],e[(o+1)%i]],u=[s[0]-c[0],s[1]-c[1],s[2]-c[2]],d=[l[0]-c[0],l[1]-c[1],l[2]-c[2]],[f,p]=[Math.hypot(...u),Math.hypot(...d)],m=Math.max(-1,Math.min(1,sv(u,d)/(f*p))),h=Math.acos(m);if(h>Math.PI-.02){a.push([...c]);continue}let g=Math.min(t/Math.tan(h/2),f*.49,p*.49),[_,v]=[dv(c,s,g/f),dv(c,l,g/p)],y=g*Math.tan(h/2),b=lv([u[0]/f+d[0]/p,u[1]/f+d[1]/p,u[2]/f+d[2]/p]),x=[c[0]+b[0]*y/Math.sin(h/2),c[1]+b[1]*y/Math.sin(h/2),c[2]+b[2]*y/Math.sin(h/2)],[S,C]=[lv([_[0]-x[0],_[1]-x[1],_[2]-x[2]]),lv([v[0]-x[0],v[1]-x[1],v[2]-x[2]])],w=Math.acos(Math.max(-1,Math.min(1,sv(S,C))));for(let e=0;e<=n;e+=1){let t=e/n,[r,i]=w<1e-4?[1-t,t]:[Math.sin((1-t)*w)/Math.sin(w),Math.sin(t*w)/Math.sin(w)];a.push([x[0]+y*(S[0]*r+C[0]*i),x[1]+y*(S[1]*r+C[1]*i),x[2]+y*(S[2]*r+C[2]*i)])}}return a}function x0(e,t=8,n=!1){let r=e.length,i=t=>n?e[(t+r)%r]:e[Math.max(0,Math.min(r-1,t))],a=[],o=n?r:r-1;for(let e=0;e<o;e+=1)for(let n=0;n<t;n+=1){let r=n/t,[o,s,c,l]=[i(e-1),i(e),i(e+1),i(e+2)];a.push([0,1,2].map(e=>.5*(2*s[e]+(c[e]-o[e])*r+(2*o[e]-5*s[e]+4*c[e]-l[e])*r*r+(3*s[e]-o[e]-3*c[e]+l[e])*r*r*r)))}return n||a.push([...e[r-1]]),a}function S0(e,t=28){let n=new K,r=e,i=r.slice(1).map(([e,t],n)=>ov(t-r[n][1],-(e-r[n][0]))),a=[],o=0;for(let e=0;e<r.length;e+=1){e>0&&(o+=Math.hypot(r[e][0]-r[e-1][0],r[e][1]-r[e-1][1]));let[t,n]=[i[e-1],i[e]];t&&n&&t[0]*n[0]+t[1]*n[1]<.82?a.push({r:r[e][0],y:r[e][1],n:t,v:o},{r:r[e][0],y:r[e][1],n,v:o}):a.push({r:r[e][0],y:r[e][1],n:t&&n?ov(t[0]+n[0],t[1]+n[1]):t??n,v:o})}let s=2*Math.PI*Math.max(...r.map(e=>e[0])),c=a.map(e=>Array.from({length:t+1},(r,i)=>{let a=i/t*2*Math.PI,[o,c]=[Math.cos(a),Math.sin(a)],l=Math.abs(e.n[1])>.9;return n.ecke([e.r*o,e.y,e.r*c],[e.n[0]*o,e.n[1],e.n[0]*c],l?e.r*o:i/t*s,l?e.r*c:e.v)}));for(let e=0;e+1<a.length;e+=1)if(a[e].r!==a[e+1].r||a[e].y!==a[e+1].y)for(let r=0;r<t;r+=1){let[t,i,o,s]=[c[e][r],c[e+1][r],c[e+1][r+1],c[e][r+1]];a[e+1].r>1e-6&&n.dreieck(t,i,o),a[e].r>1e-6&&n.dreieck(t,o,s)}return n}function X(e,t,n,r={}){let i=r.r1??e,a=Math.min(r.kante??.002,e*.9,i*.9,(n-t)/2.01),o=(e,t,n)=>[0,.5,1].map(r=>{let i=r*Math.PI/2;return n<0?[e-a+a*Math.sin(i),t+a-a*Math.cos(i)]:[e-a+a*Math.cos(i),t-a+a*Math.sin(i)]});return S0([[0,t],...o(e,t,-1),...o(i,n,1),[0,n]],r.n??24)}var C0=(e,t=24)=>S0(Array.from({length:Math.ceil(t/2)+1},(n,r,i=Math.ceil(t/2))=>{let a=r/i*Math.PI;return[r===0||r===i?0:e*Math.sin(a),-e*Math.cos(a)]}),t);function w0(e,t,n,r,i=3){let a=Math.max(2,i),o=new K,s=.001,c=(r,i)=>e(r/t,i/n),l=(r,i)=>{let[a,o]=[r/t,i/n],[c,l]=[e(Math.max(0,a-s),o),e(Math.min(1,a+s),o)],[u,d]=[e(a,Math.max(0,o-s)),e(a,Math.min(1,o+s))];return lv(cv([l[0]-c[0],l[1]-c[1],l[2]-c[2]],[d[0]-u[0],d[1]-u[1],d[2]-u[2]]))},u=[0];for(let e=1;e<=t;e+=1)u.push(u[e-1]+uv(c(e,n/2),c(e-1,n/2)));let d=[0];for(let e=1;e<=n;e+=1)d.push(d[e-1]+uv(c(t/2,e),c(t/2,e-1)));let[f,p]=[[],[]];for(let e=0;e<=n;e+=1){f.push([]),p.push([]);for(let n=0;n<=t;n+=1){let t=c(n,e),i=l(n,e),a=r/2;f[e].push(o.ecke([t[0]+i[0]*a,t[1]+i[1]*a,t[2]+i[2]*a],i,u[n],d[e])),p[e].push(o.ecke([t[0]-i[0]*a,t[1]-i[1]*a,t[2]-i[2]*a],[-i[0],-i[1],-i[2]],u[n],d[e]))}}for(let e=0;e<n;e+=1)for(let n=0;n<t;n+=1)o.viereck(f[e][n],f[e][n+1],f[e+1][n+1],f[e+1][n]),o.viereck(p[e][n],p[e+1][n],p[e+1][n+1],p[e][n+1]);let m=[];for(let e=0;e<t;e+=1)m.push([e,0]);for(let e=0;e<n;e+=1)m.push([t,e]);for(let e=t;e>0;--e)m.push([e,n]);for(let e=n;e>0;--e)m.push([0,e]);let h=m.length,g=0,_=Array.from({length:h+1},(e,t)=>{let[n,i]=m[t%h],[s,u]=m[(t+h-1)%h],[d,f]=m[(t+1)%h],p=c(n,i),_=l(n,i),[v,y]=[c(s,u),c(d,f)],b=lv(cv([y[0]-v[0],y[1]-v[1],y[2]-v[2]],_));if(t>0){let[e,n]=m[t-1];g+=uv(p,c(e,n))}return Array.from({length:a+1},(e,t)=>{let n=Math.PI/2-t/a*Math.PI,i=[0,1,2].map(e=>_[e]*Math.sin(n)+b[e]*Math.cos(n));return o.ecke([p[0]+i[0]*r/2,p[1]+i[1]*r/2,p[2]+i[2]*r/2],i,g,t/a*r*1.57)})});for(let e=0;e<h;e+=1)for(let t=0;t<a;t+=1)o.viereck(_[e][t],_[e][t+1],_[e+1][t+1],_[e+1][t]);return o}function T0(e,t,n,r,i={}){let a=r-n,o=Math.min(i.kante??a*.42,a/2,e/2.2,t/2.2),s=Math.max(o,Math.min(i.ecke??o*1.3,e/2.05,t/2.05)),c=i.bauch??a*.12,l=i.bauchUnten??0,u=i.n??12,d=new K,f=u0(e,t,s,6),p=f.length,m=(n,r)=>Math.max(0,1-(Math.abs(n)/(e/2))**2.6)*Math.max(0,1-(Math.abs(r)/(t/2))**2.6),h=f.map((e,t)=>{let[n,r]=[f[(t+p-1)%p],f[(t+1)%p]];return ov(r[1]-n[1],-(r[0]-n[0]))}),g=[0];for(let e=1;e<=p;e+=1)g.push(g[e-1]+Math.hypot(f[e%p][0]-f[e-1][0],f[e%p][1]-f[e-1][1]));let _=[];for(let e=0;e<=5;e+=1){let t=e/5*(Math.PI/2);_.push({ein:o*(1-Math.sin(t)),y:n+o*(1-Math.cos(t)),v:o*t})}for(let e=0;e<=5;e+=1){let t=e/5*(Math.PI/2);_.push({ein:o*(1-Math.cos(t)),y:r-o*(1-Math.sin(t)),v:a-o+o*t})}let v=(e,t)=>[f[e%p][0]-h[e%p][0]*t,f[e%p][1]-h[e%p][1]*t],y=_.map(e=>Array.from({length:p+1},(t,n)=>{let[r,i]=v(n,e.ein);return d.ecke([r,e.y,i],[0,1,0],g[n],e.v)}));for(let e=0;e+1<_.length;e+=1)for(let t=0;t<p;t+=1)d.viereck(y[e][t],y[e+1][t],y[e+1][t+1],y[e][t+1]);let b=Math.max(4,Math.round(u/2));for(let[i,a,s]of[[r,1,c],[n,-1,l]]){let n=null;for(let r=0;r<=b;r+=1){let c=1-r/b,l=Array.from({length:p+1},(n,r)=>{let[l,u]=v(r,o),[f,p]=[l*c,u*c];return d.ecke([f,i+a*s*m(f,p),p],[0,a,0],e>=t?f:p,e>=t?p:f)});if(n)for(let e=0;e<p;e+=1)a>0?r<b?d.viereck(n[e],l[e],l[e+1],n[e+1]):d.dreieck(n[e],l[e],n[e+1]):r<b?d.viereck(n[e],n[e+1],l[e+1],l[e]):d.dreieck(n[e],n[e+1],l[e]);n=l}}return d.glatt(75),i.keder&&d.dazu(Y(Array.from({length:p},(e,t)=>{let[n,i]=v(t,o*.18);return[n,r-o*.42,i]}),i.keder,{geschlossen:!0,n:6})),d}function E0(e=.06,t=e*1.35,n=!1){let r=e/2,i=t=>X(r,-e*.13,e*.13,{kante:r*.3,n:18}).um(`z`,90).hin(t,r,0),a=t=>X(r*.62,-e*.02,e*.02,{kante:.001,n:14}).um(`z`,90).hin(t,r,0),o=w0((t,n)=>{let i=(.12+.76*n)*Math.PI;return[(t-.5)*e*.72,r+Math.sin(i)*r*1.16,-Math.cos(i)*r*1.16]},2,8,e*.05,1),s={gummi:new K().dazu(i(-e*.22),i(e*.22)),schwarz:new K().dazu(a(-e*.37),a(e*.37),o,X(e*.14,r*2,t,{kante:.001,n:12}).hin(0,0,-e*.1))};return n&&s.schwarz.dazu(J(e*.4,e*.42,0,e*.09,.002).um(`x`,18).hin(0,r*1.75,r*1.25)),s}function ev(e,t,n={}){let r=n.rollen??.055,i=r?r*1.35:.012,a=n.hoehe??i+.035,o=n.material??`schwarz`,s={[o]:new K().dazu(X(.034,i+.002,a+.022,{kante:.005,n:20}))};for(let n=0;n<e;n+=1){let c=n/e*360+90,l=w0((e,n)=>{let r=.026+.02*(1-n),o=a+(i+.008-a)*n**.8;return[(e-.5)*r,o-.012*(2*e-1)**2,.02+(t-.02)*n]},4,8,.014,2);if(s[o].dazu(l.um(`y`,c-90)),r){let e=E0(r,i);for(let[r,i]of Object.entries(e))i.um(`y`,c*1.7+n*47).hin(t*Math.cos(c*Math.PI/180),0,t*Math.sin(c*Math.PI/180)),(s[r]??=new K).dazu(i)}else s[o].dazu(X(.018,0,i+.006,{n:14}).hin(t*Math.cos(c*Math.PI/180),0,t*Math.sin(c*Math.PI/180)))}return s}var tv=(e,t)=>({schwarz:X(.025,e,e+(t-e)*.55,{kante:.003,n:18}),chrom:X(.014,e+(t-e)*.5,t,{kante:.001,n:16})}),nv=(e=.013)=>X(e,0,.007,{kante:.002,n:12}),rv=class{teile=new Map;dazu(e,...t){let n=this.teile.get(e);return n||(n=new K,this.teile.set(e,n)),n.dazu(...t),this}gruppe(e,t=0,n=0,r=0,i=0,a={}){for(let[o,s]of Object.entries(e)){let e=s.kopie();i&&e.um(`y`,i),this.dazu(a[o]??o,e.hin(t,n,r))}return this}alle(e){return this.teile.forEach(e),this}netz(e){return this.teile.get(e)}fertig(){return[...this.teile].filter(([,e])=>e.i.length>0).map(([e,t])=>({rolle:e,geometrie:t.geometrie()}))}},iv=e=>{for(let t of[-1,1])for(let n of[-1,1])e(t,n)},av=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)},ov=(e,t)=>{let n=Math.hypot(e,t)||1;return[e/n,t/n]},sv=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],cv=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],lv=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]},uv=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),dv=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],fv=e=>({x1:Math.min(...e.map(e=>e[0])),x2:Math.max(...e.map(e=>e[0])),z1:Math.min(...e.map(e=>e[1])),z2:Math.max(...e.map(e=>e[1]))}),pv=new Map,mv=new Set,hv=new Set;function gv(e){return hv.add(e),()=>{hv.delete(e)}}async function _v(){for(;mv.size;)await Promise.all(mv)}function vv(e,t,n=t,r=[186,186,186]){let i=`${e}|${t}|${n}`,a=pv.get(i);if(a)return a;let o=new pr;if(o.name=e,o.wrapS=c,o.wrapT=c,o.repeat.set(1/t,1/n),o.anisotropy=8,o.colorSpace=e.endsWith(`relief`)||e===`gebraucht`?``:yt,pv.set(i,o),typeof document>`u`)return o;let s=e.endsWith(`relief`)?[128,128,255]:r;o.image=new ImageData(new Uint8ClampedArray([...s,255]),1,1),o.needsUpdate=!0;let l=new Promise(t=>{let n=new Image;n.decoding=`async`,n.onload=()=>{o.dispose(),o.image=n,o.needsUpdate=!0,t()},n.onerror=()=>t(),n.src=`./texturen/${e}.webp`});return mv.add(l),l.then(()=>{mv.delete(l),hv.forEach(e=>e())}),o}var yv=new U().setRGB(186/255,186/255,186/255,yt).r,bv=e=>new U(e).multiplyScalar(1/yv),xv=186/255,Sv=e=>new B(e,e),Cv=new Set([`buche`,`eiche`,`birke`,`nussbaum`,`kiefer`]),wv={"":1,dunkel:.62,hell:1.25,kante:.92};function Tv(e,t,n,r){let i=e=>e.multiplyScalar(wv[r]);switch(e){case`holz`:if(r===`kante`&&t===`birke`)return new W({map:vv(`multiplex`,.4,.006,[214,190,150]),roughness:.62});if(Cv.has(t)){let e=new U(n).getHex(yt);return new W({color:i(new U(1,1,1)),map:vv(`holz-${t}`,1.6,.8,[e>>16&255,e>>8&255,e&255]),roughness:.52/xv,roughnessMap:vv(`gebraucht`,.9)})}return new W({color:i(new U(n)),roughness:.5/xv,roughnessMap:vv(`gebraucht`,.9),normalMap:vv(`korn-relief`,.12),normalScale:Sv(.35)});case`metall`:return t===`chrom`?new W({color:i(new U(n)),metalness:1,roughness:.2}):t===`messing`?new W({color:i(new U(n)),metalness:1,roughness:.34}):new W({color:i(new U(n)),roughness:.46,normalMap:vv(`korn-relief`,.09),normalScale:Sv(.7)});case`kunststoff`:return new W({color:i(new U(n)),roughness:.44,normalMap:vv(`korn-relief`,.12),normalScale:Sv(.55)});default:{let e=new U(n).lerp(new U(`#ffffff`),.35);return new Su({color:i(bv(n)),map:vv(`stoff`,.2),normalMap:vv(`stoff-relief`,.2),normalScale:Sv(.8),roughness:.94,sheen:.55,sheenRoughness:.55,sheenColor:e})}}}var Ev=(e,t,n={})=>()=>new W({color:e,roughness:t,...n}),ey=(e,t,n=`#f4f1ea`)=>()=>new W({color:n,roughness:.6,emissive:e,emissiveIntensity:t}),ty=e=>()=>new W({map:ny(e),transparent:!0,roughness:.55,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});function ny(e){let t=vv(e,1,1);return t.colorSpace=yt,t}var ry={gummi:Ev(`#1c1c1d`,.88),schwarz:Ev(`#212225`,.52),weiss:Ev(`#e9e8e3`,.5),grau:Ev(`#a9acae`,.5),dunkelgrau:Ev(`#4b4e51`,.55),chrom:Ev(`#c9cdd0`,.2,{metalness:1}),alu:Ev(`#bfc3c5`,.42,{metalness:1}),stahl:Ev(`#8c9194`,.38,{metalness:1}),messing:Ev(`#b0925a`,.34,{metalness:1}),glas:()=>new Su({color:`#dcebe7`,roughness:.04,transparent:!0,opacity:.2,depthWrite:!1,side:2}),milchglas:()=>new Su({color:`#e8f0ee`,roughness:.5,transparent:!0,opacity:.62,side:2}),bildschirm:Ev(`#0d0e10`,.14),schirmbild:()=>new W({color:`#111111`,roughness:.3,emissive:`#ffffff`,emissiveMap:ny(`schirm`),emissiveIntensity:.72}),whiteboard:Ev(`#eff1ef`,.2),notizen:ty(`notizen`),zettel:ty(`zettel`),kreide:()=>new W({map:ny(`kreide`),roughness:.86}),kreidetafel:Ev(`#2d4a40`,.86),kork:()=>new W({map:vv(`kork`,.35,.35,[196,155,106]),roughness:.94}),moos:()=>new W({map:vv(`moos`,.4,.4,[98,122,58]),roughness:1}),filz:()=>new W({color:bv(`#a3a7a8`),map:vv(`nadelvlies`,.6),roughness:1}),"filz-dunkel":()=>new W({color:bv(`#54595c`),map:vv(`nadelvlies`,.6),roughness:1}),seil:()=>new W({color:bv(`#bda985`),map:vv(`stoff`,.09),normalMap:vv(`stoff-relief`,.09),roughness:.96}),papier:Ev(`#efece3`,.92),karton:Ev(`#b48a5c`,.95),multiplex:()=>new W({map:vv(`multiplex`,.4,.006,[214,190,150]),roughness:.62}),blatt:Ev(`#4d6f3a`,.56,{side:2}),"blatt-hell":Ev(`#789a4e`,.56,{side:2}),"blatt-dunkel":Ev(`#324f30`,.5,{side:2}),stamm:Ev(`#7a6148`,.92),erde:Ev(`#3a2d24`,1),topf:Ev(`#6e706f`,.82),terrakotta:Ev(`#b5694a`,.88),keramik:Ev(`#e8e6df`,.24),wasser:()=>new Su({color:`#9fcdd0`,roughness:.06,transparent:!0,opacity:.38,depthWrite:!1}),licht:ey(`#ffdfb0`,1.5),"licht-kalt":ey(`#eaf2ff`,1.2),"led-gruen":ey(`#4fd07a`,1.4,`#1d3a28`),"led-rot":ey(`#ff5a45`,1.2,`#3a1d1a`),"led-blau":ey(`#5aa2ff`,1.3,`#182338`),rot:Ev(`#b5382e`,.46),gelb:Ev(`#dfa92f`,.5),orange:Ev(`#d06f31`,.5),gruen:Ev(`#5b8f42`,.5),blau:Ev(`#2f5d9b`,.48),petrol:Ev(`#1f6f78`,.48),beige:Ev(`#cdbfa6`,.6),figur:Ev(`#b9b3a9`,.82),"figur-dunkel":Ev(`#7d7a75`,.86)},iy={};function ay(e){Object.assign(iy,e)}var oy=e=>ry[e]??iy[e],sy=new Map,cy=(e,t)=>{let n=sy.get(e);return n||(n=t(),n.name=e,sy.set(e,n)),n};function ly(e,t){let[n,r=``]=e.split(`:`),i=t[n];if(i)return cy(`${i.gruppe}/${i.material.id}:${r}`,()=>Tv(i.gruppe,i.material.id,i.material.farbe,r));let a=oy(n);if(a)return cy(`${n}:${r}`,()=>{let e=a();return r&&e.color.multiplyScalar(wv[r]),e});let[s,c]=n.split(`/`);if(s===`farbe`)return cy(n,()=>new W({color:/^#[0-9a-f]{6}$/i.test(c)?c:`#cdbfa6`,roughness:.6}));let l=c?o(s,c):void 0;return l?cy(`${s}/${l.id}:${r}`,()=>Tv(s,l.id,l.farbe,r)):cy(`grau:`,ry.grau)}function uy(e){let t=o(`boden`,e)??o(`boden`,`linoleum-grau`);return cy(`boden/${t.id}`,()=>{switch(t.id){case`eiche-parkett`:return new W({map:vv(`parkett`,2.7,1.68,[188,149,102]),roughness:.46/xv,roughnessMap:vv(`gebraucht`,2.2)});case`nadelvlies`:return new W({color:bv(t.farbe),map:vv(`nadelvlies`,1),roughness:1});case`teppichfliese`:return new W({color:bv(t.farbe),map:vv(`teppichfliese`,1),roughness:1});case`kautschuk`:return new W({color:bv(t.farbe),map:vv(`kautschuk`,1),roughness:.62/xv,roughnessMap:vv(`gebraucht`,2.2)});case`estrich`:return new W({color:bv(t.farbe),map:vv(`estrich`,3),roughness:.4/xv,roughnessMap:vv(`gebraucht`,2.6)});default:return new W({color:bv(t.farbe),map:vv(`linoleum`,2),roughness:.4/xv,roughnessMap:vv(`gebraucht`,2.2)})}})}function dy(e){let t=o(`wand`,e)??o(`wand`,`weiss`);return cy(`wand/${t.id}`,()=>t.id===`sichtbeton`?new W({color:bv(t.farbe),map:vv(`sichtbeton`,2.5),roughness:.82}):new W({color:t.farbe,normalMap:vv(`putz-relief`,.4),normalScale:Sv(.55),roughness:.94}))}var fy=()=>cy(`decke`,()=>new W({color:bv(`#ebeae5`),map:vv(`akustik`,.625),roughness:1})),py=i({materialien:()=>_y,rezepte:()=>o2}),{Sammler:my}=s0,hy={ganz:[0,0,1024,576],liste:[48,172,452,290],plan:[562,114,400,380],papier:[530,300,0,0],weiss:[720,450,0,0],grau:[250,220,0,0],dunkel:[280,81,0,0],gruen:[500,6,0,0],ocker:[84,320,0,0],petrol:[84,432,0,0],rot:[822,330,0,0]};function gy(e,t,n,r=0,i=0,a=0){let[o,s,c,l]=hy[e],u=_0(t,n,i,a).hin(r);for(let e=0;e<u.u.length;e+=2)u.u[e]=(o+c*u.u[e])/1024,u.u[e+1]=1-(s+l*(1-u.u[e+1]))/576;return u}var _y={"schirm-an":()=>new W({color:`#0b0c0d`,roughness:.16,emissive:`#ffffff`,emissiveMap:vv(`schirm`,1),emissiveIntensity:1.15})},vy=(e,t,n=0,r=.001)=>q(e.map(([e,t])=>[e,-t]),-t/2,t/2,{kante:r}).um(`z`,90).um(`x`,90).hin(n),yy=(e,t,n,r,i=0,a=0)=>new K().dazu(...Array.from({length:e},(o,s)=>_0(n,r,i,a).hin((s-(e-1)/2)*t))),by=(e,t,n,r=.2)=>new K().dazu(...[0,1,2].map(i=>Y(Array.from({length:22},(e,t)=>{let n=t/22*2*Math.PI,a=(1-Math.cos(n))/2;return[Math.sin(n)*(.03+.03*a+i*.006)+.004*i*a,-(r+i*.012)*a,(i-1)*.0075*(1-.4*a)]}),.0035,{n:6,geschlossen:!0}).hin(e,t,n))),xy=(e,t=.0035)=>Y(x0(e,6),t,{n:6});function Sy(){let[e,t]=[.0232,new K];return[[15],[13,2],[1.5,12,1.5],[1.75,11,2.25],[2.25,10,2.75],[1.25,1.25,1.25,6.25,1.25,1.25,1.25,1.25]].forEach((n,r)=>{let i=-7.5;for(let a of n)for(let n=0,o=Number.isInteger(a)&&a>2?a:1;n<o;n+=1){let n=a/o;t.dazu(_0(n*e-.0032,.0155).um(`x`,-90).hin((i+n/2)*e,0,(r-2.5)*.0192)),i+=n}}),{schwarz:q(u0(.366,.13,.008),0,.012,{kante:.003}),dunkelgrau:t.hin(0,.0127)}}var Cy=()=>S0([[0,0],[.03,0],[.031,.008],[.026,.022],[.014,.031],[0,.033]],16).mal(1,1,1.7);function wy(e,t){let{b:n,y0:r,y1:i,z:a,rand:o=.011,unten:s=.017,ecke:c=.008,dicke:l=.04,rahmen:u=`schwarz`,anschluesse:d=!1}=t;e.dazu(u,g0(n,r,i,a,.016,c,.003)),e.dazu(`bildschirm`,g0(n-.007,r+.0035,i-.0035,a+8e-4,.003,c*.7,6e-4)),e.dazu(`schwarz`,g0(n-.1,r+.05,i-.05,a-.012,l-.012,.03,.009));let f=Math.floor(n*.6/.02);for(let t of[r+.1,i-.09,i-.125])e.dazu(`bildschirm`,yy(f,.02,.013,.02,t).um(`y`,180).hin(0,0,a-l-7e-4));if(d){let t=(e,t)=>e.um(`y`,180).hin(-.18,0,a-l-t);e.dazu(`dunkelgrau`,t(_0(.3,.05,r+.17),8e-4)),e.dazu(`bildschirm`,t(yy(7,.038,.022,.012,r+.17),.0014)),e.dazu(`weiss`,t(_0(.11,.05,r+.25),8e-4))}return{b:n-2*o,h:i-r-o-s,y:(r+s+i-o)/2,z:a+.0016}}function Ty(e,t){let n=t.rolle*1.35,r=t.tiefe/2-t.rolle*.77;for(let i of[-1,1]){e.dazu(t.farbe,w0((e,a)=>{let o=2*a-1;return[i*t.x+(e-.5)*(t.fuss-.018*o*o),n+.03-.016*o*o-.007*(2*e-1)**2,o*(r+.028)]},6,16,.028,3));for(let a of[-1,1])e.gruppe(E0(t.rolle,n,a>0),i*t.x,0,a*r,a*16*i)}return e.dazu(t.farbe,J(2*t.x,.05,n+.014,n+.044,.008).hin(0,0,t.z)),n+.036}function Ey(e){let t=new my,n=e.b-.02,r=e.h-Math.min(n*.5625+.015,e.h*.62),[i,a,o]=[.045,Math.min(.46,n*.28),-.075],s=wy(t,{b:n,y0:r,y1:e.h,z:i,anschluesse:!0});t.dazu(`schirm-an`,gy(`ganz`,s.b,s.h,0,s.y,s.z));let c=`metall/weiss`,l=Ty(t,{farbe:c,x:a,z:o,tiefe:e.t,rolle:.082,fuss:.066}),u=e.h-.14;for(let n of[-1,1]){t.dazu(c,q(u0(.042,.072,.016),l,u,{kante:.002}).hin(n*a,0,o));for(let e of[0,180])t.dazu(`schwarz`,_0(.007,u-l-.03,(u+l)/2).hin(0,0,.0367).um(`y`,e).hin(n*a,0,o));t.dazu(`schwarz`,J(.034,.02,r+.12,e.h-.2,.003).hin(n*a*.62,0,i-.05))}for(let n of[r+.2,e.h-.28])t.dazu(c,J(2*a+.12,.018,n,n+.05,.003).hin(0,0,o+.044));let d=r-.075;t.dazu(c,q(l0([[-a+.03,o+.036],[a-.03,o+.036],[a-.03,.235],[-a+.03,.235]],[.002,.002,.035,.035],5),d-.018,d,{kante:.004,schritte:3}));for(let e of[-1,1])t.dazu(c,vy([[o+.03,d-.016],[.16,d-.016],[.15,d-.032],[o+.03,d-.12]],.005,e*(a-.034)));t.gruppe(Sy(),-.05,d,.14,3),t.dazu(`schwarz`,Cy().um(`y`,8).hin(.21,d,.145));let f=l+.008;t.dazu(`weiss`,J(.34,.05,f,f+.042,.008).hin(-.05,0,o));for(let e=0;e<4;e+=1)t.dazu(`dunkelgrau`,X(.017,f+.04,f+.0428,{kante:5e-4,n:18}).hin(-.16+e*.062,0,o));return t.dazu(`schwarz`,xy([[.2,r+.13,0],[.26,r-.02,-.03],[a-.06,r-.2,o],[a-.029,.42,o],[a-.032,.24,o],[.24,.155,o],[.1,f+.05,o]]),by(-a+.09,r+.17,o-.004,.15)),t.dazu(c,Y([[-a+.09,r+.21,o+.03],[-a+.09,r+.166,o+.03],[-a+.09,r+.166,o-.03],[-a+.09,r+.18,o-.03]],.004,{bogen:.01,n:8})),t.fertig()}function e2(e){let t=new my,n=e.b-.02,r=e.h-Math.min(n*.5625+.075,e.h*.62),[i,a]=[Math.min(.44,n*.25),-.085];t2(t,n,r,e.h,.05);let o=`metall/anthrazit`,s=Ty(t,{farbe:o,x:i,z:a,tiefe:e.t,rolle:.09,fuss:.09}),c=(s+e.h)*.42;for(let n of[-1,1])t.dazu(o,J(.1,.066,s-.01,c,.01).hin(n*i,0,a)),t.dazu(`alu`,J(.08,.048,c-.02,e.h-.2,.008).hin(n*i,0,a)),t.dazu(`schwarz`,J(.103,.069,c-.012,c+.002,.01).hin(n*i,0,a)),t.dazu(`schwarz`,J(.05,.03,r+.15,e.h-.16,.004).hin(n*i,0,-.045));return t.dazu(o,J(2*i-.1,.04,s+.2,s+.32,.006).hin(0,0,a),J(2*i+.2,.02,e.h-.42,e.h-.3,.004).hin(0,0,-.052)),t.dazu(`schwarz`,xy([[.12,r+.12,-.02],[.15,r-.02,-.05],[i-.12,r-.12,a-.026],[i-.054,s+.36,a-.026],[i-.055,s+.12,a-.026],[i-.06,s+.02,a-.03]],.0045),by(-.12,s+.3,a-.034)),t.fertig()}function t2(e,t,n,r,i,a=.07,o=!0){let s=.075,c=wy(e,{b:t,y0:n,y1:r,z:i,rand:.032,unten:.095,ecke:.016,dicke:a,rahmen:`dunkelgrau`,anschluesse:o});e.dazu(`schirm-an`,gy(`weiss`,c.b,c.h,0,c.y,c.z));let l=Math.min(c.b*.97,c.h*1.8);e.dazu(`notizen`,_0(l,l/2,c.y+.02,c.z+8e-4));let u=c.y-c.h/2+.04;e.dazu(`schirm-an`,gy(`dunkel`,.4,.042,0,u,c.z+6e-4),...[`weiss`,`rot`,`ocker`,`gruen`,`petrol`,`grau`].map((e,t)=>gy(e,.022,.022,(t-2.5)*.058,u,c.z+.0012))),e.dazu(`dunkelgrau`,g0(t-.004,n+.002,n+s,i+.006,.02,.01,.003));for(let r of[-1,1])e.dazu(`bildschirm`,yy(44,.008,.0035,.034,n+s/2,i+.0067).hin(r*(t/2-.25)));e.dazu(`schirm-an`,gy(`gruen`,.012,.004,-.36,n+s/2,i+.0067)),e.dazu(`alu`,vy([[i,n-.002],[i+.05,n-.002],[i+.05,n+.013],[i+.047,n+.013],[i+.047,n+.002],[i,n+.002]],.62,0,6e-4)),[`rot`,`blau`,`schwarz`].forEach((t,r)=>{let a=(e,t,a)=>X(e,-t/2,t/2,{n:10,kante:.0015}).um(`z`,90).hin((r-1)*.17+a,n+.002+.0085,i+.026);e.dazu(`weiss`,a(.0085,.1,0)),e.dazu(t,a(.0088,.036,.062))})}function n2(e,t,n,r,i,a,o=`alu`){let s=.03;for(let c of[-1,1])e.dazu(o,J(s,a-i,n,r,.002).hin(c*(t/2-s/2),0,(i+a)/2));for(let c of[n,r-s])e.dazu(o,J(t-2*s,a-i,c,c+s,.002).hin(0,0,(i+a)/2))}function r2(e,t,n,r=[],i=.025,a=.025){let o=l0(m0(t),a,6),s={kante:.0028,schritte:3};return e.dazu(`platte`,q(o,n-i,n,{...s,nur:`flaeche`,loecher:r})),e.dazu(`platte:kante`,q(o,n-i,n,{...s,nur:`rand`})),n-i}function i2(e){let t=new my,n=Math.min(.74,e.h*.63),r=r2(t,e,n),i=-e.t/2,[a,o,s]=[Math.min(1.24,e.b*.64),n+.035,i+.115],c=wy(t,{b:a,y0:o,y1:e.h,z:s,rand:.009,unten:.014,dicke:.034,anschluesse:!1}),l=c.h*.9;t.dazu(`schirm-an`,gy(`petrol`,c.b,c.h,0,c.y,c.z),gy(`ganz`,l*16/9,l,-c.b/2+.02+l*8/9,c.y,c.z+6e-4),gy(`plan`,l*1.05,l,c.b/2-.02-l*.525,c.y,c.z+6e-4));let u=i+.04;t.dazu(`gestell`,J(.1,.04,.01,e.h-.09,.006).hin(0,0,u),J(.36,.07,0,.012,.01).hin(0,0,u),J(.14,.07,n,n+.006,.006).hin(0,0,u+.002)),t.dazu(`schwarz`,J(.3,.02,o+.12,o+.26,.004).hin(0,0,u+.03));for(let n of[-1,1]){let[i,a]=[n*(e.b/2-.3),e.t/2-.1];for(let o of[-1,1])t.dazu(`gestell`,J(.06,.03,.03,r-.031,.004).hin(i,0,o*(a-.015)),J(e.b/2-.36,.03,r-.041,r-.001,.004).hin(n*(e.b/4-.15),0,o*e.t*.2),X(.016,0,.007,{n:14}).hin(i,0,o*(a-.05)));t.dazu(`gestell`,J(.06,2*a,.005,.035,.004).hin(i),J(.06,2*a,r-.031,r-.001,.004).hin(i))}for(let r of[-.3,0,.3])t.dazu(`alu`,q(u0(.13,.075,.008),n-.004,n+.0018,{kante:.001}).hin(r*e.b,0,e.t*.16)),t.dazu(`schwarz`,_0(.106,.012).um(`x`,-90).hin(r*e.b,n+.0025,e.t*.16-.018));let[d,f]=[.3*e.b,e.t*.16-.018];return t.dazu(`schwarz`,xy([[d-.03,n-.01,f],[d-.03,n+.014,f+.008],[d-.022,n+.0035,f+.07],[d+.045,n+.0035,f+.13],[d+.04,n+.0035,f+.22],[d-.02,n+.0045,f+.29]],.003),J(.013,.036,n,n+.0085,.003).um(`y`,-42).hin(d-.032,0,f+.302)),t.dazu(`schwarz`,J(1.3*Math.min(1,e.b/2),.13,r-.075,r-.012,.008).hin(0,0,e.t*.1)),t.fertig()}function a2(e){let t=new my,n=Math.min(e.b-.2,(e.t-.2)*16/9),r=n*9/16,i=r2(t,e,e.h,[u0(n+.05,r+.05,.012)],.028,.045);t.dazu(`bildschirm`,q(u0(n+.047,r+.047,.011),e.h-.02,e.h-6e-4,{kante:.0012})),t.dazu(`schirm-an`,_0(n,r).um(`x`,-90).hin(0,e.h+3e-4));let[a,o]=[e.b-.14,e.t-.14];t.dazu(`schwarz`,J(a-.02,o-.02,i-.012,i,.02)),t.dazu(`gestell`,J(a,o,i-.08,i-.006,.025,{kante:.004}));for(let e of[0,90,180,270]){let n=e%180==0;t.dazu(`schwarz`,yy(n?34:16,.016,.007,.03,i-.043,(n?o:a)/2+7e-4).um(`y`,e))}let s=e.b/2-.3,c=Ty(t,{farbe:`gestell`,x:s,z:0,tiefe:e.t*.92,rolle:.075,fuss:.09});for(let e of[-1,1])t.dazu(`gestell`,J(.075,.13,c-.01,.46,.008).hin(e*s),J(.06,.115,.44,i-.079,.006).hin(e*s)),t.dazu(`schwarz`,J(.078,.133,.45,.461,.008).hin(e*s));return t.fertig()}var o2={display:e=>e.id===`digitalboard-mobil`?e2(e):Ey(e),tisch_medien:e=>e.id===`tisch-touch`?a2(e):i2(e),"display-wand":function(e){let t=new my,[n,r,i]=[e.uk,e.uk+e.h,e.t/2-.002],a=wy(t,{b:e.b,y0:n,y1:r,z:i,dicke:.044});return t.dazu(`schirm-an`,gy(`ganz`,a.b,a.h,0,a.y,a.z)),n2(t,e.b-.05,n+.025,r-.025,-e.t/2,i-.014),t.fertig()},"digitalboard-wand":function(e){let t=new my,[n,r,i]=[e.uk+.002,e.uk+e.h,e.t/2-.05];return t2(t,e.b,n,r,i,.05,!1),n2(t,e.b-.06,n+.03,r-.03,-e.t/2,i-.014),t.fertig()},infoscreen:function(e){let t=new my,[n,r,i]=[e.uk,e.uk+e.h,e.t/2-.003],a=wy(t,{b:e.b,y0:n,y1:r,z:i,rand:.018,unten:.03,ecke:.02,dicke:.05,rahmen:`alu`}),[o,s,c]=[a.y+a.h/2,-a.b/2,a.z+6e-4],l=(...e)=>t.dazu(`schirm-an`,gy(...e));return l(`papier`,a.b,a.h,0,a.y,a.z),l(`gruen`,a.b,a.h*.15,0,o-a.h*.075,c),l(`weiss`,a.b*.5,.034,s+a.b*.33,o-a.h*.06,c+6e-4),l(`grau`,a.b*.34,.014,s+a.b*.25,o-a.h*.108,c+6e-4),l(`plan`,a.b*.78,a.b*.74,0,o-a.h*.19-a.b*.37,c),l(`liste`,a.b*.84,a.b*.54,0,n+.03+a.h*.07+a.b*.27,c),l(`dunkel`,a.b,a.h*.045,0,a.y-a.h*.4775,c),n2(t,e.b-.05,n+.025,r-.025,-e.t/2,i-.014,`dunkelgrau`),t.fertig()},leinwand:function(e){let t=new my,[n,r,i]=[-e.t/2,e.uk+e.h,.084],a=e=>u0(e,e,.022,5).map(([e,t])=>[e+n+.012+i/2,t+r-.002-i/2]);t.dazu(`metall/weiss`,vy(a(i),e.b-.016,0,5e-4));for(let o of[-1,1])t.dazu(`grau`,vy(a(i+.004),.009,o*(e.b/2-.0045),.002)),t.dazu(`stahl`,J(.05,.02,r-.07,r-.012,.003).hin(o*e.b*.36,0,n+.01));let[o,s,c,l]=[e.b-.12,e.uk+.055,r-i,n+.055],u=(e,t)=>l+(.35+2.6*t*(1-t))*(.0016*Math.sin(e*7+1)+.0011*Math.sin(e*17+2.1))+.005*Math.max(0,(Math.abs(e)/(o/2)-.93)/.07)**2,d=(e,t,n,r,i)=>w0((a,o)=>{let[l,d]=[e+a*(t-e),n+o*(r-n)];return[l,d,u(l,(d-s)/(c-s))+i]},40,6,8e-4,2);t.dazu(`schwarz`,d(-o/2,o/2,s,c,0)),t.dazu(`weiss`,d(-o/2+.05,o/2-.05,s+.05,c-.12,9e-4)),t.dazu(`metall/weiss`,Y([[-o/2-.012,s,l],[o/2+.012,s,l]],.0125,{n:16}));for(let e of[-1,1])t.dazu(`schwarz`,X(.0145,-.008,.008,{n:16}).um(`z`,90).hin(e*(o/2+.012),s,l));return t.dazu(`schwarz`,Y([[-.035,s-.006,l],[-.03,e.uk+.005,l],[.03,e.uk+.005,l],[.035,s-.006,l]],.004,{bogen:.012,n:8})),t.fertig()},beamer:function(e){let t=new my,n=e.raumhoehe,r=n-Math.min(1.4,Math.max(.16,n-2.45-e.h))-e.h,[i,a]=[r+e.h-.06,r+e.h],[o,s,c]=[e.b-.002,-e.t/2+.012,e.t/2-.026],[l,u,d]=[c-s,(s+c)/2,r+(i-r)*.42];t.dazu(`weiss`,J(o,l,r,d-.001,.035,{kante:8e-4,kanteUnten:.016,schritte:4}).hin(0,0,u),J(o,l,d+.001,i,.035,{kante:.012,kanteUnten:8e-4,schritte:4}).hin(0,0,u)),t.dazu(`schwarz`,J(o-.005,l-.005,d-.003,d+.003,.033).hin(0,0,u));let f=(r+i)/2,p=(e,t=32)=>S0(e,t).um(`x`,90).hin(0,f,c);t.dazu(`dunkelgrau`,p([[0,-.002],[.058,-.002],[.056,.004],[.047,.005],[0,.005]])),t.dazu(`schwarz`,p([[.04,0],[.043,.004],[.043,.022],[.041,.024],[.036,.024],[.033,.012],[0,.012]])),t.dazu(`bildschirm`,p([[0,.012],[.034,.0125],[.026,.0165],[.014,.0185],[0,.019]]));for(let e of[-1,1])t.dazu(`schwarz`,yy(9,.0095,.0042,.062,f,c+7e-4).hin(e*(o/2-.085))),t.dazu(`schwarz`,new K().dazu(...Array.from({length:7},(e,t)=>_0(.2,.0045,r+.034+t*.0105,o/2+7e-4))).um(`y`,e*90).hin(0,0,u));t.dazu(`grau`,q(u0(.17,.15,.012),r-4e-4,r+.002,{kante:2e-4,loecher:[u0(.167,.147,.011)]}).hin(-o*.18,0,u-.05));for(let e of[-.055,.055])t.dazu(`dunkelgrau`,X(.0035,r-6e-4,r+.002,{kante:2e-4,n:10}).hin(-o*.18+e,0,u+.012));let[m,h]=[o*.24,u+.03];t.dazu(`dunkelgrau`,X(.031,r-8e-4,r+.002,{kante:6e-4,n:28}).hin(m,0,h));for(let e of[0,90,180,270])t.dazu(`schwarz`,J(.014,.008,r-.002,r,.003).hin(0,0,.02).um(`y`,e).hin(m,0,h));t.dazu(`schwarz`,X(.007,r-.002,r,{kante:6e-4,n:14}).hin(m,0,h));for(let e of[0,1,2])t.dazu(e?`dunkelgrau`:`led-gruen`,X(.0028,r-.001,r+.001,{kante:4e-4,n:10}).hin(m-.012+e*.012,0,h+.052));for(let e of[45,135,225,315])t.dazu(`stahl`,J(.022,.15,i+.004,i+.009,.004).hin(0,0,.075).um(`y`,e).hin(0,0,u),X(.009,i-.001,i+.014,{n:10}).hin(0,0,.14).um(`y`,e).hin(0,0,u));t.dazu(`stahl`,X(.036,i+.004,i+.02,{kante:.003}).hin(0,0,u)),t.dazu(`schwarz`,S0([[0,i+.02],[.024,i+.02],[.029,i+.032],[.024,i+.044],[.0215,i+.046],[.0215,a+.02],[0,a+.02]],20).hin(0,0,u)),t.dazu(`metall/weiss`,X(.0175,i+.046,n-.008,{kante:8e-4,n:22}).hin(0,0,u)),t.dazu(`metall/weiss`,S0([[0,n-.05],[.026,n-.05],[.028,n-.02],[.034,n-.011],[.075,n-.009],[.078,n-.006],[.078,n],[0,n]],36).hin(0,0,u));for(let[e,r]of[[0,-.05],[1,.035]])t.dazu(`schwarz`,xy([[r,f+.012*e,s-.002],[r,f+.02,s-.03+.02],[r*.8,i+.03,s+.01],[r*.3,a+.05,u-.04],[e*.012-.006,a+.1,u-.022],[e*.012-.006,n-.02,u-.022]]));return t.fertig()}},s2=i({materialien:()=>s4,rezepte:()=>g4}),{Sammler:c2}=s0,l2=.021,u2=.027,d2=.05,f2=.55,p2=1.7,m2=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n],h2=(e,t)=>Math.hypot(t[0]-e[0],t[1]-e[1]),g2=(e,t,n)=>Math.max(n-t,Math.min(t-n,e));function _2(e,t=.002,n,r=!1){let i=new K,a=e.map(([e,t])=>t-e),o=a.indexOf(Math.min(...a)),[s,c]=[(o+1)%3,(o+2)%3];a[s]<a[c]!==r&&([s,c]=[c,s]);let l=(n,r)=>{let a=n.map(([n,r])=>n.map((n,i)=>e[i][+(n>0)]-(i===r?0:n*t))),l=n.map(([e,t])=>e.map((e,n)=>n===t?e:0)),u=a.map((t,n)=>r?i.ecke(t,l[n],t[s]+e[o][0]*3.1,t[c]+e[o][0]*1.7):i.ecke(t,l[n],t[s]+t[c],(t[o]-e[o][0])*f2)),[d,f]=[1,2].map(e=>a[e].map((e,t)=>e-a[0][t])),p=[0,1,2].map(e=>l.reduce((t,n)=>t+n[e],0));(d[1]*f[2]-d[2]*f[1])*p[0]+(d[2]*f[0]-d[0]*f[2])*p[1]+(d[0]*f[1]-d[1]*f[0])*p[2]<0&&u.reverse(),i.dreieck(u[0],u[1],u[2]),u.length>3&&i.dreieck(u[0],u[2],u[3])},u=[-1,1];for(let e=0;e<3;e+=1){let t=(t,n,r)=>{let i=[0,0,0];return i[e]=t,i[(e+1)%3]=n,i[(e+2)%3]=r,i};if(!n||n===`flaeche`==(e===o))for(let n of u)l([[-1,-1],[1,-1],[1,1],[-1,1]].map(([r,i])=>[t(n,r,i),e]),e===o);if(n!==`flaeche`)for(let n of u)for(let r of u)l([[t(-1,n,r),(e+1)%3],[t(-1,n,r),(e+2)%3],[t(1,n,r),(e+2)%3],[t(1,n,r),(e+1)%3]],!1)}if(n!==`flaeche`)for(let e of u)for(let t of u)for(let n of u)l([0,1,2].map(r=>[[e,t,n],r]),!1);return i}function v2(e,t,n,r,i={}){let a=i.rolle??`korpus`;e.dazu(a,_2([t,n,r],i.kante,`flaeche`,i.quer)).dazu(`${a}:kante`,_2([t,n,r],i.kante,`rand`,i.quer))}var y2=(e,t,n,r,i,a=.002)=>e.dazu(t,_2([n,r,i],a)),b2=(e,t=.008)=>e.flatMap((n,r)=>{let i=e[(r+1)%e.length],a=h2(n,i);return a>4*t?[n,m2(n,i,t/a),m2(n,i,1-t/a)]:[n]}),x2=([e,t],[n,r],i=.002,a=1)=>b2(l0([[e,n],[t,n],[t,r],[e,r]],i,a));function S2(e,t,n,r){let i=new K,a=h0(e,0),o=h0(e,.001).map(([e,t],n)=>[(e-a[n][0])*1e3,(t-a[n][1])*1e3]),s=[[r,t,0,-1],[0,t+r,1,0],[0,n-r,1,0],[r,n,0,1]].map(([e,n,r,s])=>{let c=0;return Array.from({length:a.length+1},(l,u)=>{let d=u%a.length;u&&(c+=h2(a[u-1],a[d]));let f=Math.hypot(...o[d])||1;return i.ecke([a[d][0]-o[d][0]*e,n,a[d][1]-o[d][1]*e],[o[d][0]/f*r,s,o[d][1]/f*r],c,(n-t)*f2)})});for(let e=0;e<3;e+=1)for(let t=0;t<a.length;t+=1)i.viereck(s[e][t],s[e][t+1],s[e+1][t+1],s[e+1][t]);return i}function C2(e,t,n,[r,i],a={}){let o=e=>e.map(([e,n])=>t===`y`?[e,n]:t===`z`?[e,-n]:[-e,-n]),s=e=>t===`y`?e:t===`z`?e.um(`x`,90):e.um(`x`,90).um(`y`,90),[c,l]=[a.rolle??`korpus`,a.kante??.002],u={kante:l,schritte:1,quer:a.quer},d=(a.loecher??[]).map(o),f=q(o(n),r,i,{...u,nur:`flaeche`,loecher:d.map(e=>h0(e,-l))});for(let e=0;e<f.u.length;e+=2)f.u[e]+=r*3.1,f.u[e+1]+=r*1.7;e.dazu(c,s(f));let p=q(o(n),r,i,{...u,nur:`rand`});for(let e=1;e<p.u.length;e+=2)p.u[e]*=f2;e.dazu(`${c}:kante`,s(p),...d.map(e=>s(S2(e,r,i,l))))}function w2(e,t,[n,r],i=`korpus`){let a=t.map(([e,t],r)=>r===n?[e,t]:[e+.0012,t-.0012]);for(let t=0;t<3;t+=1)for(let o of[-1,1]){if(t===n&&o===r)continue;let[s,c]=[(t+1)%3,(t+2)%3],l=new K,[u,d]=a[s][1]-a[s][0]>a[c][1]-a[c][0]?[s,c]:[c,s],f=[[0,0],[1,0],[1,1],[0,1]].map(([e,n])=>{let[r,i]=[[0,0,0],[0,0,0]];return r[t]=a[t][+(o>0)],r[s]=a[s][e],r[c]=a[c][n],i[t]=-o,l.ecke(r,i,r[u]+r[t],r[d])});o>0&&f.reverse(),l.viereck(f[0],f[1],f[2],f[3]),e.dazu(t===1&&o<0?i:`${i}:dunkel`,l)}}function T2(e,[t,n],[r,i],a,o=`korpus`){let[s,c]=[.003,(t+n)/2];C2(e,`z`,x2([t+s,n-s],[r+s,i-s]),[a-l2,a],{rolle:o,loecher:[x2([c-.055,c+.055],[i-.062,i-.036],.0128,5)]}),y2(e,`gummi`,[t,n],[r,i],[a-l2-.012,a-l2-.002])}function E2(e,[t,n],[r,i],a,o,s,c=`korpus`){let l=s.length,u=(n-t-(l-1)*l2)/l;v2(e,[t,n],[r,r+l2],[a-o,a],{rolle:c}),s.forEach((n,s)=>{let l=t+s*(u+l2);s&&v2(e,[l-l2,l],[r+l2,i],[a-o,a],{rolle:c}),n===`lade`?T2(e,[l,l+u],[r+l2,i],a,c):(w2(e,[[l,l+u],[r+l2,i],[a-o,a-.003]],[2,1],c),n([l,l+u],r+l2,a))})}function e4(e,t,n,[r,i,a],{neig:o=0,kipp:s=0,dreh:c=0,sinkt:l=.004}={}){for(let e of[n.stoff,n.naht])e.um(`x`,o).um(`z`,s).um(`y`,c);for(let e=0;e<n.stoff.u.length;e+=1)n.stoff.u[e]=n.stoff.u[e]*p2+(e%2?7.3*r+3.1*i:5.9*a+2.3*r);let u=i-l-n.stoff.rahmen().y1;e.dazu(t,n.stoff.hin(r,u,a)).dazu(t.includes(`/`)?t:t.includes(`:`)?t.split(`:`)[0]:`${t}:dunkel`,n.naht.hin(r,u,a))}function t4(e,t,n,r,i={}){let a=i.n??14,[o,s,c,l]=i.steht?[n/2,.5,.075,.05]:[n*.36,.34,.055,.03],u=e=>av(r*7.3+e)-.5,d=e=>{let t=2*e/a-1;return .45*t+.55*Math.sin(t*Math.PI/2)},f=Math.round(a*.31),p=d(a-f),m=(e,t)=>Math.exp(-((e/t)**2)),h=(a,f,h)=>{let[g,_]=[d(a),d(f)],[v,y]=[Math.max(0,1-g*g),Math.max(0,1-_*_)],b=(g*_)**8,x=i.steht?m(g+.3*u(5),.34)*Math.max(0,-_)**3:0,[S,C]=[e/2*g*(1-c*y-l*b),t/2*_*(1-c*v-l*b)+.028*x],w=(v*y)**s;if(i.steht&&(w*=(1+.26*_)*(1-.3*x)),i.gesteppt&&h)for(let n of[-p,p]){Math.abs(_)<p+.01&&(w*=1-.2*m((g-n)*e/2,.016)),Math.abs(g)<p+.01&&(w*=1-.2*m((_-n)*t/2,.016));for(let r of[-p,p])w*=1-.34*m(Math.hypot((g-n)*e/2,(_-r)*t/2),.042)}let[T,E]=[(1-Math.abs(g))*e/2,(1-Math.abs(_))*t/2],D=Math.sin(Math.atan2(E,T)*8+r*1.9+g*2)*m(Math.hypot(T,E)-.075,.045)*.0038,O=o*(i.steht?1:1-.5*b);return h?[S,O+(n-o)*w*(1+.14*u(1)*Math.sin(2*g+6*u(2))+.14*u(3)*Math.sin(2.4*_+6*u(4)))+D,C]:[S,i.steht?O-o*w-D:O-Math.min(O,o*2.3*w),C]},g=new K;for(let e of[!0,!1]){let t=Array.from({length:a+1},(t,n)=>Array.from({length:a+1},(t,r)=>{let i=h(n,r,e);return g.ecke(i,[0,1,0],i[0],i[2])}));for(let n=0;n<a;n+=1)for(let r=0;r<a;r+=1)e?g.viereck(t[n][r],t[n][r+1],t[n+1][r+1],t[n+1][r]):g.viereck(t[n][r],t[n+1][r],t[n+1][r+1],t[n][r+1])}let _=Y([0,1,2,3].flatMap(e=>Array.from({length:a},(t,n)=>{let[r,i]=[[n,0],[a,n],[a-n,a],[0,a-n]][e];return h(r,i,!0)})),.0026,{geschlossen:!0,n:4});if(i.gesteppt)for(let e of[f,a-f])for(let t of[f,a-f])_.dazu(X(.008,-.004,.003,{kante:.003,n:8}).hin(...h(e,t,!0)));return{stoff:g.glatt(75),naht:_}}function n4(e,t,n,r,i={}){let[a,o,s]=[i.kante??Math.min(.018,n*.3),i.bauch??.012,i.raster??.14],c=[i.ecke??.03].flat().map(e=>Math.max(e,a*1.1)),l=l0([[-e/2,-t/2],[e/2,-t/2],[e/2,t/2],[-e/2,t/2]],c,Math.max(...c)>.1?8:3).flatMap((e,t,n)=>{let r=n[(t+1)%n.length],i=Math.max(1,Math.round(h2(e,r)/s));return Array.from({length:i},(t,n)=>m2(e,r,n/i))}),u=l.length,d=l.map((e,t)=>{let[n,r]=[l[(t+u-1)%u],l[(t+1)%u]],i=h2(n,r);return[(r[1]-n[1])/i,(n[0]-r[0])/i]}),[f,p]=[e/2-a,t/2-a],m=(e,t)=>{let a=Math.max(0,1-Math.abs(e/f)**3)*Math.max(0,1-Math.abs(t/p)**3),s=n+o*a**.6+a*.0022*(Math.sin(11*e+r)+Math.sin(13*t+r*2.3));for(let[n,r,o]of i.mulden??[])s-=o*a**.4*Math.exp(-((e-n)**2+(t-r)**2)/.03);return s},h=(e,t)=>l.map(([n,r],i)=>[n-d[i][0]*e,t,r-d[i][1]*e]),g=(i.grob?[0,1]:[0,.5,1]).map(e=>h(-.005*Math.cos(e*Math.PI/2),n/2+(n/2-a)*e));for(let e of i.grob?[45,90]:[30,60,90])g.push(h(a*(1-Math.cos(e*Math.PI/180)),n-a*(1-Math.sin(e*Math.PI/180))));let[_,v]=[i.grob?2:Math.max(3,Math.min(6,Math.round(Math.min(f,p)/.075))),Math.min(f,p)],y=Math.max(f,p)-v,b=1.5*s*y/(y+v),x=(e,t)=>t&&b>0&&Array.isArray(i.ecke)?Math.sign(e)*Math.min(y,Math.round(Math.abs(e)/b)*b):e,S=Array.from({length:_},(e,t)=>h(a,0).map(([e,,n])=>{let r=(t+1)/_*v,[i,a]=[e*(1-r/f),n*(1-r/p)].map(e=>x(e,t===_-1));return[i,m(i,a),a]})),C=e=>{let t=new K,n=0,r,i=(e,r)=>{let i=0;return Array.from({length:u+1},(a,o)=>{let s=e[o%u];return o&&(i+=h2(l[o-1],l[o%u])),r?t.ecke(s,[0,1,0],s[0],s[2]):t.ecke(s,[0,1,0],i,n)})};return e.forEach((a,o)=>{o&&(n+=Math.hypot(...[0,1,2].map(t=>a[0][t]-e[o-1][0][t])));let s=i(a,o>=g.length);if(r)for(let e=0;e<u;e+=1)t.viereck(r[e],s[e],s[e+1],r[e+1]);r=o===g.length-1&&o+1<e.length?i(a,!0):s}),t},w=C([...g,...S]).dazu(C(i.beidseitig?[...g,...S]:g).gespiegelt(`y`).hin(0,n,0)).glatt(75),T=new K;if(i.keder!==!1)for(let e of[n-a*.29,a*.29])T.dazu(Y(h(a*.26,e),.0042,{geschlossen:!0,n:4}));return{stoff:w,naht:T}}function r4(e,t,n,r,i,a,[o,s,c]){let l=r/a,u=t.includes(`:`)?t.split(`:`)[0]:`${t}:dunkel`;for(let t=1;t<a;t+=1)e.dazu(u,Y([-1,1].map(e=>[o+e*(n/2-.02),s+i-.013,c-r/2+t*l]),.0045,{n:6}));for(let r=0;r<a;r+=1)e4(e,t,n4(n,l-.001,i,r,{ecke:.03,kante:Math.min(.034,i*.42),bauch:.014,keder:!1,raster:.24,grob:!0}),[o,s,c+(r-(a-1)/2)*l])}function i4(e,t){let n=[[0,-.008],[t*.6,-.006],[t-.012,-.001],[t-.003,.004],[t,.014],[t*1.02,e*.2]],r=n=>n.hin(0,-e/2).um(`z`,90).verformt((e,n,r)=>[e,Math.max(n,-t*.93),r]),i=e=>Y(f0(2*t-.004,24).map(([t,n])=>[t,e,n]),.0036,{geschlossen:!0,n:5});return{stoff:r(S0([...n,[t*1.03,e/2],...n.toReversed().map(([t,n])=>[t,e-n])],24)),naht:r(i(.002).dazu(i(e-.002)))}}function a4(e,t,n,r=.021){let[i,a]=[[],r*.52];for(let e=0;e<n;e+=1){let[o,s,c]=[e%2?-1:1,r/2+e*2*a,t/2-a-.016*av(e+3)];for(let e of[-1,-.5,0,.5,1])i.push([0,s,o*e*c]);if(e<n-1)for(let e of[-.9,-.3,.3,.9])i.push([0,s+a+a*Math.sin(e),o*(c+a*Math.cos(e))])}return{stoff:y0(i,u0(e,r,r*.47,2).flatMap((e,t,n)=>{let r=n[(t+1)%n.length];return h2(e,r)>.1?[0,.2,.4,.6,.8].map(t=>m2(e,r,t)):[e]}),!1).verformt((e,t,n)=>[e*(1+.02*Math.sin(t*130+n*9)),t*(1+.07*Math.sin(e*9+1)*Math.sin(n*11+2)),n+.004*Math.sin(e*14)]),naht:new K}}var o4=[`7a3a34`,`33495c`,`c8b792`,`4d6352`,`e2dccd`,`b58a45`,`5b5956`,`8b9ea5`],s4={"einbauten-buch":()=>{let[e,t]=[o4.length,32],n=new Uint8Array(e*t*4);for(let r=0;r<t;r+=1)for(let i=0;i<e;i+=1){let a=i%3!=2&&r>20-i%2*9&&r<25-i%2*9,o=r===t-1?`e9e4d6`:a?o4[(i+4)%e]:o4[i];n.set([0,2,4].map(e=>parseInt(o.slice(e,e+2),16)).concat(255),(r*e+i)*4)}let r=new sc(n,e,t);return r.colorSpace=yt,r.needsUpdate=!0,new W({map:r,roughness:.68})}};function c4(e,t,n,r,i){let a=0;for(let o=0;o<60;o+=1){let s=e=>av(r*31+o*5+e),c=.013+s(1)*.026,l=n*(.76+.24*s(2)),u=a+c+.06>t,d=_2([[0,c],[0,l],[-.14-.03*s(3),-.014*s(4)]],.003),f=(Math.floor(s(5)*o4.length)+.5)/o4.length;for(let e=0;e<d.anzahl;e+=1)d.u[e*2]=f,d.u[e*2+1]=d.n[e*3+1]>.9?.99:d.p[e*3+1]/l*.96;if(u&&d.um(`z`,12),e.dazu(`einbauten-buch`,i(d.hin(u?a+l*.208+.001:a))),u)return;a+=c+6e-4}}function l4(e,t,n,r,i,a,o,s=0){let c=q(u0(t,n,.03,4),0,r,{kante:.002,schritte:1,loecher:[u0(t-.012,n-.012,.024,4)]});e.dazu(`filz`,c.um(`y`,s).hin(i,a,o)),e.dazu(`gummi`,J(t-.014,n-.014,r*.3,r*.3+.004,.02).um(`y`,s).hin(i,a,o)),e.dazu(`gummi`,g0(.1,r*.62,r*.62+.028,n/2+8e-4,.002,.0135,6e-4).um(`y`,s).hin(i,a,o))}var u4=.012;function d4(e,[t,n],r,i,a,o,s,c=s>1){let[l,u]=[e=>i*(e+1)/a,e=>r/2-e*r/a],d=[[-r/2,d2],[r/2-u4,d2]];for(let i=0;i<a;i+=1){let o=i<a-1?u(i+1)-u4:-r/2;d.push([u(i)-u4,l(i)-u2],[o,l(i)-u2]);for(let r=0;r<s;r+=1){let[a,d]=[r,r+1].map(e=>t+(n-t)*e/s);v2(e,[a,d],[l(i)-u2,l(i)],[o,u(i)],{kante:.0026}),(i||!c)&&v2(e,[r?a:a+l2,r<s-1?d:d-l2],[i?l(i-1)-.012:d2,l(i)-u2],[u(i)-u4-l2,u(i)-u4])}}[t,n-l2].forEach((t,n)=>C2(e,`x`,b2(d),[t,t+l2],{quer:!0,loecher:o[n]}))}var f4=(e,t,n)=>e*t<e*n?[e*t,e*n]:[e*n,e*t],p4=(e,t,n)=>([r,i],a,o)=>{let s=Math.min(.3,(i-r-.03)/t-.012);for(let c=0;c<t;c+=1)l4(e,s,.32,n,(r+i)/2+(c-(t-1)/2)*(s+.014),a,o-.19-.012*av(c+r),3*av(c+i)-1.5)},m4=(e,t,n,r)=>([i,a],o,s)=>c4(e,(a-i)*t,n,r,e=>e.hin(i+.004,o,s-.03));function h4(e,t,[n,r],i,a,o,s){let[c,l,u]=[.03,i-.03-s,a+.012],d=c*Math.PI/2,f=l+d+a-c-o,p=(e,t)=>{let o=t*f,s=Math.min(Math.PI/2,Math.max(0,(o-l)/c)),[p,m]=[Math.max(0,o-l-d),Math.max(0,1-o/l)],h=a-c-p,g=m*(.008+.006*Math.sin(e*17+.6)+.003*Math.sin(e*37+2)),_=.017*Math.max(0,1-Math.abs(h/u)**3)**.6+.0016*Math.sin(e*15+p*8)*Math.min(1,p*9);return[n+e*(r-n)+.05*(p-.3)-m*.02+m*.01*Math.sin(e*6),i-c+Math.min(o-l,0)+c*Math.sin(s)+_+.005,h+(c+.006+g)*Math.cos(s)]};e.dazu(t,w0(p,18,24,.008,2));for(let n=0;n<=26;n+=1){let[r,i,a]=p(.012+n/26*.976,0),o=.006*(av(n+60)-.5);e.dazu(t,y0([[r,i+.002,a],[r+o,i-.034-.006*av(n),a+o*.6]],f0(.0074,5),!0))}}var g4={stufen:function(e){let t=new c2,n=Math.max(2,Math.round(e.t/.45)),r=e.id===`sitzstufen-gross`,i=e.h-.082,a=e.t/n,[o,s]=[-e.b/2,e.b/2-(r?.54:0)],c=t=>[[e.t/2-(t+1)*a+(t===n-1?.05:.02),e.t/2-t*a-u4-.05],[.095,i*(t+1)/n-u2-.045]],l=e=>x2(...c(e),.012,3);d4(t,[o,s],e.t,i,n,[r?[l(1),l(2)]:[l(n-1)],r?[]:[l(n-1)]],r?3:2);for(let[e,i,a]of r?[[1,-1,1],[2,-1,2]]:[[n-1,1,1]]){let[n,r]=c(e),l=i>0?s-l2:o+l2,u=i>0?[l-.42,l]:[l,l+.42];w2(t,[u,[r[0]-.006,r[1]+.006],[n[0]-.006,n[1]+.006]],[0,i]);for(let o=0;o<=a;o+=1){let s=o?r[0]+(r[1]-r[0])*o/(a+1):r[0]-.006;o&&v2(t,[u[0]+(i<0?.012:0),u[1]-(i>0?.012:0)],[s-.019,s],[n[0]-.005,n[1]+.005]);let c=(r[1]-r[0])/(a+1)-.03;(o+e)%2?c4(t,(n[1]-n[0])*.82,Math.min(.25,c),e*3+o,e=>e.um(`y`,i*90).hin(l-i*.03,s,i>0?n[1]-.004:n[0]+.004)):l4(t,.3,.28,Math.min(.22,c*.86),l-i*.18,s,(n[0]+n[1])/2,i*90)}}if(!r){let[e,r]=c(n-1);C2(t,`x`,x2([e[0]+.003,e[1]-.003],[r[0]+.003,r[1]-.003],.011,3),[o,o+l2],{quer:!0,loecher:[f0(.034,18).map(([t,n])=>[t+e[1]-.05,n+(r[0]+r[1])/2])]}),y2(t,`gummi`,[o+l2+.002,o+l2+.012],[r[0]-.01,r[1]+.01],[e[0]-.01,e[1]+.01])}if(E2(t,[o+l2,s-l2],[d2,i/n-u2],e.t/2-u4,.4,r?[`lade`,p4(t,2,.2),`lade`]:[`lade`,p4(t,2,.2)]),v2(t,[o+l2,s-l2],[d2,i-u2],[-e.t/2+.002,-e.t/2+.014]),y2(t,`gummi`,[-e.b/2+.04,e.b/2-.04],[0,.052000000000000005],[-e.t/2+.02,e.t/2-.055]),r){let r=[s,e.b/2];d4(t,r,e.t,i,2*n,[[],[]],1),v2(t,[r[0]+l2,r[1]-l2],[d2,i-u2],[-e.t/2+.002,-e.t/2+.014]);for(let o=0;o<2*n;o+=1){let[s,c]=[i*(o+1)/(2*n),e.t/2-o*a/2];for(let e of[.022,.04])y2(t,`gummi`,[r[0]+.03,r[1]-.03],[s-.002,s+.0014],[c-e-.011,c-e],7e-4)}}let u=Math.max(1,Math.round(e.b/.6));for(let o=0;o<n;o+=1)for(let c=0;c<u;c+=1){let l=-e.b/2+e.b/u*(c+.5);if((o*2+c)%3==2||l+.2>s)continue;let d=e=>av(o*11+c*3+e+(r?40:0))-.5;e4(t,o%2?`kissen:hell`:`kissen`,t4(Math.min(.43,e.b/u-.13),.38,.096,o*4+c+1,{n:u*n>5?u*n>14?13:16:20,gesteppt:!0}),[l+d(1)*.05,i*((n-o)/n),-e.t/2+a*(o+.5)+d(2)*.03],{dreh:d(3)*26})}return t.fertig()},nische:function(e){let t=new c2,[n,r,i]=[e.b/2,e.t/2,.025],a=x2([-n,n],[d2,e.h],[.006,.006,.11,.11],8),[o,s]=[.335,.085],c=x2([-n+s,n-s],[o,e.h-s],[.09,.09,.36,.36],12),l=(e,n,r,i)=>t.dazu(e,q(n.map(([e,t])=>[e,-t]),r,i,{kante:.001,nur:`rand`}).um(`x`,90));l(`korpus`,a,-r+.01,r-i-.005),l(`korpus:dunkel`,x2([-n+.006,n-.006],[.056,e.h-.006],[.002,.002,.104,.104],8),r-i-.01,r-i+.002),C2(t,`z`,a,[-r,-r+.012]);let u=[[-n+.12,-.012],[.012,n-.12]];C2(t,`z`,a,[r-i,r],{kante:.003,loecher:[c,...u.map(e=>x2(e,[.08,o-.045]))]});for(let e of u)T2(t,e,[.08,o-.045],r);y2(t,`gummi`,[-n+.05,n-.05],[0,.052000000000000005],[-r+.03,r-.05]);let d=h0(c,-.022),f=h0(c,-.021).map(([e,t],n)=>[(e-d[n][0])*1e3,(t-d[n][1])*1e3]),[p,m,h,g]=[r-i+.001,-r+.03,3,5],_=new K,v=0,y=Array.from({length:d.length+1},(e,t)=>{let n=t%d.length;return t&&(v+=h2(d[t-1],d[n])),Array.from({length:h*g+1},(e,t)=>{let r=t/(h*g),i=.017*Math.abs(Math.sin(r*h*Math.PI))**.55;return _.ecke([d[n][0]+f[n][0]*i,d[n][1]+f[n][1]*i,p+(m-p)*r],[0,1,0],v,r*(p-m))})});for(let e=0;e<d.length;e+=1)for(let t=0;t<h*g;t+=1)_.viereck(y[e][t],y[e+1][t],y[e+1][t+1],y[e][t+1]);t.dazu(`bezug`,_.glatt(28));for(let e=1;e<h;e+=1)t.dazu(`bezug:dunkel`,Y(d.map(([t,n])=>[t,n,p+(m-p)*e/h]),.003,{geschlossen:!0,n:4}));let[b,x]=[4,(2*n-2*s+.06)/4];y2(t,`bezug:dunkel`,[-n+.03,n-.03],[o-.03,e.h-.04],[-r+.013,-r+.035]);for(let n=0;n<b;n+=1)e4(t,`bezug`,n4(x-.003,e.h-s-o+.06,.05,n,{ecke:.014,keder:!1,bauch:.016,raster:.3,grob:!0}),[(n-(b-1)/2)*x,o-.03,-r+.055],{neig:90});let S=o+.115,C=e.t-.16;for(let e of[-1,1]){let i=n-s+.012;e4(t,`bezug`,n4(i-.003,C,.115,e+3,{mulden:[[e*.05,.05,.014]]}),[e*i/2,o,r-.022-C/2]),e4(t,`bezug`,n4(i-.03,.44,.12,e+7,{bauch:.022}),[e*(i/2-.008),S,-r+.155],{neig:80})}e4(t,`bezug:hell`,t4(.46,.46,.15,3,{steht:!0}),[-n+s+.27,S,-.09],{neig:68,dreh:34,kipp:6}),e4(t,`stoff/sand`,t4(.42,.42,.14,8,{steht:!0}),[n-s-.3,S,-.13],{neig:70,dreh:-20,kipp:-5});let w=e.h-s-.018;return t.dazu(`weiss`,X(.045,w-.016,w+.02,{kante:.004,n:24}).dazu(X(.007,w-.05,w,{n:10})).hin(0,0,.06)),t.dazu(`licht`,C0(.05,20).hin(0,w-.092,.06)),t.fertig()},sitzkoje:function(e){let t=new c2,[n,r,i,a]=[e.b/2,e.t/2,.09,.07],o=(t,n,r=!1)=>n4(t-.003,e.h-a-.002,i-.006,n,{ecke:r?[.24,.02,.02,.02]:.02,kante:.022,keder:!1,beidseitig:!0,bauch:.004,raster:.4,grob:!0}),[s,c]=[Math.max(3,Math.round(e.t/.45)),Math.max(3,Math.round((e.b-2*i)/.46))];for(let c of[-1,1]){for(let l=0;l<s;l+=1)e4(t,`bezug:hell`,o(e.t/s,l,l===s-1),[c*(n-i/2)-i/2+.003,a,-r+e.t/s*(l+.5)],{neig:90,dreh:90,sinkt:0});y2(t,`gummi`,f4(c,n-.02,n-i+.02),[0,a+.004],[-r+.03,r-.05]),t.dazu(`gummi`,q(x2([-r+.02,r-.03],[a+.01,e.h-.03],[.002,.002,.23,.002],6).map(([e,t])=>[-e,-t]),-.006,.006,{kante:.001}).um(`x`,90).um(`y`,90).hin(c*(n-i/2),0,0))}for(let s=0;s<c;s+=1)e4(t,`bezug:hell`,o((e.b-2*i)/c,s+9),[-n+i+(e.b-2*i)/c*(s+.5),a,-r+.003],{neig:90,sinkt:0});y2(t,`gummi`,[-n+.06,n-.06],[0,a+.004],[-r+.02,-r+.07]),y2(t,`gummi`,[-n+i/2,n-i/2],[a+.01,e.h-.03],[-r+i/2-.006,-r+i/2+.006]);let[l,u,d]=[n-i,.5,e.t-i-.05],f=-r+i+d/2;for(let e of[-1,1]){t.dazu(`bezug`,q([[e*l,-.452],[e*(l-.082),-.452],[e*l,-.87]],f-d/2+.03,f+d/2-.03,{kante:.004}).um(`x`,90)),y2(t,`gummi`,f4(e,l,l-u+.075),[0,a+.004],[f-d/2+.03,f+d/2-.04]);for(let n of[-1,1]){let r=e*2+n+5,i=f+n*d/4;y2(t,`bezug`,f4(e,l,l-u+.035),[a,.318],[i-d/4+.001,i+d/4-.001],.012),e4(t,`bezug`,n4(d/2-.003,u,.135,r,{mulden:[[0,.03,.018]],raster:.18,bauch:.016}),[e*(l-u/2),.316,i],{dreh:e*-90}),e4(t,`bezug`,n4(d/2-.02,.46,.11,r+6,{bauch:.026,beidseitig:!0,raster:.2,ecke:.045}),[e*(l-.085),.452,i],{neig:79,dreh:e*-90})}}let[p,m,h]=[e.b-1.38,e.t-.52,.06];C2(t,`y`,b2(u0(p,m,.04,6).map(([e,t])=>[e,t+h])),[.713,.738],{rolle:`tisch`,kante:.003}),t.dazu(`alu`,q(u0(.09,.2,.012).map(([e,t])=>[e,t+h-m/2+.2]),.735,.7395,{kante:.001}));for(let e of[-1,1]){let n=h+e*m*.29;t.dazu(`metall/schwarz`,J(p*.74,.3,0,.01,.02,{kante:.003}).hin(0,0,n),X(.03,.008,.7,{kante:.001,n:24}).hin(0,0,n),J(p*.7,.07,.698,.714,.006).hin(0,0,n))}return t.fertig()},fensterbank:function(e){let t=new c2,[n,r]=[e.b/2,e.t/2],i=e.h-.148;v2(t,[-n,n],[i-u2,i],[-r,r],{kante:.0026});for(let e of[-1,1])v2(t,f4(e,n,n-l2),[d2,i-u2],[-r,r-.01]);v2(t,[-n+l2,n-l2],[d2,i-u2],[-r+.002,-r+.014]);let a=Math.max(2,Math.round(e.b/.5));E2(t,[-n+l2,n-l2],[d2,i-u2],r-.01,e.t-.03,Array.from({length:a},(e,n)=>n%3==0?m4(t,n?.66:.78,.185,n+2):n%3==1?`lade`:p4(t,1,.15))),y2(t,`gummi`,[-n+.04,n-.04],[0,.052000000000000005],[-r+.02,r-.055]);for(let r of[-1,1])e4(t,`bezug`,n4(n-.013,e.t-.02,.078,r+2,{mulden:[[r*.1,.02,.01]],raster:.12}),[r*n/2,i,.004]);let o=Math.min(.42,e.t-.08);return e4(t,`bezug:hell`,t4(.46,o,.09,4),[-n+.31,i+.082,-.01],{dreh:11,sinkt:.012}),e4(t,`stoff/moosgruen`,t4(.4,o-.04,.088,9),[n-.3,i+.082,-.015],{dreh:-16,sinkt:.012}),t.fertig()},podest:function(e){let t=new c2,n={rolle:`holz/birke`},[r,i]=[e.b/2,e.t/2],a=e.h-.128,[o,s]=[.07,a-u2];E2(t,[-i+.03,i-.03],[d2,s],r-.01,.4,[m4(t,.5,.17,3),`lade`,p4(t,2,.13)],n.rolle),t.alle(e=>e.um(`y`,90)),E2(t,[-r+.03,r-.03],[d2,s],i-.01,.4,[`lade`,`lade`,`lade`],n.rolle),v2(t,[-r+.01,-r+.031],[d2,s],[-i+.01,i-.01],n),v2(t,[r-.031,r-.01],[d2,s],[i-.031,i-.01],n),v2(t,[-r+.031,r-.01],[d2,s],[-i+.01,-i+.031],n),y2(t,`gummi`,[-r+.06,r-.06],[0,.052000000000000005],[-i+.06,i-.06]),C2(t,`y`,x2([-r,r],[-i,i],.004),[s,a],{...n,kante:.0026,loecher:[x2([-r+o,r-o],[-i+o,i-o],.03,3)]}),y2(t,`gummi`,[-r+o-.01,r-o+.01],[s,s+.03],[-i+o-.01,i-o+.01]),r4(t,`stoff/sand`,e.b-2*o-.008,e.t-2*o-.008,.066,5,[0,s+.004,0]);let c=s+.077;return e4(t,`stoff/ocker`,t4(.56,.5,.092,2),[g2(-r*.56,r,.36),c,g2(-i*.6,i,.34)],{dreh:14,sinkt:.012}),e4(t,`stoff/petrol`,t4(.46,.42,.09,6),[-r*.05,c,g2(-i*.62,i,.28)],{dreh:-11,sinkt:.012}),e4(t,`stoff/petrol`,t4(.46,.42,.09,11),[g2(r*.6,r,.34),c,i*.16],{dreh:38,sinkt:.012}),e4(t,`stoff/petrol`,a4(.5,.36,3),[g2(-r*.55,r,.34),c,g2(i*.5,i,.32)],{dreh:24,sinkt:.008}),t.fertig()},empore:function(e){let t=new c2,[n,r,i,a]=[e.b/2,e.t/2,.09,.012],o=e.h-.98,[s,c]=[n-.66,r-.46],l=[[-n+a,0,-r+a],[n-a-i,0,-r+a],[-n+a,0,r-a-i],[s-a-i,0,r-a-i],[n-a-i,0,c-a-i],[s-a-i,o-.01,c-a-i]];for(let[n,r,a]of l)y2(t,`korpus`,[n,n+i],[r,e.h-.04],[a,a+i],.005);C2(t,`y`,b2(l0([[-n,-r],[n,-r],[n,c],[s,c],[s,r],[-n,r]],.004,1)),[o-u2,o],{kante:.003});let[u,d]=[o-u2-.15,.045],f=(e,n)=>v2(t,e,[u,o-u2],n,{kante:.004});for(let[e,t]of[[-r+.03,n-.1],[r-.03-d,s-.1]])f([-n+.1,t],[e,e+d]);f([s-.02,n-.1],[c-.03-d,c-.03]);for(let[e,t,i]of[[-n+.03,-r+.1,r-.1],[n-.03-d,-r+.1,c-.1],[s-.03-d,c-.1,r-.1]])f([e,e+d],[t,i]);let p=a+i/2,m=[[[-n+p,-r+p],[n-p,-r+p]],[[-n+p,r-p],[s-p,r-p]],[[-n+p,-r+p],[-n+p,r-p]],[[s-p,c-p],[s-p,r-p]],[[n-p,-r+p],[n-p,c-p]]];for(let[n,r]of m){let[a,s]=[h2(n,r),n[1]===r[1]],[c,l]=s?[[n[0],r[0]],[n[1],n[1]]]:[[n[0],n[0]],[n[1],r[1]]],u=([e,t],n)=>[e-n,t+n];v2(t,u(c,i/2-(s?0:.001)),[e.h-.04,e.h-(s?.008:.0085)],u(l,i/2),{kante:.006});for(let n of[o+.07,e.h-.078])y2(t,`metall/schwarz`,u(c,.006),[n,n+.03],u(l,.006));let d=Math.max(1,Math.round((a-i)/.11));for(let s=1;s<d;s+=1){let[c,l]=m2(n,r,(i/2+(a-i)*s/d)/a);t.dazu(`metall/schwarz`,y0([[c,o+.08,l],[c,e.h-.06,l]],f0(.012,6),!0))}}let h=e=>r-.09+(c+.11-r)*e/o;for(let e of[s+.03,n-.055])C2(t,`x`,b2([[h(0)-.055,0],[h(0)+.055,0],[h(o)+.055,o-.002],[h(o)-.02,o-.002]]),[e,e+.03]);for(let e=1;e<=5;e+=1){let r=o*e/6;v2(t,[s+.06,n-.055],[r-u2,r],[h(r)-.055,h(r)+.06],{kante:.004}),y2(t,`gummi`,[s+.08,n-.075],[r-.001,r+.0014],[h(r)+.03,h(r)+.045],6e-4)}v2(t,[-n+.1,n-.1],[.015,u+.01],[-r+.04,-r+.058]),y2(t,`filz`,[-n+.09,n-.09],[.02,u],[-r+.06,-r+.085],.004),C2(t,`x`,x2([-r+.1,r-.1],[.015,u+.01]),[-n+.045,-n+.045+l2],{loecher:[f0(.68,40).map(([e,t])=>[e,t+.6])],quer:!0}),r4(t,`kissen:dunkel`,e.b-.6,e.t-.42,.1,4,[-.14,.004,-.08]),e4(t,`kissen`,t4(.56,.56,.19,1,{steht:!0}),[-.78,.105,-r+.27],{neig:69,dreh:9,kipp:4}),e4(t,`kissen:hell`,t4(.5,.5,.17,5,{steht:!0}),[-.24,.105,-r+.25],{neig:71,dreh:-6,kipp:-5}),e4(t,`kissen:hell`,t4(.5,.45,.14,9),[.2,.105,.3],{dreh:24});let g=(e,t,n)=>X(e,t,n,{kante:.006,n:28}).um(`x`,90).hin(.34,u-.42,-r+.085);t.dazu(`metall/schwarz`,g(.075,0,.022)).dazu(`licht`,g(.064,.01,.034));let[_,v,y,b]=[n-.03,-r+.11,c-.11,3];for(let e of[v,y])v2(t,[_-.26,_],[0,u],[e-.0105,e+.0105]);for(let e=0;e<=b;e+=1){let n=.05+(u-.07)*e/b;if(v2(t,[_-.26,_-.002],[n,n+.019],[v+.0105,y-.0105]),e===b)break;c4(t,(y-v)*[.42,.62,.3][e],Math.min(.26,u/b-.06),e+3,e=>e.um(`y`,90).hin(_-.03,n+.019,y-.014)),e!==1&&l4(t,.34,.22,.2,_-.14,n+.019,v+.24,90)}return y2(t,`korpus:dunkel`,[_-.272,_-.26],[.05,u],[v,y]),r4(t,`kissen`,e.b-.34,e.t*.7,.08,4,[0,o,-r+.13+e.t*.35]),e4(t,`kissen:hell`,t4(.52,.52,.18,12,{steht:!0}),[-.62,o+.085,-r+.21],{neig:72,dreh:5,kipp:4}),e4(t,`kissen:hell`,t4(.5,.45,.14,15),[.5,o+.085,-.3],{dreh:-20}),t.fertig()},tagesbett:function(e){let t=new c2,n={rolle:`gestell`,kante:.003},[r,i]=[e.b/2,e.t/2],[a,o]=[.2,e.h-.142],s=i-.014;for(let e of[[-i,-i+.027],[s-.027,s]])v2(t,[-r,r],[a-.1,a],e,n);for(let e of[-1,1])v2(t,f4(e,r,r-.027),[a-.1,a],[-i+.027,s-.027],n);v2(t,[-r+.027,r-.027],[a-.03,a-.012],[-i+.027,s-.027],n),iv((e,n)=>{t.dazu(`gestell`,X(.017,.004,a-.03,{r1:.027,kante:.002,n:20}).hin(e*(r-.13),0,n*(i-.075))),t.dazu(`gummi`,X(.015,0,.006,{n:14}).hin(e*(r-.13),0,n*(i-.075)))}),e4(t,`bezug`,n4(e.b-.02,e.t-.034,o-a+.012,1,{ecke:.05,bauch:.012,mulden:[[-.1,.05,.012],[.1,.02,.01]]}),[0,a-.012,-.007],{sinkt:0});let c=(e.b-.4)/2;for(let e of[-1,1])e4(t,`bezug`,i4(c,.075),[e*(c/2+.01)+.14,o+.01,-i+.1],{dreh:e*1.2,sinkt:.012});return e4(t,`bezug:hell`,t4(.36,.56,.14,5),[-r+.27,o+.01,.06],{dreh:5,sinkt:.014}),h4(t,`stoff/terrakotta:dunkel`,[r-.7,r-.22],o,s,-i+.23,a-.05),t.fertig()}},_4=i({ausnahmen:()=>C4,materialien:()=>S4,rezepte:()=>c3}),{Sammler:v4}=s0;function y4(e,t,n){let r=new Uint8Array(e*t*4);for(let i=0;i<t;i+=1)for(let a=0;a<e;a+=1)r.set(n(a/Math.max(1,e-1),i/Math.max(1,t-1)).map(e=>Math.round(Math.max(0,Math.min(1,e))*255)),(i*e+a)*4);let i=new sc(r,e,t);return i.colorSpace=yt,i.minFilter=m,i.magFilter=m,i.needsUpdate=!0,i}var b4=[[1,.56,.24],[.98,.36,.42],[.62,.34,.86]],x4=e=>{let t=e*(b4.length-1.0001),n=Math.floor(t);return[0,1,2].map(e=>b4[n][e]+(b4[n+1][e]-b4[n][e])*(t-n))},S4={"licht-schirm":()=>new W({color:`#f3ecdf`,roughness:.7,emissive:`#ffd9a3`,emissiveIntensity:1.15,emissiveMap:y4(1,32,(e,t)=>{let n=1-.55*t**.8;return[n,n,n,1]})}),"licht-farbig":()=>new W({color:`#77716d`,roughness:.5,emissive:`#ffffff`,emissiveIntensity:1.25,emissiveMap:y4(32,1,e=>[...x4(e),1])}),lichtschein:()=>{let e=y4(64,32,(e,t)=>{let[n,r]=[Math.abs(2*e-1),Math.abs(2*t-1)];return[...x4(e),.62*(1-r)**2*Math.min(1,(1-n)/.1)]});return new W({color:`#000000`,roughness:1,map:e,emissive:`#ffffff`,emissiveMap:e,emissiveIntensity:1,transparent:!0,depthWrite:!1})}},C4={lichtleiste:`Der Lichtschein auf der Wand ragt über das Profil hinaus`},w4=(e,t=5)=>x0(e.map(([e,t])=>[e,t,0]),t).map(([e,t])=>[e,t]),T4=e=>e.um(`x`,90);function E4(e,t=0,n=0,r=0,i=20){let a=new K,o=a.ecke([t,n,r],[0,0,1],0,0),s=Array.from({length:i+1},(o,s)=>{let c=s/i*2*Math.PI;return a.ecke([t+e*Math.cos(c),n+e*Math.sin(c),r],[0,0,1],e*Math.cos(c),e*Math.sin(c))});for(let e=0;e<i;e+=1)a.dreieck(o,s[e],s[e+1]);return a}function e3(e,t,n,r,i=12){let[a,o]=[t[1]-e[1],t[2]-e[2]],s=Math.hypot(a,o);return Array.from({length:r*i+1},(t,c)=>{let[l,u]=[c/(r*i),c/i*2*Math.PI];return[e[0]+n*Math.cos(u),e[1]+a*l-o/s*n*Math.sin(u),e[2]+o*l+a/s*n*Math.sin(u)]})}function t3(e,t=.002,n=44){let[r,i]=[e[0][0],e[e.length-1][1]],a=S0([[0,i-t],...e.toReversed().map(([e,n])=>[e-t,Math.max(0,n-t)])],n);for(let e=0;e<a.anzahl;e+=1)a.u[e*2]=.5,a.u[e*2+1]=1-a.p[e*3+1]/i;let o=Array.from({length:9},(e,n)=>{let i=n/8*2*Math.PI;return[r-t/2+t*1.1*Math.cos(i),t*1.1*Math.sin(i)]});return{schirm:new K().dazu(S0(e,n),S0(o,n)),"licht-schirm":a}}var n3=.056;function r3(e=`weiss`){let t=e===`weiss`?`weiss:dunkel`:`schwarz`;return{[e]:T4(q(u0(n3,n3,.005,3),-.0175,0,{kante:.0014,loecher:[f0(.041,26)]})),[t]:E4(.0206,0,0,-.0165,26),"schwarz:dunkel":new K().dazu(E4(.0031,-.0095,0,-.0161,10),E4(.0031,.0095,0,-.0161,10)),chrom:new K().dazu(...[-1,1].map(e=>J(.0055,.0035,-.0165,-.005,.001).um(`x`,90).hin(0,e*.0188,0)))}}function i3(e=`weiss`){let t=[[-.011,.012,.0135,.0062],[.011,.012,.0135,.0062],[-.011,-.01,.0095,.0036],[.011,-.01,.0095,.0036]];return{[e]:T4(q(u0(n3,n3,.005,3),-.0175,0,{kante:.0014,loecher:t.map(([e,t,n,r])=>u0(n,r,r*.45,2).map(([n,r])=>[n+e,r-t]))})),"schwarz:dunkel":T4(J(.044,.044,-.012,-.007,.001)),chrom:new K().dazu(...t.map(([e,t,n,r])=>T4(J(n*.72,r*.3,-.008,-.0025,4e-4)).hin(e,t,0)))}}var a3=(e,t,n,r,i,a)=>{let o=n*Math.PI/2;e.gruppe(t,Math.sin(o)*r+Math.cos(o)*i,a,Math.cos(o)*r-Math.sin(o)*i,n*90)};function o3(e,t,n,r,i){let[a,o,s]=[e/2,t/2,n/2];return l0([[-a,-o],[-s,-o],[-s,-o+r],[s,-o+r],[s,-o],[a,-o],[a,-s],[a-r,-s],[a-r,s],[a,s],[a,o],[s,o],[s,o-r],[-s,o-r],[-s,o],[-a,o],[-a,s],[-a+r,s],[-a+r,-s],[-a,-s]],[i,.002,0,0,.002],5)}var s3=(e,t)=>Math.min(t,e.raumhoehe-e.h-.25),c3={stehleuchte:function(e){let t=new v4,n=e.b/.4,r=`metall/schwarz`,[i,a,o]=[-.152*n,-.045*n,.15*n];t.dazu(`gummi`,X(o-.008,0,.004,{kante:.001,n:40})),t.dazu(r,S0([[0,.003],[o-.002,.003],[o,.005],[o,.011],[o-.0015,.0145],[o-.005,.0165],[o-.012,.0175],[0,.019]],56)),t.alle(e=>e.hin(0,0,a));let[s,c,l]=[e.h-.014,e.h*.55,-.042*n];t.dazu(r,X(.017,.016,.052,{r1:.0125,kante:.003,n:20}).hin(0,0,i)),t.dazu(r,Y([[0,.02,i],[0,c,i]],.0095,{n:16})),t.dazu(`messing`,X(.0125,c-.016,c+.012,{kante:.002,n:20}).hin(0,0,i)),t.dazu(r,Y([[0,c,i],[0,s,i],[0,s,l]],.0065,{bogen:.06,schritte:9,n:14}));let[u,d]=[.1725*n,.215],f=t3(w4([[u,0],[u*.975,.032],[u*.875,.078],[u*.66,.118],[u*.4,.141],[u*.2,.15],[.026,.153]],4));f.schirm.dazu(X(.027,.148,.2,{r1:.024,kante:.005,n:26})),f.schwarz=X(.021,.105,.152,{kante:.002,n:20}),f.licht=C0(.042,22).mal(1,1.08,1).hin(0,.072,0),f.messing=new K().dazu(X(.012,-.017,.017,{kante:.002,n:18}).um(`z`,90).hin(0,d,0),X(.006,.196,d,{n:12}));for(let e of Object.values(f))e.hin(0,-d,0).um(`x`,-24);t.gruppe(f,0,s,l);let p=.0032;t.dazu(`schwarz`,Y(x0([[.085,.045],[.108,.078],[.135,.11],[.164,.127],[.186,.1],[.19,.02],[.184,-.07],[.187,-.14],[.176,-.19]].map(([e,t])=>[e*n,p,t*n]),6),p,{n:8}));let m={schwarz:J(.066,.034,0,.021,.014,{kante:.006,schritte:3}),weiss:X(.0095,.018,.0255,{kante:.002,n:18})};return t.gruppe(m,.135*n,0,.11*n,-42),t.fertig()},pendelleuchte:function(e){let t=new v4,[n,r]=[e.b/2-.002,e.h],i=t3(w4([[n,0],[n*.985,r*.1],[n*.925,r*.27],[n*.79,r*.46],[n*.57,r*.625],[n*.34,r*.715],[n*.18,r*.745],[.042,r*.755]],5),.0025,60);i.schirm.dazu(S0(w4([[.043,r*.74],[.041,r*.8],[.034,r*.9],[.026,r*.93],[0,r*.932]],3),32)),i.messing=X(.0085,r*.92,r,{r1:.006,kante:.002,n:16}),i.schwarz=X(.024,r*.5,r*.75,{kante:.002,n:20}),i.licht=C0(.062,26).hin(0,r*.36,0);let a=s3(e,2);return t.gruppe(i,0,a,0),t.dazu(`schwarz`,Y([[0,a+r-.01,0],[0,e.raumhoehe-.02,0]],.0034,{n:8})),t.dazu(`schirm`,X(.058,e.raumhoehe-.03,e.raumhoehe,{r1:.06,kante:.004,n:36})),t.dazu(`messing`,X(.0065,e.raumhoehe-.046,e.raumhoehe-.028,{r1:.009,kante:.002,n:14})),t.fertig()},tischleuchte:function(e){let t=new v4,n=e.b/.2,r=.088*n;t.dazu(`gummi`,X(r-.005,0,.003,{kante:8e-4,n:36})),t.dazu(`schirm`,S0([[0,.002],[r-.0015,.002],[r,.004],[r,.012],[r-.001,.015],[r-.004,.0175],[r-.01,.0185],[0,.02]],48));let[i,a,o]=[[-.018*n,.052],[-.078*n,e.h*.55],[-.014*n,e.h-.012]];t.dazu(`schirm`,X(.011,.018,i[1],{r1:.009,kante:.002,n:18}).hin(0,0,i[0]));let s=([e,t],n,r=0)=>[n,t+r,e];for(let e of[-.0105,.0105]){t.dazu(`alu`,Y([s(i,e),s(a,e)],.0032,{n:9}),Y([s(a,e*.62),s(o,e*.62)],.0032,{n:9}));let n=t=>[e*1.9,i[1]+(a[1]-i[1])*t,i[0]+(a[0]-i[0])*t];t.dazu(`stahl`,Y(e3(n(.07),n(.42),.0036,20,7),9e-4,{n:4}),Y([n(.42),n(.93)],.001,{n:5})),t.dazu(`stahl`,Y([[-Math.abs(e)*2.1,n(.93)[1],n(.93)[2]],[Math.abs(e)*2.1,n(.93)[1],n(.93)[2]]],.0016,{n:6}))}for(let[e,n]of[[i,.023],[a,.017],[o,.012]]){t.dazu(`schwarz`,X(.0085,-n,n,{kante:.0015,n:16}).um(`z`,90).hin(0,e[1],e[0]));for(let r of[-1,1])t.dazu(`schwarz`,X(.012,-.0022,.0022,{kante:.0012,n:18}).um(`z`,90).hin(r*n,e[1],e[0]))}let[c,l]=[.063*n,.142],u=t3(w4([[c,0],[c*.95,.02],[c*.82,.048],[c*.6,.072],[c*.4,.085],[.0215,.09]],4),.0016,36);u.schirm.dazu(X(.0225,.086,.128,{r1:.0195,kante:.005,n:24})),u.licht=C0(.024,18).hin(0,.034,0),u.schwarz=new K().dazu(X(.014,.05,.092,{n:14}),X(.006,.126,l,{n:12}));for(let e of Object.values(u))e.hin(0,-l,0).um(`x`,-28);return t.gruppe(u,0,o[1],o[0]),t.dazu(`schwarz`,Y(x0([[0,o[1]-.012,o[0]+.004],[.002,o[1]-.045,o[0]-.034],[0,a[1]+.05,a[0]-.002],[0,a[1]-.02,a[0]-.013],[0,a[1]-.09,a[0]+.004],[0,i[1]+.06,i[0]-.024],[0,.017,i[0]-.03]],6),.0021,{n:7})),t.dazu(`schwarz`,Y([[.02,.0045,-r+.01],[.022,.0025,-e.t/2+.001]],.0024,{n:7})),t.fertig()},lichtleiste:function(e){let t=new v4,[n,r,i]=[-e.t/2,e.t/2,.1*e.t],a=(e,t,n)=>q(e,-t/2,t/2,{kante:n}).um(`z`,90),o=u0(e.h,i-n,.003).map(([e,t])=>[e,t+(i+n)/2]);t.dazu(`alu`,a(o,e.b-.006,6e-4));let s=Array.from({length:15},(t,n)=>{let a=n/14*Math.PI;return[-Math.cos(a)*e.h*.42,i-.002+Math.sin(a)**.8*(r-i+.001)]}),c=a(s,e.b-.008,4e-4);for(let t=0;t<c.anzahl;t+=1)c.u[t*2]=c.p[t*3]/e.b+.5,c.u[t*2+1]=.5;t.dazu(`licht-farbig`,c);let l=[...s.map(([e,t])=>[e*1.12,t+.001]),[e.h/2,n],[-e.h/2,n]];for(let n of[-1,1])t.dazu(`dunkelgrau`,a(l,.005,.0012).hin(n*(e.b/2-.0025),0,0));for(let r of[.3,.62])t.dazu(`alu:dunkel`,J(e.b-.012,.002,-e.h/2-3e-4,e.h/2+3e-4,4e-4).hin(0,0,n+(i-n)*r));let u=Math.max(2,Math.round(e.b/.7));for(let r=0;r<u;r+=1)t.dazu(`stahl`,J(.022,i-n-.004,e.h/2-.001,e.h/2+.002,.001).hin(((r+.5)/u-.5)*e.b,0,(i+n)/2-.001));return t.dazu(`lichtschein`,_0(e.b+.16,.5,0,n+8e-4)),t.alle(t=>t.hin(0,e.uk+e.h/2,0)).fertig()},stromsaeule:function(e){let t=new v4,n=`metall/anthrazit`,[r,i]=[e.b*.63,e.t*.63],[a,o]=[.42,e.h-.145];t.dazu(`gummi`,J(e.b-.03,e.t-.03,0,.004,.03)),t.dazu(n,J(e.b-.004,e.t-.004,.003,.015,.035,{kante:.004,schritte:3}));for(let[n,r]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.dazu(`stahl`,X(.006,.014,.0165,{kante:.001,n:12}).hin(n*(e.b/2-.028),0,r*(e.t/2-.028)));t.dazu(`schwarz`,J(r-.012,i-.012,.014,.024,.018)),t.dazu(n,q(o3(r,i,.06,.02,.022),.022,o,{kante:.001}));let s=.0575;for(let e=0;e<4;e+=1){let n=(e%2?r:i)/2,a=e===0?3:2,c=o-.012-n3/2;e===0&&(a3(t,i3(),0,n-.001,0,c),c-=s);for(let r=0;r<a;r+=1)a3(t,r3(),e,n-.001,0,c),c-=s;a3(t,{schwarz:g0(n3,.028,c+n3/2-5e-4,0,.012,.004,.0012).dazu(g0(n3,o-.0105,o-.001,0,.012,.002,.001))},e,n-.0015,0,0)}t.dazu(`licht`,J(r-.008,i-.008,o-.002,o+.012,.018));let c=e.h-i/2*a;t.dazu(n,J(r,i,o+.01,c,.022,{kante:.005,schritte:3}).verformt((e,t,n)=>[e,t>o+.03?t-n*a:t,n]));let l={gummi:X(.043,-.002,.0022,{kante:.0015,n:36}),"schwarz:dunkel":J(.03,.003,0,.0026,.001).dazu(J(.003,.03,0,.0026,.001)),"led-gruen":X(.0022,-.001,.0012,{kante:5e-4,n:10}).hin(r/2-.02,0,i/2-.016)};for(let e of Object.values(l))e.um(`x`,Math.atan(a)*180/Math.PI);return t.gruppe(l,0,c,0),t.fertig()},stromdecke:function(e){let t=new v4,n=s3(e,1.9),[r,i]=[n+e.h*.17,n+e.h*.72],a=(r+i)/2,[o,s]=[a-.031,a+.031],c=`kunststoff/weiss`;t.dazu(c,J(e.b,e.t,r,o,.032,{kante:.002,kanteUnten:.016,schritte:4}),J(e.b,e.t,s,i,.032,{kante:.016,kanteUnten:.002,schritte:4})),t.dazu(c,q(o3(e.b-.003,e.t-.003,.11800000000000001,.02,.031),o,s,{kante:5e-4}));for(let n=0;n<4;n+=1)for(let r of[-1,1])a3(t,n%2&&r>0?i3(`dunkelgrau`):r3(`dunkelgrau`),n,(n%2?e.b:e.t)/2-.003,r*.029,a);t.dazu(`schwarz`,Y([[-.05,r+.004,0],[-.05,n+.007,0],[.05,n+.007,0],[.05,r+.004,0]],.007,{bogen:.024,schritte:6,n:12}));let l=n+e.h;t.dazu(`schwarz`,S0([[.03,i-.001],[.03,i+.008],[.024,i+.014],[.014,i+.024],[.011,l-.012],[.009,l],[0,l]],22));let u=e.raumhoehe,[d,f]=[l+.015,Math.min(l+.5,u-.06)],p=Math.round((f-d)/.021);return t.dazu(`schwarz`,Y([[0,l-.004,0],[.004,l+.006,0],...e3([0,d,0],[0,f,0],.024,p,14),[.006,f+.012,.004],[0,Math.min(f+.04,u-.02),0],[0,u-.01,0]],.0042,{n:6})),t.dazu(`stahl`,Y([[0,l-.004,0],[0,u-.01,0]],.0013,{n:5})),t.dazu(c,X(.055,u-.034,u,{r1:.06,kante:.005,n:32})),t.dazu(`schwarz`,X(.01,u-.05,u-.032,{r1:.014,kante:.002,n:16})),t.fertig()},akkustation:function(e){let t=new v4,n=.045,[r,i]=[.04,e.h-.135],[a,o,s]=[e.b-.07,-e.t/2+.03,e.t/2-.012],[c,l]=[s-o,(o+s)/2];t.dazu(`kunststoff/weiss`,J(a,c,r,i,.045,{kante:.02,schritte:5}).hin(0,0,l));let u=u0(i-r+.006,c+.008,.055,6);for(let n of[-1,1]){t.dazu(`dunkelgrau`,q(u,-.0175,.0175,{kante:.012,schritte:4}).um(`z`,90).hin(n*(e.b/2-.0185),(r+i)/2,l));for(let a of[-1,0,1])t.dazu(`schwarz`,J(.004,c*.5,-.004,.004,.0018).hin(n*(e.b/2-.0025),(r+i)/2+a*.03,l))}let[d,f]=[r+.055,i-.05];t.dazu(`schwarz`,g0(a-.045,d,f,s+.003,.012,.018,.0025));let p=d+.047;t.gruppe(r3(),-.06324,p,s+.02).gruppe(r3(),0,p,s+.02).gruppe(i3(),.06324,p,s+.02);let[m,h]=[f-.062,.07];t.dazu(`bildschirm`,g0(a-.085,m-h/2,m+h/2,s+.0045,.004,.008,.001));for(let e=0;e<5;e+=1)t.dazu(e<4?`led-gruen`:`dunkelgrau`,g0(.019,m-.019,m+.019,s+.0052,.002,.004,5e-4).hin((e-2)*.026,0,0));for(let e of[-1,1]){let i=e*(a/2-.028);t.dazu(`gummi`,X(n,-.013,.013,{kante:.006,n:28}).um(`z`,90).hin(i,n,o+.012)),t.dazu(`gummi`,X(.017,0,r+.012,{r1:.021,kante:.004,n:18}).hin(i,0,s-.055))}let[g,_]=[a/2-.045,o+.03];for(let n of[-1,1])t.dazu(`alu`,Y([[n*g,i-.02,_],[n*g,e.h-.02,_]],.008,{n:14})).dazu(`schwarz`,J(.04,.034,i-.004,i+.008,.008).hin(n*g,0,_));return t.dazu(`schwarz`,Y([[-g-.004,e.h-.05,_],[-g-.004,e.h-.0145,_],[g+.004,e.h-.0145,_],[g+.004,e.h-.05,_]],.0135,{bogen:.024,schritte:6,n:14})),t.fertig()},co2ampel:function(e){let t=new v4,[n,r]=[-e.t/2,e.t/2-.006],i=e.uk+e.h/2;t.dazu(`dunkelgrau`,g0(e.b-.02,e.uk+.01,e.uk+e.h-.01,n+.012,.012,.02)),t.dazu(`weiss`,T4(q(u0(e.b,e.h,.03,8),n+.009,r,{kante:.009,kanteUnten:.003,schritte:5})).hin(0,i,0));let[a,o]=[-e.b*.22,e.b*.31];t.dazu(`schwarz`,g0(o,e.uk+.018,e.uk+e.h-.018,r+.0015,.004,o/2-.001,.0012).hin(a,0,0));let s=e.b*.107;for(let[n,o]of[`rot:dunkel`,`gelb:dunkel`,`led-gruen`].entries()){let c=i+(1-n)*e.h*.255;t.dazu(o,T4(C0(s,24).mal(1,.24,1)).hin(a,c,r+.0015)),t.dazu(`schwarz:dunkel`,Y(Array.from({length:28},(e,t)=>{let n=t/28*2*Math.PI;return[a+Math.cos(n)*s*1.04,c+Math.sin(n)*s*1.04,r+.0015]}),.0015,{geschlossen:!0,n:6}))}let[c,l,u]=[e.b*.2,i+e.h*.19,e.b*.4];t.dazu(`bildschirm`,g0(u,l-e.h*.13,l+e.h*.13,r+.001,.004,.006,8e-4).hin(c,0,0));for(let n=0;n<7;n+=1){let i=e.h*(.05+.13*Math.abs(Math.sin(n*.55+.4)));t.dazu(`led-gruen`,g0(u*.075,l-e.h*.095,l-e.h*.095+i,r+.0016,.001,.001,3e-4).hin(c+(n-3)/7*u*.82,0,0))}for(let n=0;n<4;n+=1)for(let a=0;a<6;a+=1)t.dazu(`schwarz`,E4(.0021,c+(a-2.5)*u*.15,i-e.h*.15-n*e.h*.06,r+3e-4,10));return t.fertig()}},l3=i({materialien:()=>m6,rezepte:()=>gb}),{Sammler:u3,zufall:d3}=s0,f3=Math.PI/180,p3=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),m3=(e,t,n)=>{let r=p3((n-e)/(t-e));return r*r*(3-2*r)},h3=(e,t,n)=>e+(t-e)*n,Z=(e,t,n)=>t+(n-t)*d3(e),g3=(e,t)=>Array.from({length:e},(e,n)=>t(n)),_3=Float32Array.from({length:4096},(e,t)=>d3(t));function v3(e,t,n=0,r=4096){let[i,a]=[Math.floor(e),Math.floor(t)],[o,s]=[m3(0,1,e-i),m3(0,1,t-a)],c=(e,t)=>_3[(i+e)%r*73+(a+t)%r*179+n*911&4095];return 2*h3(h3(c(0,0),c(1,0),o),h3(c(0,1),c(1,1),o),s)-1}function y3(e,t){let n=0;for(;n<e.length-2&&t>e[n+1][0];)n+=1;let r=t=>{let[n,r]=[e[Math.max(0,t-1)],e[Math.min(e.length-1,t+1)]];return(r[1]-n[1])/(r[0]-n[0])},i=e[n+1][0]-e[n][0],a=p3((t-e[n][0])/i),[o,s]=[a*a,a*a*a];return(2*s-3*o+1)*e[n][1]+(s-2*o+a)*i*r(n)+(3*o-2*s)*e[n+1][1]+(s-o)*i*r(n+1)}var b3=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],x3=(e,t,n=1)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],S3=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],C3=e=>Math.hypot(e[0],e[1],e[2]);function w3(e,t,n,r,i){let[a,o,s]=[new Uint8Array(e*t*4),new Uint8Array(e*t*4),new Float32Array(e*t)];for(let n=0;n<t;n+=1)for(let r=0;r<e;r+=1){let o=i((r+.5)/e,(n+.5)/t);s[n*e+r]=o.hoehe;for(let t=0;t<4;t+=1)a[(n*e+r)*4+t]=t===3?255:Math.round(255*p3(o.farbe[t]))}for(let i=0;i<t;i+=1)for(let a=0;a<e;a+=1){let c=(s[i*e+(a+1)%e]-s[i*e+(a+e-1)%e])*e/(2*n),l=(s[(i+1)%t*e+a]-s[(i+t-1)%t*e+a])*t/(2*r),u=Math.hypot(c,l,1);o.set([127.5-127.5*c/u,127.5-127.5*l/u,127.5+127.5/u,255],(i*e+a)*4)}let l=(n,r)=>{let i=new sc(n,e,t);return Object.assign(i,{wrapS:c,wrapT:c,magFilter:m,minFilter:g,generateMipmaps:!0,anisotropy:8,needsUpdate:!0}),r&&(i.colorSpace=yt),i};return{map:l(a,!0),normalMap:l(o,!1)}}var T3=new Map;function E3(e){let t=T3.get(e);return t||(t=[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255),T3.set(e,t)),t}var e6=(e,t,n)=>[h3(e[0],t[0],n),h3(e[1],t[1],n),h3(e[2],t[2],n)],t6=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],n6=4,r6=e=>(t,n)=>{let r=Math.min(3,Math.floor(t*n6));return e(r,p3(((t*n6-r)*2-1)/.94,-1,1),n)},i6=(e,t,n,r=1)=>r6((i,a,o)=>{let s=Math.abs(a),c=1-m3(.012,.05+.05*(1-o),s),l=(o-n*s**1.25+(a<0?.06:0))*t,u=Math.abs(l-Math.round(l))*2,d=(1-m3(0,.13+.1*s,u))*(1-.55*s),f=.6*v3(a*2.2+i*9,o*5,3)+.4*v3(a*6+i*9,o*14,4),p=t6(E3(e[i][0]),1+.1*f-.16*(1-m3(0,.22,o)));return p=e6(p,E3(e[i][1]),p3(.9*c+.42*r*d+.2*m3(.93,1,s))),{farbe:p,hoehe:.0016*r*Math.sqrt(u)*(1-.5*s)-.0016*c+3e-4*v3(a*9+i*9,o*22,5)}}),a6=r6((e,t,n)=>{let r=Math.abs(t),i=n*17+1.1*v3(t*1.4+e*7,n*9,11)+.4*v3(t*5+e*7,n*44,12),a=m3(-.1,.75,Math.sin(i*2*Math.PI)+.5*v3(t*3,n*7+e*5,14)),o=e6(E3(`#2f4d33`),E3(`#93a67f`),.8*a);return o=e6(o,E3(`#cdbb62`),m3(.72,.84,r+.06*v3(t>0?3:9,n*30+e*11,13))),{farbe:t6(o,h3(.72,1,m3(0,.2,n))*(1+.07*v3(t*7,n*4,15))),hoehe:3e-4*Math.cos(t*34)}}),o6=r6((e,t,n)=>{let r=Math.abs(t),i=n-.32*r,a=.6*v3(i*13+e*17,t*2.4,21)+.4*v3(i*30+e*5,t*5,22),o=e6(E3([`#4f7c35`,`#456f31`,`#3c632d`,`#628b3c`][e]),E3(`#cdd488`),.85*m3(.22,.42,a+[.08,-.04,-.3,.02][e]));return o=e6(o,E3(`#a9bd6c`),.6*(1-m3(.015,.07,r))),{farbe:t6(o,1+.08*v3(t*4,n*6,23)),hoehe:5e-4*Math.abs(Math.sin(i*22))-8e-4*(1-m3(0,.09,r))}}),s6=r6((e,t,n)=>({farbe:t6(e6(E3([`#4a6f35`,`#3d6130`,`#5f853c`,`#51763a`][e]),E3(`#a9a659`),.5*m3(.8,1,n)+.35*(1-m3(.02,.14,Math.abs(t)))),1+.07*Math.cos(t*26)+.08*v3(t*2,n*5+e*9,31)),hoehe:2e-4*Math.cos(t*26)})),c6=(e,t)=>{let[n,r]=[Math.floor(t*8),e*4],i=Math.sqrt(Math.max(0,1-((t*8-n)*2-1)**2)),a=.5+.5*Math.cos(Math.PI*(r+n)),o=.12*Math.cos(t*220+5*Math.sin(e*2*Math.PI))+.2*(_3[n*5+Math.floor((r+n%2)/2)%2]-.5);return{farbe:t6(e6(E3(`#5b4227`),E3(`#c9a971`),p3(i*(.35+.65*a)+.1)),1+o),hoehe:.006*i*(.3+.7*a)}},l6=(e,t)=>{let n=v3(e*7,t*14,81,7)+.5*v3(e*28,t*21,82,7),r=Math.max(...[.12,.43,.81].map((n,r)=>(1-m3(.004,.02,Math.abs(e-n-.01*Math.sin(t*2*Math.PI+r))))*m3(-.3,.3,Math.cos((t-r*.37)*2*Math.PI))));return{farbe:t6(e6(E3(`#6f5f4c`),E3(`#9a8a73`),p3(.5+.4*n)),1-.35*r),hoehe:6e-4*n+.0012*r}},u6=(e,t)=>{let n=.6*v3(e*30,t*30,91,30)+.4*v3(e*62,t*62,92,62),r=m3(.62,.8,v3(e*36,t*36,93,36));return{farbe:e6(e6(E3(`#1d1611`),E3(`#4b3a2c`),p3(.5+.8*n)),E3(`#85694a`),.7*r),hoehe:.0026*n}},d6=(e,t)=>{let n=.75*v3(e*128,t*128,61,128)+.25*v3(e*60,t*60,62,60),r=.75*v3(e*5,t*5,63,5)+.25*v3(e*14,t*14,64,14);return{farbe:t6(e6(E3(`#4a6928`),E3(`#7d9540`),p3(.5+.6*r)),1+.24*n),hoehe:.0011*n}},f6=(e,t,n,r,i)=>()=>new W({...w3(e,t,n[0],n[1],r),roughness:i,side:2});function p6(e,t,n){let r=w3(e,e,t[0],t[1],n);for(let e of[r.map,r.normalMap])e.repeat.set(1/t[0],1/t[1]);return r}var m6={"laub-geige":f6(512,256,[.4,.16],i6([[`#365a2c`,`#b9c27c`],[`#426831`,`#bcc67f`],[`#2d4b28`,`#a5b46d`],[`#6f9440`,`#c6cf86`]],6.5,.3),.37),"laub-schwert":f6(256,256,[.22,.44],a6,.5),"laub-herz":f6(256,128,[.28,.08],o6,.42),"laub-palme":f6(128,128,[.1,.24],s6,.5),"laub-kraut":f6(256,128,[.12,.05],i6([[`#5d8f38`,`#a3c06a`],[`#7f9679`,`#b3c0a0`],[`#437331`,`#86a95a`],[`#5d3a4a`,`#a2566a`]],5,.35,.7),.58),stiel:()=>new W({color:`#7f9450`,roughness:.6}),halm:()=>new W({color:`#94a05c`,roughness:.55}),"topf-hell":()=>new W({color:`#cdc6b8`,roughness:.82}),blumenerde:()=>new W({...p6(128,[.14,.14],u6),roughness:1}),rinde:()=>new W({...p6(128,[.2,.05],l6),roughness:.92}),korb:()=>new W({...p6(128,[.16,.12],c6),roughness:.86}),polstermoos:()=>new Su({...p6(256,[.4,.4],d6),roughness:1,sheen:.35,sheenRoughness:.5,sheenColor:`#a9ba68`})};function h6(e,t,n=!1){let r=new K,[i,a]=[e.length-1,e[0].length-1];for(let o=0;o<=i;o+=1)for(let s=0;s<=a;s+=1){let[c,l]=n?[(s+a-1)%a,(s+1)%a]:[Math.max(0,s-1),Math.min(a,s+1)],u=b3(e[o][l],e[o][c]);if(C3(u)<1e-6){let t=o>0?o-1:o+1;u=b3(e[t][l],e[t][c])}let d=S3(u,b3(e[Math.min(i,o+1)][s],e[Math.max(0,o-1)][s])),f=C3(d)||1,[p,m]=t(s,o);r.ecke(e[o][s],[d[0]/f,d[1]/f,d[2]/f],p,m)}let o=(e,t)=>C3(b3(e,t))<1e-6;for(let t=0;t<i;t+=1)for(let n=0;n<a;n+=1){let[i,s,c,l]=[t*(a+1)+n,t*(a+1)+n+1,(t+1)*(a+1)+n+1,(t+1)*(a+1)+n];o(e[t][n],e[t][n+1])||r.dreieck(i,s,c),o(e[t+1][n],e[t+1][n+1])||r.dreieck(i,c,l)}return r}function g6(e,t,n,r=0,i=1){let a=g3(e+1,a=>g3(t+1,o=>n(h3(i,r,a/e),-(o%t/t)*2*Math.PI)));return h6(a,(e,t)=>[a[t][e][0],a[t][e][2]],!0)}function _6(e,t,n){let r=e=>{let n=(t.auf-(t.sinkt??0)*e**(t.spaet??1.4))*f3,r=(t.nach+(t.bogen??0)*e)*f3,i=((t.kipp??0)+(t.dreh??0)*e)*f3,a=[Math.cos(n)*Math.cos(r),Math.sin(n),Math.cos(n)*Math.sin(r)],o=[-Math.sin(n)*Math.cos(r),Math.cos(n),-Math.sin(n)*Math.sin(r)],s=S3(a,o),c=(e,t)=>[0,1,2].map(n=>e[n]*Math.cos(i)+t[n]*Math.sin(i));return[a,c(s,o),c(o,[-s[0],-s[1],-s[2]])]},[i,a]=[e,0];return n.map(e=>{let n=(e-a)/3;for(let e=0;e<3;e+=1)i=x3(i,r(a+(e+.5)*n)[0],n*t.lang);a=e;let[o,s,c]=r(e);return{p:i,s:e,laengs:o,quer:s,hoch:c}})}function v6(e,t){let[n,r,i,a]=[t.nu??4,t.nv??8,t.falz??.25,t.rinne??0];return _6(e,t,g3(r+1,e=>y6(e/r))).map(({p:e,s:o,quer:s,hoch:c},l)=>{let u=l===r?0:Math.max(0,y3(t.umriss,o))*t.breit;return g3(n+1,r=>{let l=2*r/n-1,d=Math.abs(l),f=(t.welle??0)*d**2.5*Math.sin((t.wellen??2.2)*2*Math.PI*o+(t.saat??0)*2.4+(l>0?0:2.1));return x3(x3(e,s,u*l/Math.hypot(1,i+a)),c,u*(i*d+a*d*d+f))})})}var y6=e=>h3(e,.5-.5*Math.cos(Math.PI*e),.68),b6=(e,t)=>(n,r)=>Math.hypot(n/e,r/t)<=1;function x6(e,t,n,r=3,i=.97){let[a,o]=[v6(e,t),t];for(let t=0;t<24&&a.some(e=>e.some(([e,,t])=>!n(e,t)));t+=1)o={...o,lang:o.lang*i,...o.auf<86?{auf:o.auf+r}:{sinkt:(o.sinkt??0)*.8}},a=v6(e,o);let[s,c]=[a[0].length-1,a.length-1];return h6(a,(e,n)=>[((t.feld??1)+.5+.47*(2*e/s-1))/n6,.01+.98*y6(n/c)])}var S6=[[0,.1],[.06,.4],[.16,.53],[.3,.52],[.46,.7],[.62,.95],[.75,1],[.86,.88],[.94,.62],[.98,.34],[1,0]],C6=[[0,.6],[.2,.74],[.5,1],[.78,.84],[.93,.42],[1,0]],w6=[[0,.5],[.05,.84],[.14,1],[.28,.98],[.52,.74],[.76,.38],[.9,.14],[1,0]],T6=[[0,.12],[.14,.7],[.36,1],[.64,.84],[.86,.45],[1,0]],E6=[[0,.7],[.3,1],[.7,.72],[1,0]],eb=[[0,.35],[.12,.8],[.35,1],[.7,.74],[.9,.36],[1,0]];function tb(e,t,n,r,i={}){let a=i.wand??.012,o=n*(i.unten??.8),s=e=>[h3(o,n,e)+(i.bauch??0)*Math.sin(Math.PI*e**.9),.006+(r-.006-a*.5)*e],c=i.rand?1-i.rand/r:1,[l,u]=s(c);return e.dazu(t,S0([[0,0],[o-.014,0],[o-.012,.005],[o-.004,.006],...[.02,.2,.4,.6,.8,1].map(e=>s(e*c)),...i.rand?[[l+.004,u+5e-4],[l+.006,u+.003],[n,r-a*.5]]:[],[n-a*.15,r-a*.15],[n-a*.5,r],[n-a*.85,r-a*.15],[n-a,r-a*.5],[n-a-.002,r*.72]],i.n??48)),s}var nb=(e,t,n=.012,r=1)=>g6(7,26,(i,a)=>{let[o,s]=[e*i*Math.cos(a),e*i*Math.sin(a)];return[o,t+n*(1-i*i)+(i<1?.007*v3(o*70,s*70,r):0),s]});function rb(e,t,n,r=1){let[i,a]=[Math.round(e/.06),Math.round(t/.06)];return h6(g3(a+1,o=>g3(i+1,s=>[e*(s/i-.5),n+.011*v3(s*.9,o*.9,r),t*(.5-o/a)])),(e,t)=>[e*.06,t*.06])}function ib(e,t,n,r,i,a,o,s=i.nach){let c=_6(t,{nach:s,auf:i.auf+25,lang:a},[0,1])[1].p;o(c[0]*1.05,c[2]*1.05)||(c=x3(t,b3(c,t),.3)),e.dazu(`stiel`,Y([t,c],.0014,{n:4})),e.dazu(`laub-herz`,x6(c,{...i,lang:r,breit:r*.42,umriss:w6,falz:.22,rinne:-.16,welle:.07,wellen:1.5,nu:4,nv:6,feld:Math.floor(Z(n+31,0,3.99)),saat:n},o,-4,.97))}function ab(e,t,n,r,i,a,o=!1){e.dazu(`stiel`,Y(t,.0021,{n:4,r2:.0012}));let[s,c,l]=[0,.03,0];for(let u=1;u<t.length;u+=1){if((s+=C3(b3(t[u],t[u-1])))<c&&u<t.length-1)continue;let[d,f,p]=[i+l,1-u/t.length,l%2?1:-1],m=o?{nach:n+p*Z(d+3,0,26),auf:Z(d+5,-80,-58),sinkt:Z(d+7,-14,12),kipp:Z(d+9,-12,12)}:{nach:n+p*Z(d+3,22,70),auf:Z(d+5,-42,-8),sinkt:Z(d+7,18,48),kipp:Z(d+9,-18,18)};ib(e,t[u],d,r*h3(.62,1,f)*Z(d,.88,1.1),m,Z(d+11,.014,.028),a,o?n+p*84:m.nach),c=s+h3(.034,.05,f),l+=1}}function ob(e,t,n,r,i){let a=n;for(let e=0;e<40;e+=1){let[e,,n]=_6(t,a,[0,.33,.66,1])[3].p;if(i(e*1.25,n*1.25))break;a={...a,lang:a.lang*.975,auf:Math.min(88,a.auf+1)}}e.dazu(`halm`,Y(_6(t,a,g3(9,e=>e/8)).map(e=>e.p),.0045,{n:5,r2:.0013})),_6(t,a,g3(r.paare,e=>h3(.26,.995,e/(r.paare-1)))).forEach((t,n)=>{let a=n/(r.paare-1);for(let o of[-1,1]){let s=r.saat*90+n*2+ +(o>0),[c,l]=[(h3(72,20,a**1.3)+Z(s,-5,5))*f3,h3(28,8,a)*f3],u=x3(x3([t.laengs[0]*Math.cos(c),t.laengs[1]*Math.cos(c),t.laengs[2]*Math.cos(c)],t.quer,o*Math.sin(c)*Math.cos(l)),t.hoch,Math.sin(c)*Math.sin(l)),d=r.fieder*y3([[0,.6],[.2,.92],[.45,1],[.8,.72],[1,.46]],a)*Z(s+5,.9,1.08);e.dazu(`laub-palme`,x6(t.p,{lang:d,breit:.0125*h3(1,.7,a),umriss:eb,nach:Math.atan2(u[2],u[0])/f3,auf:Math.asin(p3(u[1],-1,1))/f3,sinkt:Z(s+9,38,72),spaet:1.5,falz:.4,nu:2,nv:4,feld:r.feld},i,0,.94))}})}function sb(e,t,n,r,i=0,a=!1){let o=q(u0(e,t,.004,1),n,r,{kante:.003,schritte:1});a&&o.quer();for(let e=0;e<o.u.length;e+=2)o.u[e]+=d3(i)*1.6,o.u[e+1]+=d3(i+.5)*.8;return o}var cb={hoch:.2,weit:50,triebe:10,paare:4,lang:.062,breit:.021,umriss:T6,feld:0,auf:30,sinkt:62,rinne:-.35,nu:2,nv:4},lb={basilikum:cb,rot:{...cb,hoch:.17,feld:3},rosmarin:{hoch:.24,weit:34,triebe:11,paare:14,ab:.1,lang:.03,breit:.0025,umriss:eb,feld:1,auf:48,sinkt:10,nu:1,nv:2},petersilie:{hoch:.17,weit:62,triebe:16,paare:2,ab:.55,lang:.045,breit:.027,umriss:T6,feld:2,auf:26,sinkt:45,welle:.6,nu:2,nv:4},salbei:{hoch:.2,weit:48,triebe:10,paare:4,lang:.074,breit:.0155,umriss:T6,feld:1,auf:46,sinkt:55,rinne:-.2,nu:2,nv:4},thymian:{hoch:.13,weit:74,triebe:22,paare:6,ab:.2,lang:.015,breit:.0046,umriss:T6,feld:2,auf:35,sinkt:10,nu:1,nv:2}},ub=[`rosmarin`,`basilikum`,`schnittlauch`,`salbei`,`petersilie`,`thymian`,`petersilie`,`rot`,`thymian`,`basilikum`];function db(e,t,n,r,i){for(let a=0;a<n.triebe;a+=1){let o=r*97+a,s={lang:n.hoch*Z(o,.78,1.04),nach:a*137.5+r*50,auf:90-n.weit*Math.sqrt((a+.2)/n.triebe),sinkt:Z(o+3,-14,10)},c=_6(t,s,g3(n.paare,e=>h3(n.ab??.3,1,n.paare>1?e/(n.paare-1):1)));e.dazu(`stiel`,Y([t,...c.filter((e,t)=>t%3==2||t===n.paare-1).map(e=>e.p)],.0015,{n:3,r2:8e-4})),c.forEach((t,r)=>{for(let a of[0,180]){let c=o*31+r*2+a,l=r===n.paare-1?.7:1;e.dazu(`laub-kraut`,x6(t.p,{...n,lang:n.lang*l*Z(c,.8,1.12),breit:n.breit*l,nach:s.nach+r*90+a+Z(c+1,-18,18),auf:n.auf+(l<1?25:0)+Z(c+2,-10,10),falz:.2,saat:c},i,4,.95))}})}}var fb=.34,pb=e=>(e.u=e.u.map(e=>e*fb),e);function mb(e){let t=new u3,[n,r,i]=[e.b/2-e.h*.4,e.h,72],a=[[.13,`:hell`],[.158,`:dunkel`],[.27,``],[.286,`:dunkel`],[.4,``],[.43,`:dunkel`],[.55,`:hell`],[.564,`:dunkel`],[.69,``],[.718,`:dunkel`],[.79,``],[.806,`:dunkel`],[.895,`:hell`],[.911,`:dunkel`],[.93,``],[.958,`:dunkel`],[1,``]];return a.forEach(([e,o],s)=>{let c=s?a[s-1][0]:0,l=o===`:dunkel`?[[e,r],[e-.003,r-.002],[c+.003,r-.002],[c,r]]:[[e,r],[c,r]],u=Math.max(1,Math.round(Math.PI*(e+c)*n*fb/.2))*.2;t.dazu(`bezug${o}`,h6(l.map(([e,t])=>g3(i+1,r=>{let a=-(r%i/i)*2*Math.PI,o=n*(e+.09*e*(1-e)*v3(Math.cos(a)*1.5+4,Math.sin(a)*1.5+2.2*e,71));return[o*Math.cos(a),t,o*Math.sin(a)]})),(e,t)=>[e/i*u,l[t][0]*n*fb],!0))}),t.dazu(`bezug:dunkel`,Y(f0(2*n,i).map(([e,t])=>[e,r/2,t]),r*.5,{geschlossen:!0,n:8})),e.t!==e.b&&t.alle(t=>t.mal(1,1,e.t/e.b)),t.fertig()}function hb(e){let t=new u3,[n,r]=[e.h,.07],[i,a]=[e.b/2-r,e.t/2-n*.6],o=Math.max(4,Math.round(2*i/.16)),s=e=>g3(o+1,t=>[i*(2*t/o-1),e*(a-(t%o?.004*Math.abs(v3(t*.6+e*9,3,52)):0))]);t.dazu(`bezug`,pb(q([...s(-1),...s(1).toReversed()],0,n,{kante:.003})));for(let e of[-1,1])t.dazu(`bezug:dunkel`,Y(s(e).map(([e,t])=>[e,n/2,t]),n*.5,{n:8}));let c=(e,r,i)=>{let a=Math.hypot(r[0]-e[0],r[1]-e[1]),[o,s]=[(r[0]-e[0])/a,(r[1]-e[1])/a],c=Math.max(1,Math.round(a/.12));t.dazu(`bezug:dunkel`,pb(h6(g3(c+1,t=>g3(3,r=>{let[l,u]=[t/c*a,(r-1)*(i/2)+(t%c?.005*v3(e[0]*9+t*.8,e[1]*9,51):0)];return[e[0]+o*l-s*u,n+(r===1?.002:2e-4),e[1]+s*l+o*u]})),(e,t)=>[t/c*a,e*i])))};for(let[e,t]of[[.07,.03],[.11,.014]]){let[n,r]=[i-e,a-e];for(let e of[-1,1])c([-n-t/2,e*r],[n+t/2,e*r],t),c([e*n,-r],[e*n,r],t)}let[l,u]=[i-.16,a-.16],[d,f]=[Math.max(2,Math.round(2*l/.48)),Math.max(2,Math.round(2*u/.34))];for(let e of[-1,1])for(let t=1-f;t<d;t+=1){let n=n=>[((t+n)/d*2-1)*l,e*(n/f*2-1)*u];c(n(Math.max(0,-t)),n(Math.min(f,d-t)),.024)}let[p,m]=[.05,.035];for(let e=1;e<2*d;e+=1)for(let r=1;r<2*f;r+=1)if((e+r)%2==f%2&&(e%2||r%2)){let[i,a]=[l*(e/d-1),u*(r/f-1)];t.dazu(`bezug:dunkel`,pb(g6(1,4,(e,t)=>[i+p*e*Math.cos(t),n+4e-4+.002*(1-e),a+m*e*Math.sin(t)])))}let h=Math.round(2*a/.024);for(let e of[-1,1])for(let n=0;n<h;n+=1){let o=n+(e>0?500:0),s=(a-.008)*((n+.5)/h*2-1),c=(n,a)=>t.dazu(`bezug:hell`,h6(n.map(([t,n,c])=>g3(3,l=>[e*(i-.003+(r*Z(o,.88,1)+.003)*t),n+(l===1?.003:0),s+a*t*t+e*(l-1)*c])),(e,t)=>[t*.01,e*.004]));c([[0,.006,.0055],[.14,.006,.0085],[.32,.002,.005]],0);for(let e of[-1,0,1])c([[.24,.003,.0035],[1,8e-4,.0036]],e*.0085+Z(o*3+e,-.005,.005))}return t.fertig()}var gb={pflanze:function(e){let t=new u3,[n,r]=[e.b/2,e.t/2],i=Math.min(n,r),a=Math.min(.32,e.h*.185);tb(t,`topf-hell`,i*.68,a,{unten:.74,bauch:.004,wand:.016,rand:.045});let o=a-.03;t.dazu(`blumenerde`,nb(i*.68-.016,o));let s=e.h-o;return[{x:-.02,z:-.015,h:.945,r:.0125,lehnt:[.03,0],ab:.4,n:17},{x:.045,z:.02,h:.7,r:.0105,lehnt:[.05,.045],ab:.34,n:12},{x:-.05,z:.035,h:.48,r:.009,lehnt:[-.065,.045],ab:.28,n:9}].forEach((e,a)=>{let c=s*e.h-.1,l=t=>[e.x+e.lehnt[0]*t**.8+.012*Math.sin(t*5+a),o-.01+(c+.01)*t,e.z+e.lehnt[1]*t**.8+.01*Math.sin(t*4+2*a)];t.dazu(`rinde`,Y(g3(11,e=>l(e/10)),e.r,{n:9,r2:e.r*.45}));for(let o=0;o<e.n;o+=1){let s=a*40+o,c=1-o/(e.n-1),u=m3(.3,0,c),d=l(e.ab+(1-e.ab)*(1-c)**.92),f=o*137.5+a*80+Z(s,-16,16),p=h3(50,82,u)-14*c+Z(s+3,-8,8),m=i*h3(1.1,.6,u)*h3(1,.84,m3(.7,1,c))*Z(s+7,.88,1.08),h=_6(d,{lang:h3(.035,.012,u),nach:f,auf:p+8},[0,1])[1].p;t.dazu(`laub-geige`,x6(h,{lang:m,breit:m*h3(.34,.2,u)*Z(s+9,.92,1.08),umriss:S6,nach:f,auf:p,sinkt:h3(74,14,u)+Z(s+5,-16,16),spaet:1.25,bogen:Z(s+11,-16,16),kipp:Z(s+13,-14,14),dreh:Z(s+15,-16,16),falz:h3(.2,.7,u),rinne:-.12*(1-u),welle:.1,wellen:2.4,nu:6,nv:14,feld:u>.6?3:Math.floor(Z(s+17,0,2.99)),saat:s},b6(n,r))),t.dazu(`stiel`,Y([d,x3(d,b3(h,d),1.15)],.0034,{n:5,r2:.0026}))}}),t.fertig()},pflanzkasten:function(e){let t=new u3,[n,r,i,a]=[e.b*.96,e.t*.86,e.h*.11,e.h*.48];t.dazu(`metall/weiss`,q(u0(n,r,.02,5),i,a,{kante:.004,schritte:3,loecher:[u0(n-.026,r-.026,.01,4)]}));let[o,s]=[n/2-.03,r/2-.03],c=(e,n,r)=>t.dazu(`metall/schwarz`,e.hin(n,0,r));for(let e of[-1,1])c(sb(2*o+.02,.02,i-.021,i-.001),0,e*s),c(sb(.02,2*s-.02,i-.021,i-.001),e*o,0);iv((e,n)=>{c(sb(.02,.02,.005,i-.02),e*o,n*s),t.dazu(`gummi`,sb(.023,.023,0,.007).hin(e*o,0,n*s))});let l=a-.035;t.dazu(`blumenerde`,rb(n-.026,r-.026,l));let u=(t,n)=>Math.abs(t)<=e.b/2&&Math.abs(n)<=e.t/2,d=Math.max(2,Math.round(n/.135));for(let i=0;i<2*d;i+=1){let a=[(n-.09)*((i%d+(i<d?.2:.8))/d-.5)+Z(i+50,-.015,.015),(i<d?-1:1)*r*.17+Z(i+70,-.02,.02)],o=6+Math.floor(Z(i+90,0,2.5));for(let n=0;n<o;n+=1){let r=i*20+n,s=n*137.5+i*61,c=n/(o-1);t.dazu(`laub-schwert`,x6([a[0]+Math.cos(s*f3)*(.008+.016*c),l-.005,a[1]+Math.sin(s*f3)*(.008+.016*c)],{lang:(e.h-l)*h3(1,.62,c**1.3)*Z(r+200,.84,1),breit:Z(r+220,.021,.029),umriss:C6,nach:s,auf:88-13*c-Z(r+240,0,4),sinkt:Z(r+260,-5,9),spaet:1.6,dreh:Z(r+280,-55,55),falz:.12,rinne:.4,welle:.1,wellen:1.6,nu:4,nv:8,feld:r%4,saat:r},u,2,.99))}}let f=2*Math.round(n/.15);for(let e=0;e<f;e+=1){let i=e%2?1:-1,o=(n-.05)*((Math.floor(e/2)+.5)/(f/2)-.5)+Z(e+300,-.03,.03),s=Z(e+320,.05,.2);ab(t,x0([[o,l,i*r*.3],[o,a+.01,i*(r/2-.012)],[o+.004,a-.012,i*(r/2+.007)],[o+Z(e+340,-.03,.03),a-.6*s,i*(r/2+.006)],[o+Z(e+360,-.05,.05),a-s,i*(r/2+.008)]],4),i*90,.088,2e3+e*40,u,!0);for(let n=0;n<3;n+=1)ib(t,[o+(n-1)*.03,l,i*r*.3],2500+e*3+n,Z(e*3+n+380,.07,.09),{nach:i*90+(n-1)*65+Z(e*3+n+400,-20,20),auf:34,sinkt:60},.07,u)}return t.fertig()},palme:function(e){let t=new u3,[n,r]=[e.b/2,e.t/2],i=Math.min(n,r),[a,o]=[i*.43,Math.min(.36,e.h*.17)],s=tb(t,`korb`,a,o,{unten:.84,bauch:.02,wand:.016});for(let e of[-1,1])t.dazu(`korb`,Y(x0([-1,-.75,0,.75,1].map(t=>[e*(s(1)[0]+.004+.012*(1-t*t)),o-.035+.07*(1-t**4),t*.055]),4),.007,{n:7}));let c=o-.045;return t.dazu(`blumenerde`,nb(a-.014,c)),[{x:0,z:-.01,h:.56,neigt:2,nach:200,wedel:5},{x:.05,z:.025,h:.4,neigt:7,nach:30,wedel:4},{x:-.05,z:.02,h:.29,neigt:9,nach:150,wedel:4},{x:.015,z:-.055,h:.18,neigt:11,nach:285,wedel:3},{x:-.02,z:.055,h:.08,neigt:12,nach:95,wedel:3}].forEach((a,o)=>{let s={lang:(e.h-c)*a.h,nach:a.nach,auf:90-a.neigt,sinkt:3},l=_6([a.x,c-.005,a.z],s,g3(7,e=>e/6));t.dazu(`halm`,Y(l.map(e=>e.p),.0115,{n:9,r2:.0085})),_6([a.x,c,a.z],s,g3(Math.floor(s.lang/.09),e=>((e+1)*.09-.02)/s.lang)).forEach(e=>t.dazu(`rinde`,S0([[.0095,0],[.0125,.0025],[.0095,.005]],9).hin(...e.p)));let u=l[6].p;for(let e=0;e<a.wedel;e+=1){let s=o*10+e,c=e/Math.max(1,a.wedel-1);ob(t,u,{lang:i*h3(1.95,1.75,c)*h3(1,.86,o/4)*Z(s+400,.92,1.05),nach:e*137.5+o*71+Z(s+420,-14,14),auf:h3(66,87,c),sinkt:h3(96,44,c),spaet:h3(1.7,2.8,c),bogen:Z(s+440,-22,22),kipp:Z(s+460,-10,10)},{paare:16,fieder:i*.5,feld:c>.9?2:s%2?0:o%2?1:3,saat:s},b6(n,r))}}),t.fertig()},haengepflanze:function(e){let t=new u3,[n,r]=[e.b/2,e.t/2],i=Math.min(n,r),a=Math.min(e.raumhoehe-e.h,Math.max(2,e.raumhoehe-e.h-.4)),[o,s,c]=[i*.52,i*.8,a+e.h*.78],l=c-s,u=tb(t,`keramik`,o,s,{unten:.6,bauch:.014,wand:.009,n:40});t.dazu(`blumenerde`,nb(o-.009,s-.018,.012,5)),t.alle(e=>e.hin(0,l,0));let d=Math.min(e.raumhoehe-.05,c+.36);for(let e=0;e<3;e+=1){let n=(e*120+50)*f3,r=(e,t)=>[Math.cos(n)*e,t,Math.sin(n)*e];t.dazu(`seil`,Y([r(.002,d),...[1,.8,.6,.4,.2,.03].map(e=>r(u(e)[0]+.0025,l+u(e)[1])),r(.012,l-.005),r(.001,l-.02)],.0028,{n:6,bogen:.006,schritte:2}))}t.dazu(`seil`,Y([[0,d-.005,0],[0,e.raumhoehe-.03,0]],.0042,{n:7}),C0(.0085,10).hin(0,d,0),S0([[0,-.085],[.012,-.085],[.008,-.034],[.004,-.024],[.008,-.016],[0,-.006]],10).hin(0,l,0)),t.dazu(`stahl`,Y(x0([[0,e.raumhoehe-.004,0],[0,e.raumhoehe-.014,0],[.009,e.raumhoehe-.024,0],[0,e.raumhoehe-.034,0],[-.008,e.raumhoehe-.027,0]],4),.0022,{n:6})),t.dazu(`metall/weiss`,X(.024,e.raumhoehe-.007,e.raumhoehe,{n:20}));let f=b6(n,r);for(let e=0;e<24;e+=1){let n=e*137.5,r=Math.sqrt((e+.5)/24),[a,s]=[Math.cos(n*f3),Math.sin(n*f3)];ib(t,[a*o*.55*r,c-.02,s*o*.55*r],600+e,i*Z(600+e,.36,.46),{nach:n+Z(620+e,-25,25),auf:h3(62,18,r)+Z(640+e,-8,8),sinkt:Z(660+e,45,80),kipp:Z(680+e,-20,20)},h3(.1,.055,r)*Z(690+e,.8,1.1),f)}for(let e=0;e<11;e+=1){let n=(e*137.5+Z(e+700,-14,14))*f3,r=(c-a-.045)*h3(.34,1,e*4%11/10),s=(e,t,r=0)=>[Math.cos(n)*e-Math.sin(n)*r,t,Math.sin(n)*e+Math.cos(n)*r],l=t=>Z(e*7+t+720,-.02,.02);ab(t,x0([s(o*.5,c-.02),s(o*.92,c+.012),s(o+.022,c-.012),...[.25,.5,.75,1].map(e=>s(o+.026+l(e*4)*.5-.02*e,c-.012-(r-.012)*e,l(e*4+9)))],4),n/f3,i*.43,800+e*30,f)}return t.fertig()},hochbeet:function(e){let t=new u3,[n,r]=[e.h*.73,e.h*.36],[i,a]=[e.b-.035,e.t-.035],o=0,s=(e,n=0,r=0)=>t.dazu(`holz/kiefer`,e.hin(n,0,r));iv((e,t)=>s(sb(.05,.05,0,n-.02,o+=1,!0),e*(i/2-.046),t*(a/2-.046)));let c=(r-.02)/3;for(let e=0;e<3;e+=1)for(let t of[-1,1]){let[l,u]=[n-r+c*e+.006,n-r+c*(e+1)];s(sb(i,.02,l,u,o+=1),0,t*(a/2-.01)),s(sb(a-.041,.02,l,u,o+=1).um(`y`,90),t*(i/2-.01))}let l=n-.04;t.dazu(`schwarz`,J(i-.042,a-.042,n-r+.012,l-.02,.002));for(let t of[-1,1])s(sb(e.b,.065,n-.0195,n,o+=1),0,t*(e.t/2-.0325)),s(sb(e.t-.132,.065,n-.0195,n,o+=1).um(`y`,90),t*(e.b/2-.0325)),s(sb(a-.142,.03,e.h*.17,e.h*.17+.045,o+=1).um(`y`,90),t*(i/2-.046));for(let t=0;t<4;t+=1)s(sb(i-.05,.07,e.h*.17+.0455,e.h*.17+.0635,o+=1),0,(a-.2)*(t/3-.5));t.dazu(`blumenerde`,rb(i-.04,a-.04,l,3));let u=(t,n)=>Math.abs(t)<=e.b/2&&Math.abs(n)<=e.t/2,d=Math.max(2,Math.round(e.b/.24));for(let e=0;e<2*d;e+=1){let n=[(i-.07)*((e%d+.5)/d-.5)+Z(e+900,-.015,.015),l-.004,(e<d?-1:1)*a*.2+Z(e+920,-.015,.015)],r=lb[ub[e%10]];if(r)db(t,n,r,e+1,u);else for(let e=0;e<90;e+=1){let[r,i]=[Math.sqrt((e+.5)/90),e*137.5];t.dazu(`laub-kraut`,x6([n[0]+Math.cos(i*f3)*.045*r,n[1],n[2]+Math.sin(i*f3)*.045*r],{lang:Z(e+940,.14,.24),breit:.0023,umriss:E6,nach:i,auf:90-26*r,sinkt:Z(e+960,0,50),spaet:2,kipp:Z(e,-90,90),falz:.5,nu:1,nv:4,feld:2},u,3,.97))}}for(let[e,n]of[[-.3,1],[.1,1],[.31,-1]])t.dazu(`papier`,q(u0(.02,.0024,6e-4,1),0,.085,{kante:4e-4,schritte:1}).um(`x`,-8*n).um(`y`,20*n).hin(e*i,l-.012,n*a*.37));return t.fertig()},mooswand:function(e){let t=new u3,[n,r,i]=[e.b/2,e.h/2,.016],a=[[-n,-r],[n,-r],[n,r],[-n,r]],o=a.map(([e,t])=>[e-Math.sign(e)*i,t-Math.sign(t)*i]);for(let n=0;n<4;n+=1){let r=(n+1)%4;t.dazu(`holz/eiche`,q([a[n],a[r],o[r],o[n]],0,e.t*.74,{kante:.0012,schritte:1}))}t.dazu(`schwarz`,q(o,0,.006));let[s,c]=[n-i,r-i],[l,u]=[Math.round(e.b/.035),Math.round(e.h/.035)],d=g3(u+1,e=>g3(l+1,t=>{let[n,r]=[s*(2*t/l-1),c*(1-2*e/u)];return[n,.018+.009*v3(n*15,r*15,41)+.004*v3(n*33,r*33,42),r]}));t.dazu(`moos:dunkel`,h6(d,(e,t)=>[d[t][e][0]*.7,d[t][e][2]*.7]));let f=[],p=Math.round(1500*e.b*e.h);for(let e=0;e<p;e+=1){let[t,n]=[Z(e*2+.3,-1,1)*(s-.015),Z(e*2+1.3,-1,1)*(c-.015)],r=v3(t*2.1+5,n*2.1+2,43)+.3*v3(t*6,n*6,46),i=h3(.095,.021,(e/p)**.45)*p3(1+.4*r,.75,1.25),a=Math.min(9,...f.map(([e,r,a])=>Math.hypot(t-e,n-r)/(i+a)));r>-.12&&a>.74&&(e<p*.02||a<.95)&&f.push([t,n,i])}return f.forEach(([n,r,i],a)=>{let o=Math.min(e.t-.01,.014+i*Z(a+1200,.36,.5)),[l,u]=[i>.045,i>.045?17:11],d=(e,t)=>{let l=i*e*(1+.16*v3(Math.cos(t)*1.4+a*3,Math.sin(t)*1.4,44)),[u,d]=[n+l*Math.cos(t),r+l*Math.sin(t)];return[p3(u,-s,s),.006+o*(1-e**2.3)**.6+(e<1?.0025*v3(u*26,d*26,45):0),p3(d,-c,c)]};t.dazu(`moos:dunkel`,g6(1,u,d,.93,1)),t.dazu(v3(n*3+7,r*3+3,47)+Z(a+1100,-.4,.4)>.3?`polstermoos:hell`:`polstermoos`,g6(l?5:3,u,d,0,.93))}),t.alle(t=>t.um(`x`,90).hin(0,e.uk+r,-e.t/2)),t.fertig()},teppich:e=>e.form===`kreis`||e.form===`oval`?mb(e):hb(e)},_b=i({rezepte:()=>ox}),{Sammler:vb}=s0,yb=e=>{let t=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/t,e[1]/t,e[2]/t]},bb=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],xb=(e,t)=>{let[n,r,i]=[e[0]-t[0],e[1]-t[1],e[2]-t[2]];return Math.sqrt(n*n+r*r+i*i)},Sb=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],Cb=e=>Math.exp(-e*e),wb=e=>Array.from({length:e+1},(t,n)=>n/e);function Tb(e,t,{n=2,eck:r=2,neigung:i=0,spitz:a=0}={}){let[o,s]=[Math.cos(i*Math.PI/180),Math.sin(i*Math.PI/180)],[c,l,u]=t;return(t,i,d)=>{let[f,p]=[i-e[1],d-e[2]],m=(f*o-p*s)/l,h=Math.max(.2,1-a*m),g=Math.abs(t-e[0])/c/h+1e-9,_=Math.abs(f*s+p*o)/u/h+1e-9,v=Math.abs(m)+1e-9,y=r===2?Math.sqrt(g*g+_*_):(g**r+_**r)**(1/r),[b,x]=r===2?[g/y/c,_/y/u]:[(g/y)**(r-1)/c,(_/y)**(r-1)/u],S=n===2?Math.sqrt(y*y+v*v):(y**n+v**n)**(1/n),[C,w]=n===2?[y/S/h,v/S/l]:[(y/S)**(n-1)/h,(v/S)**(n-1)/l];return(S-1)/Math.sqrt(C*C*(b*b+x*x)+w*w)}}var Eb=(e,t,n)=>{let r=Math.max(n-Math.abs(e-t),0)/n;return Math.min(e,t)-r*r*n/4},e8=(e,t,n)=>-Eb(-e,t,n),t8=(e,t,n)=>(n*e.nu+(t%e.nu+e.nu)%e.nu)*3,n8=(e,t,n,r=e.p)=>{let i=t8(e,t,n);return[r[i],r[i+1],r[i+2]]};function r8(e,t,n){let r=[0];for(let t=1;t<e.length;t+=1){let i=Sb(e[t-1],e[t],.5);r.push(r[t-1]+xb(e[t-1],e[t])*(n?n(...i):1))}let i=1;return wb(t).map(e=>{let t=e*r[r.length-1];for(;i<r.length-1&&r[i]<t;)i+=1;return[i-1,(t-r[i-1])/(r[i]-r[i-1]||1)]})}var i8=(e,t,n)=>r8(e,t,n).map(([t,n])=>Sb(e[t],e[t+1],n));function a8(e,t,n){let r=new Float64Array((t+1)*e*3);for(let i=0;i<=t;i+=1)for(let t=0;t<e;t+=1)r.set(n(t,i),(i*e+t)*3);return{nu:e,nv:t,p:r.slice(),form:r}}function o8(e,t,n,r,i,a,o){let s=yb(n),c=yb(bb(s,[0,0,1])),l=bb(c,s),[u,d]=[60,64],f=[];for(let n=0;n<u;n+=1){let r=n/u*2*Math.PI,p=.2,m=wb(d).map(n=>{let[i,a]=[-Math.cos(Math.PI*n),Math.sin(Math.PI*n)],o=[0,1,2].map(e=>s[e]*i+(l[e]*Math.cos(r)+c[e]*Math.sin(r))*a),u=n=>e(t[0]+o[0]*n,t[1]+o[1]*n,t[2]+o[2]*n),[d,f]=[p*.94,p*1.06],[m,h]=[u(d),u(f)];for(;m>0&&d>.001;)f=d,h=m,d*=.7,m=u(d);for(;h<0&&f<4;)d=f,m=h,f*=1.25,h=u(f);for(let e=0;e<9&&f-d>2e-4;e+=1){let t=e%2?(d+f)/2:d+(f-d)*-m/(h-m||1),n=u(t);n<0?(d=t,m=n):(f=t,h=n)}return p=(d+f)/2,[t[0]+o[0]*p,t[1]+o[1]*p,t[2]+o[2]*p]}),h=d;for(;h>1&&o[1](...m[h-1])>0;)--h;let[g,_]=[o[1](...m[h-1]),o[1](...m[h])],v=Sb(m[h-1],m[h],-g/(_-g||1));f.push([...i8([...m.slice(0,h),v],i-o[0],a),...i8([v,...m.slice(h)],o[0]).slice(1)])}let p=wb(i).map((e,t)=>i8([...f,f[0]].map(e=>e[t]),r));return a8(r,i,(e,t)=>p[t][e])}function s8(e,t,n,r,i,a,{seite:o=5,rand:s=4,quer:c=14}={},l){let u=x0(e.map(([e,t,n])=>[n,t,e]),8,!0),d=i8(x0(t.map(([e,t])=>[0,t,e]),8),100),f=i8([...u,u[0]],n,l&&((e,t,n)=>l(0,t,n))),p=f.map(([e,t])=>{let n=Math.min(.9999,Math.max(0,e))*100,r=Sb(d[Math.floor(n)],d[Math.floor(n)+1],n%1);return r[1]+=t>r[1]?-.002:.002,r}),m=2*(o+s)+c;return{h:a8(n,m,(e,t)=>{let n=Math.min(t,m-t),l=[0,f[e][1],f[e][2]],u=xb(l,p[e]),d=Math.min(i,u*.9),[h,g]=[r-d,u];if(n<=o){let e=n/o;g=(u-d)*e,h=r+a*(1-e*e)}else if(n<o+s){let e=(n-o)/s*(Math.PI/2);g=u-d+d*Math.sin(e),h=r-d+d*Math.cos(e)}else h=(r-d)*(1-2*(n-o-s)/c),g=u+a*.5*(1-(h/r)**2);let _=Sb(p[e],l,g/u);return[t<=m/2?-h:h,Math.max(0,_[1]),_[2]]}),naht:o+s/2}}function c8(e){let t=new Float64Array(e.form.length);for(let n=0;n<=e.nv;n+=1)for(let r=0;r<e.nu;r+=1){let[i,a,o,s]=[n8(e,r-1,n,e.form),n8(e,r+1,n,e.form),n8(e,r,Math.max(0,n-1),e.form),n8(e,r,Math.min(e.nv,n+1),e.form)];t.set(yb(bb([a[0]-i[0],a[1]-i[1],a[2]-i[2]],[s[0]-o[0],s[1]-o[1],s[2]-o[2]])),(n*e.nu+r)*3)}return t}function l8(e,t){let n=c8(e);for(let r=0;r<e.form.length;r+=3){let i=t(e.form[r],e.form[r+1],e.form[r+2]);for(let t=0;t<3;t+=1)e.form[r+t]-=n[r+t]*i;e.form[r+1]=Math.max(0,e.form[r+1])}return e.p.set(e.form),e}var u8=e=>(t,n,r)=>.02*Math.log(1+Math.exp(Math.min(30,-e(t,n,r)/.02)));function d8(e,t){let{form:n}=e,r=c8(e),i=new Float64Array(n.length/3);for(let[a,o,s,c,l]of t){let t=wb(8).map(e=>Sb(Sb(a,o,e),Sb(o,s,e),e)).map(e=>{let[t,i]=[9,0];for(let r=0;r<n.length;r+=3){let a=(n[r]-e[0])**2+(n[r+1]-e[1])**2+(n[r+2]-e[2])**2;a<t&&(t=a,i=r)}let a=(e[0]-n[i])*r[i]+(e[1]-n[i+1])*r[i+1]+(e[2]-n[i+2])*r[i+2];return[e[0]-r[i]*a,e[1]-r[i+1]*a,e[2]-r[i+2]*a]}),u=Math.max(xb(t[4],t[0]),xb(t[4],t[8]))+c*3.5;for(let r=e.nu*3;r<e.nv*e.nu*3;r+=3){let e=[n[r],n[r+1],n[r+2]];if(xb(e,t[4])>u)continue;let[a,o,s]=[9,0,!1];for(let n=0;n<8;n+=1){let[r,i]=[t[n],t[n+1]],c=[i[0]-r[0],i[1]-r[1],i[2]-r[2]],l=Math.min(1,Math.max(0,((e[0]-r[0])*c[0]+(e[1]-r[1])*c[1]+(e[2]-r[2])*c[2])/(c[0]**2+c[1]**2+c[2]**2))),u=Sb(r,i,l),d=xb(e,u);d<a&&(a=d,o=(n+l)/8,s=e[1]-u[1]+.3*(e[0]-u[0])>0)}let d=a/c;i[r/3]+=l*Math.sin(Math.PI*o)**.7*(Cb(d)-(s?.65:.35)*Cb((d-1.9)/.9))}}for(let e=0;e<n.length;e+=1)n[e]-=r[e]*i[Math.floor(e/3)];for(let e=1;e<n.length;e+=3)n[e]=Math.max(0,n[e]);return e.p.set(n),e}function f8(e,t,n){let{nu:r,nv:i,p:a,form:o}=e,s=(e,n)=>t.some(e=>e.bis===n)||!!t.find(e=>n<e.bis)?.spalten?.includes(e),c=c8(e),l=[],u=[],d=[],f=(e,t)=>xb([o[e],o[e+1],o[e+2]],[o[t],o[t+1],o[t+2]]),p=Array.from({length:(i+1)*r},(e,t)=>[o[t*3],o[t*3+1],o[t*3+2]]),m=Array.from({length:(i+1)*r},(e,t)=>{let n=Math.floor(t/r);return n===0||n===i||o[t*3+1]<.004?2:+!!s(t%r,n)}),h=p.map(e=>n.zuviel(...e)),g=p.map(e=>n.druck(...e)),_=(e,t,n,r,i,a=f(e,t))=>{if(m[e/3]===2&&m[t/3]===2)return;let[o,s]=[h[e/3],h[t/3]];l.push(e,t),u.push(a*(1+((o[0]+s[0])*n+(o[1]+s[1])*r)/2)),d.push(i)},v=n.steif??.3;for(let t=1;t<i;t+=1)for(let n=0;n<r;n+=1){let[r,a,o]=[t8(e,n,t),t8(e,n+1,t),t8(e,n,t+1)];_(r,a,1,0,1),_(r,o,0,1,1),t<i-1&&(_(r,t8(e,n+1,t+1),.5,.5,.35),_(a,o,.5,.5,.35)),_(r,t8(e,n+2,t),1,0,-v,f(r,a)+f(a,t8(e,n+2,t))),t<i-1&&_(r,t8(e,n,t+2),0,1,-v,f(r,o)+f(o,t8(e,n,t+2)))}let[y,b]=n.halt??[.03,.06];for(let e=r;e<i*r;e+=1){let[t,n,r]=p[e],i=.0016*(Math.sin(t*47+n*23)+Math.sin(n*53-r*19+1)+Math.sin(r*49+t*17+2));for(let t=0;t<3;t+=1)a[e*3+t]+=c[e*3+t]*i}let[x,S,C]=[Int32Array.from(l),Float64Array.from(u),Float64Array.from(d)],w=S.length;for(let e=0;e<(n.schritte??48);e+=1){for(let t=0;t<w;t+=1){let n=e%2?w-1-t:t,r=x[2*n],i=x[2*n+1],o=a[i]-a[r],s=a[i+1]-a[r+1],c=a[i+2]-a[r+2],l=Math.sqrt(o*o+s*s+c*c)+1e-9;if(C[n]<0&&l>S[n]*.985)continue;let u=Math.abs(C[n])*.5*(l-S[n])/l;a[r]+=o*u,a[r+1]+=s*u,a[r+2]+=c*u,a[i]-=o*u,a[i+1]-=s*u,a[i+2]-=c*u}for(let e=0;e<a.length;e+=3){let t=m[e/3],n=t===2?0:t?-.003:g[e/3],r=(a[e]-o[e])*c[e]+(a[e+1]-o[e+1])*c[e+1]+(a[e+2]-o[e+2])*c[e+2],i=t===2?1:t?.35:r>n?b:y;for(let t=e;t<e+3;t+=1)a[t]+=(o[t]+c[t]*n-a[t])*i;a[e+1]<0&&(a[e+1]=0)}}for(let t=0;t<(n.glatt??1);t+=1){let t=a.slice();for(let n=2;n<i-1;n+=1)for(let i=0;i<r;i+=1){if(m[n*r+i])continue;let[o,s,c,l,u]=[t8(e,i,n),t8(e,i-1,n),t8(e,i+1,n),t8(e,i,n-1),t8(e,i,n+1)];for(let e=0;e<3;e+=1)a[o+e]=t[o+e]*.6+(t[s+e]+t[c+e]+t[l+e]+t[u+e])*.1}}return e}var p8=1.7;function m8(e,t,n,r=!1){let i=t.map(([t,n])=>n8(e,t,n)),a=r?0:Math.max(0,i.findIndex(e=>e[1]>.004)-1);return Y(i.slice(a).map(e=>[e[0],Math.max(e[1],n*.6),e[2]]),n,{n:5,geschlossen:r})}function h8(e,t,n=.0055){let[r,i]=[new K,new K],a=0;for(let{bis:o,spalten:s=[0],eben:c}of t)s.forEach((t,l)=>{let u=l+1<s.length?s[l+1]:s[0]+e.nu,d=Math.round((u-t)/2),f=Array.from({length:u-t+1},()=>0),p=Array.from({length:o-a+1},(n,i)=>{let o=[0];for(let n=t+1;n<=u;n+=1)o.push(o[n-t-1]+xb(n8(e,n,a+i,e.form),n8(e,n-1,a+i,e.form)));return o.map((n,s)=>{let l=n8(e,t+s,a+i);i&&(f[s]+=xb(n8(e,t+s,a+i,e.form),n8(e,t+s,a+i-1,e.form)));let u=c===void 0?[n-o[d],f[s]]:c?[l[0],l[2]]:[l[2],l[1]];return r.ecke(l,[0,1,0],u[0]*p8,u[1]*p8)})});for(let n=0;n<o-a;n+=1)for(let i=0;i<u-t;i+=1){let[o,s,c,l]=[p[n][i],p[n][i+1],p[n+1][i+1],p[n+1][i]];xb(n8(e,t+i,a+n),n8(e,t+i+1,a+n))>1e-6&&r.dreieck(o,s,c),xb(n8(e,t+i,a+n+1),n8(e,t+i+1,a+n+1))>1e-6&&r.dreieck(o,c,l)}if(s.length>1){let r=Math.floor((o-a)/2);i.dazu(m8(e,wb(r).map((e,n)=>[t,o-2*(r-n)]),n))}}),o<e.nv&&i.dazu(m8(e,Array.from({length:Math.floor(e.nu/2)},(e,t)=>[t*2,o]),n,!0)),a=o;return[r.glatt(70),i]}function g8(e,t=.035){let n=[];for(let r=0;r<e.p.length;r+=3)e.p[r+1]<t&&n.push([e.p[r]*.985,e.p[r+2]*.985]);n.sort((e,t)=>e[0]-t[0]||e[1]-t[1]);let r=e=>e.reduce((e,t)=>{for(;e.length>1;){let[n,r]=e.slice(-2);if((r[0]-n[0])*(t[1]-n[1])-(r[1]-n[1])*(t[0]-n[0])>0)break;e.pop()}return e.push(t),e},[]).slice(0,-1),i=[...r(n),...r(n.toReversed())],a=new K,o=i.map(([e,n])=>a.ecke([e,t,n],[0,-1,0],0,0));for(let e=1;e+1<o.length;e+=1)a.dreieck(o[0],o[e],o[e+1]);return a}var _8=(e,t,n,r=.003)=>{let i=i8(x0(e,6),36);return w0((e,r)=>{let a=Math.min(35,Math.floor(r*36)),o=Sb(i[a],i[a+1],r*36-a);return[0,1,2].map(r=>o[r]+t[r]*(e-.5)*n)},2,18,r,2)};function v8(e,t,n,r=.03){let i=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],a=(t,r)=>[0,1,2].map(a=>e[a]+i[a]*t+n[a]*r);return _8([a(0,-.2),a(.03,.55),a(.5,1),a(.97,.55),a(1,-.2)],yb(bb(yb(i),yb(n))),r)}function y8(e,t,n){if(n.falten&&d8(t,n.falten),f8(t,n.streifen,n),n.mass)for(let e of[t.p,t.form])for(let t=0;t<e.length;t+=1)e[t]*=n.mass[t%3];let[r,i]=h8(t,n.streifen);return e.dazu(n.rolle??`bezug`,r).dazu(n.keder??`bezug:dunkel`,i),t}var b8=e=>(t,n,r)=>Cb((e(t,n,r)-.05)/.06),x8=(e,t=.014)=>(n,r,i)=>t*Math.min(1,Math.max(0,e(n,r,i)/.05)),S8=e=>{let[t,n]=[Tb([e,.49,.14],[.285,.265,.315]),Tb([e,.8,.09],[.26,.5,.24],{neigung:24})];return(e,r,i)=>Eb(t(e,r,i),n(e,r,i),.14)},C8=(e,t,n,r)=>r.map(([r,i,a,o])=>{let s=(r,i)=>[t*Math.sin(r*Math.PI/180),i,e+n*Math.cos(r*Math.PI/180)];return[s(r-o,i),s(r,(i+a)/2+.015),s(r+o,a),.026,.013]}),w8=e=>[[[e-.25,.36,-.1],[e,.27,-.12],[e+.27,.37,-.11],.034,.022],[[e-.1,.45,-.18],[e-.24,.5,-.14],[e-.38,.57,-.1],.03,.02],[[e+.02,.44,-.17],[e+.2,.48,-.16],[e+.36,.6,-.14],.03,.018],[[e-.06,.56,-.2],[e-.11,.66,-.23],[e-.07,.78,-.27],.026,.016],[[e+.07,.54,-.19],[e+.13,.65,-.22],[e+.09,.77,-.26],.026,.015]];function T8(e){let t=new vb,n=e.id===`sitzsack-gross`,[r,i]=n?[Tb([0,.14,.04],[.8,.275,.66],{n:2.7,eck:2.3}),Tb([0,.37,-.31],[.67,.455,.32],{n:2.3,eck:2.3,neigung:12,spitz:.2})]:[Tb([0,.135,.035],[.505,.255,.515],{n:2.7}),Tb([.012,.37,-.235],[.43,.445,.285],{neigung:12,spitz:.26})],[a,o]=n?[S8(-.33),S8(.34)]:[S8(.007)],s=(e,t,n)=>o?Eb(a(e,t,n),o(e,t,n),.2):a(e,t,n),c=(e,t,n)=>{let a=s(e,t,n);return e8(e8(Eb(r(e,t,n),i(e,t,n),.22),a,.11)-.014*Cb((a-.075)/.05)+.006*Math.sin(e*9+1)*Math.sin(t*8+n*7),t,.008)},[l,u,d]=[n?124:110,68,b8(s)],f=y8(t,o8(c,[0,.08,n?-.25:-.18],[.012,.76,-.17],l,u,(e,t,n)=>t<.004?.14:1+.6*d(e,t,n)+.6*Cb((t-.07)/.06),[3,n?(e,t,n)=>t-.765-(n+.42)*.2:(e,t,n)=>t-.775-(n+.33)*.2]),{streifen:[{bis:u-3,spalten:(n?[0,.145,.3,.43,.57,.7,.855]:[.125,.28,.43,.57,.72,.875]).map(e=>Math.round(e*l))},{bis:u,eben:1}],falten:n?[...w8(-.33),...w8(.34),...C8(.04,.8,.66,[[22,.07,.12,17],[58,.13,.08,12],[97,.07,.15,14],[150,.1,.07,18],[206,.07,.12,13],[262,.14,.08,15],[291,.07,.11,10],[338,.12,.07,14]])]:[...w8(0),[[-.13,.36,-.13],[-.28,.4,-.08],[-.42,.45,.04],.032,.03],[[.15,.36,-.13],[.3,.41,-.1],[.43,.47,0],.034,.028],...C8(.035,.5,.51,[[14,.07,.11,20],[58,.13,.08,15],[82,.07,.1,12],[128,.09,.15,18],[196,.08,.12,20],[262,.14,.08,17],[303,.07,.11,13],[338,.13,.09,12]]),[[-.3,.27,.5],[-.12,.31,.55],[.08,.28,.55],.034,.01],[[.42,.33,.3],[.47,.25,.2],[.5,.24,.02],.034,.013]],zuviel:(e,t,r)=>[(n?.004:.015)+.09*Cb((t-.74)/.1),.015+.05*Cb(t/.12)+.09*d(e,t,r)],druck:x8(s),steif:n?.6:.4,halt:[.02,.03],mass:n?[e.b/1.6,e.h/.9,e.t/1.4]:[e.b/1.04,e.h/.86,e.t/1.12]});t.dazu(`bezug`,g8(f));let p=e=>n8(f,Math.round(l*e),u-3);if(n)for(let e of[.25,.75])t.dazu(`bezug:dunkel`,v8(p(e-.07),p(e+.07),[(.5-e)*.12,.05,0]));else t.dazu(`bezug:dunkel`,v8(p(.36),p(.64),[0,.066,-.02]));return t.fertig()}function E8(e){let t=new vb,[n,r,i]=[Tb([0,.57,-.32],[.28,.4,.24],{neigung:48}),Tb([0,.45,0],[.28,.22,.3]),Tb([0,.5,.52],[.25,.225,.42])],a=(e,t,a)=>Eb(Eb(n(e,t,a),r(e,t,a),.12),i(e,t,a),.14),o=(e,t,n)=>Cb((n+.27)/.12)*Math.min(1,t/.15),{h:s,naht:c}=s8([[.36,0,.24],[0,0,.46],[-.45,0,.72],[-.76,0,.8],[-.885,.1,.83],[-.9,.3,.9],[-.865,.48,.97],[-.775,.58,1],[-.655,.575,.98],[-.53,.475,.9],[-.37,.35,.78],[-.18,.295,.62],[.08,.3,.42],[.38,.32,.23],[.64,.3,.07],[.82,.25,0],[.9,.14,0],[.84,.02,0],[.72,0,.02]],[[.74,.13],[.3,.14],[-.2,.15],[-.55,.22],[-.7,.36],[-.74,.45]],132,.375,.08,.034,{},(e,t,n)=>t<.004?.2:1+o(0,t,n)),l=u8(a);y8(t,l8(s,(e,t,n)=>l(e,t,n)+.007*Math.sin(n*9+e*5+1)*Math.sin(t*8+e*6+n*3)),{streifen:[{bis:c,eben:0},{bis:s.nv-c},{bis:s.nv,eben:0}],falten:[[[-.32,.36,-.3],[0,.26,-.27],[.32,.36,-.31],.034,.028],[[-.36,.42,-.42],[-.2,.38,-.36],[.08,.36,-.4],.03,.022],[[.38,.32,-.14],[.25,.28,-.18],[.02,.26,-.16],.03,.02],[[-.36,.32,.22],[-.24,.3,.27],[-.05,.28,.24],.03,.016],[[.36,.32,.36],[.24,.3,.33],[.06,.28,.38],.03,.016],[[.3,.5,-.58],[.2,.46,-.5],[-.05,.46,-.54],.03,.014],...[-1,1].flatMap(e=>[[[e*.4,.31,-.31],[e*.4,.22,-.38],[e*.4,.1,-.36],.028,.022],[[e*.4,.27,-.18],[e*.4,.19,-.12],[e*.4,.08,-.14],.028,.018],[[e*.4,.05,.36],[e*.4,.1,.5],[e*.4,.05,.64],.026,.016],[[e*.4,.05,-.76],[e*.4,.12,-.62],[e*.4,.06,-.48],.026,.016]])],zuviel:(e,t,n)=>[.02+.09*o(e,t,n)+.05*Cb(t/.1),.025+.03*o(e,t,n)],druck:x8(a,.012),steif:.4,halt:[.02,.03],mass:[e.b/.845,e.h/.6,e.t/1.84]}),t.dazu(`bezug`,g8(s));let u=Array.from({length:s.nu},(e,t)=>t).reduce((e,t)=>n8(s,t,s.nv/2)[1]>n8(s,e,s.nv/2)[1]?t:e,0)-5;return t.dazu(`bezug:dunkel`,v8(n8(s,u,s.nv/2-2),n8(s,u,s.nv/2+2),[0,.035,-.04])),t.fertig()}function ex(e,t,n){let r=(e+t/2)%(2*(t+n));return r<t?[2*r/t-1,1]:r<t+n?[1,1-2*(r-t)/n]:r<2*t+n?[1-2*(r-t-n)/t,-1]:[-1,2*(r-2*t-n)/n-1]}function tx(e,t,n,r,i,a,o=0){return a8(i,a,(s,c)=>{let[l,u]=ex(s,i/4,i/4),d=2*c/a-1,f=Math.cos(d*Math.PI/2),p=Math.min(Math.abs(l),Math.abs(u)),m=1-.075*(1-p**2)*f,[h,g]=[e/2*l*f*m,t/2*u*f*m],_=Math.sqrt((1-Math.abs(l*f)**2.4)*(1-Math.abs(u*f)**2.4)),v=n[2]-n[0]<.2?.035:.012,y=n[1]-.02*p**6*f**4+(d<0?-r[0]:r[1])*_-(d>0?o*Cb(Math.hypot(h,g)/.065):0);return[h,Math.max(n[0],Eb(-Eb(-y,-n[0],v),n[2],v)),g]})}var nx=(e,t)=>(n,r,i)=>[t*Cb((Math.hypot(n,i)-.07)/.05)+.05*Cb((e/2-Math.max(Math.abs(n),Math.abs(i)))/.06),.02],rx=e=>{let t=new vb;if(e.id===`bodenkissen`){let n=tx(e.b,e.t,[0,e.h*.33,1],[e.h*.75,e.h*.68],96,26,e.h*.3);return y8(t,n,{streifen:[{bis:13,eben:1},{bis:26,eben:1}],zuviel:nx(Math.min(e.b,e.t),.24),druck:()=>.004,steif:.25,halt:[.02,.02]}),t.dazu(`bezug`,g8(n,.025)),t.dazu(`bezug:dunkel`,C0(.025,18).mal(1,.5,1).hin(0,n8(n,0,26)[1]+.01)),t.fertig()}let n=[`stoff/petrol`,`stoff/sand`,`bezug`,`stoff/hellgrau`,`bezug`],[r,i]=[[0,.188,.382,.58,.785,1],e.h];return n.forEach((a,o)=>{let[s,c,l]=[r[o]*i,r[o+1]*i,o===n.length-1],u=new vb,d=tx(e.b*.92,e.t*.92,[s,s+(c-s)*(l?.42:.5),l?9:c],l?[.15,i*.13]:[.15,.15],72,20,l?.045:0);y8(u,d,{streifen:[{bis:10,eben:1},{bis:20,eben:1}],zuviel:nx(e.b*.92,l?.14:0),druck:()=>0,steif:.3,halt:[.03,.03],rolle:a}),l&&u.dazu(`bezug:dunkel`,C0(.02,14).mal(1,.5,1).hin(0,n8(d,0,20)[1]+.007)),o||u.dazu(`stoff/petrol`,g8(d,.02));let[f,p,m]=[[3,-5,2,7,-3][o],[.004,-.01,.012,-.004,.008][o],[-.006,.008,-.008,.01,0][o]];for(let n of new Set([a,`bezug:dunkel`,`stoff/petrol`])){let r=u.netz(n);r&&t.dazu(n,r.um(`y`,f).hin(p*(e.b/.6),0,m*(e.t/.6)))}}),t.fertig()};function ix(e,t,n,r,i){let[a,o,s,c]=i.n,l=2*(a+o),[u,d]=i.kante,[f,p]=[6,6+s+4],m=p+c,h=a8(l,m,(l,m)=>{let[h,g]=ex(l,a,o),[_,v]=[h*e/2,g*t/2],[y,b]=[Math.max(-e/2+i.ecke,Math.min(e/2-i.ecke,_)),Math.max(-t/2+i.ecke,Math.min(t/2-i.ecke,v))],x=Math.hypot(_-y,v-b)||1,[S,C]=[(_-y)/x,(v-b)/x],[w,T,E]=[0,n,1];if(m<=2)w=u,E=m/2;else if(m<f){let e=(m-2)/4*(Math.PI/2);w=u*(1-Math.sin(e)),T=n+u*(1-Math.cos(e))}else if(m<=f+s){let e=(m-f)/s;T=n+u+(r-d-n-u)*e,w=-i.bauch*Math.sin(Math.PI*e)*(1-Math.min(Math.abs(h),Math.abs(g))**4)}else if(m<p){let e=(m-f-s)/4*(Math.PI/2);w=d*(1-Math.cos(e)),T=r-d*(1-Math.sin(e))}else w=d,T=r,E=Math.cos((m-p)/c*Math.PI/2);let[D,O]=[(y+S*(i.ecke-w))*E,(b+C*(i.ecke-w))*E];return m>=f+s&&(T+=i.kuppe*(1-Math.abs(2*D/e)**3)*(1-Math.abs(2*O/t)**3)*(m<p?.5:1)),[D,T,O]}),[g,_]=[a/2,a+o];return{h,streifen:[{bis:4,eben:1},{bis:p-2,spalten:[g,g+o,g+_,g+_+o]},{bis:m,eben:1}]}}var ax={zuviel:()=>[.014,.014],druck:()=>.004,steif:.3,halt:[.03,.04]},ox={sitzsack:e=>e.id===`liegesack`?E8(e):T8(e),kissen:rx,sitzwuerfel:function(e){let t=new vb,[n,r]=[e.b-.036,e.t-.03],{h:i,streifen:a}=ix(n,r,.022,e.h-.012,{ecke:.045,kante:[.026,.034],bauch:.013,kuppe:.02,n:[22,22,12,10]});l8(i,(t,n,r)=>n>e.h*.8?.014*Cb(Math.hypot(t,r)/.13):0),a[2]={bis:i.nv,spalten:[0,1,2,3].map(e=>e*i.nu/4),eben:1},y8(t,i,{...ax,streifen:a,druck:(t,n,r)=>.005+(n>e.h*.9?.006*Cb((Math.hypot(t,r)-.12)/.07):0),rolle:`stoff/ocker`,keder:`stoff/ocker:dunkel`}),t.dazu(`schwarz`,J(n-.05,r-.05,0,.034,.02));let[o,s]=[e.h*.74,n/2+.006];return t.dazu(`stoff/anthrazit`,_8([[s,o,.092],[s+.008,o-.001,.07],[s+.012,o-.005,.035],[s+.013,o-.007,0],[s+.012,o-.005,-.035],[s+.008,o-.001,-.07],[s,o,-.092]],[0,1,0],.034,.0035)),t.fertig()},liege:function(e){let t=new vb,[n,r]=[e.t/1.85,e.h/.75],i=i8(x0([[0,.335,.895],[0,.39,.68],[0,.44,.42],[0,.375,.17],[0,.315,-.08],[0,.355,-.29],[0,.48,-.5],[0,.61,-.7],[0,.69,-.87]].map(([e,t,i])=>[e,t*r,i*n]),10),160),a=(e,t=0)=>{let n=Math.min(159,Math.max(0,Math.floor(e*160))),[r,a]=[i[n],i[n+1]],o=Sb(r,a,e*160-n),s=yb([0,a[1]-r[1],a[2]-r[2]]);return[0,o[1]-s[2]*t,o[2]+s[1]*t]},[o,s,c]=[15,5,40],l=o*s+4,[u,d]=h8(a8(c,l,(t,n)=>{let r=Math.min(n,l-n,2)/2,i=Math.min(1,Math.max(0,(n-2)/(o*s))),u=Math.abs(Math.sin(Math.PI*i*o))**.6,d=t/c*2*Math.PI,[f,p]=[Math.cos(d),Math.sin(d)],m=-Math.sign(p)*Math.abs(p)**.42*(e.b*.475+.005*u)*(r<1?r*.97:1),h=Math.sign(f)*Math.abs(f)**.62*(f>0?.028+.016*u:.022+.006*u)*r,g=a(i,h+.002);return[m,g[1],g[2]]}),[...Array.from({length:o-1},(e,t)=>({bis:2+(t+1)*s})),{bis:l}],.0024);t.dazu(`bezug`,u).dazu(`bezug:dunkel`,d),t.dazu(`gestell`,w0((t,n)=>{let r=a(.03+.94*n,-.032);return[(t-.5)*e.b*.86,r[1],r[2]]},3,32,.007,2));let f=.0125,p=[.24,.8].map(e=>a(e,-.0445));for(let r of[-1,1]){let i=r*e.b*.36;t.dazu(`gestell`,Y([[i,p[0][1],p[0][2]],[i,.0165,p[0][2]+.15*n],[i,.0165,p[1][2]-.1*n],[i,p[1][1],p[1][2]]],f,{bogen:.07,n:14,schritte:7}));for(let e of[p[0][2],p[1][2]+.06])t.dazu(`gummi`,J(.022,.05,0,.008,.006).hin(i,0,e))}for(let n of p)t.dazu(`gestell`,Y([[-e.b*.36,n[1],n[2]],[e.b*.36,n[1],n[2]]],f,{n:14}));let[m,h]=[.056,e.b*.62],g=a(.875,.04+m*.86),_=[[0,0],[m*.35,.002],[m*.75,.006],[m*.96,.02],[m,.05]];t.dazu(`bezug:hell`,S0([..._,[m*1.02,h/2],..._.toReversed().map(([e,t])=>[e,h-t])],24).hin(0,-h/2,0).um(`z`,90).hin(0,g[1],g[2]));for(let e of[-1,1]){let n=Array.from({length:24},(t,n)=>{let r=n/24*2*Math.PI;return[e*(h/2-.016),g[1]+m*.93*Math.cos(r),g[2]+m*.93*Math.sin(r)]});t.dazu(`bezug:dunkel`,Y(n,.0035,{n:5,geschlossen:!0}));let r=[[.905,.056],[.935,.047],[.975,.047],[1.004,.036],[1.009,.004],[1.002,-.03],[.97,-.039],[.94,-.039]].map(([t,n])=>{let r=a(t,n);return[e*h*.27,r[1],r[2]]});t.dazu(`bezug:dunkel`,_8(r,[1,0,0],.03,.003))}return t.fertig()},chaiselongue:function(e){let t=new vb,[n,r,i,a]=[e.h*.165,e.h*.53,.19,.13],[o,s,c]=[e.b-.022,e.t-.03,r-.148],l=(e,n,r,i,a,o,s,c,l={})=>{let{h:u,streifen:d}=ix(e,n,r,i,a);for(let e=0;e<u.form.length;e+=3)u.form.set(o(u.form[e],u.form[e+1],u.form[e+2]),e);u.p.set(u.form);let f=new vb;y8(f,u,{...ax,streifen:d,...l}),t.gruppe({bezug:f.netz(`bezug`),"bezug:dunkel":f.netz(`bezug:dunkel`)},s,0,c)};l(o-.012,s-.012,n,c-.006,{ecke:.05,kante:[.012,.012],bauch:.002,kuppe:0,n:[8,14,3,3]},(e,t,n)=>[e,t,n],0,0);let[u,d]=[o-a-.012,s-i-.012];l(u,d,c,r-.016,{ecke:.055,kante:[.03,.038],bauch:.01,kuppe:.026,n:[16,26,6,9]},(e,t,n)=>[e,t-Math.max(0,(t-c)/(r-c))*(.024*Cb(e/.18)*Cb((n+d*.22)/.2)+.01*Cb(e/.2)*Cb((n-d*.2)/.3)),n],(o-u)/2-.004,(s-d)/2-.004,{zuviel:(e,t,n)=>[.02,.02+.03*Cb(e/.2)*Cb((n+d*.22)/.25)],druck:()=>.005});let f=e.h-.012;l(o,i-.035,c,f,{ecke:.05,kante:[.015,.055],bauch:.01,kuppe:.014,n:[16,6,9,5]},(e,t,n)=>{let r=(t-c)/(f-c);return[e,t-.022*r*(2*e/o)**4,n*(1-.12*r)-.03*r**1.4]},0,-s/2+i/2-.004);let p=e.h*.76;l(a-.012,e.t*.54,c,p,{ecke:.045,kante:[.015,.05],bauch:.006,kuppe:.01,n:[6,20,6,5]},(t,n,r)=>{let i=(n-c)/(p-c);return[t*(1+.05*i),n-.07*i*Math.max(0,r/(e.t*.27))**2,r]},-o/2+a/2-.004,-e.t*.12+.025);let m=new vb;y8(m,tx(.42,.42,[-9,.5,9],[.062,.062],48,16),{streifen:[{bis:8,eben:1},{bis:16,eben:1}],zuviel:nx(.42,0),druck:()=>.003,steif:.3,halt:[.02,.03],rolle:`stoff/sand`});for(let[e,n]of[[`stoff/sand`,-14],[`bezug:dunkel`,-14]])t.dazu(e,m.netz(e).hin(0,-.5,0).um(`y`,4).um(`x`,66).um(`y`,n).hin(.1,r+.175,-s/2+i+.105));return iv((r,i)=>{let[a,o]=[r*(e.b/2-.055),i*(e.t/2-.075)];t.dazu(`gestell`,Y([[a,.004,o],[a-r*.028,n+.006,o-i*.028]],.0135,{n:16,r2:.0235})),t.dazu(`schwarz`,X(.0125,0,.006,{n:12}).hin(a,0,o))}),t.fertig()}},sx=i({rezepte:()=>a5}),{Sammler:cx}=s0,lx=(e,t,n)=>Math.min(n,Math.max(t,e)),ux=(e,t,n)=>{let r=lx((e-t)/(n-t),0,1);return r*r*(3-2*r)},dx=(e,t,n)=>e+(t-e)*n,fx=(e,t,n)=>[dx(e[0],t[0],n),dx(e[1],t[1],n)],px=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]};function mx(e,t,n,r){let i=Math.min(1,e*.47/Math.max(t,n)),a=[0,.17*t,.53*t,t];n>t*1.3&&a.push(...n>t*3?[dx(t,n,.3),dx(t,n,.62)]:[dx(t,n,.45)],n);let o=a.map(e=>e*i),s=o[o.length-1];return[...o,...Array.from({length:r-1},(t,n)=>s+(e-2*s)*(n+1)/r),...o.map(t=>e-t).toReversed()]}var hx=class{form;netz=new K;naht;gitter;seiten;constructor(e,t,n,r){this.form=r;let{netz:i}=this,a=Math.min(r.rund,n/2,e/2.2,t/2.2),o=typeof r.ecke==`object`?r.ecke:[,,,,].fill(r.ecke??a),s=r.xs??mx(e,a,Math.max(...o),r.nx??5),c=r.zs??mx(t,a,Math.max(...o),r.nz??4),[l,u,d]=[s.length-1,c.length-1,n/2-a],f=e=>1-Math.abs(2*e-1)**2.4,p=(n,s,c)=>{let[l,u]=[n,s],[p,m]=[l<e/2,u<t/2],h=o[m?+!p:p?3:2],[g,_]=[p?l:e-l,m?u:t-u];if(g<h&&_<h){let[n,r]=[1-g/h,1-_/h],[i,a]=[h*(1-n*Math.sqrt(1-r*r/2)),h*(1-r*Math.sqrt(1-n*n/2))];l=p?i:e-i,u=m?a:t-a}let v=g>1e-6&&_>1e-6?(g**-3+_**-3)**(-1/3):0,y=1-Math.min(1,v/a),b=(c>0?r.bauch:r.unten??r.bauch)??0,x=d+a*Math.sqrt(1-y*y)+b*f(n/e)*f(s/t)+(r.hub?r.hub(l-e/2,u-t/2,c)*ux(v,0,.06):0);return i.ecke([l-e/2,x*c,u-t/2],[0,c,0],l,u)},m=e=>s.map(t=>c.map(n=>p(t,n,e))),h=e=>[...Array.from({length:l},(t,n)=>e[n][0]),...Array.from({length:u},(t,n)=>e[l][n]),...Array.from({length:l},(t,n)=>e[l-n][u]),...Array.from({length:u},(t,n)=>e[0][u-n])];this.gitter=r.deckel?[m(1)]:[m(1),m(-1)],this.seiten=[0,l,l+u,2*l+u,2*l+2*u],this.gitter.forEach((n,r)=>{for(let a=0;a<l;a+=1)for(let o=0;o<u;o+=1){let l=[n[a][o],n[a][o+1],n[a+1][o+1],n[a+1][o]];s[a]<e/2!=c[o]<t/2&&(l=[l[1],l[2],l[3],l[0]]),r&&(l=[l[0],l[3],l[2],l[1]]),i.viereck(l[0],l[1],l[2],l[3])}});let g=h(this.gitter[0]),_=g.length,v=g.map(e=>[i.p[e*3],i.p[e*3+2]]),y=[0];for(let e=1;e<=_;e+=1)y.push(y[e-1]+Math.hypot(v[e%_][0]-v[e-1][0],v[e%_][1]-v[e-1][1]));let b=v.map((e,t)=>{let[n,r]=[v[(t+_-1)%_],v[(t+1)%_]],i=Math.hypot(r[0]-n[0],r[1]-n[1])||1;return[(r[1]-n[1])/i,-(r[0]-n[0])/i]}),x=r.deckel?n/2-.004:d,S=d+x>.024?2:1,C=d+x>1e-4?Array.from({length:S+1},(e,t)=>Array.from({length:_+1},(e,n)=>{let[a,[o,s],[c,l]]=[t/S,v[n%_],b[n%_]],u=(r.band??0)*4*a*(1-a);return i.ecke([o+c*u,dx(d,-x,a),s+l*u],[c,0,l],y[n],dx(d,-x,a))})):[];for(let e=0;e+1<C.length;e+=1)for(let t=0;t<_;t+=1)i.viereck(C[e][t],C[e][t+1],C[e+1][t+1],C[e+1][t]);if(this.naht=[g,r.deckel?C[S].slice(0,_):h(this.gitter[1])],r.deckel){let e=v.map(([e,t])=>i.ecke([e,-x,t],[0,-1,0],e,t)),t=i.ecke([0,-x,0],[0,-1,0],0,0);e.forEach((n,r)=>i.dreieck(t,e[(r+1)%_],n))}}verformt(e){let{p:t}=this.netz;for(let n=0;n<t.length;n+=3)[t[n],t[n+1],t[n+2]]=e(t[n],t[n+1],t[n+2]);return this}hin(e,t=0,n=0){return this.netz.hin(e,t,n),this}um(e,t){return this.netz.um(e,t),this}stueck(e,t,n){let r=this.seiten[4],i=e=>{let t=Math.floor(e/4+1e-9),n=e-t*4,i=Math.min(3,Math.floor(n));return t*r+Math.round(dx(this.seiten[i],this.seiten[i+1],n-i))};return Array.from({length:i(n)-i(t)+1},(n,a)=>this.naht[e][(i(t)+a)%r])}in(e,t=!0,n=!1,r=`bezug`){return this.netz.verformt(gx(this.form.locker??1)),e.dazu(r,this.netz),[t,n].forEach((t,n)=>{t&&_x(e,this.netz,t===!0?this.naht[n]:this.stueck(n,...t),{zu:t===!0,rolle:r})}),this}},gx=e=>(t,n,r)=>[t+e*.0022*Math.sin(13*r+17*n+1),n+e*.0032*Math.sin(15*t+2+2*Math.sin(7*r))*Math.cos(9*r+1),r+e*.0026*Math.sin(14*t+11*n+4)];function _x(e,t,n,r={}){let i=r.r??.0042,a=n.length,o=(e,t)=>[e[t*3],e[t*3+1],e[t*3+2]],[s,c]=[new K,new K],l=0,u=Array.from({length:r.zu?a+1:a},(e,u)=>{let[d,f,p]=r.zu?[u%a,(u+a-1)%a,(u+1)%a]:[u,Math.max(0,u-1),Math.min(a-1,u+1)],[m,h,g,_]=[o(t.p,n[d]),o(t.p,n[f]),o(t.p,n[p]),o(t.n,n[d])],v=px([g[0]-h[0],g[1]-h[1],g[2]-h[2]]),y=_[0]*v[0]+_[1]*v[1]+_[2]*v[2],b=px([_[0]-v[0]*y,_[1]-v[1]*y,_[2]-v[2]*y]),x=[v[1]*b[2]-v[2]*b[1],v[2]*b[0]-v[0]*b[2],v[0]*b[1]-v[1]*b[0]];u>0&&(l+=Math.hypot(m[0]-h[0],m[1]-h[1],m[2]-h[2]));let S=(e,t)=>[m[0]+(x[0]*e+b[0]*t)*i,m[1]+(x[1]*e+b[1]*t)*i,m[2]+(x[2]*e+b[2]*t)*i];return{rund:r.flach?[]:[-1.25,0,1.25].map(e=>s.ecke(S(Math.sin(e),.25+Math.cos(e)),[0,1,2].map(t=>x[t]*Math.sin(e)+b[t]*Math.cos(e)),l,e*i)),flach:(r.flach?[[-1,.3],[1,.3]]:[[-2.2,.15],[2.2,.15]]).map(([e,t])=>c.ecke(S(e,t),b,l,e*i))}});for(let e=0;e+1<u.length;e+=1){let[t,n]=[u[e],u[e+1]];for(let e=0;e+1<t.rund.length;e+=1)s.viereck(t.rund[e],t.rund[e+1],n.rund[e+1],n.rund[e]);c.viereck(t.flach[0],t.flach[1],n.flach[1],n.flach[0])}let d=r.rolle??`bezug`;r.flach||e.dazu(d,s),e.dazu(`${d.split(`:`)[0]}:dunkel`,c)}function vx(e,t,n,r=6,i=.006){let a=Array.from({length:r},(r,a)=>{let o=e=>av(n*31+a*7+e),[s,c]=[(a%2?1:-1)*e*(.5-.2*o(1)),(a%4<2?1:-1)*t*(.5-.2*o(2))],l=Math.atan2(-c+(o(3)-.5)*t*.6,-s+(o(4)-.5)*e*.6);return{x0:s,z0:c,c:Math.cos(l),s:Math.sin(l),l:Math.min(e,t)*(.35+.35*o(5)),w:.034+.02*o(6),a:i*(.5+.8*o(7))}});return(e,t)=>a.reduce((n,r)=>{let i=((e-r.x0)*r.c+(t-r.z0)*r.s)/r.l;if(i<0||i>1)return n;let a=((t-r.z0)*r.c-(e-r.x0)*r.s)/r.w;return n-r.a*Math.sin(i*Math.PI)*(Math.exp(-a*a)-.7*Math.exp(-((a-1.5)**2)))},0)}var yx=(e,t,n)=>(r,i)=>-e*Math.exp(-((r/t)**2)-((i+.02)/n)**2);function bx(e,t,n,r,i={}){let[a,o]=[vx(e,t,r),yx(.024,e*.28,t*.3)];return new hx(e,t,n,{rund:Math.min(.055,n*.36),ecke:.05,bauch:.044,band:.011,nx:8,nz:7,deckel:!0,hub:(e,t)=>a(e,t)+o(e,t),...i}).verformt((r,i,a)=>{let o=ux(a/t,.1,.5)*(1-(2*r/e)**2);return[r,i+n/2-(i>0?.008*o:0),a+.006*o]})}function xx(e,t,n,r,i){let a=Math.hypot(n[0]-t[0],n[1]-t[1]);e.dazu(`bezug:dunkel`,J(a,.004,r,i,8e-4,{schritte:1}).um(`y`,-Math.atan2(n[1]-t[1],n[0]-t[0])*180/Math.PI).hin((t[0]+n[0])/2,0,(t[1]+n[1])/2))}function Sx(e,t,n,r,i=13,a={}){let[o,s]=[vx(e,t,r+50,6,.007),yx(.016,e*.3,t*.3)],c=Math.tan(i*Math.PI/180);return new hx(e,t,n,{rund:n*.4,ecke:.06,bauch:.044,unten:.01,band:.009,nx:7,nz:5,hub:(e,t,n)=>n>0?o(e,t)+s(e,t):0,...a}).um(`x`,90).verformt((r,i,a)=>{let o=i/t+.5,s=i+t/2-.018*(1-(2*r/e)**2)*o**3;return[r*dx(1.004,.98,o),s,a*dx(1.1,.84,o)+n/2-c*s]})}function Cx(e,t,n,r=.03,i=[.17,.5,.83]){let a=[0,...t,e],o=[0,.17*r,.55*r,r],s=t.concat(e).flatMap((e,t)=>[...i.map(n=>dx(a[t],e,n)),e]),c=[...o,...s.filter(n=>t.includes(n)||n>r*1.35&&n<e-r*1.35),...o.map(t=>e-t).toReversed()];return{raster:c,wulst:e=>{let t=0;for(;t<a.length-2&&a[t+1]<e;)t+=1;return n*(Math.abs(Math.sin((e-a[t])/(a[t+1]-a[t])*Math.PI))**.65-.5)},linien:t.map(e=>c.indexOf(e))}}function wx(e,t,n,r=!1){let i=r?[...e,e[0]]:e,a=[0];for(let e=1;e<i.length;e+=1)a.push(a[e-1]+Math.hypot(i[e][0]-i[e-1][0],i[e][1]-i[e-1][1]));let o=a[a.length-1],s=0,c=Array.from({length:r?n:n+1},(e,t)=>{for(;s<a.length-2&&a[s+1]<t/n*o;)s+=1;return fx(i[s],i[s+1],(t/n*o-a[s])/(a[s+1]-a[s]||1))}),l=Math.round(t/1.36/o*n);for(let e=l>0?3:0;e>0;--e){let[e,t]=[c,c.length-1],i=i=>r?e[(i+n)%n]:i<0?fx(e[-i],e[0],2):i>t?fx(e[2*t-i],e[t],2):e[i];c=e.map((e,t)=>{let[n,r]=[0,0];for(let e=-l;e<=l;e+=1){let a=i(t+e);n+=a[0],r+=a[1]}return[n/(2*l+1),r/(2*l+1)]})}return c}function Tx(e,t){let n=wx(e,t,160),r=[0];for(let e=1;e<n.length;e+=1)r.push(r[e-1]+Math.hypot(n[e][0]-n[e-1][0],n[e][1]-n[e-1][1]));let i=n.map((e,t)=>{let[r,i]=[n[Math.max(0,t-1)],n[Math.min(n.length-1,t+1)]],a=Math.hypot(i[0]-r[0],i[1]-r[1])||1;return[(i[0]-r[0])/a,(i[1]-r[1])/a]});return{l:r[r.length-1],auf:e=>{let t=0;for(;t<r.length-2&&r[t+1]<e;)t+=1;let a=(e-r[t])/(r[t+1]-r[t]||1),[o,s]=fx(i[t],i[t+1],lx(a,0,1)),c=Math.hypot(o,s)||1;return{x:dx(n[t][0],n[t+1][0],a),z:dx(n[t][1],n[t+1][1],a),nx:-s/c,nz:o/c}}}}var Ex=(e,t,n,r,i=1)=>{let a=dx(n,t,.35);return Tx([[-e/2*i,n],[-e/2,a],[-e/2,t],[e/2,t],[e/2,a],[e/2*i,n]],r)};function e5(e,t,n,r){return e.verformt((e,i,a)=>{let o=r(e/t.l+.5,i/n+.5),s=t.auf(e*(o.laenge??1)+t.l/2),c=a*(o.dick??1)-(o.weit??0);return[s.x+s.nx*c,o.y,s.z+s.nz*c]})}function t5(e,t,n,r,i={}){let a=i.r??.017,[o,s]=i.aus??[.03*Math.sign(t),.03*Math.sign(n)];e.dazu(i.rolle??`gestell`,Y([[t+o,.004,n+s],[t,r,n]],a*.62,{r2:a,n:12})),e.dazu(`schwarz`,Y([[t+o,0,n+s],[t+o,.006,n+s]],a*.6,{n:8}))}function n5(e,t,n,[r,i,a],o,s){let c=.13;new hx(t,t,c,{rund:c/2,ecke:.02,nx:5,nz:5,hub:vx(t,t,77,8,.005)}).verformt((e,n,r)=>{let[i,a]=[2*e/t,2*r/t],o=Math.max(0,1-Math.abs(i)**2.2)**.55*Math.max(0,1-Math.abs(a)**2.2)**.55;return[e*(1-.07*(1-a*a)),Math.sign(n)*Math.min(Math.abs(n),c/2*o+.002)*(1+.1*o),r*(1-.07*(1-i*i))]}).um(`x`,90).hin(0,t/2).um(`x`,-o).um(`y`,s).hin(r,i,a).in(e,!0,!1,n)}function r5(e,t,n,[r,i],a,[o,s],c={}){let[l,u]=[i-r,s-o],[d,f]=[c.vorn??.085,c.hinten??.05];new hx(l,u,a,{rund:a*.38,ecke:t>0?[d,f,.03,.03]:[f,d,.03,.03],bauch:.012,band:.005,nx:5,nz:3,hub:vx(l,u,9+t,5,.005)}).um(`x`,90).verformt((e,n,r)=>{let[i,a]=[n/u+.5,.5-t*e/l];return[e-t*.014*(i-.5),n-.007*i*(1-(2*e/l)**2),r*dx(.9,1.06,i)*dx(c.schmal??1,1,ux(a,0,.4))+.008*(i-.5)]}).um(`y`,t*90).hin(t*n,(o+s)/2,(r+i)/2).in(e,[3,6],[3,6])}function i5(e,t,n,r,i,a,o,s={}){let c=r-n;e5(new hx(t.l,c,i,{rund:i*.46,ecke:[.13,.13,.03,.03],bauch:.008,unten:.008,nx:16,nz:8,locker:.5,...s}).um(`x`,90),t,c,(e,t)=>({y:n+t*c-.03*(2*e-1)**2*t,laenge:a(t)})).verformt((e,t,r)=>[e,t,r-o*Math.max(0,t-n)]).in(e,[3,6],[3,6])}var a5={sofa:e=>{let t=new cx,n=Math.max(1,e.plaetze),[r,i,a]=[.125,.15,.43],[o,s]=[e.t/2,-e.t/2];for(let n of[-1,1])r5(t,n,e.b/2-r/2-.012,[s+.01,o-.012],r,[i,e.h*.75]);let[c,l,u]=[e.b-2*r+.01,e.h*.9-i,.1];new hx(c,l,u,{rund:.036,ecke:.035,bauch:.004,unten:.012,band:.003,nx:2*n,nz:3,locker:.5}).um(`x`,90).verformt((e,t,n)=>{let r=t/l+.5;return[e,t+i+l/2,n*dx(1.15,.9,r)+s+u/2+.03-.022*r]}).in(t,[0,1],[3,6]),t.dazu(`bezug`,J(c,e.t-.09,i,a-.158,.014,{kante:.014,schritte:3}).hin(0,0,.022)),t.dazu(`bezug:dunkel`,J(c-.02,e.t-.13,a-.16,a-.1,.01).hin(0,0,.02)),t.dazu(`schwarz`,J(e.b-.1,e.t-.1,i-.005,i+.01,.03));let d=(e.b-2*r)/n,[f,p]=[s+.12,o-.006];for(let i=0;i<n;i+=1){let n=-e.b/2+r+d*(i+.5),o=(av(i+3)-.5)*1.6;bx(d-.006,p-f,.15,i+1).um(`y`,o*.3).hin(n,a-.15,(f+p)/2).in(t,!0,[2,3]),Sx(d-.012,e.h-a+.004,.155,i+1,13+o).um(`y`,o).hin(n,a+.002,s+.115).in(t,!0,[3.4,5.6])}for(let i=0;i<=n;i+=1){let o=-e.b/2+r+d*i+(i===0?.004:i===n?-.004:0);xx(t,[o,f],[o,p-.012],a-.15,a-.03),i>0&&i<n&&xx(t,[o,s+.1],[o,s+.2],a,e.h-.075)}let[m,h]=[e.b/2-.12,e.t/2-.11];if(iv((e,n)=>t5(t,e*m,n*h,i)),e.b>1.9){for(let e of[-1,1])t5(t,0,e*h,i,{aus:[0,.02*e]});n5(t,.4,`bezug:hell`,[-e.b/2+r+.2,a+.012,s+.4],27,20)}return t.fertig()},sofa_l:e=>{let t=new cx,n=Math.min(e.schenkel??.8,e.b*.6,e.t*.75),[r,i,a,o]=[-e.b/2,e.b/2,-e.t/2,e.t/2],[s,c,l]=[.11,.41,.105],u=e=>{let t=.085;return l0([[r+t,a+t],[i-e,a+t],[i-e,a+n-e],[r+n-e,a+n-e],[r+n-e,o-e],[r+t,o-e]],.025,5)};t.dazu(`bezug`,q(u(.014),s,c-.158,{kante:.014,schritte:3})),t.dazu(`bezug:dunkel`,q(u(.04),c-.16,c-.1,{})),t.dazu(`schwarz`,q(u(.05),s-.008,s+.005,{}));let d=l/2+.006,f=Tx([[r+d,o-.008],[r+d,a+d],[i-.008,a+d]],.11),p=e.h*.9-s;e5(new hx(f.l,p,l,{rund:.038,ecke:.05,bauch:.004,unten:.008,band:.003,nx:24,nz:2,locker:.4}).um(`x`,90),f,p,(e,t)=>({y:s+t*p,dick:dx(1.05,.92,t)})).in(t,[3,6],[3,6]);let m=l+.012,[h,g]=[Math.max(1,Math.round((e.b-n)/.8)),Math.max(1,Math.round((e.t-n)/.8))],[_,v]=[(e.b-n)/h,(e.t-n)/g],y=(e,n,r,i,a,o)=>bx(n-e-.006,i-r-.006,.155,a).hin((e+n)/2,c-.155,(r+i)/2).in(t,!0,o),b=(n,r,i,a,o)=>Sx(n-.012,e.h-c+.004,.145,o,11).um(`y`,a?90:0).hin(r,c+.002,i).in(t,!0,[3.4,5.6]);y(r+m,r+n,a+m,a+n,1,!1),b(n-m,r+m-.008,a+(m+n)/2,!0,11),b(n-m-.13,r+(m+.13+n)/2,a+m-.008,!1,12);for(let e=0;e<h;e+=1)y(r+n+_*e,r+n+_*(e+1),a+m,a+n-.002,2+e,[e===h-1?1:2,3]),b(_,r+n+_*(e+.5),a+m-.008,!1,13+e);for(let e=0;e<g;e+=1)y(r+m,r+n-.002,a+n+v*e,a+n+v*(e+1),6+e,[1,e===g-1?3:2]),b(v,r+m-.008,a+n+v*(e+.5),!0,17+e);for(let e=0;e<h;e+=1)xx(t,[r+n+_*e,a+m],[r+n+_*e,a+n-.014],c-.155,c-.03);for(let e=0;e<g;e+=1)xx(t,[r+m,a+n+v*e],[r+n-.014,a+n+v*e],c-.155,c-.03);n5(t,.38,`bezug:dunkel`,[r+.5,c+.012,a+.5],30,42);for(let[e,c]of[[r+.09,a+.09],[i-.09,a+.09],[i-.09,a+n-.09],[r+n-.09,a+n-.09],[r+n-.09,o-.09],[r+.09,o-.09],[(r+n+i)/2,a+n-.09]])t5(t,e,c,s,{aus:[0,0],r:.019,rolle:`schwarz`});return t.fertig()},sofa_rund:e=>{let t=new cx,[n,r,i,a]=[.15,.42,.055,61],o=(t,n)=>{let r=t*Math.PI/180;return[(e.b*.523-n)*Math.cos(r),-e.t/2+n+(e.t-2*n)*Math.sin(r)]},s=Array.from({length:16},(e,t)=>a*t/15),c=Tx([...s.toReversed().map(e=>o(180-e,n/2+.012)),...s.map(e=>o(e,n/2+.012))],.28),l=e=>1-.5*ux(Math.abs(2*e-1),.45,1),u=t=>e.h-(e.h-r-.07)*ux(Math.abs(2*t-1),.42,1.04),d=e.h-i,f=Math.round(c.l/.2),p=Cx(c.l,Array.from({length:f-1},(e,t)=>c.l*(t+1)/f),.03,.05),m=new hx(c.l,d,n,{rund:.052,ecke:[.1,.1,.03,.03],unten:.008,band:.003,xs:p.raster,nz:3,locker:.4,hub:(e,t,n)=>n>0?p.wulst(e+c.l/2):0});e5(m.um(`x`,90),c,d,(e,t)=>{let r=l(e)*dx(1.08,.8,t);return{y:i+t*(u(e)-i),dick:r,weit:n/2*(1-r)}}).in(t,[3,6],[3,6]),p.linien.forEach((e,n)=>{for(let r of n%6==2?m.gitter:[m.gitter[0]])_x(t,m.netz,r[e],{flach:!0,r:.003})});let h=Math.min(e.t,e.b/2),[g,_]=[h*.47,e.t/2+h*.12],v=(e,t=.012)=>{let r=c.auf(e*c.l),i=n*(l(e)*.95-.5)+t;return[r.x+r.nx*i,r.z+r.nz*i]},y=(e,t=g)=>[t*Math.cos(e),_-t*Math.sin(e)],b=Math.asin(lx((_-v(1)[1]-.02)/g,0,.95)),x=(e,t=0)=>wx([...Array.from({length:61},(n,r)=>v(dx(t,1-t,r/60),-.03-e)),...Array.from({length:25},(n,r)=>y(dx(b+e+4*t,Math.PI-b-e-4*t,r/24),g+.014+e))],.05,96,!0);t.dazu(`schwarz`,q(x(.045),0,i+.005,{kante:.003,schritte:1})),t.dazu(`bezug`,q(x(0),i,r-.158,{kante:.016,schritte:3})),t.dazu(`bezug:dunkel`,q(x(.03,.04),r-.16,r-.09,{schritte:1}));let S=Math.max(3,e.plaetze);for(let e=0;e<S;e+=1){let[n,i]=[t=>y(dx(Math.PI-b,b,(e+t)/S)),t=>v((e+t)/S)],a=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),[o,s]=[(a(n(0),n(1))+a(i(0),i(1)))/2,(a(n(0),i(0))+a(n(1),i(1)))/2];bx(o,s,.155,20+e,{nx:7,nz:6}).verformt((e,t,a)=>{let c=.5+e/o*.985,[l,u]=fx(n(c),i(c),.5-a/s);return[l,t+r-.155,u]}).in(t,!0,[e===S-1?1:2,e===0?4:3]),e>0&&xx(t,fx(n(0),i(0),.02),fx(n(0),i(0),.88),r-.155,r-.03)}return n5(t,.38,`bezug:hell`,[-e.b*.27,r+.005,-e.t*.16],33,24),n5(t,.34,`bezug:dunkel`,[e.b*.33,r+.005,-e.t*.1],33,-48),t.fertig()},sofa_hoch:e=>{let t=new cx,[n,r,i]=[.07,.2,.44],[a,o]=[e.t/2,-e.t/2],s=Ex(e.b-n-.016,o+n/2+.008,a-.02,.13),c=e.h-r,l=Math.round(s.l/.105),u=Cx(s.l,Array.from({length:l-1},(e,t)=>s.l*(t+1)/l),.014,.03,[.22,.78]),d=new hx(s.l,c,n,{rund:.03,ecke:[.2,.2,.03,.03],xs:u.raster,nz:3,locker:.15,hub:e=>u.wulst(e+s.l/2)});e5(d.um(`x`,90),s,c,(e,t)=>({y:r+t*c})).in(t,[3,6],[3,6]);for(let e of u.linien)for(let n of d.gitter)_x(t,d.netz,n[e],{flach:!0,r:.0028});let f=Math.max(1,e.plaetze),p=e.b-2*n-.02,[m,h]=[o+n+.02,a-.045];t.dazu(`bezug`,J(p,h-m-.02,i-.24,i-.152,.012,{kante:.012,schritte:3}).hin(0,0,(m+h)/2-.012)),t.dazu(`bezug:dunkel`,J(p-.02,h-m-.06,i-.155,i-.09,.01).hin(0,0,(m+h)/2));let g=p/f;for(let e=0;e<f;e+=1){let n=-p/2+g*(e+.5);bx(g-.006,h-m,.145,40+e).hin(n,i-.145,(m+h)/2).in(t,!0,[2,3]),Sx(g-.014,.4,.135,44+e,8).hin(n,i+.002,m+.02).in(t,!0,[3.4,5.6])}for(let e=0;e<=f;e+=1){let n=(-p/2+g*e)*.995;xx(t,[n,m],[n,h-.012],i-.145,i-.03)}let[_,v]=[e.b/2-.13,e.t/2-.12];for(let e of[-1,1])t.dazu(`gestell`,J(2*_+.03,.03,r-.028,r+.002,.004).hin(0,0,e*v));for(let e of[-1,1])t.dazu(`gestell`,J(.03,2*v,r-.028,r+.002,.004).hin(e*_,0,0));return iv((e,n)=>t5(t,e*_,n*v,r-.01,{aus:[.02*e,.02*n],r:.015})),t.fertig()},sessel:e=>{let t=new cx,[n,r,i]=[.115,.17,.43],[a,o]=[e.t/2,-e.t/2],s=Ex(e.b-n-.002,o+n/2+.01,a-.07,.3,.93),c=e.h-r,l=t=>e.h-e.h*.25*ux(Math.abs(2*t-1),.28,.98);e5(new hx(s.l,c,n,{rund:.053,ecke:[.15,.15,.05,.05],bauch:.014,unten:.008,band:.002,nx:32,nz:4,locker:.6,hub:(e,t,n)=>n>0?vx(s.l,c,61,9,.006)(e,t):0}).um(`x`,90),s,c,(e,t)=>({y:r+t*(l(e)-r),dick:dx(.92,1.06,t),weit:-.05*(1-t)**1.5})).in(t,[3,6],[3,6]);let[u,d,f]=[e.b-2*n-.05,o+n+.02,a-.012];t.dazu(`bezug`,q(l0([[-u/2,d],[u/2,d],[u/2,f-.05],[-u/2,f-.05]],[.18,.18,.015,.015],5),r+.005,i-.152,{kante:.012,schritte:3})),t.dazu(`schwarz`,J(e.b*.62,e.t*.62,r-.004,r+.02,.1)),bx(u+.01,f-d,.15,5,{ecke:[.2,.2,.06,.06],nx:4,nz:4}).hin(0,i-.15,(d+f)/2).in(t,!0,[1.5,3.5]);let[p,m]=[e.b*.3,e.t*.3];return iv((e,n)=>t5(t,e*p,n*m,r+.01,{aus:[.04*e,.04*n]})),t.fertig()},ohrensessel:e=>{let t=new cx,[n,r,i,a]=[.088,.17,.44,.12],[o,s]=[e.t/2,-e.t/2];i5(t,Ex(e.b-.036-n,s+.115+n/2,s+.45,.13),r,e.h,n,e=>.72+.28*ux(e,.38,.72)-.07*ux(e,.8,1),.105);for(let n of[-1,1])r5(t,n,e.b/2-a/2-.012,[s+.235,o-.02],a,[r+.004,e.h*.56],{vorn:.09,hinten:.1,schmal:.42});let c=e.b-2*a-.02,[l,u]=[s+.17,o-.012];t.dazu(`bezug`,J(c+.02,e.t-.21,r+.004,i-.156,.014,{kante:.012,schritte:3}).hin(0,0,.06)),t.dazu(`schwarz`,J(e.b-.14,e.t-.26,r-.004,r+.02,.05).hin(0,0,.05)),bx(c,u-l,.155,7).hin(0,i-.155,(l+u)/2).in(t,!0,[2,3]),Sx(c-.05,.34,.115,8,7).hin(0,i+.006,s+.215).in(t,!0,[3.4,5.6]);let[d,f]=[e.b/2-.12,e.t/2-.13];return iv((e,n)=>t5(t,e*d,n*f+.025,r+.01,{aus:[.02*e,.035*n],r:.018})),t.fertig()},lernsessel:e=>{let t=new cx,[n,r,i,a]=[.062,.29,.45,.12],[o,s]=[e.t/2,-e.t/2],c=s+.14+n/2,l=Ex(e.b-.06-n,c,c+.37,.2);i5(t,l,r,e.h,n,e=>.76+.24*ux(e,.34,.68)-.05*ux(e,.8,1),a,{ecke:[.18,.18,.1,.1]});let[u,d]=[e.h-i-.05,.09],f=Cx(u,[.23,.44,.65].map(e=>u/.9*e),.042,.036),p=new hx(l.l,u,d,{rund:.038,ecke:.06,nx:8,unten:0,zs:f.raster,hub:(e,t,n)=>n>0?f.wulst(t+u/2):0});e5(p.um(`x`,90),l,u,(e,t)=>({y:i+t*u,laenge:.56,weit:-(n+d)/2+.012,dick:1+.3*ux(t,.72,.82)})).verformt((e,t,n)=>[e,t,n-a*(t-r)]).in(t,!0,!1);for(let e of f.linien)_x(t,p.netz,p.gitter[0].map(t=>t[e]),{flach:!0,r:.0035});let m=e.b-.13-2*n,[h,g]=[s+.2,o-.04];t.dazu(`bezug`,q(l0([[-m/2,h],[m/2,h],[m/2,g-.03],[-m/2,g-.03]],[.12,.12,.06,.06],5),r-.005,i-.132,{kante:.025,schritte:3})),bx(m+.01,g-h,.135,15,{ecke:[.14,.14,.08,.08],nx:4,nz:5}).hin(0,i-.135,(h+g)/2).in(t,!0,[1.5,3.5]);let _=e.b/2-.068;for(let e of[-1,1])t.dazu(`gestell`,v0([[e*.16,r-.012,.07],[e*(_+.012),r-.012,.07],[e*_,.63,.05]],.055,.009,{bogen:.07,schritte:6})),new hx(.085,.33,.05,{rund:.022,ecke:.038,bauch:.005,nx:2,nz:3}).hin(e*_,.655,.06).in(t,!0,!1);let[v,y]=[_-.165,.18],b=l0([[v-.2,y-.13],[v+.2,y-.13],[v+.2,y+.13],[v-.2,y+.13]],[.05,.03,.05,.09],6);return t.dazu(`holz/birke`,q(b,.71,.726,{nur:`flaeche`})),t.dazu(`holz/birke:kante`,q(b,.71,.726,{nur:`rand`})),t.dazu(`gestell`,X(.011,.67,.71,{n:14}).hin(_,0,.15),X(.034,.702,.7105,{kante:.002,n:20}).hin(_-.004,0,.15)),t.gruppe(ev(4,.34,{rollen:0,hoehe:.075,material:`gestell`}),0,0,0,45),t.dazu(`gestell`,X(.028,.06,r,{n:24}),X(.11,r-.024,r-.004,{kante:.004,n:28})),t.fertig()}},o5=i({rezepte:()=>g5,sitzschale:()=>d5}),{Sammler:s5}=s0,c5=(e,t)=>{let n=Math.min(e.length-1.0001,Math.max(0,t*(e.length-1))),r=Math.floor(n),i=n-r,a=t=>e[Math.max(0,Math.min(e.length-1,t))],[o,s,c,l]=[a(r-1),a(r),a(r+1),a(r+2)];return[0,1].map(e=>.5*(2*s[e]+(c[e]-o[e])*i+(2*o[e]-5*s[e]+4*c[e]-l[e])*i*i+(3*s[e]-o[e]-3*c[e]+l[e])*i*i*i))};function l5(e,t=60){let n=Array.from({length:241},(t,n)=>c5(e,n/240)),r=[0];for(let e=1;e<n.length;e+=1)r.push(r[e-1]+Math.hypot(n[e][0]-n[e-1][0],n[e][1]-n[e-1][1]));let i=r[r.length-1],a=0;return{punkte:Array.from({length:t+1},(e,o)=>{let s=o/t*i;for(;a<r.length-2&&r[a+1]<s;)a+=1;let c=(s-r[a])/(r[a+1]-r[a]||1);return[n[a][0]+(n[a+1][0]-n[a][0])*c,n[a][1]+(n[a+1][1]-n[a][1])*c]}),laenge:i}}function u5(e,t,n){let r=t*.5,i=n.sitz,{punkte:a,laenge:o}=l5([[r,i-.028],[r-.035,i-.004],[r*.35,i-.001],[-r*.35,i-.008],[-r*.66,i+.012],[-r*.84,i+.085],[-r*.89,i+(e-i)*.5],[-r*.94,i+(e-i)*.78],[-r,e]],80),s=.5;return(e,t)=>{let r=.5-.5*Math.cos(Math.PI*t)*(.55+.45*Math.abs(Math.cos(Math.PI*t))),i=c5(a,r),c=r*o,l=Math.min(c,o-c),u=l<n.ecke?n.ecke-Math.sqrt(Math.max(0,n.ecke**2-(n.ecke-l)**2)):0,d=r<s?n.breite[0]+(n.breite[1]-n.breite[0])*(r/s)**2:n.breite[1]+(n.breite[2]-n.breite[1])*((r-s)/.5)**1.6,f=(2*e-1)*(d/2-u*.92),p=Math.min(1,Math.max(0,(r-.36)/.24)),m=p*p*(3-2*p),h=(f/(d/2))**2;return[f,i[1]+n.mulde*h*(1-m)-.004*(1-h)*(1-m),i[0]+n.umarmung*h*m]}}var d5=(e,t,n)=>w0(u5(e,t,n),14,26,n.dicke,3);function f5(e,t,n,r=.0032){let i=u5(e,t,{...n,breite:n.breite.map(e=>e+n.dicke*.98),ecke:n.ecke+n.dicke/2}),a=[];for(let e=0;e<=10;e+=1)a.push(i(e/10,0));for(let e=1;e<=22;e+=1)a.push(i(1,e/22));for(let e=9;e>=0;--e)a.push(i(e/10,1));for(let e=21;e>=1;--e)a.push(i(0,e/22));return Y(a,r,{geschlossen:!0,n:7})}function p5(e,t,n,r=.011){let[i,a,o]=[t.b/2-.022,t.t/2-.03,-t.t/2+.025],[s,c]=[i-.052,n-.026];for(let t of[-1,1]){e.dazu(`gestell`,Y([[t*i,.012,a],[t*s,c,a-.075],[t*s,c,o+.1],[t*i,.012,o]],r,{bogen:.055,n:14,schritte:6}));for(let n of[a,o])e.dazu(`schwarz`,X(r+.003,0,.028,{r1:r+.0015,kante:.003,n:14}).hin(t*i,0,n))}for(let t of[a-.13,o+.16])e.dazu(`gestell`,Y([[-s,c,t],[s,c,t]],r*.9,{n:12}));for(let t of[-1,1])for(let i of[a-.13,o+.16])e.dazu(`schwarz`,X(.014,c+r*.6,n-.004,{kante:.002,n:12}).hin(t*s*.72,0,i))}var m5={sitz:.452,breite:[.43,.425,.36],ecke:.055,dicke:.008,mulde:.016,umarmung:.034},h5={sitz:.452,breite:[.4,.4,.385],ecke:.045,dicke:.011,mulde:.007,umarmung:.018},g5={stuhl:e=>{let t=new s5,n=Math.min(e.t-.04,.48);switch(e.id){case`stuhl-rollen`:t.dazu(`schale`,d5(e.h,.46,{...m5,sitz:.455})),t.dazu(`gestell`,J(.2,.22,.405,.43,.02)),t.gruppe(tv(.1,.41),0,0,0,0,{schwarz:`gestell`}),t.gruppe(ev(5,e.b/2-.035,{rollen:.055,hoehe:.105,material:`gestell`}));break;case`stuhl-armlehne`:t.dazu(`schale`,d5(e.h,n,{...m5,breite:[.44,.44,.4],umarmung:.04})),p5(t,{...e,b:e.b-.08},.452);for(let n of[-1,1]){let r=n*(e.b/2-.028);t.dazu(`gestell`,Y([[n*.19,.426,.1],[r,.426,.12],[r,.655,.13],[r,.655,-.12],[n*.2,.6,-.19]],.0105,{bogen:.045,n:12,schritte:5})),t.dazu(`schwarz`,w0((e,t)=>[r+(e-.5)*.046,.668-.006*(2*e-1)**2,.115-t*.24],4,8,.013,3))}break;case`stuhl-polster`:{let r={sitz:.468,breite:[.46,.45,.42],ecke:.07,dicke:.042,mulde:.014,umarmung:.045};t.dazu(`bezug`,d5(e.h-.018,n,r)),t.dazu(`bezug:dunkel`,f5(e.h-.018,n,r)),p5(t,e,.445);break}case`stuhl-bestand`:t.dazu(`schale`,d5(e.h,n,h5).quer()),t.dazu(`stoff/anthrazit:dunkel`,T0(.36,.35,.452,.47,{ecke:.05,kante:.008,bauch:.005}).verformt((e,t,n)=>[e,t+.006*(e/.18)**2-(n>.1?(n-.1)**2*1.6:0),n+.03])),p5(t,e,.45);break;default:t.dazu(`schale`,d5(e.h,n,m5)),p5(t,e,.45)}return t.fertig()}},_5=i({materialien:()=>x5,rezepte:()=>g7}),{Sammler:v5}=s0,y5={rot:0xb5382e,blau:3104155,gruen:4162384,gelb:0xe2b33c,schwarz:2237222,weiss:0xecebe6,grau:0xa4a8aa,dunkel:4935249};function b5(e,...t){let n=new K().dazu(...t),r=(Object.keys(y5).indexOf(e)+.5)/8;return n.u=n.u.map((e,t)=>t%2?.5:r),n}var x5={"tafel-bunt":()=>{let e=new sc(new Uint8Array(Object.values(y5).flatMap(e=>[e>>16,e>>8&255,e&255,255])),8,1);return e.colorSpace=yt,e.needsUpdate=!0,new W({map:e,roughness:.42})},"tafel-zettel":()=>new W({map:vv(`zettel`,1,1),roughness:.9}),"tafel-notizen":()=>new W({map:vv(`notizen`,1,1),roughness:.9}),"tafel-schirm":()=>new W({map:vv(`schirm`,1,1),roughness:.8}),"tafel-blech":()=>{let e=e=>Math.round([0,2,4,6].reduce((t,n)=>t+av((e>>n)+n*700),0)*9+218),t=new sc(new Uint8Array(Array.from({length:512},(t,n)=>[e(n),e(n),e(n),255]).flat()),512,1);return Object.assign(t,{wrapS:c,wrapT:c,magFilter:m,minFilter:g,generateMipmaps:!0,anisotropy:8,needsUpdate:!0}),t.repeat.set(1.25,1),new W({color:`#c3c8cb`,map:t,roughnessMap:t,metalness:.7,roughness:.5})},"tafel-schatten":()=>new W({color:`#14110d`,roughness:1,transparent:!0,opacity:.13,depthWrite:!1})},S5=(e,t,n)=>[e,...[-1,0,1,2].map(e=>e*n).filter(n=>n>e+1&&n<t-1),t],C5=(e,t)=>{let n=(e%(2*t)+2*t)%(2*t);return(n>t?2*t-n:n)/t};function w5(e,t,n,r,i,a=i){let o=new K,[s,c]=[S5(n,n+e*i,1024),S5(r,r+t*a,512)],l=(s,c)=>o.ecke([(s-n)/i-e/2,t/2-(c-r)/a,0],[0,0,1],C5(s,1024),1-C5(c,512));for(let e=0;e+1<c.length;e+=1)for(let t=0;t+1<s.length;t+=1)o.viereck(l(s[t],c[e+1]),l(s[t+1],c[e+1]),l(s[t+1],c[e]),l(s[t],c[e]));return o}var T5={gedanken:[424,46,586,398],liste:[44,24,385,366],punkte:[50,112,380,276]};function E5(e,t,n,r,i,a){let[o,s,c,l]=T5[t];e.dazu(`notizen`,w5(a,a*l/c,o,s,c/a).hin(n,r,i+.0012))}var e7={weiss:[`zettel`,135,160,150,200,-.18],schmal:[`zettel`,532,164,140,188,1.72],brief:[`zettel`,650,367,180,210,.91],blau:[`zettel`,745,127,210,150,-.55],gelb:[`zettel`,447,375,150,150,1.58],foto:[`zettel`,335,113,190,130,-.77],rosa:[`zettel`,225,371,210,150,.55],gruen:[`zettel`,865,337,170,170,-1.07],haft1:[`notizen`,104.3,439.6,66,66,-2.39],haft2:[`notizen`,181.1,450.8,66,66,3.15],haft3:[`notizen`,264.6,436.3,66,66,-2.91],haft4:[`notizen`,343.7,448.3,66,66,2.23],plan:[`schirm`,762,304,440,428,0],plakat:[`schirm`,512,288,1024,576,0]},t7={weiss:[0,69,150,75],gelb:[0,18,150,75],blau:[0,17,210,105],gruen:[0,107,170,63],rosa:[0,96,210,54]},n7=e=>b5(e,S0([[.005,0],[.005,.002],[.0027,.0035],[.0026,.0085],[.0046,.0108],[.004,.0128],[0,.013]],9).um(`x`,90)),r7=(e,t,n=16)=>S0([[e,0],[e,t*.7],[e*.88,t],[0,t]],n).um(`x`,90),i7=e=>b5(e,r7(.0135,.007));function a7(e,t,n,r,i,a){let[o,s,c,l,u,d]=e7[t],[f,p,m,h]=a.teil??[0,0,l,u],{b:g}=a,_=g*h/m,v=a.ab??.007,[y,b]=[Math.cos(d*Math.PI/180),Math.sin(d*Math.PI/180)],x=new K,[S,C]=[4,5];for(let e=0;e<=C;e+=1)for(let t=0;t<=S;t+=1){let[n,r]=[t/S,e/C],[i,a]=[f+n*m-l/2,p+r*h-u/2],d=(2*n-1)**2;x.ecke([(n-.5)*g,(.5-r)*_,.0014+v*r*r*(.55+.45*d)+v*.16*d],[0,0,1],(s+i*y-a*b)/1024,1-(c+i*b+a*y)/(o===`schirm`?576:512))}for(let e=0;e<C;e+=1)for(let t=0;t<S;t+=1){let n=e*(S+1)+t;x.viereck(n+S+1,n+S+2,n+1,n)}let w=e=>e.um(`z`,a.dreh??0).hin(n,r,i);e.dazu(`tafel-${o}`,w(x.glatt()));for(let t of[1,2])e.dazu(`tafel-schatten`,w(_0(g+.002*t,_,-.0015*t-v*.32*t,4e-4+2e-4*t).hin(.0012*t)));a.muster&&e.dazu(a.muster,w(g0((1-24/l)*g,(-.05-12/u)*_,(.5-12/u)*_,.006,.0035,.002,.001))),a.nadel&&e.dazu(`tafel-bunt`,w(n7(a.nadel).hin(0,_/2-.012,.0015))),a.magnet&&e.dazu(`tafel-bunt`,w(i7(a.magnet).hin(0,_/2-.018,.0015)))}function o7(e,t,n,r,i,a,o=.1){let s=[`haft1`,`haft2`,`haft3`,`haft4`,`haft3`,`haft1`,`haft2`];for(let c=0;c<i;c+=1){let i=e=>av(c*3+e)-.5;a7(e,s[c%7],t+(c%a+i(0)*.12)*o,n-(Math.floor(c/a)+i(1)*.12)*o,r,{b:.08,ab:.01,dreh:i(2)*11})}}function s7(e,t,n,r,i,a=.0025){let o=new K;for(let[n,s,c]of[[e,t,0],[t,e,90],[e,t,180],[t,e,270]])o.dazu(q([[-n/2,-s/2],[n/2,-s/2],[n/2-r,r-s/2],[r-n/2,r-s/2]],-i,0,{kante:a,schritte:3}).um(`x`,90).um(`z`,c));return o.hin(0,0,n)}function c7(e,t,n,r=.022,i=.024){let a=.046;for(let o of[-1,1]){let[s,c]=[o*(t/2-i/2-8e-4),o*(n/2-i/2-8e-4)];e.dazu(`alu`,v0([[a-t/2-.004,c,0],[t/2-a+.004,c,0]],r,i,{ecke:.0055})),e.dazu(`alu`,v0([[s,a-n/2-.004,0],[s,n/2-a+.004,0]],i,r,{ecke:.0055}))}let o=q(l0([[0,0],[0,a],[-i,a],[-i,i],[-.046,i],[-.046,0]],[.02,.004,.004,.006,.004,.004],4),-r-.002,0,{kante:.0028}).um(`x`,90).hin(t/2,n/2,r/2+.001);e.dazu(`tafel-bunt`,b5(`grau`,o,o.gespiegelt(`x`),o.gespiegelt(`y`),o.gespiegelt(`x`).gespiegelt(`y`)));let s=r/2-.004;return e.dazu(`whiteboard`,g0(t-i*1.4,i*.7-n/2,n/2-i*.7,s,2*s,.002,6e-4)),s}var l7=(e,t,n=0,r=.003)=>q(e.map(([e,t])=>[e,-t]),-t/2,t/2,{kante:r,schritte:3}).um(`z`,90).um(`x`,90).hin(n),u7=(e,t)=>{let n=Math.min(e.length-1.0001,Math.max(0,t*(e.length-1))),r=Math.floor(n);return[e[r][0]+(e[r+1][0]-e[r][0])*(n-r),e[r][1]+(e[r+1][1]-e[r][1])*(n-r)]};function d7(e,t,n=.02,r=.013){let i=[[.001,n],[.001,.006],[.0028,.0018],[.007,0],[t-.008,0],[t-.0035,.002],[t-.0015,.0065],[t-.001,r]],a=l7([[0,-.001],[t-.004,-.001],[t,.004],[t,r+.001],[t*.5,r+.002],[0,n]],.003,0,6e-4);return w0((t,n)=>{let[r,a]=u7(i,n);return[(t-.5)*e,a,r]},1,7,.002,2).dazu(a.kopie().hin(-e/2),a.hin(e/2))}var f7=e=>b5(`weiss`,S0([[.0074,-.06],[.0074,.022]],14)).dazu(b5(e,S0([[.0074,.02],[.0084,.0205],[.0084,.064],[.0068,.066],[0,.066]],14),S0([[0,-.066],[.0066,-.066],[.0078,-.064],[.0078,-.058]],14))).um(`z`,90).hin(0,.0084,0),p7=(e=.032)=>b5(`blau`,J(.115,.05,e*.42,e,.009,{kante:.005,schritte:3})).dazu(b5(`dunkel`,J(.11,.045,0,e*.44,.004)));function m7(e,t,n,r,i){i.forEach((i,a)=>e.dazu(`tafel-bunt`,b5(a%3==2?`gelb`:`weiss`,X(.0052,-i/2,i/2,{kante:8e-4,n:10})).um(`z`,90).um(`y`,(av(a+3)-.5)*50).hin(t+a*.082,n+.0052,r+(av(a)-.5)*.016)))}function h7(e,t=.025,n=.02){return b5(`schwarz`,q(Array.from({length:32},(e,n)=>{let r=n/32*2*Math.PI,i=t-.0022+.0022*Math.cos(r*8);return[i*Math.cos(r),i*Math.sin(r)]}),0,n,{kante:.004}),S0([[t*.5,n-.001],[t*.46,n+.002],[0,n+.003]],16)).um(`z`,-90*e)}var g7={"whiteboard-mobil":function(e){let t=new v5,n=e.b/2-.04,[r,i]=[2*n-.05,e.h*.605],a=e.h-i/2-.003,o=c7(t,r,i);E5(t,`liste`,-r*.29,i*.19,o,r*.35),E5(t,`gedanken`,r*.2,i*.16,o,r*.52),o7(t,-r*.41,-i*.17,o,4,4,.115),a7(t,`plan`,r*.35,-i*.3,o,{b:.25,dreh:-1.5,magnet:`rot`}),[`blau`,`gruen`,`schwarz`].forEach((e,n)=>t.dazu(`tafel-bunt`,i7(e).hin(r*.115+n*.05,-i*.4+n%2*.008,o)));let[s,c]=[-i/2,.011];t.dazu(`alu`,d7(r*.6,.06).hin(0,s,c));for(let[e,n,r,i]of[[`blau`,-.36,.02,2],[`schwarz`,-.21,.037,177],[`rot`,-.13,.016,-2],[`gruen`,.03,.03,4]])t.dazu(`tafel-bunt`,f7(e).um(`y`,i).hin(n,s+.001,c+r));t.dazu(`tafel-bunt`,p7().um(`y`,3).hin(.32,s+.001,c+.031)),t.alle(e=>e.um(`x`,-4).hin(0,a,0));let[l,u]=[.075,e.t/2-.066];for(let e of[-1,1]){t.dazu(`alu`,w0((t,r)=>{let i=Math.abs(2*r-1);return[e*n+(t-.5)*(.056-.012*i),l*1.35+.03-.016*i*i-.007*(2*t-1)**2,(2*r-1)*(u+.024)]},6,16,.024,3));for(let r of[-1,1])t.gruppe(E0(l,l*1.35,!0),e*n,0,r*u,r>0?9*e:180-14*e);t.dazu(`alu`,J(.026,.05,l*1.35+.024,a+.045,.005).hin(e*n)),t.dazu(`schwarz`,J(.027,.051,a+.044,a+.052,.005).hin(e*n)),t.dazu(`tafel-bunt`,h7(e).hin(e*(n+.013),a,0)),t.dazu(`alu`,X(.009,-.02,.02,{n:14}).um(`z`,90).hin(e*(n-.02),a,0))}return t.dazu(`alu`,J(2*n-.024,.026,.27,.312,.005)),t.fertig()},pinnwand:function(e){let t=new v5,n=.0125,r=e.b/2-.024,[i,a]=[2*(r-n)-.012,e.h*.785],o=e.h-a/2-.012;t.dazu(`filz`,g0(i-.014,.007-a/2,a/2-.007,.0105,.021,.003,.002)),t.dazu(`schwarz`,s7(i,a,.0135,.0115,.027,.002));let s=Math.min(i/1.15,a/1.49);[[`gelb`,6],[`blau`,4],[`weiss`,5]].forEach(([e,n],r)=>{let o=(r-1)*i*.31;a7(t,`rosa`,o,a*.405,.0105,{teil:t7.rosa,b:.33*s,ab:.002,dreh:(r-1)*.8,nadel:`rot`});for(let i=0;i<n;i+=1)a7(t,e,o+(av(r*7+i)-.5)*.03,a*.405-(.165+i*.155)*s,.0105,{teil:t7[e],b:.23*s,ab:.004,dreh:(av(r*5+i*3)-.5)*6,nadel:[`blau`,`rot`,`gruen`][(r+i)%3]})});for(let e of[0,1])a7(t,`gruen`,.01-e*.02,-a*.25-e*.14*s,.0105,{teil:t7.gruen,b:.27*s,ab:.004,dreh:2-e*5,nadel:`blau`});t.alle(e=>e.hin(0,o,0));for(let i of[-1,1]){let s=.05,c=e.t/2-s*.84;t.dazu(`schwarz`,Y(x0([[i*r,.082,-c-.012],[i*r,.104,-c*.45],[i*r,.104,c*.45],[i*r,.082,c+.012]],5),n,{n:14})),t.dazu(`schwarz`,Y([[i*r,.1,0],[i*r,e.h-.004,0]],n,{n:16}),X(.0137,e.h-.012,e.h,{kante:.004,n:16}).hin(i*r));for(let e of[-1,1])t.gruppe(E0(s,s*1.35,e>0),i*r,0,e*c,e>0?6*i:180-8*i);for(let e of[o-a*.36,o+a*.36])t.dazu(`stahl`,J(.02,.03,e-.018,e+.018,.004).hin(i*(r-n-.004)))}return t.dazu(`schwarz`,Y([[-r,.235,0],[r,.235,0]],.009,{n:12})),t.fertig()},"kreidetafel-mobil":function(e){let t=new v5,n=`holz/eiche`,r=e.b/2-.046,[i,a]=[2*r-.056,e.h*.55],o=e.h-a/2-.002,[s,c]=[i-.082,a-.082];t.dazu(n,s7(i,a,.015,.045,.03,.0035)),t.dazu(`kreidetafel`,g0(i-.07,.035-a/2,a/2-.035,.009,.018,.002,8e-4)),t.dazu(`kreide`,w5(s,c,46,-46,960/s,685/c).hin(0,0,.0096),w5(s,c,60,386,250/c).um(`y`,180).hin(0,0,-.0096));let[l,u]=[-a/2+.002,.015];t.dazu(n,J(i*.7,.075,0,.012,.004).hin(0,l,u+.0375),J(i*.7,.012,.004,.026,.004).hin(0,l,u+.072));for(let e of[-1,1])t.dazu(n,J(.012,.07,.002,.026,.004).hin(e*i*.345,l,u+.038));m7(t,-.34,l+.012,u+.035,[.075,.05,.07,.034,.078]),t.dazu(`stoff/ocker`,T0(.14,.052,0,.04,{kante:.012,ecke:.014,bauch:.003}).um(`y`,4).hin(.3,l+.012,u+.034)),t.alle(e=>e.um(`x`,-3).hin(0,o,0));let[d,f]=[.06,e.t/2-.05],p=d*1.35,m=l0([[-f-.03,0],[f+.03,0],[f+.03,.03],[.07,.066],[-.07,.066],[-f-.03,.03]],.008,3).map(([e,t])=>[e,t+p]);for(let e of[-1,1]){t.dazu(n,l7(m,.044,e*r),J(.042,.058,p+.05,o+.05,.004,{kante:.004,schritte:3}).quer().hin(e*r));for(let n of[-1,1])t.gruppe(E0(d,p,n>0),e*r,0,n*f,n>0?12*e:180-20*e);t.dazu(`tafel-bunt`,h7(e,.024,.018).hin(e*(r+.022),o,0)),t.dazu(`stahl`,X(.008,-.016,.016,{n:14}).um(`z`,90).hin(e*(r-.026),o,0),X(.008,0,.004,{kante:.0015,n:14}).um(`z`,-90*e).hin(e*(r+.021),.33,0))}return t.dazu(n,J(2*r-.042,.028,.295,.365,.004)),t.fertig()},"whiteboard-wand":function(e){let t=new v5,n=Math.min(.02,e.t*.4),[r,i]=[e.b,e.h],a=c7(t,r,i,n);E5(t,`gedanken`,-r*.26,i*.08,a,Math.min(r*.425,i*1.1)),E5(t,`punkte`,r*.12,i*.15,a,Math.min(r*.275,i*.8)),a7(t,`weiss`,r*.36,i*.16,a,{b:.19,dreh:1.5,magnet:`rot`}),[`blau`,`rot`,`gruen`,`schwarz`].forEach((e,n)=>t.dazu(`tafel-bunt`,i7(e).hin(r*.445,i*.4-n*.045,a))),t.dazu(`tafel-bunt`,p7(.026).um(`x`,90).hin(r*.27,-i*.4,a));let o=e.t-n-.001;return t.dazu(`alu`,d7(r-.1,o,.018,.011).hin(0,.001-i/2,n/2-.001)),[`schwarz`,`blau`,`rot`,`gruen`].forEach((e,a)=>t.dazu(`tafel-bunt`,f7(e).um(`y`,[1,178,-2,2][a]).hin(-r*.3+a*.17,.002-i/2,n/2+o*.48))),t.alle(t=>t.hin(0,e.uk+i/2,n/2-e.t/2+.001)).fertig()},schreibwand:function(e){let t=new v5,[n,r]=[-e.t/2,-e.t/2+.005],[i,a]=[e.uk,e.uk+e.h],o=Math.max(1,Math.round(e.b));t.dazu(`whiteboard`,g0(e.b-.012,i+.006,a-.006,r,.005,.001,7e-4));for(let n=1;n<o;n+=1)t.dazu(`tafel-schatten`,_0(.0035,e.h-.014,(i+a)/2,r+4e-4).hin(n*e.b/o-e.b/2));t.dazu(`alu`,s7(e.b,e.h,n+.0075,.007,.0075,.0012).hin(0,(i+a)/2));let s=i+e.h*.56;return E5(t,`gedanken`,-e.b*.22,s+.12,r,e.b*.48),E5(t,`liste`,e.b*.17,s+.18,r,e.b*.3),o7(t,e.b*.06,s-.38,r,7,4,.105),[`schwarz`,`blau`,`rot`,`gruen`].forEach((n,i)=>t.dazu(`tafel-bunt`,f7(n).mal(.88).hin(e.b*.42,s-.1-i*.032,r+.0072))),t.dazu(`tafel-bunt`,p7(.013).um(`x`,90).hin(e.b*.42,s-.28,r)),t.fertig()},kreidetafel:function(e){let t=new v5,[n,r,i]=[e.uk,e.uk+e.h,-e.t/2],a=.07,o=e.t*.66,s=e.b>2.6?[.36,.64]:[1],c=e.b-2*a*s.length,l=e.h*.56,u=e=>[[e+.0035,o/2],[e+.0035,o/2-.006],[e-.0035,o/2-.006],[e-.0035,o/2]],d=l0([[-.035,-o/2],[a/2,-o/2],[a/2,o/2],...u(.016),...u(-.016),[-.035,o/2]],[.004,.004,.005,8e-4,8e-4,8e-4,8e-4,8e-4,8e-4,8e-4,8e-4,.005],3),f=e=>t.dazu(`alu`,q(d,n,r-.004,{kante:.001}).hin(e,0,i+o/2)).dazu(`dunkelgrau`,J(a,o+.002,r-.005,r,.005).hin(e,0,i+o/2)),p=-e.b/2;return s.forEach((u,d)=>{let m=c*u-.004,h=p+a+c*u/2;f(p+a/2),f(p+a*1.5+c*u);let g=d===s.length-1;for(let a of[!1,!0]){let[s,c]=[a?n+.012:r-l-.016,i+(a?o*.92:o*.6)];t.dazu(`kreidetafel`,g0(m,s,s+l,c,.02,.002,.001).hin(h));let[u,f]=[m-.02,l-.04],p=g&&a?w5(u,f,-50,42,1090/u,306/f):w5(u,f,d*180+(a?0:480),386,250/f);t.dazu(`kreide`,p.hin(h,s+l/2,c+8e-4));for(let e of[s,s+l])t.dazu(`alu`,v0([[h-m/2,e,c-.009],[h+m/2,e,c-.009]],.026,.022,{ecke:.004}));if(a){let n=e.t/2-c-.006;t.dazu(`alu`,d7(m-.03,n,.022,.014).hin(h,s-.011,c+.004)),g&&(m7(t,h-m*.12,s-.01,c+.004+n*.5,[.076,.045,.07,.078,.03,.06]),t.dazu(`stoff/ocker`,T0(.15,.04,0,.055,{kante:.012,ecke:.014,bauch:.003}).hin(h-m*.43,s-.01,c+.004+n*.48)))}}p+=2*a+c*u}),t.fertig()},magnetwand:function(e){let t=new v5,n=-e.t/2+.018,[r,i]=[e.uk,e.uk+e.h/2],[a,o]=[Math.max(1,Math.round(e.b/.8)),Math.max(1,Math.round(+e.h))],[s,c]=[e.b/a,e.h/o];t.dazu(`dunkelgrau`,g0(e.b-.05,r+.025,r+e.h-.025,n-.008,.01,.002));for(let i=0;i<a;i+=1)for(let a=0;a<o;a+=1){let[o,l]=[(i+.5)*s-e.b/2,r+(a+.5)*c];t.dazu(`tafel-blech`,g0(s-.004,l-c/2+.002,l+c/2-.002,n,.009,.004,.0025).hin(o)),iv((e,r)=>t.dazu(`dunkelgrau`,r7(.0055,.0015,10).hin(o+e*(s/2-.03),l+r*(c/2-.03),n)))}let l=(t,n)=>[t*e.b/2.4,i+n*e.h/2],u=Math.min(e.b/2.4,e.h/2),[d,f]=l(-.77,.56);a7(t,`plakat`,d,f,n,{b:.7*u,ab:.002}),iv((e,r)=>t.dazu(`tafel-bunt`,i7(`schwarz`).hin(d+e*.33*u,f+r*.176*u,n+.0015))),a7(t,`plan`,...l(-.93,.05),n,{b:.32*u,dreh:1,magnet:`rot`}),a7(t,`brief`,...l(-.58,.06),n,{b:.23*u,dreh:-1.5,magnet:`blau`}),[`gelb`,`blau`,`gruen`].forEach((r,a)=>{let o=.02+a*.42;a7(t,`rosa`,...l(o,.8),n,{teil:t7.rosa,b:.34*u,ab:.002,magnet:`rot`}),a&&t.dazu(`tafel-bunt`,b5(`schwarz`,_0(.007,e.h*.64)).hin(l(o-.21,0)[0],i+e.h*.13,n+.001));for(let e=0;e<6-a*2;e+=1)a7(t,r,...l(o+(av(a*3+e)-.5)*.05,.56-e*.17),n,{teil:t7[r],b:.24*u,ab:.005,dreh:(av(a+e*5)-.5)*5,magnet:[`blau`,`schwarz`,`gelb`][(a+e)%3]})});let[p,m]=l(.44,-.56);t.dazu(`dunkelgrau`,d7(.6*u,e.t/2-n,.03,.01).hin(p,m,n)),[`schwarz`,`blau`,`rot`].forEach((e,r)=>t.dazu(`tafel-bunt`,f7(e).hin(p-.18+r*.16,m+.001,n+.0115)));for(let e=0;e<7;e+=1)t.dazu(`tafel-bunt`,i7([`rot`,`gelb`,`blau`,`schwarz`][e%4]).hin(l(-1.02+e%4*.045,0)[0],m+.05-Math.floor(e/4)*.045,n));return t.fertig()},ideenwand:function(e){let t=new v5,[n,r,i]=[e.b,e.h,Math.min(.026,e.t*.65)];t.dazu(`holz/nussbaum`,s7(n,r,i/2,.022,i,.0025));let a=i/2-.006;t.dazu(`kork`,g0(n-.036,.018-r/2,r/2-.018,a,i/2+a-.001,.002,8e-4));let o=[[`plan`,-.74,.32,.4,1.2,`rot`],[`weiss`,-.4,.42,.2,-2,`blau`],[`schmal`,-.16,.34,.18,1.6,`gelb`],[`blau`,.13,.5,.27,-1,`rot`],[`brief`,.47,.32,.27,1.8,`blau`],[`weiss`,.8,.44,.19,-1.4,`gelb`],[`schmal`,.84,-.4,.18,2,`rot`],[`foto`,-.76,-.5,.25,-1.5,`blau`,`stoff/petrol`],[`rosa`,-.46,-.42,.24,1.4,`gelb`,`holz/nussbaum`],[`gruen`,-.17,-.46,.21,-2,`rot`,`moos`],[`foto`,.52,-.52,.25,1.6,`gelb`,`stoff/terrakotta`]],s=Math.min(n/2,r/1.2);for(let[e,i,c,l,u,d,f]of o)a7(t,e,i*n/2,c*r/2,a,{b:l*s,dreh:u,nadel:d,muster:f,ab:f?.003:.008});return o7(t,n*.02,-r*.03,a,6,3),t.alle(t=>t.hin(0,e.uk+r/2,i/2-e.t/2)).fertig()}},_7=i({rezepte:()=>c9}),{Sammler:v7}=s0;function y7(e,t,n=t.h,r=.025,i=.025){let a=l0(m0(t),t.form===`kreis`||t.form===`oval`?0:i,6),o={kante:.0028,schritte:3};return e.dazu(`platte`,q(a,n-r,n,{...o,nur:`flaeche`})),e.dazu(`platte:kante`,q(a,n-r,n,{...o,nur:`rand`})),n-r}var b7=(e,t,n)=>[e,n,t],x7=(e,t,n=.022,r=.04)=>v0(e.map(([e,n])=>b7(e,n,t-r/2)),n,r,{geschlossen:!0,bogen:.03,schritte:3});function S7(e,t,n,r,i){let a=n*.86;e.dazu(`gestell`,w0((e,n)=>{let r=(n-.5)*a,i=Math.abs(2*n-1);return[t+(e-.5)*(.062-.012*i),.111-.014*i*i-.008*(2*e-1)**2,r]},6,18,.024,3));for(let n of[-1,1])e.gruppe(E0(.06,.081,n>0),t,0,n*(a/2-.035),n*14*i);e.dazu(`gestell`,q(d0(.036,.074,28),.111,r-.055,{kante:.001}).hin(t,0,0)),e.dazu(`gestell`,J(.05,.12,.107,.131,.012).hin(t,0,0));for(let n of[-.026,.026])e.dazu(`gestell`,q(l0([[-.05,0],[.05,0],[.028,.075],[-.028,.075]],.012),0,.006,{kante:.001}).um(`z`,90).um(`x`,90).hin(t+n+.003,r-.012,0));e.dazu(`stahl`,X(.009,-.036,.036,{n:14}).um(`z`,90).hin(t,r-.045,0)),e.dazu(`gestell`,J(.055,n*.72,r-.022,r-.001,.006).hin(t,0,0))}function C7(e){let t=new v7,n=y7(t,e),r=e.b/2-Math.min(.24,e.b*.16);S7(t,r,e.t,n,1),S7(t,-r,e.t,n,-1);let i=e.h>.9?.32:n-.16;return t.dazu(`gestell`,Y([[-r,i,0],[r,i,0]],.016,{n:16})),t.dazu(`gestell`,Y([[-r,n-.045,.03],[r,n-.045,.03]],.007,{n:10})),t.dazu(`schwarz`,J(.12,.045,n-.05,n-.036,.008).hin(r-.14,0,.045)),e.id===`tisch-beschreibbar`&&t.dazu(`notizen`,_0(e.b*.62,e.t*.62).um(`x`,-90).hin(-e.b*.1,e.h+8e-4,.02)),t.fertig()}function w7(e,t,n,r,i,a=0){t.forEach(([t,o],s)=>{let c=Math.hypot(t,o)||1,[l,u]=[t+t/c*a,o+o/c*a],d=i?.081:.006;e.dazu(`gestell`,Y([[l,d,u],[t,n-.002,o]],a?r*.72:r,{n:18,r2:r})),i?e.gruppe(E0(.06,.081,s%2==0),l,0,u,35+s*97):e.dazu(`schwarz`,X((a?r*.72:r)+.002,0,.016,{kante:.003,n:18}).hin(l,0,u))})}function T7(e,t,n=4){return e.form===`kreis`||e.form===`oval`?Array.from({length:n},(r,i)=>{let a=(i+.5)/n*2*Math.PI;return[(e.b/2-t)*Math.cos(a),(e.t/2-t)*Math.sin(a)]}):e.form===`halbkreis`?[[-e.b/2+t*1.7,-e.t/2+t],[e.b/2-t*1.7,-e.t/2+t],[e.b*.27,e.t*.24],[-e.b*.27,e.t*.24]]:m0(e,t)}function E7(e,t){let n=new v7,r=y7(n,e,e.h,.025,e.form===`rechteck`?.02:.03),i=t.r??.0175,a=T7(e,t.rand??.05);if(n.dazu(`gestell`,x7(a,r-.001)),t.eckig)for(let[e,t]of a)n.dazu(`gestell`,J(i*2,i*2,.006,r-.001,.004).hin(e,0,t)),n.dazu(`schwarz`,J(i*2+.003,i*2+.003,0,.014,.004).hin(e,0,t));else w7(n,a,r,i,t.rollen);return n.fertig()}function e9(e,t){let n=new v7,r=y7(n,e,e.h,.025,.02),i=e.h>.9?.03:.038,a=Math.min(e.b,e.t),o=.02;if(t===`kreuz`){o=.05;let e=a*.37;for(let t=0;t<4;t+=1){let r=t*90+45;n.dazu(`gestell`,w0((t,n)=>[(t-.5)*(.072-.022*n),.043-.018*n**1.5-.006*(2*t-1)**2,.02+n*e],6,10,.022,3).um(`y`,r));let[i,a]=[Math.sin(r*Math.PI/180)*(e-.015),Math.cos(r*Math.PI/180)*(e-.015)];n.dazu(`schwarz`,X(.017,0,.018,{kante:.004,n:16}).hin(i,0,a))}n.dazu(`gestell`,X(.062,.034,.062,{kante:.006,n:32}))}else if(t===`teller`){let e=a*.29;n.dazu(`gestell`,S0([[0,0],[e-.004,0],[e,.004],[e-.002,.012],[e*.5,.019],[.06,.026],[.045,.04],[i+.001,.055],[0,.055]],56))}else n.dazu(`gestell`,J(a*.6,a*.6,0,.012,.015,{kante:.003})),n.dazu(`gestell`,X(.05,.012,.026,{kante:.004,n:32}));n.dazu(`gestell`,X(i,o,r-.012,{kante:.001,n:32}));for(let e of[45,135])n.dazu(`gestell`,J(a*.62,.045,r-.018,r-.001,.004).um(`y`,e));return n.dazu(`gestell`,X(i+.022,r-.045,r-.014,{kante:.006,n:28})),n.fertig()}function t9(e){let t=new v7,n=y7(t,e),r=e.b<1,i=r?[0]:[-e.b/2+.26,e.b/2-.26];for(let a of i){t.dazu(`gestell`,J(.085,.062,.1,.62,.008).hin(a,0,0)),t.dazu(`gestell`,J(.07,.047,.6,n-.03,.006).hin(a,0,0)),t.dazu(`schwarz`,J(.088,.065,.612,.622,.006).hin(a,0,0));let i=r?[[-e.b/2+.06,0,.14],[e.b/2-.06,0,.14]]:[];if(r){t.dazu(`gestell`,J(.5,.05,.085,.115,.008));for(let[n]of i){t.dazu(`gestell`,J(.05,e.t*.88,.081,.105,.01).hin(n,0,0));for(let r of[-1,1])t.gruppe(E0(.06,.081,r>0),n,0,r*(e.t*.44-.035),r*20)}}else{t.dazu(`gestell`,w0((t,n)=>[a+(t-.5)*.075,.1-.012*(2*n-1)**2,(n-.5)*e.t*.88],4,14,.026,3));for(let n of[-1,1])t.gruppe(E0(.06,.081,n>0),a,0,n*(e.t*.44-.04),n*20+a*30)}t.dazu(`gestell`,J(.09,e.t*.76,n-.032,n-.001,.005).hin(a,0,0))}if(!r)for(let r of[-.09,.09])t.dazu(`gestell`,J(e.b-.52,.04,n-.042,n-.012,.004).hin(0,0,r));return t.dazu(`schwarz`,J(.12,.05,n-.022,n-.001,.006).hin(e.b/2-.2,0,e.t/2-.045)),t.dazu(`led-blau`,J(.022,.003,n-.016,n-.008,.001).hin(e.b/2-.2,0,e.t/2-.0195)),r||(t.dazu(`schwarz`,J(.28,.07,n-.045,n-.002,.008).hin(0,0,-e.t*.27)),t.dazu(`schwarz`,Y(x0([[.1,n-.03,-e.t*.27],[.28,n-.14,-e.t*.25],[i[1]-.06,n-.3,-.05],[i[1]-.05,.5,-.045],[i[1]-.05,.2,-.045]],6),.004,{n:7}))),t.fertig()}function n9(e){let t=new v7,n=y7(t,e,e.h,.045,.012),[r,i]=[e.b/2-.12,e.t/2-.1];iv((e,a)=>{t.dazu(`gestell`,J(.07,.07,.02,n-.001,.005).hin(e*r,0,a*i)),t.dazu(`gummi`,X(.032,0,.022,{kante:.005}).hin(e*r,0,a*i))});for(let e of[-1,1])t.dazu(`gestell`,J(2*r-.07,.035,n-.075,n-.002,.004).hin(0,0,e*i));for(let e of[-1,1])for(let a of[n-.04,.2])t.dazu(`gestell`,J(.035,2*i-.07,a-.035,a+.035,.004).hin(e*r,0,0));t.dazu(`platte`,J(2*r-.03,2*i-.02,.235,.257,.003)),[[-.15,.36,.2,`grau`],[.27,.36,.2,`petrol`],[.68,.32,.15,`grau`]].forEach(([e,n,r,i])=>{let[a,o]=[n,r],s=u0(a,.52,.03);t.dazu(i,q(s,.258,.258+o,{kante:.004,loecher:[u0(a-.012,.508,.026)]}).hin(e,0,0),J(a-.01,.51,.259,.265,.02).hin(e,0,0)),t.dazu(i,q(u0(a+.02,.54,.035),.258+o-.018,.258+o,{kante:.003,loecher:[u0(a-.012,.508,.026)]}).hin(e,0,0))});let[a,o]=[-r+.26,.42];t.dazu(`gestell`,J(o,2*i-.06,n-.36,n-.002,.004).hin(a,0,0));for(let[e,r]of[[0,.1],[1,.1],[2,.12]]){let s=n-.012-[0,.106,.212][e];for(let e of[1])t.dazu(`platte`,g0(o-.02,s-r,s,e*(i-.018),.016,.003).hin(a)),t.dazu(`stahl`,Y([[a-.08,s-r*.45,i-.018],[a-.08,s-r*.45,i+.008],[a+.08,s-r*.45,i+.008],[a+.08,s-r*.45,i-.018]],.005,{bogen:.01,n:10}))}return t.fertig()}function r9(e){let t=new v7,n=y7(t,e,e.h,.018,.035),[r,i]=[e.b/2-.035,e.t/2-.035],a=.0095;for(let e of[-1,1])t.dazu(`gestell`,Y([[e*r,.0135,i],[e*r,.0135,-i],[e*r,n-a,-i],[e*r,n-a,i*.8]],a,{bogen:.045,n:14,schritte:6}));t.dazu(`gestell`,Y([[-r,.0135,i],[r,.0135,i]],a,{n:14}),Y([[-r,n-a,i*.62],[r,n-a,i*.62]],a,{n:14}),Y([[-r,n-a,-i*.7],[r,n-a,-i*.7]],a,{n:14}));for(let e of[-1,1])for(let n of[-.8,.94])t.dazu(`schwarz`,J(.022,.03,0,.008,.004).hin(e*r,0,n*i));return t.fertig()}function i9(e){let t=new v7,n=l0(m0(e),.06,8);t.dazu(`platte`,q(n,e.h-.016,e.h,{kante:.003,schritte:3})),t.dazu(`platte:kante`,q(h0(n,.012),e.h-.036,e.h-.0155,{kante:.001,kanteUnten:.012}));let r=e.h-.036;for(let n of[-1,1]){let i=n*(e.b/2-.48),[a,o]=[e.t*.27,e.t*.39];t.dazu(`gestell`,v0([[i,.012,-o],[i,r-.012,-a],[i,r-.012,a],[i,.012,o]],.07,.02,{geschlossen:!0,bogen:.02,schritte:4}));for(let e of[-1,1])t.dazu(`schwarz`,J(.05,.03,0,.004,.006).hin(i,0,e*(o-.05)))}return t.dazu(`gestell`,J(e.b-.96,.08,r-.05,r-.012,.004)),t.dazu(`alu`,q(u0(.32,.12,.012),e.h-.004,e.h+.0022,{kante:.0012})),t.dazu(`schwarz`,J(.29,.004,e.h,e.h+.0027,.001).hin(0,0,.046)),t.fertig()}function a9(e){let t=new v7,n=y7(t,e,e.h,.028);for(let r of[-1,1]){let i=r*e.b*.24,a=e.t*.27;t.dazu(`gestell`,S0([[0,0],[a-.004,0],[a,.004],[a-.002,.012],[a*.5,.018],[.07,.025],[.05,.04],[.038,.06],[0,.06]],48).hin(i)),t.dazu(`gestell`,X(.038,.05,n-.01,{kante:.001,n:30}).hin(i)),t.dazu(`gestell`,J(.07,e.t*.66,n-.02,n-.001,.005).hin(i),J(e.b*.2,.05,n-.02,n-.001,.005).hin(i))}return t.fertig()}function o9(e){let t=new v7,n=e.form===`kreis`,r=y7(t,e,e.h,.022,.05),i=T7(e,n?e.b*.2:.12,n?3:4);if(w7(t,i,r-.012,.0135,!1,.055),n)t.dazu(`gestell`,X(e.b*.33,r-.012,r-.001,{kante:.003,n:48}));else for(let[e,n]of i)t.dazu(`gestell`,X(.035,r-.01,r-.001,{kante:.002,n:24}).hin(e,0,n));return t.fertig()}function s9(e){let t=new v7,n=y7(t,e,e.h,.032,.015),[r,i]=[e.b/2-.16,e.t/2-.05];for(let e of[-1,1]){for(let a of[-1,1])t.dazu(`gestell`,J(.04,.04,.004,n-.041,.004).hin(e*r,0,a*(i-.02)));t.dazu(`gestell`,J(.04,2*i,n-.041,n-.001,.004).hin(e*r),J(.04,2*i-.08,.004,.044,.004).hin(e*r));for(let n of[-.86,.86])t.dazu(`schwarz`,J(.034,.05,0,.005,.005).hin(e*r,0,n*i))}t.dazu(`gestell`,J(2*r-.04,.04,.235,.275,.005));for(let e of[-1,1])t.dazu(`gestell`,J(.036,2*i-.04,.237,.273,.005).hin(e*r));return t.dazu(`gestell`,J(2*r-.04,.04,n-.041,n-.001,.005)),t.fertig()}var c9={tisch:e=>{switch(e.id){case`tisch-klapp`:case`tisch-klapp-klein`:case`stehtisch-klapp`:case`tisch-beschreibbar`:return C7(e);case`tisch-rund`:return e9(e,`kreuz`);case`tisch-oval`:return a9(e);case`tisch-hoehe`:case`tisch-hoehe-einzel`:return t9(e);case`werkbank`:return n9(e);case`beistelltisch`:return r9(e);case`tisch-konferenz`:return i9(e);case`couchtisch`:case`tisch-niedrig`:return o9(e);case`stehtisch-lang`:return s9(e);case`tisch-bestand`:return E7(e,{rollen:!1,r:.0175,eckig:!0,rand:.03});case`tisch-quadrat`:return E7(e,{rollen:!1,r:.0175,rand:.035});case`tisch-sechseck`:return E7(e,{rollen:!1,r:.02,rand:.09});default:return E7(e,{rollen:!0,r:.0165,rand:e.form===`dreieck`?.075:.06})}},stehtisch:e=>e9(e,e.form===`kreis`?`teller`:`quadrat`)},l9=i({ausnahmen:()=>p9,materialien:()=>f9,rezepte:()=>x9}),{Sammler:u9}=s0,d9=e=>()=>new W({color:e,map:vv(`nadelvlies`,.6),roughness:1}),f9={"filz-salbei":d9(`#c3ceb8`),"filz-tanne":d9(`#7c9184`),bespannung:()=>new W({color:`#fffdf4`,map:vv(`stoff`,.2),roughness:1}),waben:()=>new W({color:`#d2b78c`,roughness:.95,side:2}),glaskante:()=>new Su({color:`#7fae9d`,roughness:.12,transparent:!0,opacity:.8})},p9={vorhang:`Die Schiene hängt an Stangen von der Decke, der Stoff selbst hält die Maße ein`},m9=(e,t,n)=>Math.max(t,Math.min(n,e)),h9=e=>Array.from({length:e},(e,t)=>t),g9=(e,t)=>{let n=Math.floor(e),r=(1-Math.cos((e-n)*Math.PI))/2;return 2*(av(n+t)*(1-r)+av(n+1+t)*r)-1};function _9(e,t,n){let r=new K,i=t.map(t=>e.map(e=>{let i=n(e,t);return r.ecke(i,[0,0,1],i[0],i[1])}));for(let n=0;n+1<t.length;n+=1)for(let t=0;t+1<e.length;t+=1)r.viereck(i[n][t],i[n][t+1],i[n+1][t+1],i[n+1][t]);return r.glatt(80)}function v9(e,t,n,r){let i=new K,a=h0(e,r),o=[a.map(([e,t])=>[e,t,n])];e.forEach((i,s)=>{let c=(s+1)%e.length,[l,u,d]=[e[c],a[s],a[c]];o.push([[i[0],i[1],t],[l[0],l[1],t],[l[0],l[1],n-r],[i[0],i[1],n-r]],[[i[0],i[1],n-r],[l[0],l[1],n-r],[d[0],d[1],n],[u[0],u[1],n]])});for(let e of o){let t=e.map(e=>i.ecke(e,[0,0,1],e[0],e[1]+e[2]));for(let e=1;e+1<t.length;e+=1)i.dreieck(t[0],t[e],t[e+1])}return i.glatt(5)}var y9=(e,t)=>m9(e.raumhoehe-e.h-2.15,.08,t);function b9(e,t,n,r,i){e.dazu(`stahl`,Y([[t,r,n],[t,i-.004,n]],.0014,{n:6})),e.dazu(`alu`,X(.014,i-.022,i,{kante:.002,n:18}).hin(t,0,n),X(.006,r-.002,r+.034,{kante:.002,n:14}).hin(t,0,n))}var x9={raumteiler:function(e){let t=new u9,[n,r,i,a]=[.108,.034,.09,.013],[o,s,c]=[e.b/2-a/2,n+a/2,e.h-a/2];t.dazu(`metall/schwarz`,v0([[o,s,0],[o,c,0],[-o,c,0],[-o,s,0]],r+.006,a,{geschlossen:!0,bogen:i,schritte:8,ecke:.003}));let l=e=>{let t=Math.max(0,i-Math.min(e-s,c-e));return o-(i-Math.sqrt(Math.max(0,i*i-t*t)))},u=Math.max(3,Math.round(e.b/.2)),d=2*o/u,f=[...h9(u).flatMap(e=>[0,.025,.08,.22,.5,.78,.92,.975].map(t=>-o+(e+t)*d)),o],p=[...[0,.004,.012,.026,.045,.07].map(e=>s+e),...h9(5).map(e=>s+.11+(c-s-.22)*e/4),...[.07,.045,.026,.012,.004,0].map(e=>c-e)],m=(e,t)=>{let n=Math.abs((e+o)/d%1*2-1),r=Math.min(t-s,c-t,l(t)-Math.abs(e));return .018*(1-n**2.4)*(1-Math.exp(-Math.max(0,r)/.025))-.005},h=_9(f,p,(e,t)=>[m9(e,-l(t),l(t)),t,r/2+m(e,t)]);t.dazu(`bezug`,h,h.kopie().um(`y`,180));for(let e of h9(u-1))for(let n of[-1,1]){let i=-o+(e+1)*d;t.dazu(`bezug:dunkel`,Y([[i,s,n*(r/2-.0045)],[i,c,n*(r/2-.0045)]],.0022,{n:4}))}let g=.05;for(let i of[-1,1]){let a=i*(e.b/2-Math.min(.24,e.b*.18)),o=g*1.35;t.dazu(`metall/schwarz`,q(u0(.056,e.t-.012,.024,6),o,.0765,{kante:.002}).hin(a,0,0));for(let s of[-1,1])t.dazu(`metall/schwarz`,g0(.056,.07150000000000001,n+.075,s>0?r/2+.0085:-r/2-.0035,.005,.01,.0012).hin(a,0,0)),t.dazu(`stahl`,X(.0065,0,.004,{kante:.0015,n:12}).um(`x`,s*90).hin(a,n+.052,s*(r/2+.0085))),t.gruppe(E0(g,o,s>0),a,0,s*(e.t/2-.04),24*i+60*s)}return t.fertig()},tischtrenner:function(e){let t=new u9,[n,r]=[Math.min(.022,e.t*.74),.008],[i,a]=[e.b/2,e.h-r],o=l0([[-i,-a/2],[i,-a/2],[i,a/2],[-i,a/2]],[.06,.06,.012,.012],8),s=e=>e.um(`x`,90).hin(0,r+a/2,0);t.dazu(`bezug`,s(q(o,-n/2,n/2,{kante:.005,schritte:3})));let c=u0(e.b-.044,a-.044,.025,6);for(let e of[-1,1])t.dazu(`bezug:dunkel`,s(Y(c.map(([t,r])=>[t,e*n/2,r]),.0011,{geschlossen:!0,n:4})));t.dazu(`bezug:dunkel`,s(Y(o.map(([e,t])=>[e*.9992,0,t*.998]),.003,{geschlossen:!0,n:6}))),t.dazu(`zettel`,_0(.42,.28,r+a*.55,n/2+.0012).hin(-e.b*.2,0,0));let l=Math.min(e.t+.017,.048);for(let r of[-1,1]){let a=r*(i-Math.min(.22,e.b*.17));t.dazu(`metall/schwarz`,J(.09,l,0,.006,.006).hin(a,0,0));for(let e of[-1,1])t.dazu(`metall/schwarz`,g0(.06,.003,.074,e>0?n/2+.0045:-n/2-5e-4,.004,.008,.001).hin(a,0,0));t.dazu(`stahl`,X(.011,0,.007,{kante:.0015,n:16}).um(`x`,90).hin(a,.045,n/2+.004))}return t.fertig()},vorhang:function(e){let t=new u9,n=Math.min(e.h,e.raumhoehe-.004),[r,i]=[n-.036,.0025],a=Math.max(6,Math.round(e.b/.142)),[o,s]=[e.b/2-.02,e.t/2-.004],c=2*o/a,l=(t,n)=>{let l=(1-n)**1.2,u=t*a,d=2*Math.PI*(u+(.07+.3*l)*g9(u*.62,40)),f=m9(.72+.16*l+(.1+.32*l)*g9(u*.9,7),.26,1),p=Math.cos(d);return[m9(-o+2*o*t+c*(.09*Math.sin(2*d)+l*.2*g9(u*.4+n,21)),-e.b/2+.003,e.b/2-.003),i+(r-i)*n,s*f*Math.sign(p)*Math.abs(p)**.85+.006*l*g9(u*.35,60)]};t.dazu(`bezug`,w0(l,a*10,9,.003,2));let u=.085/(r-i);t.dazu(`bezug`,w0((e,t)=>l(.001+e*.998,5e-4+t*u),a*10,1,.0062,2)),t.dazu(`bezug:dunkel`,Y(h9(a*10+1).map(e=>l(.001+.998*e/(a*10),u-.002)),.0037,{n:4})),t.dazu(`metall/schwarz`,J(e.b,.026,n-.02,n,.002));for(let e of h9(2*a+1))t.dazu(`weiss`,Y([[-o+e*o/a,r-.012,0],[-o+e*o/a,n-.018,0]],.004,{n:5}));let d=e.raumhoehe-n,f=Math.max(2,Math.round(e.b/1.1)+1);for(let r of h9(f)){let i=-e.b/2+.12+(e.b-.24)*r/(f-1);t.dazu(`metall/schwarz`,J(.05,.032,n-.014,n+Math.min(.004,d),.002).hin(i,0,0)),d>.02&&t.dazu(`metall/schwarz`,X(.005,n,e.raumhoehe-.002,{kante:5e-4,n:10}).hin(i,0,0),X(.024,e.raumhoehe-.007,e.raumhoehe,{kante:.002,n:20}).hin(i,0,0))}return t.fertig()},paravent:function(e){let t=new u9,[n,r]=[.024,.042],i=Math.max(3,Math.round(e.b/.62)),a=(e.b-.012)/i,o=Math.atan((e.t-n*1.25)/a),s=n/2*Math.tan(o)+8e-4,c=a/Math.cos(o)-2*s,[l,u]=[.1,e.h-.03];for(let s of h9(i)){let i=new u9,d=c/2;for(let t of[-1,1])i.dazu(`rahmen`,g0(r,.004,e.h,n/2,n,.004,.0025).quer().hin(t*(d-r/2),0,0)),i.dazu(`gummi`,X(.009,0,.005,{n:12}).hin(t*(d-r/2),0,0));for(let[e,t]of[[l,l+r],[u-r,u]])i.dazu(`rahmen`,g0(c-2*r+.002,e,t,n/2-.002,n-.004,.003,.0015));let f=c-2*r-.006,p=Math.round(f/.04),[m,h]=[l+r+.012,u-r-.012];i.dazu(`bezug`,w0((e,t)=>{let n=e*p,r=Math.sin(Math.PI*t),i=2*Math.PI*(n+.22*g9(n*.8+.7*r,s*31));return[(e-.5)*f*(1-.012*r),m+t*(h-m),(.0046-.0028*r)*(1+.8*g9(n*.7,s*17+5))*Math.sin(i)]},p*6,5,.0018,2));for(let e of[m+.012,h-.012])i.dazu(`messing`,Y([[-f/2-.004,e,0],[f/2+.004,e,0]],.0045,{n:8}));let g=s%2?-1:1;t.gruppe(Object.fromEntries([`rahmen`,`gummi`,`bezug`,`messing`].map(e=>[e,i.netz(e).um(`y`,g*o*180/Math.PI)])),-e.b/2+.006+(s+.5)*a,0,0)}for(let r of h9(i-1)){let i=-e.b/2+.006+(r+1)*a,s=r%2?-1:1,c=-s*(a/2*Math.tan(o))+s*(n/2/Math.cos(o)+.001);for(let n of[.22,e.h/2,e.h-.22]){t.dazu(`messing`,X(.0045,n-.032,n+.032,{kante:.001,n:12}).hin(i,0,c));for(let e of[-1,1])t.dazu(`messing`,g0(.022,-.03,.03,.0012,.0016,.002,4e-4).hin(e*.0125,0,0).um(`y`,s>0?e*-(o*180)/Math.PI:180+o*180*e/Math.PI).hin(i,n,c))}}return t.fertig()},wabenwand:function(e){let t=new u9,n=new K,r=Math.min(.13,e.t*.45),[i,a]=[4,.4],o=2*Math.round(e.b/.05),s=(e.t-r)/2-.004,c=e.b-.03,l=(e,t)=>{let n=e=>s*Math.sin(2*Math.PI*(e*1.6+.08))*(.86+.14*Math.sin(e*5)),i=(n(e+.001)-n(e-.001))/(.002*c),a=Math.hypot(1,i);return[(e-.5)*c-i/a*t*r,n(e)+t*r/a]},u=e=>{let t=e/o;return t+.012*Math.sin(t*19)+.005*Math.sin(t*47+1)},d=[u(0),u(o)];for(let t of h9(o)){let[r,o]=[u(t+.5),u(t+1)-u(t)],s=h9(i).flatMap(e=>[0,a].map(n=>l((r+((t+e)%2?-.5:.5)*o-d[0])/(d[1]-d[0]),(e+n)/(i-1+a)-.5)));for(let t=0;t+1<s.length;t+=1){let[[r,i],[a,o]]=[s[t],s[t+1]],c=Math.hypot(a-r,o-i),l=[-(o-i)/c,0,(a-r)/c];n.viereck(n.ecke([r,0,i],l,0,0),n.ecke([a,0,o],l,c,0),n.ecke([a,e.h,o],l,c,e.h),n.ecke([r,e.h,i],l,0,e.h))}}t.dazu(`waben`,n);for(let n of[0,1]){let[i,a]=[l(n,-.5),l(n,.5)];t.dazu(`waben:dunkel`,J(.012,r+.004,0,e.h,.004).um(`y`,Math.atan2(a[0]-i[0],a[1]-i[1])*180/Math.PI).hin((i[0]+a[0])/2+(n?.006:-.006),0,(i[1]+a[1])/2))}return t.fertig()},glaswand:function(e){let t=new u9,[n,r,i,a]=[.042,.045,.01,.006];for(let a of[0,e.h-n])t.dazu(`alu`,J(e.b,r,a,a+n,.002)),t.dazu(`gummi`,J(e.b-.002,i+.008,a?a-.002:n-.001,a?a+.001:n+.002,.001));let[o,s]=[n-.004,e.h-n+.004],c=(e.b-a)/2;for(let e of[-1,1]){let n=e*(a/2+c/2);t.dazu(`glas`,g0(c-.004,o,s,i/2,i,.001,6e-4).hin(n,0,0));for(let e of[-1,1])t.dazu(`glaskante`,J(.002,i,o,s,8e-4).hin(n+e*(c/2-.001),0,0))}let[l,u]=[.07,.05],d=Math.floor((e.b-.06)/(l+u));for(let e of[.98,1.52])for(let n of h9(d))t.dazu(`milchglas`,_0(l,.036,e,i/2+6e-4).hin((n-(d-1)/2)*(l+u),0,0));for(let r of[n,e.h-n-.05])t.dazu(`alu`,J(.15,i+.018,r,r+.05,.003).hin(e.b/2-.078,0,0));let[f,p,m]=[a/2+.07,.85,1.25];for(let n of[-1,1]){let r=n*(e.t/2-.011);t.dazu(`stahl`,X(.011,p,m,{kante:.002,n:18}).hin(f,0,r));for(let e of[p+.05,m-.05])t.dazu(`stahl`,Y([[f,e,n*i*.5],[f,e,r]],.007,{n:12}),X(.013,0,.004,{kante:.001,n:16}).um(`x`,n*90).hin(f,e,n*i*.5))}return t.fertig()},akustikwand:function(e){let t=new u9,[n,r]=[-e.t/2,e.uk];t.dazu(`filz-tanne:dunkel`,g0(e.b-.012,r+.006,r+e.h-.006,n+.01,.01,.002,.001));let[i,a]=[Math.max(1,Math.round(e.b/.4)),Math.max(1,Math.round(e.h/.4))],[o,s]=[e.b/i/2,e.h/a/2];for(let c of h9(2*i+1))for(let i of h9(2*a+1)){if((c+i)%2==0)continue;let[a,l]=[-e.b/2+c*o,r+i*s],u=[[0,-s],[o,0],[0,s],[-o,0]].map(([e,t])=>[a+e,l+t]),d=u.map(([t,n])=>t>-e.b/2-1e-6&&t<e.b/2+1e-6&&n>r-1e-6&&n<r+e.h+1e-6),f=d.every(Boolean)?u:u.filter((e,t)=>d[t]);if(f.length<3)continue;let p=av(c*13+i*7+3),m=e.t*(i%2?1:.8)-(p>.72?.008:0);t.dazu(i%2?`filz-salbei`:`filz-tanne`,v9(h0(f,.0012),n+.008,n+m,.012))}return t.fertig()},akustiksegel:function(e){let t=new u9,n=e.raumhoehe-y9(e,.36),r=n-e.h,[i,a]=[e.b/2,e.t/2];t.dazu(`metall/weiss`,q(u0(e.b,e.t,.03,6),r+.004,n-.004,{kante:.002,loecher:[u0(e.b-.02,e.t-.02,.022,6)]})),t.dazu(`bespannung`,T0(e.b-.026,e.t-.026,r,n,{ecke:.02,kante:.012,bauch:0,bauchUnten:0}));let o=Math.max(2,Math.round(e.t/.2));for(let n of h9(o-1))t.dazu(`bespannung:dunkel`,J(e.b-.06,.004,r-4e-4,r+.002,8e-4).hin(0,0,-a+(n+1)*e.t/o));return iv((r,o)=>b9(t,r*(i-.3),o*(a-.18),n,e.raumhoehe)),t.fertig()},baffel:function(e){let t=new u9,n=e.raumhoehe-y9(e,.42),r=n-e.h,i=.034,a=Math.max(2,Math.round(e.t/.13)+1),o=t=>(t/(a-1)-.5)*(e.t-i);for(let s of h9(a))t.dazu(s%2?`filz-tanne`:`filz-salbei`,g0(e.b,r,n,o(s)+i/2,i,.028,.004));for(let r of[-1,1]){let i=r*(e.b/2-.2);t.dazu(`alu`,J(.02,e.t-.004,n+.004,n+.02,.002).hin(i,0,0));for(let e of h9(a))t.dazu(`alu`,X(.006,n-.002,n+.006,{kante:5e-4,n:10}).hin(i,0,o(e)));for(let r of[-1,1])b9(t,i,r*(e.t/2-.03),n+.018,e.raumhoehe)}return t.fertig()},stoffhimmel:function(e){let t=new u9,[n,r]=[Math.max(2,Math.round(+e.b)),Math.max(1,Math.round(+e.t))],[i,a]=[e.b/2-.02,e.t/2-.02],o=e.raumhoehe-.045,s=(t,s)=>{let[c,l]=[t*n,s*r],[u,d]=[c-Math.floor(Math.min(c,n-1e-6)),l-Math.floor(Math.min(l,r-1e-6))],[f,p]=[4*u*(1-u),4*d*(1-d)],m=Math.exp(-Math.hypot(Math.min(u,1-u),Math.min(d,1-d))/.22),h=Math.atan2(Math.min(d,1-d),Math.min(u,1-u)+1e-4),g=m*Math.min(1,Math.hypot(Math.min(u,1-u),Math.min(d,1-d))/.06)*.02*Math.cos(h*9)+.0035*Math.sin(c*9+2*g9(l*1.3,5))*p,_=e.h*(1.25*f*(.8+.2*p)+.35*p*(1-f))*(1+.08*g9(c*.9,3));return[-i+2*i*t-Math.sin(2*Math.PI*u)*.006,o-_+g,a-2*a*s]};t.dazu(`bezug`,w0(s,n*16,r*12,.003,2));for(let i of h9(n+1))for(let a of h9(r+1)){let[o,c,l]=s(i/n,a/r);t.dazu(`messing`,Y(f0(.026,14).map(([e,t])=>[o+e,c+.002,l+t]),.0022,{geschlossen:!0,n:6})),t.dazu(`stahl`,Y(x0([[o,e.raumhoehe-.004,l],[o,c+.02,l],[o+.008,c+.004,l],[o+.014,c+.012,l]],4),.0022,{n:6}),X(.014,e.raumhoehe-.006,e.raumhoehe,{kante:.002,n:16}).hin(o,0,l))}return t.fertig()}};function S9(e,t){let n=new rv,r=(t.umriss_cm&&t.umriss_cm.length>=3?t.umriss_cm.map(([n,r])=>[n/t.masse_cm.b*e.b,r/t.masse_cm.t*e.t]):null)??m0(e),i=t.montage===`wand`?e.uk:t.montage===`decke`?e.raumhoehe-e.h:0,a=Object.keys(t.teile??{})[0]??(`farbe`in t&&t.farbe?`farbe/${t.farbe}`:`kunststoff/sand`),o=l0(r,t.form===`kreis`||t.form===`oval`?0:Math.min(.03,e.b/6,e.t/6),6),s=i===0&&e.h>.12?.02:0;return s&&n.dazu(`schwarz`,q(h0(o,Math.min(.03,e.b/8,e.t/8)),0,s+.004)),n.dazu(a,q(o,i+s,i+e.h,{kante:Math.min(.012,e.h/4),schritte:4})),n.fertig()}var C9={};for(let e of Object.values([py,s2,_4,l3,_b,sx,o5,_5,_7,l9]))Object.assign(C9,e.rezepte),e.materialien&&ay(e.materialien);function w9(e,t,n){let r=e=>e/100;return{id:e.id,form:e.form,b:r(t.b??e.masse_cm.b),t:r(t.t??e.masse_cm.t),h:r(t.h??e.masse_cm.h),...e.b2_cm?{b2:r(e.b2_cm)*((t.b??e.masse_cm.b)/e.masse_cm.b)}:{},...e.schenkel_cm?{schenkel:r(e.schenkel_cm)}:{},uk:r(e.masse_cm.uk??(e.montage===`wand`?90:0)),raumhoehe:r(n),plaetze:e.plaetze}}var T9=(e,t,n)=>[e.id,t.b??e.masse_cm.b,t.t??e.masse_cm.t,t.h??e.masse_cm.h,e.montage===`decke`||/decke|schaukel|vorhang/.test(e.id)?n:``].join(`|`);function E9(e,t,n){return`${T9(e,t,n)}|${JSON.stringify(t.materialien??``)}`}var eS=new Map,tS=new Map,nS=400;function rS(e,t,n){let r=T9(e,t,n)+(e.umriss_cm?JSON.stringify(e.umriss_cm):``),i=eS.get(r);if(!i){let a=w9(e,t,n),o=C9[e.id]??(e.rezept?C9[e.rezept]:void 0);try{i=o?o(a):S9(a,e)}catch(t){console.warn(`Modell`,e.id,t),i=S9(a,e)}eS.size>nS&&eS.clear(),eS.set(r,i)}return i}function iS(e,t,n){let r=E9(e,t,n)+(`farbe`in e?`${e.farbe}${JSON.stringify(e.umriss_cm??``)}`:``),i=tS.get(r);if(!i){let o=a(t,e);i=rS(e,t,n).map(({rolle:e,geometrie:t})=>({rolle:e,geometrie:t,material:ly(e,o)})),tS.size>nS&&tS.clear(),tS.set(r,i)}return i}var aS=`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;function oS(){return new bu({depthTest:!1,depthWrite:!1,uniforms:{uBild:{value:null},uSchritt:{value:new B}},vertexShader:aS,fragmentShader:`
varying vec2 vUv; uniform sampler2D uBild; uniform vec2 uSchritt;
void main() {
  vec4 s = vec4(0.0);
  for (int i = 0; i < 4; i++) { vec4 c = textureLod(uBild, vUv + (vec2(float(i & 1), float(i >> 1)) - 0.5) * 2.0 * uSchritt, 0.0); s += vec4(min(c.rgb, vec3(10.0)), c.a); }
  gl_FragColor = s * 0.25;
}`})}function sS(){return new bu({depthTest:!1,depthWrite:!1,uniforms:{uBild:{value:null},uSchein:{value:null},uScheinMass:{value:new B(1,1)},uMaske:{value:null},uMass:{value:new B(1,1)},uRahmenbreite:{value:0},uAkzent:{value:new U(`#2f8f68`).convertLinearToSRGB()},uGrundton:{value:new V(.925,.935,.915)},uKorn:{value:0},uBelichtung:{value:new V(1.04,1,.935)},uKontrast:{value:1.2},uSchwarz:{value:.05},uSaettigung:{value:1.2}},vertexShader:aS,fragmentShader:`
varying vec2 vUv;
uniform sampler2D uBild, uSchein, uMaske; uniform vec2 uScheinMass, uMass; uniform float uRahmenbreite, uKorn, uKontrast, uSchwarz, uSaettigung; uniform vec3 uAkzent, uGrundton, uBelichtung;
vec4 glatt(sampler2D t, vec2 uv, float lod, vec2 mass) { // B-Spline, damit die groben Stufen nicht zu sehen sind
  vec2 m = max(floor(mass / exp2(lod)), vec2(1.0)); vec2 p = uv * m - 0.5; vec2 i = floor(p); vec2 f = p - i;
  vec2 w0 = (1.0 - f) * (1.0 - f) * (1.0 - f) / 6.0; vec2 w1 = (4.0 - 6.0 * f * f + 3.0 * f * f * f) / 6.0; vec2 w3 = f * f * f / 6.0; vec2 w2 = 1.0 - w0 - w1 - w3;
  vec2 g0 = w0 + w1; vec2 g1 = w2 + w3; vec2 a = (i - 0.5 + w1 / g0) / m; vec2 b = (i + 1.5 + w3 / g1) / m;
  return g0.y * (g0.x * textureLod(t, a, lod) + g1.x * textureLod(t, vec2(b.x, a.y), lod)) + g1.y * (g0.x * textureLod(t, vec2(a.x, b.y), lod) + g1.x * textureLod(t, b, lod));
}
vec3 agx(vec3 c) {
  const mat3 ein = mat3(0.842479062253094, 0.0423282422610123, 0.0423756549057051, 0.0784335999999992, 0.878468636469772, 0.0784336, 0.0792237451477643, 0.0791661274605434, 0.879142973793104);
  const mat3 aus = mat3(1.19687900512017, -0.0528968517574562, -0.0529716355144438, -0.0980208811401368, 1.15190312990417, -0.0980434501171241, -0.0990297440797205, -0.0989611768448433, 1.15107367264116);
  vec3 x = ein * max(c, vec3(0.0));
  x = clamp((log2(max(x, vec3(1e-10))) + 12.47393) / 16.500, 0.0, 1.0);
  vec3 x2 = x * x; vec3 x4 = x2 * x2;
  x = 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232;
  // AgX lässt Schwarz grau stehen. Fotos aus dem Handy haben echtes Schwarz und mehr Kraft in der Mitte
  x = max(x - uSchwarz, vec3(0.0)) / (1.0 - uSchwarz);
  x = 0.46 * pow(x / 0.46, vec3(uKontrast));
  float g = dot(x, vec3(0.2126, 0.7152, 0.0722));
  x = g + (x - g) * uSaettigung;
  return clamp(aus * x, 0.0, 1.0);
}
float korn(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233)) + uKorn) * 43758.5453); }
void main() {
  vec4 b = texture(uBild, vUv);
  vec3 c = b.rgb / max(b.a, 1e-3);
  // Streulicht im Objektiv
  vec3 s = vec3(0.0); float w = 0.0;
  for (int i = 0; i < 5; i++) { float g = 1.0 / (1.0 + float(i) * 0.55); vec4 q = glatt(uSchein, vUv, float(i) + 1.0, uScheinMass); s += g * q.rgb; w += g; }
  c = mix(c, s / w, 0.03);
  vec2 v = (vUv - 0.5) * vec2(1.0, uMass.y / uMass.x);
  c *= 1.0 - 0.22 * dot(v, v);
  vec3 bild = agx(c * uBelichtung);
  bild = mix(uGrundton * (1.0 - 0.05 * (1.0 - vUv.y)), bild, clamp(b.a, 0.0, 1.0));
  if (uRahmenbreite > 0.0) {
    float m = texture(uMaske, vUv).r; float rand = 0.0; float weich = 0.0;
    for (int i = 0; i < 12; i++) { float a = float(i) * 0.5235988; vec2 d = vec2(cos(a), sin(a)) / uMass; rand = max(rand, texture(uMaske, vUv + d * uRahmenbreite).r); weich = max(weich, texture(uMaske, vUv + d * uRahmenbreite * 1.9).r); }
    bild = mix(bild, vec3(1.0), 0.75 * clamp(weich - m, 0.0, 1.0));
    bild = mix(bild, uAkzent, clamp(rand - m, 0.0, 1.0));
  }
  bild += (korn(gl_FragCoord.xy) + korn(gl_FragCoord.xy + 91.7) - 1.0) * (0.9 / 255.0 + 0.0065 * (1.0 - abs(bild - 0.45)));
  gl_FragColor = vec4(bild, 1.0);
}`})}var cS=.3,lS=.16,uS=.01,dS=(e,t,n)=>Math.max(t,Math.min(n,e));function fS(e){let t=/^#?([\da-f]{6})$/i.exec(e.trim())?.[1]??`c9cbc8`;return[0,2,4].map(e=>{let n=Number.parseInt(t.slice(e,e+2),16)/255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4})}function pS(e,t,r){return n(t,r,e.ecken)}function mS(e,t,n,r){let i=[t,n];for(let t=0;t<4;t+=1){pS(e,i[0],i[1])||(i=hS(e,i));let t=!1;for(let n of e.waende){let[e,a]=[i[0]-n.a[0],i[1]-n.a[1]],o=e*n.entlang[0]+a*n.entlang[1];if(o<-r||o>n.laenge+r)continue;let s=e*n.innen[0]+a*n.innen[1];s>-.5&&s<r-1e-6&&(i=[i[0]+n.innen[0]*(r-s),i[1]+n.innen[1]*(r-s)],t=!0)}if(!t)break}return pS(e,i[0],i[1])?i:[...e.mitte]}function hS(e,[t,n]){let r=e.mitte,i=1/0;for(let a of e.waende){let e=dS((t-a.a[0])*a.entlang[0]+(n-a.a[1])*a.entlang[1],.01,a.laenge-.01),o=[a.a[0]+a.entlang[0]*e+a.innen[0]*.01,a.a[1]+a.entlang[1]*e+a.innen[1]*.01],s=Math.hypot(o[0]-t,o[1]-n);s<i&&(i=s,r=o)}return r}var gS=(e,t,n)=>(t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0]);function _S(e,t,n,r,i){for(let{a,b:o}of e.sperren)if(!(((o[0]-a[0])*(n-a[1])-(o[1]-a[1])*(t-a[0]))*((o[0]-a[0])*(i-a[1])-(o[1]-a[1])*(r-a[0]))>=0)&&((r-t)*(a[1]-n)-(i-n)*(a[0]-t))*((r-t)*(o[1]-n)-(i-n)*(o[0]-t))<0)return!1;return!0}function vS(t){let r=t.ecken_cm.map(([e,t])=>[e*uS,t*uS]),i=Math.max(1.8,t.hoehe_cm*uS),a=e(t).map(e=>({nr:e.nr,a:[e.a[0]*uS,e.a[1]*uS],b:[e.b[0]*uS,e.b[1]*uS],laenge:e.laenge*uS,entlang:[...e.entlang],innen:[...e.innen],loecher:[]}));for(let e of t.oeffnungen){let t=a[e.wand];if(!t)continue;let n=dS(e.abstand_cm*uS,.02,t.laenge-.12),r=dS((e.abstand_cm+e.breite_cm)*uS,n+.1,t.laenge-.02),o=e.typ===`fenster`?dS((e.bruestung_cm??90)*uS,.02,i-.3):0,s=dS(o+e.hoehe_cm*uS,o+.2,i-.03);t.loecher.push({id:e.id,art:e.typ,von:n,bis:r,unten:o,oben:s,anschlag:e.anschlag??`links`,nachInnen:e.oeffnet===`innen`,fluchtweg:!!e.fluchtweg})}for(let e of a)e.loecher.sort((e,t)=>e.von-t.von),e.loecher=e.loecher.filter((e,t,n)=>{let r=n[t-1];return r&&e.von<r.bis+.02&&(e.von=r.bis+.02),e.bis-e.von>.08});let s=r.map(e=>e[0]),c=r.map(e=>e[1]),l={x1:Math.min(...s),x2:Math.max(...s),z1:Math.min(...c),z2:Math.max(...c)},u=r.length,d=r.map((e,t)=>gS(r[(t+u-1)%u],e,r[(t+1)%u])<-1e-6),f=a.filter((e,t)=>d[t]||d[(t+1)%u]).map(({a:e,b:t})=>({a:e,b:t})),p=0,m=0,h=0;for(let e=0;e<u;e+=1){let[t,n]=[r[e],r[(e+1)%u]],i=t[0]*n[1]-n[0]*t[1];p+=i,m+=(t[0]+n[0])*i,h+=(t[1]+n[1])*i}let g=[m/(3*p),h/(3*p)];n(g[0],g[1],r)||(g=[r[0][0]+a[0].entlang[0]*.5+a[0].innen[0]*.5,r[0][1]+a[0].entlang[1]*.5+a[0].innen[1]*.5]);let _=[],v=[];for(let e of t.festes)if(e.x!==void 0&&e.y!==void 0){let t=(e.breite_cm??40)*uS;v.push({id:e.id,typ:e.typ,x:e.x*uS,z:e.y*uS,b:t,t:(e.tiefe_cm??e.breite_cm??40)*uS,h:(e.hoehe_cm??0)*uS})}else if(e.wand!==void 0&&e.abstand_cm!==void 0&&a[e.wand]){let t=a[e.wand],n=e.typ===`steckdose`||e.typ===`lichtschalter`,r=(e.breite_cm??(n?8.1:100))*uS,o=dS(e.abstand_cm*uS,0,Math.max(0,t.laenge-r)),s=(e.hoehe_cm??(n?8.1:60))*uS,c=dS((e.uk_cm??(e.typ===`steckdose`?26:e.typ===`lichtschalter`?101:10))*uS,0,Math.max(0,i-.05));_.push({id:e.id,typ:e.typ,wand:e.wand,von:o,bis:Math.min(t.laenge,o+r),unten:c,oben:Math.min(i-.02,c+s),tiefe:(e.tiefe_cm??(n?1.2:12))*uS})}let y={ecken:r,hoehe:i,waende:a,rahmen:l,flaeche:Math.abs(p)/2,konvex:f.length===0,sperren:f,mitte:g,wandteile:_,standteile:v,boden:t.oberflaechen?.boden??`linoleum-grau`,wand:t.oberflaechen?.waende??`weiss`},b={boden:fS(o(`boden`,y.boden)?.farbe??`#9A9C98`),wand:fS(o(`wand`,y.wand)?.farbe??`#F4F3EF`)};return{...y,farben:b,...bS(y)}}function yS(e){let t=e=>e.loecher.reduce((e,t)=>e+(t.art===`fenster`?(t.bis-t.von)*(t.oben-t.unten):0),0);return[...e].sort((e,n)=>t(n)-t(e)||n.laenge-e.laenge)[0]}function bS(e){let[t,r]=yS(e.waende).entlang,[i,a]=[-r,t],o=e.rahmen,[s,c]=[(o.x1+o.x2)/2,(o.z1+o.z2)/2],l=e.ecken.map(([e,n])=>(e-s)*t+(n-c)*r),u=e.ecken.map(([e,t])=>(e-s)*i+(t-c)*a),[d,f,p,m]=[Math.min(...l),Math.max(...l),Math.min(...u),Math.max(...u)],[h,g]=[1.25,.625],_=h-.012,v=g/2-.006,y=(e,n)=>[s+t*e+i*n,c+r*e+a*n],b=(e,t,n,r)=>{let i=Math.max(1,Math.round((t-e)/n)),a=Math.max(r,Math.round((t-e)/i/r)*r);return Array.from({length:i},(n,r)=>(e+t)/2+(r-(i-1)/2)*a)},x=b(d,f,2.6,h),S=b(p,m,2.75,g),C=(o,s)=>{let c=.14;for(let[t,r]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,0]]){let[i,a]=y(o+t*(_/2+c),s+r*(v/2+c));if(!n(i,a,e.ecken))return!1}return e.standteile.every(e=>{let[n,c]=y(o,s),l=e.typ===`beamer`?.3:Math.max(e.b,e.t)/2+.05;return Math.max(Math.abs((e.x-n)*t+(e.z-c)*r)-_/2,Math.abs((e.x-n)*i+(e.z-c)*a)-v/2)>l})},w=[];for(let e of x)for(let n of S){let i=[[0,0],[0,1],[0,-1],[1,0],[-1,0]].map(([t,r])=>[e+t*h,n+r*g]).find(([e,t])=>C(e,t));if(!i)continue;let[a,o]=y(i[0],i[1]);w.some(e=>Math.hypot(e.x-a,e.z-o)<.62)||w.push({x:a,z:o,entlang:[t,r],laenge:_,breite:v})}return w.length===0&&w.push({x:e.mitte[0],z:e.mitte[1],entlang:[t,r],laenge:Math.min(_,(f-d)*.5),breite:Math.min(v,(m-p)*.3)}),{raster:{mitte:y(x[0]-h/2,S[0]-g/4),entlang:[t,r],platte:[h,g]},leuchten:w}}function xS(e,t){let{x1:n,x2:r,z1:i,z2:a}=e.rahmen,o=(e,t)=>Math.max(3,Math.ceil(e/t)+1),[s,c]=[r-n,a-i],l={x:1,y:1,b:o(s,t.boden),h:o(c,t.boden)},u={x:l.b+3,y:1,b:o(s,t.decke),h:o(c,t.decke)},d=o(e.hoehe,t.wand),f=Math.max(u.x+u.b+1,...e.waende.map(e=>o(e.laenge,t.wand)+2)),p=1,m=Math.max(l.h,u.h)+3,h=e.waende.map(e=>{let n=o(e.laenge,t.wand);p+n+1>f&&(p=1,m+=d+2);let r={x:p,y:m,b:n,h:d};return p+=n+2,r});return{breite:f,hoehe:m+d+1,boden:l,decke:u,waende:h}}function SS(e,t,n,r){return[(t.x+.5)/e.breite,(t.y+.5)/e.hoehe,(t.b-1)/n/e.breite,(t.h-1)/r/e.hoehe]}function CS(e,t){for(let n of[e.boden,e.decke,...e.waende]){let r=(n,r,i,a)=>{let[o,s]=[(r*e.breite+n)*4,(a*e.breite+i)*4];for(let e=0;e<4;e+=1)t[o+e]=t[s+e]};for(let e=0;e<n.h;e+=1)r(n.x-1,n.y+e,n.x,n.y+e),r(n.x+n.b,n.y+e,n.x+n.b-1,n.y+e);for(let e=-1;e<=n.b;e+=1)r(n.x+e,n.y-1,n.x+e,n.y),r(n.x+e,n.y+n.h,n.x+e,n.y+n.h-1)}}var wS=e=>e+2,TS=e=>e+64,ES=class{teile=new Map;dazu(e,t,n,r=!1,i){let a=`${e}|${r}`,o=this.teile.get(a);o||(o={netz:new K,gruppe:[],hell:[],wirft:r,stoff:e},this.teile.set(a,o));for(let e=0;e<n.anzahl;e+=1)o.gruppe.push(t),o.hell.push(i?.[e]??0);o.netz.dazu(n)}fertig(){return[...this.teile.values()].filter(e=>e.netz.i.length).map(({stoff:e,netz:t,gruppe:n,hell:r,wirft:i})=>{let a=t.geometrie();return a.setAttribute(`gruppe`,new uo(new Float32Array(n),1)),r.some(e=>e>0)&&a.setAttribute(`hell`,new uo(new Float32Array(r),1)),{stoff:e,geometrie:a,wirft:i}})}},eC=(e,t)=>t.um(`y`,Math.atan2(-e.entlang[1],e.entlang[0])*180/Math.PI).hin(e.a[0],0,e.a[1]),Q=(e,t,n,r,i,a,o=.003)=>{let s=Math.min(t-e,r-n,a-i)/2.2,c=Math.max(6e-4,Math.min(o,s));return J(t-e,a-i,n,r,c,{kante:c,schritte:1}).hin((e+t)/2,0,(i+a)/2)};function tC(e,t,n,r){let i=t.map((t,i)=>e.ecke([t[0],t[1],t[2]],[n[0],n[1],n[2]],r[i][0],r[i][1]));e.viereck(i[0],i[1],i[2],i[3])}function nC(e,t,n){let r=new K,i=0;for(let a=0;a+1<n.length;a+=1){let[[o,s],[c,l]]=[n[a],n[a+1]],u=Math.hypot(c-o,l-s)||1,d=[0,-(c-o)/u,(l-s)/u];tC(r,[[e,s,o],[t,s,o],[t,l,c],[e,l,c]],d,[[e,i],[t,i],[t,i+u],[e,i+u]]),i+=u}return r}function rC(e,t,n,r,i,a,o,s){let c=[...e,...t.flat()],l=s.p.length/3;for(let[e,t]of c)s.p.push(...n(e,t)),s.n.push(...r),s.u.push(...i(e,t)),s.licht.push(a.licht[0]+e*a.licht[2],a.licht[1]+t*a.licht[3]),s.fein.push(a.fein[0]+e*a.fein[2],a.fein[1]+t*a.fein[3]),s.gruppe.push(o);for(let[n,i,a]of cu.triangulateShape(e.map(([e,t])=>new B(e,t)),t.map(e=>e.map(([e,t])=>new B(e,t))))){let[e,t,o]=[n,i,a].map(e=>s.p.slice((l+e)*3,(l+e)*3+3)),c=(t[1]-e[1])*(o[2]-e[2])-(t[2]-e[2])*(o[1]-e[1]),u=(t[2]-e[2])*(o[0]-e[0])-(t[0]-e[0])*(o[2]-e[2]),d=(t[0]-e[0])*(o[1]-e[1])-(t[1]-e[1])*(o[0]-e[0]);c*r[0]+u*r[1]+d*r[2]>=0?s.i.push(l+n,l+i,l+a):s.i.push(l+n,l+a,l+i)}}var iC=()=>({p:[],n:[],u:[],licht:[],fein:[],gruppe:[],i:[]});function aC(e){let t=new K;t.p=e.p,t.n=e.n,t.u=e.u,t.i=e.i;let n=t.geometrie();return n.setAttribute(`licht`,new uo(new Float32Array(e.licht),2)),n.setAttribute(`fein`,new uo(new Float32Array(e.fein),2)),n.setAttribute(`gruppe`,new uo(new Float32Array(e.gruppe),1)),n}function oC(e,t){let n=[[0,0]];for(let t of e.loecher)t.unten<=0&&n.push([t.von,0],[t.von,t.oben],[t.bis,t.oben],[t.bis,0]);return n.push([e.laenge,0],[e.laenge,t],[0,t]),n}var sC=e=>[[e.von,e.unten],[e.von,e.oben],[e.bis,e.oben],[e.bis,e.unten]];function cC(e){let[t,n]=e.entlang;return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([r,i])=>[e.x+(t*r*e.laenge-n*i*e.breite)/2,e.z+(n*r*e.laenge+t*i*e.breite)/2])}function lC(e,t=cS){let n=e.waende.length;return e.waende.map((r,i)=>{let a=e.waende[(i+n-1)%n],[o,s]=[r.a[0]-r.innen[0]*t,r.a[1]-r.innen[1]*t],[c,l]=[r.a[0]-a.innen[0]*t,r.a[1]-a.innen[1]*t],u=a.entlang[0]*r.entlang[1]-a.entlang[1]*r.entlang[0];if(Math.abs(u)<.08)return[(o+c)/2,(s+l)/2];let d=((o-c)*r.entlang[1]-(s-l)*r.entlang[0])/u;return[c+a.entlang[0]*d,l+a.entlang[1]*d]})}function uC(e,t,n,r){let i=-lS,a=Math.min(n.bis-n.von,n.oben-n.unten,1.4),o=(n,o)=>{let s=Array.from({length:o.anzahl},(e,t)=>{let r=Math.max(0,o.p[t*3+2]-i);return(1-Math.abs(o.n[t*3+2]))*.5*(1-r/Math.hypot(r,a))*(n===`laibung`||n===`fensterbank`?1:.6)});e.dazu(n,r,eC(t,o),n===`rahmen`,s)},[s,c,l,u]=[n.von,n.bis,n.unten,n.oben],d=c-s,f=u-l,p=Math.min(.055,d*.12,f*.12),m=Math.min(.058,d*.12,f*.12),h=Math.max(1,Math.round((d-p)/1.12)),g=Math.min(.06,d/h*.15),_=f>1.85?l+f*(f>2.1?.74:.72):null;o(`rahmen`,Q(s,s+p,l,u,i-.035,i+.03)),o(`rahmen`,Q(c-p,c,l,u,i-.035,i+.03)),o(`rahmen`,Q(s+p,c-p,u-p,u,i-.035,i+.03)),o(`rahmen`,Q(s+p,c-p,l,l+p,i-.035,i+.03));let v=(d-2*p-g*(h-1))/h;for(let e=1;e<h;e+=1){let t=s+p+e*v+(e-1)*g;o(`rahmen`,Q(t,t+g,l+p,u-p,i-.035,i+.03))}let y=_===null?[[l+p,u-p,!0]]:[[l+p,_-g/2,!0],[_+g/2,u-p,!1]];for(let e=0;e<h;e+=1){let[t,n]=[s+p+e*(v+g),s+p+e*(v+g)+v];_!==null&&o(`rahmen`,Q(t,n,_-g/2,_+g/2,i-.035,i+.03));for(let[r,a,s]of y){let c=i+.048,l=.008,[u,d,f,p]=[t-l,n+l,r-l,a+l];o(`rahmen`,Q(u,u+m,f,p,i-.02,c,.004)),o(`rahmen`,Q(d-m,d,f,p,i-.02,c,.004)),o(`rahmen`,Q(u+m,d-m,p-m,p,i-.02,c,.004)),o(`rahmen`,Q(u+m,d-m,f,f+m,i-.02,c,.004));let[h,g,_,v,y]=[u+m,d-m,f+m,p-m,.007];if(g-h<.05||v-_<.05)continue;o(`dichtung`,Q(h,h+y,_,v,i-.008,i+.012,.001)),o(`dichtung`,Q(g-y,g,_,v,i-.008,i+.012,.001)),o(`dichtung`,Q(h+y,g-y,v-y,v,i-.008,i+.012,.001)),o(`dichtung`,Q(h+y,g-y,_,_+y,i-.008,i+.012,.001));let b=new K;if(tC(b,[[h,_,i],[g,_,i],[g,v,i],[h,v,i]],[0,0,1],[[h,_],[g,_],[g,v],[h,v]]),o(`scheibe`,b),s&&a-r>.6){let t=e%2==1?u+m/2:d-m/2,n=r+(a-r)*.46;o(`griff`,Q(t-.014,t+.014,n-.035,n+.035,c,c+.009,.003)),o(`griff`,Y([[t,n,c+.006],[t,n,c+.042],[t,n-.115,c+.046]],.0085,{bogen:.012,n:10,schritte:4}))}}}let b=new K,x=cS;tC(b,[[s,l,0],[s,l,-x],[s,u,-x],[s,u,0]],[1,0,0],[[0,l],[x,l],[x,u],[0,u]]),tC(b,[[c,l,-x],[c,l,0],[c,u,0],[c,u,-x]],[-1,0,0],[[0,l],[x,l],[x,u],[0,u]]),tC(b,[[s,u,-x],[c,u,-x],[c,u,0],[s,u,0]],[0,-1,0],[[s,0],[c,0],[c,x],[s,x]]),tC(b,[[s,l,0],[c,l,0],[c,l,-x],[s,l,-x]],[0,1,0],[[s,0],[c,0],[c,x],[s,x]]),o(`laibung`,b),l>.12&&o(`fensterbank`,Q(Math.max(.002,s-.04),Math.min(t.laenge-.002,c+.04),l-.024,l+.004,i+.02,.05,.006))}function dC(e,t,n,r,i){let a=(n,i,a=!1)=>e.dazu(n,r,eC(t,i),a),[o,s,c]=[n.von,n.bis,n.oben],l=cS,u=Math.min(.05,(s-o)*.1);a(`zarge`,Q(o,o+u,0,c-u,-l,.012,.003)),a(`zarge`,Q(s-u,s,0,c-u,-l,.012,.003)),a(`zarge`,Q(o,s,c-u,c,-l,.012,.003));let d=n.nachInnen?.004:-l+.07,f=.004,[p,m]=[o+u-(n.nachInnen?.012:0),s-u+(n.nachInnen?.012:0)],h=m-p>1.35?2:1,g=(m-p)/h;for(let e=0;e<h;e+=1){let[t,r]=[p+e*g+f,p+(e+1)*g-f];a(`tuerblatt`,Q(t,r,.006,c-u-f,d-.042,d,.003));let i=h===2?e===0:n.anschlag===`links`,o=i?r-.065:t+.065,s=i?-1:1,l=Math.min(1.05,c*.5);if(a(`griff`,X(.026,0,.008,{kante:.002,n:20}).um(`x`,90).hin(o,l,d)),a(`griff`,X(.026,0,.008,{kante:.002,n:20}).um(`x`,90).hin(o,l-.075,d)),a(`dunkel`,X(.006,0,.0095,{kante:6e-4,n:10}).um(`x`,90).hin(o,l-.075,d)),a(`griff`,Y([[o,l,d],[o,l,d+.052],[o+s*.125,l,d+.052]],.0105,{bogen:.016,n:12,schritte:5})),n.nachInnen)for(let e of[.25,c*.5,c-.3])a(`griff`,X(.008,e-.05,e+.05,{kante:.002,n:10}).hin(i?t-.002:r+.002,0,d+.007))}let _=new K;if(tC(_,[[o,.001,0],[s,.001,0],[s,.001,-l],[o,.001,-l]],[0,1,0],[[o,0],[s,0],[s,l],[o,l]]),a(`dunkel`,_),n.fluchtweg&&i-c>.28){let[e,t]=[(o+s)/2,c+Math.min(.1,(i-c-.17)/2)];a(`weiss`,Q(e-.156,e+.156,t-.006,t+.156,.001,.03,.004));let n=new K;tC(n,[[e-.15,t,.0312],[e+.15,t,.0312],[e+.15,t+.15,.0312],[e-.15,t+.15,.0312]],[0,0,1],[[0,0],[1,0],[1,1],[0,1]]),a(`schild`,n)}}function fC(e,t,n,r,i){let a=(n,i)=>e.dazu(n,r,eC(t,i)),[o,s,c]=[n.von,n.bis,n.oben],l=cS,u=new K;tC(u,[[o,0,0],[o,0,-l],[o,c,-l],[o,c,0]],[1,0,0],[[0,0],[l,0],[l,c],[0,c]]),tC(u,[[s,0,-l],[s,0,0],[s,c,0],[s,c,-l]],[-1,0,0],[[0,0],[l,0],[l,c],[0,c]]),tC(u,[[o,c,-l],[s,c,-l],[s,c,0],[o,c,0]],[0,-1,0],[[o,0],[s,0],[s,l],[o,l]]),a(`laibung`,u);let[d,f,p,m]=[o-2.6,s+2.6,2.4,Math.min(i,Math.max(c,2.6))],h=-l,g=new K;tC(g,[[d,0,h],[f,0,h],[f,0,h-p],[d,0,h-p]],[0,1,0],[[d,0],[f,0],[f,p],[d,p]]),tC(g,[[o,0,0],[s,0,0],[s,0,h],[o,0,h]],[0,1,0],[[o,0],[s,0],[s,l],[o,l]]),a(`flur-boden`,g);let _=new K;tC(_,[[d,0,h-p],[f,0,h-p],[f,m,h-p],[d,m,h-p]],[0,0,1],[[d,0],[f,0],[f,m],[d,m]]),tC(_,[[d,0,h],[d,0,h-p],[d,m,h-p],[d,m,h]],[1,0,0],[[0,0],[p,0],[p,m],[0,m]]),tC(_,[[f,0,h-p],[f,0,h],[f,m,h],[f,m,h-p]],[-1,0,0],[[0,0],[p,0],[p,m],[0,m]]),a(`flur-wand`,_);let v=new K;tC(v,[[d,m,h-p],[f,m,h-p],[f,m,h],[d,m,h]],[0,-1,0],[[d,0],[f,0],[f,p],[d,p]]),a(`flur-decke`,v);let y=o+(s-o)*.32;a(`zarge`,J(1.08,.08,0,2.15,.004).hin(y,0,h-p)),a(`tuerblatt`,J(.94,.1,.01,2.08,.004).hin(y,0,h-p)),a(`griff`,J(.13,.05,1.02,1.045,.004).hin(y+.36,0,h-p+.09)),a(`sockel`,J(f-d,.03,0,.07,.002).hin((d+f)/2,0,h-p))}function pC(e,t,n,r){let i=(n,i)=>e.dazu(n,r,eC(t,i),!0),a=n.bis-n.von,o=Math.max(1,Math.round(a/2.15)),s=o>1?.12:0,c=(a-s*(o-1))/o,l=Math.max(.05,n.tiefe),u=Math.min(.03,l*.3);for(let e=0;e<o;e+=1){let t=n.von+e*(c+s),r=t+c,{unten:a,oben:o}=n,d=new K,f=.02,p=Math.max(3,Math.round((c-2*f)/.0335)),m=(c-2*f)/p,h=[[t+.004,l-.006],[t+.01,l-.001],[t+f,l]];for(let e=0;e<p;e+=1){let n=t+f+e*m;h.push([n+m*.12,l],[n+m*.3,l-.007],[n+m*.7,l-.007],[n+m*.88,l])}h.push([r-f,l],[r-.01,l-.001],[r-.004,l-.006]);let[g,_]=[a+.012,o-.012];for(let e=0;e+1<h.length;e+=1){let[[t,n],[r,i]]=[h[e],h[e+1]],a=Math.hypot(r-t,i-n)||1;tC(d,[[t,g,n],[r,g,i],[r,_,i],[t,_,n]],[-(i-n)/a,0,(r-t)/a],[[t,g],[r,g],[r,_],[t,_]])}i(`heizung`,d),i(`heizung`,Q(t,r,o-.014,o,u,l,.004)),i(`heizung`,Q(t,r,a,a+.014,l-.03,l,.004)),i(`heizung`,Q(t,t+.005,a,o-.01,u,l-.004,.002)),i(`heizung`,Q(r-.005,r,a,o-.01,u,l-.004,.002)),i(`dunkel`,Q(t+.01,r-.01,a+.02,o-.02,u,l-.012,.001));let v=new K,y=Math.max(4,Math.round(c/.028));for(let e=0;e<y;e+=1){let n=t+.015+e*(c-.03)/y;tC(v,[[n,o+6e-4,l-.022],[n+.012,o+6e-4,l-.022],[n+.012,o+6e-4,u+.018],[n,o+6e-4,u+.018]],[0,1,0],[[0,0],[1,0],[1,1],[0,1]])}i(`dunkel`,v);let b=r-.06;for(let e of[0,.05])i(`heizung`,Y([[b-e,a+.01,l*.5],[b-e,0,l*.5]],.0085,{n:10})),i(`weiss`,S0([[.0086,.006],[.019,.005],[.021,0]],16).hin(b-e,0,l*.5));let x=Math.min(o-.07,a+(o-a)*.86);i(`griff`,X(.012,0,.022,{n:14}).um(`z`,-90).hin(r,x,l*.55)),i(`weiss`,S0([[0,0],[.019,0],[.021,.003],[.021,.034],[.0235,.036],[.0235,.064],[.021,.069],[0,.07]],20).um(`z`,-90).hin(r+.02,x,l*.55))}}function mC(e,t,n,r,i){let a=(n,i)=>e.dazu(n,r,eC(t,i)),{von:o,bis:s,unten:c,oben:l}=n,u=Math.max(.04,n.tiefe*.72),d=Math.min(.055,(s-o)*.05),f=Math.min(i-.05,l+.42);for(let e of[o,s-d])a(`alu`,Q(e,e+d,0,f,0,u-.012,.003));let[p,m]=[o+d+.006,s-d-.006],h=.02;a(`alu`,Q(p,p+h,c,l,u-.03,u,.003)),a(`alu`,Q(m-h,m,c,l,u-.03,u,.003)),a(`alu`,Q(p+h,m-h,l-h,l,u-.03,u,.003)),a(`alu`,Q(p+h,m-h,c,c+h,u-.03,u,.003));let g=new K;tC(g,[[p+h,c+h,u-.006],[m-h,c+h,u-.006],[m-h,l-h,u-.006],[p+h,l-h,u-.006]],[0,0,1],[[p,c],[m,c],[m,l],[p,l]]),a(`tafelflaeche`,g),a(`dunkel`,Q(p+.01,m-.01,c+.01,l-.01,u-.034,u-.026,.002));let _=Math.min(.075,Math.max(.03,n.tiefe*.5));a(`alu`,Q(p,m,c-.012,c-.003,u-.02,u+_,.002)),a(`alu`,Q(p,m,c-.003,c+.011,u+_-.005,u+_,.002));let v=p+(m-p)*.36;for(let[e,t]of[`kreide`,`kreide`,`kreide`].entries())a(t,X(.0052,0,.05+e*.012,{kante:.001,n:10}).um(`z`,-90).um(`y`,9-e*11).hin(v+e*.11,c+.0025,u+_*.45));a(`schwamm`,Q(v+.52,v+.66,c-.003,c+.036,u+.004,u+_-.008,.01))}function hC(e,t,n,r){let i=(n,i)=>e.dazu(n,r,eC(t,i)),[a,o]=[(n.von+n.bis)/2,(n.unten+n.oben)/2],s=Math.min(n.bis-n.von,n.oben-n.unten)/2;i(`weiss`,J(2*s,2*s,0,.009,.007,{kante:.003}).um(`x`,90).hin(a,o,0)),i(`weiss`,S0([[.0275,0],[.0275,.0135],[.0255,.015],[.0205,.015],[.0198,.013],[.0195,-.004],[0,-.004]],28).um(`x`,90).hin(a,o,0));for(let e of[-.0095,.0095])i(`dunkel`,X(.0027,-.003,-.002,{kante:2e-4,n:10}).um(`x`,90).hin(a+e,o,0))}function gC(e,t,n,r){let i=(n,i)=>e.dazu(n,r,eC(t,i)),[a,o]=[(n.von+n.bis)/2,(n.unten+n.oben)/2],s=Math.min(n.bis-n.von,n.oben-n.unten)/2;i(`weiss`,J(2*s,2*s,0,.009,.007,{kante:.003}).um(`x`,90).hin(a,o,0)),i(`weiss`,J(s*1.36,s*1.36,0,.007,.003,{kante:.002}).um(`x`,87).hin(a,o,.007))}function _C(e,t,n,r){let i=(n,i)=>e.dazu(n,r,eC(t,i),!0),{von:a,bis:o,unten:s,oben:c,tiefe:l}=n;if(n.typ===`schrank`){i(`dunkel`,Q(a+.01,o-.01,Math.max(0,s),Math.max(0,s)+.08,.02,l-.04)),i(`weiss`,Q(a,o,Math.max(0,s)+.08,c,.002,l-.02));let e=Math.max(1,Math.round((o-a)/.55));for(let t=0;t<e;t+=1){let[n,r]=[a+(o-a)*t/e+.002,a+(o-a)*(t+1)/e-.002];i(`weiss`,Q(n,r,Math.max(0,s)+.083,c-.003,l-.019,l,.002));let u=t%2?n+.035:r-.035;i(`griff`,Q(u-.005,u+.005,(s+c)/2-.08,(s+c)/2+.08,l,l+.024,.003))}}else n.typ===`waschbecken`?(i(`weiss`,Q(a,o,s,Math.max(s+.05,c-.1),.002,l*.8,.02)),i(`weiss`,Q(a,o,Math.max(s+.04,c-.12),c,.002,l,.03)),i(`griff`,Y([[(a+o)/2,c,.06],[(a+o)/2,c+.16,.06],[(a+o)/2,c+.17,.17],[(a+o)/2,c+.13,.18]],.011,{bogen:.04,n:12}))):i(`weiss`,Q(a,o,s,c,.002,Math.max(.01,l),.005))}function vC(e,t,n){e.dazu(`stuetze`,0,J(t.b,t.t,0,n,.008,{kante:8e-4,schritte:1}).hin(t.x,0,t.z),!0),e.dazu(`sockel`,0,J(t.b+.024,t.t+.024,0,.06,.008,{kante:.003}).hin(t.x,0,t.z),!0)}function yC(e,t,n){let r=t.wandteile.find(e=>e.typ===`tafel`),i=t.waende[r?.wand??0],[a,o]=[-i.innen[0],-i.innen[1]],s=Math.atan2(a,o)*180/Math.PI,c=t.hoehe,l=c-.34,u=(t,r)=>e.dazu(t,1,r.um(`y`,s).hin(n.x,0,n.z),!1);u(`weiss`,X(.055,c-.014,c,{n:24})),u(`weiss`,X(.019,l+.12,c-.01,{n:16})),u(`dunkel`,Q(-.09,.09,l+.112,l+.124,-.09,.09,.003)),u(`weiss`,J(.37,.29,l,l+.112,.03,{kante:.012,schritte:3})),u(`dunkel`,X(.038,0,.03,{kante:.004,n:24}).um(`x`,90).hin(.085,l+.056,.135)),u(`linse`,X(.028,0,.004,{kante:.0015,n:24}).um(`x`,90).hin(.085,l+.056,.163));let d=new K;for(let e=0;e<9;e+=1){let t=-.155+e*.017;tC(d,[[t,l+.025,.1462],[t+.008,l+.025,.1462],[t+.008,l+.088,.1462],[t,l+.088,.1462]],[0,0,1],[[0,0],[1,0],[1,1],[0,1]])}u(`dunkel`,d)}function bC(e,t,n){let r=Math.atan2(-t.entlang[1],t.entlang[0])*180/Math.PI,i=(i,a)=>e.dazu(i,1,a.um(`y`,r).hin(t.x,n,t.z)),[a,o]=[t.laenge/2,t.breite/2],s=.014,c=.058;for(let[e,t,n,r]of[[-a,a,-o,-o+s],[-a,a,o-s,o],[-a,-a+s,-o+s,o-s],[a-s,a,-o+s,o-s]])i(`weiss`,Q(e,t,-.004,.012,n,r,.0015));let[l,u]=[a-s,o-s],d=new K;tC(d,[[-l,0,-u],[l,0,-u],[l,c,-u],[-l,c,-u]],[0,0,1],[[0,0],[1,0],[1,1],[0,1]]),tC(d,[[l,0,u],[-l,0,u],[-l,c,u],[l,c,u]],[0,0,-1],[[0,0],[1,0],[1,1],[0,1]]),tC(d,[[-l,0,u],[-l,0,-u],[-l,c,-u],[-l,c,u]],[1,0,0],[[0,0],[1,0],[1,1],[0,1]]),tC(d,[[l,0,-u],[l,0,u],[l,c,u],[l,c,-u]],[-1,0,0],[[0,0],[1,0],[1,1],[0,1]]),tC(d,[[-l,c,-u],[l,c,-u],[l,c,u],[-l,c,u]],[0,-1,0],[[0,0],[1,0],[1,1],[0,1]]),i(`leuchtfeld`,d);for(let e of[-u/2,u/2])i(`roehre`,Y([[-l+.02,.041,e],[l-.02,.041,e]],.012,{n:10}));let f=new K,p=.0012,m=Math.max(3,Math.round(2*l/.082)),[h,g]=[.002,.034],_=(e,t,n,r)=>{let i=Math.hypot(n-e,r-t),[a,o]=[-(r-t)/i,(n-e)/i];for(let s of[1,-1]){let[c,l]=[a*p*s,o*p*s],u=[[e+c,h,t+l],[n+c,h,r+l],[n+c,g,r+l],[e+c,g,t+l]];tC(f,s>0?u:[u[1],u[0],u[3],u[2]],[a*s,0,o*s],[[0,0],[i,0],[i,.03],[0,.03]])}tC(f,[[e-a*p,h,t-o*p],[n-a*p,h,r-o*p],[n+a*p,h,r+o*p],[e+a*p,h,t+o*p]],[0,-1,0],[[0,0],[i,0],[i,.002],[0,.002]])};for(let e=1;e<m;e+=1){let t=-l+e*2*l/m;_(t,-u,t,u)}_(-l,0,l,0),i(`raster`,f)}function xC(e,t){let{hoehe:n,rahmen:{x1:r,x2:i,z1:a,z2:o}}=e,[s,c]=[i-r,o-a],l=xS(e,{boden:Math.max(s,c,5)/900,decke:Math.max(s,c)/40,wand:Math.max(.03,e.waende.reduce((e,t)=>e+t.laenge,0)/1400)}),u=new ES,[d,f,p]=[iC(),iC(),iC()],m=e.ecken.map(([e,t])=>[e-r,t-a]);rC(m,[],(e,t)=>[r+e,0,a+t],[0,1,0],(e,t)=>[e,-t],{licht:SS(t,t.boden,s,c),fein:SS(l,l.boden,s,c)},0,d);let{mitte:h,entlang:[g,_]}=e.raster;rC(m,e.leuchten.map(e=>cC(e).map(([e,t])=>[e-r,t-a])),(e,t)=>[r+e,n,a+t],[0,-1,0],(e,t)=>{let[n,i]=[r+e-h[0],a+t-h[1]];return[n*g+i*_,-n*_+i*g]},{licht:SS(t,t.decke,s,c),fein:SS(l,l.decke,s,c)},1,p);let v=lC(e),y=e.waende.length,b=new K;for(let[r,i]of e.waende.entries()){let a=wS(r);rC(oC(i,n),i.loecher.filter(e=>e.unten>0).map(sC),(e,t)=>[i.a[0]+i.entlang[0]*e,t,i.a[1]+i.entlang[1]*e],[i.innen[0],0,i.innen[1]],(e,t)=>[e,t],{licht:SS(t,t.waende[r],i.laenge,n),fein:SS(l,l.waende[r],i.laenge,n)},a,f);for(let e of i.loecher)e.art===`fenster`?uC(u,i,e,a):e.art===`tuer`?dC(u,i,e,a,n):fC(u,i,e,a,n);for(let t of e.wandteile)t.wand===r&&(t.typ===`heizung`?pC(u,i,t,a):t.typ===`tafel`?mC(u,i,t,a,n):t.typ===`steckdose`?hC(u,i,t,a):t.typ===`lichtschalter`?gC(u,i,t,a):_C(u,i,t,a));let[o,s]=[v[r],v[(r+1)%y]],c=new K,d=e=>[e[0]-i.innen[0]*cS,e[1]-i.innen[1]*cS],[p,m]=[d(i.a),d(i.b)],h=[[0,0],[1,0],[1,1],[0,1]];tC(c,[[i.a[0],n,i.a[1]],[i.b[0],n,i.b[1]],[m[0],n,m[1]],[p[0],n,p[1]]],[0,1,0],h);for(let[e,t,r]of[[i.a,p,1],[i.b,m,-1]]){let[a,o]=[i.entlang[0]*r*.003,i.entlang[1]*r*.003];tC(c,[[e[0]+a,.06,e[1]+o],[t[0]+a,.06,t[1]+o],[t[0]+a,n,t[1]+o],[e[0]+a,n,e[1]+o]],[-i.entlang[0]*r,0,-i.entlang[1]*r],h)}u.dazu(`schnitt`,a,c);let g=e.waende[(r+y-1)%y];if(g.entlang[0]*i.entlang[1]-g.entlang[1]*i.entlang[0]>1e-4){let e=new K,t=[i.a[0]-g.innen[0]*cS,i.a[1]-g.innen[1]*cS];tC(e,[[i.a[0],n,i.a[1]],[p[0],n,p[1]],[o[0],n,o[1]],[t[0],n,t[1]]],[0,1,0],h),u.dazu(`schnitt`,TS(r),e)}let _=i.loecher.filter(e=>e.unten<=0),x=t=>{let n=e.waende[(t+y-1)%y];return n.entlang[0]*e.waende[t%y].entlang[1]-n.entlang[1]*e.waende[t%y].entlang[0]<-1e-6},S=.012,C=x(r)?-.012:0,w=[];for(let e of _)e.von>C+.01&&w.push([C,e.von]),C=e.bis;let T=i.laenge+(x(r+1)?S:0);T>C+.01&&w.push([C,T]);for(let[e,t]of w)u.dazu(`sockel`,0,eC(i,nC(e,t,[[S,0],[S,.055],[.009000000000000001,.06],[0,.06]])));let E=new K,D=e=>e<=0?o:e>=i.laenge?s:[i.a[0]+i.entlang[0]*e-i.innen[0]*cS,i.a[1]+i.entlang[1]*e-i.innen[1]*cS];for(let[e,t]of w){let[n,r]=[Math.max(0,e),Math.min(i.laenge,t)],[a,o]=[n,r].map(e=>[i.a[0]+i.entlang[0]*e,i.a[1]+i.entlang[1]*e]),[s,c]=[D(n),D(r)];tC(E,[[a[0],.06,a[1]],[o[0],.06,o[1]],[c[0],.06,c[1]],[s[0],.06,s[1]]],[0,1,0],[[n,0],[r,0],[r,cS],[n,cS]])}tC(E,[[s[0],-.12,s[1]],[o[0],-.12,o[1]],[o[0],.06,o[1]],[s[0],.06,s[1]]],[-i.innen[0],0,-i.innen[1]],[[0,0],[i.laenge,0],[i.laenge,.18],[0,.18]]),u.dazu(`schnitt`,0,E);let O=i.loecher.filter(e=>e.art===`fenster`),k=[[-.3,-.1],[i.laenge+.3,-.1],[i.laenge+.3,n+.02],[-.3,n+.02]],A=[...k,...O.flatMap(sC)].map(([e,t])=>b.ecke([i.a[0]+i.entlang[0]*e,t,i.a[1]+i.entlang[1]*e],[i.innen[0],0,i.innen[1]],e,t));for(let[e,t,n]of cu.triangulateShape(k.map(([e,t])=>new B(e,t)),O.map(e=>sC(e).map(([e,t])=>new B(e,t)))))b.dreieck(A[e],A[t],A[n]);for(let e of O){let t=new K,n=cS;for(let[r,i,a,o]of[[e.von,e.unten,e.von,e.oben],[e.von,e.oben,e.bis,e.oben],[e.bis,e.oben,e.bis,e.unten],[e.bis,e.unten,e.von,e.unten]])tC(t,[[r,i,0],[a,o,0],[a,o,-n],[r,i,-n]],[0,0,1],[[0,0],[1,0],[1,1],[0,1]]);b.dazu(eC(i,t))}}let x=v.map(([e,t])=>b.ecke([e,n+.01,t],[0,-1,0],e,t));for(let[e,t,n]of cu.triangulateShape(v.map(([e,t])=>new B(e,t)),[]))b.dreieck(x[e],x[t],x[n]);for(let t of e.standteile)t.typ===`beamer`?yC(u,e,t):t.typ===`stuetze`?vC(u,t,n):u.dazu(`weiss`,0,J(t.b,t.t,0,t.h||.9,.005).hin(t.x,0,t.z),!0);for(let t of e.leuchten)bC(u,t,n);return{flaechen:[{rolle:`boden`,geometrie:aC(d)},{rolle:`wand`,geometrie:aC(f)},{rolle:`decke`,geometrie:aC(p)}],teile:u.fertig(),sonnenhuelle:b.geometrie(),fein:l}}var SC=8,CC=(e,t)=>Array.from({length:e},t),$=e=>({value:e});function wC(){return{uRaum:$(new mr),uRaummass:$(new B),uWandzahl:$(0),uWaende:$(CC(40,()=>new mr)),uWandlauf:$(CC(40,()=>new V)),uWandplatz:$(CC(40,()=>new mr)),uBodenplatz:$(new mr),uDeckenplatz:$(new mr),uSperren:$(CC(SC,()=>new mr)),uSperrzahl:$(0),uGrob:$(null),uLichtkarte:$(null),uLichtmass:$(new B(1,1)),uHimmel:$(new V),uHorizont:$(new V),uGrund:$(new V),uAusblick:$(null),uAusblickHell:$(new V(1,1,1)),uSonneZu:$(new V(0,1,0)),uSonneFarbe:$(new V),uSonneMatrix:$(new yr),uSonneKarte:$(null),uSonneRadius:$(new B(.002,.002)),uLeuchten:$(new V),uFlur:$(new V),uSchatten:$(null),uLichtmatrix:$(CC(4,()=>new yr)),uLicht:$(CC(4,()=>new mr)),uFenster:$(new mr),uFrei:$(null),uVolumen:$(null),uVolAb:$(new V),uVolJe:$(new V(1,1,1)),uVolGitter:$(new V(2,2,2)),uSonde:$(null),uSondeOrt:$(new V),uKisteMin:$(new V),uKisteMax:$(new V),uSpiegel:$(null),uSpiegelMatrix:$(new yr),uSpiegelMass:$(new V(1,1,0)),uSpiegelAn:$(0),uAuge:$(new V),uVerfeinern:$(0),uBild:$(0),uDeckkraft:$(CC(42,()=>1)),uAbstandAusgeben:$(0)}}var TC=`
uniform float uBild;
// Verteilt über die Bildpunkte, und von Bild zu Bild um einen festen Bruchteil weiter: So füllt jeder Bildpunkt mit der Zeit alles gleichmäßig
float streu(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float korn(vec2 p) { return fract(streu(p) + uBild * 0.6180339887); }
vec2 korn2(vec2 p) { return fract(vec2(streu(p), streu(p.yx + 47.0)) + uBild * vec2(0.7548776662, 0.5698402910)); }
`,EC=`
uniform vec3 uHimmel, uHorizont, uGrund;
vec3 draussen(float y) {
  return mix(mix(uGrund, uHorizont, smoothstep(-0.06, 0.03, y)), uHimmel * (0.82 + 0.36 * max(0.0, y)), smoothstep(0.08, 0.3, y));
}
`,ew=`
uniform highp sampler2D uGrob;
uniform highp sampler2DShadow uSchatten;
uniform vec4 uRaum;
uniform vec2 uRaummass;
uniform int uWandzahl;
uniform vec4 uWaende[40];
uniform vec3 uWandlauf[40];
uniform vec4 uWandplatz[40];
uniform vec4 uBodenplatz, uDeckenplatz;
uniform vec4 uSperren[${SC}];
uniform int uSperrzahl;
uniform mat4 uLichtmatrix[4];
uniform vec4 uLicht[4];
uniform vec4 uFenster;

/** Leuchtdichte der Raumfläche, auf die ein Strahl trifft */
vec3 raumstrahl(vec3 p, vec3 d) {
  float t = d.y > 0.0 ? max(uRaum.z - p.y, 0.0) / max(d.y, 1e-4) : max(p.y, 0.0) / max(-d.y, 1e-4);
  int wand = -1;
  float s = 0.0;
  for (int i = 0; i < uWandzahl; i++) {
    vec4 w = uWaende[i];
    float n = dot(d.xz, w.zw);
    if (n > -1e-4) continue;
    float ti = dot(w.xy - p.xz, w.zw) / n;
    if (ti < -0.05 || ti >= t) continue;
    float si = dot(p.xz + d.xz * ti - w.xy, uWandlauf[i].xy);
    if (si < -0.02 || si > uWandlauf[i].z + 0.02) continue;
    t = max(ti, 0.0); wand = i; s = si;
  }
  vec2 uv;
  if (wand < 0) {
    vec4 platz = d.y > 0.0 ? uDeckenplatz : uBodenplatz;
    uv = platz.xy + clamp(p.xz + d.xz * t - uRaum.xy, vec2(0.0), uRaummass) * platz.zw;
  } else uv = uWandplatz[wand].xy + vec2(clamp(s, 0.0, uWandlauf[wand].z), clamp(p.y + d.y * t, 0.0, uRaum.z)) * uWandplatz[wand].zw;
  return textureLod(uGrob, uv, 0.0).rgb;
}

/** Versperrt eine einspringende Ecke des Raums die Sicht? */
float sicht(vec2 a, vec2 b) {
  for (int i = 0; i < uSperrzahl; i++) {
    vec2 p = uSperren[i].xy; vec2 r = uSperren[i].zw - p; vec2 q = b - a;
    float s1 = r.x * (a.y - p.y) - r.y * (a.x - p.x);
    float s2 = r.x * (b.y - p.y) - r.y * (b.x - p.x);
    if (s1 * s2 >= 0.0) continue;
    float s3 = q.x * (p.y - a.y) - q.y * (p.x - a.x);
    float s4 = q.x * (p.y + r.y - a.y) - q.y * (p.x + r.x - a.x);
    if (s3 * s4 < 0.0) return 0.0;
  }
  return 1.0;
}

float schatten(int i, vec3 p) {
  vec4 q = uLichtmatrix[i] * vec4(p, 1.0);
  if (q.w <= 0.0) return 1.0;
  vec3 c = q.xyz / q.w;
  if (any(lessThan(c.xy, vec2(0.003))) || any(greaterThan(c.xy, vec2(0.997)))) return 1.0;
  return texture(uSchatten, vec3((c.xy + vec2(float(i & 1), float(i >> 1))) * 0.5, clamp(c.z, 0.0, 1.0)));
}

void lichtgruppe(vec3 p, vec3 n, out vec3 mit, out vec3 ohne) {
  mit = vec3(0.0); ohne = vec3(0.0);
  if (uFenster.w > 0.0) {
    vec3 d = uLicht[0].xyz - p;
    float r2 = dot(d, d);
    d *= inversesqrt(r2);
    float c = max(dot(n, d), 0.0) * max(-dot(d, uFenster.xyz), 0.0);
    if (c > 0.0) {
      ohne = draussen(d.y) * (c * uFenster.w / (r2 + 0.12)) * sicht(p.xz, uLicht[0].xz + uFenster.xz * 0.2);
      mit = ohne * schatten(0, p);
    }
  }
  for (int i = 1; i < 4; i++) {
    float c = dot(n, uLicht[i].xyz);
    if (c <= 0.0) continue;
    vec3 e = raumstrahl(p, uLicht[i].xyz) * (c * uLicht[i].w);
    ohne += e;
    mit += e * schatten(i, p);
  }
}
`,tw=`
uniform highp sampler2D uVolumen;
uniform vec3 uVolAb, uVolJe, uVolGitter;
vec4 gitterseite(vec3 g, float f) {
  float y0 = min(floor(g.y), uVolGitter.y - 2.0);
  vec2 m = vec2(uVolGitter.x * 6.0, uVolGitter.z * uVolGitter.y);
  vec2 uv = vec2(g.x + 0.5 + uVolGitter.x * f, g.z + 0.5 + uVolGitter.z * y0);
  return mix(textureLod(uVolumen, uv / m, 0.0), textureLod(uVolumen, (uv + vec2(0.0, uVolGitter.z)) / m, 0.0), g.y - y0);
}
vec3 gitterlicht(vec3 p, vec3 n) {
  vec3 g = clamp((p - uVolAb) * uVolJe, vec3(0.0), uVolGitter - 1.0);
  vec3 q = n * n;
  vec4 s = q.x * gitterseite(g, n.x > 0.0 ? 0.0 : 1.0) + q.y * gitterseite(g, n.y > 0.0 ? 2.0 : 3.0) + q.z * gitterseite(g, n.z > 0.0 ? 4.0 : 5.0);
  return s.rgb / max(s.a, 1e-3);
}
`,nw=`
uniform highp samplerCube uSonde;
uniform vec3 uSondeOrt, uKisteMin, uKisteMax;
float stufe(float rau) { return 5.0 * rau * (2.0 - rau); }

/** Spiegelung des Raums aus der Umgebungskarte. Dort, wo wenig Licht hinkommt, spiegelt sich auch weniger. */
vec3 raumspiegel(vec3 p, vec3 r, vec3 n, float rau) {
  r = normalize(mix(r, n, rau * rau * rau * rau));
  vec3 rs = vec3(abs(r.x) < 1e-4 ? 1e-4 : r.x, abs(r.y) < 1e-4 ? 1e-4 : r.y, abs(r.z) < 1e-4 ? 1e-4 : r.z);
  vec3 t = max((uKisteMax - p) / rs, (uKisteMin - p) / rs);
  vec3 b = p + r * max(min(min(t.x, t.y), t.z), 0.05) - uSondeOrt;
  vec3 hier = gitterlicht(p + r * 0.2, r);
  vec3 dort = textureLod(uSonde, r, 5.0).rgb * PI;
  vec3 anteil = clamp((hier + 0.05) / (dort + 0.05), 0.0, 1.15);
  return textureLod(uSonde, b, stufe(rau)).rgb * anteil;
}
`,rw=`
varying vec3 vWelt;
varying vec3 vNormaleWelt;
varying float vDeck;
uniform vec3 uAuge;
uniform float uVerfeinern, uAbstandAusgeben;
uniform vec3 uSonneZu, uSonneFarbe;
uniform mat4 uSonneMatrix;
uniform vec2 uSonneRadius;
uniform highp sampler2DShadow uSonneKarte;
${TC}
${tw}
#ifndef RAUMFLAECHE
${EC}
${ew}
#else
uniform highp sampler2D uLichtkarte, uFrei;
uniform vec2 uLichtmass;
varying vec2 vLicht, vFein;
/** weich ablesen (B-Spline), sonst sieht man das grobe Raster */
vec3 lichtkarte(vec2 uv) {
  vec2 p = uv * uLichtmass - 0.5; vec2 i = floor(p); vec2 f = p - i;
  vec2 w0 = (1.0 - f) * (1.0 - f) * (1.0 - f) / 6.0; vec2 w1 = (4.0 - 6.0 * f * f + 3.0 * f * f * f) / 6.0;
  vec2 w3 = f * f * f / 6.0; vec2 w2 = 1.0 - w0 - w1 - w3;
  vec2 g0 = w0 + w1; vec2 g1 = w2 + w3;
  vec2 a = (i - 0.5 + w1 / g0) / uLichtmass; vec2 b = (i + 1.5 + w3 / g1) / uLichtmass;
  return g0.y * (g0.x * texture(uLichtkarte, a).rgb + g1.x * texture(uLichtkarte, vec2(b.x, a.y)).rgb) + g1.y * (g0.x * texture(uLichtkarte, vec2(a.x, b.y)).rgb + g1.x * texture(uLichtkarte, b).rgb);
}
#endif
#ifdef HELL
varying float vHell;
#ifdef RAUMFLAECHE
${EC}
#endif
#endif
#ifdef FLUR
uniform vec3 uFlur;
#endif
#ifdef SPIEGELBODEN
uniform highp sampler2D uSpiegel;
uniform mat4 uSpiegelMatrix;
uniform vec3 uSpiegelMass;
uniform float uSpiegelAn;
#endif
#ifdef FUGEN
varying vec2 vMeter;
#endif

float sonnenanteil(vec3 p) {
  vec3 q = (uSonneMatrix * vec4(p, 1.0)).xyz;
  if (any(lessThan(q.xy, vec2(0.0))) || any(greaterThan(q.xy, vec2(1.0)))) return 0.0;
  float dreh = 6.2831853 * korn(gl_FragCoord.xy);
  float s = 0.0;
  for (int i = 0; i < 9; i++) {
    float r = sqrt((float(i) + 0.5) / 9.0); float a = float(i) * 2.39996323 + dreh;
    s += texture(uSonneKarte, vec3(q.xy + r * vec2(cos(a), sin(a)) * uSonneRadius, q.z));
  }
  return s / 9.0;
}

${nw}
#ifdef SPIEGELBODEN
/** Der Boden spiegelt die Möbel und Fenster unscharf: Aus vielen kleinen Neigungen der Oberfläche entsteht der matte Glanz. */
vec3 bodenspiegel(vec3 p, vec3 v, float rau, vec3 ersatz) {
  float a = rau * rau;
  float dx = length(p - uAuge);
  vec3 summe = vec3(0.0); float gewicht = 0.0;
  int n = uVerfeinern > 0.5 ? 2 : 8;
  vec2 zufall = korn2(gl_FragCoord.xy + 17.0);
  for (int i = 0; i < n; i++) {
    float e1 = fract(zufall.x + float(i) * 0.618034); float e2 = (float(i) + zufall.y) / float(n);
    float c2 = (1.0 - e2) / (1.0 + (a * a - 1.0) * e2); float s = sqrt(max(0.0, 1.0 - c2)); float phi = 6.2831853 * e1;
    vec3 h = vec3(s * cos(phi), sqrt(c2), s * sin(phi));
    float vh = dot(v, h);
    if (vh <= 0.0) continue;
    vec3 r = 2.0 * vh * h - v;
    if (r.y <= 0.01) continue;
    float w = min(vh / max(h.y * v.y, 0.05), 4.0); // Gewicht der Neigung
    // Zwei Schritte: erst raten, wie weit das Gespiegelte entfernt ist, dann dort nachsehen
    vec4 q = uSpiegelMatrix * vec4(p + r * 0.5, 1.0);
    float d = clamp(textureLod(uSpiegel, clamp(q.xy / q.w, vec2(0.002), vec2(0.998)), 1.0).a - dx, 0.02, 30.0);
    vec2 uv = vec2(0.5); vec4 f = vec4(0.0);
    for (int k = 0; k < 2; k++) {
      q = uSpiegelMatrix * vec4(p + r * d, 1.0);
      uv = q.xy / q.w;
      float breit = uVerfeinern > 0.5 ? 0.0 : a * d / (dx + d) * uSpiegelMass.y * 0.55;
      f = textureLod(uSpiegel, clamp(uv, vec2(0.002), vec2(0.998)), clamp(log2(max(breit, 1.0)), 0.0, uSpiegelMass.z));
      if (f.a > 0.0) d = clamp(f.a - dx, 0.02, 30.0);
    }
    vec2 rand = smoothstep(vec2(-0.08), vec2(0.02), uv) * smoothstep(vec2(1.08), vec2(0.98), uv);
    float da = rand.x * rand.y * step(0.01, f.a) * step(0.0, q.w);
    summe += w * mix(ersatz, min(f.rgb, vec3(12.0)), da); gewicht += w;
  }
  return gewicht > 0.0 ? summe / gewicht : ersatz;
}
#endif
`,iw=`
{
  vec3 nW = transformNormalByInverseViewMatrix(geometryNormal, viewMatrix);
  vec3 gN = normalize(vNormaleWelt);
  #ifdef DOUBLE_SIDED
  gN *= gl_FrontFacing ? 1.0 : -1.0;
  #endif
  vec3 vW = normalize(uAuge - vWelt);
  #if defined( RAUMFLAECHE )
    vec3 frei = texture(uFrei, vFein).rgb;
    // Etwas kräftiger als gemessen, wie es die Kamera eines Handys auch macht. Ganz leer sind Schatten im Raum nie, und leicht warm
    frei = mix(pow(frei, vec3(1.3)), vec3(1.0), vec3(0.035, 0.031, 0.026));
    vec3 grundlicht = lichtkarte(vLicht) * frei;
    #ifdef USE_NORMALMAP
      grundlicht *= clamp((gitterlicht(vWelt + gN * 0.15, nW) + 0.02) / (gitterlicht(vWelt + gN * 0.15, gN) + 0.02), 0.6, 1.5);
    #endif
    irradiance += grundlicht;
  #elif defined( SCHNITT )
    irradiance += vec3(4.0) * (0.82 + 0.18 * abs(nW.y)); // aufgeschnittene Wand: überall gleich hell, wie bei einem Modell
  #elif defined( FLUR )
    // Flur hinter Tür und Durchgang: Leuchten in Abständen, unten dunkler, in der Tiefe verliert es sich
    float lampen = 0.5 + 0.5 * sin((vWelt.x + vWelt.z) * 1.9);
    float hoch = clamp(vWelt.y / uRaum.z, 0.0, 1.0);
    irradiance += uFlur * (nW.y > 0.5 ? 0.62 + 0.3 * lampen : nW.y < -0.5 ? 0.5 + 0.2 * lampen : (0.4 + 0.42 * hoch) * (0.72 + 0.42 * lampen));
  #else
    vec3 schnell = gitterlicht(vWelt + gN * 0.14, nW);
    // Ein Zehntel dazu: Licht, das die Möbel einander zuwerfen
    if (uVerfeinern > 0.5) { vec3 mit; vec3 ohne; lichtgruppe(vWelt + gN * 0.012, nW, mit, ohne); irradiance += mit + 0.1 * schnell; }
    else irradiance += 1.1 * schnell;
  #endif
  #ifdef HELL
    irradiance += vHell * PI * 0.82 * draussen(0.25);
  #endif

  #if defined( FLUR ) || defined( SCHNITT )
  float sonne = 0.0;
  #else
  float sonne = dot(gN, uSonneZu) > 0.0 && uSonneFarbe.g > 0.0 ? sonnenanteil(vWelt + gN * 0.014) : 0.0;
  #endif
  if (sonne > 0.0) {
    material.multiScatteringCompensation = 1.0 + material.specularColorBlended * (1.0 / max(material.dfg.x + material.dfg.y, 1e-3) - 1.0);
    directLight.direction = normalize((viewMatrix * vec4(uSonneZu, 0.0)).xyz);
    directLight.color = uSonneFarbe * sonne;
    directLight.visible = true;
    RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
  }

  vec3 rW = reflect(-vW, nW);
  #if defined( SPIEGELBODEN )
    vec3 ersatz = raumspiegel(vWelt, rW, nW, material.roughness);
    radiance += uSpiegelAn > 0.5 ? bodenspiegel(vWelt, vW, material.roughness, ersatz) : ersatz;
  #elif defined( MATT )
    radiance += irradiance * RECIPROCAL_PI;
  #else
    radiance += raumspiegel(vWelt + gN * 0.02, rW, nW, material.roughness);
  #endif
  #ifdef USE_CLEARCOAT
    vec3 nK = transformNormalByInverseViewMatrix(geometryClearcoatNormal, viewMatrix);
    clearcoatRadiance += raumspiegel(vWelt + gN * 0.02, reflect(-vW, nK), nK, material.clearcoatRoughness);
  #endif
}
`,aw=`
#ifdef FUGEN
{
  // Akustikplatten: dunkle Fuge, leichte Fase, jede Platte einen Hauch anders
  vec2 platte = vec2(1.25, 0.625);
  vec2 f = vMeter / platte; vec2 nr = floor(f);
  vec2 rand = min(fract(f), 1.0 - fract(f)) * platte;
  vec2 w = max(fwidth(vMeter), vec2(1e-4));
  vec2 fuge = 1.0 - smoothstep(vec2(0.0022) - w * 0.5, vec2(0.0022) + w * 0.9, rand);
  vec2 fase = 1.0 - smoothstep(vec2(0.0022), vec2(0.007) + w, rand);
  float deck = clamp(0.0044 / max(w.x, w.y), 0.0, 1.0);
  float ton = fract(sin(dot(nr, vec2(12.9898, 78.233))) * 43758.5453);
  diffuseColor.rgb *= 1.0 - 0.035 * ton;
  diffuseColor.rgb *= (1.0 - 0.72 * max(fuge.x, fuge.y) * max(deck, 0.35)) * (1.0 - 0.1 * max(fase.x, fase.y));
}
#endif
`;function ow(e,t){Object.assign(e.uniforms,t);let n=(e,t,n)=>{if(!e.includes(t))throw Error(`Shader-Baustein fehlt: ${t}`);return e.replace(t,n)},r=e.vertexShader;r=n(r,`#include <common>`,`#include <common>
varying vec3 vWelt;
varying vec3 vNormaleWelt;
varying float vDeck;
uniform float uDeckkraft[42];
#ifdef GRUPPE
attribute float gruppe;
#endif
#ifdef SCHNITT
uniform int uWandzahl;
float eckstueck(int nr) { int vor = nr == 0 ? uWandzahl - 1 : nr - 1; return min(uDeckkraft[nr + 2], uDeckkraft[vor + 2]); }
#endif
#ifdef RAUMFLAECHE
attribute vec2 licht; attribute vec2 fein;
varying vec2 vLicht, vFein;
#endif
#ifdef HELL
attribute float hell; varying float vHell;
#endif
#ifdef FUGEN
varying vec2 vMeter;
#endif`),r=n(r,`#include <worldpos_vertex>`,`#include <worldpos_vertex>
{
  vec4 ort = vec4(transformed, 1.0);
  vec3 nl = objectNormal;
  #ifdef USE_INSTANCING
    ort = instanceMatrix * ort;
    nl = mat3(instanceMatrix) * nl;
  #endif
  vWelt = (modelMatrix * ort).xyz;
  vNormaleWelt = mat3(modelMatrix) * nl;
  vDeck = 1.0;
  #ifdef GRUPPE
    #ifdef SCHNITT
    vDeck = gruppe > 63.5 ? eckstueck(int(gruppe - 64.0 + 0.5)) : uDeckkraft[int(gruppe + 0.5)];
    #else
    vDeck = uDeckkraft[int(gruppe + 0.5)];
    #endif
    if (vDeck < 0.004) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  #endif
  #ifdef RAUMFLAECHE
    vLicht = licht; vFein = fein;
  #endif
  #ifdef HELL
    vHell = hell;
  #endif
  #ifdef FUGEN
    vMeter = uv;
  #endif
}`),e.vertexShader=r;let i=e.fragmentShader;i=n(i,`#include <clipping_planes_pars_fragment>`,`#include <clipping_planes_pars_fragment>
${rw}`),i=n(i,`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
  if (vDeck < 0.999 && korn(gl_FragCoord.xy) >= vDeck) discard;`),i=n(i,`#include <color_fragment>`,`#include <color_fragment>
${aw}`),i=n(i,`#include <lights_fragment_maps>`,iw),i=n(i,`#include <dithering_fragment>`,`#include <dithering_fragment>
  gl_FragColor.rgb = min(gl_FragColor.rgb, vec3(14.0));
  if (uAbstandAusgeben > 0.5) gl_FragColor.a = length(vViewPosition);`),e.fragmentShader=i}var sw=3072,cw=`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;function lw(){return new bu({depthTest:!1,depthWrite:!1,uniforms:{uAbend:{value:0}},vertexShader:cw,fragmentShader:`
varying vec2 vUv; uniform float uAbend;
float h(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
float n(vec3 p) { vec3 i = floor(p); vec3 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h(i), h(i + vec3(1,0,0)), f.x), mix(h(i + vec3(0,1,0)), h(i + vec3(1,1,0)), f.x), f.y), mix(mix(h(i + vec3(0,0,1)), h(i + vec3(1,0,1)), f.x), mix(h(i + vec3(0,1,1)), h(i + vec3(1,1,1)), f.x), f.y), f.z); }
float fbm(vec3 p) { float s = 0.0; float a = 0.5; for (int i = 0; i < 5; i++) { s += a * n(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }
void main() {
  float az = vUv.x * 6.2831853; float hoch2 = vUv.y * 2.0 - 1.0; float grad = 70.0 * hoch2 * abs(hoch2); float el = radians(grad); // um den Horizont feiner, dort schaut man hin
  vec3 d = vec3(cos(az) * cos(el), sin(el), sin(az) * cos(el));
  vec3 rund = vec3(cos(az), sin(az), 0.0);
  // Himmel
  float y = max(d.y, 0.0);
  vec3 himmel = mix(vec3(0.96, 1.0, 1.04), vec3(0.55, 0.74, 1.06), smoothstep(0.02, 0.85, y));
  vec3 q = vec3(d.x, d.z, 0.0) / (y + 0.22);
  float w = fbm(q * 1.15 + 3.0); float feiner = fbm(q * 3.4 + 11.0);
  float wolke = smoothstep(0.42, 0.72, w * 0.78 + feiner * 0.26);
  himmel = mix(himmel, vec3(1.12, 1.1, 1.08) * (0.86 + 0.24 * feiner), wolke * 0.85);
  vec3 c = himmel;
  // Häuser in der Ferne
  for (int i = 0; i < 6; i++) {
    float k = float(i); float mitte = k * 1.047 + 0.7 * h(vec3(k, 2.0, 5.0)); float breit = 0.11 + 0.13 * h(vec3(k, 7.0, 1.0)); float hoch = 1.6 + 3.6 * h(vec3(k, 3.0, 9.0));
    float a = mod(az - mitte + 3.1415927, 6.2831853) - 3.1415927;
    if (abs(a) < breit && grad < hoch && grad > -4.0) {
      float art = h(vec3(k, 1.0, 1.0));
      vec3 putz = art < 0.4 ? vec3(0.62, 0.59, 0.53) : art < 0.7 ? vec3(0.45, 0.32, 0.26) : vec3(0.52, 0.53, 0.53);
      putz *= a > breit * 0.35 ? 0.72 : 1.0;
      vec2 g = vec2(a * 57.3 / 0.95, grad / 1.15); vec2 f = fract(g);
      float glas = step(0.26, f.x) * step(f.x, 0.74) * step(0.24, f.y) * step(f.y, 0.76) * step(grad, hoch - 0.6);
      float an = step(0.62, h(vec3(floor(g), k)));
      vec3 scheibe = vec3(0.2, 0.25, 0.3) + uAbend * an * vec3(9.0, 5.6, 2.2);
      c = mix(putz, scheibe, glas);
      if (grad > hoch - 0.25) c = putz * 0.7;
    }
  }
  // Bäume: zwei Reihen mit unruhigem Rand
  for (int r = 0; r < 2; r++) {
    float k = float(r); vec3 s = rund * (2.3 + k * 1.2) + k * 9.0;
    float krone = mix(5.4, 2.6, k) * smoothstep(0.34, 0.66, fbm(s * 1.6)) + 1.5 * fbm(s * 7.0) + 2.6 * (fbm(vec3(rund.xy * 44.0, grad * 0.5) + k * 4.0) - 0.5) - 1.6 + 0.9 * k;
    if (grad < krone && grad > -7.0) {
      float laub = fbm(vec3(rund.xy * 58.0, grad * 1.05) + k * 3.0); float gross = fbm(vec3(rund.xy * 15.0, grad * 0.3) + k * 5.0);
      vec3 gruen = mix(vec3(0.075, 0.095, 0.05), vec3(0.36, 0.40, 0.19), smoothstep(0.28, 0.72, laub * 0.55 + gross * 0.5));
      gruen = mix(gruen, vec3(0.42, 0.37, 0.17), 0.45 * smoothstep(0.5, 0.75, gross));
      gruen *= 0.6 + 0.7 * smoothstep(-5.0, krone, grad);
      float luecke = smoothstep(0.58, 0.7, fbm(vec3(rund.xy * 70.0, grad * 1.5) + 17.0)) * smoothstep(krone * 0.2 - 1.0, krone, grad);
      c = mix(mix(gruen, vec3(0.62, 0.70, 0.76), 0.34 - 0.2 * k), c, luecke * 0.85); // Dunst
    }
  }
  // Wiese und Weg
  if (grad < -2.0) {
    float g = fbm(vec3(rund.xy * 20.0 / max(0.1, -d.y * 4.0), 1.0));
    vec3 wiese = mix(vec3(0.10, 0.16, 0.045), vec3(0.26, 0.33, 0.12), g);
    float weg = smoothstep(-13.5, -12.6, grad) * (1.0 - smoothstep(-10.0, -9.2, grad));
    wiese = mix(wiese, vec3(0.44, 0.42, 0.38), weg);
    c = mix(c, wiese, 1.0 - smoothstep(-6.4, -4.2, grad));
  }
  if (uAbend > 0.5) { // Dämmerung: alles dunkel und blau, am Horizont ein Rest Licht
    float hell = dot(c, vec3(0.3, 0.6, 0.1));
    vec3 lampen = max(c - 1.6, 0.0);
    vec3 abend = mix(vec3(1.25, 0.95, 0.78), vec3(0.42, 0.6, 1.05), smoothstep(-2.0, 24.0, grad)) * (0.55 + 0.45 * hell);
    float istHimmel = smoothstep(0.5, 0.8, hell);
    c = mix(vec3(0.10, 0.13, 0.17) * (0.4 + hell), abend, istHimmel) + lampen;
  }
  gl_FragColor = vec4(c, 1.0);
}`})}function uw(e){return new bu({uniforms:e,vertexShader:`
attribute float gruppe; varying vec3 vWelt; varying vec3 vN; varying float vDeck; varying float vWeit; uniform float uDeckkraft[42];
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0); vWelt = w.xyz; vN = mat3(modelMatrix) * normal; vDeck = uDeckkraft[int(gruppe + 0.5)];
  vec4 mv = viewMatrix * w; vWeit = length(mv.xyz);
  gl_Position = vDeck < 0.004 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * mv;
}`,fragmentShader:`
#include <common>
varying vec3 vWelt; varying vec3 vN; varying float vDeck; varying float vWeit;
uniform vec3 uAuge, uAusblickHell; uniform sampler2D uAusblick; uniform float uAbstandAusgeben;
${TC}
${tw}
${nw}
void main() {
  if (vDeck < 0.999 && korn(gl_FragCoord.xy) >= vDeck) discard;
  vec3 v = normalize(vWelt - uAuge); vec3 n = normalize(vN);
  vec2 uv = vec2(atan(v.z, v.x) / 6.2831853 + 1.0, 0.0);
  float grad = clamp(degrees(asin(clamp(v.y, -1.0, 1.0))) / 70.0, -0.98, 0.98);
  uv.y = 0.5 + 0.5 * sign(grad) * sqrt(abs(grad));
  vec3 c = vec3(0.0); // etwas verwischt
  for (int i = 0; i < 4; i++) c += 0.25 * textureLod(uAusblick, uv + (vec2(float(i & 1), float(i >> 1)) - 0.5) * vec2(1.4 / ${sw}.0, 1.4 / 512.0), 0.6).rgb;
  float k = abs(dot(v, n)); float f = 0.04 + 0.96 * pow(1.0 - k, 5.0); f = 2.0 * f / (1.0 + f);
  c = c * uAusblickHell * (1.0 - f) + f * raumspiegel(vWelt, reflect(v, n), n, 0.06);
  gl_FragColor = vec4(min(c, vec3(14.0)), uAbstandAusgeben > 0.5 ? vWeit : 1.0);
}`})}function dw(e,t){return new bu({uniforms:{...e,uStaerke:{value:t}},vertexShader:`
attribute float gruppe; varying vec3 vN; varying float vDeck; varying float vWeit; uniform float uDeckkraft[42];
void main() {
  vN = mat3(modelMatrix) * normal; vDeck = uDeckkraft[int(gruppe + 0.5)];
  vec4 mv = modelViewMatrix * vec4(position, 1.0); vWeit = length(mv.xyz);
  gl_Position = vDeck < 0.004 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * mv;
}`,fragmentShader:`
varying vec3 vN; varying float vDeck; varying float vWeit; uniform vec3 uLeuchten, uStaerke; uniform float uAbstandAusgeben;
${TC}
void main() {
  if (vDeck < 0.999 && korn(gl_FragCoord.xy) >= vDeck) discard;
  float unten = clamp(-normalize(vN).y, 0.0, 1.0);
  gl_FragColor = vec4(min(uLeuchten * mix(uStaerke.x, uStaerke.y, unten), vec3(14.0)), uAbstandAusgeben > 0.5 ? vWeit : 1.0);
}`})}function fw(e){return new bu({uniforms:e,vertexShader:`
attribute float gruppe; varying vec2 vUv; varying float vDeck; varying float vWeit; uniform float uDeckkraft[42];
void main() { vUv = uv; vDeck = uDeckkraft[int(gruppe + 0.5)]; vec4 mv = modelViewMatrix * vec4(position, 1.0); vWeit = length(mv.xyz); gl_Position = vDeck < 0.004 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * mv; }`,fragmentShader:`
varying vec2 vUv; varying float vDeck; varying float vWeit; uniform float uAbstandAusgeben;
${TC}
float strich(vec2 p, vec2 a, vec2 b) { vec2 q = b - a; return length(p - a - q * clamp(dot(p - a, q) / dot(q, q), 0.0, 1.0)); }
void main() {
  if (vDeck < 0.999 && korn(gl_FragCoord.xy) >= vDeck) discard;
  vec2 p = vec2(vUv.x * 2.0, vUv.y);
  float s = max(abs(p.x - 1.55) - 0.2, abs(p.y - 0.5) - 0.36); // Tür
  float mann = length(p - vec2(1.27, 0.76)) - 0.058;
  mann = min(mann, strich(p, vec2(1.24, 0.64), vec2(1.18, 0.44)) - 0.05);
  mann = min(mann, strich(p, vec2(1.24, 0.62), vec2(1.40, 0.54)) - 0.026); mann = min(mann, strich(p, vec2(1.22, 0.62), vec2(1.07, 0.55)) - 0.026);
  mann = min(mann, strich(p, vec2(1.18, 0.43), vec2(1.33, 0.32)) - 0.032); mann = min(mann, strich(p, vec2(1.33, 0.32), vec2(1.29, 0.16)) - 0.028);
  mann = min(mann, strich(p, vec2(1.17, 0.42), vec2(1.10, 0.26)) - 0.032); mann = min(mann, strich(p, vec2(1.10, 0.26), vec2(0.95, 0.22)) - 0.028);
  s = min(s, mann);
  s = min(s, max(abs(p.y - 0.5) - 0.045, abs(p.x - 0.42) - 0.24));
  s = min(s, min(strich(p, vec2(0.68, 0.5), vec2(0.5, 0.68)), strich(p, vec2(0.68, 0.5), vec2(0.5, 0.32))) - 0.045);
  float w = fwidth(s) + 1e-4;
  vec3 c = mix(vec3(0.94, 0.98, 0.93), vec3(0.0, 0.34, 0.14), smoothstep(-w, w, s)) * 0.62;
  gl_FragColor = vec4(c, uAbstandAusgeben > 0.5 ? vWeit : 1.0);
}`})}var pw=.865,mw=1.6,hw=Math.PI/180,gw=e=>({...e,ziel:e.ziel.clone()}),_w=(e,t=new V)=>t.set(Math.cos(e.azimut)*Math.cos(e.neigung),-Math.sin(e.neigung),Math.sin(e.azimut)*Math.cos(e.neigung)),vw=(e,t=new V)=>_w(e,t).multiplyScalar(-e.abstand).add(e.ziel);function yw(e,t,n,r,i=pw){let a={ziel:new V,azimut:t,neigung:n,abstand:r,weite:i};return a.ziel.copy(_w(a)).multiplyScalar(r).add(e),a}function bw(e,t){let n=e/Math.sqrt(1+t*t);return[n*t,n]}function xw(e,t,n,r,i=0,a=0){vw(e,t.position);let o=function(e){let[t,n]=[15*hw,44*hw],r=Math.max(0,Math.min(1,(Math.abs(e)-t)/(n-t)));return e*r*r*(3-2*r)}(e.neigung),[s,c]=[Math.cos(e.azimut),Math.sin(e.azimut)],l=new V(-c,0,s),u=new V(-s*Math.cos(o),Math.sin(o),-c*Math.cos(o)),d=new V().crossVectors(u,l);t.matrixAutoUpdate=!1,t.matrixWorldAutoUpdate=!1,t.matrix.makeBasis(l,d,u).setPosition(t.position),t.matrixWorld.copy(t.matrix),t.matrixWorldInverse.copy(t.matrix).invert();let[f,p]=bw(e.weite,n/r),m=-Math.tan(e.neigung-o),[h,g]=[t.near,t.far],[_,v]=[i/n*2*f,a/r*2*p];t.projectionMatrix.makePerspective((-f+_)*h,(f+_)*h,(p+m+v)*h,(-p+m+v)*h,h,g),t.projectionMatrixInverse.copy(t.projectionMatrix).invert()}var Sw=new yr().makeScale(1,-1,1),Cw=new yr().makeScale(-1,1,1);function ww(e,t){t.matrixAutoUpdate=!1,t.matrixWorldAutoUpdate=!1,t.matrixWorldInverse.multiplyMatrices(e.matrixWorldInverse,Sw).premultiply(Cw),t.matrixWorld.copy(t.matrixWorldInverse).invert(),t.matrix.copy(t.matrixWorld),t.position.setFromMatrixPosition(t.matrixWorld),t.projectionMatrix.copy(e.projectionMatrix),t.projectionMatrix.elements[8]*=-1,t.projectionMatrixInverse.copy(t.projectionMatrix).invert()}function Tw(e,t,n){let r=(t.azimut-e.azimut)%(2*Math.PI);return r>Math.PI&&(r-=2*Math.PI),r<-Math.PI&&(r+=2*Math.PI),{ziel:e.ziel.clone().lerp(t.ziel,n),azimut:e.azimut+r*n,neigung:e.neigung+(t.neigung-e.neigung)*n,abstand:e.abstand*(t.abstand/e.abstand)**n,weite:e.weite+(t.weite-e.weite)*n}}var Ew=(e,t)=>e.ziel.distanceTo(t.ziel)<1e-4&&Math.abs(e.azimut-t.azimut)<1e-5&&Math.abs(e.neigung-t.neigung)<1e-5&&Math.abs(e.abstand-t.abstand)<1e-4&&Math.abs(e.weite-t.weite)<1e-5,eT=(e,t,n)=>Math.max(t,Math.min(n,e));function tT(e,t){let n=t.rahmen,r=Math.hypot(n.x2-n.x1,n.z2-n.z1,t.hoehe);e.ziel.x=eT(e.ziel.x,n.x1,n.x2),e.ziel.z=eT(e.ziel.z,n.z1,n.z2),e.ziel.y=eT(e.ziel.y,0,t.hoehe),e.abstand=eT(e.abstand,.6,r*2.2),e.neigung=eT(e.neigung,-.45,1.553);let i=(.22-e.ziel.y)/e.abstand;return i>-1&&(e.neigung=Math.max(e.neigung,Math.asin(eT(i,-1,1)))),e}function nT(e,t,n){e.azimut+=t,e.neigung+=n}function rT(e,t){let n=e.abstand*t;n<.6&&e.ziel.addScaledVector(_w(e),Math.min(.3,.6-n)),e.abstand=Math.max(.6,n)}function iT(e,t,n){let r=2*e.abstand*bw(e.weite,1.4)[1],[i,a]=[Math.cos(e.azimut),Math.sin(e.azimut)];e.ziel.x+=a*t*r,e.ziel.z-=i*t*r;let o=Math.max(0,Math.sin(e.neigung));e.ziel.x+=i*n*r*o,e.ziel.z+=a*n*r*o,e.ziel.y+=n*r*(1-o)}var aT=e=>e.map(e=>{let t=e.grad*hw;return{c:Math.cos(t),s:Math.sin(t),x:e.x,z:e.z,min:e.min,max:e.max,gewicht:Math.sqrt(Math.max(.05,(e.max[0]-e.min[0])*(e.max[2]-e.min[2])))}});function oT(e,t,n,r,i,a,o){let[s,c]=[t-e.x,r-e.z],l=[s*e.c+c*e.s,n,-s*e.s+c*e.c],u=[i*e.c+o*e.s,a,-i*e.s+o*e.c],[d,f]=[0,1/0];for(let t=0;t<3;t+=1){if(Math.abs(u[t])<1e-9){if(l[t]<e.min[t]||l[t]>e.max[t])return 1/0;continue}let[n,r]=[(e.min[t]-l[t])/u[t],(e.max[t]-l[t])/u[t]];d=Math.max(d,Math.min(n,r)),f=Math.min(f,Math.max(n,r))}return d<=f?d:1/0}var[sT,cT]=[22,14];function lT(e,t,n,r,i,a,o,s){let[c,l]=[Math.cos(r),Math.sin(r)],u=new Set,[d,f,p,m,h]=[0,0,0,0,0];for(let r=0;r<sT;r+=1){let g=((r+.5)/sT*2-1)*i,[_,v]=[c-l*g,l+c*g],[y,b,x]=[40,-1,0];for(let t of e.waende){let e=_*t.innen[0]+v*t.innen[1];if(e>-1e-6)continue;let r=((t.a[0]-n[0])*t.innen[0]+(t.a[1]-n[1])*t.innen[1])/e,i=(n[0]+_*r-t.a[0])*t.entlang[0]+(n[1]+v*r-t.a[1])*t.entlang[1];r>.01&&r<y&&i>-.01&&i<t.laenge+.01&&(y=r,b=t.nr,x=i)}for(let r=0;r<cT;r+=1){let i=((r+.5)/cT*2-1)*a-o,[c,l]=[y,null];for(let e of t){let t=oT(e,n[0],s,n[1],_,i,v);t<c&&(c=t,l=e)}if(i<0&&s/-i<c){p+=1,d+=Math.min(1,s/-i/5);continue}if(i>0&&(e.hoehe-s)/i<c)continue;if(l){c<1.25?f+=1:u.add(l),d+=Math.min(1,c/5);continue}let g=s+i*c;d+=Math.min(1,c/5),e.waende[b]?.loecher.some(e=>e.art===`fenster`&&x>e.von&&x<e.bis&&g>e.unten&&g<e.oben)?m+=1:e.wandteile.some(e=>e.typ===`tafel`&&e.wand===b&&x>e.von&&x<e.bis&&g>.8&&g<2.2)&&(h+=1)}}let g=sT*cT,_=t.reduce((e,t)=>e+t.gewicht,0),v=0;for(let e of u)v+=e.gewicht;return d/g*.5+.5*Math.min(1,p/g*3)+(_?v/_*1.3:0)+.35*Math.min(1,m/g*9)+.14*Math.min(1,h/g*14)-f/g*2.6}function uT(e,t,n,r,i,a,o,s,c){let l={punkte:-1/0,azimut:r};for(let u=-6;u<=6;u+=1){let d=r+u/6*i,f=lT(e,t,n,d,a,o,s,c)-Math.abs(u)*.006;f>l.punkte&&(l={punkte:f,azimut:d})}return l}var dT=(e,[t,n],r)=>e.some(e=>{let[i,a]=[t-e.x,n-e.z],[o,s]=[i*e.c+a*e.s,-i*e.s+a*e.c];return e.max[1]>r-.45&&e.min[1]<r+.2&&o>e.min[0]-.22&&o<e.max[0]+.22&&s>e.min[2]-.22&&s<e.max[2]+.22}),fT=(e,t)=>Math.atan2(t[1]-e[1],t[0]-e[0]);function pT(e,t,n,r){let[i,a]=bw(pw,r),{rahmen:o,hoehe:s}=t;if(e===`oben`)return mT(t,r);let c=Math.min(11*hw,Math.atan(a*.36)),l=Math.tan(c),u=(e,n)=>{let r=Math.max(1.2,Math.min(Math.hypot(t.mitte[0]-e[0],t.mitte[1]-e[1]),Math.hypot(o.x2-o.x1,o.z2-o.z1)*.6));return{stand:yw(new V(e[0],Math.min(mw,s-.3),e[1]),n.azimut,c,r/Math.cos(c)),punkte:n.punkte}},d=aT(n),f=Math.min(mw,s-.3),p=e=>{let n=null;for(let r of e){if(!pS(t,r.auge[0],r.auge[1])||dT(d,r.auge,f))continue;let e=uT(t,d,r.auge,r.mitte,r.spanne,i,a,l,f);e.punkte-=r.abzug,(!n||e.punkte>n.w.punkte)&&(n={auge:r.auge,w:e})}return n&&u(n.auge,n.w)},m=()=>p(t.waende.flatMap(e=>e.loecher.filter(e=>e.art!==`fenster`).flatMap(t=>{let n=(t.von+t.bis)/2;return[[0,.28],[0,.8],[0,1.3],[-.45,.8],[.45,.8]].map(([t,r])=>({auge:[e.a[0]+e.entlang[0]*(n+t)+e.innen[0]*r,e.a[1]+e.entlang[1]*(n+t)+e.innen[1]*r],mitte:Math.atan2(e.innen[1],e.innen[0]),spanne:62*hw,abzug:r*.09+Math.abs(t)*.08}))}))),h=()=>{let e=t.ecken.flatMap((e,n)=>{let[r,i]=[t.waende[(n+t.waende.length-1)%t.waende.length],t.waende[n]];return[.4,.8,1.25].map(n=>{let a=mS(t,e[0]+(r.innen[0]+i.innen[0])*n,e[1]+(r.innen[1]+i.innen[1])*n,.34);return{auge:a,mitte:fT(a,t.mitte),spanne:34*hw,abzug:(n-.4)*.1}})}),n=e[0];return p(e)??u(n.auge,{punkte:-1,azimut:n.mitte})};return e===`tuer`?m()??h():h()}function mT(e,t){let{rahmen:n,hoehe:r}=e,i=53*hw,a=.56,[o,s]=bw(a,t),[c,l]=[n.x2-n.x1,n.z2-n.z1],u=e.ecken.flatMap(([e,t])=>[new V(e,0,t),new V(e,r,t)]),d=t=>{let c={ziel:new V((n.x1+n.x2)/2,r*.25,(n.z1+n.z2)/2),azimut:t,neigung:i,abstand:1,weite:a},l=_w(c),d=new V(-Math.sin(t),0,Math.cos(t)),f=new V().crossVectors(d,l).negate();f.y<0&&f.negate();let p=e=>e.innen[0]*l.x+e.innen[1]*l.z<.05,m=u.filter(t=>t.y===0||e.waende.some(e=>p(e)&&(Math.hypot(e.a[0]-t.x,e.a[1]-t.z)<1e-6||Math.hypot(e.b[0]-t.x,e.b[1]-t.z)<1e-6))),[h,g]=[.5,200];for(let e=0;e<30;e+=1){let e=(h+g)/2,t=c.ziel.clone().addScaledVector(l,-e),n=!0,[r,i]=[1/0,-1/0];for(let e of m){let a=e.clone().sub(t),s=a.dot(l);if(s<.1||Math.abs(a.dot(d))/s>o*.95){n=!1;break}let c=a.dot(f)/s;r=Math.min(r,c),i=Math.max(i,c)}n&&(i-r)/2>s*.93&&(n=!1),n?g=e:h=e}c.abstand=g;let _=vw(c),[v,y]=[1/0,-1/0];for(let e of m){let t=e.clone().sub(_),n=t.dot(f)/t.dot(l);v=Math.min(v,n),y=Math.max(y,n)}let b=(v+y)/2*c.abstand;c.ziel.addScaledVector(new V(l.x,0,l.z).normalize(),b/Math.sin(i));let x=0;for(let t of e.waende)if(p(t)){for(let e of t.loecher)x+=e.art===`fenster`?(e.bis-e.von)*(e.oben-e.unten):.4;for(let n of e.wandteile)n.wand===t.nr&&n.typ===`tafel`&&(x+=3)}return{stand:c,punkte:x/(1+.05*c.abstand)}},f=t>=1==c>=l?90:0;return[28,-28,152,208].map(e=>d((f+e)*hw)).reduce((e,t)=>t.punkte>e.punkte?t:e)}function hT(e,t,n){return pT(`tuer`,e,t,n).punkte>pT(`ecke`,e,t,n).punkte?`tuer`:`ecke`}function gT(e){return e.waende.flatMap(e=>e.loecher.filter(e=>e.art===`fenster`).map(t=>{let n=t.bis-t.von;return{ecke:[e.a[0]+e.entlang[0]*t.von-e.innen[0]*lS,t.unten,e.a[1]+e.entlang[1]*t.von-e.innen[1]*lS],breit:[e.entlang[0]*n,0,e.entlang[1]*n],hoch:t.oben-t.unten,normale:[e.innen[0],0,e.innen[1]],flaeche:n*(t.oben-t.unten)}}))}function _T(e,t=0){return[(.5+t+e*.7548776662466927)%1,(.5+t*1.7+e*.5698402909980532)%1]}function vT(e,t,n){let r=t*e.reduce((e,t)=>e+t.flaeche,0),i=e[e.length-1];for(let t of e){if(r<t.flaeche){i=t;break}r-=t.flaeche}let a=Math.max(.01,Math.min(.99,r/i.flaeche));return{ort:[i.ecke[0]+i.breit[0]*a,i.ecke[1]+i.hoch*(.02+.96*n),i.ecke[2]+i.breit[2]*a],normale:i.normale}}function yT(e,t,n){let r=Math.max(.02,e),i=Math.sqrt(Math.max(0,1-r*r)),a=2*Math.PI*t;return[i*Math.cos(a),n?r:-r,i*Math.sin(a)]}var bT=new V(0,1,0),xT=new V(1,0,0),[ST,CT,wT,TT]=[new V,new V,new V,new V],ET=new yr,eE=new yr,tE=new yr().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);function nE(e){wT.copy(e).normalize(),ST.crossVectors(Math.abs(wT.y)>.95?xT:bT,wT).normalize(),CT.crossVectors(wT,ST)}function rE(e){ET.set(ST.x,ST.y,ST.z,-ST.dot(e),CT.x,CT.y,CT.z,-CT.dot(e),wT.x,wT.y,wT.z,-wT.dot(e),0,0,0,1)}var iE=function*(e){for(let t=0;t<8;t+=1)yield TT.set(t&1?e.max.x:e.min.x,t&2?e.max.y:e.min.y,t&4?e.max.z:e.min.z)},aE=()=>({ansicht:new yr,linse:new yr,karte:new yr});function oE(e,t,n){nE(TT.set(...e).clone()),rE(new V(0,0,0));let[r,i]=[new V(1/0,1/0,1/0),new V(-1/0,-1/0,-1/0)];for(let e of iE(t))e.applyMatrix4(ET),r.min(e),i.max(e);let a=.03;eE.makeOrthographic(r.x-a,i.x+a,i.y+a,r.y-a,-i.z-a,-r.z+a),n.ansicht.copy(ET),n.linse.copy(eE),n.karte.multiplyMatrices(eE,ET).premultiply(tE)}function sE(e,t,n,r){nE(TT.set(-t[0],-t[1],-t[2]).clone()),rE(new V(...e));let i=4.2,[a,o,s,c,l]=[i,-4.2,i,-4.2,.5];for(let e of iE(n)){e.applyMatrix4(ET);let t=-e.z;l=Math.max(l,t),t<.2?(a=Math.min(a,e.x<0?-4.2:a),o=Math.max(o,e.x>0?i:o),s=Math.min(s,e.y<0?-4.2:s),c=Math.max(c,e.y>0?i:c)):(a=Math.min(a,e.x/t),o=Math.max(o,e.x/t),s=Math.min(s,e.y/t),c=Math.max(c,e.y/t))}let u=e=>Math.max(-4.2,Math.min(i,e));[a,o,s,c]=[u(a-.03),u(o+.03),u(s-.03),u(c+.03)],o-a<.05&&(a-=.05,o+=.05),c-s<.05&&(s-=.05,c+=.05);let d=.12;eE.makePerspective(a*d,o*d,c*d,s*d,d,l+.1),r.ansicht.copy(ET),r.linse.copy(eE),r.karte.multiplyMatrices(eE,ET).premultiply(tE)}var cE=()=>({matrizen:[aE(),aE(),aE(),aE()],lichter:[new mr,new mr,new mr,new mr],fenster:new mr});function lE(e,t,n,r,i){if(t.length){let{ort:a,normale:o}=vT(t,..._T(e));sE(a,o,r,i.matrizen[0]),i.lichter[0].set(...a,1),i.fenster.set(...o,t.reduce((e,t)=>e+t.flaeche,0)*n)}else i.fenster.set(0,1,0,0),i.lichter[0].set(0,1,0,1),sE([0,1,0],[0,0,1],r,i.matrizen[0]);for(let t of[1,2,3]){let n=t<3,a=yT(...n?_T(e*2+t-1,.13):_T(e,.37),n);oE(a,r,i.matrizen[t]),i.lichter[t].set(...a,n?Math.PI:2*Math.PI)}}function uE(e,t,n){let i=n.hoehe*100;return(t?.objekte??[]).map(t=>{let a=s(t,e,r),[o,c]=[t.x/100,t.y/100],l=0;if(a.montage===`decke`&&(l=1),a.montage===`wand`){let e=1/0;for(let t of n.waende){let n=(o-t.a[0])*t.entlang[0]+(c-t.a[1])*t.entlang[1],r=Math.abs((o-t.a[0])*t.innen[0]+(c-t.a[1])*t.innen[1])+Math.max(0,-n,n-t.laenge);r<e&&(e=r,l=wS(t.nr))}}let u=E9(a,t,i)+(`farbe`in a||a.umriss_cm?`|${a.farbe??``}|${JSON.stringify(a.umriss_cm??``)}|${a.form}`:``);return{id:t.id,schluessel:u,angaben:a,teile:()=>iS(a,t,i),x:o,z:c,grad:t.drehung??0,gruppe:l}})}var dE=new yr;function fE(e,t=new yr){return t.makeTranslation(e.x,0,e.z).multiply(dE.makeRotationY(-e.grad*Math.PI/180))}function pE(e,t){let n=new ts;for(let[t,r]of Object.entries(e.attributes))n.setAttribute(t,r);return n.setIndex(e.index),n.setAttribute(`gruppe`,t),n}function mE(e){let t=e.filter(e=>!e.material.transparent),[n,r]=[0,0];for(let{geometrie:e}of t)n+=e.getAttribute(`position`).count,r+=e.index?e.index.count:e.getAttribute(`position`).count;let[i,a]=[new Float32Array(n*3),new Uint32Array(r)],[o,s]=[0,0];for(let{geometrie:e}of t){let t=e.getAttribute(`position`);for(let e=0;e<t.count;e+=1)i[(o+e)*3]=t.getX(e),i[(o+e)*3+1]=t.getY(e),i[(o+e)*3+2]=t.getZ(e);if(e.index)for(let t=0;t<e.index.count;t+=1)a[s++]=o+e.index.getX(t);else for(let e=0;e<t.count;e+=1)a[s++]=o+e;o+=t.count}let c=new ts;return c.setAttribute(`position`,new uo(i,3)),c.setIndex(new uo(a,1)),c.computeBoundingBox(),c}var hE=class{szene;schattenszene;stoffe;schattenstoff;sorten=new Map;stand=new Map;grenzen={min:new V,max:new V,leer:!0};constructor(e,t,n,r){this.szene=e,this.schattenszene=t,this.stoffe=n,this.schattenstoff=r}get(e){return this.stand.get(e)}umriss(e){let t=this.stand.get(e);return t&&this.sorten.get(t.schluessel)?.umriss}kennungen(){return[...this.stand.keys()]}setzen(e){let t=new Map(e.map(e=>[e.id,e])),n=t.size!==this.stand.size;if(!n)for(let[e,r]of t){let t=this.stand.get(e);if(!t||t.x!==r.x||t.z!==r.z||t.grad!==r.grad||t.schluessel!==r.schluessel||t.gruppe!==r.gruppe){n=!0;break}}if(!n)return{geaendert:n,neu:!1};this.stand=t;let r=new Map;for(let t of e){let e=r.get(t.schluessel);e?e.push(t):r.set(t.schluessel,[t])}let i=!1;for(let[e,t]of this.sorten)if(!r.has(e))for(let e of[...t.netze,t.schatten])e.count=0;for(let[e,t]of r){let n=this.sorten.get(e);(!n||n.platz<t.length)&&(n=this.bauen(e,t[0],Math.max(4,Math.ceil(t.length*1.5)),n),i=!0),n.ids=t.map(e=>e.id);let r=new yr;t.forEach((e,t)=>{fE(e,r),r.toArray(n.schatten.instanceMatrix.array,t*16),n.gruppen.setX(t,e.gruppe)}),n.schatten.instanceMatrix.needsUpdate=!0,n.gruppen.needsUpdate=!0;for(let e of[...n.netze,n.schatten])e.count=t.length}return this.vermessen(),{geaendert:n,neu:i}}bauen(e,t,n,r){if(r)for(let e of[...r.netze,r.schatten])e.removeFromParent(),e.dispose();let i=t.teile(),a=new cc(new Float32Array(n),1);a.setUsage(Tt);let o=r?.umriss??mE(i),s=new gc(o,this.schattenstoff,n);s.instanceMatrix.setUsage(Tt),s.frustumCulled=!1,this.schattenszene.add(s);let c={platz:n,ids:[],netze:i.map(t=>{let r=new gc(pE(t.geometrie,a),this.stoffe.moebel(t.material),n);return r.instanceMatrix=s.instanceMatrix,r.frustumCulled=!1,r.userData.moebel=e,t.material.transparent&&(r.renderOrder=2),this.szene.add(r),r}),schatten:s,umriss:o,gruppen:a};return this.sorten.set(e,c),c}vermessen(){let{min:e,max:t}=this.grenzen;e.setScalar(1/0),t.setScalar(-1/0);let[n,r]=[new V,new yr];for(let i of this.stand.values()){let a=this.sorten.get(i.schluessel)?.umriss.boundingBox;if(a&&!a.isEmpty()){fE(i,r);for(let i=0;i<8;i+=1)n.set(i&1?a.max.x:a.min.x,i&2?a.max.y:a.min.y,i&4?a.max.z:a.min.z).applyMatrix4(r),e.min(n),t.max(n)}}this.grenzen.leer=e.x>t.x}zeigen(e){for(let t of this.sorten.values())for(let n of t.netze)n.visible=e}entsorgen(){for(let e of this.sorten.values())for(let t of[...e.netze,e.schatten])t.removeFromParent(),t.dispose();for(let e of this.sorten.values())e.umriss.dispose();this.sorten.clear(),this.stand.clear()}},gE={schnitt:{color:`#aeb0aa`,roughness:.95},sockel:{color:`#6d6f6d`,roughness:.5},rahmen:{color:`#dddcd6`,roughness:.42},dichtung:{color:`#1b1c1c`,roughness:.8},fensterbank:{color:`#cfcdc6`,roughness:.36},griff:{color:`#b9bcbe`,roughness:.34,metalness:1},zarge:{color:`#777c7d`,roughness:.48},tuerblatt:{color:`#c9b08a`,roughness:.46},heizung:{color:`#e4e3dd`,roughness:.38},dunkel:{color:`#1f2021`,roughness:.75},tafelflaeche:{color:`#22453a`,roughness:.72},alu:{color:`#b5b8b9`,roughness:.4,metalness:1},kreide:{color:`#efeee8`,roughness:1},weiss:{color:`#e6e5df`,roughness:.46},linse:{color:`#0c0d10`,roughness:.08},stuetze:{color:`#b5b3ac`,roughness:.85},schwamm:{color:`#c9a24a`,roughness:1},"flur-boden":{color:`#7b7d7a`,roughness:.6},"flur-wand":{color:`#d9d7cf`,roughness:1},"flur-decke":{color:`#cfcdc5`,roughness:1}},_E=new Set([`schnitt`,`kreide`,`schwamm`,`stuetze`,`flur-boden`,`flur-wand`,`flur-decke`,`dichtung`,`laibung`]),vE=new Set([`laibung`,`rahmen`,`dichtung`,`fensterbank`]),yE=[`map`,`normalMap`,`roughnessMap`,`metalnessMap`,`emissiveMap`,`alphaMap`,`aoMap`,`bumpMap`],bE=class{werte;anisotropie;bilder=new Map;fertig=new Map;constructor(e,t){this.werte=e,this.anisotropie=t}bild(e){let t=this.bilder.get(e);if(!t){let n=e.clone();n.anisotropy=Math.min(this.anisotropie,Math.max(1,e.anisotropy)),n.needsUpdate=!0,t={kopie:n,stand:e.source.version},this.bilder.set(e,t)}return t.kopie}auffrischen(){let e=!1;for(let[t,n]of this.bilder)t.source.version!==n.stand&&(n.stand=t.source.version,n.kopie.dispose(),n.kopie.needsUpdate=!0,e=!0);return e}beleuchtet(e,t){let n=e.clone(),r=n;for(let e of yE){let t=r[e];t instanceof pr&&(r[e]=this.bild(t))}n.defines={...n.defines,...t};let[i,a]=[e.onBeforeCompile,e.customProgramCacheKey];return n.onBeforeCompile=(t,n)=>{i.call(e,t,n),ow(t,this.werte)},n.customProgramCacheKey=()=>`raum|${a.call(e)}`,n}einmal(e,t){let n=this.fertig.get(e);return n||(n=t(),this.fertig.set(e,n)),n}moebel(e){return this.einmal(e,()=>this.beleuchtet(e,{GRUPPE:``}))}raum(e,t){return this.einmal(`${e}/${t}`,()=>{if(e===`decke`)return this.beleuchtet(fy(),{RAUMFLAECHE:``,GRUPPE:``,MATT:``,FUGEN:``});if(e===`wand`)return this.beleuchtet(dy(t),{RAUMFLAECHE:``,GRUPPE:``,MATT:``});let n=uy(t);return this.beleuchtet(n,{RAUMFLAECHE:``,...n.roughness<.99?{SPIEGELBODEN:``}:{MATT:``}})})}einbau(e,t){return this.einmal(`einbau/${e}/${e===`laibung`?t:``}`,()=>{if(e===`scheibe`)return uw(this.werte);if(e===`schild`)return fw(this.werte);if(e===`leuchtfeld`)return dw(this.werte,new V(.62,.8,0));if(e===`roehre`)return dw(this.werte,new V(1.5,1.5,0));if(e===`raster`)return dw(this.werte,new V(.34,.2,0));let n=e.startsWith(`flur`),r=e===`laibung`?dy(t):new W(gE[e]??{color:`#cccccc`}),i=this.beleuchtet(r,{GRUPPE:``,..._E.has(e)?{MATT:``}:{},...n?{FLUR:``}:{},...e===`schnitt`?{SCHNITT:``}:{},...vE.has(e)?{HELL:``}:{}});return(n||e===`schnitt`)&&(i.side=2),i})}entsorgen(){for(let e of this.fertig.values())e.dispose();for(let{kopie:e}of this.bilder.values())e.dispose();this.fertig.clear(),this.bilder.clear()}},xE=.74,SE=.82,CE=xE*SE,wE=[.78,.765,.735],TE=(e,t)=>[t[0]*e,t[1]*e,t[2]*e],EE=(e,t=0)=>.2126*e[t]+.7152*e[t+1]+.0722*e[t+2];function eD(e,t){return t===`abend`?{zeit:t,himmel:TE(26,[.4,.62,1.2]),horizont:TE(9,[.62,.72,1]),grund:TE(4,[.8,.85,1]),sonne:null,leuchten:TE(430,[1.13,.98,.72])}:{zeit:t,himmel:TE(4300,[.9,.98,1.1]),horizont:TE(1500,[.86,1,.74]),grund:TE(950,[.95,1,.86]),sonne:{zu:tD(e),farbe:TE(7e3,[1.1,1,.84])},leuchten:TE(e.waende.some(e=>e.loecher.some(e=>e.art===`fenster`))?180:330,[1.13,.98,.74])}}function tD(e){let t=yS(e.waende),n=38*Math.PI/180,r=37*Math.PI/180,[i,a]=[-t.innen[0],-t.innen[1]],[o,s]=[Math.cos(n),Math.sin(n)];return[(i*o-a*s)*Math.cos(r),Math.sin(r),(i*s+a*o)*Math.cos(r)]}var nD=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)};function rD(e,t,n){let r=nD(-.06,.03,t),i=nD(.08,.3,t),a=.82+.36*Math.max(0,t);for(let t=0;t<3;t+=1){let o=e.grund[t]+(e.horizont[t]-e.grund[t])*r;n[t]=o+(e.himmel[t]*a-o)*i}return n}function iD(e,t,n,r,i){for(let a of e.waende){let o=t[0]*a.innen[0]+t[2]*a.innen[1];if(o>-1e-4||!a.loecher.length)continue;let s=-((n-a.a[0])*a.innen[0]+(i-a.a[1])*a.innen[1]+lS)/o;if(s<=0)continue;let[c,l,u]=[n+t[0]*s,r+t[1]*s,i+t[2]*s],d=(c-a.a[0])*a.entlang[0]+(u-a.a[1])*a.entlang[1];for(let t of a.loecher)if(t.art===`fenster`&&d>t.von&&d<t.bis&&l>t.unten&&l<t.oben)return e.konvex||_S(e,n,i,c+a.innen[0]*.2,u+a.innen[1]*.2)?1:0}return 0}function aD(e){let t=()=>new Float64Array(e);return{n:0,x:t(),y:t(),z:t(),nx:t(),ny:t(),nz:t(),a:t(),ecken:new Float64Array(e*12),farbe:new Float64Array(e*3)}}function oD(e,t,n,r,i,a,o){let s=e.n;e.x[s]=t[0],e.y[s]=t[1],e.z[s]=t[2],e.nx[s]=i[0],e.ny[s]=i[1],e.nz[s]=i[2],e.a[s]=4*Math.hypot(n[0],n[1],n[2])*Math.hypot(r[0],r[1],r[2])*a,[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([i,a],o)=>{for(let c=0;c<3;c+=1)e.ecken[s*12+o*3+c]=t[c]+n[c]*i+r[c]*a});for(let t=0;t<3;t+=1)e.farbe[s*3+t]=o[t];e.n+=1}function sD(e,t,n,r,i,a,o,s){let c=0,l=o[s+9]-e,u=o[s+10]-t,d=o[s+11]-n,f=Math.sqrt(l*l+u*u+d*d);for(let p=0;p<12;p+=3){let m=o[s+p]-e,h=o[s+p+1]-t,g=o[s+p+2]-n,_=Math.sqrt(m*m+h*h+g*g),v=u*g-d*h,y=d*m-l*g,b=l*h-u*m,x=Math.sqrt(v*v+y*y+b*b);if(x>1e-12&&f>1e-9&&_>1e-9){let e=(l*m+u*h+d*g)/(f*_);c+=Math.acos(e>1?1:e<-1?-1:e)*(v*r+y*i+b*a)/x}l=m,u=h,d=g,f=_}return Math.abs(c)/(2*Math.PI)}function cD(e,t,n,r,i,a,o,s){let c=e.x[t]-n,l=e.y[t]-r,u=e.z[t]-i,d=c*a+l*o+u*s;if(d<=0)return 0;let f=-(c*e.nx[t]+l*e.ny[t]+u*e.nz[t]);if(f<=0)return 0;let p=c*c+l*l+u*u,m=e.a[t];if(p<5*m){let c=t*12;for(let t=0;t<12;t+=3)if((e.ecken[c+t]-n)*a+(e.ecken[c+t+1]-r)*o+(e.ecken[c+t+2]-i)*s<-.02)return d*f*m/(p*(Math.PI*p+m));return sD(n,r,i,a,o,s,e.ecken,c)}return d*f*m/(p*(Math.PI*p+m))}var lD={tag:.5,abend:.42};function*uD(e,t,n=1){let{x1:r,x2:i,z1:a,z2:o}=e.rahmen,{hoehe:s}=e,c=e.waende.reduce((e,t)=>e+t.laenge,0),l=2*e.flaeche+c*s,u=Math.max(.3,Math.sqrt(l/(1100*n))),[d,f]=[Math.max(2,Math.round((i-r)/u)),Math.max(2,Math.round((o-a)/u))],p=Math.max(3,Math.round(s/u)),m=e.waende.map(e=>Math.max(1,Math.round(e.laenge/u))),h=aD(2*d*f+m.reduce((e,t)=>e+t,0)*p),[g,_]=[(i-r)/d,(o-a)/f],v=TE(.95,e.farben.boden),y=TE(.93,e.farben.wand);for(let t=0;t<d;t+=1)for(let n=0;n<f;n+=1){let i=0;for(let o=0;o<5;o+=1)for(let s=0;s<5;s+=1)pS(e,r+(t+(o+.5)/5)*g,a+(n+(s+.5)/5)*_)&&(i+=.04);if(i<.03)continue;let[o,c]=i>.99?[r+(t+.5)*g,a+(n+.5)*_]:mS(e,r+(t+.5)*g,a+(n+.5)*_,.05);oD(h,[o,0,c],[g/2,0,0],[0,0,_/2],[0,1,0],i,v),oD(h,[o,s,c],[g/2,0,0],[0,0,_/2],[0,-1,0],i,wE)}let b=h.n;e.waende.forEach((t,n)=>{let[r,i]=[t.laenge/m[n],s/p];for(let a=0;a<m[n];a+=1)for(let n=0;n<p;n+=1){let[o,s]=[(a+.5)*r,(n+.5)*i],c=[...y],l=(e,t)=>{let n=Math.max(0,Math.min(o+r/2,e.bis)-Math.max(o-r/2,e.von))/r*(Math.max(0,Math.min(s+i/2,e.oben)-Math.max(s-i/2,e.unten))/i);for(let e=0;e<3;e+=1)c[e]+=(t[e]-c[e])*n};for(let e of t.loecher)l(e,e.art===`fenster`?[.16,.17,.18]:[.5,.48,.45]);for(let n of e.wandteile)n.wand===t.nr&&n.typ===`tafel`&&l(n,[.05,.12,.085]);oD(h,[t.a[0]+t.entlang[0]*o,s,t.a[1]+t.entlang[1]*o],[t.entlang[0]*r/2,0,t.entlang[1]*r/2],[0,i/2,0],[t.innen[0],0,t.innen[1]],1,c)}}),yield;let x=e.waende.flatMap(e=>e.loecher.filter(e=>e.art===`fenster`).map(t=>({w:e,l:t}))),S=x.map(({l:e})=>[Math.max(1,Math.round((e.bis-e.von)/.55)),Math.max(1,Math.round((e.oben-e.unten)/.5))]),C=aD(S.reduce((e,[t,n])=>e+t*n,0));x.forEach(({w:e,l:t},n)=>{let[r,i]=S[n],[a,o]=[(t.bis-t.von)/r,(t.oben-t.unten)/i];for(let n=0;n<r;n+=1)for(let r=0;r<i;r+=1){let[i,s]=[t.von+(n+.5)*a,t.unten+(r+.5)*o];oD(C,[e.a[0]+e.entlang[0]*i-e.innen[0]*lS,s,e.a[1]+e.entlang[1]*i-e.innen[1]*lS],[e.entlang[0]*a/2,0,e.entlang[1]*a/2],[0,o/2,0],[e.innen[0],0,e.innen[1]],xE*SE,[1,1,1])}});let w=aD(e.leuchten.length);for(let t of e.leuchten)oD(w,[t.x,s-.005,t.z],[t.entlang[0]*t.laenge/2,0,t.entlang[1]*t.laenge/2],[-t.entlang[1]*t.breite/2,0,t.entlang[0]*t.breite/2],[0,-1,0],1,[1,1,1]);let T=w.a.reduce((e,t)=>e+t,0),E=TE(e.flaeche/(Math.PI*T*.62),t.leuchten),D=e.konvex?null:e,O=[0,0,0],k=(e,n,r,i,a,o,s,c)=>{let[l,u,d]=[0,0,0];for(let s=0;s<C.n;s+=1){let c=cD(C,s,e,n,r,i,a,o);if(c<=0||D&&!_S(D,e,r,C.x[s]+C.nx[s]*.2,C.z[s]+C.nz[s]*.2))continue;let f=C.y[s]-n;rD(t,f/Math.sqrt((C.x[s]-e)**2+f*f+(C.z[s]-r)**2),O);let p=c*Math.PI*xE*SE*(C.a[s]>0);l+=O[0]*p,u+=O[1]*p,d+=O[2]*p}for(let t=0;t<w.n;t+=1){let s=cD(w,t,e,n,r,i,a,o)*Math.PI;s<=0||D&&!_S(D,e,r,w.x[t],w.z[t])||(l+=E[0]*s,u+=E[1]*s,d+=E[2]*s)}s[c]=l,s[c+1]=u,s[c+2]=d};for(let e=0;e<C.n;e+=1)C.a[e]/=xE*SE;let A=h.n,j=new Float64Array(A*3);for(let n=0;n<A;n+=1){if(k(h.x[n]+h.nx[n]*.01,h.y[n]+h.ny[n]*.01,h.z[n]+h.nz[n]*.01,h.nx[n],h.ny[n],h.nz[n],j,n*3),t.sonne){let r=t.sonne.zu,i=h.nx[n]*r[0]+h.ny[n]*r[1]+h.nz[n]*r[2];if(i>0){let a=0;for(let t=0;t<4;t+=1)for(let i=0;i<4;i+=1){let[o,s]=[(t+.5)/4,(i+.5)/4],c=n*12,l=e=>h.ecken[c+e]+(h.ecken[c+3+e]-h.ecken[c+e])*o+(h.ecken[c+9+e]-h.ecken[c+e])*s;a+=iD(e,r,l(0),l(1),l(2))/16}for(let e=0;e<3;e+=1)j[n*3+e]+=t.sonne.farbe[e]*i*a*xE*SE}}n%60==59&&(yield)}let M=new Float32Array(A*A);for(let e=0;e<A;e+=1){let[t,n,r]=[h.x[e]+h.nx[e]*.01,h.y[e]+h.ny[e]*.01,h.z[e]+h.nz[e]*.01];for(let i=0;i<A;i+=1){if(e===i)continue;let a=cD(h,i,t,n,r,h.nx[e],h.ny[e],h.nz[e]);a>0&&(!D||_S(D,t,r,h.x[i]+h.nx[i]*.01,h.z[i]+h.nz[i]*.01))&&(M[e*A+i]=a)}e%40==39&&(yield)}let N=new Float64Array(A*3);for(let e=0;e<A*3;e+=1)N[e]=j[e]*h.farbe[e];for(let e=0;e<5;e+=1){let e=new Float64Array(A*3);for(let t=0;t<A;t+=1){let[n,r,i,a]=[0,0,0,0],o=t*A;for(let e=0;e<A;e+=1){let t=M[o+e];a+=t,n+=t*N[e*3],r+=t*N[e*3+1],i+=t*N[e*3+2]}let s=a>1.02?1/a:1;e[t*3]=h.farbe[t*3]*(j[t*3]+n*s),e[t*3+1]=h.farbe[t*3+1]*(j[t*3+1]+r*s),e[t*3+2]=h.farbe[t*3+2]*(j[t*3+2]+i*s)}N.set(e),yield}let ee=Math.max(.16,Math.sqrt(l/(8200*n))),P=xS(e,{boden:ee*.85,decke:ee*1.25,wand:ee}),te=new Float32Array(P.breite*P.hoehe*4),ne=0,re=function*(e,t,n){for(let r=0;r<e.h;r+=1)for(let i=0;i<e.b;i+=1){let a=t(i/(e.b-1),r/(e.h-1)),[o,s,c]=[a[0]+n[0]*.004,a[1]+n[1]*.004,a[2]+n[2]*.004],l=((e.y+r)*P.breite+e.x+i)*4;k(o,s,c,n[0],n[1],n[2],te,l);let[u,d,f,p]=[0,0,0,0];for(let e=0;e<A;e+=1){let t=cD(h,e,o,s,c,n[0],n[1],n[2]);t<=0||D&&!_S(D,o,c,h.x[e]+h.nx[e]*.01,h.z[e]+h.nz[e]*.01)||(p+=t,u+=t*N[e*3],d+=t*N[e*3+1],f+=t*N[e*3+2])}let m=p>1.02?1/p:1;te[l]+=u*m,te[l+1]+=d*m,te[l+2]+=f*m,te[l+3]=1,(ne+=1)%80==0&&(yield)}},ie=(t,n,s)=>{let[c,l]=[r+Math.max(.015,Math.min(i-r-.015,t*(i-r))),a+Math.max(.015,Math.min(o-a-.015,n*(o-a)))],u=mS(e,c,l,.015);return[u[0],s,u[1]]};yield*re(P.boden,(e,t)=>ie(e,t,0),[0,1,0]),yield*re(P.decke,(e,t)=>ie(e,t,s),[0,-1,0]);for(let[t,n]of e.waende.entries())yield*re(P.waende[t],(e,t)=>{let r=Math.max(.015,Math.min(n.laenge-.015,e*n.laenge));return[n.a[0]+n.entlang[0]*r,Math.max(.015,Math.min(s-.015,t*s)),n.a[1]+n.entlang[1]*r]},[n.innen[0],0,n.innen[1]]);let[ae,oe]=[0,0],se=[0,0,0];for(let e=0;e<A;e+=1){let t=h.a[e]*(e<b?.8:1),[n,r]=[Math.max(.02,EE(h.farbe,e*3)),EE(N,e*3)];ae+=Math.log(Math.max(1e-4,r/n*.62*(n/.62)**.22))*t,oe+=t;for(let n=0;n<3;n+=1)se[n]+=N[e*3+n]/Math.max(1e-6,h.farbe[e*3+n])*t}let ce=EE(se),le=se.map(e=>(ce/Math.max(1e-9,e))**.72),ue=lD[t.zeit]*Math.PI/Math.exp(ae/oe)/Math.PI,de=le.map(e=>e*ue*Math.PI);for(let e=0;e<te.length;e+=4)te[e]*=de[0],te[e+1]*=de[1],te[e+2]*=de[2];CS(P,te);let fe=e=>[e[0]*de[0],e[1]*de[1],e[2]*de[2]],pe=xS(e,{boden:Math.max(.35,u),decke:Math.max(.35,u),wand:Math.max(.3,u*.8)}),me=new Float32Array(pe.breite*pe.hoehe*4),he=(e,t,n,r,i,a)=>{for(let o=0;o<e.h;o+=1)for(let s=0;s<e.b;s+=1){let c=i(s/(e.b-1),o/(e.h-1)),l=[0,0,0],d=0;for(let e=t;e<n;e+=r){let t=(h.x[e]-c[0])**2+(h.y[e]-c[1])**2+(h.z[e]-c[2])**2,n=Math.exp(-t/(.5*u*u))+1e-9;d+=n;for(let t=0;t<3;t+=1)l[t]+=n*N[e*3+t]}let f=l.map(e=>e/d/Math.PI);a?.(c,f);let p=((e.y+o)*pe.breite+e.x+s)*4;for(let e=0;e<3;e+=1)me[p+e]=f[e]*de[e];me[p+3]=1}},ge=.42;he(pe.boden,0,b,2,(e,t)=>ie(e,t,0)),he(pe.decke,1,b,2,(e,t)=>ie(e,t,s),(e,t)=>{for(let n=0;n<w.n;n+=1){let r=w.a[n]*Math.exp(-((w.x[n]-e[0])**2+(w.z[n]-e[2])**2)/(2*ge*ge))/(2*Math.PI*ge*ge);for(let e=0;e<3;e+=1)t[e]+=E[e]*r}});let _e=b;for(let[t,n]of e.waende.entries()){let e=_e+m[t]*p;he(pe.waende[t],_e,e,1,(e,t)=>[n.a[0]+n.entlang[0]*e*n.laenge,t*s,n.a[1]+n.entlang[1]*e*n.laenge]),_e=e}CS(pe,me);let ve=0;for(let e=0;e<A;e+=1)ve+=EE([0,1,2].map(t=>N[e*3+t]/Math.max(1e-6,h.farbe[e*3+t])*de[t]))*h.a[e]/l;return{lage:{...t,himmel:fe(t.himmel),horizont:fe(t.horizont),grund:fe(t.grund),leuchten:fe(t.leuchten),sonne:t.sonne&&{zu:t.sonne.zu,farbe:TE(SE,fe(t.sonne.farbe))}},atlas:P,karte:te,grob:pe,leuchtdichte:me,leuchten:fe(E),mittel:ve,faktor:de}}async function dD(e,t,n,r=10){let i=uD(e,t);for(;;){let e=performance.now()+r;for(;performance.now()<e;){let e=i.next();if(e.done)return e.value}if(await new Promise(e=>{setTimeout(e,0)}),!n())return null}}var fD={hoch:{punkte:23e5,msaa:4,schatten:1024,gruppen:180,durchgaenge:96,spiegel:.5},mittel:{punkte:13e5,msaa:4,schatten:1024,gruppen:110,durchgaenge:64,spiegel:.4},niedrig:{punkte:7e5,msaa:0,schatten:512,gruppen:60,durchgaenge:40,spiegel:0}},pD=`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,mD=class{r;form=new ts;netz;kamera=new xd;constructor(e){this.r=e,this.form.setAttribute(`position`,new uo(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.form.setAttribute(`uv`,new uo(new Float32Array([0,0,2,0,0,2]),2)),this.netz=new ic(this.form),this.netz.frustumCulled=!1}zeichnen(e,t){this.netz.material=e,this.r.setRenderTarget(t),this.r.render(this.netz,this.kamera)}entsorgen(){this.form.dispose()}},hD=e=>{let t=new Uint16Array(e.length);for(let n=0;n<e.length;n+=1)t[n]=Sf.toHalfFloat(Math.min(6e4,e[n]));return t};function gD(e,t){let n=new sc(hD(t),e.breite,e.hoehe,M,w);return n.minFilter=m,n.magFilter=m,n.needsUpdate=!0,n}var _D={blending:5,blendEquation:100,blendSrc:213,blendDst:214,blendSrcAlpha:213,blendDstAlpha:214,transparent:!0,depthTest:!1,depthWrite:!1},vD=new Map,yD=class{werte=wC();r;form=null;licht=null;stand=null;guete;rahmenZeigen=!0;bericht={lichtMs:0,bilder:0,gruppen:0};szene=new ra;schattenszene=new ra;auswahlszene=new ra;stoffe;moebel;lauf;kamera=new Td(50,1,.06,160);spiegelkamera=new Td(50,1,.06,160);lichtkamera=new Td;gruppe=cE();sonne=aE();schattenstoff=new ps({side:2,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.4,polygonOffsetUnits:3});auswahlstoff=new ps({color:0xffffff,side:2});sucher=new gf;suchnetz=new ic(void 0,this.auswahlstoff);raumteile=[];boden=null;felder=[];feste=new va;kiste=new va;schattenbild;sonnenbild;feinbild=null;glatt=null;gittersumme=null;gittergrund=null;gitterfertig=null;orte=null;bild=null;summe=null;spiegel=null;schein=null;maske=null;ausblick;sonde=null;schwarz=new Cc;lichttexturen=[];feinflaeche=null;feinstoff;glattstoff;gitterstoff;gitterschluss;mischstoff;scheinstoff=oS();ausgabestoff=sS();ausblickstoff=lw();flachkamera=new xd;breite=1;hoehe=1;gruppenNr=0;lichtstand=0;ersterStand=!0;durchgang=0;bildAlt=!0;ruhtSeit=0;letzterTakt=0;gezeichneterStand=null;fahrt=null;deck=new Float32Array(42).fill(1);tempo=3;auswahl=[];entsorgt=!1;constructor(e,t=`hoch`){this.guete=t,this.r=new o0({canvas:e,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:`high-performance`}),this.r.autoClear=!1,this.r.outputColorSpace=bt,this.r.toneMapping=0,this.r.setPixelRatio(1),this.lauf=new mD(this.r),this.stoffe=new bE(this.werte,Math.min(8,this.r.capabilities.getMaxAnisotropy())),this.moebel=new hE(this.szene,this.schattenszene,this.stoffe,this.schattenstoff),this.schattenbild=this.tiefenbild(fD[t].schatten*2),this.sonnenbild=this.tiefenbild(2048),this.ausblick=new gr(sw,512,{type:w,depthBuffer:!1,minFilter:g,magFilter:m,generateMipmaps:!0,wrapS:c,wrapT:l});let n={...this.werte,uOrte:{value:null},uVolHoehe:{value:new B},uOhneSchatten:{value:0}};this.feinstoff=new bu({glslVersion:Et,uniforms:n,..._D,vertexShader:`in vec3 ort; in vec3 richtung; out vec3 vOrt; flat out vec3 vRichtung; void main() { vOrt = ort; vRichtung = richtung; gl_Position = vec4(position, 1.0); }`,fragmentShader:`precision highp sampler2DShadow; in vec3 vOrt; flat in vec3 vRichtung; layout(location = 0) out vec4 aMit; layout(location = 1) out vec4 aOhne;
${EC}
${ew}
void main() { vec3 mit; vec3 ohne; lichtgruppe(vOrt + vRichtung * 0.012, vRichtung, mit, ohne); aMit = vec4(mit, 1.0); aOhne = vec4(ohne, 1.0); }`}),this.glattstoff=new bu({glslVersion:Et,uniforms:{uMit:{value:null},uOhne:{value:null},uMass:{value:new B(1,1)},uZweiter:{value:0}},depthTest:!1,depthWrite:!1,blending:0,vertexShader:`in vec4 blatt; in float weit; flat out vec4 vBlatt; flat out float vWeit; void main() { vBlatt = blatt; vWeit = weit; gl_Position = vec4(position, 1.0); }`,fragmentShader:`flat in vec4 vBlatt; flat in float vWeit; layout(location = 0) out vec4 aus; uniform sampler2D uMit, uOhne; uniform vec2 uMass; uniform float uZweiter;
vec3 anteil(vec2 px) { vec2 uv = clamp(px, vBlatt.xy, vBlatt.zw) / uMass; vec3 m = textureLod(uMit, uv, 0.0).rgb; return uZweiter > 0.5 ? m : clamp((m + 1e-3) / (textureLod(uOhne, uv, 0.0).rgb + 1e-3), 0.0, 1.0); }
void main() {
  vec3 hier = anteil(gl_FragCoord.xy); vec3 summe = hier; float gewicht = 1.0;
  float weit = uZweiter > 0.5 ? vWeit : vWeit * 0.36; float kante = uZweiter > 0.5 ? 0.075 : 0.14;
  for (int i = 0; i < 24; i++) {
    float r = sqrt((float(i) + 0.5) / 24.0); float a = float(i) * 2.39996323 + uZweiter * 1.1;
    vec3 da = anteil(gl_FragCoord.xy + weit * r * vec2(cos(a), sin(a)));
    float d = (da.g - hier.g) / kante; float w = exp(-d * d - 1.2 * r * r);
    summe += da * w; gewicht += w;
  }
  aus = vec4(summe / gewicht, 1.0);
}`}),this.gitterstoff=new bu({glslVersion:Et,uniforms:n,..._D,vertexShader:`void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`precision highp sampler2DShadow; layout(location = 0) out vec4 aMit; layout(location = 1) out vec4 aOhne;
uniform highp sampler2D uOrte; uniform vec3 uVolGitter; uniform vec2 uVolHoehe; uniform float uOhneSchatten;
${EC}
${ew}
void main() {
  ivec2 px = ivec2(gl_FragCoord.xy); ivec3 g = ivec3(uVolGitter + 0.5);
  int f = px.x / g.x; ivec3 c = ivec3(px.x - f * g.x, px.y / g.z, px.y % g.z);
  vec2 xz = texelFetch(uOrte, ivec2(c.x, c.z), 0).xy;
  vec3 p = vec3(xz.x, uVolHoehe.x + uVolHoehe.y * float(c.y), xz.y);
  vec3 n = f == 0 ? vec3(1.0, 0.0, 0.0) : f == 1 ? vec3(-1.0, 0.0, 0.0) : f == 2 ? vec3(0.0, 1.0, 0.0) : f == 3 ? vec3(0.0, -1.0, 0.0) : f == 4 ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 0.0, -1.0);
  vec3 mit; vec3 ohne; lichtgruppe(p, n, mit, ohne);
  // Anteil der Richtungen, in die der Punkt frei sieht. Fast null heißt: Er steckt in einem Möbel
  float frei = uOhneSchatten > 0.5 ? 1.0 : 0.25 * (schatten(0, p) + schatten(1, p) + schatten(2, p) + schatten(3, p));
  aMit = vec4(uOhneSchatten > 0.5 ? ohne : mit, frei); aOhne = vec4(ohne, 1.0);
}`}),this.gitterschluss=new bu({uniforms:{uMit:{value:null},uOhne:{value:null},uGrundgitter:{value:null}},vertexShader:pD,depthTest:!1,depthWrite:!1,blending:0,fragmentShader:`varying vec2 vUv; uniform sampler2D uMit, uOhne, uGrundgitter;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy); vec4 m = texelFetch(uMit, p, 0); vec3 o = texelFetch(uOhne, p, 0).rgb; vec3 g = texelFetch(uGrundgitter, p, 0).rgb;
  float v = smoothstep(0.015, 0.16, m.a) + 0.002;
  gl_FragColor = vec4(g * clamp((m.rgb + 1e-3) / (o + 1e-3), 0.0, 1.0) * v, v);
}`}),this.mischstoff=new bu({uniforms:{uBild:{value:null}},vertexShader:pD,fragmentShader:`varying vec2 vUv; uniform sampler2D uBild; void main() { gl_FragColor = texture2D(uBild, vUv); }`,..._D})}leeren(e){this.r.setRenderTarget(e),this.r.clear(!1,!0,!1)}tiefenbild(e){let t=new gr(e,e,{format:P,type:_,minFilter:d,magFilter:d,generateMipmaps:!1}),n=new wc(e,e,S);return n.compareFunction=515,n.minFilter=m,n.magFilter=m,t.depthTexture=n,this.leeren(t),t}async raumBauen(e,t,n=()=>!0){let r=vS(e),i=performance.now(),a=`${t}|${JSON.stringify([e.ecken_cm,e.hoehe_cm,e.oeffnungen,e.festes,e.oberflaechen])}`,o=vD.get(a);if(!o){let e=await dD(r,eD(r,t),()=>n()&&!this.entsorgt);if(!e)return!1;o=e,vD.set(a,o),vD.size>5&&vD.delete(vD.keys().next().value)}return!n()||this.entsorgt?!1:(this.bericht.lichtMs=performance.now()-i,this.form=r,this.licht=o,this.aufbauen(r,o),!0)}aufbauen(e,t){let n=this.werte;for(let e of this.raumteile)e.removeFromParent(),e.geometry.dispose();this.raumteile=[];for(let e of this.lichttexturen)e.dispose();let r=xC(e,t.atlas),{rahmen:i,hoehe:a}=e,[o,s]=[i.x2-i.x1,i.z2-i.z1];n.uRaum.value.set(i.x1,i.z1,a,0),n.uRaummass.value.set(o,s),n.uWandzahl.value=Math.min(e.waende.length,40),e.waende.slice(0,40).forEach((e,r)=>{n.uWaende.value[r].set(e.a[0],e.a[1],e.innen[0],e.innen[1]),n.uWandlauf.value[r].set(e.entlang[0],e.entlang[1],e.laenge),n.uWandplatz.value[r].set(...SS(t.grob,t.grob.waende[r],e.laenge,a))}),n.uBodenplatz.value.set(...SS(t.grob,t.grob.boden,o,s)),n.uDeckenplatz.value.set(...SS(t.grob,t.grob.decke,o,s));let c=e.sperren.slice(0,n.uSperren.value.length);c.forEach(({a:e,b:t},r)=>n.uSperren.value[r].set(e[0],e[1],t[0],t[1])),n.uSperrzahl.value=c.length;let[l,u]=[gD(t.grob,t.leuchtdichte),gD(t.atlas,t.karte)];this.lichttexturen=[l,u],n.uGrob.value=l,n.uLichtkarte.value=u,n.uLichtmass.value.set(t.atlas.breite,t.atlas.hoehe);let{lage:d}=t;n.uHimmel.value.set(...d.himmel),n.uHorizont.value.set(...d.horizont),n.uGrund.value.set(...d.grund),n.uLeuchten.value.set(...t.leuchten),n.uFlur.value.setScalar(t.mittel*.8);let f=d.zeit===`abend`,p=f?26:4300;n.uAusblickHell.value.set(t.faktor[0],t.faktor[1],t.faktor[2]).multiplyScalar(p*CE*(f?1.1:.46)),this.ausblickstoff.uniforms.uAbend.value=+!!f,this.lauf.zeichnen(this.ausblickstoff,this.ausblick),n.uAusblick.value=this.ausblick.texture,n.uKisteMin.value.set(i.x1,0,i.z1),n.uKisteMax.value.set(i.x2,a,i.z2);let m=(e,t)=>{let n=new ic(e,t);return n.frustumCulled=!1,n.matrixAutoUpdate=!1,this.raumteile.push(n),n};this.feste.makeEmpty();for(let t of r.flaechen){let n=m(t.geometrie,this.stoffe.raum(t.rolle,t.rolle===`wand`?e.wand:e.boden));this.szene.add(n),t.rolle===`boden`&&(this.boden=n)}for(let t of r.teile){if(this.szene.add(m(t.geometrie,this.stoffe.einbau(t.stoff,e.wand))),!t.wirft)continue;let n=m(t.geometrie,this.schattenstoff);n.layers.set(+(t.stoff===`rahmen`)),this.schattenszene.add(n),t.stoff!==`rahmen`&&(t.geometrie.computeBoundingBox(),this.feste.union(t.geometrie.boundingBox))}let h=m(r.sonnenhuelle,this.schattenstoff);if(h.layers.set(1),this.schattenszene.add(h),this.felder=gT(e),d.sonne){n.uSonneZu.value.set(...d.sonne.zu),n.uSonneFarbe.value.set(...d.sonne.farbe).multiplyScalar(bD),oE(d.sonne.zu,new va(new V(i.x1-.4,-.1,i.z1-.4),new V(i.x2+.4,a+.1,i.z2+.4)),this.sonne),n.uSonneMatrix.value.copy(this.sonne.karte);let e=this.sonne.linse.elements;n.uSonneRadius.value.set(.021*e[0]/2,.021*e[5]/2)}else n.uSonneFarbe.value.set(0,0,0);n.uSonneKarte.value=this.sonnenbild.depthTexture,n.uSchatten.value=this.schattenbild.depthTexture,this.lichtbilderAnlegen(e,r.fein);for(let e=0;e<42;e+=1)this.deck[e]=1,n.uDeckkraft.value[e]=1;this.moebel.setzen([]),this.gitterGrundlage(),this.sondeAufnehmen(e),this.sonnenschatten(),this.ersterStand=!0,this.lichtstand=0,this.neuZeichnen()}lichtbilderAnlegen(e,t){for(let e of[this.feinbild,...this.glatt??[],this.gittersumme,this.gittergrund,this.gitterfertig])e?.dispose();this.orte?.dispose(),this.feinflaeche?.geometry.dispose();let n=this.werte,r={count:2,type:w,depthBuffer:!1,generateMipmaps:!1,minFilter:m,magFilter:m};this.feinbild=new gr(t.breite,t.hoehe,r);let i=()=>new gr(t.breite,t.hoehe,{...r,count:1});this.glatt=[i(),i()],n.uFrei.value=this.glatt[1].texture;let[a,o,s,c,l,u]=[[],[],[],[],[],[]],{x1:f,x2:p,z1:h,z2:g}=e.rahmen,_=(e,n,r,i,d,f)=>{let p=a.length/3,m=Math.max(1.5,Math.min(60,f*(e.b-1)/n));for(let[c,f]of[[-1,-1],[e.b+1,-1],[e.b+1,e.h+1],[-1,e.h+1]]){a.push((e.x+c)/t.breite*2-1,(e.y+f)/t.hoehe*2-1,0);let[p,h]=[(c-.5)/(e.b-1)*n,(f-.5)/(e.h-1)*r];o.push(...i(p,h)),s.push(...d),l.push(e.x+.5,e.y+.5,e.x+e.b-.5,e.y+e.h-.5),u.push(m)}c.push(p,p+1,p+2,p,p+2,p+3)};_(t.boden,p-f,g-h,(e,t)=>[f+e,0,h+t],[0,1,0],.2),_(t.decke,p-f,g-h,(t,n)=>[f+t,e.hoehe,h+n],[0,-1,0],.8),e.waende.forEach((n,r)=>_(t.waende[r],n.laenge,e.hoehe,(e,t)=>[n.a[0]+n.entlang[0]*e,t,n.a[1]+n.entlang[1]*e],[n.innen[0],0,n.innen[1]],.55));let v=new ts;v.setAttribute(`position`,new uo(new Float32Array(a),3)),v.setAttribute(`ort`,new uo(new Float32Array(o),3)),v.setAttribute(`richtung`,new uo(new Float32Array(s),3)),v.setAttribute(`blatt`,new uo(new Float32Array(l),4)),v.setAttribute(`weit`,new uo(new Float32Array(u),1)),v.setIndex(c),this.feinflaeche=new ic(v,this.feinstoff),this.feinflaeche.frustumCulled=!1;let[y,b,x]=[p-f,g-h,e.hoehe],S=Math.max(.24,Math.cbrt(y*b*x/14e3)),T=(e,t)=>Math.max(3,Math.min(t,Math.round(e/S)+1)),[E,D,O]=[T(y,72),T(x,24),T(b,72)],k=.07,[A,j]=[(e,t)=>(e-2*k)/(t-1),k],N=new Float32Array(E*O*4);for(let t=0;t<E;t+=1)for(let n=0;n<O;n+=1){let[r,i]=mS(e,f+j+t*A(y,E),h+j+n*A(b,O),.05);N.set([r,i,0,1],(n*E+t)*4)}this.orte=new sc(N,E,O,M,C),this.orte.needsUpdate=!0,n.uVolGitter.value.set(E,D,O),n.uVolAb.value.set(f+j,j,h+j),n.uVolJe.value.set(1/A(y,E),1/A(x,D),1/A(b,O)),this.gitterstoff.uniforms.uOrte.value=this.orte,this.gitterstoff.uniforms.uVolHoehe.value.set(j,A(x,D));let ee={...r,minFilter:d,magFilter:d};this.gittersumme=new gr(E*6,D*O,ee),this.gittergrund=new gr(E*6,D*O,ee),this.gitterfertig=new gr(E*6,D*O,{...r,count:1}),n.uVolumen.value=this.gitterfertig.texture}gitterGrundlage(){if(!this.gittergrund||!this.gittersumme||!this.gitterfertig||!this.form)return;let{rahmen:e,hoehe:t}=this.form;this.kiste.set(new V(e.x1,0,e.z1),new V(e.x2,t,e.z2)),this.gitterstoff.uniforms.uOhneSchatten.value=1;for(let e=0;e<160;e+=1)this.gruppeSetzen(e),this.gitterstoff.blendAlpha=1/(e+1),this.lauf.zeichnen(this.gitterstoff,this.gittergrund);this.gitterstoff.uniforms.uOhneSchatten.value=0;let n=this.gitterschluss.uniforms;n.uGrundgitter.value=this.gittergrund.textures[1],n.uMit.value=this.gittergrund.textures[0],n.uOhne.value=this.gittergrund.textures[1],this.lauf.zeichnen(this.gitterschluss,this.gitterfertig),n.uMit.value=this.gittersumme.textures[0],n.uOhne.value=this.gittersumme.textures[1]}sondeAufnehmen(e){let t=this.werte;this.sonde?.dispose(),this.sonde=null,t.uSonde.value=this.schwarz,this.r.setRenderTarget(this.glatt[1]),this.r.setClearColor(0xffffff,1),this.r.clear(!0,!1,!1),this.r.setClearColor(0,0),this.r.setRenderTarget(this.sonnenbild),this.r.clear(!1,!0,!1);let n=mS(e,e.mitte[0],e.mitte[1],.5);t.uSondeOrt.value.set(n[0],Math.min(1.35,e.hoehe*.45),n[1]),t.uAuge.value.copy(t.uSondeOrt.value),t.uSpiegelAn.value=0,t.uVerfeinern.value=0,t.uAbstandAusgeben.value=0,this.sonnenschatten(),this.moebel.zeigen(!1);let r=new nm(this.r);this.sonde=r.fromScene(this.szene,0,.05,160,{size:256,position:t.uSondeOrt.value}),r.dispose(),this.moebel.zeigen(!0),t.uSonde.value=this.sonde.texture,this.r.autoClear=!1}moebelSetzen(e,t){if(!this.form)return;let{geaendert:n,neu:r}=this.moebel.setzen(uE(e,e.szenen[t],this.form));n&&(r&&this.stoffe.auffrischen(),this.lichtstand=this.ersterStand?0:Math.min(this.lichtstand,3),this.sonnenschatten(),this.auswahlBauen(),this.neuZeichnen())}waehlen(e){e!==this.auswahl&&(this.auswahl=e,this.auswahlBauen(),this.bildAlt=!0)}auswahlBauen(){this.auswahlszene.clear();for(let e of this.auswahl){let[t,n]=[this.moebel.get(e),this.moebel.umriss(e)];if(!t||!n)continue;let r=new ic(n,this.auswahlstoff);r.matrixAutoUpdate=!1,r.frustumCulled=!1,fE(t,r.matrix),this.auswahlszene.add(r)}}oberflaechenNeu(){this.stoffe.auffrischen()&&this.neuZeichnen()}dinge(){return this.moebel.kennungen().flatMap(e=>{let[t,n]=[this.moebel.get(e),this.moebel.umriss(e)],r=n?.boundingBox;return t&&r?[{x:t.x,z:t.z,grad:t.grad,min:[r.min.x,r.min.y,r.min.z],max:[r.max.x,r.max.y,r.max.z]}]:[]})}zielen(e,t){xw(this.stand,this.kamera,this.breite,this.hoehe);let{ray:n}=this.sucher;return n.origin.copy(this.kamera.position),n.direction.set(e*2-1,1-t*2,.5).unproject(this.kamera).sub(n.origin).normalize(),n}treffen(e,t,n=0){if(!this.form||!this.stand)return null;for(let r=0;r<=(n>0?8:0);r+=1){let i=r*Math.PI/4,a=this.zielen(e+(r?Math.cos(i)*n/this.seite:0),t+(r?Math.sin(i)*n:0)),o=200;for(let e of this.form.waende){let t=a.direction.x*e.innen[0]+a.direction.z*e.innen[1];if(t>-1e-6||this.deck[wS(e.nr)]<.5)continue;let n=((e.a[0]-a.origin.x)*e.innen[0]+(e.a[1]-a.origin.z)*e.innen[1])/t,r=(a.origin.x+a.direction.x*n-e.a[0])*e.entlang[0]+(a.origin.z+a.direction.z*n-e.a[1])*e.entlang[1];n>0&&r>0&&r<e.laenge&&(o=Math.min(o,n+.05))}let s=null;for(let e of this.moebel.kennungen()){let[t,n]=[this.moebel.get(e),this.moebel.umriss(e)];if(!t||!n||this.deck[t.gruppe]<.5)continue;this.suchnetz.geometry=n,fE(t,this.suchnetz.matrixWorld);let[r]=this.sucher.intersectObject(this.suchnetz,!1);r&&r.distance<o&&(o=r.distance,s={id:e,ort:r.point.clone()})}if(s)return s}return null}aufHoehe(e,t,n){if(!this.stand)return null;let{origin:r,direction:i}=this.zielen(e,t),a=(n-r.y)/i.y;return Number.isFinite(a)&&a>0&&a<120?r.clone().addScaledVector(i,a):null}gruppeSetzen(e){lE(e,this.felder,CE,this.kiste,this.gruppe);let t=this.werte;for(let e=0;e<4;e+=1)t.uLichtmatrix.value[e].copy(this.gruppe.matrizen[e].karte),t.uLicht.value[e].copy(this.gruppe.lichter[e]);t.uFenster.value.copy(this.gruppe.fenster)}lichtgruppeRechnen(e){if(!this.feinbild||!this.gittersumme||!this.gitterfertig||!this.feinflaeche)return;let{grenzen:t}=this.moebel;this.kiste.copy(this.feste),t.leer||this.kiste.union(new va(t.min,t.max));let n=this.kiste.isEmpty();n&&this.kiste.set(new V(-.1,-.1,-.1),new V(0,0,0)),this.gruppeSetzen(this.gruppenNr),this.gruppenNr+=1;let[r,i,a]=[this.r,this.schattenbild,this.lichtkamera],o=i.width/2;a.layers.set(0);for(let e=0;e<4;e+=1)i.viewport.set((e&1)*o,(e>>1)*o,o,o),i.scissor.copy(i.viewport),i.scissorTest=!0,r.setRenderTarget(i),r.clear(!1,!0,!1),n||e===0&&!this.felder.length||(this.lichtkameraStellen(this.gruppe.matrizen[e].ansicht,this.gruppe.matrizen[e].linse),r.render(this.schattenszene,a));if(this.bericht.gruppen+=1,!e)return;let s=this.lichtstand,c=this.ersterStand?1/(s+1):2.2/(s+9);this.feinstoff.blendAlpha=c,this.gitterstoff.blendAlpha=c,r.setRenderTarget(this.feinbild),r.render(this.feinflaeche,this.flachkamera),this.lauf.zeichnen(this.gitterstoff,this.gittersumme),this.lichtstand+=1}glaetten(){if(!this.feinbild||!this.glatt||!this.feinflaeche)return;let e=this.glattstoff.uniforms;e.uMass.value.set(this.feinbild.width,this.feinbild.height),this.feinflaeche.material=this.glattstoff;for(let[t,n]of this.glatt.entries())e.uZweiter.value=t,e.uMit.value=t?this.glatt[0].texture:this.feinbild.textures[0],e.uOhne.value=t?null:this.feinbild.textures[1],this.r.setRenderTarget(n),this.r.render(this.feinflaeche,this.flachkamera);this.feinflaeche.material=this.feinstoff}lichtkameraStellen(e,t){let n=this.lichtkamera;n.matrixAutoUpdate=!1,n.matrixWorldAutoUpdate=!1,n.matrixWorldInverse.copy(e),n.matrixWorld.copy(e).invert(),n.projectionMatrix.copy(t),n.projectionMatrixInverse.copy(t).invert()}messungAbschliessen(){this.gitterfertig&&this.lauf.zeichnen(this.gitterschluss,this.gitterfertig),this.glaetten()}sonnenschatten(){let e=this.sonnenbild;this.r.setRenderTarget(e),this.r.clear(!1,!0,!1),this.licht?.lage.sonne&&(this.lichtkameraStellen(this.sonne.ansicht,this.sonne.linse),this.lichtkamera.layers.enable(1),this.lichtkamera.layers.enable(0),this.r.render(this.schattenszene,this.lichtkamera),this.lichtkamera.layers.set(0))}groesse(e,t,n,r=!1){let i=fD[this.guete],a=r?1:Math.min(n,Math.sqrt(i.punkte/Math.max(1,e*t)),2),[o,s]=[Math.max(2,Math.round(e*a)),Math.max(2,Math.round(t*a))];if(this.bild&&o===this.breite&&s===this.hoehe)return;this.breite=o,this.hoehe=s,this.r.setSize(o,s,!1);for(let e of[this.bild,this.summe,this.spiegel,this.schein,this.maske])e?.dispose();let c={type:w,generateMipmaps:!1,minFilter:m,magFilter:m};this.bild=new gr(o,s,{...c,samples:r?0:i.msaa}),this.summe=new gr(o,s,{...c,depthBuffer:!1});let[l,u]=[Math.max(2,Math.round(o/4)),Math.max(2,Math.round(s/4))];if(this.schein=new gr(l,u,{...c,depthBuffer:!1,generateMipmaps:!0,minFilter:g}),this.maske=null,this.spiegel=null,i.spiegel>0){let[e,t]=[Math.max(2,Math.round(o*i.spiegel)),Math.max(2,Math.round(s*i.spiegel))];this.spiegel=new gr(e,t,{...c,generateMipmaps:!0,minFilter:g})}this.neuZeichnen()}get seite(){return this.breite/this.hoehe}get mass(){return[this.breite,this.hoehe]}neuZeichnen(){this.bildAlt=!0,this.durchgang=0,this.ruhtSeit=this.letzterTakt}deckZiel(e,t){let n=this.form;if(e===1)return t.y>n.hoehe-.02?0:1;let r=n.waende[e-wS(0)];return r&&(t.x-r.a[0])*r.innen[0]+(t.z-r.a[1])*r.innen[1]<.015?0:1}blenden(e){let t=vw(this.stand),n=!1;for(let r=1;r<wS(this.form.waende.length)&&r<42;r+=1){let i=this.deckZiel(r,t);if(this.deck[r]===i)continue;let a=e/220;this.deck[r]=this.ersterStand||e===1/0?i:i>this.deck[r]?Math.min(i,this.deck[r]+a):Math.max(i,this.deck[r]-a),this.werte.uDeckkraft.value[r]=this.deck[r],n=!0}return n}zeichnen(e,t,n){let[r,i,a]=[this.werte,this.r,this.bild];if(xw(this.stand,this.kamera,this.breite,this.hoehe,t,n),r.uVerfeinern.value=+!!e,this.spiegel&&this.boden){ww(this.kamera,this.spiegelkamera),r.uAuge.value.copy(this.spiegelkamera.position),r.uAbstandAusgeben.value=1,r.uVerfeinern.value=0;let t=r.uDeckkraft.value[1];r.uDeckkraft.value[1]=1,this.boden.visible=!1,i.setRenderTarget(this.spiegel),i.clear(!0,!0,!1),i.render(this.szene,this.spiegelkamera),this.boden.visible=!0,r.uDeckkraft.value[1]=t,r.uAbstandAusgeben.value=0,r.uVerfeinern.value=+!!e,r.uSpiegel.value=this.spiegel.texture,r.uSpiegelMatrix.value.multiplyMatrices(this.spiegelkamera.projectionMatrix,this.spiegelkamera.matrixWorldInverse).premultiply(xD);let[,n]=bw(this.stand.weite,this.breite/this.hoehe);r.uSpiegelMass.value.set(this.spiegel.width,this.spiegel.height/(2*n),Math.floor(Math.log2(Math.max(this.spiegel.width,this.spiegel.height)))-2)}r.uSpiegelAn.value=+!!this.spiegel,r.uAuge.value.copy(this.kamera.position),i.setRenderTarget(a),i.clear(!0,!0,!1),i.render(this.szene,this.kamera),r.uBild.value=(r.uBild.value+1)%1024,this.bericht.bilder+=1}ausgeben(e){let[t,n]=[this.r,this.ausgabestoff.uniforms];this.scheinstoff.uniforms.uBild.value=e.texture,this.scheinstoff.uniforms.uSchritt.value.set(1/this.breite,1/this.hoehe),this.lauf.zeichnen(this.scheinstoff,this.schein);let r=this.rahmenZeigen&&this.auswahlszene.children.length>0;r&&(this.maske??=new gr(this.breite,this.hoehe,{format:P,type:_,generateMipmaps:!1,minFilter:m,magFilter:m}),t.setRenderTarget(this.maske),t.clear(!0,!0,!1),t.render(this.auswahlszene,this.kamera),n.uMaske.value=this.maske.texture),n.uRahmenbreite.value=r?Math.max(1.6,this.hoehe/520):0,n.uBild.value=e.texture,n.uSchein.value=this.schein.texture,n.uScheinMass.value.set(this.schein.width,this.schein.height),n.uMass.value.set(this.breite,this.hoehe),this.lauf.zeichnen(this.ausgabestoff,null)}schnell(){this.zeichnen(!1,0,0),this.durchgang=0,this.bildAlt=!1,this.ausgeben(this.bild)}verfeinern(e){this.durchgang===0&&(this.mischstoff.uniforms.uBild.value=this.bild.texture,this.mischstoff.blendAlpha=1,this.lauf.zeichnen(this.mischstoff,this.summe)),this.lichtgruppeRechnen(e);let[t,n]=_T(this.durchgang+1,.21),r=e=>e<.5?Math.sqrt(2*e)-1:1-Math.sqrt(2-2*e);this.zeichnen(!0,r(t)*.95,r(n)*.95),this.mischstoff.uniforms.uBild.value=this.bild.texture,this.mischstoff.blendAlpha=2/(this.durchgang+15),this.lauf.zeichnen(this.mischstoff,this.summe),this.durchgang+=1}blick(e){return tT(pT(e,this.form,this.dinge(),this.seite).stand,this.form)}besterBlick(){return hT(this.form,this.dinge(),this.seite)}fahren(e,t){!this.stand||t<=0?(this.stand=gw(e),this.fahrt=null):this.fahrt={von:gw(this.stand),nach:gw(e),seit:-1,dauer:t},this.neuZeichnen()}anhalten(){this.fahrt=null}get faehrt(){return this.fahrt!==null}takt(e){if(!this.form||!this.stand||!this.bild)return!1;let t=e-this.letzterTakt,n=Math.min(60,t);if(this.letzterTakt=e,t<400&&(t>38?this.tempo=Math.max(1,this.tempo-1):t<21&&(this.tempo=Math.min(6,this.tempo+.25))),this.fahrt){let t=this.fahrt;t.seit<0&&(t.seit=e);let n=Math.min(1,(e-t.seit)/t.dauer);this.stand=n>=1?gw(t.nach):Tw(t.von,t.nach,n*n*n*(n*(n*6-15)+10)),n>=1&&(this.fahrt=null)}let r=!this.gezeichneterStand||!Ew(this.gezeichneterStand,this.stand)||this.fahrt!==null,i=this.blenden(n);(r||i)&&(this.ruhtSeit=e,this.durchgang=0,this.bildAlt=!0),this.gezeichneterStand=gw(this.stand);let a=fD[this.guete],o=Math.max(1,Math.floor(this.tempo));if(!r&&!i&&e-this.ruhtSeit>130&&this.lichtstand>=Math.min(20,a.gruppen)&&this.durchgang<a.durchgaenge&&!this.bildAlt){this.lichtstand<a.gruppen&&this.messungAbschliessen();for(let e=0;e<o&&this.durchgang<a.durchgaenge;e+=1)this.verfeinern(this.lichtstand<a.gruppen);this.ausgeben(this.summe)}else if(this.bildAlt||this.lichtstand<a.gruppen){if(this.lichtstand<a.gruppen){for(let e=0;e<o&&this.lichtstand<a.gruppen;e+=1)this.lichtgruppeRechnen(!0);this.lichtstand>=20&&(this.ersterStand=!1),this.messungAbschliessen()}this.schnell()}return this.lichtstand<a.gruppen||this.durchgang<a.durchgaenge||this.fahrt!==null||i}async standbild(e,t,n){if(!this.form||!this.stand||!this.bild)return!1;this.blenden(1/0);let r=performance.now()+24,i=async e=>performance.now()<r||(this.r.getContext().flush(),await new Promise(e=>{setTimeout(e,0)}),r=performance.now()+24,n(e)&&!this.entsorgt);for(;this.lichtstand<e;)if(this.lichtgruppeRechnen(!0),!await i(this.lichtstand/e*.3))return!1;for(this.ersterStand=!1,this.messungAbschliessen(),this.zeichnen(!1,0,0),this.durchgang=0;this.durchgang<t;)if(this.verfeinern(!1),!await i(.3+.7*(this.durchgang/t)))return!1;return this.ausgeben(this.summe),!0}nochmal(){this.summe&&this.durchgang>0?this.ausgeben(this.summe):this.bild&&this.ausgeben(this.bild)}async vorbereiten(){this.stand&&(xw(this.stand,this.kamera,Math.max(2,this.breite),Math.max(2,this.hoehe)),await Promise.race([this.r.compileAsync(this.szene,this.kamera).catch(()=>{}),new Promise(e=>{setTimeout(e,3e3)})]))}gueteSetzen(e,t,n,r){e!==this.guete&&(this.guete=e,this.schattenbild.setSize(fD[e].schatten*2,fD[e].schatten*2),this.leeren(this.schattenbild),this.bild?.dispose(),this.bild=null,this.groesse(t,n,r))}entsorgen(){if(!this.entsorgt){this.entsorgt=!0,this.moebel.entsorgen();for(let e of this.raumteile)e.geometry.dispose();this.stoffe.entsorgen();for(let e of[this.schattenbild,this.sonnenbild,this.feinbild,...this.glatt??[],this.gittersumme,this.gittergrund,this.gitterfertig,this.bild,this.summe,this.spiegel,this.schein,this.maske,this.ausblick,this.sonde])e?.dispose();for(let e of this.lichttexturen)e.dispose();this.orte?.dispose();for(let e of[this.feinstoff,this.glattstoff,this.gitterstoff,this.gitterschluss,this.mischstoff,this.scheinstoff,this.ausgabestoff,this.ausblickstoff,this.schattenstoff,this.auswahlstoff])e.dispose();this.lauf.entsorgen(),this.r.dispose()}}},bD=.62,xD=new yr().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),SD=i({raumfoto:()=>nO});function CD(){try{let e=document.createElement(`canvas`).getContext(`webgl2`);if(!e)return!1;let t=!!(e.getExtension(`EXT_color_buffer_float`)??e.getExtension(`EXT_color_buffer_half_float`));return e.getExtension(`WEBGL_lose_context`)?.loseContext(),t}catch{return!1}}function wD(e){let t=e.getExtension(`WEBGL_debug_renderer_info`),n=String(e.getParameter(t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER));return/swiftshader|llvmpipe|software|basic render/i.test(n)}var TD=null,ED,eO=Promise.resolve();function tO(){TD?.entsorgen(),TD?.r.forceContextLoss(),TD=null}function nO(e,t){let n=eO.then(()=>rO(e,t));return eO=n.catch(()=>null),n.catch(e=>(console.warn(`Raumfoto`,e),tO(),null))}async function rO(e,t){if(typeof document>`u`||!TD&&!CD())return null;clearTimeout(ED),TD?.r.getContext().isContextLost()&&tO(),TD??=new yD(document.createElement(`canvas`),`hoch`);let n=TD,r=wD(n.r.getContext());r&&(n.guete=`niedrig`);try{if(!await n.raumBauen(e.raum,t.zeit??`tag`))return null;n.moebelSetzen(e,t.szene??0),await _v(),n.oberflaechenNeu(),n.rahmenZeigen=!1;let i=n.r.capabilities.maxTextureSize;return n.groesse(Math.max(16,Math.min(i,Math.round(t.breite))),Math.max(16,Math.min(i,Math.round(t.hoehe))),1,!0),n.fahren(t.stand??n.blick(t.blick??n.besterBlick()),0),await n.standbild(r?14:128,r?8:96,t.fortschritt??(()=>!0))?await new Promise(e=>{n.nochmal(),n.r.domElement.toBlob(e,t.art??`image/jpeg`,t.guete??.9)}):null}finally{ED=setTimeout(tO,2e4)}}export{tT as a,rT as c,yD as i,iT as l,CD as n,nT as o,wD as r,gw as s,SD as t,gv as u};