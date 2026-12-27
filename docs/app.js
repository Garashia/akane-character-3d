var kd=0,jh=1,Bd=2;var Jh=1,_l=2,bi=3,Ln=0,Oe=1,Te=2,Zi=0,zi=1,xs=2,Qh=3,tu=4,zd=5,us=100,Hd=101,Vd=102,Gd=103,Wd=104,qd=200,Xd=201,Yd=202,Kd=203,Qa=204,tl=205,Zd=206,$d=207,jd=208,Jd=209,Qd=210,tp=211,ep=212,np=213,ip=214,vl=0,Ml=1,bl=2,Hs=3,Sl=4,El=5,wl=6,Tl=7,eu=0,sp=1,rp=2,$i=0,op=1,ap=2,lp=3,cp=4,hp=5,up=6,fp=7,Gh="attached",dp="detached",nu=300,ir=301,sr=302,Al=303,Rl=304,ia=306,xn=1e3,di=1001,Br=1002,Qe=1003,Cl=1004;var rr=1005;var ze=1006,Jr=1007;var ai=1008;var li=1009,iu=1010,su=1011,Qr=1012,Il=1013,ys=1014,Yn=1015,ci=1016,Pl=1017,Ll=1018,to=1020,ru=35902,ou=35899,au=1021,lu=1022,Nn=1023,zr=1026,eo=1027,no=1028,Dl=1029,cu=1030,Ul=1031;var Nl=1033,sa=33776,ra=33777,oa=33778,aa=33779,Fl=35840,Ol=35841,kl=35842,Bl=35843,zl=36196,Hl=37492,Vl=37496,Gl=37808,Wl=37809,ql=37810,Xl=37811,Yl=37812,Kl=37813,Zl=37814,$l=37815,jl=37816,Jl=37817,Ql=37818,tc=37819,ec=37820,nc=37821,ic=36492,sc=36494,rc=36495,oc=36283,ac=36284,lc=36285,cc=36286,hc=2200,pp=2201,mp=2202,Vs=2300,Gs=2301,Or=2302,Bs=2400,zs=2401,Do=2402,uc=2500,gp=2501,hu=0,la=1,io=2,xp=3200,yp=3201;var fc=0,_p=1,Fn="",Ie="srgb",tn="srgb-linear",Uo="linear",ye="srgb";var ks=7680;var Wh=519,vp=512,Mp=513,bp=514,uu=515,Sp=516,Ep=517,wp=518,Tp=519,el=35044;var fu="300 es",ii=2e3,No=2001;var mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nd=1234567,Po=Math.PI/180,Ws=180/Math.PI;function si(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[r&255]+rn[r>>8&255]+rn[r>>16&255]+rn[r>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function ee(r,t,e){return Math.max(t,Math.min(e,r))}function du(r,t){return(r%t+t)%t}function a0(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function l0(r,t,e){return r!==t?(e-r)/(t-r):0}function Lo(r,t,e){return(1-e)*r+e*t}function c0(r,t,e,n){return Lo(r,t,1-Math.exp(-e*n))}function h0(r,t=1){return t-Math.abs(du(r,t*2)-t)}function u0(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function f0(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function d0(r,t){return r+Math.floor(Math.random()*(t-r+1))}function p0(r,t){return r+Math.random()*(t-r)}function m0(r){return r*(.5-Math.random())}function g0(r){r!==void 0&&(nd=r);let t=nd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function x0(r){return r*Po}function y0(r){return r*Ws}function _0(r){return(r&r-1)===0&&r!==0}function v0(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function M0(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function b0(r,t,e,n,i){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),h=o((t+n)/2),u=s((t-n)/2),d=o((t-n)/2),f=s((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":r.set(a*h,l*u,l*d,a*c);break;case"YZY":r.set(l*d,a*h,l*u,a*c);break;case"ZXZ":r.set(l*u,l*d,a*h,a*c);break;case"XZX":r.set(a*h,l*g,l*f,a*c);break;case"YXY":r.set(l*f,a*h,l*g,a*c);break;case"ZYZ":r.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ni(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function xe(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var qt={DEG2RAD:Po,RAD2DEG:Ws,generateUUID:si,clamp:ee,euclideanModulo:du,mapLinear:a0,inverseLerp:l0,lerp:Lo,damp:c0,pingpong:h0,smoothstep:u0,smootherstep:f0,randInt:d0,randFloat:p0,randFloatSpread:m0,seededRandom:g0,degToRad:x0,radToDeg:y0,isPowerOfTwo:_0,ceilPowerOfTwo:v0,floorPowerOfTwo:M0,setQuaternionFromProperEuler:b0,normalize:xe,denormalize:ni},Nt=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=s[o+0],f=s[o+1],g=s[o+2],x=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*x,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let b=Math.sqrt(y),S=Math.atan2(b,p*_);m=Math.sin(m*S)/b,a=Math.sin(a*S)/b}let v=a*_;if(l=l*m+d*v,c=c*m+f*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),d=l(n/2),f=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(id.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(id.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return mh.copy(this).projectOnVector(t),this.sub(mh)}reflect(t){return this.sub(mh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mh=new D,id=new jt,Kt=class r{constructor(t,e,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=i[0],m=i[3],p=i[6],_=i[1],y=i[4],v=i[7],b=i[2],S=i[5],E=i[8];return s[0]=o*x+a*_+l*b,s[3]=o*m+a*y+l*S,s[6]=o*p+a*v+l*E,s[1]=c*x+h*_+u*b,s[4]=c*m+h*y+u*S,s[7]=c*p+h*v+u*E,s[2]=d*x+f*_+g*b,s[5]=d*m+f*y+g*S,s[8]=d*p+f*v+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*s,f=c*s-o*l,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=d*x,t[4]=(h*e-i*l)*x,t[5]=(i*s-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(gh.makeScale(t,e)),this}rotate(t){return this.premultiply(gh.makeRotation(-t)),this}translate(t,e){return this.premultiply(gh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},gh=new Kt;function pu(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Hr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Ap(){let r=Hr("canvas");return r.style.display="block",r}var sd={};function Vr(r){r in sd||(sd[r]=!0,console.warn(r))}function Rp(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var rd=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),od=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function S0(){let r={enabled:!0,workingColorSpace:tn,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ye&&(i.r=Bi(i.r),i.g=Bi(i.g),i.b=Bi(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ye&&(i.r=kr(i.r),i.g=kr(i.g),i.b=kr(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Fn?Uo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Vr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Vr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[tn]:{primaries:t,whitePoint:n,transfer:Uo,toXYZ:rd,fromXYZ:od,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:rd,fromXYZ:od,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}}),r}var le=S0();function Bi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function kr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Sr,nl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Sr===void 0&&(Sr=Hr("canvas")),Sr.width=t.width,Sr.height=t.height;let i=Sr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Sr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Hr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Bi(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bi(e[n]/255)*255):e[n]=Bi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},E0=0,Gr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=si(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(xh(i[o].image)):s.push(xh(i[o]))}else s=xh(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function xh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?nl.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var w0=0,yh=new D,He=class r extends mi{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=di,i=di,s=ze,o=ai,a=Nn,l=li,c=r.DEFAULT_ANISOTROPY,h=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=si(),this.name="",this.source=new Gr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(yh).x}get height(){return this.source.getSize(yh).y}get depth(){return this.source.getSize(yh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xn:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case Br:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xn:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case Br:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=nu;He.DEFAULT_ANISOTROPY=1;var he=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(f+1)/2,b=(p+1)/2,S=(h+d)/4,E=(u+x)/4,A=(g+m)/4;return y>v&&y>b?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=S/n,s=E/n):v>b?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=S/i,s=A/i):b<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(b),n=E/s,i=A/s),this.set(n,i,s,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},il=class extends mi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ze,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);let i={width:t,height:e,depth:n.depth},s=new He(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Gr(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends il{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Fo=class extends He{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sl=class extends He{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Qn):Qn.fromBufferAttribute(s,o),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ra.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ra.copy(n.boundingBox)),Ra.applyMatrix4(t.matrixWorld),this.union(Ra)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(So),Ca.subVectors(this.max,So),Er.subVectors(t.a,So),wr.subVectors(t.b,So),Tr.subVectors(t.c,So),is.subVectors(wr,Er),ss.subVectors(Tr,wr),Us.subVectors(Er,Tr);let e=[0,-is.z,is.y,0,-ss.z,ss.y,0,-Us.z,Us.y,is.z,0,-is.x,ss.z,0,-ss.x,Us.z,0,-Us.x,-is.y,is.x,0,-ss.y,ss.x,0,-Us.y,Us.x,0];return!_h(e,Er,wr,Tr,Ca)||(e=[1,0,0,0,1,0,0,0,1],!_h(e,Er,wr,Tr,Ca))?!1:(Ia.crossVectors(is,ss),e=[Ia.x,Ia.y,Ia.z],_h(e,Er,wr,Tr,Ca))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Li=[new D,new D,new D,new D,new D,new D,new D,new D],Qn=new D,Ra=new Dn,Er=new D,wr=new D,Tr=new D,is=new D,ss=new D,Us=new D,So=new D,Ca=new D,Ia=new D,Ns=new D;function _h(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Ns.fromArray(r,s);let a=i.x*Math.abs(Ns.x)+i.y*Math.abs(Ns.y)+i.z*Math.abs(Ns.z),l=t.dot(Ns),c=e.dot(Ns),h=n.dot(Ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var T0=new Dn,Eo=new D,vh=new D,_n=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):T0.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Eo.subVectors(t,this.center);let e=Eo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Eo,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Eo.copy(t.center).add(vh)),this.expandByPoint(Eo.copy(t.center).sub(vh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Di=new D,Mh=new D,Pa=new D,rs=new D,bh=new D,La=new D,Sh=new D,qs=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Di.copy(this.origin).addScaledVector(this.direction,e),Di.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Mh.copy(t).add(e).multiplyScalar(.5),Pa.copy(e).sub(t).normalize(),rs.copy(this.origin).sub(Mh);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Pa),a=rs.dot(this.direction),l=-rs.dot(Pa),c=rs.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=s*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Mh).addScaledVector(Pa,d),f}intersectSphere(t,e){Di.subVectors(t.center,this.origin);let n=Di.dot(this.direction),i=Di.dot(Di)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Di)!==null}intersectTriangle(t,e,n,i,s){bh.subVectors(e,t),La.subVectors(n,t),Sh.crossVectors(bh,La);let o=this.direction.dot(Sh),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;rs.subVectors(this.origin,t);let l=a*this.direction.dot(La.crossVectors(rs,La));if(l<0)return null;let c=a*this.direction.dot(bh.cross(rs));if(c<0||l+c>o)return null;let h=-a*rs.dot(Sh);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mt=class r{constructor(t,e,n,i,s,o,a,l,c,h,u,d,f,g,x,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,u,d,f,g,x,m)}set(t,e,n,i,s,o,a,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Ar.setFromMatrixColumn(t,0).length(),s=1/Ar.setFromMatrixColumn(t,1).length(),o=1/Ar.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(A0,t,R0)}lookAt(t,e,n){let i=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),os.crossVectors(n,In),os.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),os.crossVectors(n,In)),os.normalize(),Da.crossVectors(In,os),i[0]=os.x,i[4]=Da.x,i[8]=In.x,i[1]=os.y,i[5]=Da.y,i[9]=In.y,i[2]=os.z,i[6]=Da.z,i[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],_=n[3],y=n[7],v=n[11],b=n[15],S=i[0],E=i[4],A=i[8],M=i[12],w=i[1],P=i[5],R=i[9],N=i[13],F=i[2],O=i[6],I=i[10],G=i[14],z=i[3],Z=i[7],et=i[11],ht=i[15];return s[0]=o*S+a*w+l*F+c*z,s[4]=o*E+a*P+l*O+c*Z,s[8]=o*A+a*R+l*I+c*et,s[12]=o*M+a*N+l*G+c*ht,s[1]=h*S+u*w+d*F+f*z,s[5]=h*E+u*P+d*O+f*Z,s[9]=h*A+u*R+d*I+f*et,s[13]=h*M+u*N+d*G+f*ht,s[2]=g*S+x*w+m*F+p*z,s[6]=g*E+x*P+m*O+p*Z,s[10]=g*A+x*R+m*I+p*et,s[14]=g*M+x*N+m*G+p*ht,s[3]=_*S+y*w+v*F+b*z,s[7]=_*E+y*P+v*O+b*Z,s[11]=_*A+y*R+v*I+b*et,s[15]=_*M+y*N+v*G+b*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+s*l*u-i*c*u-s*a*d+n*c*d+i*a*f-n*l*f)+x*(+e*l*f-e*c*d+s*o*d-i*o*f+i*c*h-s*l*h)+m*(+e*c*u-e*a*f-s*o*u+n*o*f+s*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],_=u*m*c-x*d*c+x*l*f-a*m*f-u*l*p+a*d*p,y=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,v=h*x*c-g*u*c+g*a*f-o*x*f-h*a*p+o*u*p,b=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,S=e*_+n*y+i*v+s*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return t[0]=_*E,t[1]=(x*d*s-u*m*s-x*i*f+n*m*f+u*i*p-n*d*p)*E,t[2]=(a*m*s-x*l*s+x*i*c-n*m*c-a*i*p+n*l*p)*E,t[3]=(u*l*s-a*d*s-u*i*c+n*d*c+a*i*f-n*l*f)*E,t[4]=y*E,t[5]=(h*m*s-g*d*s+g*i*f-e*m*f-h*i*p+e*d*p)*E,t[6]=(g*l*s-o*m*s-g*i*c+e*m*c+o*i*p-e*l*p)*E,t[7]=(o*d*s-h*l*s+h*i*c-e*d*c-o*i*f+e*l*f)*E,t[8]=v*E,t[9]=(g*u*s-h*x*s-g*n*f+e*x*f+h*n*p-e*u*p)*E,t[10]=(o*x*s-g*a*s+g*n*c-e*x*c-o*n*p+e*a*p)*E,t[11]=(h*a*s-o*u*s-h*n*c+e*u*c+o*n*f-e*a*f)*E,t[12]=b*E,t[13]=(h*x*i-g*u*i+g*n*d-e*x*d-h*n*m+e*u*m)*E,t[14]=(g*a*i-o*x*i-g*n*l+e*x*l+o*n*m-e*a*m)*E,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*E,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,d=s*c,f=s*h,g=s*u,x=o*h,m=o*u,p=a*u,_=l*c,y=l*h,v=l*u,b=n.x,S=n.y,E=n.z;return i[0]=(1-(x+p))*b,i[1]=(f+v)*b,i[2]=(g-y)*b,i[3]=0,i[4]=(f-v)*S,i[5]=(1-(d+p))*S,i[6]=(m+_)*S,i[7]=0,i[8]=(g+y)*E,i[9]=(m-_)*E,i[10]=(1-(d+x))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=Ar.set(i[0],i[1],i[2]).length(),o=Ar.set(i[4],i[5],i[6]).length(),a=Ar.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],ti.copy(this);let c=1/s,h=1/o,u=1/a;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=u,ti.elements[9]*=u,ti.elements[10]*=u,e.setFromRotationMatrix(ti),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=ii,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),g,x;if(l)g=s/(o-s),x=o*s/(o-s);else if(a===ii)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===No)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=ii,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),g,x;if(l)g=1/(o-s),x=o/(o-s);else if(a===ii)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===No)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ar=new D,ti=new mt,A0=new D(0,0,0),R0=new D(1,1,1),os=new D,Da=new D,In=new D,ad=new mt,ld=new jt,vn=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ad.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ad,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ld.setFromEuler(this),this.setFromQuaternion(ld,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var Oo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},C0=0,cd=new D,Rr=new jt,Ui=new mt,Ua=new D,wo=new D,I0=new D,P0=new jt,hd=new D(1,0,0),ud=new D(0,1,0),fd=new D(0,0,1),dd={type:"added"},L0={type:"removed"},Cr={type:"childadded",child:null},Eh={type:"childremoved",child:null},Ae=class r extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new D,e=new vn,n=new jt,i=new D(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new mt},normalMatrix:{value:new Kt}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rr.setFromAxisAngle(t,e),this.quaternion.multiply(Rr),this}rotateOnWorldAxis(t,e){return Rr.setFromAxisAngle(t,e),this.quaternion.premultiply(Rr),this}rotateX(t){return this.rotateOnAxis(hd,t)}rotateY(t){return this.rotateOnAxis(ud,t)}rotateZ(t){return this.rotateOnAxis(fd,t)}translateOnAxis(t,e){return cd.copy(t).applyQuaternion(this.quaternion),this.position.add(cd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hd,t)}translateY(t){return this.translateOnAxis(ud,t)}translateZ(t){return this.translateOnAxis(fd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ua.copy(t):Ua.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(wo,Ua,this.up):Ui.lookAt(Ua,wo,this.up),this.quaternion.setFromRotationMatrix(Ui),i&&(Ui.extractRotation(i.matrixWorld),Rr.setFromRotationMatrix(Ui),this.quaternion.premultiply(Rr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dd),Cr.child=t,this.dispatchEvent(Cr),Cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(L0),Eh.child=t,this.dispatchEvent(Eh),Eh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dd),Cr.child=t,this.dispatchEvent(Cr),Cr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,t,I0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,P0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Ae.DEFAULT_UP=new D(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=new D,Ni=new D,wh=new D,Fi=new D,Ir=new D,Pr=new D,pd=new D,Th=new D,Ah=new D,Rh=new D,Ch=new he,Ih=new he,Ph=new he,hs=class r{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ei.subVectors(t,e),i.cross(ei);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){ei.subVectors(i,e),Ni.subVectors(n,e),wh.subVectors(t,e);let o=ei.dot(ei),a=ei.dot(Ni),l=ei.dot(wh),c=Ni.dot(Ni),h=Ni.dot(wh),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,Fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Fi.x),l.addScaledVector(o,Fi.y),l.addScaledVector(a,Fi.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return Ch.setScalar(0),Ih.setScalar(0),Ph.setScalar(0),Ch.fromBufferAttribute(t,e),Ih.fromBufferAttribute(t,n),Ph.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Ch,s.x),o.addScaledVector(Ih,s.y),o.addScaledVector(Ph,s.z),o}static isFrontFacing(t,e,n,i){return ei.subVectors(n,e),Ni.subVectors(t,e),ei.cross(Ni).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),ei.cross(Ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;Ir.subVectors(i,n),Pr.subVectors(s,n),Th.subVectors(t,n);let l=Ir.dot(Th),c=Pr.dot(Th);if(l<=0&&c<=0)return e.copy(n);Ah.subVectors(t,i);let h=Ir.dot(Ah),u=Pr.dot(Ah);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ir,o);Rh.subVectors(t,s);let f=Ir.dot(Rh),g=Pr.dot(Rh);if(g>=0&&f<=g)return e.copy(s);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Pr,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return pd.subVectors(s,i),a=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(pd,a);let p=1/(m+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(Ir,o).addScaledVector(Pr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Cp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},Na={h:0,s:0,l:0};function Lh(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var nt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=le.workingColorSpace){if(t=du(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Lh(o,s,t+1/3),this.g=Lh(o,s,t),this.b=Lh(o,s,t-1/3)}return le.colorSpaceToWorking(this,i),this}setStyle(t,e=Ie){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){let n=Cp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}copyLinearToSRGB(t){return this.r=kr(t.r),this.g=kr(t.g),this.b=kr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return le.workingToColorSpace(on.copy(this),t),Math.round(ee(on.r*255,0,255))*65536+Math.round(ee(on.g*255,0,255))*256+Math.round(ee(on.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(on.copy(this),e);let n=on.r,i=on.g,s=on.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=Ie){le.workingToColorSpace(on.copy(this),t);let e=on.r,n=on.g,i=on.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(as),this.setHSL(as.h+t,as.s+e,as.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(as),t.getHSL(Na);let n=Lo(as.h,Na.h,e),i=Lo(as.s,Na.s,e),s=Lo(as.l,Na.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new nt;nt.NAMES=Cp;var D0=0,dn=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=si(),this.name="",this.type="Material",this.blending=zi,this.side=Ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qa,this.blendDst=tl,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=Hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ks,this.stencilZFail=ks,this.stencilZPass=ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zi&&(n.blending=this.blending),this.side!==Ln&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qa&&(n.blendSrc=this.blendSrc),this.blendDst!==tl&&(n.blendDst=this.blendDst),this.blendEquation!==us&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ks&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ks&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ks&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ve=class extends dn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=eu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ki=U0();function U0(){let r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:o,offsetTable:a}}function N0(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=ee(r,-65504,65504),ki.floatView[0]=r;let t=ki.uint32View[0],e=t>>23&511;return ki.baseTable[e]+((t&8388607)>>ki.shiftTable[e])}function F0(r){let t=r>>10;return ki.uint32View[0]=ki.mantissaTable[ki.offsetTable[t]+(r&1023)]+ki.exponentTable[t],ki.floatView[0]}var ko=class{static toHalfFloat(t){return N0(t)}static fromHalfFloat(t){return F0(t)}},ke=new D,Fa=new Nt,O0=0,Ct=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:O0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=el,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fa.fromBufferAttribute(this,e),Fa.applyMatrix3(t),this.setXY(e,Fa.x,Fa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ni(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ni(e,this.array)),e}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ni(e,this.array)),e}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ni(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ni(e,this.array)),e}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),i=xe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),i=xe(i,this.array),s=xe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==el&&(t.usage=this.usage),t}};var Bo=class extends Ct{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var zo=class extends Ct{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ie=class extends Ct{constructor(t,e,n){super(new Float32Array(t),e,n)}},k0=0,qn=new mt,Dh=new Ae,Lr=new D,Pn=new Dn,To=new Dn,Xe=new D,de=class r extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pu(t)?zo:Bo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Kt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,e,n){return qn.makeTranslation(t,e,n),this.applyMatrix4(qn),this}scale(t,e,n){return qn.makeScale(t,e,n),this.applyMatrix4(qn),this}lookAt(t){return Dh.lookAt(t),Dh.updateMatrix(),this.applyMatrix4(Dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ie(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];Pn.setFromBufferAttribute(s),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];To.setFromBufferAttribute(a),this.morphTargetsRelative?(Xe.addVectors(Pn.min,To.min),Pn.expandByPoint(Xe),Xe.addVectors(Pn.max,To.max),Pn.expandByPoint(Xe)):(Pn.expandByPoint(To.min),Pn.expandByPoint(To.max))}Pn.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Xe.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Xe));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Xe.fromBufferAttribute(a,c),l&&(Lr.fromBufferAttribute(t,c),Xe.add(Lr)),i=Math.max(i,n.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ct(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new D,l[A]=new D;let c=new D,h=new D,u=new D,d=new Nt,f=new Nt,g=new Nt,x=new D,m=new D;function p(A,M,w){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,w),d.fromBufferAttribute(s,A),f.fromBufferAttribute(s,M),g.fromBufferAttribute(s,w),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[A].add(x),a[M].add(x),a[w].add(x),l[A].add(m),l[M].add(m),l[w].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let A=0,M=_.length;A<M;++A){let w=_[A],P=w.start,R=w.count;for(let N=P,F=P+R;N<F;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let y=new D,v=new D,b=new D,S=new D;function E(A){b.fromBufferAttribute(i,A),S.copy(b);let M=a[A];y.copy(M),y.sub(b.multiplyScalar(b.dot(M))).normalize(),v.crossVectors(S,M);let P=v.dot(l[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,P)}for(let A=0,M=_.length;A<M;++A){let w=_[A],P=w.start,R=w.count;for(let N=P,F=P+R;N<F;N+=3)E(t.getX(N+0)),E(t.getX(N+1)),E(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ct(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new D,s=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Ct(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},md=new mt,Fs=new qs,Oa=new _n,gd=new D,ka=new D,Ba=new D,za=new D,Uh=new D,Ha=new D,xd=new D,Va=new D,ce=class extends Ae{constructor(t=new de,e=new Ve){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){Ha.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(Uh.fromBufferAttribute(u,t),o?Ha.addScaledVector(Uh,h):Ha.addScaledVector(Uh.sub(e),h))}e.add(Ha)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(s),Fs.copy(t.ray).recast(t.near),!(Oa.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(Oa,gd)===null||Fs.origin.distanceToSquared(gd)>(t.far-t.near)**2))&&(md.copy(s).invert(),Fs.copy(t.ray).applyMatrix4(md),!(n.boundingBox!==null&&Fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Fs)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=_,b=y;v<b;v+=3){let S=a.getX(v),E=a.getX(v+1),A=a.getX(v+2);i=Ga(this,p,t,n,c,h,u,S,E,A),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let _=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);i=Ga(this,o,t,n,c,h,u,_,y,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=_,b=y;v<b;v+=3){let S=v,E=v+1,A=v+2;i=Ga(this,p,t,n,c,h,u,S,E,A),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let _=m,y=m+1,v=m+2;i=Ga(this,o,t,n,c,h,u,_,y,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function B0(r,t,e,n,i,s,o,a){let l;if(t.side===Oe?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===Ln,a),l===null)return null;Va.copy(a),Va.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Va);return c<e.near||c>e.far?null:{distance:c,point:Va.clone(),object:r}}function Ga(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,ka),r.getVertexPosition(l,Ba),r.getVertexPosition(c,za);let h=B0(r,t,e,n,ka,Ba,za,xd);if(h){let u=new D;hs.getBarycoord(xd,ka,Ba,za,u),i&&(h.uv=hs.getInterpolatedAttribute(i,a,l,c,u,new Nt)),s&&(h.uv1=hs.getInterpolatedAttribute(s,a,l,c,u,new Nt)),o&&(h.normal=hs.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new D,materialIndex:0};hs.getNormal(ka,Ba,za,d.normal),h.face=d,h.barycoord=u}return h}var fs=class r extends de{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(u,2));function g(x,m,p,_,y,v,b,S,E,A,M){let w=v/E,P=b/A,R=v/2,N=b/2,F=S/2,O=E+1,I=A+1,G=0,z=0,Z=new D;for(let et=0;et<I;et++){let ht=et*P-N;for(let Dt=0;Dt<O;Dt++){let ne=Dt*w-R;Z[x]=ne*_,Z[m]=ht*y,Z[p]=F,c.push(Z.x,Z.y,Z.z),Z[x]=0,Z[m]=0,Z[p]=S>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(Dt/E),u.push(1-et/A),G+=1}}for(let et=0;et<A;et++)for(let ht=0;ht<E;ht++){let Dt=d+ht+O*et,ne=d+ht+O*(et+1),ue=d+(ht+1)+O*(et+1),$t=d+(ht+1)+O*et;l.push(Dt,ne,$t),l.push(ne,ue,$t),z+=6}a.addGroup(f,z,M),f+=z,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function or(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function an(r){let t={};for(let e=0;e<r.length;e++){let n=or(r[e]);for(let i in n)t[i]=n[i]}return t}function z0(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function mu(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var ar={clone:or,merge:an},H0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,V0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Se=class extends dn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=H0,this.fragmentShader=V0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=or(t.uniforms),this.uniformsGroups=z0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Xs=class extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ls=new D,yd=new Nt,_d=new Nt,Be=class extends Xs{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ws*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Po*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ws*2*Math.atan(Math.tan(Po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ls.x,ls.y).multiplyScalar(-t/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ls.x,ls.y).multiplyScalar(-t/ls.z)}getViewSize(t,e){return this.getViewBounds(t,yd,_d),e.subVectors(_d,yd)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Po*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Dr=-90,Ur=1,rl=class extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Be(Dr,Ur,t,e);i.layers=this.layers,this.add(i);let s=new Be(Dr,Ur,t,e);s.layers=this.layers,this.add(s);let o=new Be(Dr,Ur,t,e);o.layers=this.layers,this.add(o);let a=new Be(Dr,Ur,t,e);a.layers=this.layers,this.add(a);let l=new Be(Dr,Ur,t,e);l.layers=this.layers,this.add(l);let c=new Be(Dr,Ur,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===ii)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===No)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ho=class extends He{constructor(t=[],e=ir,n,i,s,o,a,l,c,h){super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ol=class extends yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ho(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new fs(5,5,5),s=new Se({name:"CubemapFromEquirect",uniforms:or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Oe,blending:Zi});s.uniforms.tEquirect.value=e;let o=new ce(i,s),a=e.minFilter;return e.minFilter===ai&&(e.minFilter=ze),new rl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},Ue=class extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}},G0={type:"move"},Wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(G0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ue;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Vo=class r{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new nt(t),this.near=e,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ys=class extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},qr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=el,this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},fn=new D,Xr=class r{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ni(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ni(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ni(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ni(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ni(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),i=xe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),i=xe(i,this.array),s=xe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new Ct(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var vd=new D,Md=new he,bd=new he,W0=new D,Sd=new mt,Wa=new D,Nh=new _n,Ed=new mt,Fh=new qs,Hi=class extends ce{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Gh,this.bindMatrix=new mt,this.bindMatrixInverse=new mt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Dn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Wa),this.boundingBox.expandByPoint(Wa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _n),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Wa),this.boundingSphere.expandByPoint(Wa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nh.copy(this.boundingSphere),Nh.applyMatrix4(i),t.ray.intersectsSphere(Nh)!==!1&&(Ed.copy(i).invert(),Fh.copy(t.ray).applyMatrix4(Ed),!(this.boundingBox!==null&&Fh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Fh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new he,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Gh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===dp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Md.fromBufferAttribute(i.attributes.skinIndex,t),bd.fromBufferAttribute(i.attributes.skinWeight,t),vd.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){let o=bd.getComponent(s);if(o!==0){let a=Md.getComponent(s);Sd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(W0.copy(vd).applyMatrix4(Sd),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Yr=class extends Ae{constructor(){super(),this.isBone=!0,this.type="Bone"}},Vi=class extends He{constructor(t=null,e=1,n=1,i,s,o,a,l,c=Qe,h=Qe,u,d){super(null,o,a,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wd=new mt,q0=new mt,ds=class r{constructor(t=[],e=[]){this.uuid=si(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new mt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new mt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=t.length;s<o;s++){let a=t[s]?t[s].matrixWorld:q0;wd.multiplyMatrices(a,e[s]),wd.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Vi(e,t,t,Nn,Yn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let s=t.bones[n],o=e[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Yr),this.bones.push(o),this.boneInverses.push(new mt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},gi=class extends Ct{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Nr=new mt,Td=new mt,qa=[],Ad=new Dn,X0=new mt,Ao=new ce,Ro=new _n,ri=class extends ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new gi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,X0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Nr),Ad.copy(t.boundingBox).applyMatrix4(Nr),this.boundingBox.union(Ad)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _n),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Nr),Ro.copy(t.boundingSphere).applyMatrix4(Nr),this.boundingSphere.union(Ro)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Ao.geometry=this.geometry,Ao.material=this.material,Ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ro.copy(this.boundingSphere),Ro.applyMatrix4(n),t.ray.intersectsSphere(Ro)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Nr),Td.multiplyMatrices(n,Nr),Ao.matrixWorld=Td,Ao.raycast(t,qa);for(let o=0,a=qa.length;o<a;o++){let l=qa[o];l.instanceId=s,l.object=this,e.push(l)}qa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new gi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vi(new Float32Array(i*this.count),i,this.count,no,Yn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Oh=new D,Y0=new D,K0=new Kt,fi=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Oh.subVectors(n,e).cross(Y0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Oh),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||K0.getNormalMatrix(t),i=this.coplanarPoint(Oh).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Os=new _n,Z0=new Nt(.5,.5),Xa=new D,Kr=class{constructor(t=new fi,e=new fi,n=new fi,i=new fi,s=new fi,o=new fi){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ii,n=!1){let i=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],g=s[8],x=s[9],m=s[10],p=s[11],_=s[12],y=s[13],v=s[14],b=s[15];if(i[0].setComponents(c-o,f-h,p-g,b-_).normalize(),i[1].setComponents(c+o,f+h,p+g,b+_).normalize(),i[2].setComponents(c+a,f+u,p+x,b+y).normalize(),i[3].setComponents(c-a,f-u,p-x,b-y).normalize(),n)i[4].setComponents(l,d,m,v).normalize(),i[5].setComponents(c-l,f-d,p-m,b-v).normalize();else if(i[4].setComponents(c-l,f-d,p-m,b-v).normalize(),e===ii)i[5].setComponents(c+l,f+d,p+m,b+v).normalize();else if(e===No)i[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(t){Os.center.set(0,0,0);let e=Z0.distanceTo(t.center);return Os.radius=.7071067811865476+e,Os.applyMatrix4(t.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Xa.x=i.normal.x>0?t.max.x:t.min.x,Xa.y=i.normal.y>0?t.max.y:t.min.y,Xa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Xa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ks=class extends dn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},al=new D,ll=new D,Rd=new mt,Co=new qs,Ya=new _n,kh=new D,Cd=new D,Zs=class extends Ae{constructor(t=new de,e=new Ks){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)al.fromBufferAttribute(e,i-1),ll.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=al.distanceTo(ll);t.setAttribute("lineDistance",new ie(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(i),Ya.radius+=s,t.ray.intersectsSphere(Ya)===!1)return;Rd.copy(i).invert(),Co.copy(t.ray).applyMatrix4(Rd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=h.getX(x),_=h.getX(x+1),y=Ka(this,t,Co,l,p,_,x);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(f),p=Ka(this,t,Co,l,x,m,g-1);p&&e.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=Ka(this,t,Co,l,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=Ka(this,t,Co,l,g-1,f,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ka(r,t,e,n,i,s,o){let a=r.geometry.attributes.position;if(al.fromBufferAttribute(a,i),ll.fromBufferAttribute(a,s),e.distanceSqToSegment(al,ll,kh,Cd)>n)return;kh.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(kh);if(!(c<t.near||c>t.far))return{distance:c,point:Cd.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var Id=new D,Pd=new D,Zr=class extends Zs{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)Id.fromBufferAttribute(e,i),Pd.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Id.distanceTo(Pd);t.setAttribute("lineDistance",new ie(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Go=class extends Zs{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},ps=class extends dn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ld=new mt,qh=new qs,Za=new _n,$a=new D,Xn=class extends Ae{constructor(t=new de,e=new ps){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(i),Za.radius+=s,t.ray.intersectsSphere(Za)===!1)return;Ld.copy(i).invert(),qh.copy(t.ray).applyMatrix4(Ld);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);$a.fromBufferAttribute(u,m),Dd($a,m,l,i,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)$a.fromBufferAttribute(u,g),Dd($a,g,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Dd(r,t,e,n,i,s,o){let a=qh.distanceSqToPoint(r);if(a<e){let l=new D;qh.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var $s=class extends He{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Wo=class extends He{constructor(t,e,n=ys,i,s,o,a=Qe,l=Qe,c,h=zr,u=1){if(h!==zr&&h!==eo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},qo=class extends He{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Gi=class r extends de{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new D,h=new Nt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(a,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xi=class r extends de{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],f=[],g=0,x=[],m=n/2,p=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ie(u,3)),this.setAttribute("normal",new ie(d,3)),this.setAttribute("uv",new ie(f,2));function _(){let v=new D,b=new D,S=0,E=(e-t)/n;for(let A=0;A<=s;A++){let M=[],w=A/s,P=w*(e-t)+t;for(let R=0;R<=i;R++){let N=R/i,F=N*l+a,O=Math.sin(F),I=Math.cos(F);b.x=P*O,b.y=-w*n+m,b.z=P*I,u.push(b.x,b.y,b.z),v.set(O,E,I).normalize(),d.push(v.x,v.y,v.z),f.push(N,1-w),M.push(g++)}x.push(M)}for(let A=0;A<i;A++)for(let M=0;M<s;M++){let w=x[M][A],P=x[M+1][A],R=x[M+1][A+1],N=x[M][A+1];(t>0||M!==0)&&(h.push(w,P,N),S+=3),(e>0||M!==s-1)&&(h.push(P,R,N),S+=3)}c.addGroup(p,S,0),p+=S}function y(v){let b=g,S=new Nt,E=new D,A=0,M=v===!0?t:e,w=v===!0?1:-1;for(let R=1;R<=i;R++)u.push(0,m*w,0),d.push(0,w,0),f.push(.5,.5),g++;let P=g;for(let R=0;R<=i;R++){let F=R/i*l+a,O=Math.cos(F),I=Math.sin(F);E.x=M*I,E.y=m*w,E.z=M*O,u.push(E.x,E.y,E.z),d.push(0,w,0),S.x=O*.5+.5,S.y=I*.5*w+.5,f.push(S.x,S.y),g++}for(let R=0;R<i;R++){let N=b+R,F=P+R;v===!0?h.push(F,F+1,N):h.push(F+1,F,N),A+=3}c.addGroup(p,A,v===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},oi=class r extends xi{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},cl=class r extends de{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],o=[];a(i),c(n),h(),this.setAttribute("position",new ie(s,3)),this.setAttribute("normal",new ie(s.slice(),3)),this.setAttribute("uv",new ie(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new D,v=new D,b=new D;for(let S=0;S<e.length;S+=3)f(e[S+0],y),f(e[S+1],v),f(e[S+2],b),l(y,v,b,_)}function l(_,y,v,b){let S=b+1,E=[];for(let A=0;A<=S;A++){E[A]=[];let M=_.clone().lerp(v,A/S),w=y.clone().lerp(v,A/S),P=S-A;for(let R=0;R<=P;R++)R===0&&A===S?E[A][R]=M:E[A][R]=M.clone().lerp(w,R/P)}for(let A=0;A<S;A++)for(let M=0;M<2*(S-A)-1;M++){let w=Math.floor(M/2);M%2===0?(d(E[A][w+1]),d(E[A+1][w]),d(E[A][w])):(d(E[A][w+1]),d(E[A+1][w+1]),d(E[A+1][w]))}}function c(_){let y=new D;for(let v=0;v<s.length;v+=3)y.x=s[v+0],y.y=s[v+1],y.z=s[v+2],y.normalize().multiplyScalar(_),s[v+0]=y.x,s[v+1]=y.y,s[v+2]=y.z}function h(){let _=new D;for(let y=0;y<s.length;y+=3){_.x=s[y+0],_.y=s[y+1],_.z=s[y+2];let v=m(_)/2/Math.PI+.5,b=p(_)/Math.PI+.5;o.push(v,1-b)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let y=o[_+0],v=o[_+2],b=o[_+4],S=Math.max(y,v,b),E=Math.min(y,v,b);S>.9&&E<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),b<.2&&(o[_+4]+=1))}}function d(_){s.push(_.x,_.y,_.z)}function f(_,y){let v=_*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function g(){let _=new D,y=new D,v=new D,b=new D,S=new Nt,E=new Nt,A=new Nt;for(let M=0,w=0;M<s.length;M+=9,w+=6){_.set(s[M+0],s[M+1],s[M+2]),y.set(s[M+3],s[M+4],s[M+5]),v.set(s[M+6],s[M+7],s[M+8]),S.set(o[w+0],o[w+1]),E.set(o[w+2],o[w+3]),A.set(o[w+4],o[w+5]),b.copy(_).add(y).add(v).divideScalar(3);let P=m(b);x(S,w+0,_,P),x(E,w+2,y,P),x(A,w+4,v,P)}}function x(_,y,v,b){b<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=b/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.details)}};var Xo=class r extends cl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},Yo=class r extends de{constructor(t=[new Nt(0,-.5),new Nt(.5,0),new Nt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ee(i,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],h=1/e,u=new D,d=new Nt,f=new D,g=new D,x=new D,m=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let _=0;_<=e;_++){let y=n+_*h*i,v=Math.sin(y),b=Math.cos(y);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*v,u.y=t[S].y,u.z=t[S].x*b,o.push(u.x,u.y,u.z),d.x=_/e,d.y=S/(t.length-1),a.push(d.x,d.y);let E=l[3*S+0]*v,A=l[3*S+1],M=l[3*S+0]*b;c.push(E,A,M)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){let v=y+_*t.length,b=v,S=v+t.length,E=v+t.length+1,A=v+1;s.push(b,S,A),s.push(E,A,S)}this.setIndex(s),this.setAttribute("position",new ie(o,3)),this.setAttribute("uv",new ie(a,2)),this.setAttribute("normal",new ie(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}};var Un=class r extends de{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let _=p*d-o;for(let y=0;y<c;y++){let v=y*u-s;g.push(v,-_,0),x.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let y=_+c*p,v=_+c*(p+1),b=_+1+c*(p+1),S=_+1+c*p;f.push(y,v,S),f.push(v,b,S)}this.setIndex(f),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(x,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};var ms=class r extends de{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new D,d=new D,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let _=[],y=p/n,v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let b=0;b<=e;b++){let S=b/e;u.x=-t*Math.cos(i+S*s)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(i+S*s)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(S+v,1-y),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){let y=h[p][_+1],v=h[p][_],b=h[p+1][_],S=h[p+1][_+1];(p!==0||o>0)&&f.push(y,v,S),(p!==n-1||l<Math.PI)&&f.push(v,b,S)}this.setIndex(f),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(x,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var js=class extends dn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fc,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Mn=class extends js{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Nt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ee(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var gs=class extends dn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new nt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fc,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var hl=class extends dn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ul=class extends dn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ja(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function $0(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function j0(r){function t(i,s){return r[i]-r[s]}let e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Ud(r,t,e){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=e[s]*t;for(let l=0;l!==t;++l)i[o++]=r[a+l]}return i}function Ip(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(t.push(s.time),e.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(t.push(s.time),e.push(o)),s=r[i++];while(s!==void 0)}var Wi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];t:{e:{let o;n:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break e}o=e.length;break n}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$r=class extends Wi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bs,endingEnd:Bs}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case zs:s=t,a=2*e-n;break;case Do:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zs:o=t,l=2*n-e;break;case Do:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,y=(-1-f)*m+(1.5+f)*x+.5*g,v=f*m-f*x;for(let b=0;b!==a;++b)s[b]=p*o[h+b]+_*o[c+b]+y*o[l+b]+v*o[u+b];return s}},Ko=class extends Wi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*u+o[l+d]*h;return s}},fl=class extends Wi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},bn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ja(e,this.TimeBufferType),this.values=ja(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ja(t.times,Array),values:ja(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $r(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Vs:e=this.InterpolantFactoryMethodDiscrete;break;case Gs:e=this.InterpolantFactoryMethodLinear;break;case Or:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vs;case this.InterpolantFactoryMethodLinear:return Gs;case this.InterpolantFactoryMethodSmooth:return Or}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&$0(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Or,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=Gs;var qi=class extends bn{constructor(t,e,n){super(t,e,n)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Vs;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Zo=class extends bn{constructor(t,e,n,i){super(t,e,n,i)}};Zo.prototype.ValueTypeName="color";var yi=class extends bn{constructor(t,e,n,i){super(t,e,n,i)}};yi.prototype.ValueTypeName="number";var dl=class extends Wi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)jt.slerpFlat(s,0,o,c-a,o,c,l);return s}},_i=class extends bn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new dl(this.times,this.values,this.getValueSize(),t)}};_i.prototype.ValueTypeName="quaternion";_i.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends bn{constructor(t,e,n){super(t,e,n)}};Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Vs;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var vi=class extends bn{constructor(t,e,n,i){super(t,e,n,i)}};vi.prototype.ValueTypeName="vector";var Js=class{constructor(t="",e=-1,n=[],i=uc){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=si(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(Q0(n[o]).scale(i));let s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s.userData=JSON.parse(t.userData||"{}"),s}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let s=0,o=n.length;s!==o;++s)e.push(bn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let s=e.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let h=j0(l);l=Ud(l,1,h),c=Ud(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new yi(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){let c=t[a],h=c.name.match(s);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,g,x){if(f.length!==0){let m=[],p=[];Ip(f,m,p,g),m.length!==0&&x.push(new u(d,m,p))}},i=[],s=t.name||"default",o=t.fps||30,a=t.blendMode,l=t.length||-1,c=t.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)f[d[g].morphTargets[x]]=-1;for(let x in f){let m=[],p=[];for(let _=0;_!==d[g].morphTargets.length;++_){let y=d[g];m.push(y.time),p.push(y.morphTarget===x?1:0)}i.push(new yi(".morphTargetInfluence["+x+"]",m,p))}l=f.length*o}else{let f=".bones["+e[u].name+"]";n(vi,f+".position",d,"pos",i),n(_i,f+".quaternion",d,"rot",i),n(vi,f+".scale",d,"scl",i)}}return i.length===0?null:new this(s,l,i,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function J0(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return yi;case"vector":case"vector2":case"vector3":case"vector4":return vi;case"color":return Zo;case"quaternion":return _i;case"bool":case"boolean":return qi;case"string":return Xi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Q0(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=J0(r.type);if(r.times===void 0){let e=[],n=[];Ip(r.keys,e,n,"value"),r.times=e,r.values=n}return t.parse!==void 0?t.parse(r):new t(r.name,r.times,r.values,r.interpolation)}var pi={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},pl=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Pp=new pl,Mi=class{constructor(t){this.manager=t!==void 0?t:Pp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Mi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oi={},Xh=class extends Error{constructor(t,e){super(t),this.response=e}},jr=class extends Mi{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=pi.get(`file:${t}`);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(Oi[t]!==void 0){Oi[t].push({onLoad:e,onProgress:n,onError:i});return}Oi[t]=[],Oi[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Oi[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,x=0,m=new ReadableStream({start(p){_();function _(){u.read().then(({done:y,value:v})=>{if(y)p.close();else{x+=v.byteLength;let b=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let S=0,E=h.length;S<E;S++){let A=h[S];A.onProgress&&A.onProgress(b)}p.enqueue(v),_()}},y=>{p.error(y)})}}});return new Response(m)}else throw new Xh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{pi.add(`file:${t}`,c);let h=Oi[t];delete Oi[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Oi[t];if(h===void 0)throw this.manager.itemError(t),c;delete Oi[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Fr=new WeakMap,ml=class extends Mi{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=pi.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let u=Fr.get(o);u===void 0&&(u=[],Fr.set(o,u)),u.push({onLoad:e,onError:i})}return o}let a=Hr("img");function l(){h(),e&&e(this);let u=Fr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Fr.delete(this),s.manager.itemEnd(t)}function c(u){h(),i&&i(u),pi.remove(`image:${t}`);let d=Fr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}Fr.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),pi.add(`image:${t}`,a),s.manager.itemStart(t),a.src=t,a}};var Yi=class extends Mi{constructor(t){super(t)}load(t,e,n,i){let s=new He,o=new ml(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}},Qs=class extends Ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},$o=class extends Qs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Bh=new mt,Nd=new D,Fd=new D,jo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kr,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Nd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nd),Fd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fd),e.updateMatrixWorld(),Bh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Bh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Yh=class extends jo{constructor(){super(new Be(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Ws*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Jo=class extends Qs{constructor(t,e,n=0,i=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Yh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Od=new mt,Io=new D,zh=new D,Kh=class extends jo{constructor(){super(new Be(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Nt(4,2),this._viewportCount=6,this._viewports=[new he(2,1,1,1),new he(0,1,1,1),new he(3,1,1,1),new he(1,1,1,1),new he(3,0,1,1),new he(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Io.setFromMatrixPosition(t.matrixWorld),n.position.copy(Io),zh.copy(n.position),zh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(zh),n.updateMatrixWorld(),i.makeTranslation(-Io.x,-Io.y,-Io.z),Od.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Od,n.coordinateSystem,n.reversedDepth)}},tr=class extends Qs{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Kh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},er=class extends Xs{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zh=class extends jo{constructor(){super(new er(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},nr=class extends Qs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new Zh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ki=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},Qo=class extends de{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Hh=new WeakMap,ta=class extends Mi{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=pi.get(`image-bitmap:${t}`);if(o!==void 0){if(s.manager.itemStart(t),o.then){o.then(c=>{if(Hh.has(o)===!0)i&&i(Hh.get(o)),s.manager.itemError(t),s.manager.itemEnd(t);else return e&&e(c),s.manager.itemEnd(t),c});return}return setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return pi.add(`image-bitmap:${t}`,c),e&&e(c),s.manager.itemEnd(t),c}).catch(function(c){i&&i(c),Hh.set(l,c),pi.remove(`image-bitmap:${t}`),s.manager.itemError(t),s.manager.itemEnd(t)});pi.add(`image-bitmap:${t}`,l),s.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var gl=class extends Be{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var xl=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,s,o;switch(e){case"quaternion":i=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,i=this.valueSize,s=t*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[s+a]=n[a];o=e}else{o+=e;let a=e/o;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,i=t*e+e,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-s,e)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){a.setValue(n,i);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let s=n,o=i;s!==o;++s)e[s]=e[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,s){if(i>=.5)for(let o=0;o!==s;++o)t[e+o]=t[n+o]}_slerp(t,e,n,i){jt.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,s){let o=this._workIndex*s;jt.multiplyQuaternionsFlat(t,o,t,e,t,n),jt.slerpFlat(t,e,t,e,t,o,i)}_lerp(t,e,n,i,s){let o=1-i;for(let a=0;a!==s;++a){let l=e+a;t[l]=t[l]*o+t[n+a]*i}}_lerpAdditive(t,e,n,i,s){for(let o=0;o!==s;++o){let a=e+o;t[a]=t[a]+t[n+o]*i}}},gu="\\[\\]\\.:\\/",tg=new RegExp("["+gu+"]","g"),xu="[^"+gu+"]",eg="[^"+gu.replace("\\.","")+"]",ng=/((?:WC+[\/:])*)/.source.replace("WC",xu),ig=/(WCOD+)?/.source.replace("WCOD",eg),sg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xu),rg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xu),og=new RegExp("^"+ng+ig+sg+rg+"$"),ag=["material","materials","bones","map"],$h=class{constructor(t,e,n){let i=n||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Me=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(tg,"")}static parseTrackName(t){let e=og.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);ag.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=$h;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yl=class{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;let s=e.tracks,o=s.length,a=new Array(o),l={endingStart:Bs,endingEnd:Bs};for(let c=0;c!==o;++c){let h=s[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=pp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){let i=this._clip.duration,s=t._clip.duration,o=s/i,a=i/s;t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let i=this._mixer,s=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=s,l[1]=s+n,c[0]=t/o,c[1]=e/o,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}let s=this._startTime;if(s!==null){let l=(t-s)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);let o=this._updateTime(e),a=this._updateWeight(t);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case gp:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case uc:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,i=this.time+t,s=this._loopCount,o=n===mp;if(t===0)return s===-1?i:o&&(s&1)===1?e-i:i;if(n===hc){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(s===-1&&(t>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=e||i<0){let a=Math.floor(i/e);i-=e*a,s+=Math.abs(a);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(s&1)===1)return e-i}return i}_setEndings(t,e,n){let i=this._interpolantSettings;n?(i.endingStart=zs,i.endingEnd=zs):(t?i.endingStart=this.zeroSlopeAtStart?zs:Bs:i.endingStart=Do,e?i.endingEnd=this.zeroSlopeAtEnd?zs:Bs:i.endingEnd=Do)}_scheduleFading(t,e,n){let i=this._mixer,s=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=s,l[0]=e,a[1]=s+t,l[1]=n,this}},lg=new Float32Array(1),ea=class extends mi{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){let n=t._localRoot||this._root,i=t._clip.tracks,s=i.length,o=t._propertyBindings,a=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==s;++u){let d=i[u],f=d.name,g=h[f];if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,f));continue}let x=e&&e._propertyBindings[u].binding.parsedPath;g=new xl(Me.create(n,f,x),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,f),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,i=t._clip.uuid,s=this._actionsByClip[i];this._bindAction(t,s&&s.knownActions[0]),this._addInactiveAction(t,i,n)}let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let s=e[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let s=e[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let i=this._actions,s=this._actionsByClip,o=s[e];if(o===void 0)o={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,s[e]=o;else{let a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=i.length,i.push(t),o.actionByRoot[n]=t}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;let s=t._clip.uuid,o=this._actionsByClip,a=o[s],l=a.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;let u=a.actionByRoot,d=(t._localRoot||this._root).uuid;delete u[d],l.length===0&&delete o[s],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let s=e[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_addInactiveBinding(t,e,n){let i=this._bindingsByRootAndName,s=this._bindings,o=i[e];o===void 0&&(o={},i[e]=o),o[n]=t,t._cacheIndex=s.length,s.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,i=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[i],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete a[s],Object.keys(a).length===0&&delete o[i]}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new Ko(new Float32Array(2),new Float32Array(2),1,lg),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,s=e[i];t.__cacheIndex=i,e[i]=t,s.__cacheIndex=n,e[n]=s}clipAction(t,e,n){let i=e||this._root,s=i.uuid,o=typeof t=="string"?Js.findByName(i,t):t,a=o!==null?o.uuid:t,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=uc),l!==void 0){let u=l.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new yl(this,o,e,n);return this._bindAction(h,c),this._addInactiveAction(h,a,s),h}existingAction(t,e){let n=e||this._root,i=n.uuid,s=typeof t=="string"?Js.findByName(n,t):t,o=s?s.uuid:t,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,i=this.time+=t,s=Math.sign(t),o=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,s,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){let o=s.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,s=i[e];if(s!==void 0)for(let o in s){let a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var cs=new D,Ja=new mt,Vh=new mt,na=class extends Zr{constructor(t){let e=Lp(t),n=new de,i=[],s=[];for(let c=0;c<e.length;c++){let h=e[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),s.push(0,0,0),s.push(0,0,0))}n.setAttribute("position",new ie(i,3)),n.setAttribute("color",new ie(s,3));let o=new Ks({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,o),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1;let a=new nt(255),l=new nt(65280);this.setColors(a,l)}updateMatrixWorld(t){let e=this.bones,n=this.geometry,i=n.getAttribute("position");Vh.copy(this.root.matrixWorld).invert();for(let s=0,o=0;s<e.length;s++){let a=e[s];a.parent&&a.parent.isBone&&(Ja.multiplyMatrices(Vh,a.matrixWorld),cs.setFromMatrixPosition(Ja),i.setXYZ(o,cs.x,cs.y,cs.z),Ja.multiplyMatrices(Vh,a.parent.matrixWorld),cs.setFromMatrixPosition(Ja),i.setXYZ(o+1,cs.x,cs.y,cs.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}setColors(t,e){let i=this.geometry.getAttribute("color");for(let s=0;s<i.count;s+=2)i.setXYZ(s,t.r,t.g,t.b),i.setXYZ(s+1,e.r,e.g,e.b);return i.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};function Lp(r){let t=[];r.isBone===!0&&t.push(r);for(let e=0;e<r.children.length;e++)t.push(...Lp(r.children[e]));return t}function yu(r,t,e,n){let i=cg(n);switch(e){case au:return r*t;case no:return r*t/i.components*i.byteLength;case Dl:return r*t/i.components*i.byteLength;case cu:return r*t*2/i.components*i.byteLength;case Ul:return r*t*2/i.components*i.byteLength;case lu:return r*t*3/i.components*i.byteLength;case Nn:return r*t*4/i.components*i.byteLength;case Nl:return r*t*4/i.components*i.byteLength;case sa:case ra:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case oa:case aa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ol:case Bl:return Math.max(r,16)*Math.max(t,8)/4;case Fl:case kl:return Math.max(r,8)*Math.max(t,8)/2;case zl:case Hl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Vl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case ql:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case $l:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case jl:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case tc:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case ec:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case nc:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case ic:case sc:case rc:return Math.ceil(r/4)*Math.ceil(t/4)*16;case oc:case ac:return Math.ceil(r/4)*Math.ceil(t/4)*8;case lc:case cc:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cg(r){switch(r){case li:case iu:return{byteLength:1,components:1};case Qr:case su:case ci:return{byteLength:2,components:1};case Pl:case Ll:return{byteLength:2,components:4};case ys:case Il:case Yn:return{byteLength:4,components:1};case ru:case ou:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function nm(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function ug(r){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=r.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var fg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dg=`#ifdef USE_ALPHAHASH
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
#endif`,pg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yg=`#ifdef USE_AOMAP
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
#endif`,_g=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vg=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Mg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Eg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wg=`#ifdef USE_IRIDESCENCE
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
#endif`,Tg=`#ifdef USE_BUMPMAP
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
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ig=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ug=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ng=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Fg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Og=`vec3 transformedNormal = objectNormal;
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
#endif`,kg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wg=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,qg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xg=`#ifdef USE_ENVMAP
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
#endif`,Yg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kg=`#ifdef USE_ENVMAP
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
#endif`,Zg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$g=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qg=`#ifdef USE_GRADIENTMAP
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
}`,tx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ex=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ix=`uniform bool receiveShadow;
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
#endif`,sx=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,rx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ax=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,hx=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ux=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,fx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,dx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,px=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_x=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mx=`#if defined( USE_POINTS_UV )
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
#endif`,bx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ex=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ax=`#ifdef USE_MORPHTARGETS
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
#endif`,Rx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ix=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Px=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ux=`#ifdef USE_NORMALMAP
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
#endif`,Nx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ox=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Hx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Kx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,$x=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,jx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jx=`#ifdef USE_SKINNING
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
#endif`,Qx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ty=`#ifdef USE_SKINNING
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
#endif`,ey=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ny=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ry=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,oy=`#ifdef USE_TRANSMISSION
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
#endif`,ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,uy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fy=`uniform sampler2D t2D;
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
}`,dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,py=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,my=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xy=`#include <common>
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
}`,yy=`#if DEPTH_PACKING == 3200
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
}`,_y=`#define DISTANCE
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
}`,vy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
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
	gl_FragColor = packDepthToRGBA( dist );
}`,My=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,by=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sy=`uniform float scale;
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
}`,Ey=`uniform vec3 diffuse;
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
}`,wy=`#include <common>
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
}`,Ty=`uniform vec3 diffuse;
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
}`,Ay=`#define LAMBERT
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
}`,Ry=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Cy=`#define MATCAP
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
}`,Iy=`#define MATCAP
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
}`,Py=`#define NORMAL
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
}`,Ly=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Dy=`#define PHONG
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
}`,Uy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ny=`#define STANDARD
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
}`,Fy=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Oy=`#define TOON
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
}`,ky=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,By=`uniform float size;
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
}`,zy=`uniform vec3 diffuse;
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
}`,Hy=`#include <common>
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
}`,Vy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Gy=`uniform float rotation;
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
}`,Wy=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:fg,alphahash_pars_fragment:dg,alphamap_fragment:pg,alphamap_pars_fragment:mg,alphatest_fragment:gg,alphatest_pars_fragment:xg,aomap_fragment:yg,aomap_pars_fragment:_g,batching_pars_vertex:vg,batching_vertex:Mg,begin_vertex:bg,beginnormal_vertex:Sg,bsdfs:Eg,iridescence_fragment:wg,bumpmap_pars_fragment:Tg,clipping_planes_fragment:Ag,clipping_planes_pars_fragment:Rg,clipping_planes_pars_vertex:Cg,clipping_planes_vertex:Ig,color_fragment:Pg,color_pars_fragment:Lg,color_pars_vertex:Dg,color_vertex:Ug,common:Ng,cube_uv_reflection_fragment:Fg,defaultnormal_vertex:Og,displacementmap_pars_vertex:kg,displacementmap_vertex:Bg,emissivemap_fragment:zg,emissivemap_pars_fragment:Hg,colorspace_fragment:Vg,colorspace_pars_fragment:Gg,envmap_fragment:Wg,envmap_common_pars_fragment:qg,envmap_pars_fragment:Xg,envmap_pars_vertex:Yg,envmap_physical_pars_fragment:sx,envmap_vertex:Kg,fog_vertex:Zg,fog_pars_vertex:$g,fog_fragment:jg,fog_pars_fragment:Jg,gradientmap_pars_fragment:Qg,lightmap_pars_fragment:tx,lights_lambert_fragment:ex,lights_lambert_pars_fragment:nx,lights_pars_begin:ix,lights_toon_fragment:rx,lights_toon_pars_fragment:ox,lights_phong_fragment:ax,lights_phong_pars_fragment:lx,lights_physical_fragment:cx,lights_physical_pars_fragment:hx,lights_fragment_begin:ux,lights_fragment_maps:fx,lights_fragment_end:dx,logdepthbuf_fragment:px,logdepthbuf_pars_fragment:mx,logdepthbuf_pars_vertex:gx,logdepthbuf_vertex:xx,map_fragment:yx,map_pars_fragment:_x,map_particle_fragment:vx,map_particle_pars_fragment:Mx,metalnessmap_fragment:bx,metalnessmap_pars_fragment:Sx,morphinstance_vertex:Ex,morphcolor_vertex:wx,morphnormal_vertex:Tx,morphtarget_pars_vertex:Ax,morphtarget_vertex:Rx,normal_fragment_begin:Cx,normal_fragment_maps:Ix,normal_pars_fragment:Px,normal_pars_vertex:Lx,normal_vertex:Dx,normalmap_pars_fragment:Ux,clearcoat_normal_fragment_begin:Nx,clearcoat_normal_fragment_maps:Fx,clearcoat_pars_fragment:Ox,iridescence_pars_fragment:kx,opaque_fragment:Bx,packing:zx,premultiplied_alpha_fragment:Hx,project_vertex:Vx,dithering_fragment:Gx,dithering_pars_fragment:Wx,roughnessmap_fragment:qx,roughnessmap_pars_fragment:Xx,shadowmap_pars_fragment:Yx,shadowmap_pars_vertex:Kx,shadowmap_vertex:Zx,shadowmask_pars_fragment:$x,skinbase_vertex:jx,skinning_pars_vertex:Jx,skinning_vertex:Qx,skinnormal_vertex:ty,specularmap_fragment:ey,specularmap_pars_fragment:ny,tonemapping_fragment:iy,tonemapping_pars_fragment:sy,transmission_fragment:ry,transmission_pars_fragment:oy,uv_pars_fragment:ay,uv_pars_vertex:ly,uv_vertex:cy,worldpos_vertex:hy,background_vert:uy,background_frag:fy,backgroundCube_vert:dy,backgroundCube_frag:py,cube_vert:my,cube_frag:gy,depth_vert:xy,depth_frag:yy,distanceRGBA_vert:_y,distanceRGBA_frag:vy,equirect_vert:My,equirect_frag:by,linedashed_vert:Sy,linedashed_frag:Ey,meshbasic_vert:wy,meshbasic_frag:Ty,meshlambert_vert:Ay,meshlambert_frag:Ry,meshmatcap_vert:Cy,meshmatcap_frag:Iy,meshnormal_vert:Py,meshnormal_frag:Ly,meshphong_vert:Dy,meshphong_frag:Uy,meshphysical_vert:Ny,meshphysical_frag:Fy,meshtoon_vert:Oy,meshtoon_frag:ky,points_vert:By,points_frag:zy,shadow_vert:Hy,shadow_frag:Vy,sprite_vert:Gy,sprite_frag:Wy},ut={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Si={basic:{uniforms:an([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:an([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new nt(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:an([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:an([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:an([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new nt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:an([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:an([ut.points,ut.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:an([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:an([ut.common,ut.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:an([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:an([ut.sprite,ut.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:an([ut.common,ut.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:an([ut.lights,ut.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Si.physical={uniforms:an([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var dc={r:0,b:0,g:0},lr=new vn,qy=new mt;function Xy(r,t,e,n,i,s,o){let a=new nt(0),l=s===!0?0:1,c,h,u=null,d=0,f=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1,b=g(y);b===null?p(a,l):b&&b.isColor&&(p(b,1),v=!0);let S=r.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(y,v){let b=g(v);b&&(b.isCubeTexture||b.mapping===ia)?(h===void 0&&(h=new ce(new fs(1,1,1),new Se({name:"BackgroundCubeMaterial",uniforms:or(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:Oe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),lr.copy(v.backgroundRotation),lr.x*=-1,lr.y*=-1,lr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(qy.makeRotationFromEuler(lr)),h.material.toneMapped=le.getTransfer(b.colorSpace)!==ye,(u!==b||d!==b.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,f=r.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new ce(new Un(2,2),new Se({name:"BackgroundMaterial",uniforms:or(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=le.getTransfer(b.colorSpace)!==ye,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,f=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(dc,mu(r)),n.buffers.color.setClear(dc.r,dc.g,dc.b,v,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:m,dispose:_}}function Yy(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,o=!1;function a(w,P,R,N,F){let O=!1,I=u(N,R,P);s!==I&&(s=I,c(s.object)),O=f(w,N,R,F),O&&g(w,N,R,F),F!==null&&t.update(F,r.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,v(w,P,R,N),F!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return r.createVertexArray()}function c(w){return r.bindVertexArray(w)}function h(w){return r.deleteVertexArray(w)}function u(w,P,R){let N=R.wireframe===!0,F=n[w.id];F===void 0&&(F={},n[w.id]=F);let O=F[P.id];O===void 0&&(O={},F[P.id]=O);let I=O[N];return I===void 0&&(I=d(l()),O[N]=I),I}function d(w){let P=[],R=[],N=[];for(let F=0;F<e;F++)P[F]=0,R[F]=0,N[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:R,attributeDivisors:N,object:w,attributes:{},index:null}}function f(w,P,R,N){let F=s.attributes,O=P.attributes,I=0,G=R.getAttributes();for(let z in G)if(G[z].location>=0){let et=F[z],ht=O[z];if(ht===void 0&&(z==="instanceMatrix"&&w.instanceMatrix&&(ht=w.instanceMatrix),z==="instanceColor"&&w.instanceColor&&(ht=w.instanceColor)),et===void 0||et.attribute!==ht||ht&&et.data!==ht.data)return!0;I++}return s.attributesNum!==I||s.index!==N}function g(w,P,R,N){let F={},O=P.attributes,I=0,G=R.getAttributes();for(let z in G)if(G[z].location>=0){let et=O[z];et===void 0&&(z==="instanceMatrix"&&w.instanceMatrix&&(et=w.instanceMatrix),z==="instanceColor"&&w.instanceColor&&(et=w.instanceColor));let ht={};ht.attribute=et,et&&et.data&&(ht.data=et.data),F[z]=ht,I++}s.attributes=F,s.attributesNum=I,s.index=N}function x(){let w=s.newAttributes;for(let P=0,R=w.length;P<R;P++)w[P]=0}function m(w){p(w,0)}function p(w,P){let R=s.newAttributes,N=s.enabledAttributes,F=s.attributeDivisors;R[w]=1,N[w]===0&&(r.enableVertexAttribArray(w),N[w]=1),F[w]!==P&&(r.vertexAttribDivisor(w,P),F[w]=P)}function _(){let w=s.newAttributes,P=s.enabledAttributes;for(let R=0,N=P.length;R<N;R++)P[R]!==w[R]&&(r.disableVertexAttribArray(R),P[R]=0)}function y(w,P,R,N,F,O,I){I===!0?r.vertexAttribIPointer(w,P,R,F,O):r.vertexAttribPointer(w,P,R,N,F,O)}function v(w,P,R,N){x();let F=N.attributes,O=R.getAttributes(),I=P.defaultAttributeValues;for(let G in O){let z=O[G];if(z.location>=0){let Z=F[G];if(Z===void 0&&(G==="instanceMatrix"&&w.instanceMatrix&&(Z=w.instanceMatrix),G==="instanceColor"&&w.instanceColor&&(Z=w.instanceColor)),Z!==void 0){let et=Z.normalized,ht=Z.itemSize,Dt=t.get(Z);if(Dt===void 0)continue;let ne=Dt.buffer,ue=Dt.type,$t=Dt.bytesPerElement,$=ue===r.INT||ue===r.UNSIGNED_INT||Z.gpuType===Il;if(Z.isInterleavedBufferAttribute){let tt=Z.data,xt=tt.stride,Ot=Z.offset;if(tt.isInstancedInterleavedBuffer){for(let St=0;St<z.locationSize;St++)p(z.location+St,tt.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let St=0;St<z.locationSize;St++)m(z.location+St);r.bindBuffer(r.ARRAY_BUFFER,ne);for(let St=0;St<z.locationSize;St++)y(z.location+St,ht/z.locationSize,ue,et,xt*$t,(Ot+ht/z.locationSize*St)*$t,$)}else{if(Z.isInstancedBufferAttribute){for(let tt=0;tt<z.locationSize;tt++)p(z.location+tt,Z.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let tt=0;tt<z.locationSize;tt++)m(z.location+tt);r.bindBuffer(r.ARRAY_BUFFER,ne);for(let tt=0;tt<z.locationSize;tt++)y(z.location+tt,ht/z.locationSize,ue,et,ht*$t,ht/z.locationSize*tt*$t,$)}}else if(I!==void 0){let et=I[G];if(et!==void 0)switch(et.length){case 2:r.vertexAttrib2fv(z.location,et);break;case 3:r.vertexAttrib3fv(z.location,et);break;case 4:r.vertexAttrib4fv(z.location,et);break;default:r.vertexAttrib1fv(z.location,et)}}}}_()}function b(){A();for(let w in n){let P=n[w];for(let R in P){let N=P[R];for(let F in N)h(N[F].object),delete N[F];delete P[R]}delete n[w]}}function S(w){if(n[w.id]===void 0)return;let P=n[w.id];for(let R in P){let N=P[R];for(let F in N)h(N[F].object),delete N[F];delete P[R]}delete n[w.id]}function E(w){for(let P in n){let R=n[P];if(R[w.id]===void 0)continue;let N=R[w.id];for(let F in N)h(N[F].object),delete N[F];delete R[w.id]}}function A(){M(),o=!0,s!==i&&(s=i,c(s.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:M,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function Ky(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Zy(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==Nn&&n.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let A=E===ci&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==li&&n.convert(E)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Yn&&!A)}function l(E){if(E==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,S=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:b,maxSamples:S}}function $y(r){let t=this,e=null,n=0,i=!1,s=!1,o=new fi,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):c();else{let _=s?0:n,y=_*4,v=p.clippingState||null;l.value=v,v=h(g,d,y,f);for(let b=0;b!==y;++b)v[b]=e[b];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,v=f;y!==x;++y,v+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function jy(r){let t=new WeakMap;function e(o,a){return a===Al?o.mapping=ir:a===Rl&&(o.mapping=sr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Al||a===Rl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ol(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var ro=4,Dp=[.125,.215,.35,.446,.526,.582],ur=20,_u=new er,Up=new nt,vu=null,Mu=0,bu=0,Su=!1,hr=(1+Math.sqrt(5))/2,so=1/hr,Np=[new D(-hr,so,0),new D(hr,so,0),new D(-so,0,hr),new D(so,0,hr),new D(0,hr,-so),new D(0,hr,so),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Jy=new D,gc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){let{size:o=256,position:a=Jy}=s;vu=this._renderer.getRenderTarget(),Mu=this._renderer.getActiveCubeFace(),bu=this._renderer.getActiveMipmapLevel(),Su=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Op(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(vu,Mu,bu),this._renderer.xr.enabled=Su,t.scissorTest=!1,pc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ir||t.mapping===sr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),vu=this._renderer.getRenderTarget(),Mu=this._renderer.getActiveCubeFace(),bu=this._renderer.getActiveMipmapLevel(),Su=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ze,minFilter:ze,generateMipmaps:!1,type:ci,format:Nn,colorSpace:tn,depthBuffer:!1},i=Fp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fp(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qy(s)),this._blurMaterial=t_(s,t,e)}return i}_compileMaterial(t){let e=new ce(this._lodPlanes[0],t);this._renderer.compile(e,_u)}_sceneToCubeUV(t,e,n,i,s){let l=new Be(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Up),u.toneMapping=$i,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let x=new Ve({name:"PMREM.Background",side:Oe,depthWrite:!1,depthTest:!1}),m=new ce(new fs,x),p=!1,_=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,p=!0):(x.color.copy(Up),p=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[y],s.y,s.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[y]));let b=this._cubeSize;pc(i,v*b,y>2?b:0,b,b),u.setRenderTarget(i),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=_}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===ir||t.mapping===sr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=kp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Op());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new ce(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;pc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,_u)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Np[(i-s-1)%Np.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ce(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*ur-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):ur;m>ur&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ur}`);let p=[],_=0;for(let E=0;E<ur;++E){let A=E/x,M=Math.exp(-A*A/2);p.push(M),E===0?_+=M:E<m&&(_+=2*M)}for(let E=0;E<p.length;E++)p[E]=p[E]/_;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;let v=this._sizeLods[i],b=3*v*(i>y-ro?i-y+ro:0),S=4*(this._cubeSize-v);pc(e,b,S,3*v,2*v),l.setRenderTarget(e),l.render(u,_u)}};function Qy(r){let t=[],e=[],n=[],i=r,s=r-ro+1+Dp.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>r-ro?l=Dp[o-r+ro-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,_=new Float32Array(x*g*f),y=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let S=0;S<f;S++){let E=S%3*2/3-1,A=S>2?0:-1,M=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];_.set(M,x*g*S),y.set(d,m*g*S);let w=[S,S,S,S,S,S];v.set(w,p*g*S)}let b=new de;b.setAttribute("position",new Ct(_,x)),b.setAttribute("uv",new Ct(y,m)),b.setAttribute("faceIndex",new Ct(v,p)),t.push(b),i>ro&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Fp(r,t,e){let n=new yn(r,t,e);return n.texture.mapping=ia,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pc(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function t_(r,t,e){let n=new Float32Array(ur),i=new D(0,1,0);return new Se({name:"SphericalGaussianBlur",defines:{n:ur,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Du(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Op(){return new Se({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Du(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function kp(){return new Se({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Du(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Du(){return`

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
	`}function e_(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Al||l===Rl,h=l===ir||l===sr;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new gc(r)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new gc(r)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function n_(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Vr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function i_(r,t,e,n){let i={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];let f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],r.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let _=f.array;x=f.version;for(let y=0,v=_.length;y<v;y+=3){let b=_[y+0],S=_[y+1],E=_[y+2];d.push(b,S,S,E,E,b)}}else if(g!==void 0){let _=g.array;x=g.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let b=y+0,S=y+1,E=y+2;d.push(b,S,S,E,E,b)}}else return;let m=new(pu(d)?zo:Bo)(d,1);m.version=x;let p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function s_(r,t,e){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(r.drawElementsInstanced(n,f,s,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,x,0,g);let p=0;for(let _=0;_<g;_++)p+=f[_]*x[_];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function r_(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function o_(r,t,e){let n=new WeakMap,i=new he;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let M=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*b*4*u),E=new Fo(S,v,b,u);E.type=Yn,E.needsUpdate=!0;let A=y*4;for(let w=0;w<u;w++){let P=m[w],R=p[w],N=_[w],F=v*b*4*w;for(let O=0;O<P.count;O++){let I=O*A;f===!0&&(i.fromBufferAttribute(P,O),S[F+I+0]=i.x,S[F+I+1]=i.y,S[F+I+2]=i.z,S[F+I+3]=0),g===!0&&(i.fromBufferAttribute(R,O),S[F+I+4]=i.x,S[F+I+5]=i.y,S[F+I+6]=i.z,S[F+I+7]=0),x===!0&&(i.fromBufferAttribute(N,O),S[F+I+8]=i.x,S[F+I+9]=i.y,S[F+I+10]=i.z,S[F+I+11]=N.itemSize===4?i.w:1)}}d={count:u,texture:E,size:new Nt(v,b)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function a_(r,t,e,n){let i=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var im=new He,Bp=new Wo(1,1),sm=new Fo,rm=new sl,om=new Ho,zp=[],Hp=[],Vp=new Float32Array(16),Gp=new Float32Array(9),Wp=new Float32Array(4);function ao(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=zp[i];if(s===void 0&&(s=new Float32Array(i),zp[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Ge(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function We(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function yc(r,t){let e=Hp[t];e===void 0&&(e=new Int32Array(t),Hp[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function l_(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function c_(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;r.uniform2fv(this.addr,t),We(e,t)}}function h_(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;r.uniform3fv(this.addr,t),We(e,t)}}function u_(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;r.uniform4fv(this.addr,t),We(e,t)}}function f_(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;Wp.set(n),r.uniformMatrix2fv(this.addr,!1,Wp),We(e,n)}}function d_(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;Gp.set(n),r.uniformMatrix3fv(this.addr,!1,Gp),We(e,n)}}function p_(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;Vp.set(n),r.uniformMatrix4fv(this.addr,!1,Vp),We(e,n)}}function m_(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function g_(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;r.uniform2iv(this.addr,t),We(e,t)}}function x_(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;r.uniform3iv(this.addr,t),We(e,t)}}function y_(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;r.uniform4iv(this.addr,t),We(e,t)}}function __(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function v_(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;r.uniform2uiv(this.addr,t),We(e,t)}}function M_(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;r.uniform3uiv(this.addr,t),We(e,t)}}function b_(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;r.uniform4uiv(this.addr,t),We(e,t)}}function S_(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(Bp.compareFunction=uu,s=Bp):s=im,e.setTexture2D(t||s,i)}function E_(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||rm,i)}function w_(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||om,i)}function T_(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||sm,i)}function A_(r){switch(r){case 5126:return l_;case 35664:return c_;case 35665:return h_;case 35666:return u_;case 35674:return f_;case 35675:return d_;case 35676:return p_;case 5124:case 35670:return m_;case 35667:case 35671:return g_;case 35668:case 35672:return x_;case 35669:case 35673:return y_;case 5125:return __;case 36294:return v_;case 36295:return M_;case 36296:return b_;case 35678:case 36198:case 36298:case 36306:case 35682:return S_;case 35679:case 36299:case 36307:return E_;case 35680:case 36300:case 36308:case 36293:return w_;case 36289:case 36303:case 36311:case 36292:return T_}}function R_(r,t){r.uniform1fv(this.addr,t)}function C_(r,t){let e=ao(t,this.size,2);r.uniform2fv(this.addr,e)}function I_(r,t){let e=ao(t,this.size,3);r.uniform3fv(this.addr,e)}function P_(r,t){let e=ao(t,this.size,4);r.uniform4fv(this.addr,e)}function L_(r,t){let e=ao(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function D_(r,t){let e=ao(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function U_(r,t){let e=ao(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function N_(r,t){r.uniform1iv(this.addr,t)}function F_(r,t){r.uniform2iv(this.addr,t)}function O_(r,t){r.uniform3iv(this.addr,t)}function k_(r,t){r.uniform4iv(this.addr,t)}function B_(r,t){r.uniform1uiv(this.addr,t)}function z_(r,t){r.uniform2uiv(this.addr,t)}function H_(r,t){r.uniform3uiv(this.addr,t)}function V_(r,t){r.uniform4uiv(this.addr,t)}function G_(r,t,e){let n=this.cache,i=t.length,s=yc(e,i);Ge(n,s)||(r.uniform1iv(this.addr,s),We(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||im,s[o])}function W_(r,t,e){let n=this.cache,i=t.length,s=yc(e,i);Ge(n,s)||(r.uniform1iv(this.addr,s),We(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||rm,s[o])}function q_(r,t,e){let n=this.cache,i=t.length,s=yc(e,i);Ge(n,s)||(r.uniform1iv(this.addr,s),We(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||om,s[o])}function X_(r,t,e){let n=this.cache,i=t.length,s=yc(e,i);Ge(n,s)||(r.uniform1iv(this.addr,s),We(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||sm,s[o])}function Y_(r){switch(r){case 5126:return R_;case 35664:return C_;case 35665:return I_;case 35666:return P_;case 35674:return L_;case 35675:return D_;case 35676:return U_;case 5124:case 35670:return N_;case 35667:case 35671:return F_;case 35668:case 35672:return O_;case 35669:case 35673:return k_;case 5125:return B_;case 36294:return z_;case 36295:return H_;case 36296:return V_;case 35678:case 36198:case 36298:case 36306:case 35682:return G_;case 35679:case 36299:case 36307:return W_;case 35680:case 36300:case 36308:case 36293:return q_;case 36289:case 36303:case 36311:case 36292:return X_}}var wu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=A_(e.type)}},Tu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Y_(e.type)}},Au=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},Eu=/(\w+)(\])?(\[|\.)?/g;function qp(r,t){r.seq.push(t),r.map[t.id]=t}function K_(r,t,e){let n=r.name,i=n.length;for(Eu.lastIndex=0;;){let s=Eu.exec(n),o=Eu.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){qp(e,c===void 0?new wu(a,r,t):new Tu(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new Au(a),qp(e,u)),e=u}}}var oo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);K_(s,o,this)}}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Xp(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var Z_=37297,$_=0;function j_(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Yp=new Kt;function J_(r){le._getMatrix(Yp,le.workingColorSpace,r);let t=`mat3( ${Yp.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(r)){case Uo:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Kp(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+j_(r.getShaderSource(t),a)}else return s}function Q_(r,t){let e=J_(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function tv(r,t){let e;switch(t){case op:e="Linear";break;case ap:e="Reinhard";break;case lp:e="Cineon";break;case cp:e="ACESFilmic";break;case up:e="AgX";break;case fp:e="Neutral";break;case hp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var mc=new D;function ev(){le.getLuminanceCoefficients(mc);let r=mc.x.toFixed(4),t=mc.y.toFixed(4),e=mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nv(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ca).join(`
`)}function iv(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function sv(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function ca(r){return r!==""}function Zp(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $p(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ru(r){return r.replace(rv,av)}var ov=new Map;function av(r,t){let e=te[t];if(e===void 0){let n=ov.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ru(e)}var lv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jp(r){return r.replace(lv,cv)}function cv(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Jp(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function hv(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Jh?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===_l?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===bi&&(t="SHADOWMAP_TYPE_VSM"),t}function uv(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case ir:case sr:t="ENVMAP_TYPE_CUBE";break;case ia:t="ENVMAP_TYPE_CUBE_UV";break}return t}function fv(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case sr:t="ENVMAP_MODE_REFRACTION";break}return t}function dv(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case eu:t="ENVMAP_BLENDING_MULTIPLY";break;case sp:t="ENVMAP_BLENDING_MIX";break;case rp:t="ENVMAP_BLENDING_ADD";break}return t}function pv(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function mv(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=hv(e),c=uv(e),h=fv(e),u=dv(e),d=pv(e),f=nv(e),g=iv(s),x=i.createProgram(),m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ca).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ca).join(`
`),p.length>0&&(p+=`
`)):(m=[Jp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ca).join(`
`),p=[Jp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$i?"#define TONE_MAPPING":"",e.toneMapping!==$i?te.tonemapping_pars_fragment:"",e.toneMapping!==$i?tv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,Q_("linearToOutputTexel",e.outputColorSpace),ev(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ca).join(`
`)),o=Ru(o),o=Zp(o,e),o=$p(o,e),a=Ru(a),a=Zp(a,e),a=$p(a,e),o=jp(o),a=jp(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+m+o,v=_+p+a,b=Xp(i,i.VERTEX_SHADER,y),S=Xp(i,i.FRAGMENT_SHADER,v);i.attachShader(x,b),i.attachShader(x,S),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function E(P){if(r.debug.checkShaderErrors){let R=i.getProgramInfoLog(x)||"",N=i.getShaderInfoLog(b)||"",F=i.getShaderInfoLog(S)||"",O=R.trim(),I=N.trim(),G=F.trim(),z=!0,Z=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(z=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,b,S);else{let et=Kp(i,b,"vertex"),ht=Kp(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+O+`
`+et+`
`+ht)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(I===""||G==="")&&(Z=!1);Z&&(P.diagnostics={runnable:z,programLog:O,vertexShader:{log:I,prefix:m},fragmentShader:{log:G,prefix:p}})}i.deleteShader(b),i.deleteShader(S),A=new oo(i,x),M=sv(i,x)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(x,Z_)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=S,this}var gv=0,Cu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Iu(t),e.set(t,n)),n}},Iu=class{constructor(t){this.id=gv++,this.code=t,this.usedTimes=0}};function xv(r,t,e,n,i,s,o){let a=new Oo,l=new Cu,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,w,P,R,N){let F=R.fog,O=N.geometry,I=M.isMeshStandardMaterial?R.environment:null,G=(M.isMeshStandardMaterial?e:t).get(M.envMap||I),z=G&&G.mapping===ia?G.image.height:null,Z=g[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let et=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ht=et!==void 0?et.length:0,Dt=0;O.morphAttributes.position!==void 0&&(Dt=1),O.morphAttributes.normal!==void 0&&(Dt=2),O.morphAttributes.color!==void 0&&(Dt=3);let ne,ue,$t,$;if(Z){let ge=Si[Z];ne=ge.vertexShader,ue=ge.fragmentShader}else ne=M.vertexShader,ue=M.fragmentShader,l.update(M),$t=l.getVertexShaderID(M),$=l.getFragmentShaderID(M);let tt=r.getRenderTarget(),xt=r.state.buffers.depth.getReversed(),Ot=N.isInstancedMesh===!0,St=N.isBatchedMesh===!0,ft=!!M.map,Yt=!!M.matcap,U=!!G,zt=!!M.aoMap,wt=!!M.lightMap,Rt=!!M.bumpMap,yt=!!M.normalMap,oe=!!M.displacementMap,it=!!M.emissiveMap,rt=!!M.metalnessMap,pt=!!M.roughnessMap,Ft=M.anisotropy>0,L=M.clearcoat>0,T=M.dispersion>0,B=M.iridescence>0,Y=M.sheen>0,j=M.transmission>0,X=Ft&&!!M.anisotropyMap,_t=L&&!!M.clearcoatMap,ct=L&&!!M.clearcoatNormalMap,Et=L&&!!M.clearcoatRoughnessMap,It=B&&!!M.iridescenceMap,at=B&&!!M.iridescenceThicknessMap,Mt=Y&&!!M.sheenColorMap,Vt=Y&&!!M.sheenRoughnessMap,Ut=!!M.specularMap,gt=!!M.specularColorMap,Jt=!!M.specularIntensityMap,k=j&&!!M.transmissionMap,lt=j&&!!M.thicknessMap,dt=!!M.gradientMap,At=!!M.alphaMap,st=M.alphaTest>0,J=!!M.alphaHash,Lt=!!M.extensions,Zt=$i;M.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Zt=r.toneMapping);let Ee={shaderID:Z,shaderType:M.type,shaderName:M.name,vertexShader:ne,fragmentShader:ue,defines:M.defines,customVertexShaderID:$t,customFragmentShaderID:$,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:St,batchingColor:St&&N._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&N.instanceColor!==null,instancingMorph:Ot&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:tt===null?r.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:tn,alphaToCoverage:!!M.alphaToCoverage,map:ft,matcap:Yt,envMap:U,envMapMode:U&&G.mapping,envMapCubeUVHeight:z,aoMap:zt,lightMap:wt,bumpMap:Rt,normalMap:yt,displacementMap:d&&oe,emissiveMap:it,normalMapObjectSpace:yt&&M.normalMapType===_p,normalMapTangentSpace:yt&&M.normalMapType===fc,metalnessMap:rt,roughnessMap:pt,anisotropy:Ft,anisotropyMap:X,clearcoat:L,clearcoatMap:_t,clearcoatNormalMap:ct,clearcoatRoughnessMap:Et,dispersion:T,iridescence:B,iridescenceMap:It,iridescenceThicknessMap:at,sheen:Y,sheenColorMap:Mt,sheenRoughnessMap:Vt,specularMap:Ut,specularColorMap:gt,specularIntensityMap:Jt,transmission:j,transmissionMap:k,thicknessMap:lt,gradientMap:dt,opaque:M.transparent===!1&&M.blending===zi&&M.alphaToCoverage===!1,alphaMap:At,alphaTest:st,alphaHash:J,combine:M.combine,mapUv:ft&&x(M.map.channel),aoMapUv:zt&&x(M.aoMap.channel),lightMapUv:wt&&x(M.lightMap.channel),bumpMapUv:Rt&&x(M.bumpMap.channel),normalMapUv:yt&&x(M.normalMap.channel),displacementMapUv:oe&&x(M.displacementMap.channel),emissiveMapUv:it&&x(M.emissiveMap.channel),metalnessMapUv:rt&&x(M.metalnessMap.channel),roughnessMapUv:pt&&x(M.roughnessMap.channel),anisotropyMapUv:X&&x(M.anisotropyMap.channel),clearcoatMapUv:_t&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:ct&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:at&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&x(M.sheenRoughnessMap.channel),specularMapUv:Ut&&x(M.specularMap.channel),specularColorMapUv:gt&&x(M.specularColorMap.channel),specularIntensityMapUv:Jt&&x(M.specularIntensityMap.channel),transmissionMapUv:k&&x(M.transmissionMap.channel),thicknessMapUv:lt&&x(M.thicknessMap.channel),alphaMapUv:At&&x(M.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(yt||Ft),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!O.attributes.uv&&(ft||At),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xt,skinning:N.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:Dt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&P.length>0,shadowMapType:r.shadowMap.type,toneMapping:Zt,decodeVideoTexture:ft&&M.map.isVideoTexture===!0&&le.getTransfer(M.map.colorSpace)===ye,decodeVideoTextureEmissive:it&&M.emissiveMap.isVideoTexture===!0&&le.getTransfer(M.emissiveMap.colorSpace)===ye,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Te,flipSided:M.side===Oe,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Lt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&M.extensions.multiDraw===!0||St)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ee.vertexUv1s=c.has(1),Ee.vertexUv2s=c.has(2),Ee.vertexUv3s=c.has(3),c.clear(),Ee}function p(M){let w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)w.push(P),w.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(_(w,M),y(w,M),w.push(r.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function _(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function y(M,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let w=g[M.type],P;if(w){let R=Si[w];P=ar.clone(R.uniforms)}else P=M.uniforms;return P}function b(M,w){let P;for(let R=0,N=h.length;R<N;R++){let F=h[R];if(F.cacheKey===w){P=F,++P.usedTimes;break}}return P===void 0&&(P=new mv(r,w,M,s),h.push(P)),P}function S(M){if(--M.usedTimes===0){let w=h.indexOf(M);h[w]=h[h.length-1],h.pop(),M.destroy()}}function E(M){l.remove(M)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:b,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:A}}function yv(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function _v(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Qp(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function tm(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,g,x,m){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},r[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||_v),n.length>1&&n.sort(d||Qp),i.length>1&&i.sort(d||Qp)}function h(){for(let u=t,d=r.length;u<d;u++){let f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function vv(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new tm,r.set(n,[o])):i>=s.length?(o=new tm,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function Mv(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new nt};break;case"SpotLight":e={position:new D,direction:new D,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":e={color:new nt,position:new D,halfWidth:new D,halfHeight:new D};break}return r[t.id]=e,e}}}function bv(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var Sv=0;function Ev(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function wv(r){let t=new Mv,e=bv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let i=new D,s=new mt,o=new mt;function a(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,_=0,y=0,v=0,b=0,S=0,E=0;c.sort(Ev);for(let M=0,w=c.length;M<w;M++){let P=c[M],R=P.color,N=P.intensity,F=P.distance,O=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=R.r*N,u+=R.g*N,d+=R.b*N;else if(P.isLightProbe){for(let I=0;I<9;I++)n.probe[I].addScaledVector(P.sh.coefficients[I],N);E++}else if(P.isDirectionalLight){let I=t.get(P);if(I.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,z=e.get(P);z.shadowIntensity=G.intensity,z.shadowBias=G.bias,z.shadowNormalBias=G.normalBias,z.shadowRadius=G.radius,z.shadowMapSize=G.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=O,n.directionalShadowMatrix[f]=P.shadow.matrix,_++}n.directional[f]=I,f++}else if(P.isSpotLight){let I=t.get(P);I.position.setFromMatrixPosition(P.matrixWorld),I.color.copy(R).multiplyScalar(N),I.distance=F,I.coneCos=Math.cos(P.angle),I.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),I.decay=P.decay,n.spot[x]=I;let G=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,G.updateMatrices(P),P.castShadow&&S++),n.spotLightMatrix[x]=G.matrix,P.castShadow){let z=e.get(P);z.shadowIntensity=G.intensity,z.shadowBias=G.bias,z.shadowNormalBias=G.normalBias,z.shadowRadius=G.radius,z.shadowMapSize=G.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=O,v++}x++}else if(P.isRectAreaLight){let I=t.get(P);I.color.copy(R).multiplyScalar(N),I.halfWidth.set(P.width*.5,0,0),I.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=I,m++}else if(P.isPointLight){let I=t.get(P);if(I.color.copy(P.color).multiplyScalar(P.intensity),I.distance=P.distance,I.decay=P.decay,P.castShadow){let G=P.shadow,z=e.get(P);z.shadowIntensity=G.intensity,z.shadowBias=G.bias,z.shadowNormalBias=G.normalBias,z.shadowRadius=G.radius,z.shadowMapSize=G.mapSize,z.shadowCameraNear=G.camera.near,z.shadowCameraFar=G.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=P.shadow.matrix,y++}n.point[g]=I,g++}else if(P.isHemisphereLight){let I=t.get(P);I.skyColor.copy(P.color).multiplyScalar(N),I.groundColor.copy(P.groundColor).multiplyScalar(N),n.hemi[p]=I,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let A=n.hash;(A.directionalLength!==f||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==_||A.numPointShadows!==y||A.numSpotShadows!==v||A.numSpotMaps!==b||A.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+b-S,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,A.directionalLength=f,A.pointLength=g,A.spotLength=x,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=_,A.numPointShadows=y,A.numSpotShadows=v,A.numSpotMaps=b,A.numLightProbes=E,n.version=Sv++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let y=c[p];if(y.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(y.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function em(r){let t=new wv(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Tv(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new em(r),t.set(i,[a])):s>=o.length?(a=new em(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Av=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Cv(r,t,e){let n=new Kr,i=new Nt,s=new Nt,o=new he,a=new hl({depthPacking:yp}),l=new ul,c={},h=e.maxTextureSize,u={[Ln]:Oe,[Oe]:Ln,[Te]:Te},d=new Se({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:Av,fragmentShader:Rv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new de;g.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ce(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jh;let p=this.type;this.render=function(S,E,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let M=r.getRenderTarget(),w=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),R=r.state;R.setBlending(Zi),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let N=p!==bi&&this.type===bi,F=p===bi&&this.type!==bi;for(let O=0,I=S.length;O<I;O++){let G=S[O],z=G.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let Z=z.getFrameExtents();if(i.multiply(Z),s.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/Z.x),i.x=s.x*Z.x,z.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/Z.y),i.y=s.y*Z.y,z.mapSize.y=s.y)),z.map===null||N===!0||F===!0){let ht=this.type!==bi?{minFilter:Qe,magFilter:Qe}:{};z.map!==null&&z.map.dispose(),z.map=new yn(i.x,i.y,ht),z.map.texture.name=G.name+".shadowMap",z.camera.updateProjectionMatrix()}r.setRenderTarget(z.map),r.clear();let et=z.getViewportCount();for(let ht=0;ht<et;ht++){let Dt=z.getViewport(ht);o.set(s.x*Dt.x,s.y*Dt.y,s.x*Dt.z,s.y*Dt.w),R.viewport(o),z.updateMatrices(G,ht),n=z.getFrustum(),v(E,A,z.camera,G,this.type)}z.isPointLightShadow!==!0&&this.type===bi&&_(z,A),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(M,w,P)};function _(S,E){let A=t.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new yn(i.x,i.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(E,null,A,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(E,null,A,f,x,null)}function y(S,E,A,M){let w=null,P=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)w=P;else if(w=A.isPointLight===!0?l:a,r.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let R=w.uuid,N=E.uuid,F=c[R];F===void 0&&(F={},c[R]=F);let O=F[N];O===void 0&&(O=w.clone(),F[N]=O,E.addEventListener("dispose",b)),w=O}if(w.visible=E.visible,w.wireframe=E.wireframe,M===bi?w.side=E.shadowSide!==null?E.shadowSide:E.side:w.side=E.shadowSide!==null?E.shadowSide:u[E.side],w.alphaMap=E.alphaMap,w.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,w.map=E.map,w.clipShadows=E.clipShadows,w.clippingPlanes=E.clippingPlanes,w.clipIntersection=E.clipIntersection,w.displacementMap=E.displacementMap,w.displacementScale=E.displacementScale,w.displacementBias=E.displacementBias,w.wireframeLinewidth=E.wireframeLinewidth,w.linewidth=E.linewidth,A.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let R=r.properties.get(w);R.light=A}return w}function v(S,E,A,M,w){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===bi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let N=t.update(S),F=S.material;if(Array.isArray(F)){let O=N.groups;for(let I=0,G=O.length;I<G;I++){let z=O[I],Z=F[z.materialIndex];if(Z&&Z.visible){let et=y(S,Z,M,w);S.onBeforeShadow(r,S,E,A,N,et,z),r.renderBufferDirect(A,null,N,et,S,z),S.onAfterShadow(r,S,E,A,N,et,z)}}}else if(F.visible){let O=y(S,F,M,w);S.onBeforeShadow(r,S,E,A,N,O,null),r.renderBufferDirect(A,null,N,O,S,null),S.onAfterShadow(r,S,E,A,N,O,null)}}let R=S.children;for(let N=0,F=R.length;N<F;N++)v(R[N],E,A,M,w)}function b(S){S.target.removeEventListener("dispose",b);for(let A in c){let M=c[A],w=S.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}var Iv={[vl]:Ml,[bl]:wl,[Sl]:Tl,[Hs]:El,[Ml]:vl,[wl]:bl,[Tl]:Sl,[El]:Hs};function Pv(r,t){function e(){let k=!1,lt=new he,dt=null,At=new he(0,0,0,0);return{setMask:function(st){dt!==st&&!k&&(r.colorMask(st,st,st,st),dt=st)},setLocked:function(st){k=st},setClear:function(st,J,Lt,Zt,Ee){Ee===!0&&(st*=Zt,J*=Zt,Lt*=Zt),lt.set(st,J,Lt,Zt),At.equals(lt)===!1&&(r.clearColor(st,J,Lt,Zt),At.copy(lt))},reset:function(){k=!1,dt=null,At.set(-1,0,0,0)}}}function n(){let k=!1,lt=!1,dt=null,At=null,st=null;return{setReversed:function(J){if(lt!==J){let Lt=t.get("EXT_clip_control");J?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),lt=J;let Zt=st;st=null,this.setClear(Zt)}},getReversed:function(){return lt},setTest:function(J){J?tt(r.DEPTH_TEST):xt(r.DEPTH_TEST)},setMask:function(J){dt!==J&&!k&&(r.depthMask(J),dt=J)},setFunc:function(J){if(lt&&(J=Iv[J]),At!==J){switch(J){case vl:r.depthFunc(r.NEVER);break;case Ml:r.depthFunc(r.ALWAYS);break;case bl:r.depthFunc(r.LESS);break;case Hs:r.depthFunc(r.LEQUAL);break;case Sl:r.depthFunc(r.EQUAL);break;case El:r.depthFunc(r.GEQUAL);break;case wl:r.depthFunc(r.GREATER);break;case Tl:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}At=J}},setLocked:function(J){k=J},setClear:function(J){st!==J&&(lt&&(J=1-J),r.clearDepth(J),st=J)},reset:function(){k=!1,dt=null,At=null,st=null,lt=!1}}}function i(){let k=!1,lt=null,dt=null,At=null,st=null,J=null,Lt=null,Zt=null,Ee=null;return{setTest:function(ge){k||(ge?tt(r.STENCIL_TEST):xt(r.STENCIL_TEST))},setMask:function(ge){lt!==ge&&!k&&(r.stencilMask(ge),lt=ge)},setFunc:function(ge,Pi,ui){(dt!==ge||At!==Pi||st!==ui)&&(r.stencilFunc(ge,Pi,ui),dt=ge,At=Pi,st=ui)},setOp:function(ge,Pi,ui){(J!==ge||Lt!==Pi||Zt!==ui)&&(r.stencilOp(ge,Pi,ui),J=ge,Lt=Pi,Zt=ui)},setLocked:function(ge){k=ge},setClear:function(ge){Ee!==ge&&(r.clearStencil(ge),Ee=ge)},reset:function(){k=!1,lt=null,dt=null,At=null,st=null,J=null,Lt=null,Zt=null,Ee=null}}}let s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,_=null,y=null,v=null,b=null,S=null,E=new nt(0,0,0),A=0,M=!1,w=null,P=null,R=null,N=null,F=null,O=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,G=0,z=r.getParameter(r.VERSION);z.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(z)[1]),I=G>=1):z.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),I=G>=2);let Z=null,et={},ht=r.getParameter(r.SCISSOR_BOX),Dt=r.getParameter(r.VIEWPORT),ne=new he().fromArray(ht),ue=new he().fromArray(Dt);function $t(k,lt,dt,At){let st=new Uint8Array(4),J=r.createTexture();r.bindTexture(k,J),r.texParameteri(k,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(k,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Lt=0;Lt<dt;Lt++)k===r.TEXTURE_3D||k===r.TEXTURE_2D_ARRAY?r.texImage3D(lt,0,r.RGBA,1,1,At,0,r.RGBA,r.UNSIGNED_BYTE,st):r.texImage2D(lt+Lt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,st);return J}let $={};$[r.TEXTURE_2D]=$t(r.TEXTURE_2D,r.TEXTURE_2D,1),$[r.TEXTURE_CUBE_MAP]=$t(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[r.TEXTURE_2D_ARRAY]=$t(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),$[r.TEXTURE_3D]=$t(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(r.DEPTH_TEST),o.setFunc(Hs),Rt(!1),yt(jh),tt(r.CULL_FACE),zt(Zi);function tt(k){h[k]!==!0&&(r.enable(k),h[k]=!0)}function xt(k){h[k]!==!1&&(r.disable(k),h[k]=!1)}function Ot(k,lt){return u[k]!==lt?(r.bindFramebuffer(k,lt),u[k]=lt,k===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=lt),k===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=lt),!0):!1}function St(k,lt){let dt=f,At=!1;if(k){dt=d.get(lt),dt===void 0&&(dt=[],d.set(lt,dt));let st=k.textures;if(dt.length!==st.length||dt[0]!==r.COLOR_ATTACHMENT0){for(let J=0,Lt=st.length;J<Lt;J++)dt[J]=r.COLOR_ATTACHMENT0+J;dt.length=st.length,At=!0}}else dt[0]!==r.BACK&&(dt[0]=r.BACK,At=!0);At&&r.drawBuffers(dt)}function ft(k){return g!==k?(r.useProgram(k),g=k,!0):!1}let Yt={[us]:r.FUNC_ADD,[Hd]:r.FUNC_SUBTRACT,[Vd]:r.FUNC_REVERSE_SUBTRACT};Yt[Gd]=r.MIN,Yt[Wd]=r.MAX;let U={[qd]:r.ZERO,[Xd]:r.ONE,[Yd]:r.SRC_COLOR,[Qa]:r.SRC_ALPHA,[Qd]:r.SRC_ALPHA_SATURATE,[jd]:r.DST_COLOR,[Zd]:r.DST_ALPHA,[Kd]:r.ONE_MINUS_SRC_COLOR,[tl]:r.ONE_MINUS_SRC_ALPHA,[Jd]:r.ONE_MINUS_DST_COLOR,[$d]:r.ONE_MINUS_DST_ALPHA,[tp]:r.CONSTANT_COLOR,[ep]:r.ONE_MINUS_CONSTANT_COLOR,[np]:r.CONSTANT_ALPHA,[ip]:r.ONE_MINUS_CONSTANT_ALPHA};function zt(k,lt,dt,At,st,J,Lt,Zt,Ee,ge){if(k===Zi){x===!0&&(xt(r.BLEND),x=!1);return}if(x===!1&&(tt(r.BLEND),x=!0),k!==zd){if(k!==m||ge!==M){if((p!==us||v!==us)&&(r.blendEquation(r.FUNC_ADD),p=us,v=us),ge)switch(k){case zi:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case xs:r.blendFunc(r.ONE,r.ONE);break;case Qh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case tu:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case zi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case xs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Qh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}_=null,y=null,b=null,S=null,E.set(0,0,0),A=0,m=k,M=ge}return}st=st||lt,J=J||dt,Lt=Lt||At,(lt!==p||st!==v)&&(r.blendEquationSeparate(Yt[lt],Yt[st]),p=lt,v=st),(dt!==_||At!==y||J!==b||Lt!==S)&&(r.blendFuncSeparate(U[dt],U[At],U[J],U[Lt]),_=dt,y=At,b=J,S=Lt),(Zt.equals(E)===!1||Ee!==A)&&(r.blendColor(Zt.r,Zt.g,Zt.b,Ee),E.copy(Zt),A=Ee),m=k,M=!1}function wt(k,lt){k.side===Te?xt(r.CULL_FACE):tt(r.CULL_FACE);let dt=k.side===Oe;lt&&(dt=!dt),Rt(dt),k.blending===zi&&k.transparent===!1?zt(Zi):zt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),s.setMask(k.colorWrite);let At=k.stencilWrite;a.setTest(At),At&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),it(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?tt(r.SAMPLE_ALPHA_TO_COVERAGE):xt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(k){w!==k&&(k?r.frontFace(r.CW):r.frontFace(r.CCW),w=k)}function yt(k){k!==kd?(tt(r.CULL_FACE),k!==P&&(k===jh?r.cullFace(r.BACK):k===Bd?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):xt(r.CULL_FACE),P=k}function oe(k){k!==R&&(I&&r.lineWidth(k),R=k)}function it(k,lt,dt){k?(tt(r.POLYGON_OFFSET_FILL),(N!==lt||F!==dt)&&(r.polygonOffset(lt,dt),N=lt,F=dt)):xt(r.POLYGON_OFFSET_FILL)}function rt(k){k?tt(r.SCISSOR_TEST):xt(r.SCISSOR_TEST)}function pt(k){k===void 0&&(k=r.TEXTURE0+O-1),Z!==k&&(r.activeTexture(k),Z=k)}function Ft(k,lt,dt){dt===void 0&&(Z===null?dt=r.TEXTURE0+O-1:dt=Z);let At=et[dt];At===void 0&&(At={type:void 0,texture:void 0},et[dt]=At),(At.type!==k||At.texture!==lt)&&(Z!==dt&&(r.activeTexture(dt),Z=dt),r.bindTexture(k,lt||$[k]),At.type=k,At.texture=lt)}function L(){let k=et[Z];k!==void 0&&k.type!==void 0&&(r.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function T(){try{r.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function B(){try{r.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Y(){try{r.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function j(){try{r.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function X(){try{r.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _t(){try{r.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ct(){try{r.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Et(){try{r.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function It(){try{r.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function at(){try{r.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Mt(k){ne.equals(k)===!1&&(r.scissor(k.x,k.y,k.z,k.w),ne.copy(k))}function Vt(k){ue.equals(k)===!1&&(r.viewport(k.x,k.y,k.z,k.w),ue.copy(k))}function Ut(k,lt){let dt=c.get(lt);dt===void 0&&(dt=new WeakMap,c.set(lt,dt));let At=dt.get(k);At===void 0&&(At=r.getUniformBlockIndex(lt,k.name),dt.set(k,At))}function gt(k,lt){let At=c.get(lt).get(k);l.get(lt)!==At&&(r.uniformBlockBinding(lt,At,k.__bindingPointIndex),l.set(lt,At))}function Jt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},Z=null,et={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,_=null,y=null,v=null,b=null,S=null,E=new nt(0,0,0),A=0,M=!1,w=null,P=null,R=null,N=null,F=null,ne.set(0,0,r.canvas.width,r.canvas.height),ue.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:tt,disable:xt,bindFramebuffer:Ot,drawBuffers:St,useProgram:ft,setBlending:zt,setMaterial:wt,setFlipSided:Rt,setCullFace:yt,setLineWidth:oe,setPolygonOffset:it,setScissorTest:rt,activeTexture:pt,bindTexture:Ft,unbindTexture:L,compressedTexImage2D:T,compressedTexImage3D:B,texImage2D:It,texImage3D:at,updateUBOMapping:Ut,uniformBlockBinding:gt,texStorage2D:ct,texStorage3D:Et,texSubImage2D:Y,texSubImage3D:j,compressedTexSubImage2D:X,compressedTexSubImage3D:_t,scissor:Mt,viewport:Vt,reset:Jt}}function Lv(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Nt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,T){return f?new OffscreenCanvas(L,T):Hr("canvas")}function x(L,T,B){let Y=1,j=Ft(L);if((j.width>B||j.height>B)&&(Y=B/Math.max(j.width,j.height)),Y<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let X=Math.floor(Y*j.width),_t=Math.floor(Y*j.height);u===void 0&&(u=g(X,_t));let ct=T?g(X,_t):u;return ct.width=X,ct.height=_t,ct.getContext("2d").drawImage(L,0,0,X,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+X+"x"+_t+")."),ct}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){r.generateMipmap(L)}function _(L){return L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?r.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(L,T,B,Y,j=!1){if(L!==null){if(r[L]!==void 0)return r[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let X=T;if(T===r.RED&&(B===r.FLOAT&&(X=r.R32F),B===r.HALF_FLOAT&&(X=r.R16F),B===r.UNSIGNED_BYTE&&(X=r.R8)),T===r.RED_INTEGER&&(B===r.UNSIGNED_BYTE&&(X=r.R8UI),B===r.UNSIGNED_SHORT&&(X=r.R16UI),B===r.UNSIGNED_INT&&(X=r.R32UI),B===r.BYTE&&(X=r.R8I),B===r.SHORT&&(X=r.R16I),B===r.INT&&(X=r.R32I)),T===r.RG&&(B===r.FLOAT&&(X=r.RG32F),B===r.HALF_FLOAT&&(X=r.RG16F),B===r.UNSIGNED_BYTE&&(X=r.RG8)),T===r.RG_INTEGER&&(B===r.UNSIGNED_BYTE&&(X=r.RG8UI),B===r.UNSIGNED_SHORT&&(X=r.RG16UI),B===r.UNSIGNED_INT&&(X=r.RG32UI),B===r.BYTE&&(X=r.RG8I),B===r.SHORT&&(X=r.RG16I),B===r.INT&&(X=r.RG32I)),T===r.RGB_INTEGER&&(B===r.UNSIGNED_BYTE&&(X=r.RGB8UI),B===r.UNSIGNED_SHORT&&(X=r.RGB16UI),B===r.UNSIGNED_INT&&(X=r.RGB32UI),B===r.BYTE&&(X=r.RGB8I),B===r.SHORT&&(X=r.RGB16I),B===r.INT&&(X=r.RGB32I)),T===r.RGBA_INTEGER&&(B===r.UNSIGNED_BYTE&&(X=r.RGBA8UI),B===r.UNSIGNED_SHORT&&(X=r.RGBA16UI),B===r.UNSIGNED_INT&&(X=r.RGBA32UI),B===r.BYTE&&(X=r.RGBA8I),B===r.SHORT&&(X=r.RGBA16I),B===r.INT&&(X=r.RGBA32I)),T===r.RGB&&(B===r.UNSIGNED_INT_5_9_9_9_REV&&(X=r.RGB9_E5),B===r.UNSIGNED_INT_10F_11F_11F_REV&&(X=r.R11F_G11F_B10F)),T===r.RGBA){let _t=j?Uo:le.getTransfer(Y);B===r.FLOAT&&(X=r.RGBA32F),B===r.HALF_FLOAT&&(X=r.RGBA16F),B===r.UNSIGNED_BYTE&&(X=_t===ye?r.SRGB8_ALPHA8:r.RGBA8),B===r.UNSIGNED_SHORT_4_4_4_4&&(X=r.RGBA4),B===r.UNSIGNED_SHORT_5_5_5_1&&(X=r.RGB5_A1)}return(X===r.R16F||X===r.R32F||X===r.RG16F||X===r.RG32F||X===r.RGBA16F||X===r.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function v(L,T){let B;return L?T===null||T===ys||T===to?B=r.DEPTH24_STENCIL8:T===Yn?B=r.DEPTH32F_STENCIL8:T===Qr&&(B=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ys||T===to?B=r.DEPTH_COMPONENT24:T===Yn?B=r.DEPTH_COMPONENT32F:T===Qr&&(B=r.DEPTH_COMPONENT16),B}function b(L,T){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Qe&&L.minFilter!==ze?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function S(L){let T=L.target;T.removeEventListener("dispose",S),A(T),T.isVideoTexture&&h.delete(T)}function E(L){let T=L.target;T.removeEventListener("dispose",E),w(T)}function A(L){let T=n.get(L);if(T.__webglInit===void 0)return;let B=L.source,Y=d.get(B);if(Y){let j=Y[T.__cacheKey];j.usedTimes--,j.usedTimes===0&&M(L),Object.keys(Y).length===0&&d.delete(B)}n.remove(L)}function M(L){let T=n.get(L);r.deleteTexture(T.__webglTexture);let B=L.source,Y=d.get(B);delete Y[T.__cacheKey],o.memory.textures--}function w(L){let T=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(T.__webglFramebuffer[Y]))for(let j=0;j<T.__webglFramebuffer[Y].length;j++)r.deleteFramebuffer(T.__webglFramebuffer[Y][j]);else r.deleteFramebuffer(T.__webglFramebuffer[Y]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[Y])}else{if(Array.isArray(T.__webglFramebuffer))for(let Y=0;Y<T.__webglFramebuffer.length;Y++)r.deleteFramebuffer(T.__webglFramebuffer[Y]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Y=0;Y<T.__webglColorRenderbuffer.length;Y++)T.__webglColorRenderbuffer[Y]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[Y]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let B=L.textures;for(let Y=0,j=B.length;Y<j;Y++){let X=n.get(B[Y]);X.__webglTexture&&(r.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(B[Y])}n.remove(L)}let P=0;function R(){P=0}function N(){let L=P;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),P+=1,L}function F(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function O(L,T){let B=n.get(L);if(L.isVideoTexture&&rt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&B.__version!==L.version){let Y=L.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(B,L,T);return}}else L.isExternalTexture&&(B.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,B.__webglTexture,r.TEXTURE0+T)}function I(L,T){let B=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&B.__version!==L.version){$(B,L,T);return}e.bindTexture(r.TEXTURE_2D_ARRAY,B.__webglTexture,r.TEXTURE0+T)}function G(L,T){let B=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&B.__version!==L.version){$(B,L,T);return}e.bindTexture(r.TEXTURE_3D,B.__webglTexture,r.TEXTURE0+T)}function z(L,T){let B=n.get(L);if(L.version>0&&B.__version!==L.version){tt(B,L,T);return}e.bindTexture(r.TEXTURE_CUBE_MAP,B.__webglTexture,r.TEXTURE0+T)}let Z={[xn]:r.REPEAT,[di]:r.CLAMP_TO_EDGE,[Br]:r.MIRRORED_REPEAT},et={[Qe]:r.NEAREST,[Cl]:r.NEAREST_MIPMAP_NEAREST,[rr]:r.NEAREST_MIPMAP_LINEAR,[ze]:r.LINEAR,[Jr]:r.LINEAR_MIPMAP_NEAREST,[ai]:r.LINEAR_MIPMAP_LINEAR},ht={[vp]:r.NEVER,[Tp]:r.ALWAYS,[Mp]:r.LESS,[uu]:r.LEQUAL,[bp]:r.EQUAL,[wp]:r.GEQUAL,[Sp]:r.GREATER,[Ep]:r.NOTEQUAL};function Dt(L,T){if(T.type===Yn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===ze||T.magFilter===Jr||T.magFilter===rr||T.magFilter===ai||T.minFilter===ze||T.minFilter===Jr||T.minFilter===rr||T.minFilter===ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(L,r.TEXTURE_WRAP_S,Z[T.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,Z[T.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,Z[T.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,et[T.magFilter]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,et[T.minFilter]),T.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,ht[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Qe||T.minFilter!==rr&&T.minFilter!==ai||T.type===Yn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");r.texParameterf(L,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ne(L,T){let B=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",S));let Y=T.source,j=d.get(Y);j===void 0&&(j={},d.set(Y,j));let X=F(T);if(X!==L.__cacheKey){j[X]===void 0&&(j[X]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,B=!0),j[X].usedTimes++;let _t=j[L.__cacheKey];_t!==void 0&&(j[L.__cacheKey].usedTimes--,_t.usedTimes===0&&M(T)),L.__cacheKey=X,L.__webglTexture=j[X].texture}return B}function ue(L,T,B){return Math.floor(Math.floor(L/B)/T)}function $t(L,T,B,Y){let X=L.updateRanges;if(X.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,B,Y,T.data);else{X.sort((at,Mt)=>at.start-Mt.start);let _t=0;for(let at=1;at<X.length;at++){let Mt=X[_t],Vt=X[at],Ut=Mt.start+Mt.count,gt=ue(Vt.start,T.width,4),Jt=ue(Mt.start,T.width,4);Vt.start<=Ut+1&&gt===Jt&&ue(Vt.start+Vt.count-1,T.width,4)===gt?Mt.count=Math.max(Mt.count,Vt.start+Vt.count-Mt.start):(++_t,X[_t]=Vt)}X.length=_t+1;let ct=r.getParameter(r.UNPACK_ROW_LENGTH),Et=r.getParameter(r.UNPACK_SKIP_PIXELS),It=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let at=0,Mt=X.length;at<Mt;at++){let Vt=X[at],Ut=Math.floor(Vt.start/4),gt=Math.ceil(Vt.count/4),Jt=Ut%T.width,k=Math.floor(Ut/T.width),lt=gt,dt=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Jt),r.pixelStorei(r.UNPACK_SKIP_ROWS,k),e.texSubImage2D(r.TEXTURE_2D,0,Jt,k,lt,dt,B,Y,T.data)}L.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,ct),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Et),r.pixelStorei(r.UNPACK_SKIP_ROWS,It)}}function $(L,T,B){let Y=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Y=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Y=r.TEXTURE_3D);let j=ne(L,T),X=T.source;e.bindTexture(Y,L.__webglTexture,r.TEXTURE0+B);let _t=n.get(X);if(X.version!==_t.__version||j===!0){e.activeTexture(r.TEXTURE0+B);let ct=le.getPrimaries(le.workingColorSpace),Et=T.colorSpace===Fn?null:le.getPrimaries(T.colorSpace),It=T.colorSpace===Fn||ct===Et?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let at=x(T.image,!1,i.maxTextureSize);at=pt(T,at);let Mt=s.convert(T.format,T.colorSpace),Vt=s.convert(T.type),Ut=y(T.internalFormat,Mt,Vt,T.colorSpace,T.isVideoTexture);Dt(Y,T);let gt,Jt=T.mipmaps,k=T.isVideoTexture!==!0,lt=_t.__version===void 0||j===!0,dt=X.dataReady,At=b(T,at);if(T.isDepthTexture)Ut=v(T.format===eo,T.type),lt&&(k?e.texStorage2D(r.TEXTURE_2D,1,Ut,at.width,at.height):e.texImage2D(r.TEXTURE_2D,0,Ut,at.width,at.height,0,Mt,Vt,null));else if(T.isDataTexture)if(Jt.length>0){k&&lt&&e.texStorage2D(r.TEXTURE_2D,At,Ut,Jt[0].width,Jt[0].height);for(let st=0,J=Jt.length;st<J;st++)gt=Jt[st],k?dt&&e.texSubImage2D(r.TEXTURE_2D,st,0,0,gt.width,gt.height,Mt,Vt,gt.data):e.texImage2D(r.TEXTURE_2D,st,Ut,gt.width,gt.height,0,Mt,Vt,gt.data);T.generateMipmaps=!1}else k?(lt&&e.texStorage2D(r.TEXTURE_2D,At,Ut,at.width,at.height),dt&&$t(T,at,Mt,Vt)):e.texImage2D(r.TEXTURE_2D,0,Ut,at.width,at.height,0,Mt,Vt,at.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){k&&lt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,At,Ut,Jt[0].width,Jt[0].height,at.depth);for(let st=0,J=Jt.length;st<J;st++)if(gt=Jt[st],T.format!==Nn)if(Mt!==null)if(k){if(dt)if(T.layerUpdates.size>0){let Lt=yu(gt.width,gt.height,T.format,T.type);for(let Zt of T.layerUpdates){let Ee=gt.data.subarray(Zt*Lt/gt.data.BYTES_PER_ELEMENT,(Zt+1)*Lt/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,st,0,0,Zt,gt.width,gt.height,1,Mt,Ee)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,st,0,0,0,gt.width,gt.height,at.depth,Mt,gt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,st,Ut,gt.width,gt.height,at.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?dt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,st,0,0,0,gt.width,gt.height,at.depth,Mt,Vt,gt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,st,Ut,gt.width,gt.height,at.depth,0,Mt,Vt,gt.data)}else{k&&lt&&e.texStorage2D(r.TEXTURE_2D,At,Ut,Jt[0].width,Jt[0].height);for(let st=0,J=Jt.length;st<J;st++)gt=Jt[st],T.format!==Nn?Mt!==null?k?dt&&e.compressedTexSubImage2D(r.TEXTURE_2D,st,0,0,gt.width,gt.height,Mt,gt.data):e.compressedTexImage2D(r.TEXTURE_2D,st,Ut,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?dt&&e.texSubImage2D(r.TEXTURE_2D,st,0,0,gt.width,gt.height,Mt,Vt,gt.data):e.texImage2D(r.TEXTURE_2D,st,Ut,gt.width,gt.height,0,Mt,Vt,gt.data)}else if(T.isDataArrayTexture)if(k){if(lt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,At,Ut,at.width,at.height,at.depth),dt)if(T.layerUpdates.size>0){let st=yu(at.width,at.height,T.format,T.type);for(let J of T.layerUpdates){let Lt=at.data.subarray(J*st/at.data.BYTES_PER_ELEMENT,(J+1)*st/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,J,at.width,at.height,1,Mt,Vt,Lt)}T.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Mt,Vt,at.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Ut,at.width,at.height,at.depth,0,Mt,Vt,at.data);else if(T.isData3DTexture)k?(lt&&e.texStorage3D(r.TEXTURE_3D,At,Ut,at.width,at.height,at.depth),dt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Mt,Vt,at.data)):e.texImage3D(r.TEXTURE_3D,0,Ut,at.width,at.height,at.depth,0,Mt,Vt,at.data);else if(T.isFramebufferTexture){if(lt)if(k)e.texStorage2D(r.TEXTURE_2D,At,Ut,at.width,at.height);else{let st=at.width,J=at.height;for(let Lt=0;Lt<At;Lt++)e.texImage2D(r.TEXTURE_2D,Lt,Ut,st,J,0,Mt,Vt,null),st>>=1,J>>=1}}else if(Jt.length>0){if(k&&lt){let st=Ft(Jt[0]);e.texStorage2D(r.TEXTURE_2D,At,Ut,st.width,st.height)}for(let st=0,J=Jt.length;st<J;st++)gt=Jt[st],k?dt&&e.texSubImage2D(r.TEXTURE_2D,st,0,0,Mt,Vt,gt):e.texImage2D(r.TEXTURE_2D,st,Ut,Mt,Vt,gt);T.generateMipmaps=!1}else if(k){if(lt){let st=Ft(at);e.texStorage2D(r.TEXTURE_2D,At,Ut,st.width,st.height)}dt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Mt,Vt,at)}else e.texImage2D(r.TEXTURE_2D,0,Ut,Mt,Vt,at);m(T)&&p(Y),_t.__version=X.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function tt(L,T,B){if(T.image.length!==6)return;let Y=ne(L,T),j=T.source;e.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+B);let X=n.get(j);if(j.version!==X.__version||Y===!0){e.activeTexture(r.TEXTURE0+B);let _t=le.getPrimaries(le.workingColorSpace),ct=T.colorSpace===Fn?null:le.getPrimaries(T.colorSpace),Et=T.colorSpace===Fn||_t===ct?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let It=T.isCompressedTexture||T.image[0].isCompressedTexture,at=T.image[0]&&T.image[0].isDataTexture,Mt=[];for(let J=0;J<6;J++)!It&&!at?Mt[J]=x(T.image[J],!0,i.maxCubemapSize):Mt[J]=at?T.image[J].image:T.image[J],Mt[J]=pt(T,Mt[J]);let Vt=Mt[0],Ut=s.convert(T.format,T.colorSpace),gt=s.convert(T.type),Jt=y(T.internalFormat,Ut,gt,T.colorSpace),k=T.isVideoTexture!==!0,lt=X.__version===void 0||Y===!0,dt=j.dataReady,At=b(T,Vt);Dt(r.TEXTURE_CUBE_MAP,T);let st;if(It){k&&lt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,At,Jt,Vt.width,Vt.height);for(let J=0;J<6;J++){st=Mt[J].mipmaps;for(let Lt=0;Lt<st.length;Lt++){let Zt=st[Lt];T.format!==Nn?Ut!==null?k?dt&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Lt,0,0,Zt.width,Zt.height,Ut,Zt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Lt,Jt,Zt.width,Zt.height,0,Zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?dt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Lt,0,0,Zt.width,Zt.height,Ut,gt,Zt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Lt,Jt,Zt.width,Zt.height,0,Ut,gt,Zt.data)}}}else{if(st=T.mipmaps,k&&lt){st.length>0&&At++;let J=Ft(Mt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,At,Jt,J.width,J.height)}for(let J=0;J<6;J++)if(at){k?dt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Mt[J].width,Mt[J].height,Ut,gt,Mt[J].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Jt,Mt[J].width,Mt[J].height,0,Ut,gt,Mt[J].data);for(let Lt=0;Lt<st.length;Lt++){let Ee=st[Lt].image[J].image;k?dt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Lt+1,0,0,Ee.width,Ee.height,Ut,gt,Ee.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Lt+1,Jt,Ee.width,Ee.height,0,Ut,gt,Ee.data)}}else{k?dt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ut,gt,Mt[J]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Jt,Ut,gt,Mt[J]);for(let Lt=0;Lt<st.length;Lt++){let Zt=st[Lt];k?dt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Lt+1,0,0,Ut,gt,Zt.image[J]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Lt+1,Jt,Ut,gt,Zt.image[J])}}}m(T)&&p(r.TEXTURE_CUBE_MAP),X.__version=j.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function xt(L,T,B,Y,j,X){let _t=s.convert(B.format,B.colorSpace),ct=s.convert(B.type),Et=y(B.internalFormat,_t,ct,B.colorSpace),It=n.get(T),at=n.get(B);if(at.__renderTarget=T,!It.__hasExternalTextures){let Mt=Math.max(1,T.width>>X),Vt=Math.max(1,T.height>>X);j===r.TEXTURE_3D||j===r.TEXTURE_2D_ARRAY?e.texImage3D(j,X,Et,Mt,Vt,T.depth,0,_t,ct,null):e.texImage2D(j,X,Et,Mt,Vt,0,_t,ct,null)}e.bindFramebuffer(r.FRAMEBUFFER,L),it(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Y,j,at.__webglTexture,0,oe(T)):(j===r.TEXTURE_2D||j>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Y,j,at.__webglTexture,X),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Ot(L,T,B){if(r.bindRenderbuffer(r.RENDERBUFFER,L),T.depthBuffer){let Y=T.depthTexture,j=Y&&Y.isDepthTexture?Y.type:null,X=v(T.stencilBuffer,j),_t=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ct=oe(T);it(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ct,X,T.width,T.height):B?r.renderbufferStorageMultisample(r.RENDERBUFFER,ct,X,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,X,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,_t,r.RENDERBUFFER,L)}else{let Y=T.textures;for(let j=0;j<Y.length;j++){let X=Y[j],_t=s.convert(X.format,X.colorSpace),ct=s.convert(X.type),Et=y(X.internalFormat,_t,ct,X.colorSpace),It=oe(T);B&&it(T)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,It,Et,T.width,T.height):it(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,It,Et,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,Et,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function St(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(T.depthTexture);Y.__renderTarget=T,(!Y.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),O(T.depthTexture,0);let j=Y.__webglTexture,X=oe(T);if(T.depthTexture.format===zr)it(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,j,0,X):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,j,0);else if(T.depthTexture.format===eo)it(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,j,0,X):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function ft(L){let T=n.get(L),B=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let Y=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Y){let j=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Y.removeEventListener("dispose",j)};Y.addEventListener("dispose",j),T.__depthDisposeCallback=j}T.__boundDepthTexture=Y}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let Y=L.texture.mipmaps;Y&&Y.length>0?St(T.__webglFramebuffer[0],L):St(T.__webglFramebuffer,L)}else if(B){T.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[Y]),T.__webglDepthbuffer[Y]===void 0)T.__webglDepthbuffer[Y]=r.createRenderbuffer(),Ot(T.__webglDepthbuffer[Y],L,!1);else{let j=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,X=T.__webglDepthbuffer[Y];r.bindRenderbuffer(r.RENDERBUFFER,X),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,X)}}else{let Y=L.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),Ot(T.__webglDepthbuffer,L,!1);else{let j=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,X=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,X),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,X)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}function Yt(L,T,B){let Y=n.get(L);T!==void 0&&xt(Y.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),B!==void 0&&ft(L)}function U(L){let T=L.texture,B=n.get(L),Y=n.get(T);L.addEventListener("dispose",E);let j=L.textures,X=L.isWebGLCubeRenderTarget===!0,_t=j.length>1;if(_t||(Y.__webglTexture===void 0&&(Y.__webglTexture=r.createTexture()),Y.__version=T.version,o.memory.textures++),X){B.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(T.mipmaps&&T.mipmaps.length>0){B.__webglFramebuffer[ct]=[];for(let Et=0;Et<T.mipmaps.length;Et++)B.__webglFramebuffer[ct][Et]=r.createFramebuffer()}else B.__webglFramebuffer[ct]=r.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){B.__webglFramebuffer=[];for(let ct=0;ct<T.mipmaps.length;ct++)B.__webglFramebuffer[ct]=r.createFramebuffer()}else B.__webglFramebuffer=r.createFramebuffer();if(_t)for(let ct=0,Et=j.length;ct<Et;ct++){let It=n.get(j[ct]);It.__webglTexture===void 0&&(It.__webglTexture=r.createTexture(),o.memory.textures++)}if(L.samples>0&&it(L)===!1){B.__webglMultisampledFramebuffer=r.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ct=0;ct<j.length;ct++){let Et=j[ct];B.__webglColorRenderbuffer[ct]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,B.__webglColorRenderbuffer[ct]);let It=s.convert(Et.format,Et.colorSpace),at=s.convert(Et.type),Mt=y(Et.internalFormat,It,at,Et.colorSpace,L.isXRRenderTarget===!0),Vt=oe(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,Vt,Mt,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ct,r.RENDERBUFFER,B.__webglColorRenderbuffer[ct])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(B.__webglDepthRenderbuffer=r.createRenderbuffer(),Ot(B.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(X){e.bindTexture(r.TEXTURE_CUBE_MAP,Y.__webglTexture),Dt(r.TEXTURE_CUBE_MAP,T);for(let ct=0;ct<6;ct++)if(T.mipmaps&&T.mipmaps.length>0)for(let Et=0;Et<T.mipmaps.length;Et++)xt(B.__webglFramebuffer[ct][Et],L,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Et);else xt(B.__webglFramebuffer[ct],L,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(T)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let ct=0,Et=j.length;ct<Et;ct++){let It=j[ct],at=n.get(It),Mt=r.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Mt=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(Mt,at.__webglTexture),Dt(Mt,It),xt(B.__webglFramebuffer,L,It,r.COLOR_ATTACHMENT0+ct,Mt,0),m(It)&&p(Mt)}e.unbindTexture()}else{let ct=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ct=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ct,Y.__webglTexture),Dt(ct,T),T.mipmaps&&T.mipmaps.length>0)for(let Et=0;Et<T.mipmaps.length;Et++)xt(B.__webglFramebuffer[Et],L,T,r.COLOR_ATTACHMENT0,ct,Et);else xt(B.__webglFramebuffer,L,T,r.COLOR_ATTACHMENT0,ct,0);m(T)&&p(ct),e.unbindTexture()}L.depthBuffer&&ft(L)}function zt(L){let T=L.textures;for(let B=0,Y=T.length;B<Y;B++){let j=T[B];if(m(j)){let X=_(L),_t=n.get(j).__webglTexture;e.bindTexture(X,_t),p(X),e.unbindTexture()}}}let wt=[],Rt=[];function yt(L){if(L.samples>0){if(it(L)===!1){let T=L.textures,B=L.width,Y=L.height,j=r.COLOR_BUFFER_BIT,X=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,_t=n.get(L),ct=T.length>1;if(ct)for(let It=0;It<T.length;It++)e.bindFramebuffer(r.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+It,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,_t.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+It,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer);let Et=L.texture.mipmaps;Et&&Et.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let It=0;It<T.length;It++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(j|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(j|=r.STENCIL_BUFFER_BIT)),ct){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,_t.__webglColorRenderbuffer[It]);let at=n.get(T[It]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,at,0)}r.blitFramebuffer(0,0,B,Y,0,0,B,Y,j,r.NEAREST),l===!0&&(wt.length=0,Rt.length=0,wt.push(r.COLOR_ATTACHMENT0+It),L.depthBuffer&&L.resolveDepthBuffer===!1&&(wt.push(X),Rt.push(X),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Rt)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,wt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ct)for(let It=0;It<T.length;It++){e.bindFramebuffer(r.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+It,r.RENDERBUFFER,_t.__webglColorRenderbuffer[It]);let at=n.get(T[It]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,_t.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+It,r.TEXTURE_2D,at,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let T=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function oe(L){return Math.min(i.maxSamples,L.samples)}function it(L){let T=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function rt(L){let T=o.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function pt(L,T){let B=L.colorSpace,Y=L.format,j=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||B!==tn&&B!==Fn&&(le.getTransfer(B)===ye?(Y!==Nn||j!==li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),T}function Ft(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=R,this.setTexture2D=O,this.setTexture2DArray=I,this.setTexture3D=G,this.setTextureCube=z,this.rebindTextures=Yt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=zt,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=ft,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=it}function Dv(r,t){function e(n,i=Fn){let s,o=le.getTransfer(i);if(n===li)return r.UNSIGNED_BYTE;if(n===Pl)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Ll)return r.UNSIGNED_SHORT_5_5_5_1;if(n===ru)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===ou)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===iu)return r.BYTE;if(n===su)return r.SHORT;if(n===Qr)return r.UNSIGNED_SHORT;if(n===Il)return r.INT;if(n===ys)return r.UNSIGNED_INT;if(n===Yn)return r.FLOAT;if(n===ci)return r.HALF_FLOAT;if(n===au)return r.ALPHA;if(n===lu)return r.RGB;if(n===Nn)return r.RGBA;if(n===zr)return r.DEPTH_COMPONENT;if(n===eo)return r.DEPTH_STENCIL;if(n===no)return r.RED;if(n===Dl)return r.RED_INTEGER;if(n===cu)return r.RG;if(n===Ul)return r.RG_INTEGER;if(n===Nl)return r.RGBA_INTEGER;if(n===sa||n===ra||n===oa||n===aa)if(o===ye)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===sa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ra)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===sa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ra)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===aa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fl||n===Ol||n===kl||n===Bl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Fl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ol)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===kl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zl||n===Hl||n===Vl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===zl||n===Hl)return o===ye?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Vl)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Gl||n===Wl||n===ql||n===Xl||n===Yl||n===Kl||n===Zl||n===$l||n===jl||n===Jl||n===Ql||n===tc||n===ec||n===nc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Gl)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wl)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ql)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xl)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yl)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kl)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zl)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$l)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jl)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jl)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ql)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ec)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ic||n===sc||n===rc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===ic)return o===ye?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===oc||n===ac||n===lc||n===cc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===oc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ac)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===lc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===to?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var Uv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nv=`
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

}`,Pu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new qo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Se({vertexShader:Uv,fragmentShader:Nv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new Un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lu=class extends mi{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new Pu,p={},_=e.getContextAttributes(),y=null,v=null,b=[],S=[],E=new Nt,A=null,M=new Be;M.viewport=new he;let w=new Be;w.viewport=new he;let P=[M,w],R=new gl,N=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let tt=b[$];return tt===void 0&&(tt=new Wr,b[$]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function($){let tt=b[$];return tt===void 0&&(tt=new Wr,b[$]=tt),tt.getGripSpace()},this.getHand=function($){let tt=b[$];return tt===void 0&&(tt=new Wr,b[$]=tt),tt.getHandSpace()};function O($){let tt=S.indexOf($.inputSource);if(tt===-1)return;let xt=b[tt];xt!==void 0&&(xt.update($.inputSource,$.frame,c||o),xt.dispatchEvent({type:$.type,data:$.inputSource}))}function I(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",I),i.removeEventListener("inputsourceschange",G);for(let $=0;$<b.length;$++){let tt=S[$];tt!==null&&(S[$]=null,b[$].disconnect(tt))}N=null,F=null,m.reset();for(let $ in p)delete p[$];t.setRenderTarget(y),f=null,d=null,u=null,i=null,v=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",I),i.addEventListener("inputsourceschange",G),_.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Ot=null,St=null;_.depth&&(St=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=_.stencil?eo:zr,Ot=_.stencil?to:ys);let ft={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(ft),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new yn(d.textureWidth,d.textureHeight,{format:Nn,type:li,depthTexture:new Wo(d.textureWidth,d.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let xt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,xt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new yn(f.framebufferWidth,f.framebufferHeight,{format:Nn,type:li,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),$t.setContext(i),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G($){for(let tt=0;tt<$.removed.length;tt++){let xt=$.removed[tt],Ot=S.indexOf(xt);Ot>=0&&(S[Ot]=null,b[Ot].disconnect(xt))}for(let tt=0;tt<$.added.length;tt++){let xt=$.added[tt],Ot=S.indexOf(xt);if(Ot===-1){for(let ft=0;ft<b.length;ft++)if(ft>=S.length){S.push(xt),Ot=ft;break}else if(S[ft]===null){S[ft]=xt,Ot=ft;break}if(Ot===-1)break}let St=b[Ot];St&&St.connect(xt)}}let z=new D,Z=new D;function et($,tt,xt){z.setFromMatrixPosition(tt.matrixWorld),Z.setFromMatrixPosition(xt.matrixWorld);let Ot=z.distanceTo(Z),St=tt.projectionMatrix.elements,ft=xt.projectionMatrix.elements,Yt=St[14]/(St[10]-1),U=St[14]/(St[10]+1),zt=(St[9]+1)/St[5],wt=(St[9]-1)/St[5],Rt=(St[8]-1)/St[0],yt=(ft[8]+1)/ft[0],oe=Yt*Rt,it=Yt*yt,rt=Ot/(-Rt+yt),pt=rt*-Rt;if(tt.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(pt),$.translateZ(rt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),St[10]===-1)$.projectionMatrix.copy(tt.projectionMatrix),$.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let Ft=Yt+rt,L=U+rt,T=oe-pt,B=it+(Ot-pt),Y=zt*U/L*Ft,j=wt*U/L*Ft;$.projectionMatrix.makePerspective(T,B,Y,j,Ft,L),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ht($,tt){tt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(tt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let tt=$.near,xt=$.far;m.texture!==null&&(m.depthNear>0&&(tt=m.depthNear),m.depthFar>0&&(xt=m.depthFar)),R.near=w.near=M.near=tt,R.far=w.far=M.far=xt,(N!==R.near||F!==R.far)&&(i.updateRenderState({depthNear:R.near,depthFar:R.far}),N=R.near,F=R.far),R.layers.mask=$.layers.mask|6,M.layers.mask=R.layers.mask&3,w.layers.mask=R.layers.mask&5;let Ot=$.parent,St=R.cameras;ht(R,Ot);for(let ft=0;ft<St.length;ft++)ht(St[ft],Ot);St.length===2?et(R,M,w):R.projectionMatrix.copy(M.projectionMatrix),Dt($,R,Ot)};function Dt($,tt,xt){xt===null?$.matrix.copy(tt.matrixWorld):($.matrix.copy(xt.matrixWorld),$.matrix.invert(),$.matrix.multiply(tt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(tt.projectionMatrix),$.projectionMatrixInverse.copy(tt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ws*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function($){return p[$]};let ne=null;function ue($,tt){if(h=tt.getViewerPose(c||o),g=tt,h!==null){let xt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Ot=!1;xt.length!==R.cameras.length&&(R.cameras.length=0,Ot=!0);for(let U=0;U<xt.length;U++){let zt=xt[U],wt=null;if(f!==null)wt=f.getViewport(zt);else{let yt=u.getViewSubImage(d,zt);wt=yt.viewport,U===0&&(t.setRenderTargetTextures(v,yt.colorTexture,yt.depthStencilTexture),t.setRenderTarget(v))}let Rt=P[U];Rt===void 0&&(Rt=new Be,Rt.layers.enable(U),Rt.viewport=new he,P[U]=Rt),Rt.matrix.fromArray(zt.transform.matrix),Rt.matrix.decompose(Rt.position,Rt.quaternion,Rt.scale),Rt.projectionMatrix.fromArray(zt.projectionMatrix),Rt.projectionMatrixInverse.copy(Rt.projectionMatrix).invert(),Rt.viewport.set(wt.x,wt.y,wt.width,wt.height),U===0&&(R.matrix.copy(Rt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Ot===!0&&R.cameras.push(Rt)}let St=i.enabledFeatures;if(St&&St.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let U=u.getDepthInformation(xt[0]);U&&U.isValid&&U.texture&&m.init(U,i.renderState)}if(St&&St.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let U=0;U<xt.length;U++){let zt=xt[U].camera;if(zt){let wt=p[zt];wt||(wt=new qo,p[zt]=wt);let Rt=u.getCameraImage(zt);wt.sourceTexture=Rt}}}}for(let xt=0;xt<b.length;xt++){let Ot=S[xt],St=b[xt];Ot!==null&&St!==void 0&&St.update(Ot,tt,c||o)}ne&&ne($,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}let $t=new nm;$t.setAnimationLoop(ue),this.setAnimationLoop=function($){ne=$},this.dispose=function(){}}},cr=new vn,Fv=new mt;function Ov(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,mu(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,_,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,_,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Oe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Oe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=t.get(p),y=_.envMap,v=_.envMapRotation;y&&(m.envMap.value=y,cr.copy(v),cr.x*=-1,cr.y*=-1,cr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(cr.y*=-1,cr.z*=-1),m.envMapRotation.value.setFromMatrix4(Fv.makeRotationFromEuler(cr)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Oe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function kv(r,t,e,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){let v=y.program;n.uniformBlockBinding(_,v)}function c(_,y){let v=i[_.id];v===void 0&&(g(_),v=h(_),i[_.id]=v,_.addEventListener("dispose",m));let b=y.program;n.updateUBOMapping(_,b);let S=t.render.frame;s[_.id]!==S&&(d(_),s[_.id]=S)}function h(_){let y=u();_.__bindingPointIndex=y;let v=r.createBuffer(),b=_.__size,S=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,b,S),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let y=i[_.id],v=_.uniforms,b=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let S=0,E=v.length;S<E;S++){let A=Array.isArray(v[S])?v[S]:[v[S]];for(let M=0,w=A.length;M<w;M++){let P=A[M];if(f(P,S,M,b)===!0){let R=P.__offset,N=Array.isArray(P.value)?P.value:[P.value],F=0;for(let O=0;O<N.length;O++){let I=N[O],G=x(I);typeof I=="number"||typeof I=="boolean"?(P.__data[0]=I,r.bufferSubData(r.UNIFORM_BUFFER,R+F,P.__data)):I.isMatrix3?(P.__data[0]=I.elements[0],P.__data[1]=I.elements[1],P.__data[2]=I.elements[2],P.__data[3]=0,P.__data[4]=I.elements[3],P.__data[5]=I.elements[4],P.__data[6]=I.elements[5],P.__data[7]=0,P.__data[8]=I.elements[6],P.__data[9]=I.elements[7],P.__data[10]=I.elements[8],P.__data[11]=0):(I.toArray(P.__data,F),F+=G.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,R,P.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(_,y,v,b){let S=_.value,E=y+"_"+v;if(b[E]===void 0)return typeof S=="number"||typeof S=="boolean"?b[E]=S:b[E]=S.clone(),!0;{let A=b[E];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return b[E]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function g(_){let y=_.uniforms,v=0,b=16;for(let E=0,A=y.length;E<A;E++){let M=Array.isArray(y[E])?y[E]:[y[E]];for(let w=0,P=M.length;w<P;w++){let R=M[w],N=Array.isArray(R.value)?R.value:[R.value];for(let F=0,O=N.length;F<O;F++){let I=N[F],G=x(I),z=v%b,Z=z%G.boundary,et=z+Z;v+=Z,et!==0&&b-et<G.storage&&(v+=b-et),R.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=v,v+=G.storage}}}let S=v%b;return S>0&&(v+=b-S),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){let y=_.target;y.removeEventListener("dispose",m);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function p(){for(let _ in i)r.deleteBuffer(i[_]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}var xc=class{constructor(t={}){let{canvas:e=Ap(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,_=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,b=!1;this._outputColorSpace=Ie;let S=0,E=0,A=null,M=-1,w=null,P=new he,R=new he,N=null,F=new nt(0),O=0,I=e.width,G=e.height,z=1,Z=null,et=null,ht=new he(0,0,I,G),Dt=new he(0,0,I,G),ne=!1,ue=new Kr,$t=!1,$=!1,tt=new mt,xt=new D,Ot=new he,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function Yt(){return A===null?z:1}let U=n;function zt(C,H){return e.getContext(C,H)}try{let C={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",st,!1),U===null){let H="webgl2";if(U=zt(H,C),U===null)throw zt(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let wt,Rt,yt,oe,it,rt,pt,Ft,L,T,B,Y,j,X,_t,ct,Et,It,at,Mt,Vt,Ut,gt,Jt;function k(){wt=new n_(U),wt.init(),Ut=new Dv(U,wt),Rt=new Zy(U,wt,t,Ut),yt=new Pv(U,wt),Rt.reversedDepthBuffer&&d&&yt.buffers.depth.setReversed(!0),oe=new r_(U),it=new yv,rt=new Lv(U,wt,yt,it,Rt,Ut,oe),pt=new jy(v),Ft=new e_(v),L=new ug(U),gt=new Yy(U,L),T=new i_(U,L,oe,gt),B=new a_(U,T,L,oe),at=new o_(U,Rt,rt),ct=new $y(it),Y=new xv(v,pt,Ft,wt,Rt,gt,ct),j=new Ov(v,it),X=new vv,_t=new Tv(wt),It=new Xy(v,pt,Ft,yt,B,f,l),Et=new Cv(v,B,Rt),Jt=new kv(U,oe,Rt,yt),Mt=new Ky(U,wt,oe),Vt=new s_(U,wt,oe),oe.programs=Y.programs,v.capabilities=Rt,v.extensions=wt,v.properties=it,v.renderLists=X,v.shadowMap=Et,v.state=yt,v.info=oe}k();let lt=new Lu(v,U);this.xr=lt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let C=wt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=wt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(C){C!==void 0&&(z=C,this.setSize(I,G,!1))},this.getSize=function(C){return C.set(I,G)},this.setSize=function(C,H,W=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=C,G=H,e.width=Math.floor(C*z),e.height=Math.floor(H*z),W===!0&&(e.style.width=C+"px",e.style.height=H+"px"),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(I*z,G*z).floor()},this.setDrawingBufferSize=function(C,H,W){I=C,G=H,z=W,e.width=Math.floor(C*W),e.height=Math.floor(H*W),this.setViewport(0,0,C,H)},this.getCurrentViewport=function(C){return C.copy(P)},this.getViewport=function(C){return C.copy(ht)},this.setViewport=function(C,H,W,q){C.isVector4?ht.set(C.x,C.y,C.z,C.w):ht.set(C,H,W,q),yt.viewport(P.copy(ht).multiplyScalar(z).round())},this.getScissor=function(C){return C.copy(Dt)},this.setScissor=function(C,H,W,q){C.isVector4?Dt.set(C.x,C.y,C.z,C.w):Dt.set(C,H,W,q),yt.scissor(R.copy(Dt).multiplyScalar(z).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(C){yt.setScissorTest(ne=C)},this.setOpaqueSort=function(C){Z=C},this.setTransparentSort=function(C){et=C},this.getClearColor=function(C){return C.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(C=!0,H=!0,W=!0){let q=0;if(C){let V=!1;if(A!==null){let ot=A.texture.format;V=ot===Nl||ot===Ul||ot===Dl}if(V){let ot=A.texture.type,vt=ot===li||ot===ys||ot===Qr||ot===to||ot===Pl||ot===Ll,Pt=It.getClearColor(),Tt=It.getClearAlpha(),Ht=Pt.r,Wt=Pt.g,kt=Pt.b;vt?(g[0]=Ht,g[1]=Wt,g[2]=kt,g[3]=Tt,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=Ht,x[1]=Wt,x[2]=kt,x[3]=Tt,U.clearBufferiv(U.COLOR,0,x))}else q|=U.COLOR_BUFFER_BIT}H&&(q|=U.DEPTH_BUFFER_BIT),W&&(q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",st,!1),It.dispose(),X.dispose(),_t.dispose(),it.dispose(),pt.dispose(),Ft.dispose(),B.dispose(),gt.dispose(),Jt.dispose(),Y.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",ui),lt.removeEventListener("sessionend",$f),Ls.stop()};function dt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let C=oe.autoReset,H=Et.enabled,W=Et.autoUpdate,q=Et.needsUpdate,V=Et.type;k(),oe.autoReset=C,Et.enabled=H,Et.autoUpdate=W,Et.needsUpdate=q,Et.type=V}function st(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function J(C){let H=C.target;H.removeEventListener("dispose",J),Lt(H)}function Lt(C){Zt(C),it.remove(C)}function Zt(C){let H=it.get(C).programs;H!==void 0&&(H.forEach(function(W){Y.releaseProgram(W)}),C.isShaderMaterial&&Y.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,W,q,V,ot){H===null&&(H=St);let vt=V.isMesh&&V.matrixWorld.determinant()<0,Pt=e0(C,H,W,q,V);yt.setMaterial(q,vt);let Tt=W.index,Ht=1;if(q.wireframe===!0){if(Tt=T.getWireframeAttribute(W),Tt===void 0)return;Ht=2}let Wt=W.drawRange,kt=W.attributes.position,ae=Wt.start*Ht,ve=(Wt.start+Wt.count)*Ht;ot!==null&&(ae=Math.max(ae,ot.start*Ht),ve=Math.min(ve,(ot.start+ot.count)*Ht)),Tt!==null?(ae=Math.max(ae,0),ve=Math.min(ve,Tt.count)):kt!=null&&(ae=Math.max(ae,0),ve=Math.min(ve,kt.count));let De=ve-ae;if(De<0||De===1/0)return;gt.setup(V,q,Pt,W,Tt);let we,be=Mt;if(Tt!==null&&(we=L.get(Tt),be=Vt,be.setIndex(we)),V.isMesh)q.wireframe===!0?(yt.setLineWidth(q.wireframeLinewidth*Yt()),be.setMode(U.LINES)):be.setMode(U.TRIANGLES);else if(V.isLine){let Bt=q.linewidth;Bt===void 0&&(Bt=1),yt.setLineWidth(Bt*Yt()),V.isLineSegments?be.setMode(U.LINES):V.isLineLoop?be.setMode(U.LINE_LOOP):be.setMode(U.LINE_STRIP)}else V.isPoints?be.setMode(U.POINTS):V.isSprite&&be.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Vr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),be.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(wt.get("WEBGL_multi_draw"))be.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Bt=V._multiDrawStarts,Re=V._multiDrawCounts,pe=V._multiDrawCount,Rn=Tt?L.get(Tt).bytesPerElement:1,br=it.get(q).currentProgram.getUniforms();for(let Cn=0;Cn<pe;Cn++)br.setValue(U,"_gl_DrawID",Cn),be.render(Bt[Cn]/Rn,Re[Cn])}else if(V.isInstancedMesh)be.renderInstances(ae,De,V.count);else if(W.isInstancedBufferGeometry){let Bt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Re=Math.min(W.instanceCount,Bt);be.renderInstances(ae,De,Re)}else be.render(ae,De)};function Ee(C,H,W){C.transparent===!0&&C.side===Te&&C.forceSinglePass===!1?(C.side=Oe,C.needsUpdate=!0,Aa(C,H,W),C.side=Ln,C.needsUpdate=!0,Aa(C,H,W),C.side=Te):Aa(C,H,W)}this.compile=function(C,H,W=null){W===null&&(W=C),p=_t.get(W),p.init(H),y.push(p),W.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),C!==W&&C.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();let q=new Set;return C.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ot=V.material;if(ot)if(Array.isArray(ot))for(let vt=0;vt<ot.length;vt++){let Pt=ot[vt];Ee(Pt,W,V),q.add(Pt)}else Ee(ot,W,V),q.add(ot)}),p=y.pop(),q},this.compileAsync=function(C,H,W=null){let q=this.compile(C,H,W);return new Promise(V=>{function ot(){if(q.forEach(function(vt){it.get(vt).currentProgram.isReady()&&q.delete(vt)}),q.size===0){V(C);return}setTimeout(ot,10)}wt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let ge=null;function Pi(C){ge&&ge(C)}function ui(){Ls.stop()}function $f(){Ls.start()}let Ls=new nm;Ls.setAnimationLoop(Pi),typeof self<"u"&&Ls.setContext(self),this.setAnimationLoop=function(C){ge=C,lt.setAnimationLoop(C),C===null?Ls.stop():Ls.start()},lt.addEventListener("sessionstart",ui),lt.addEventListener("sessionend",$f),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(H),H=lt.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,H,A),p=_t.get(C,y.length),p.init(H),y.push(p),tt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),ue.setFromProjectionMatrix(tt,ii,H.reversedDepth),$=this.localClippingEnabled,$t=ct.init(this.clippingPlanes,$),m=X.get(C,_.length),m.init(),_.push(m),lt.enabled===!0&&lt.isPresenting===!0){let ot=v.xr.getDepthSensingMesh();ot!==null&&dh(ot,H,-1/0,v.sortObjects)}dh(C,H,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(Z,et),ft=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,ft&&It.addToRenderList(m,C),this.info.render.frame++,$t===!0&&ct.beginShadows();let W=p.state.shadowsArray;Et.render(W,C,H),$t===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,V=m.transmissive;if(p.setupLights(),H.isArrayCamera){let ot=H.cameras;if(V.length>0)for(let vt=0,Pt=ot.length;vt<Pt;vt++){let Tt=ot[vt];Jf(q,V,C,Tt)}ft&&It.render(C);for(let vt=0,Pt=ot.length;vt<Pt;vt++){let Tt=ot[vt];jf(m,C,Tt,Tt.viewport)}}else V.length>0&&Jf(q,V,C,H),ft&&It.render(C),jf(m,C,H);A!==null&&E===0&&(rt.updateMultisampleRenderTarget(A),rt.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(v,C,H),gt.resetDefaultState(),M=-1,w=null,y.pop(),y.length>0?(p=y[y.length-1],$t===!0&&ct.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function dh(C,H,W,q){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)W=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||ue.intersectsSprite(C)){q&&Ot.setFromMatrixPosition(C.matrixWorld).applyMatrix4(tt);let vt=B.update(C),Pt=C.material;Pt.visible&&m.push(C,vt,Pt,W,Ot.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||ue.intersectsObject(C))){let vt=B.update(C),Pt=C.material;if(q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ot.copy(C.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Ot.copy(vt.boundingSphere.center)),Ot.applyMatrix4(C.matrixWorld).applyMatrix4(tt)),Array.isArray(Pt)){let Tt=vt.groups;for(let Ht=0,Wt=Tt.length;Ht<Wt;Ht++){let kt=Tt[Ht],ae=Pt[kt.materialIndex];ae&&ae.visible&&m.push(C,vt,ae,W,Ot.z,kt)}}else Pt.visible&&m.push(C,vt,Pt,W,Ot.z,null)}}let ot=C.children;for(let vt=0,Pt=ot.length;vt<Pt;vt++)dh(ot[vt],H,W,q)}function jf(C,H,W,q){let V=C.opaque,ot=C.transmissive,vt=C.transparent;p.setupLightsView(W),$t===!0&&ct.setGlobalState(v.clippingPlanes,W),q&&yt.viewport(P.copy(q)),V.length>0&&Ta(V,H,W),ot.length>0&&Ta(ot,H,W),vt.length>0&&Ta(vt,H,W),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Jf(C,H,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new yn(1,1,{generateMipmaps:!0,type:wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float")?ci:li,minFilter:ai,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));let ot=p.state.transmissionRenderTarget[q.id],vt=q.viewport||P;ot.setSize(vt.z*v.transmissionResolutionScale,vt.w*v.transmissionResolutionScale);let Pt=v.getRenderTarget(),Tt=v.getActiveCubeFace(),Ht=v.getActiveMipmapLevel();v.setRenderTarget(ot),v.getClearColor(F),O=v.getClearAlpha(),O<1&&v.setClearColor(16777215,.5),v.clear(),ft&&It.render(W);let Wt=v.toneMapping;v.toneMapping=$i;let kt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),$t===!0&&ct.setGlobalState(v.clippingPlanes,q),Ta(C,W,q),rt.updateMultisampleRenderTarget(ot),rt.updateRenderTargetMipmap(ot),wt.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let ve=0,De=H.length;ve<De;ve++){let we=H[ve],be=we.object,Bt=we.geometry,Re=we.material,pe=we.group;if(Re.side===Te&&be.layers.test(q.layers)){let Rn=Re.side;Re.side=Oe,Re.needsUpdate=!0,Qf(be,W,q,Bt,Re,pe),Re.side=Rn,Re.needsUpdate=!0,ae=!0}}ae===!0&&(rt.updateMultisampleRenderTarget(ot),rt.updateRenderTargetMipmap(ot))}v.setRenderTarget(Pt,Tt,Ht),v.setClearColor(F,O),kt!==void 0&&(q.viewport=kt),v.toneMapping=Wt}function Ta(C,H,W){let q=H.isScene===!0?H.overrideMaterial:null;for(let V=0,ot=C.length;V<ot;V++){let vt=C[V],Pt=vt.object,Tt=vt.geometry,Ht=vt.group,Wt=vt.material;Wt.allowOverride===!0&&q!==null&&(Wt=q),Pt.layers.test(W.layers)&&Qf(Pt,H,W,Tt,Wt,Ht)}}function Qf(C,H,W,q,V,ot){C.onBeforeRender(v,H,W,q,V,ot),C.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),V.onBeforeRender(v,H,W,q,C,ot),V.transparent===!0&&V.side===Te&&V.forceSinglePass===!1?(V.side=Oe,V.needsUpdate=!0,v.renderBufferDirect(W,H,q,V,C,ot),V.side=Ln,V.needsUpdate=!0,v.renderBufferDirect(W,H,q,V,C,ot),V.side=Te):v.renderBufferDirect(W,H,q,V,C,ot),C.onAfterRender(v,H,W,q,V,ot)}function Aa(C,H,W){H.isScene!==!0&&(H=St);let q=it.get(C),V=p.state.lights,ot=p.state.shadowsArray,vt=V.state.version,Pt=Y.getParameters(C,V.state,ot,H,W),Tt=Y.getProgramCacheKey(Pt),Ht=q.programs;q.environment=C.isMeshStandardMaterial?H.environment:null,q.fog=H.fog,q.envMap=(C.isMeshStandardMaterial?Ft:pt).get(C.envMap||q.environment),q.envMapRotation=q.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,Ht===void 0&&(C.addEventListener("dispose",J),Ht=new Map,q.programs=Ht);let Wt=Ht.get(Tt);if(Wt!==void 0){if(q.currentProgram===Wt&&q.lightsStateVersion===vt)return ed(C,Pt),Wt}else Pt.uniforms=Y.getUniforms(C),C.onBeforeCompile(Pt,v),Wt=Y.acquireProgram(Pt,Tt),Ht.set(Tt,Wt),q.uniforms=Pt.uniforms;let kt=q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(kt.clippingPlanes=ct.uniform),ed(C,Pt),q.needsLights=i0(C),q.lightsStateVersion=vt,q.needsLights&&(kt.ambientLightColor.value=V.state.ambient,kt.lightProbe.value=V.state.probe,kt.directionalLights.value=V.state.directional,kt.directionalLightShadows.value=V.state.directionalShadow,kt.spotLights.value=V.state.spot,kt.spotLightShadows.value=V.state.spotShadow,kt.rectAreaLights.value=V.state.rectArea,kt.ltc_1.value=V.state.rectAreaLTC1,kt.ltc_2.value=V.state.rectAreaLTC2,kt.pointLights.value=V.state.point,kt.pointLightShadows.value=V.state.pointShadow,kt.hemisphereLights.value=V.state.hemi,kt.directionalShadowMap.value=V.state.directionalShadowMap,kt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,kt.spotShadowMap.value=V.state.spotShadowMap,kt.spotLightMatrix.value=V.state.spotLightMatrix,kt.spotLightMap.value=V.state.spotLightMap,kt.pointShadowMap.value=V.state.pointShadowMap,kt.pointShadowMatrix.value=V.state.pointShadowMatrix),q.currentProgram=Wt,q.uniformsList=null,Wt}function td(C){if(C.uniformsList===null){let H=C.currentProgram.getUniforms();C.uniformsList=oo.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function ed(C,H){let W=it.get(C);W.outputColorSpace=H.outputColorSpace,W.batching=H.batching,W.batchingColor=H.batchingColor,W.instancing=H.instancing,W.instancingColor=H.instancingColor,W.instancingMorph=H.instancingMorph,W.skinning=H.skinning,W.morphTargets=H.morphTargets,W.morphNormals=H.morphNormals,W.morphColors=H.morphColors,W.morphTargetsCount=H.morphTargetsCount,W.numClippingPlanes=H.numClippingPlanes,W.numIntersection=H.numClipIntersection,W.vertexAlphas=H.vertexAlphas,W.vertexTangents=H.vertexTangents,W.toneMapping=H.toneMapping}function e0(C,H,W,q,V){H.isScene!==!0&&(H=St),rt.resetTextureUnits();let ot=H.fog,vt=q.isMeshStandardMaterial?H.environment:null,Pt=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:tn,Tt=(q.isMeshStandardMaterial?Ft:pt).get(q.envMap||vt),Ht=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Wt=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),kt=!!W.morphAttributes.position,ae=!!W.morphAttributes.normal,ve=!!W.morphAttributes.color,De=$i;q.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(De=v.toneMapping);let we=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,be=we!==void 0?we.length:0,Bt=it.get(q),Re=p.state.lights;if($t===!0&&($===!0||C!==w)){let un=C===w&&q.id===M;ct.setState(q,C,un)}let pe=!1;q.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==Re.state.version||Bt.outputColorSpace!==Pt||V.isBatchedMesh&&Bt.batching===!1||!V.isBatchedMesh&&Bt.batching===!0||V.isBatchedMesh&&Bt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Bt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Bt.instancing===!1||!V.isInstancedMesh&&Bt.instancing===!0||V.isSkinnedMesh&&Bt.skinning===!1||!V.isSkinnedMesh&&Bt.skinning===!0||V.isInstancedMesh&&Bt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Bt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Bt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Bt.instancingMorph===!1&&V.morphTexture!==null||Bt.envMap!==Tt||q.fog===!0&&Bt.fog!==ot||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==ct.numPlanes||Bt.numIntersection!==ct.numIntersection)||Bt.vertexAlphas!==Ht||Bt.vertexTangents!==Wt||Bt.morphTargets!==kt||Bt.morphNormals!==ae||Bt.morphColors!==ve||Bt.toneMapping!==De||Bt.morphTargetsCount!==be)&&(pe=!0):(pe=!0,Bt.__version=q.version);let Rn=Bt.currentProgram;pe===!0&&(Rn=Aa(q,H,V));let br=!1,Cn=!1,bo=!1,Ce=Rn.getUniforms(),Gn=Bt.uniforms;if(yt.useProgram(Rn.program)&&(br=!0,Cn=!0,bo=!0),q.id!==M&&(M=q.id,Cn=!0),br||w!==C){yt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ce.setValue(U,"projectionMatrix",C.projectionMatrix),Ce.setValue(U,"viewMatrix",C.matrixWorldInverse);let gn=Ce.map.cameraPosition;gn!==void 0&&gn.setValue(U,xt.setFromMatrixPosition(C.matrixWorld)),Rt.logarithmicDepthBuffer&&Ce.setValue(U,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ce.setValue(U,"isOrthographic",C.isOrthographicCamera===!0),w!==C&&(w=C,Cn=!0,bo=!0)}if(V.isSkinnedMesh){Ce.setOptional(U,V,"bindMatrix"),Ce.setOptional(U,V,"bindMatrixInverse");let un=V.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Ce.setValue(U,"boneTexture",un.boneTexture,rt))}V.isBatchedMesh&&(Ce.setOptional(U,V,"batchingTexture"),Ce.setValue(U,"batchingTexture",V._matricesTexture,rt),Ce.setOptional(U,V,"batchingIdTexture"),Ce.setValue(U,"batchingIdTexture",V._indirectTexture,rt),Ce.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&Ce.setValue(U,"batchingColorTexture",V._colorsTexture,rt));let Wn=W.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&at.update(V,W,Rn),(Cn||Bt.receiveShadow!==V.receiveShadow)&&(Bt.receiveShadow=V.receiveShadow,Ce.setValue(U,"receiveShadow",V.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Gn.envMap.value=Tt,Gn.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&H.environment!==null&&(Gn.envMapIntensity.value=H.environmentIntensity),Cn&&(Ce.setValue(U,"toneMappingExposure",v.toneMappingExposure),Bt.needsLights&&n0(Gn,bo),ot&&q.fog===!0&&j.refreshFogUniforms(Gn,ot),j.refreshMaterialUniforms(Gn,q,z,G,p.state.transmissionRenderTarget[C.id]),oo.upload(U,td(Bt),Gn,rt)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(oo.upload(U,td(Bt),Gn,rt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ce.setValue(U,"center",V.center),Ce.setValue(U,"modelViewMatrix",V.modelViewMatrix),Ce.setValue(U,"normalMatrix",V.normalMatrix),Ce.setValue(U,"modelMatrix",V.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let un=q.uniformsGroups;for(let gn=0,ph=un.length;gn<ph;gn++){let Ds=un[gn];Jt.update(Ds,Rn),Jt.bind(Ds,Rn)}}return Rn}function n0(C,H){C.ambientLightColor.needsUpdate=H,C.lightProbe.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function i0(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,H,W){let q=it.get(C);q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),it.get(C.texture).__webglTexture=H,it.get(C.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:W,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,H){let W=it.get(C);W.__webglFramebuffer=H,W.__useDefaultFramebuffer=H===void 0};let s0=U.createFramebuffer();this.setRenderTarget=function(C,H=0,W=0){A=C,S=H,E=W;let q=!0,V=null,ot=!1,vt=!1;if(C){let Tt=it.get(C);if(Tt.__useDefaultFramebuffer!==void 0)yt.bindFramebuffer(U.FRAMEBUFFER,null),q=!1;else if(Tt.__webglFramebuffer===void 0)rt.setupRenderTarget(C);else if(Tt.__hasExternalTextures)rt.rebindTextures(C,it.get(C.texture).__webglTexture,it.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let kt=C.depthTexture;if(Tt.__boundDepthTexture!==kt){if(kt!==null&&it.has(kt)&&(C.width!==kt.image.width||C.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(C)}}let Ht=C.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(vt=!0);let Wt=it.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Wt[H])?V=Wt[H][W]:V=Wt[H],ot=!0):C.samples>0&&rt.useMultisampledRTT(C)===!1?V=it.get(C).__webglMultisampledFramebuffer:Array.isArray(Wt)?V=Wt[W]:V=Wt,P.copy(C.viewport),R.copy(C.scissor),N=C.scissorTest}else P.copy(ht).multiplyScalar(z).floor(),R.copy(Dt).multiplyScalar(z).floor(),N=ne;if(W!==0&&(V=s0),yt.bindFramebuffer(U.FRAMEBUFFER,V)&&q&&yt.drawBuffers(C,V),yt.viewport(P),yt.scissor(R),yt.setScissorTest(N),ot){let Tt=it.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+H,Tt.__webglTexture,W)}else if(vt){let Tt=H;for(let Ht=0;Ht<C.textures.length;Ht++){let Wt=it.get(C.textures[Ht]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ht,Wt.__webglTexture,W,Tt)}}else if(C!==null&&W!==0){let Tt=it.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Tt.__webglTexture,W)}M=-1},this.readRenderTargetPixels=function(C,H,W,q,V,ot,vt,Pt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=it.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&vt!==void 0&&(Tt=Tt[vt]),Tt){yt.bindFramebuffer(U.FRAMEBUFFER,Tt);try{let Ht=C.textures[Pt],Wt=Ht.format,kt=Ht.type;if(!Rt.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Rt.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-q&&W>=0&&W<=C.height-V&&(C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Pt),U.readPixels(H,W,q,V,Ut.convert(Wt),Ut.convert(kt),ot))}finally{let Ht=A!==null?it.get(A).__webglFramebuffer:null;yt.bindFramebuffer(U.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(C,H,W,q,V,ot,vt,Pt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=it.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&vt!==void 0&&(Tt=Tt[vt]),Tt)if(H>=0&&H<=C.width-q&&W>=0&&W<=C.height-V){yt.bindFramebuffer(U.FRAMEBUFFER,Tt);let Ht=C.textures[Pt],Wt=Ht.format,kt=Ht.type;if(!Rt.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Rt.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ae=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ae),U.bufferData(U.PIXEL_PACK_BUFFER,ot.byteLength,U.STREAM_READ),C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Pt),U.readPixels(H,W,q,V,Ut.convert(Wt),Ut.convert(kt),0);let ve=A!==null?it.get(A).__webglFramebuffer:null;yt.bindFramebuffer(U.FRAMEBUFFER,ve);let De=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Rp(U,De,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ae),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ot),U.deleteBuffer(ae),U.deleteSync(De),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,H=null,W=0){let q=Math.pow(2,-W),V=Math.floor(C.image.width*q),ot=Math.floor(C.image.height*q),vt=H!==null?H.x:0,Pt=H!==null?H.y:0;rt.setTexture2D(C,0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,vt,Pt,V,ot),yt.unbindTexture()};let r0=U.createFramebuffer(),o0=U.createFramebuffer();this.copyTextureToTexture=function(C,H,W=null,q=null,V=0,ot=null){ot===null&&(V!==0?(Vr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ot=V,V=0):ot=0);let vt,Pt,Tt,Ht,Wt,kt,ae,ve,De,we=C.isCompressedTexture?C.mipmaps[ot]:C.image;if(W!==null)vt=W.max.x-W.min.x,Pt=W.max.y-W.min.y,Tt=W.isBox3?W.max.z-W.min.z:1,Ht=W.min.x,Wt=W.min.y,kt=W.isBox3?W.min.z:0;else{let Wn=Math.pow(2,-V);vt=Math.floor(we.width*Wn),Pt=Math.floor(we.height*Wn),C.isDataArrayTexture?Tt=we.depth:C.isData3DTexture?Tt=Math.floor(we.depth*Wn):Tt=1,Ht=0,Wt=0,kt=0}q!==null?(ae=q.x,ve=q.y,De=q.z):(ae=0,ve=0,De=0);let be=Ut.convert(H.format),Bt=Ut.convert(H.type),Re;H.isData3DTexture?(rt.setTexture3D(H,0),Re=U.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(rt.setTexture2DArray(H,0),Re=U.TEXTURE_2D_ARRAY):(rt.setTexture2D(H,0),Re=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,H.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,H.unpackAlignment);let pe=U.getParameter(U.UNPACK_ROW_LENGTH),Rn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),br=U.getParameter(U.UNPACK_SKIP_PIXELS),Cn=U.getParameter(U.UNPACK_SKIP_ROWS),bo=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,we.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,we.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ht),U.pixelStorei(U.UNPACK_SKIP_ROWS,Wt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,kt);let Ce=C.isDataArrayTexture||C.isData3DTexture,Gn=H.isDataArrayTexture||H.isData3DTexture;if(C.isDepthTexture){let Wn=it.get(C),un=it.get(H),gn=it.get(Wn.__renderTarget),ph=it.get(un.__renderTarget);yt.bindFramebuffer(U.READ_FRAMEBUFFER,gn.__webglFramebuffer),yt.bindFramebuffer(U.DRAW_FRAMEBUFFER,ph.__webglFramebuffer);for(let Ds=0;Ds<Tt;Ds++)Ce&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,it.get(C).__webglTexture,V,kt+Ds),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,it.get(H).__webglTexture,ot,De+Ds)),U.blitFramebuffer(Ht,Wt,vt,Pt,ae,ve,vt,Pt,U.DEPTH_BUFFER_BIT,U.NEAREST);yt.bindFramebuffer(U.READ_FRAMEBUFFER,null),yt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||C.isRenderTargetTexture||it.has(C)){let Wn=it.get(C),un=it.get(H);yt.bindFramebuffer(U.READ_FRAMEBUFFER,r0),yt.bindFramebuffer(U.DRAW_FRAMEBUFFER,o0);for(let gn=0;gn<Tt;gn++)Ce?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Wn.__webglTexture,V,kt+gn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Wn.__webglTexture,V),Gn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,un.__webglTexture,ot,De+gn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,un.__webglTexture,ot),V!==0?U.blitFramebuffer(Ht,Wt,vt,Pt,ae,ve,vt,Pt,U.COLOR_BUFFER_BIT,U.NEAREST):Gn?U.copyTexSubImage3D(Re,ot,ae,ve,De+gn,Ht,Wt,vt,Pt):U.copyTexSubImage2D(Re,ot,ae,ve,Ht,Wt,vt,Pt);yt.bindFramebuffer(U.READ_FRAMEBUFFER,null),yt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Gn?C.isDataTexture||C.isData3DTexture?U.texSubImage3D(Re,ot,ae,ve,De,vt,Pt,Tt,be,Bt,we.data):H.isCompressedArrayTexture?U.compressedTexSubImage3D(Re,ot,ae,ve,De,vt,Pt,Tt,be,we.data):U.texSubImage3D(Re,ot,ae,ve,De,vt,Pt,Tt,be,Bt,we):C.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ot,ae,ve,vt,Pt,be,Bt,we.data):C.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ot,ae,ve,we.width,we.height,be,we.data):U.texSubImage2D(U.TEXTURE_2D,ot,ae,ve,vt,Pt,be,Bt,we);U.pixelStorei(U.UNPACK_ROW_LENGTH,pe),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Rn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,br),U.pixelStorei(U.UNPACK_SKIP_ROWS,Cn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,bo),ot===0&&H.generateMipmaps&&U.generateMipmap(Re),yt.unbindTexture()},this.initRenderTarget=function(C){it.get(C).__webglFramebuffer===void 0&&rt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?rt.setTextureCube(C,0):C.isData3DTexture?rt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?rt.setTexture2DArray(C,0):rt.setTexture2D(C,0),yt.unbindTexture()},this.resetState=function(){S=0,E=0,A=null,yt.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var qe=()=>new D,On=()=>new jt,ji=qt.clamp,_c=Math.LN2,Uu=r=>Math.atan2(Math.sin(r),Math.cos(r)),co={turn:{walk:.115,run:.145,stop:.07,air:.55,max:8.5,acc:75},speed:{start:.1,run:.17,stop:.085,brake:.15},lean:{fwd:.62,side:.6,max:[.22,.19,.19],freq:1.7,zeta:.58},lead:{chest:.34,head:.95,max:.62,freq:3.6,zeta:.85},bounce:{freq:2.1,zeta:.38,arm:1,elbow:1.3,head:.55,spine:.5},land:{half:.16},step:{far:.045,sec:.25,lift:.038}},_s={freq:2.9,zeta:.26,gain:.34,side:1.25,limit:.024,turn:.5},Bv={casual:1,bikini:1.1,pareo:1.1,hoodie:1.1,knit:1.1,cafe:1.2,pajama:1,dress:1.35,sundress:1.15,office:1.35,coat:1.6,yukata:1.8,sport:1.7};function am(r,t,e,n,i){let s=2*_c/n,o=r-e,a=t+o*s,l=Math.exp(-s*i);return[l*(o+a*i)+e,l*(t-a*s*i)]}var lo=class{constructor(t,e){this.w=2*Math.PI*t,this.z=e,this.x=this.v=0}to(t,e){let n=Math.max(1,Math.ceil(e/.008)),i=e/n;for(let s=0;s<n;s++)this.v+=(this.w*this.w*(t-this.x)-2*this.z*this.w*this.v)*i,this.x+=this.v*i;return this.x}reset(){this.x=this.v=0}},zv=(r,t)=>{let e=r.w<0?-1:1,n=Math.hypot(r.x,r.y,r.z);return n<1e-7?t.set(2*e*r.x,2*e*r.y,2*e*r.z):t.set(r.x,r.y,r.z).multiplyScalar(e*2*Math.atan2(n,e*r.w)/n)},Hv=(r,t)=>{let e=r.length();if(e<1e-7)return t.set(r.x/2,r.y/2,r.z/2,1).normalize();let n=Math.sin(e/2)/e;return t.set(r.x*n,r.y*n,r.z*n,Math.cos(e/2))},Nu=(r,t,e)=>zv(Vv.copy(t).invert().premultiply(r),e),Vv=On(),Gv=On(),vs=qe(),Fu=class extends $r{interpolate_(t,e,n,i){let s=super.interpolate_(t,e,n,i),o=1/Math.hypot(s[0],s[1],s[2],s[3]);for(let a=0;a<4;a++)s[a]*=o;return s}};function lm(r){for(let t of r.tracks)if(t.ValueTypeName==="vector")t.setInterpolation(Or);else if(t.ValueTypeName==="quaternion"){let e=t.values;for(let n=4;n<e.length;n+=4)if(e[n]*e[n-4]+e[n+1]*e[n-3]+e[n+2]*e[n-2]+e[n+3]*e[n-1]<0)for(let i=0;i<4;i++)e[n+i]*=-1;t.createInterpolant=function(n){return new Fu(this.times,this.values,4,n)}}}var vc=class{constructor(t){this.ch=t,this.half=0,this.live=!1,this.hips=t.bones.Hips,this.dt=1/60,this.list=Object.values(t.bones).filter(n=>!/^(Hair|Earring|Bust)/.test(n.name)).map(n=>({b:n,raw:n.quaternion.clone(),pos:n.position.clone(),o0:n.quaternion.clone(),o1:n.quaternion.clone(),t0:On(),x:qe(),v:qe()}));let e=this.hips.position;this.h={o0:e.clone(),o1:e.clone(),t0:qe(),x:qe(),v:qe()}}restore(){for(let t of this.list)t.b.quaternion.copy(t.raw),t.b.position.copy(t.pos)}before(){for(let t of this.list)t.t0.copy(t.b.quaternion);this.h.t0.copy(this.hips.position)}after(t,e,n){for(let a of this.list)a.raw.copy(a.b.quaternion),a.pos.copy(a.b.position);let i=e>0,s=this.h,o=t||1/60;if(i){this.half=e,this.live=!0;for(let a of this.list)Nu(a.o0,a.t0,a.x),Nu(a.o0,a.o1,a.v).divideScalar(this.dt),a.v.sub(Nu(a.raw,a.t0,vs).divideScalar(o)).clampLength(0,7);s.x.copy(s.o0).sub(s.t0),s.v.copy(s.o0).sub(s.o1).divideScalar(this.dt).sub(vs.copy(this.hips.position).sub(s.t0).divideScalar(o)).clampLength(0,2.5)}if(i&&(s.half=e),n){this.live=!0,this.half=this.half||.08,s.half=co.land.half;let a=this.hips.parent.getWorldQuaternion(On()).invert();vs.copy(n.v).applyQuaternion(a),s.v.add(vs),s.x.addScaledVector(vs,-(n.t||0))}if(this.live){let a=2*_c/this.half,l=Math.exp(-a*t),c=0,h=(u,d)=>{vs.copy(d).addScaledVector(u,a),u.addScaledVector(vs,t).multiplyScalar(l),d.addScaledVector(vs,-a*t).multiplyScalar(l),c=Math.max(c,u.lengthSq(),d.lengthSq()*.003)};for(let u of this.list)h(u.x,u.v),u.b.quaternion.premultiply(Hv(u.x,Gv));if(a=2*_c/s.half,l=Math.exp(-a*t),h(s.x,s.v),this.hips.position.add(s.x),c<1e-8){this.live=!1,this.half=0;for(let u of this.list)u.x.set(0,0,0),u.v.set(0,0,0);s.x.set(0,0,0),s.v.set(0,0,0)}}for(let a of this.list)a.o1.copy(a.o0),a.o0.copy(a.b.quaternion);s.o1.copy(s.o0),s.o0.copy(this.hips.position),this.dt=o}},Mc=class{constructor(t){this.ch=t;let e=co;this.p=new lo(e.lean.freq,e.lean.zeta),this.r=new lo(e.lean.freq,e.lean.zeta),this.l=new lo(e.lead.freq,e.lead.zeta),this.b=new lo(e.bounce.freq,e.bounce.zeta),this.on={fwd:0,side:0,lead:0},this.reset()}reset(){for(let t of[this.p,this.r,this.l,this.b])t.reset();this.y=null,this.lag=this.lagV=0}turn(t,e){let n=t.parent.getWorldQuaternion(On());t.quaternion.premultiply(n.clone().invert().multiply(e).multiply(n)),t.updateMatrixWorld(!0)}apply(t){let e=this.ch,n=e.bones,i=co,s=e.go||{},o=i.lean.max,a=e.root.getWorldQuaternion(On()),l=e.seated()?0:1,c=this.p.to(ji((s.acc||0)/9.8*i.lean.fwd,-o[1],o[0])*l,t),h=this.r.to(ji((s.vel||0)*(s.spin||0)/9.8*i.lean.side,-o[2],o[2])*l,t),u=this.l.to(ji((s.err||0)*.75,-i.lead.max,i.lead.max)*l,t),d=n.Hips.getWorldPosition(qe()),f=d.y;(this.y===null||Math.abs(f-this.y)>.6)&&(this.y=f,this.lag=0,this.lagV=0,this.vy=0);let g=Math.max(1,Math.ceil(t/.008)),x=t/g,m=this.b.w,p=t>0?(f-this.y)/t:0,_=ji(p-(this.vy||0),-3.2,3.2)/g;for(let M=0;M<g;M++)this.lagV+=(-m*m*this.lag-2*this.b.z*m*this.lagV)*x-_,this.lag+=this.lagV*x;this.vy=p,this.y=f;let y=.14*Math.tanh(this.lag/.14)*l;this.e=y;let v=qe().set(0,0,1).applyQuaternion(a),b=qe().set(1,0,0).applyQuaternion(a),S=qe().set(0,1,0),E=(M,w,P=0)=>On().setFromAxisAngle(S,P).multiply(On().setFromAxisAngle(v,-w)).multiply(On().setFromAxisAngle(b,M));if(Math.abs(c)+Math.abs(h)+Math.abs(u)+Math.abs(y)<1e-5)return this.now=null,!1;let A=e.root.position;d.sub(A).applyQuaternion(E(c*.55,h*.75)).add(A),n.Hips.position.copy(n.Hips.parent.worldToLocal(d)),this.turn(n.Hips,E(c*.55,h*.75,u*.1)),this.turn(n.Spine,E(c*.25-y*i.bounce.spine*.5,h*.15,u*i.lead.chest*.5)),this.turn(n.Chest,E(c*.2-y*i.bounce.spine*.5,h*.1,u*i.lead.chest*.5)),this.turn(n.Neck,E(-c*.35-y*i.bounce.head*.4,-h*.4)),this.turn(n.Head,E(-c*.35-y*i.bounce.head*.6,-h*.4)),this.head=u*i.lead.head;for(let[M,w]of[["L",1],["R",-1]]){let P=ji(y*i.bounce.arm+Math.abs(c)*.25,-.05,.22);this.turn(n["UpperArm_"+M],E(c*-.5,-w*P)),this.turn(n["LowerArm_"+M],E(-Math.abs(y)*i.bounce.elbow-Math.abs(c)*.4,0))}return!0}},bc=class{constructor(){this.reset(0)}reset(t){this.yaw=t,this.spin=0,this.sp=0,this.ac=0,this.err=0}update(t,e,n,i,s){let o=co,a=ji(this.sp/3.2,0,1),l=e===null?0:Uu(e-this.yaw);if(e!==null){let x=this.yaw,m=this.spin,p=s?o.turn.air:o.turn.walk+(o.turn.run-o.turn.walk)*a,_=am(x,m,x+l,p,t)[1];this.spin=ji(ji(_,m-o.turn.acc*t,m+o.turn.acc*t),-o.turn.max,o.turn.max),this.yaw=x+(m+this.spin)/2*t,l=Uu(e-this.yaw)}else this.spin*=Math.pow(.5,t/o.turn.stop),this.yaw+=this.spin*t;if(this.yaw=Uu(this.yaw),this.err=l,s){let x=Math.sin(this.yaw)*i.x+Math.cos(this.yaw)*i.z;i.x+=(Math.sin(this.yaw)*Math.max(x,n*.5)-i.x)*(1-Math.exp(-1.6*t))*(e===null?0:1),i.z+=(Math.cos(this.yaw)*Math.max(x,n*.5)-i.z)*(1-Math.exp(-1.6*t))*(e===null?0:1),this.sp=Math.max(0,x),this.ac=0;return}let c=n*ji((Math.cos(l)+.55)/1.35,.1,1),h=c>this.sp,u=o.speed,d=h?n>1.8?u.run:u.start:u.stop+(u.brake-u.stop)*a;[this.sp,this.ac]=am(this.sp,this.ac,c,d,t),this.sp=Math.max(0,this.sp);let f=2*_c/u.stop;this.rest=Math.max(0,2*this.sp/f+this.ac/f/f+this.sp/13);let g=1-Math.exp(-13*t);i.x+=(Math.sin(this.yaw)*this.sp-i.x)*g,i.z+=(Math.cos(this.yaw)*this.sp-i.z)*g,e===null&&this.sp<.01&&(i.x*=.7,i.z*=.7)}},Sc=class{constructor(t,e){this.ch=t,this.list=e.bones.filter(n=>/^Bust/.test(n.n)&&t.bones[n.n]).map(n=>{let i=t.bones[n.n];return{bone:i,len:Math.hypot(...n.t.map((s,o)=>s-n.h[o])),rest:i.quaternion.clone(),pos:i.position.clone(),g:qe(),g0:qe(),v0:qe(),x:qe(),v:qe()}})}goal(t,e){return t.bone.quaternion.copy(t.rest),t.bone.position.copy(t.pos),t.bone.updateMatrixWorld(!0),t.bone.localToWorld(e.set(0,t.len,0))}reset(){for(let t of this.list)this.goal(t,t.g),t.g0.copy(t.g),t.v0.set(0,0,0),t.x.set(0,0,0),t.v.set(0,0,0)}update(t){if(t<=0)return;let e=Bv[this.ch.wear?.id]||1,n=2*Math.PI*_s.freq*Math.sqrt(e),i=2*_s.zeta*Math.sqrt(e)*n,s=_s.limit/e,o=Math.max(1,Math.ceil(t/.004)),a=t/o,l=qe(),c=qe(),h=qe(),u=this.ch.root.getWorldQuaternion(On()),d=u.clone().invert();for(let f of this.list){this.goal(f,f.g),f.g.distanceTo(f.g0)>.6&&(f.g0.copy(f.g),f.v0.set(0,0,0),f.x.set(0,0,0),f.v.set(0,0,0));let g=c.copy(f.g).sub(f.g0).divideScalar(t),x=l.copy(g).sub(f.v0).clampLength(0,3.2).applyQuaternion(d).multiplyScalar(_s.gain/e/o);f.v0.copy(g),f.g0.copy(f.g),x.x*=.6,x.z*=.45;for(let S=0;S<o;S++){let E=f.x.lengthSq()/(s*s),A=n*n*(1+.6*E);f.v.sub(x),h.set(f.x.x*_s.side,f.x.y,f.x.z*_s.side).multiplyScalar(-A).addScaledVector(f.v,-i*(1+.4*E)),f.v.addScaledVector(h,a),f.x.addScaledVector(f.v,a)}let m=f.x.length(),p=m>1e-7?1.25*s*Math.tanh(m/(1.25*s))/m:1;if(h.copy(f.x).multiplyScalar(p).applyQuaternion(u),f.out=m*p,m<1e-6)continue;let _=f.bone.getWorldPosition(qe()),y=f.g.clone().sub(_).normalize(),v=f.g.clone().addScaledVector(h,_s.turn).sub(_).normalize(),b=On().setFromUnitVectors(y,v).multiply(f.bone.getWorldQuaternion(On()));f.bone.quaternion.copy(f.bone.parent.getWorldQuaternion(On()).invert().multiply(b)),f.bone.position.copy(f.bone.parent.worldToLocal(_.addScaledVector(h,1-_s.turn))),f.bone.updateMatrixWorld(!0)}}};var cm=qt.clamp,oE=qt.damp,Wv=qt.smoothstep,hm=r=>Math.atan2(Math.sin(r),Math.cos(r)),Ms={height:.44,front:.408,near:1.9,turn:.2,change:[9,16]},ho=class{constructor({ch:t,P:e,D:n,world:i}){Object.assign(this,{ch:t,P:e,D:n,world:i}),this.left={x:0,z:0},this.reset()}reset(){this.state=null,this.seat=null,this.t=0,this.ch.chair=null,this.ch.seatTop=void 0}get busy(){return this.state!==null}loops(t){let e=this.ch.wear,n=e?.now&&(e.now.h.kneel||/^(bikini|pareo)$/.test(e.id)),i=n?t.loops.filter(s=>s!=="ChairLean"):t.loops;return i.length?i:["Chair"]}foot(t){return{x:t.x+Math.sin(t.yaw)*Ms.front,z:t.z+Math.cos(t.yaw)*Ms.front}}near(){let t=this.P.pos,e=null,n=Ms.near;for(let i of this.world().seats||[]){let s=Math.hypot(i.x-t.x,i.z-t.z)-(i.w||.4)*.3;s<n&&(n=s,e=i)}return e}use(t=this.near()){return!t||this.busy?!1:(this.seat=t,this.state="walk",this.t=0,this.side=null,!0)}way(){let t=this.seat,e=this.P.pos,n=this.foot(t),i=e.x-t.x,s=e.z-t.z,o=Math.cos(t.yaw),a=Math.sin(t.yaw),l=i*o-s*a,c=i*a+s*o,h=(d,f)=>({x:t.x+d*o+f*a,z:t.z-d*a+f*o});if(c>.3||Math.abs(l)<.1&&c>.2)return{...n,last:!0};this.side||=l>=0?1:-1;let u=this.side*((t.w||.4)/2+.5);return Math.abs(l)<(t.w||.4)/2+.36?h(u,Math.min(c,-.1)-.02):h(u*.96,.52)}update(t,e){let{ch:n,P:i,D:s,seat:o,state:a}=this;if(!a)return!1;if(this.t+=t,a==="walk"){if(e.go||this.t>9)return this.reset(),!1;let c=this.way(),h=Math.hypot(c.x-i.pos.x,c.z-i.pos.z);return c.last&&h<.42?(this.state="align",this.t=0,this.v={x:i.vel.x,z:i.vel.z},this.wy=0,this.align(t)):(e.auto={dir:Math.atan2(c.x-i.pos.x,c.z-i.pos.z),top:c.last?cm(h*2.4,.45,1.42):1.3},!1)}if(a==="align")return e.go&&this.t>.1?(s.reset(i.yaw),this.reset(),!1):this.align(t);i.vel.set(0,0,0);let l=n.cur;if(!/^Chair/.test(l||""))return this.reset(),s.reset(i.yaw),!1;if(a==="sit"){if(e.go||e.jump)return n.rise(1.45),this.state="up",!0;if(l!=="ChairDown"){this.wait=(this.wait??11)-t;let c=this.loops(o);if(this.wait<0&&c.length>1){let h=c.indexOf(l);n.play(c[(h+1)%c.length],.55),this.wait=Ms.change[0]+(Ms.change[1]-Ms.change[0])*Math.random()}}}return!0}align(t){let{ch:e,P:n,D:i,seat:s}=this,o=this.foot(s),a=2*Math.LN2/Ms.turn,l=Math.exp(-a*t),c=(f,g,x)=>{let m=f-x,p=g+m*a;return[l*(m+p*t)+x,l*(g-p*a*t)]};[n.pos.x,this.v.x]=c(n.pos.x,this.v.x,o.x),[n.pos.z,this.v.z]=c(n.pos.z,this.v.z,o.z);let h=hm(n.yaw-s.yaw),[u,d]=c(h,cm(this.wy,-7,7),0);if(this.wy=d,n.yaw=hm(s.yaw+u),n.vel.set(0,0,0),e.speed=Math.hypot(this.v.x,this.v.z),this.left={x:o.x-n.pos.x,z:o.z-n.pos.z},Math.abs(u)<.05&&Math.hypot(n.pos.x-o.x,n.pos.z-o.z)<.015&&this.t>.3){n.pos.x=o.x,n.pos.z=o.z,n.yaw=s.yaw,i.reset(n.yaw),this.state="sit",this.wait=7;let f=this.world(),g=f.height(o.x,o.z),x=s.y??f.height(s.x,s.z)+s.h;e.chair={top:x,seat:s,loop:this.loops(s)[0],box:{x:s.x,z:s.z,s:Math.sin(s.yaw),c:Math.cos(s.yaw),w:(s.w||.4)/2+.05,d:s.d??.21,top:x}},e.seatTop=x,e.emote="Sit",e.sit(),this.onsit?.(s)}return!0}static drop(t){let e=t.chair;if(!e||!/^Chair/.test(t.cur||""))return 0;let n=e.top-t.root.position.y-Ms.height;if(t.cur!=="ChairDown")return n;let i=t.act.ChairDown;return n*Wv(i.time/i.getClip().duration,.22,.7)}};var Ke=()=>new D,ln=()=>new jt,ha=new D(0,1,0),Ou=new jt,bs=qt.damp,Ei=qt.clamp,wc=Math.PI/180,um=32*wc,qv=36*wc,Xv=115.19*wc,Yv=[.006,-.106],ku=[.092,-.048],Kv=[.03,.062],Zv={early:.3,soft:26,slack:.018,even:1},Ec=class{constructor(t){this.ch=t,this.o=Zv,this.on=this.stand=1,this.tilt=0,this.kn=0,this.drop=0,this.reach=0,this.stride=1,this.pace=1,this.n=Ke().set(0,1,0),this.legs=["L","R"].map(e=>({up:t.bones["UpperLeg_"+e],half:t.bones["LegHalf_"+e],low:t.bones["LowerLeg_"+e],foot:t.bones["Foot_"+e],toe:t.bones["Toe_"+e],H:Ke(),K:Ke(),A:Ke(),T:Ke(),q:ln()})),this.flat={height:()=>0,sole:()=>0}}normal(t,e,n,i,s=.06){i.set(t.height(e-s,n)-t.height(e+s,n),2*s,t.height(e,n-s)-t.height(e,n+s)).normalize();let o=Math.acos(Ei(i.y,-1,1));return o>um&&i.lerp(ha,1-um/o).normalize(),i}raise(t){let e=this.ch.wear?.lift||0;return e?((this.up?.G!==t||this.up.h!==e)&&(this.up={G:t,h:e,height:(n,i)=>t.height(n,i)+e,sole:(n,i)=>t.sole(n,i)+e}),this.up):t}turn(t,e){let n=t.getWorldQuaternion(ln()),i=t.parent.getWorldQuaternion(ln()).invert();t.quaternion.copy(i.multiply(e.clone().multiply(n)))}update(t,{ground:e,lie:n,kneel:i}){let s=this.ch,o=this.raise(e||this.flat),a=s.root.position,l=s.wear?.stride??1,c=o.height(a.x,a.z),h=a.y-c;s.air=h,this.stand=bs(this.stand,n?0:1,14,t),this.on=this.stand*(1-qt.smoothstep(h,.06,.42)),this.tilt=bs(this.tilt,n?1:0,8,t);let u=this.normal(o,a.x,a.z,this.n,.3),d=u.clone().applyQuaternion(s.root.quaternion.clone().invert());s.model.quaternion.copy(Ou).slerp(ln().setFromUnitVectors(ha,d),this.tilt),s.model.position.y=this.tilt*((o.sole(a.x-.3,a.z)+o.sole(a.x+.3,a.z)+o.sole(a.x,a.z-.3)+o.sole(a.x,a.z+.3))/4-c);let f=this.tilt*(s.wear?.lift||0);if(s.model.position.y-=f,s.root.updateMatrixWorld(!0),this.kn=bs(this.kn,i?1:0,8,t),this.kn>.02){let I=0,G=a.y+s.model.position.y,z=Ke();for(let Z of this.legs)I=Math.min(I,Z.low.getWorldPosition(z).y-G-.055,Z.foot.getWorldPosition(z).y-G-.038,Z.toe.getWorldPosition(z).y-G-.02);I<0&&(s.model.position.y-=I*this.kn,s.root.updateMatrixWorld(!0))}let g=Ke().set(0,0,1).applyQuaternion(s.root.quaternion),x=Ke().crossVectors(ha,g),m=Math.abs(Math.atan2(-(u.x*g.x+u.z*g.z),u.y))/wc;if(this.stride=bs(this.stride,Ei(1-.018*(m-3),.5,1)*l,5,t),this.pace=Ei(1-.012*(m-5),.65,1)*l,i||this.on<.002&&!n){this.drop=0,s.body.apply(t);for(let I of this.legs)I.last=null;return}let p=s.go,_=p?.air&&p.fall<.16?1-p.fall/.16:0;this.reach=_>this.reach?_:bs(this.reach,_,s.speed>.5?14:7,t),this.even=bs(this.even||0,s.speed<.3?qt.smoothstep(m,12,30)*this.o.even:0,5,t);let y=1-this.stride*(1-this.even),v=0,b=1e9,S=s.root.quaternion.clone().multiply(s.model.quaternion).multiply(s.root.quaternion.clone().invert()),E=S.clone().invert(),A=ha.clone().applyQuaternion(S),M=I=>a.y+s.model.position.y+f-(A.x*(I.x-a.x)+A.z*(I.z-a.z))/A.y,w=I=>{let G=Ke().set(0,1,0).applyQuaternion(E.clone().multiply(I.fw).multiply(this.rest(I)));return Math.atan2(G.dot(g),G.y)};for(let I of this.legs){I.up.getWorldPosition(I.H),I.low.getWorldPosition(I.K),I.foot.getWorldPosition(I.A),I.fw=I.foot.getWorldQuaternion(ln());let G=w(I),z=G<0?Yv:Kv,Z=ku[0]-z[0],et=ku[1]-z[1],ht=I.A.clone().sub(a).dot(g)-(Z*Math.sin(G)+et*Math.cos(G))+et,Dt=I.A.y-M(I.A)-(z[0]+Z*Math.cos(G)-et*Math.sin(G));I.lift=h+Math.max(Dt,0),I.A0=I.A.clone(),I.A.addScaledVector(g,-(ht-ku[1])*y*this.on),I.h0=Dt}this.footwork(t,n,x);let P=Math.min(this.legs[0].h0,this.legs[1].h0);for(let I of this.legs){let G=I.h0,z=Ke().set(I.A.x,a.y,I.A.z),Z=this.normal(o,I.A.x,I.A.z,Ke());I.q.copy(Ou).slerp(ln().setFromUnitVectors(ha,Z),this.on),I.T.copy(I.A).sub(z).applyQuaternion(I.q).add(z),I.T.y+=(o.sole(I.A.x,I.A.z)-c)*this.on+Math.max(-G,0)-Math.max(G,0)*this.reach*Ei(1-(G-P-.14)/.1,0,1),I.a=I.H.distanceTo(I.K),I.b=I.K.distanceTo(I.A0),I.toA=I.toe.getWorldPosition(Ke()).sub(I.A0).applyQuaternion(I.q),I.far=Math.max((I.a+I.b)*.9985,I.H.distanceTo(I.A0)),v+=(I.T.y-I.A.y-Math.max(-G,0))/2,b=Math.min(b,I.T.y+Math.sqrt(Math.max(I.far*I.far-(I.T.x-I.H.x)**2-(I.T.z-I.H.z)**2,.01))-I.H.y+I.lift*(1-this.o.early))}let R=Math.min(v,b);if(s.chair&&/^Chair/.test(s.cur||""))this.drop=ho.drop(s);else{let I=bs(this.drop,R,R<this.drop?16:h>.01?12:s.speed>.3?1.6:6,t);this.drop=Math.min(I,Math.max(b,Math.min(bs(this.drop,b,this.o.soft,t),b+this.o.slack)))}let N=s.bones.Hips,F=N.getWorldPosition(Ke());F.y+=this.drop,N.position.copy(N.parent.worldToLocal(F)),N.updateMatrixWorld(!0);for(let I of this.legs)I.foot.getWorldPosition(I.A0);s.body.apply(t);let O=Ke();for(let I of this.legs){let G=I.up.getWorldPosition(I.H),z=I.low.getWorldPosition(I.K);O.copy(I.A0);let Z=I.foot.getWorldPosition(I.A0);I.T.addScaledVector(O.subVectors(Z,O),1-this.on),I.heel=0;let et=I.T.clone(),ht=I.toA.clone().add(et),Dt=I.toA.clone().normalize(),ne=this.solve(I,G,z,Z);for(let tt=0;tt<4;tt++){let xt=this.dorsi(ne,Dt.clone().applyAxisAngle(x,I.heel))-qv;if(xt<.004&&I.heel<.004)break;I.heel=Ei(I.heel+xt*.75,0,1),I.T.copy(et).sub(ht).applyAxisAngle(x,I.heel).add(ht),ne=this.solve(I,G,z,Z)}I.heel*=this.on;let{qu:ue,ql:$t}=ne,$=I.low.getWorldQuaternion(ln());this.turn(I.half,Ou.clone().slerp(ue,.5)),this.turn(I.up,ue),I.up.updateMatrixWorld(!0),I.low.quaternion.copy(I.up.getWorldQuaternion(ln()).invert().multiply($t.clone().multiply($))),I.low.updateMatrixWorld(!0),I.foot.quaternion.copy(I.low.getWorldQuaternion(ln()).invert().multiply(ln().setFromAxisAngle(x,I.heel).multiply(I.q).multiply(I.fw))),I.foot.updateMatrixWorld(!0),I.heel>1e-4&&this.turn(I.toe,ln().setFromAxisAngle(x,-I.heel)),I.up.updateMatrixWorld(!0)}}footwork(t,e,n){let i=this.ch,s=co.step,o=i.go,a=i.cur,l=a==="Land"?i.act.Land.time:9,c=o&&!o.moving&&!o.air&&!e&&i.speed<1.15&&this.on>.97&&(!a||["Wave","Cheer","Bow","Think","Stretch","Land","Sign","Coin","Snap","ChairDown"].includes(a)),h=Ke(),u=Ke(),d=[0,0];c&&this.legs.forEach((f,g)=>{f.plant||=(f.last||f.A).clone(),d[g]=Math.hypot(f.A.x+o.rest.x-f.plant.x,f.A.z+o.rest.z-f.plant.z)}),this.legs.forEach((f,g)=>{let x=this.legs[1-g];if(f.off||=Ke(),f.up2=0,c){let m=f.h0>.03&&i.speed>.25&&!(f.s>=0),p=y=>y*y*y*(y*(6*y-15)+10),_=l<.34?.3:s.far;if(!(f.s>=0)&&d[g]>_&&!(x.s>=0&&x.s<.7)&&(m||d[g]>=d[1-g]||x.s>=.7)&&(f.s=0,f.from=f.plant.clone(),f.high=Ei(d[g]/.14,.7,1.25),m)){f.s=.3,f.high=0;let y=p(.3);f.from.sub(h.copy(f.A).add(o.rest).multiplyScalar(y)).divideScalar(1-y)}if(f.s>=0){f.s+=t/s.sec;let y=Ei(f.s,0,1),v=p(y);f.plant.lerpVectors(f.from,h.copy(f.A).add(o.rest),v),f.up2=f.high*s.lift*Math.sin(Math.PI*y)**1.2,f.fw.premultiply(ln().setFromAxisAngle(n,.55*f.high*Math.sin(Math.PI*y)*(1-y))),y>=1&&(f.s=-1)}f.off.set(f.plant.x-f.A.x,0,f.plant.z-f.A.z)}else if(i.pin==="LR"[g]){let m=f.toe.getWorldPosition(Ke()).sub(f.A0).add(f.A);f.hold||=m.clone().add(f.off),f.off.set(f.hold.x-m.x,0,f.hold.z-m.z),f.plant=null,f.s=-1}else f.plant=null,f.s=-1,f.off.multiplyScalar(Math.pow(.5,t/(/^Chair/.test(a||"")?.2:.05)));i.pin!=="LR"[g]&&(f.hold=null),f.A.x+=f.off.x,f.A.z+=f.off.z,f.A.y+=f.up2,f.last=u.copy(f.A).clone()})}dorsi({shin:t},e){return Xv-Math.acos(Ei(-t.dot(e),-1,1))}rest(t){return t.r0||=ln().setFromRotationMatrix(new mt().extractRotation(this.inv(t.foot)))}inv(t){let e=this.ch.skins[0].skeleton;return e.boneInverses[e.bones.indexOf(t)]}solve(t,e,n,i){let s=Ei(e.distanceTo(t.T),Math.abs(t.a-t.b)+.02,t.a+t.b-1e-5),o=t.T.clone().sub(e).normalize(),a=ln().setFromUnitVectors(i.clone().sub(e).normalize(),o),l=n.clone().sub(e).applyQuaternion(a),c=l.clone().addScaledVector(o,-l.dot(o));c.lengthSq()<1e-7&&c.set(0,0,1).applyQuaternion(this.ch.root.quaternion),c.normalize();let h=Ei((t.a*t.a+s*s-t.b*t.b)/(2*t.a*s),-1,1),u=o.clone().multiplyScalar(t.a*h).addScaledVector(c,t.a*Math.sqrt(1-h*h)),d=ln().setFromUnitVectors(l.normalize(),u.clone().normalize()).multiply(a),f=i.clone().sub(n).applyQuaternion(d).normalize(),g=t.T.clone().sub(e).sub(u).normalize();return{qu:d,ql:ln().setFromUnitVectors(f,g).multiply(d),shin:g}}};function Ss(r,t=!1){let e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new de,c=0;for(let h=0;h<r.length;++h){let u=r[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<r.length;++d){let f=r[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=r[d].attributes.position.count}l.setIndex(u)}for(let h in s){let u=fm(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let g=fm(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function fm(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let o=new t(s),a=new Ct(o,e,n),l=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function Bu(r,t){if(t===hu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===io||t===la){let e=r.getIndex();if(e===null){let o=[],a=r.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);r.setIndex(o),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=e.count-2,i=[];if(t===io)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}var Tc=class extends Mi{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Xu(e)}),this.register(function(e){return new Yu(e)}),this.register(function(e){return new nf(e)}),this.register(function(e){return new sf(e)}),this.register(function(e){return new rf(e)}),this.register(function(e){return new Zu(e)}),this.register(function(e){return new $u(e)}),this.register(function(e){return new ju(e)}),this.register(function(e){return new Ju(e)}),this.register(function(e){return new qu(e)}),this.register(function(e){return new Qu(e)}),this.register(function(e){return new Ku(e)}),this.register(function(e){return new ef(e)}),this.register(function(e){return new tf(e)}),this.register(function(e){return new Gu(e)}),this.register(function(e){return new of(e)}),this.register(function(e){return new af(e)})}load(t,e,n,i){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ki.extractUrlBase(t);o=Ki.resolveURL(c,this.path)}else o=Ki.extractUrlBase(t);this.manager.itemStart(t);let a=function(c){i?i(c):console.error(c),s.manager.itemError(t),s.manager.itemEnd(t)},l=new jr(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{s.parse(c,o,function(h){e(h),s.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s,o={},a={},l=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===xm){try{o[se.KHR_BINARY_GLTF]=new lf(t)}catch(u){i&&i(u);return}s=JSON.parse(o[se.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new mf(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case se.KHR_MATERIALS_UNLIT:o[u]=new Wu;break;case se.KHR_DRACO_MESH_COMPRESSION:o[u]=new cf(s,this.dracoLoader);break;case se.KHR_TEXTURE_TRANSFORM:o[u]=new hf;break;case se.KHR_MESH_QUANTIZATION:o[u]=new uf;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){let n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}};function $v(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}var se={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Gu=class{constructor(t){this.parser=t,this.name=se.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){let s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,i=e.cache.get(n);if(i)return i;let s=e.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t],c,h=new nt(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],tn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new nr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new tr(h),c.distance=u;break;case"spot":c=new Jo(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),wi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,s=n.json.nodes[t],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}},Wu=class{constructor(){this.name=se.KHR_MATERIALS_UNLIT}getMaterialType(){return Ve}extendParams(t,e,n){let i=[];t.color=new nt(1,1,1),t.opacity=1;let s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],tn),t.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,Ie))}return Promise.all(i)}},qu=class{constructor(t){this.parser=t,this.name=se.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(e.emissiveIntensity=s),Promise.resolve()}},Xu=class{constructor(t){this.parser=t,this.name=se.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Nt(a,a)}return Promise.all(s)}},Yu=class{constructor(t){this.parser=t,this.name=se.KHR_MATERIALS_DISPERSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Mn}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return e.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Ku=class{constructor(t){this.parser=t,this.name=se.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},Zu=class{constructor(t){this.parser=t,this.name=se.KHR_MATERIALS_SHEEN}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];e.sheenColor=new nt(0,0,0),e.sheenRoughness=0,e.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],tn)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,Ie)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},$u=class{constructor(t){this.parser=t,this.name=se.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},ju=class{constructor(t){this.parser=t,this.name=se.KHR_MATERIALS_VOLUME}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return e.attenuationColor=new nt().setRGB(a[0],a[1],a[2],tn),Promise.all(s)}},Ju=class{constructor(t){this.parser=t,this.name=se.KHR_MATERIALS_IOR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Mn}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return e.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Qu=class{constructor(t){this.parser=t,this.name=se.KHR_MATERIALS_SPECULAR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return e.specularColor=new nt().setRGB(a[0],a[1],a[2],tn),o.specularColorTexture!==void 0&&s.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,Ie)),Promise.all(s)}},tf=class{constructor(t){this.parser=t,this.name=se.EXT_MATERIALS_BUMP}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(s)}},ef=class{constructor(t){this.parser=t,this.name=se.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Mn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},nf=class{constructor(t){this.parser=t,this.name=se.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,o)}},sf=class{constructor(t){this.parser=t,this.name=se.EXT_TEXTURE_WEBP}loadTexture(t){let e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;let o=s.extensions[e],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}},rf=class{constructor(t){this.parser=t,this.name=se.EXT_TEXTURE_AVIF}loadTexture(t){let e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;let o=s.extensions[e],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}},of=class{constructor(t){this.name=se.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},af=class{constructor(t){this.name=se.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=e.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Kn.TRIANGLES&&c.mode!==Kn.TRIANGLE_STRIP&&c.mode!==Kn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let g of u){let x=new mt,m=new D,p=new jt,_=new D(1,1,1),y=new ri(g.geometry,g.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&_.fromBufferAttribute(l.SCALE,v),y.setMatrixAt(v,x.compose(m,p,_));for(let v in l)if(v==="_COLOR_0"){let b=l[v];y.instanceColor=new gi(b.array,b.itemSize,b.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,l[v]);Ae.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},xm="glTF",ua=12,dm={JSON:1313821514,BIN:5130562},lf=class{constructor(t){this.name=se.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,ua),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==xm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-ua,s=new DataView(t,ua),o=0;for(;o<i;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===dm.JSON){let c=new Uint8Array(t,ua+o,a);this.content=n.decode(c)}else if(l===dm.BIN){let c=ua+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},cf=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=se.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=df[h]||h.toLowerCase();a[u]=o[h]}for(let h in t.attributes){let u=df[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[t.attributes[h]],f=uo[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return e.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let g in f.attributes){let x=f.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}u(f)},a,c,tn,d)})})}},hf=class{constructor(){this.name=se.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}},uf=class{constructor(){this.name=se.KHR_MESH_QUANTIZATION}},Ac=class extends Wi{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[s+o];return e}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-e,u=(n-e)/h,d=u*u,f=d*u,g=t*c,x=g-c,m=-2*f+3*d,p=f-d,_=1-m,y=p-d+u;for(let v=0;v!==a;v++){let b=o[x+v+a],S=o[x+v+l]*h,E=o[g+v+a],A=o[g+v]*h;s[v]=_*b+y*S+m*E+p*A}return s}},jv=new jt,ff=class extends Ac{interpolate_(t,e,n,i){let s=super.interpolate_(t,e,n,i);return jv.fromArray(s).normalize().toArray(s),s}},Kn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},uo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},pm={9728:Qe,9729:ze,9984:Cl,9985:Jr,9986:rr,9987:ai},mm={33071:di,33648:Br,10497:xn},zu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},df={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Es={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Jv={CUBICSPLINE:void 0,LINEAR:Gs,STEP:Vs},Hu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Qv(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new js({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ln})),r.DefaultMaterial}function fr(r,t,e){for(let n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function wi(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function t1(r,t,e){let n=!1,i=!1,s=!1;for(let c=0,h=t.length;c<h;c++){let u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){let u=t[c];if(n){let d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):r.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(d)}if(s){let d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function e1(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function n1(r){let t,e=r.extensions&&r.extensions[se.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Vu(e.attributes):t=r.indices+":"+Vu(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+Vu(r.targets[n]);return t}function Vu(r){let t="",e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function pf(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function i1(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var s1=new mt,mf=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new $v,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new Yi(this.options.manager):this.textureLoader=new ta(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new jr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return fr(s,a,i),wi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){let o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,s=t.length;i<s;i++){let o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let i=n.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())s(h,a.children[c])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let i=t(e[n]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let i=0;i<e.length;i++){let s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){let n=t+":"+e,i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[se.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(Ki.resolveURL(e.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){let e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let o=zu[i.type],a=uo[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Ct(c,o,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=zu[i.type],c=uo[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,m;if(f&&f!==u){let p=Math.floor(d/f),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,y=e.cache.get(_);y||(x=new c(a,p*f,i.count*f/h),y=new qr(x,f/h),e.cache.add(_,y)),m=new Xr(y,l,d%f/h,g)}else a===null?x=new c(i.count*l):x=new c(a,d,i.count*l),m=new Ct(x,l,g);if(i.sparse!==void 0){let p=zu.SCALAR,_=uo[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,b=new _(o[1],y,i.sparse.count*p),S=new c(o[2],v,i.sparse.count*l);a!==null&&(m=new Ct(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let E=0,A=b.length;E<A;E++){let M=b[E];if(m.setX(M,S[E*l]),l>=2&&m.setY(M,S[E*l+1]),l>=3&&m.setZ(M,S[E*l+2]),l>=4&&m.setW(M,S[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(t){let e=this.json,n=this.options,s=e.textures[t].source,o=e.images[s],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,s,a)}loadTextureImage(t,e,n){let i=this,s=this.json,o=s.textures[t],a=s.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(s.samplers||{})[o.sampler]||{};return h.magFilter=pm[d.magFilter]||ze,h.minFilter=pm[d.minFilter]||ai,h.wrapS=mm[d.wrapS]||xn,h.wrapT=mm[d.wrapT]||xn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Qe&&h.minFilter!==ze,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){let n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let o=i.images[t],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;e.isImageBitmapLoader===!0&&(g=function(x){let m=new He(x);m.needsUpdate=!0,d(m)}),e.load(Ki.resolveURL(u,s.path),g,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),wi(u,o),u.userData.mimeType=o.mimeType||i1(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[se.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[se.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[se.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ps,dn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ks,dn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return js}loadMaterial(t){let e=this,n=this.json,i=this.extensions,s=n.materials[t],o,a={},l=s.extensions||{},c=[];if(l[se.KHR_MATERIALS_UNLIT]){let u=i[se.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,s,e))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new nt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],tn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,Ie)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}s.doubleSided===!0&&(a.side=Te);let h=s.alphaMode||Hu.OPAQUE;if(h===Hu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Hu.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Ve&&(c.push(e.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Nt(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==Ve&&(c.push(e.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Ve){let u=s.emissiveFactor;a.emissive=new nt().setRGB(u[0],u[1],u[2],tn)}return s.emissiveTexture!==void 0&&o!==Ve&&c.push(e.assignTexture(a,"emissiveMap",s.emissiveTexture,Ie)),Promise.all(c).then(function(){let u=new o(a);return s.name&&(u.name=s.name),wi(u,s),e.associations.set(u,{materials:t}),s.extensions&&fr(i,u,s),u})}createUniqueName(t){let e=Me.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[se.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return gm(l,a,e)})}let o=[];for(let a=0,l=t.length;a<l;a++){let c=t[a],h=n1(c),u=i[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[se.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=gm(new de,c,e),i[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,i=this.extensions,s=n.meshes[t],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?Qv(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let x=h[f],m=o[f],p,_=c[f];if(m.mode===Kn.TRIANGLES||m.mode===Kn.TRIANGLE_STRIP||m.mode===Kn.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new Hi(x,_):new ce(x,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Kn.TRIANGLE_STRIP?p.geometry=Bu(p.geometry,la):m.mode===Kn.TRIANGLE_FAN&&(p.geometry=Bu(p.geometry,io));else if(m.mode===Kn.LINES)p=new Zr(x,_);else if(m.mode===Kn.LINE_STRIP)p=new Zs(x,_);else if(m.mode===Kn.LINE_LOOP)p=new Go(x,_);else if(m.mode===Kn.POINTS)p=new Xn(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&e1(p,s),p.name=e.createUniqueName(s.name||"mesh_"+t),wi(p,s),m.extensions&&fr(i,p,m),e.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return s.extensions&&fr(i,u[0],s),u[0];let d=new Ue;s.extensions&&fr(i,d,s),e.associations.set(d,{meshes:t});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(t){let e,n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Be(qt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new er(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),wi(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new mt;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new ds(a,l)})}loadAnimation(t){let e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],g=i.samplers[f.sampler],x=f.target,m=x.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,_=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",_)),c.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let y=0,v=d.length;y<v;y++){let b=d[y],S=f[y],E=g[y],A=x[y],M=m[y];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let w=n._createAnimationTracks(b,S,E,A,M);if(w)for(let P=0;P<w.length;P++)p.push(w[P])}let _=new Js(s,void 0,p);return wi(_,i),_})}createNodeMesh(t){let e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){let e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,s1)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let s=e.nodes[t],o=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(s.isBone===!0?h=new Yr:c.length>1?h=new Ue:c.length===1?h=c[0]:h=new Ae,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=o),wi(h,s),s.extensions&&fr(n,h,s),s.matrix!==void 0){let u=new mt;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],i=this,s=new Ue;n.name&&(s.name=i.createUniqueName(n.name)),wi(s,n),n.extensions&&fr(e,s,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);let c=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof dn||d instanceof He)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(s),s})}_createAnimationTracks(t,e,n,i,s){let o=[],a=t.name?t.name:t.uuid,l=[];Es[s.path]===Es.weights?t.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(Es[s.path]){case Es.weights:c=yi;break;case Es.rotation:c=_i;break;case Es.translation:case Es.scale:c=vi;break;default:switch(n.itemSize){case 1:c=yi;break;case 2:case 3:default:c=vi;break}break}let h=i.interpolation!==void 0?Jv[i.interpolation]:Gs,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let g=new c(l[d]+"."+Es[s.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=pf(e.constructor),i=new Float32Array(e.length);for(let s=0,o=e.length;s<o;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let i=this instanceof _i?ff:Ac;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function r1(r,t,e){let n=t.attributes,i=new Dn;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),a.normalized){let h=pf(uo[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=t.targets;if(s!==void 0){let a=new D,l=new D;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let d=e.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let x=pf(uo[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;let o=new _n;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function gm(r,t,e){let n=t.attributes,i=[];function s(o,a){return e.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(let o in n){let a=df[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(t.indices!==void 0&&!r.index){let o=e.getDependency("accessor",t.indices).then(function(a){r.setIndex(a)});i.push(o)}return le.workingColorSpace!==tn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${le.workingColorSpace}" not supported.`),wi(r,t),r1(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?t1(r,t.targets,e):r})}var o1={cols:44,row:.046,rate:480,least:240,budget:4,gravity:9.8,shear:2e-5,bend:6e-4,press:2e-4,shape:14,damp:1.1,air:5,skim:.5,follow:.45,skin:.007,rub:.05,pinch:.9,shin:.004,palm:.02,floor:.01,grip:.2,self:.012,sit:.7,pin:.65,lap:4,step:.85,cone:.62,keep:[.8,1.1,5],pop:.0025,still:[.1,.002,.01],rest:14,taut:1.12,stretch:1.015,speed:9},hn=(r,t,e)=>Math.min(e,Math.max(t,r)),cn=Math.PI*2,xf=-.01,en=(r,t,e)=>{let n=hn((e-r)/(t-r),0,1);return n*n*(3-2*n)},Ji=(r,t)=>{let e=Math.atan2(r,t-xf);return e<0?e+cn:e},ym=["UpperLeg_L","UpperLeg_R","LowerLeg_L","LowerLeg_R","Hips","Foot_L","Foot_R"],a1=[[.086,.046,-.078],[.082,.036,.105],.046];function Rc(r,t){let e=s=>({y0:s.z[0]/1e3,y1:s.z[1]/1e3,n:s.t.length-1,t:Float64Array.from(s.t.flatMap(([o,a,l,c])=>[o/1e3,-a/1e3,l/1e3,c/1e3]))}),n=e(r.UpperLeg),i=e(r.LowerLeg);return[n,n,i,i,t]}function Cc(r,t){let e=r.attributes.position.array,n=r.attributes.skinIndex.array,i=r.attributes.skinWeight.array,s=.84,o=1.02,a=9,l=new Float64Array((a+1)*4),c=t.map(d=>/^(Hips|Spine|UpperLeg)/.test(d)),h=Array.from({length:a+1},()=>[0,9,-9]),u=yf(i);for(let d=0;d<e.length/3;d++){let f=e[d*3+1];if(f<s-.02||f>o+.02)continue;let g=0;for(let m=0;m<4;m++)c[n[d*4+m]]&&(g+=i[d*4+m]*u);if(g<.5)continue;let x=h[hn(Math.round((f-s)/(o-s)*a),0,a)];x[0]=Math.max(x[0],Math.abs(e[d*3])),x[1]=Math.min(x[1],e[d*3+2]),x[2]=Math.max(x[2],e[d*3+2])}return h.forEach((d,f)=>{d[1]>d[2]&&f&&(h[f]=h[f-1].slice())}),h.forEach((d,f)=>l.set([0,(d[1]+d[2])/2,d[0],(d[2]-d[1])/2],f*4)),{y0:s,y1:o,n:a,t:l}}var yf=r=>r instanceof Uint8Array?1/255:r instanceof Uint16Array?1/65535:1,dr=class{constructor(t,e,n,i,s={}){this.o={...o1,...s},this.sec=n,this.get=i,this.floor=new D(0,-9,0),this.up=new D(0,1,0),this.wind=new D,this.ready=!1,this.ms=0,this.names=e,this.sk=e.map(o=>o.startsWith("Skirt")),this.grid(t),this.build(),this.threads(),this.margins(),this.base=e.length,this.attach(t,e)}pick(t){let e=t.attributes.skinIndex.array,n=t.attributes.skinWeight.array,i=yf(n),s=new Float32Array(e.length/4);for(let o=0;o<e.length;o++)this.sk[e[o]]&&(s[o>>2]+=n[o]*i);return s}topOf(t){return Math.min(.985,Math.max(...t.map(e=>e[1])))}grid(t){let e=this.o,n=[];for(let m of t){let p=m.attributes.position.array,_=this.pick(m),y=[];for(let v=0;v<_.length;v++)_[v]>.5&&y.push([Ji(p[v*3],p[v*3+2]),p[v*3+1],Math.hypot(p[v*3],p[v*3+2]-xf)]);y.length>n.length&&(n.length=0,n.push(...y))}let i=this.top=this.topOf(n),s=n.filter(m=>m[1]<i-.06).map(m=>m[0]).sort((m,p)=>m-p),o=0,a=0;for(let m=0;m<s.length;m++){let p=m?s[m]-s[m-1]:s[0]+cn-s[s.length-1];p>o&&(o=p,a=s[m])}let l=this.open=o>.062,c=this.C=l?Math.max(12,Math.round(e.cols*(cn-o)/cn)):e.cols;this.a0=l?a:0,this.da=l?(cn-o)/(c-1):cn/c;let h=120,u=new Float64Array(h).fill(9);for(let[m,p]of n){let _=Math.floor(m/cn*h)%h;u[_]=Math.min(u[_],p)}for(let m=0;m<h;m++)for(let p=0;p<h;p++)u[p]===9&&(u[p]=Math.min(u[(p+1)%h],u[(p+h-1)%h]));this.hem=Float64Array.from(u,(m,p)=>{let _=0;for(let y=-2;y<=2;y++)_+=u[(p+y+h)%h];return _/5}),this.low=Math.min(...this.hem);let d=this.R=hn(Math.round((i-this.low)/e.row),6,22)+1,f=this.N=c*d;this.rest=new Float64Array(f*3),this.inner=new Float64Array(f);let g=90,x=Array.from({length:g},()=>[]);for(let m of n)x[Math.floor(m[0]/cn*g)%g].push(m);for(let m=0;m<c;m++){let p=(this.a0+m*this.da)%cn,_=this.hemAt(p);for(let y=0;y<d;y++){let v=i+(_-i)*y/(d-1),b=0,S=0,E=9,A=9,M=.2,w=this.da*.55,P=e.row*.5,R=Math.ceil(w*2.5/cn*g),N=Math.floor(p/cn*g);for(let I=-R;I<=R;I++)for(let G of x[(N+I+g)%g]){let z=G[0]-p;z-=cn*Math.round(z/cn);let Z=(G[1]-v)/P;if(Math.abs(Z)>2.5)continue;let et=Math.exp(-.5*((z/w)**2+Z*Z));b+=et,S+=et*G[2],et>.3&&(E=Math.min(E,G[2]));let ht=Math.abs(z)+Math.abs(Z);ht<A&&(A=ht,M=G[2])}let F=b>1e-4?S/b:M,O=(m+y*c)*3;this.rest[O]=F*Math.sin(p),this.rest[O+1]=v,this.rest[O+2]=xf+F*Math.cos(p),this.inner[m+y*c]=E<9?Math.max(0,F-E):0}}for(let m of["p","q","v","g","g0","n"])this[m]=new Float64Array(f*3);this.touch=new Uint8Array(f),this.hold=new Float64Array(f).fill(1),this.calm=this.wide=this.loose=0,this.bent=[0,0],this.ease=[1,1],this.fold=[!1,!1],this.drag=[0,0,0],this.F=new Float64Array(f*9),this.F0=new Float64Array(f*9),this.frames(this.rest,this.F0)}build(){let{N:t}=this;this.bones=[],this.inverse=[];let e=this.F0,n=this.rest;for(let i=0;i<t;i++){let s=i*9,o=i*3,a=new mt().set(e[s],e[s+1],e[s+2],0,e[s+3],e[s+4],e[s+5],0,e[s+6],e[s+7],e[s+8],0,0,0,0,1);a.multiply(new mt().makeTranslation(-n[o],-n[o+1],-n[o+2])),this.inverse.push(a),this.bones.push({matrixWorld:new mt})}}hemAt(t){let e=this.hem.length,n=t/cn*e-.5,i=Math.floor(n),s=n-i;return this.hem[(i+e)%e]*(1-s)+this.hem[(i+1+e)%e]*s}threads(){let{C:t,R:e,rest:n,open:i,o:s}=this,o=[],a=(u,d,f)=>o.push([u,d,Math.hypot(n[u*3]-n[d*3],n[u*3+1]-n[d*3+1],n[u*3+2]-n[d*3+2]),f]),l=(u,d)=>(i?u:(u+t)%t)+d*t,c=i?t-1:t;for(let u=1;u<e;u++){for(let d=0;d<c;d++)a(l(d,u),l(d+1,u),0);for(let d=0;d<t;d++)a(l(d,u-1),l(d,u),0)}for(let u=1;u<e;u++)for(let d=0;d<c;d++)a(l(d,u-1),l(d+1,u),s.shear),a(l(d+1,u-1),l(d,u),s.shear);for(let u=1;u<e;u++)for(let d=0;d<c-(i?1:0);d++)a(l(d,u),l(d+2,u),s.bend);for(let u=2;u<e;u++)for(let d=0;d<t;d++)a(l(d,u-2),l(d,u),s.bend);this.M=o.length,this.ea=Int32Array.from(o,u=>u[0]),this.eb=Int32Array.from(o,u=>u[1]),this.el=Float64Array.from(o,u=>u[2]),this.ec=Float64Array.from(o,u=>u[3]),this.ew=Float64Array.from(o,u=>{let d=Math.abs(u[0]%t-u[1]%t);return Math.floor(u[0]/t)===Math.floor(u[1]/t)?1:d?.5:0}),this.mids=c*(e-1)+t*(e-1),this.lowr=Float64Array.from({length:this.N},(u,d)=>en(.75,.35,n[d*3+1]));let h=0;for(let u=0;u<c;u++){let d=(u+(e-1)*t)*3,f=l(u+1,e-1)*3;h+=Math.hypot(n[d]-n[f],n[d+2]-n[f+2])}this.girth=h,this.high=new Uint8Array(this.N+this.mids);for(let u=0;u<this.N;u++)this.high[u]=n[u*3+1]>.46?1:0;for(let u=0;u<this.mids;u++)this.high[this.N+u]=this.high[this.ea[u]]|this.high[this.eb[u]];this.side=new Float64Array((this.N+this.mids)*10),this.reach=new Float64Array(this.N);for(let u=t;u<this.N;u++){let d=u-t;this.reach[u]=this.reach[d]+Math.hypot(n[u*3]-n[d*3],n[u*3+1]-n[d*3+1],n[u*3+2]-n[d*3+2])}}margins(){let t=this.m=new Float64Array(this.N),e=this.gap0=new Float64Array(this.N),n=[0,0,0],i=Array(7).fill(new mt().elements);for(let o=0;o<this.N;o++){let a=0,l=.04;for(let c=0;c<9;c++){let h=(a+l)/2;n[0]=this.rest[o*3],n[1]=this.rest[o*3+1],n[2]=this.rest[o*3+2],this.body(n,0,h,i)?l=h:a=h}e[o]=a,t[o]=hn(Math.min(this.o.skin+this.inner[o],a-.001),.003,.03)}this.side.fill(0);let s=this.rest;for(let o=0;o<this.N+this.mids;o++){let a=o<this.N?o:this.ea[o-this.N],l=o<this.N?o:this.eb[o-this.N];for(let c=0;c<3;c++)n[c]=(s[a*3+c]+s[l*3+c])/2;this.body(n,0,0,i,o,31,!0)}this.side0=this.side.slice(),this.snag=new Uint8Array(this.C)}attach(t,e){let{C:n,R:i,open:s}=this;for(let o of t){let a=o.attributes.position.array,l=o.attributes.skinIndex.array,c=o.attributes.skinWeight.array,h=yf(c),u=this.pick(o),d=a.length/3,f=new Uint16Array(d*4),g=new Float32Array(d*4);for(let x=0;x<d;x++){let m=u[x],p=[];for(let y=0;y<4;y++){let v=c[x*4+y]*h;v&&!this.sk[l[x*4+y]]&&!(this.whole&&m>.5)&&p.push([l[x*4+y],v])}if(m>.002){let y=Ji(a[x*3],a[x*3+2]),v=a[x*3+1],b=this.hemAt(y),S=y-this.a0;S<0&&(S+=cn),S/=this.da,s&&S>n-1&&(S=S>(n-1+cn/this.da)/2?0:n-1);let E=hn((this.top-v)/Math.max(this.top-b,.02)*(i-1),0,i-1),A=Math.min(Math.floor(S),s?n-2:n-1),M=Math.min(Math.floor(E),i-2),w=S-A,P=E-M,R=s?A+1:(A+1)%n;for(let[N,F]of[[A+M*n,(1-w)*(1-P)],[R+M*n,w*(1-P)],[A+(M+1)*n,(1-w)*P],[R+(M+1)*n,w*P]])F>1e-4&&p.push([this.base+N,F*m])}p.sort((y,v)=>v[1]-y[1]),p.length>4&&(p.length=4);let _=p.reduce((y,v)=>y+v[1],0);p.forEach(([y,v],b)=>{f[x*4+b]=y,g[x*4+b]=v/_})}o.setAttribute("skinIndex",new Ct(f,4)),o.setAttribute("skinWeight",new Ct(g,4))}}frames(t,e){let{C:n,R:i,open:s}=this;for(let o=0;o<i;o++)for(let a=0;a<n;a++){let l=a+o*n,c=(s?Math.max(a-1,0):(a+n-1)%n)+o*n,h=(s?Math.min(a+1,n-1):(a+1)%n)+o*n,u=l-(o?n:0),d=l+(o<i-1?n:0),f=t[h*3]-t[c*3],g=t[h*3+1]-t[c*3+1],x=t[h*3+2]-t[c*3+2],m=t[d*3]-t[u*3],p=t[d*3+1]-t[u*3+1],_=t[d*3+2]-t[u*3+2],y=1/(Math.sqrt(m*m+p*p+_*_)||1);m*=y,p*=y,_*=y;let v=f*m+g*p+x*_;f-=m*v,g-=p*v,x-=_*v,y=1/(Math.sqrt(f*f+g*g+x*x)||1),f*=y,g*=y,x*=y;let b=l*9;e[b]=f,e[b+1]=g,e[b+2]=x,e[b+3]=m,e[b+4]=p,e[b+5]=_,e[b+6]=g*_-x*p,e[b+7]=x*m-f*_,e[b+8]=f*p-g*m}}body(t,e,n,i,s=-1,o=31,a=!1){let l=0,c=0,h=0,u=0,d=!1,f=this.sec,g=this.side,x=t[e],m=t[e+1],p=t[e+2],_=s>=0&&s<this.N;for(let y=0;y<5;y++){if(!(o&1<<y)||(y===2||y===3)&&s>=0&&this.fold[y-2]&&this.high[s]&&g[(s*5+y-2)*2+1]<-.1)continue;let v=f[y],b=y===1||y===3?-1:1,S=i[y],E=t[e]-S[12],A=t[e+1]-S[13],M=t[e+2]-S[14],w=E*S[4]+A*S[5]+M*S[6],P=y<2?v.y1-this.bent[y]*.085:v.y1,R=(s*5+y)*2;if(w<v.y0-.06||w>P+.06){s>=0&&(g[R]=g[R+1]=0);continue}let N=w<v.y0?v.y0:w>P?P:w,F=(w-N)/.06,O=1-F*F;if(O<.01)continue;let I=(E*S[0]+A*S[1]+M*S[2])*b,G=E*S[8]+A*S[9]+M*S[10],z=(N-v.y0)/(v.y1-v.y0)*v.n,Z=z>=v.n?v.n-1:z|0,et=z-Z,ht=Z*4,Dt=v.t,ne=Math.sqrt(O),ue=Dt[ht]+(Dt[ht+4]-Dt[ht])*et,$t=Dt[ht+1]+(Dt[ht+5]-Dt[ht+1])*et,$=(y===2||y===3)&&s>=0&&this.fold[y-2]?n+this.o.shin:n,tt=(Dt[ht+2]+(Dt[ht+6]-Dt[ht+2])*et+$)*ne,xt=(Dt[ht+3]+(Dt[ht+7]-Dt[ht+3])*et+$)*ne,Ot=(I-ue)/tt,St=(G-$t)/xt,ft=Ot*Ot+St*St,Yt=F&&(F<0?y<2||y===4:y===2||y===3);if(ft>=1){if(s>=0&&ft<9&&!(Yt&&ft*O<.4)){let it=1/Math.sqrt(ft);g[R]=Ot*it,g[R+1]=St*it}continue}if(a)continue;l++;let U,zt=0,wt;if(Yt){let it=1/Math.sqrt(Math.max(ft*O+F*F,1e-4))-1;U=(I-ue)*it*b,zt=(w-N)*it,wt=(G-$t)*it}else{let it=Ot/tt,rt=St/xt,pt=Math.sqrt(it*it+rt*rt);if(pt<1e-6&&(it=0,rt=1,pt=1),it/=pt,rt/=pt,s>=0&&(g[R]||g[R+1])){let j=g[R],X=g[R+1];(Ot*j+St*X<.5*Math.sqrt(ft)||ft<.16)&&(it=j,rt=X)}let Ft=it/tt,L=rt/xt,T=Ft*Ft+L*L,B=Ot*Ft+St*L,Y=(Math.sqrt(B*B-T*(ft-1))-B)/T;U=it*Y*b,wt=rt*Y}y<2&&this.ease[y]<1&&(U*=this.ease[y],zt*=this.ease[y],wt*=this.ease[y]);let Rt=S[0]*U+S[4]*zt+S[8]*wt,yt=S[1]*U+S[5]*zt+S[9]*wt,oe=S[2]*U+S[6]*zt+S[10]*wt;if(c*Rt+h*yt+u*oe<-1e-6&&(d=!0),c+=Rt,h+=yt,u+=oe,t[e]+=Rt,t[e+1]+=yt,t[e+2]+=oe,_){let it=this.Mp[y],rt=I*b+U,pt=w+zt,Ft=G+wt,L=this.q,T=it[0]*rt+it[4]*pt+it[8]*Ft+it[12]-L[e],B=it[1]*rt+it[5]*pt+it[9]*Ft+it[13]-L[e+1],Y=it[2]*rt+it[6]*pt+it[10]*Ft+it[14]-L[e+2],j=Math.sqrt(Rt*Rt+yt*yt+oe*oe)||1,X=(T*Rt+B*yt+Y*oe)/(j*j),_t=this.o.rub;T-=Rt*X,B-=yt*X,Y-=oe*X,gf[0]=T,gf[1]=B,gf[2]=Y,t[e]+=T*_t,t[e+1]+=B*_t,t[e+2]+=Y*_t}}if(d){let y=this.o.pinch,v=this.q;t[e]=x+(t[e]-x)*.5,t[e+1]=m+(t[e+1]-m)*.5,t[e+2]=p+(t[e+2]-p)*.5,_&&(t[e]+=(v[e]+this.drag[0]-t[e])*y,t[e+1]+=(v[e+1]+this.drag[1]-t[e+1])*y,t[e+2]+=(v[e+2]+this.drag[2]-t[e+2])*y)}return l>0}foot(t,e,n,i){let s=!1;for(let o=0;o<2;o++){let a=o?-1:1,l=i[5+o],[c,h,u]=a1,d=t[e]-l[12],f=t[e+1]-l[13],g=t[e+2]-l[14];if(d*d+f*f+g*g>1.2)continue;let x=(d*l[0]+f*l[1]+g*l[2])*a,m=d*l[4]+f*l[5]+g*l[6],p=d*l[8]+f*l[9]+g*l[10],_=u+n;if(m>.16||p<-.18||p>.22||Math.abs(x-.085)>.1)continue;let y=h[0]-c[0],v=h[1]-c[1],b=h[2]-c[2],S=hn(((x-c[0])*y+(m-c[1])*v+(p-c[2])*b)/(y*y+v*v+b*b),0,1),E=x-c[0]-y*S,A=m-c[1]-v*S,M=p-c[2]-b*S,w=Math.sqrt(E*E+A*A+M*M);if(w>=_||w<1e-6)continue;s=!0;let P=(_-w)/w;E*=P*a,A*=P,M*=P,t[e]+=l[0]*E+l[4]*A+l[8]*M,t[e+1]+=l[1]*E+l[5]*A+l[9]*M,t[e+2]+=l[2]*E+l[6]*A+l[10]*M}return s}reset(){this.ready=this.shown_=!1,this.calm=0}goals(t,e){let n=e[4],i=this.rest;for(let s=0;s<this.N*3;s+=3){let o=i[s],a=i[s+1],l=i[s+2];t[s]=n[0]*o+n[4]*a+n[8]*l+n[12],t[s+1]=n[1]*o+n[5]*a+n[9]*l+n[13],t[s+2]=n[2]*o+n[6]*a+n[10]*l+n[14]}}turn(){return this.M1[4]}update(t){let e=performance.now(),n=this.o,{p:i,q:s,v:o,g:a,g0:l,n:c,N:h,C:u,hold:d,rest:f}=this,g=()=>ym.map(()=>new Float64Array(16)),x=this.Mt||=g(),m=this.Mp||=g(),p=this.M1||=g(),_=this.M0||=g();ym.forEach((E,A)=>{p[A].set(this.get(E).elements),this.ready||_[A].set(p[A])});let y=p[4],v=_[4],b=!this.whole&&y[13]+y[5]-this.floor.y>.85;if(this.warm&&b){let E=en(2,28,this.warm);for(let A of p)if(A!==y)for(let M=0;M<15;M++)A[M]=y[M]+(A[M]-y[M])*E}this.g0.set(a),this.goals(a,p);let S=Math.hypot(y[12]+y[4]-v[12]-v[4],y[13]+y[5]-v[13]-v[5],y[14]+y[6]-v[14]-v[6]);if((!this.ready||S>.6)&&(i.set(a),s.set(a),this.g0.set(a),o.fill(0),this.side.set(this.side0),p.forEach((E,A)=>_[A].set(E)),this.ready=!0,!this.warm)){for(this.warm=1;this.warm<=40;this.warm++){if(this.warm===1&&b)for(let E of _)E.set(y);this.update(1/60)}this.warm=0;return}if(t>0){let E=hn(Math.min(Math.ceil(t*n.rate),Math.max(Math.ceil(t*n.least),Math.floor(n.budget/(this.cost||.1)))),2,26),A=performance.now(),M=t/E,w=1/(M*M),P=this.up,R=this.floor,N=this.wind,F=this.fz||(this.fz=R.clone()),O=[R.x-F.x,R.y-F.y,R.z-F.z];Math.sqrt(O[0]**2+O[1]**2+O[2]**2)>.6&&(F.copy(R),O.fill(0));let I=O[0]*n.follow,G=O[2]*n.follow;for(let ft=u;ft<h;ft++)this.touch[ft]&2||(i[ft*3]+=I,i[ft*3+2]+=G);let z=(O[0]-I)/t,Z=0,et=(O[2]-G)/t;{let ft=(oe,it)=>{let rt=p[oe],pt=Math.max(it,.12);return[rt[12]+rt[4]*pt,rt[14]+rt[6]*pt]},Yt=this.low,[U,zt]=ft(2,Yt),[wt,Rt]=ft(3,Yt),yt=2*Math.hypot(U-wt,zt-Rt)+.42;this.wide=hn(yt/this.girth-1,0,n.step)}if(this.whole)for(let ft of[0,1])this.ease[ft]=1-en(.45,.95,this.bent[ft]);let ht=ft=>{let Yt=p[ft];return en(.35,.8,y[4]*Yt[4]+y[5]*Yt[5]+y[6]*Yt[6])},Dt=this.loose=0,ne=this.bent.forEach((ft,Yt,U)=>{let zt=p[Yt];U[Yt]=en(.92,.3,y[4]*zt[4]+y[5]*zt[5]+y[6]*zt[6]);let wt=p[Yt+2],Rt=zt[4]*wt[4]+zt[5]*wt[5]+zt[6]*wt[6];this.fold[Yt]=Rt<.1,this.loose+=en(.35,-.5,Rt)/2}),ue=n.shape*(this.whole?1:Math.min(ht(0),ht(1))*en(.5,.9,y[5]));this.frames(i,this.F);for(let ft=0;ft<h;ft++)c[ft*3]=this.F[ft*9+6],c[ft*3+1]=this.F[ft*9+7],c[ft*3+2]=this.F[ft*9+8];{let ft=0;for(let Yt=0;Yt<5;Yt++){let U=_[Yt],zt=p[Yt];for(let wt of[0,.4])ft=Math.max(ft,Math.hypot(zt[12]+zt[4]*wt-U[12]-U[4]*wt,zt[13]+zt[5]*wt-U[13]-U[5]*wt,zt[14]+zt[6]*wt-U[14]-U[6]*wt))}this.calm+=(en(.25,.06,ft/t)*en(.2,.8,this.loose)-this.calm)*(1-Math.exp(-6*t))}this.palms(p),this.broad();let $t=this.near(),$=this.whole?0:this.keep||0,tt=n.gravity*(1+n.keep[1]*$),xt=Math.exp(-(n.damp+n.rest*this.calm+n.keep[2]*$)*M),Ot=1-Math.exp(-n.air*M),St=1-Math.exp(-n.skim*M);for(let ft=1;ft<=E;ft++){let Yt=ft/E,U=(ft-1)/E;for(let rt=0;rt<7;rt++){let pt=_[rt],Ft=p[rt],L=x[rt],T=m[rt];for(let B=0;B<15;B++)L[B]=pt[B]+(Ft[B]-pt[B])*Yt,T[B]=pt[B]+(Ft[B]-pt[B])*U}{let rt=x[2],pt=m[2],Ft=x[3],L=m[3];for(let T=0;T<3;T++)this.drag[T]=(rt[12+T]-pt[12+T]+(rt[4+T]-pt[4+T])*.3+(Ft[12+T]-L[12+T]+(Ft[4+T]-L[4+T])*.3))/2}let zt=F.x+O[0]*Yt,wt=F.y+O[1]*Yt,Rt=F.z+O[2]*Yt,yt=this.seat&&!this.whole?n.lap*M:0,oe=x[0],it=x[1];for(let rt=u;rt<h;rt++){let pt=rt*3,Ft=o[pt],L=o[pt+1]-tt*M,T=o[pt+2],B=N.x-Ft-I/t,Y=N.y-L,j=N.z-T-G/t,X=(B*c[pt]+Y*c[pt+1]+j*c[pt+2])*Ot;if(Ft+=c[pt]*X+B*St,L+=c[pt+1]*X+Y*St,T+=c[pt+2]*X+j*St,yt){let Et=f[pt]>0?oe:it,It=yt*en(-.45,.25,f[pt+2]/(Math.abs(f[pt])+Math.abs(f[pt+2])+1e-6));Ft-=Et[4]*It,L-=Et[5]*It,T-=Et[6]*It}let _t=ue*d[rt]*M;Ft+=(a[pt]-i[pt])*_t,L+=(a[pt+1]-i[pt+1])*_t,T+=(a[pt+2]-i[pt+2])*_t,Ft=z+(Ft-z)*xt,L=Z+(L-Z)*xt,T=et+(T-et)*xt;let ct=Math.sqrt((Ft-z)*(Ft-z)+(L-Z)*(L-Z)+(T-et)*(T-et));if(ct>n.speed){let Et=n.speed/ct;Ft=z+(Ft-z)*Et,L=Z+(L-Z)*Et,T=et+(T-et)*Et}o[pt]=Ft,o[pt+1]=L,o[pt+2]=T,s[pt]=i[pt],s[pt+1]=i[pt+1],s[pt+2]=i[pt+2],i[pt]+=Ft*M,i[pt+1]+=L*M,i[pt+2]+=T*M}for(let rt=0;rt<u*3;rt++)i[rt]=l[rt]+(a[rt]-l[rt])*Yt;this.solve(w),this.touch.fill(0);for(let rt=0;rt<$t.length;rt+=2){let pt=$t[rt]*3,Ft=$t[rt+1]*3,L=i[pt]-i[Ft],T=i[pt+1]-i[Ft+1],B=i[pt+2]-i[Ft+2],Y=L*L+T*T+B*B,j=n.self;if(Y>=j*j||Y<1e-12)continue;let X=Math.sqrt(Y),_t=(j-X)/X*.5;i[pt]+=L*_t,i[pt+1]+=T*_t,i[pt+2]+=B*_t,i[Ft]-=L*_t,i[Ft+1]-=T*_t,i[Ft+2]-=B*_t}this.tame(),this.contact(x,P,zt,wt,Rt,ft);for(let rt=u*3;rt<h*3;rt++)o[rt]=(i[rt]-s[rt])/M}this.cost=(this.cost||0)*.95+(performance.now()-A)/E*.05,this.free(),this.fz.copy(R),p.forEach((ft,Yt)=>_[Yt].set(ft))}this.still(t,y,S),this.write(),this.ms=this.ms*.95+(performance.now()-e)*.05}tame(){let{C:t,R:e,p:n,q:i,el:s,o}=this,a=this.open?t-1:t,l=o.taut;for(let c=1;c<e;c++){let h=(c-1)*(a+t)+a;for(let u=0;u<t;u++){let d=(u+c*t)*3,f=d-t*3,g=s[h+u]*l,x=n[d]-n[f],m=n[d+1]-n[f+1],p=n[d+2]-n[f+2],_=x*x+m*m+p*p;if(_<=g*g)continue;let y=1-g/Math.sqrt(_),v=c>1?y*.45:0,b=y*(c>1?.45:.9);n[f]+=x*v,n[f+1]+=m*v,n[f+2]+=p*v,i[f]+=x*v,i[f+1]+=m*v,i[f+2]+=p*v,n[d]-=x*b,n[d+1]-=m*b,n[d+2]-=p*b,i[d]-=x*b,i[d+1]-=m*b,i[d+2]-=p*b}}}free(){let{C:t,R:e,p:n,q:i,v:s,g:o,el:a,snag:l}=this;if(this.loose>.1||this.whole)return;let c=this.open?t-1:t,h=[];for(let u=0;u<t;u++){let d=!1;for(let f=1;f<e&&!d;f++){let g=u+(f-1)*t,x=g+t,m=(f-1)*(c+t)+c+u,p=n[g*3]-n[x*3],_=n[g*3+1]-n[x*3+1],y=n[g*3+2]-n[x*3+2];d=p*p+_*_+y*y>(a[m]*1.7)**2}l[u]=d?Math.min(250,l[u]+1):Math.max(0,l[u]-1),l[u]>24&&h.push(u)}for(let u of h)for(let d=-2;d<=2;d++){let f=this.open?hn(u+d,0,t-1):(u+d+t)%t;l[f]=0;for(let g=1;g<e;g++){let x=f+g*t,m=x*3;for(let p=0;p<3;p++)n[m+p]=i[m+p]=o[m+p],s[m+p]=0;for(let p=0;p<10;p++)this.side[x*10+p]=this.side0[x*10+p]}}if(h.length)for(let u=this.N*10;u<this.side.length;u++)this.side[u]=this.side0[u]}solve(t){let{p:e,q:n,ea:i,eb:s,el:o,ec:a,ew:l,M:c,C:h,N:u,reach:d,o:f}=this,g=f.press,x=this.loose*f.sit,m=this.wide,p=this.M1[4],_=this.floor,y=this.up,v=(p[12]+p[4]-_.x)*y.x+(p[13]+p[5]-_.y)*y.y+(p[14]+p[6]-_.z)*y.z,b=this.whole?0:(this.keep||0)*f.keep[0],S=this.whole?0:f.cone*(1-en(.35,.9,Math.max(this.bent[0],this.bent[1])))*en(.78,.9,v);for(let E=0;E<c;E++){let A=i[E],M=s[E],w=A*3,P=M*3,R=A<h?0:1,N=M<h?0:1,F=e[w]-e[P],O=e[w+1]-e[P+1],I=e[w+2]-e[P+2],G=Math.sqrt(F*F+O*O+I*I);if(G<1e-9||!(R+N))continue;let z=o[E],Z;if(G<z)Z=(z-G)/G/(R+N+(a[E]<g?g:a[E])*t);else{let et=z*(1+Math.max(x,m*this.lowr[M])*l[E]);if(G<et)continue;Z=(et-G)/G/(R+N+a[E]*t)}R&&(e[w]+=F*Z,e[w+1]+=O*Z,e[w+2]+=I*Z),N&&(e[P]-=F*Z,e[P+1]-=O*Z,e[P+2]-=I*Z)}for(let E=h;E<u;E++){let A=E*3,M=E%h*3,w=e[A]-e[M],P=e[A+1]-e[M+1],R=e[A+2]-e[M+2],N=d[E]*f.stretch,F=w*w+P*P+R*R;if(F>N*N){let O=N/Math.sqrt(F);e[A]=e[M]+w*O,e[A+1]=e[M+1]+P*O,e[A+2]=e[M+2]+R*O}if(b){let O=(e[A]-e[M])*y.x+(e[A+1]-e[M+1])*y.y+(e[A+2]-e[M+2])*y.z+d[E]*b;if(O>0){let I=O*.5;e[A]-=y.x*I,e[A+1]-=y.y*I,e[A+2]-=y.z*I,n[A]-=y.x*I,n[A+1]-=y.y*I,n[A+2]-=y.z*I}}if(S){let O=(e[A]-e[M])*p[4]+(e[A+1]-e[M+1])*p[5]+(e[A+2]-e[M+2])*p[6]+d[E]*S;if(O>0){let I=O*.25;e[A]-=p[4]*I,e[A+1]-=p[5]*I,e[A+2]-=p[6]*I}}}}contact(t,e,n,i,s,o){let{p:a,q:l,m:c,C:h,N:u,ea:d,eb:f,touch:g,o:x,mask:m}=this,p=l1;if(o&1)for(let _=0;_<this.mids;_++){let y=d[_],v=f[_],b=y*3,S=v*3;if(y<h||!m[u+_])continue;p[0]=(a[b]+a[S])/2,p[1]=(a[b+1]+a[S+1])/2,p[2]=(a[b+2]+a[S+2])/2;let E=p[0],A=p[1],M=p[2];if(!this.body(p,0,(c[y]+c[v])/2,t,u+_,m[u+_]))continue;let w=p[0]-E,P=p[1]-A,R=p[2]-M,N=Math.sqrt(w*w+P*P+R*R),F=N>x.pop?1-x.pop/N:0;for(let O of[b,S])a[O]+=w,a[O+1]+=P,a[O+2]+=R,l[O]+=w*F,l[O+1]+=P*F,l[O+2]+=R*F}for(let _=h;_<u;_++){let y=_*3,v=(a[y]-n)*e.x+(a[y+1]-i)*e.y+(a[y+2]-s)*e.z-x.floor;v<0&&(a[y]-=e.x*v,a[y+1]-=e.y*v,a[y+2]-=e.z*v,a[y]+=(l[y]-a[y])*x.grip,a[y+2]+=(l[y+2]-a[y+2])*x.grip,g[_]|=2),m[_]&32&&this.foot(a,y,c[_],t)&&(g[_]|=1);let b=a[y],S=a[y+1],E=a[y+2];if(m[_]&31&&this.body(a,y,c[_],t,_,m[_])){g[_]|=1;let M=a[y]-b,w=a[y+1]-S,P=a[y+2]-E,R=Math.sqrt(M*M+w*w+P*P);if(R>x.pop){let N=1-x.pop/R;l[y]+=M*N,l[y+1]+=w*N,l[y+2]+=P*N}}let A=this.seat;if(A){let M=a[y]-A.x,w=a[y+2]-A.z,P=M*A.c-w*A.s,R=M*A.s+w*A.c,N=A.top+(g[_]&1?-.014:.005)-a[y+1],F=A.d-R;if(N>0&&N<.34&&F>0&&R>-A.d&&P<A.w&&P>-A.w)if(N<F){let O=g[_]&1?x.pin:x.grip;a[y+1]+=N,l[y+1]+=N,a[y]+=(l[y]-a[y])*O,a[y+2]+=(l[y+2]-a[y+2])*O}else a[y]+=A.s*F,a[y+2]+=A.c*F,l[y]+=A.s*F,l[y+2]+=A.c*F}if(m[_]&64)for(let M of this.press){let w=M[3]-M[0],P=M[4]-M[1],R=M[5]-M[2],N=hn(((a[y]-M[0])*w+(a[y+1]-M[1])*P+(a[y+2]-M[2])*R)/(w*w+P*P+R*R),-.1,1.7),F=a[y]-M[0]-w*N,O=a[y+1]-M[1]-P*N,I=a[y+2]-M[2]-R*N,G=F*M[6]+O*M[7]+I*M[8];if(G>x.palm||G<-.09)continue;let z=F*F+O*O+I*I-G*G,Z=z<.0025?1:z<.0064?(.0064-z)/.0039:0;if(!Z)continue;let et=(x.palm-G)*Z;a[y]+=M[6]*et,a[y+1]+=M[7]*et,a[y+2]+=M[8]*et,l[y]+=(a[y]-l[y])*.5,l[y+1]+=(a[y+1]-l[y+1])*.5,l[y+2]+=(a[y+2]-l[y+2])*.5}}}broad(){let{p:t,N:e,C:n,M0:i,M1:s,side:o,o:a}=this,l=this.sec,c=this.floor,h=this.up,u=0;this.box||=l.map(f=>{let g=0;for(let m=0;m<=f.n;m++)g=Math.max(g,Math.hypot(Math.abs(f.t[m*4])*.15+f.t[m*4+2],Math.abs(f.t[m*4+1])+f.t[m*4+3]));let x=0;for(let m=0;m<=f.n;m++)x+=f.t[m*4]/(f.n+1);return[x,f.y0,f.y1,g+.1]}),this.mask||=new Uint8Array(e+this.mids);let d=this.ends||=new Float64Array(40);for(let f=0;f<5;f++){let[g,x,m,p]=this.box[f],_=f===1||f===3?-g:g,y=s[f],v=i[f],b=f*8;for(let S=0;S<3;S++){let E=(y[S]*_+y[4+S]*x+y[12+S]+v[S]*_+v[4+S]*x+v[12+S])/2,A=(y[S]*_+y[4+S]*m+y[12+S]+v[S]*_+v[4+S]*m+v[12+S])/2;d[b+S]=E,d[b+3+S]=A-E}d[b+6]=1/(d[b+3]**2+d[b+4]**2+d[b+5]**2),d[b+7]=(p+.05)**2}for(let f=n;f<e;f++){let g=f*3,x=t[g],m=t[g+1],p=t[g+2],_=0;for(let v=0;v<5;v++){let b=v*8,S=x-d[b],E=m-d[b+1],A=p-d[b+2],M=d[b+3],w=d[b+4],P=d[b+5],R=(S*M+E*w+A*P)*d[b+6];R=R<0?0:R>1?1:R;let N=S-M*R,F=E-w*R,O=A-P*R;N*N+F*F+O*O<d[b+7]?_|=1<<v:o[(f*5+v)*2]=o[(f*5+v)*2+1]=0}(x-c.x)*h.x+(m-c.y)*h.y+(p-c.z)*h.z<.3&&(_|=32);for(let v of this.press)(x-(v[0]+v[3])/2)**2+(m-(v[1]+v[4])/2)**2+(p-(v[2]+v[5])/2)**2<.04&&(_|=64);this.mask[f]=this.whole?this.only(f,_):_}for(u=0;u<this.mids;u++){let f=this.ea[u],g=this.eb[u],x=(f<n?31:this.mask[f])|this.mask[g];this.mask[e+u]=x&31;for(let m=0;m<5;m++)x&1<<m||(o[((e+u)*5+m)*2]=o[((e+u)*5+m)*2+1]=0)}}near(){let{p:t,rest:e,N:n,C:i,o:s}=this,o=s.self*1.6,a=h1,l=this.pairs||(this.pairs=[]);if(a.clear(),l.length=0,!s.self)return l;let c=(h,u,d)=>h*73856093^u*19349663^d*83492791;for(let h=i;h<n;h++){let u=h*3,d=Math.floor(t[u]/o),f=Math.floor(t[u+1]/o),g=Math.floor(t[u+2]/o);for(let p=-1;p<=1;p++)for(let _=-1;_<=1;_++)for(let y=-1;y<=1;y++){let v=a.get(c(d+p,f+_,g+y));if(v)for(let b of v){let S=b*3;(t[u]-t[S])**2+(t[u+1]-t[S+1])**2+(t[u+2]-t[S+2])**2<o*o&&(e[u]-e[S])**2+(e[u+1]-e[S+1])**2+(e[u+2]-e[S+2])**2>o*o*2.5&&l.push(h,b)}}let x=c(d,f,g),m=a.get(x);m?m.push(h):a.set(x,[h])}return l}palms(t){let e=this.press||=[];if(e.length=0,!(!this.hands||this.loose<.15))for(let{bone:n,a:i,b:s}of this.hands){let o=this.get(n).elements,a=d=>[0,1,2].map(f=>o[f]*d[0]+o[4+f]*d[1]+o[8+f]*d[2]+o[12+f]),l=a(i),c=a(s),h=l.map((d,f)=>(d+c[f])/2),u=null;for(let d of[0,1]){let f=t[d],g=this.sec[d],x=d?-.08:.08,m=[0,1,2].map(b=>f[b]*x+f[4+b]*g.y1+f[12+b]),p=[0,1,2].map(b=>f[4+b]*(g.y0-g.y1)),_=hn(((h[0]-m[0])*p[0]+(h[1]-m[1])*p[1]+(h[2]-m[2])*p[2])/(p[0]**2+p[1]**2+p[2]**2),0,1),y=m.map((b,S)=>b+p[S]*_-h[S]),v=Math.hypot(...y);(!u||v<u.l)&&(u={l:v,d:y.map(b=>b/v)})}u.l<.17&&e.push([...l,...c,...u.d])}}still(t,e,n){let{p:i,N:s}=this,[o,a,l]=this.o.still,c=this.shown||=new Float64Array(s*3),h=this.seen||=[0,0,0];if(n>.6||!this.shown_){c.set(i),this.shown_=!0,h[0]=e[12],h[1]=e[13],h[2]=e[14];return}let u=e[12]-h[0],d=e[13]-h[1],f=e[14]-h[2];if(h[0]=e[12],h[1]=e[13],h[2]=e[14],t>0)for(let g=0;g<s*3;g+=3){let x=c[g]+u,m=c[g+1]+d,p=c[g+2]+f,_=i[g]-x,y=i[g+1]-m,v=i[g+2]-p,b=1-Math.pow(1-Math.min(.999,o+(1-o)*en(a,l,Math.sqrt(_*_+y*y+v*v))),t*60);c[g]=x+_*b,c[g+1]=m+y*b,c[g+2]=p+v*b}}write(){let{F:t,N:e,C:n,shown:i}=this;this.frames(i,t),this.frames0||=this.F0;for(let s=0;s<e;s++){let o=this.bones[s].matrixWorld.elements,a=s*9,l=s*3,c=t,h=a;if(s<n){let u=this.F0,d=this.turn(s);c=c1,h=0;for(let f=0;f<3;f++){let g=u[a+f*3],x=u[a+f*3+1],m=u[a+f*3+2];c[f*3]=d[0]*g+d[4]*x+d[8]*m,c[f*3+1]=d[1]*g+d[5]*x+d[9]*m,c[f*3+2]=d[2]*g+d[6]*x+d[10]*m}}o[0]=c[h],o[1]=c[h+1],o[2]=c[h+2],o[3]=0,o[4]=c[h+3],o[5]=c[h+4],o[6]=c[h+5],o[7]=0,o[8]=c[h+6],o[9]=c[h+7],o[10]=c[h+8],o[11]=0,o[12]=i[l],o[13]=i[l+1],o[14]=i[l+2],o[15]=1}}},l1=new Float64Array(3),gf=new Float64Array(3),c1=new Float64Array(9),h1=new Map;var u1={from:1.05,row:.022,cols:36,rate:240,least:180,flare:.01,wave:.35,blouse:0,shape:90,hold:5,bend:3e-4,damp:5,air:2.5,skim:.3,follow:.85,skin:.012,rub:.02,self:0,slack:.045,over:.005},Qi=Math.PI*2,Ti=-.01,_f=32,fa=class extends dr{constructor(t,e,n,i,s={},o=null){super(t,e,n,i,{...u1,...s}),this.under=o}get whole(){return!0}pick(t){let e=t.attributes.position.array,n=t.attributes.skinIndex.array,i=t.attributes.skinWeight.array,s=n.length/4,o=new Float32Array(s),a=this.arm||=this.names.map(l=>/Arm|Hand|Fore|Sleeve|Shoulder|Thumb|Index|Middle|Ring|Little/.test(l));for(let l=0;l<s;l++){if(e[l*3+1]>this.o.from)continue;let c=0;for(let h=0;h<4;h++)i[l*4+h]&&a[n[l*4+h]]&&(c=1);o[l]=c?0:1}return o}topOf(){return this.o.from}build(){let{N:t,C:e,R:n,rest:i,o:s}=this;super.build();for(let o=0;o<t;o++){let a=Math.floor(o/e)/(n-1),l=Ji(i[o*3],i[o*3+2]),c=(Math.sin(3*l+.7)*.5+Math.sin(5*l+2.1)*.3+Math.sin(8*l+4)*.2)*s.wave,h=s.flare*Math.pow(a,1.5)*(1+c)+s.blouse*Math.pow(Math.sin(Math.PI*hn(a/.85,0,1)),2),u=Math.hypot(i[o*3],i[o*3+2]-Ti),d=(u+h)/u;i[o*3]*=d,i[o*3+2]=Ti+(i[o*3+2]-Ti)*d,this.hold[o]=1+s.hold*(1-a)**2}this.GM=new Float64Array(t*12)}margins(){super.margins();let{C:t,N:e,R:n,o:i,rest:s,m:o,gap0:a}=this,l=[];for(let c of i.inner||[]){let h=c.attributes.position.array;for(let u=0;u<h.length;u+=3)h[u+1]>this.low-.03&&h[u+1]<i.from&&l.push([Ji(h[u],h[u+2]),h[u+1],Math.hypot(h[u],h[u+2]-Ti)])}if(l.length)for(let c=0;c<e;c++){let h=Ji(s[c*3],s[c*3+2]),u=s[c*3+1],d=0;for(let[f,g,x]of l){if(Math.abs(g-u)>.014)continue;let m=f-h;m-=Qi*Math.round(m/Qi),Math.abs(m)<.12&&x>d&&(d=x)}d&&(o[c]=hn(a[c]-(Math.hypot(s[c*3],s[c*3+2]-Ti)-d)+i.over,o[c],Math.max(o[c],a[c]-5e-4)))}this.lim=Float64Array.from({length:e},(c,h)=>.004+i.slack*Math.pow(Math.floor(h/t)/(n-1),1.2))}attach(t,e){let{N:n,rest:i}=this,s=[];for(let a of t){let l=a.attributes.position.array,c=this.pick(a),h=a.attributes.skinIndex,u=a.attributes.skinWeight;for(let d=0;d<c.length;d++)c[d]&&s.push([Ji(l[d*3],l[d*3+2]),l[d*3+1],h,u,d])}let o=new Map;this.nw=[];for(let a=0;a<n;a++){let l=Ji(i[a*3],i[a*3+2]),c=i[a*3+1],h=new Map,u=0;for(let[g,x,m,p,_]of s){let y=g-l;y-=Qi*Math.round(y/Qi);let v=(y*.13/.02)**2+((x-c)/.015)**2;if(v>9)continue;let b=Math.exp(-v/2);u+=b;for(let S=0;S<4;S++){let E=p.getComponent(_,S);E>0&&h.set(m.array[_*4+S],(h.get(m.array[_*4+S])||0)+E*b)}}let d=[...h].sort((g,x)=>x[1]-g[1]).slice(0,5),f=d.reduce((g,x)=>g+x[1],0)||1;this.nw.push(d.map(([g,x])=>{let m=e[g].startsWith("Skirt")?"Hips":e[g];return o.has(m)||o.set(m,o.size),[o.get(m),x/f]}))}this.follows=[...o.keys()],super.attach(t,e)}goals(t){let{N:e,GM:n,rest:i}=this,s=this.follows.map(o=>this.get(o).elements.slice());for(let o=0;o<e;o++){let a=o*12;for(let u=0;u<12;u++)n[a+u]=0;for(let[u,d]of this.nw[o]){let f=s[u];for(let g=0;g<4;g++)for(let x=0;x<3;x++)n[a+g*3+x]+=f[g*4+x]*d}let l=i[o*3],c=i[o*3+1],h=i[o*3+2];for(let u=0;u<3;u++)t[o*3+u]=n[a+u]*l+n[a+3+u]*c+n[a+6+u]*h+n[a+9+u]}}turn(t){let e=this.GM,n=t*12,i=this.te||=new Float64Array(16);for(let s=0;s<3;s++)for(let o=0;o<3;o++)i[s*4+o]=e[n+s*3+o];return i}update(t){this.under&&this.inside(),super.update(t)}inside(){let t=this.under,e=this.get("Hips").elements,n=this.tab||={n:t.C,y:new Float64Array(t.C*4),r:new Float64Array(t.C*4)};if(t.shown)for(let i=0;i<t.C;i++)for(let s=0;s<4;s++){let o=(i+s*t.C)*3,a=t.shown[o]-e[12],l=t.shown[o+1]-e[13],c=t.shown[o+2]-e[14],h=a*e[0]+l*e[1]+c*e[2],u=a*e[8]+l*e[9]+c*e[10];n.y[i*4+s]=a*e[4]+l*e[5]+c*e[6],n.r[i*4+s]=Math.hypot(h,u-Ti)}}only(t,e){return(this.bent[0]>.3||this.bent[1]>.3)&&Math.cos(Ji(this.rest[t*3],this.rest[t*3+2]))<.25?e&-16:e}contact(t,e,n,i,s,o){let{p:a,g:l,N:c,C:h,lim:u,tab:d,under:f,o:g}=this;for(let x=h;x<c;x++){let m=x*3,p=a[m]-l[m],_=a[m+1]-l[m+1],y=a[m+2]-l[m+2],v=Math.sqrt(p*p+_*_+y*y),b=u[x];if(v>b){let S=b/v;a[m]=l[m]+p*S,a[m+1]=l[m+1]+_*S,a[m+2]=l[m+2]+y*S}}if(super.contact(t,e,n,i,s,o),d&&f.shown){let x=t[4];for(let m=h;m<c;m++){let p=m*3,_=a[p]-x[12],y=a[p+1]-x[13],v=a[p+2]-x[14],b=_*x[0]+y*x[1]+v*x[2],S=_*x[4]+y*x[5]+v*x[6],E=_*x[8]+y*x[9]+v*x[10]-Ti,A=Math.sqrt(b*b+E*E),M=Math.atan2(b,E)-f.a0;M-=Qi*Math.floor(M/Qi);let w=M/f.da,P=Math.floor(w)%d.n,R=w-Math.floor(w),N=0;for(let[F,O]of[[P,1-R],[(P+1)%d.n,R]]){let I=F*4,G=0;for(let z=0;z<3;z++){let Z=d.y[I+z],et=d.y[I+z+1];if(S<=Z+1e-6&&S>et){let ht=(Z-S)/(Z-et||1);G=d.r[I+z]+(d.r[I+z+1]-d.r[I+z])*ht;break}}N+=G*O,G||(N=-9)}if(N>0&&A<N+g.over){let F=Math.min(N+g.over-A,.03)/A,O=b*F,I=E*F;a[p]+=x[0]*O+x[8]*I,a[p+1]+=x[1]*O+x[9]*I,a[p+2]+=x[2]*O+x[10]*I}}}}};function _m(r,t){let e=r.M1?.[4];if(!e||!r.shown)return;let n=t.uHemInv.value.elements,i=t.uHem.value;for(let g=0;g<3;g++){for(let x=0;x<3;x++)n[x*4+g]=e[g*4+x];n[12+g]=-(e[g*4]*e[12]+e[g*4+1]*e[13]+e[g*4+2]*e[14]),n[g*4+3]=0}n[15]=1;let{C:s,R:o,da:a,a0:l,open:c,shown:h}=r,u=(o-1)*s,d=r.line||=Array.from({length:s},()=>[0,0,0]),f=r.r0||=Float64Array.from({length:s},(g,x)=>Math.hypot(r.rest[(u+x)*3],r.rest[(u+x)*3+2]-Ti));for(let g=0;g<s;g++){let x=(u+g)*3,m=h[x],p=h[x+1],_=h[x+2],y=n[0]*m+n[4]*p+n[8]*_+n[12],v=n[1]*m+n[5]*p+n[9]*_+n[13],b=n[2]*m+n[6]*p+n[10]*_+n[14]-Ti;d[g][0]=v;let S=Math.hypot(y,b);d[g][1]=r.whole?hn(S-f[g]+r.o.flare+.003,.003,.03):.034,d[g][2]=S}for(let g=0;g<_f;g++){let x=g/_f*Qi-l;x-=Qi*Math.floor(x/Qi);let m=x/a,p=Math.floor(m),_=m-p;if(c&&p>=s-1){i.set([9,0,0],g*3);continue}let y=d[p%s],v=d[(p+1)%s];for(let b=0;b<3;b++)i[g*3+b]=y[b]*(1-_)+v[b]*_}t.uHemT.value.set(r.top,r.rt||=Math.hypot(r.rest[0],r.rest[2]-Ti)+.012),t.uHemK.value=r.whole?1:hn(1-r.loose*1.6-Math.max(...r.bent)*.9,0,1)}var Ic=()=>({uHemInv:{value:new mt},uHem:{value:new Float32Array(_f*3).fill(9)},uHemK:{value:0},uHemT:{value:new Nt(1,.15)},uBack:{value:new D}}),f1=[[/Inner/,0],[/Tights|Leggings|Socks/,1],[/Pants|Slacks|Shorts|Pleats|Jeans/,2],[/Blouse|CafeShirt/,3],[/Boots|Shoes|Pumps|Loafers|Slippers/,3],[/Apron|Coat|Jacket/,5],[/Scarf|Obi/,6]],vm=r=>(f1.find(([t])=>t.test(r))||[0,4])[1];function Pc(r,t,e){let n=t.attributes.position.array,i=t.index.array,s=new Map,o=new Int32Array(n.length/3),a=new Map,l=[];for(let c=0;c<o.length;c++){let h=((Math.round(n[c*3]*1e4)+16384)*32768+Math.round(n[c*3+1]*1e4))*32768+Math.round(n[c*3+2]*1e4)+16384,u=s.get(h);u===void 0&&s.set(h,c),o[c]=u??c}for(let c=0;c<i.length;c+=3)for(let h=0;h<3;h++){let u=o[i[c+h]],d=o[i[c+(h+1)%3]],f=Math.min(u,d)*1e6+Math.max(u,d);u!==d&&a.set(f,(a.get(f)||0)+1)}for(let[c,h]of a)if(h===1){let u=Math.floor(c/1e6),d=c%1e6;if(e&&(e[u]>.4||e[d]>.4))continue;let f=Math.hypot(n[u*3]-n[d*3],n[u*3+1]-n[d*3+1],n[u*3+2]-n[d*3+2]),g=Math.max(1,Math.ceil(f/.005));for(let x=0;x<g;x++)l.push([0,1,2].map(m=>n[u*3+m]+(n[d*3+m]-n[u*3+m])*x/g))}return{rank:vm(r),pts:l}}function Lc(r,t,e,n=.02){let i=t.attributes.position.array,s=i.length/3,o=new Uint8Array(s),a=r.startsWith("Akane_")&&!/Jeans|Shirt/.test(r)?-1:vm(r),l=new Map,c=(h,u,d)=>h*73856093^u*19349663^d*83492791;for(let h of e)if(h.rank>a)for(let u of h.pts){let d=c(...u.map(g=>Math.floor(g/n))),f=l.get(d);f?f.push(u):l.set(d,[u])}if(!l.size)return o;for(let h=0;h<s;h++){let u=i[h*3],d=i[h*3+1],f=i[h*3+2],g=Math.floor(u/n),x=Math.floor(d/n),m=Math.floor(f/n),p=n*n;for(let _=-1;_<=1;_++)for(let y=-1;y<=1;y++)for(let v=-1;v<=1;v++){let b=l.get(c(g+_,x+y,m+v));if(b)for(let S of b)p=Math.min(p,(S[0]-u)**2+(S[1]-d)**2+(S[2]-f)**2)}o[h]=Math.round(255*(1-Math.sqrt(p)/n))}return o}var kn={uLight:{value:new D(.22,.6,.78)},uSun:{value:new nt(1,1,1)},uAmb:{value:new nt(1,1,1)},uRimCol:{value:new nt(1,.93,.92)},uRimAdd:{value:0},uLine:{value:1},uShojo:{value:1},uPix:{value:.001},uDpr:{value:1}},Mm=`
#ifdef IS_HAIR
uniform sampler2D uHeadR; uniform vec3 uHeadC; uniform mat4 uHead, uHeadInv;
float headR(vec3 d) { return textureLod(uHeadR, vec2(atan(d.x, d.z) / 6.2831853 + 0.5, asin(clamp(d.y, -1.0, 1.0)) / 3.1415927 + 0.5), 0.0).r * 0.2; }
vec3 clearHead(vec3 p, vec3 rest) {                          // p: \u3044\u307E\u306E\u30E2\u30C7\u30EB\u5EA7\u6A19\u3001rest: \u4F11\u307F\u59FF\u52E2\u306E\u4F4D\u7F6E
  vec3 r0 = rest - uHeadC, v = (uHeadInv * (modelMatrix * vec4(p, 1.0))).xyz - uHeadC; float l0 = length(r0), l = length(v);
  float c0 = l0 - headR(r0 / l0), c = l - headR(v / l), lo = min(c0, 0.0012), hi = min(c0, 0.007);      // \u3082\u3068\u304B\u3089\u982D\u306E\u4E2D\u306B\u3042\u308B\u6839\u5143\u306F\u52D5\u304B\u3055\u306A\u3044
  if (c >= hi) return p;
  float w = lo + (hi - lo) * exp((c - hi) / max(hi - lo, 1e-6));                                       // \u8FD1\u3065\u304F\u307B\u3069\u5F37\u304F\u62BC\u3057\u8FD4\u3057\u3001\u6BDB\u675F\u306E\u91CD\u306A\u308A\u9806\u306F\u4FDD\u3064
  vec3 d = mat3(uHead) * (v / l * (w - c)); return p + transpose(mat3(modelMatrix)) * d / dot(modelMatrix[0].xyz, modelMatrix[0].xyz);
}
#endif`,d1=`
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
${Mm}
varying vec2 vUv0; varying vec2 vHair; varying vec3 vN; varying vec3 vP;
#ifdef IS_HAIR
attribute vec2 uv1;
#endif
#ifdef IS_EYE                                                // \u76EE\u306E\u90E8\u54C1\u3054\u3068\u306E\u52D5\u304D\u3002uEyeC: \u8679\u5F69\u306E\u4E2D\u5FC3\u3068\u5DE6\u53F3\u3001uEyeM: \u305A\u3089\u3059\u91CF\u3068\u5927\u304D\u3055
uniform vec3 uEyeC, uBall2; uniform vec4 uEyeM, uBall; varying vec2 vEye;
float eyeBall(vec2 p) { vec2 q = p - uBall.xy, k = q / uBall2.xy; return uBall.z - uBall.w * q.x - uBall2.z * (1.0 - sqrt(clamp(1.0 - dot(k, k), 0.06, 1.0))); }
#endif
#ifdef LAYER
uniform vec3 uBack;                                          // \u30B9\u30AB\u30FC\u30C8\u3084\u4E0A\u7740\u306E\u4E0B\u306B\u306A\u308B\u9AD8\u3055\uFF08\u4E0B\u3068\u4E0A\uFF09\u3068\u3001\u5965\u884C\u304D\u3060\u3051\u5F8C\u308D\u3078\u4E0B\u3052\u308B\u91CF\u3002\u5F37\u304F\u52D5\u3044\u3066\u5E03\u3068\u811A\u304C\u91CD\u306A\u3063\u3066\u3082\u3001\u5185\u5074\u306E\u670D\u304C\u8868\u3078\u7A81\u304D\u629C\u3051\u306A\u3044
attribute float aOver, _ow; varying float vOver, vPit;                  // \u5916\u5074\u306E\u670D\u306E\u7AEF\u304C\u8FD1\u3044\u307B\u3069 1\uFF08hem.js \u306E overlap\uFF09
#endif
#ifdef TUCK
attribute float aTuck;                                       // \u670D\u306E\u4E0B\u306E\u4F53\u3092\u3001\u5C11\u3057\u5185\u5074\u3078\u5F15\u3063\u8FBC\u3081\u308B\u91CF
#endif
void main() {
  vUv0 = uv;
  #ifdef LAYER
  vOver = aOver; vPit = max(-_ow, 0.0);                       // \u308F\u304D\u306E\u5965\u307B\u3069 1\uFF08wear.js \u306E pit\uFF09
  #endif
  #ifdef IS_HAIR
  vHair = uv1;
  #endif
  #include <color_vertex>
  #include <beginnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  vN = normalize(mat3(modelMatrix) * objectNormal);
  #include <begin_vertex>
  #ifdef TUCK
  transformed -= normal * aTuck * 0.01275;
  #endif
  #include <morphtarget_vertex>
  #ifdef IS_EYE
  { vec2 a = vec2(transformed.x * uEyeC.z, transformed.y), b = (a - uEyeC.xy) * uEyeM.zw + uEyeC.xy + vec2(uEyeM.x * uEyeC.z, uEyeM.y);   // \u773C\u7403\u306E\u9762\u306B\u6CBF\u308F\u305B\u308B\u306E\u3067\u3001\u3069\u3053\u3092\u898B\u3066\u3082\u767D\u76EE\u306B\u6C88\u307E\u306A\u3044
    transformed.z += eyeBall(b) - eyeBall(a); transformed.xy = vec2(b.x * uEyeC.z, b.y); vEye = b; }
  #endif
  #include <skinning_vertex>
  #ifdef IS_HAIR
  transformed = clearHead(transformed, position);
  #endif
  vP = (modelMatrix * vec4(transformed, 1.0)).xyz;
  #include <project_vertex>
  #ifdef LAYER
  { float k = uBack.z * smoothstep(uBack.x, uBack.x + 0.04, position.y) * (1.0 - smoothstep(uBack.y - 0.04, uBack.y, position.y)) * step(abs(position.x), 0.24);
    vec4 q = projectionMatrix * vec4(mvPosition.xy, mvPosition.z - k, 1.0); gl_Position.z = q.z / q.w * gl_Position.w; }
  #endif
  #include <fog_vertex>
}`,p1=`
#include <common>
#include <color_pars_fragment>
#include <fog_pars_fragment>
varying vec2 vUv0; varying vec2 vHair; varying vec3 vN; varying vec3 vP;
uniform vec3 uColor, uShade, uLight, uSun, uAmb, uRimCol, uHl;
uniform float uThr, uSoft, uRim, uSpec, uRimAdd, uNstr, uFlat, uShojo, uDpr, uSkin;
#ifdef HAS_MAP
uniform sampler2D uMap;
#endif
#ifdef TINT
uniform vec3 uTint; uniform float uK;
vec3 s2l(vec3 c) { return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c)); }
#endif
float sm(float a, float b, float x) { float t = clamp((x - a) / (b - a), 0.0, 1.0); return t * t * (3.0 - 2.0 * t); }
#ifdef LAYER
varying float vOver, vPit; uniform vec3 uHem[32]; uniform mat4 uHemInv; uniform float uHemK; uniform vec2 uHemT;
float under(vec3 p) {                                         // \u4E0A\u306B\u91CD\u306A\u308B\u670D\u304C\u843D\u3068\u3059\u5F71 0..1
  vec3 q = (uHemInv * vec4(p, 1.0)).xyz; q.z += 0.01; float a = atan(q.x, q.z) / 6.2831853; a = (a - floor(a)) * 32.0; int i = int(a) % 32; vec3 h = mix(uHem[i], uHem[(i + 1) % 32], fract(a));
  float w = 0.006 + h.y * 1.35, d = h.x - q.y;                // \u5F71\u306E\u9577\u3055\u306F\u3001\u3059\u304D\u9593\u304C\u5927\u304D\u3044\u307B\u3069\u9577\u3044
  float o = h.x > 5.0 ? 0.0 : (1.0 - sm(w * 0.62, w, d)) * step(length(q.xz), mix(uHemT.y, h.z, clamp((uHemT.x - q.y) / max(uHemT.x - h.x, 0.01), 0.0, 1.0)) + 0.006) * step(q.y, uHemT.x) * uHemK;
  return max(o, sm(0.42, 0.62, vOver));
}
#endif
#ifdef HAS_LIFT
uniform sampler2D uLift; uniform float uLiftK;                 // \u5F71\u3092\u304A\u3055\u3048\u308B\u7D75\u3002\u767D\u3044\u6240\u307B\u3069\u5F71\u304C\u4ED8\u304D\u306B\u304F\u3044
#endif
#ifdef IS_EYE
varying vec2 vEye; uniform float uEyeLo[8];                   // \u4E0B\u307E\u3076\u305F\u306E\u7E01\u306E\u7DDA\uFF087 \u6B21\u5F0F\uFF09
#endif
#ifdef HAS_NORMAL
uniform sampler2D uNormal;
vec3 bump(vec3 n) {                                       // \u63A5\u7DDA\u3092\u753B\u9762\u5FAE\u5206\u304B\u3089\u6C42\u3081\u308B
  vec3 q0 = dFdx(vP), q1 = dFdy(vP); vec2 s0 = dFdx(vUv0), s1 = dFdy(vUv0);
  vec3 a = cross(q1, n), b = cross(n, q0);
  vec3 T = a * s0.x + b * s1.x, B = a * s0.y + b * s1.y;
  float d = max(dot(T, T), dot(B, B)), k = d == 0.0 ? 0.0 : inversesqrt(d);
  vec3 m = texture2D(uNormal, vUv0).xyz * 2.0 - 1.0; m.xy *= uNstr; m.y = -m.y;
  return normalize(T * k * m.x + B * k * m.y + n * m.z);
}
#endif
void main() {
  #ifdef IS_EYE
  float ex = (vEye.x - 0.038) * 50.0; float ey = 0.0; for (int i = 7; i >= 0; i--) ey = ey * ex + uEyeLo[i]; if (vEye.y < ey) discard;      // \u9ED2\u76EE\u304C\u4E0B\u307E\u3076\u305F\u306E\u7E01\u3078\u91CD\u306A\u3089\u306A\u3044\u3088\u3046\u306B\u5207\u308B
  #endif
  vec3 N = normalize(vN) * (gl_FrontFacing ? 1.0 : -1.0);
  #ifdef HAS_NORMAL
  N = bump(N);
  #endif
  vec3 V = normalize(cameraPosition - vP);
  vec4 tex = vec4(uColor, 1.0);
  #ifdef HAS_MAP
  tex = texture2D(uMap, vUv0);
  #endif
  #ifdef TINT                                              // \u670D\u306E\u7D75: A \u304C\u5927\u304D\u3044\u6240\u3060\u3051\u3001\u5E03\u5730\u306E\u8272\u3092\u639B\u3051\u308B
  tex = vec4(s2l(min(tex.rgb * uK * mix(vec3(1.0), uTint, clamp(tex.a * 2.0 - 1.0, 0.0, 1.0)), 1.0)), 1.0);
  #endif
  vec3 base = tex.rgb;
  #ifdef USE_COLOR
  base *= clamp(vColor.rgb, 0.0, 1.0);                      // 1 \u753B\u7D20\u3088\u308A\u7D30\u3044\u9762\u3067\u306F\u88DC\u9593\u5024\u304C\u7BC4\u56F2\u3092\u5916\u308C\u308B\u306E\u3067\u53CE\u3081\u308B
  #endif
  #ifdef LAYER                                             // \u308F\u304D\u306A\u3069\u3001\u5E03\u304C\u5927\u304D\u304F\u6298\u308C\u3066\u9762\u306E\u5411\u304D\u304C\u88CF\u8FD4\u3063\u305F\u6240\u306F\u3001\u898B\u3048\u3066\u3044\u308B\u5074\u3078\u5411\u3051\u76F4\u3059\uFF08\u305D\u3053\u3060\u3051\u660E\u308B\u304F\u5149\u3089\u306A\u3044\u3088\u3046\u306B\uFF09
  float face; { vec3 G = cross(dFdx(vP), dFdy(vP)); G *= inversesqrt(max(dot(G, G), 1e-20)); G *= dot(G, V) < 0.0 ? -1.0 : 1.0; N = normalize(mix(N, G, sm(0.62, 0.20, dot(N, G)))); face = dot(G, V); }
  #endif
  float ndv = dot(N, V);
  #ifdef IS_HAIR
  vec2 hv = clamp(vHair, 0.0, 1.0);
  float h = clamp((ndv - 0.15) / 0.60, 0.0, 1.0) * hv.x + tex.a;
  // \u5C11\u5973\u6F2B\u753B\u98A8: \u6BDB\u5148\u3078\u5411\u304B\u3063\u3066\u6843\u8272\u306B\u900F\u3051\u3001\u5149\u306E\u8F2A\u304C\u3084\u308F\u3089\u304B\u304F\u5E83\u304C\u308B
  float tip = hv.y * hv.y;
  base = mix(base, base * vec3(1.16, 1.10, 1.22) + vec3(0.075, 0.020, 0.040), uShojo * tip * 0.75);
  base = mix(base, uHl, max(sm(1.02, 1.62, h) * 0.80, uShojo * sm(0.75, 1.75, h) * 0.55));
  #endif
  float nl = dot(N, uLight), soft = uSoft * (1.0 + 0.35 * uShojo);
  float thr = uThr;
  #ifdef HAS_LIFT
  thr -= texture2D(uLift, vUv0).r * uLiftK;
  #endif
  float r = sm(thr - soft, thr + soft, nl), occ = 0.0;
  #ifdef LAYER
  occ = under(vP); r *= 1.0 - occ;
  #endif
  // \u5F71\u306F\u7070\u8272\u3078\u6C88\u3081\u305A\u3001\u30ED\u30FC\u30BA\u304B\u3089\u30E9\u30D9\u30F3\u30C0\u30FC\u3078\u8EE2\u3070\u305B\u308B
  vec3 sh = base * uShade;
  vec3 rose = base * mix(vec3(0.80, 0.56, 0.66), vec3(0.97, 0.72, 0.73), uSkin) + vec3(0.012, 0.004, 0.018);
  sh = mix(sh, rose, uShojo * (1.0 - uFlat) * 0.62);
  vec3 col = mix(sh * uAmb, base * uSun, r);
  float edge = 4.0 * r * (1.0 - r) * (1.0 - uFlat);
  col *= mix(vec3(1.0), vec3(1.03, 0.90, 0.90), edge * uShojo * uSkin * 0.8);                 // \u5883\u76EE\u306E\u8840\u8272
  // \u5F71\u3060\u3051\u306B\u5165\u308B\u8584\u3044\u30B9\u30AF\u30EA\u30FC\u30F3\u30C8\u30FC\u30F3\uFF0845 \u5EA6\u306E\u7DB2\u70B9\uFF09
  vec2 g = mat2(0.7071, -0.7071, 0.7071, 0.7071) * gl_FragCoord.xy / (4.6 * uDpr);
  float ds = length(fract(g) - 0.5), rad = 0.40 * sqrt(clamp(1.0 - r * 1.15, 0.0, 1.0));
  float tone = (1.0 - smoothstep(rad - 0.10, rad + 0.10, ds)) * step(0.02, rad) * (1.0 - uFlat);
  col *= mix(vec3(1.0), mix(vec3(0.90, 0.80, 0.90), vec3(0.965, 0.865, 0.885), uSkin), tone * uShojo * 0.62);
  col *= mix(vec3(1.0), vec3(0.80, 0.74, 0.82), occ * 0.75);                                  // \u670D\u306E\u91CD\u306A\u308A\u306E\u5F71\u306F\u3001\u3075\u3064\u3046\u306E\u5F71\u3088\u308A\u4E00\u6BB5\u3060\u3051\u6FC3\u3044
  float t = sm(0.0, 1.0, clamp((0.45 - ndv) / 0.40, 0.0, 1.0)) * (1.0 - occ);
  #ifdef LAYER
  t *= (1.0 - sm(0.60, 0.88, face)) * (1.0 - sm(0.0, 0.35, vPit));                                                            // \u7E01\u306E\u5149\u306F\u3001\u9762\u304C\u307B\u3093\u3068\u3046\u306B\u6A2A\u3092\u5411\u3044\u3066\u3044\u308B\u6240\u3060\u3051\u3002\u308F\u304D\u306E\u4E0B\u3078\u306F\u56DE\u308A\u8FBC\u307E\u305B\u306A\u3044
  #endif
  float add = t * uRim + uSpec * sm(0.90, 0.985, dot(normalize(V + uLight), N));
  col = mix(col, 1.0 - (1.0 - min(col, 1.0)) * (1.0 - vec3(1.0, 0.86, 0.84) * uSun), clamp(add, 0.0, 1.0));
  col += uRimCol * uRimAdd * t * (1.0 - uFlat) * (0.35 + 0.65 * r);
  col += vec3(1.0, 0.84, 0.88) * uSun * uShojo * t * (1.0 - uFlat) * r * 0.16;                  // \u9006\u5149\u306E\u6DE1\u3044\u7E01
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
  #include <fog_fragment>
}`,m1=`
#include <common>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
${Mm}
attribute float _ow;
#ifdef TUCK
attribute float aTuck;
#endif
uniform float uWidth, uLine, uShojo, uPix;
#ifdef FOLD
uniform vec3 uBack;
#endif
uniform vec3 uLight;
varying float vLit, vFar, vCut;
void main() {
  #include <beginnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <begin_vertex>
  #ifdef TUCK
  transformed -= normal * aTuck * 0.01275;
  #endif
  #include <morphtarget_vertex>
  #include <skinning_vertex>
  #ifdef IS_HAIR
  transformed = clearHead(transformed, position);
  #endif
  vec4 c = modelViewMatrix * vec4(transformed, 1.0);
  vCut = _ow < -0.15 ? 2.0 : 0.0;                           // \u308F\u304D\u306E\u6298\u308C\u76EE\u306E\u5965\u306B\u306F\u7DDA\u3092\u63CF\u304B\u306A\u3044
  #ifdef FOLD
  vCut += max(dot(normalize(mat3(modelViewMatrix) * objectNormal), -normalize(c.xyz)), 0.0);   // \u6298\u308C\u3066\u88CF\u8FD4\u3063\u305F\u9762\u306F\u3001\u3053\u3061\u3089\u3092\u5411\u3044\u305F\u307E\u307E\u88CF\u3068\u3057\u3066\u63CF\u304B\u308C\u308B\u3002\u305D\u3053\u306E\u7DDA\u306F\u6D88\u3059
  #endif
  // \u9060\u304F\u3067\u3082\u7DDA\u304C\u6D88\u3048\u305A\u3001\u8FD1\u304F\u3067\u306F\u592A\u308A\u3059\u304E\u306A\u3044\u3088\u3046\u306B\u3059\u308B
  float px = -c.z * uPix, rel = uWidth / 0.0008;
  float hair = step(uWidth, 0.00038);                        // \u9AEA\u306F\u6BDB\u675F\u304C\u7D30\u304B\u3044\u306E\u3067\u592A\u3089\u305B\u305A\u3001\u9060\u304F\u3067\u306F\u7DDA\u306E\u8272\u3092\u9AEA\u3078\u306A\u3058\u307E\u305B\u308B
  vFar = hair * smoothstep(0.5, 2.2, px / uWidth * 0.5);
  float w = max(uWidth * clamp(-c.z * 0.55, 0.35, 1.5), min(px * 1.05, 0.006) * rel * (1.0 - hair)) * uLine * max(_ow, 0.0);
  // \u5149\u306E\u5074\u306F\u7D30\u304F\u3001\u5F71\u306E\u5074\u306F\u592A\u3044\u3001\u30DA\u30F3\u306E\u5165\u308A\u629C\u304D
  float nl = dot(normalize(mat3(modelMatrix) * objectNormal), uLight); vLit = clamp(nl * 0.5 + 0.5, 0.0, 1.0);
  w *= mix(1.0, mix(1.25, 0.45, vLit), uShojo);
  transformed += normalize(objectNormal) * w;
  #include <project_vertex>
  #ifdef FOLD
  { float k = uBack.z * smoothstep(uBack.x, uBack.x + 0.04, position.y) * (1.0 - smoothstep(uBack.y - 0.04, uBack.y, position.y)) * step(abs(position.x), 0.24);
    vec4 q = projectionMatrix * vec4(mvPosition.xy, mvPosition.z - k, 1.0); gl_Position.z = q.z / q.w * gl_Position.w; }
  #endif
  gl_Position.z += 0.00002 * gl_Position.w;
  #include <fog_vertex>
}`,g1=`
#include <common>
#include <fog_pars_fragment>
uniform vec3 uColor, uAmb;
uniform float uShojo;
varying float vLit, vFar, vCut;
void main() {
  if (vCut > 0.45) discard;
  vec3 c = mix(uColor, uColor * 1.5 + vec3(0.075, 0.010, 0.022), uShojo * (0.35 + 0.65 * vLit));   // \u8272\u30C8\u30EC\u30B9
  c = mix(c, vec3(0.26, 0.030, 0.045), vFar * 0.85);
  gl_FragColor = vec4(c * uAmb, 1.0);
  #include <colorspace_fragment>
  #include <fog_fragment>
}`,ws={uHeadR:{value:null},uHeadC:{value:new D},uHead:{value:new mt},uHeadInv:{value:new mt}};function bm(r){let t=Uint8Array.from(atob(r.r),s=>s.charCodeAt(0)),e=new Uint16Array(t.buffer),n=new Uint16Array(e.length);for(let s=0;s<e.length;s++)n[s]=ko.toHalfFloat(e[s]/4e4);let i=new Vi(n,r.n[0],r.n[1],no,ci);i.magFilter=i.minFilter=ze,i.wrapS=xn,i.needsUpdate=!0,ws.uHeadR.value=i,ws.uHeadC.value.fromArray(r.c)}var Sm=()=>ar.clone(ut.fog);function fo(r,t,e,n,i={}){let s={...i},o=t.kind==="hair";t.map&&(s.HAS_MAP=1),t.normalMap&&(s.HAS_NORMAL=1),t.liftMap&&(s.HAS_LIFT=1),o&&(s.IS_HAIR=1);let a=t.shade.every(c=>c===1);return new Se({name:r,defines:s,vertexShader:d1,fragmentShader:p1,fog:!0,vertexColors:n,side:t.double?Te:Ln,uniforms:{...Sm(),...kn,...o?ws:{},uColor:{value:new nt(t.color)},uShade:{value:new D(...t.shade)},uThr:{value:t.thr},uSoft:{value:t.soft},uRim:{value:t.rim},uSpec:{value:t.spec},uNstr:{value:t.nstr??1},uHl:{value:new nt(t.hl||"#ffffff")},uFlat:{value:a?1:0},uSkin:{value:/Skin|Ear$|LidWall|Nail/.test(r)?1:0},...i.IS_EYE?{uEyeC:{value:new D},uEyeM:{value:new he(0,0,1,1)},uBall:{value:new he},uBall2:{value:new D(1,1,0)},uEyeLo:{value:new Array(8).fill(0)}}:{},uMap:{value:t.map?e[t.map]:null},uNormal:{value:t.normalMap?e[t.normalMap]:null},uLift:{value:t.liftMap?e[t.liftMap]:null},uLiftK:{value:t.lift??0},uTint:{value:new nt(1,1,1)},uK:{value:1},...i.LAYER?Ic():{}}})}function Dc(r,t,e,n){return new Se({name:r.mat,defines:{...t?{TUCK:1}:{},...e?{IS_HAIR:1}:{},...n?{FOLD:1}:{}},vertexShader:m1,fragmentShader:g1,fog:!0,side:Oe,uniforms:{...Sm(),...kn,...e?ws:{},uWidth:{value:r.w},uBack:{value:new D},uColor:{value:new nt().setRGB(...r.color)}}})}var x1=new D,y1=new D,vf=new jt,_1=new jt,v1=new D(1,1,1),M1=new D(0,-1,0),Uc=class{constructor(t,e){this.h=new D(...t.h);let n=new D(...t.t);this.len=n.distanceTo(this.h),this.axis=n.sub(this.h).normalize(),this.parent=t.p,this.get=e,this.matrixWorld=new mt,this.rest=new mt().makeTranslation(-this.h.x,-this.h.y,-this.h.z),this.tip=new D,this.vel=new D,this.ready=!1}reset(){this.ready=!1}update(t,e){let n=this.get(this.parent),i=y1.copy(this.h).applyMatrix4(n);vf.setFromRotationMatrix(n);let s=x1.copy(this.axis).applyQuaternion(vf),o=b1.copy(s).multiplyScalar(.45).add(M1).normalize().multiplyScalar(this.len).add(i);(!this.ready||this.tip.distanceTo(o)>1)&&(this.tip.copy(o),this.vel.set(0,0,0),this.ready=!0);let a=Math.max(1,Math.ceil(t/.0125)),l=t/a;for(let h=0;h<a;h++)this.vel.addScaledVector(Em.copy(o).sub(this.tip).multiplyScalar(90).addScaledVector(this.vel,-9).addScaledVector(e,.5),l),this.tip.addScaledVector(this.vel,l);let c=Em.copy(this.tip).sub(i).normalize();this.tip.copy(i).addScaledVector(c,this.len),this.matrixWorld.compose(i,_1.setFromUnitVectors(s,c).multiply(vf),v1)}},b1=new D,Em=new D;function Nc(r,{angle:t=6,min:e=.0065,pass:n=2}={}){let i=r.attributes.position.count,s=[];for(let o=0;o<n&&S1(r,Math.cos(t*Math.PI/180),e*e,s);o++);return r.userData.base=i,r.userData.from=s,r}function S1(r,t,e,n){let i=r.attributes.position.array,s=r.attributes.normal.array,o=r.index.array,a=r.attributes.position.count,l=new Map,c=[],h=[],u=[],d=(p,_)=>{let y=i[p*3]-i[_*3],v=i[p*3+1]-i[_*3+1],b=i[p*3+2]-i[_*3+2];if(y*y+v*v+b*b<e||s[p*3]*s[_*3]+s[p*3+1]*s[_*3+1]+s[p*3+2]*s[_*3+2]>t)return-1;let S=p<_?p*1e6+_:_*1e6+p,E=l.get(S);return E===void 0&&(E=a+c.length,l.set(S,E),c.push(p),h.push(_)),E};for(let p=0;p<o.length;p+=3){let _=[o[p],o[p+1],o[p+2]],y=[d(_[0],_[1]),d(_[1],_[2]),d(_[2],_[0])],v=y.filter(b=>b>=0).length;if(!v)u.push(..._);else if(v===3)u.push(_[0],y[0],y[2],y[0],_[1],y[1],y[2],y[1],_[2],y[0],y[1],y[2]);else if(v===1){let b=y.findIndex(M=>M>=0),S=_[b],E=_[(b+1)%3],A=_[(b+2)%3];u.push(S,y[b],A,y[b],E,A)}else{let b=y.findIndex(P=>P<0),S=_[b],E=_[(b+1)%3],A=_[(b+2)%3],M=y[(b+1)%3],w=y[(b+2)%3];u.push(M,A,w,S,E,M,S,M,w)}}let f=c.length;if(!f)return!1;for(let[p,_]of Object.entries(r.attributes)){let y=_.itemSize,v=new _.array.constructor((a+f)*y);if(v.set(_.array),p!=="skinIndex"&&p!=="skinWeight")for(let b=0;b<f;b++)for(let S=0;S<y;S++)v[(a+b)*y+S]=(_.array[c[b]*y+S]+_.array[h[b]*y+S])/2;if(p==="normal")for(let b=a;b<a+f;b++){let S=1/(Math.hypot(v[b*3],v[b*3+1],v[b*3+2])||1);for(let E=0;E<3;E++)v[b*3+E]*=S}if(p==="position")for(let b=0;b<f;b++){let S=(a+b)*3,E=[v[S],v[S+1],v[S+2]];for(let A of[c[b]*3,h[b]*3]){let M=(E[0]-i[A])*s[A]+(E[1]-i[A+1])*s[A+1]+(E[2]-i[A+2])*s[A+2];for(let w=0;w<3;w++)v[S+w]-=M*s[A+w]*.25}}r.setAttribute(p,new Ct(v,y,_.normalized))}let g=r.attributes.skinIndex.array,x=r.attributes.skinWeight.array,m=r.attributes.skinWeight.normalized?255:1;for(let p=0;p<f;p++){let _=new Map;for(let S of[c[p],h[p]])for(let E=0;E<4;E++)x[S*4+E]>0&&_.set(g[S*4+E],(_.get(g[S*4+E])||0)+x[S*4+E]);let y=[..._].sort((S,E)=>E[1]-S[1]).slice(0,4),v=y.reduce((S,E)=>S+E[1],0)||1,b=m;for(let S=y.length-1;S>=0;S--){let E=S?m===255?Math.round(y[S][1]/v*255):y[S][1]/v:b;g[(a+p)*4+S]=y[S][0],x[(a+p)*4+S]=E,b-=E}}r.setIndex(new Ct(a+f<65536?new Uint16Array(u):new Uint32Array(u),1));for(let p=0;p<f;p++)n.push([c[p],h[p]]);return!0}var Sf={coat:[{of:"Scarf",pick:r=>r.lo[1]<1.07,axis:1,from:1.335,to:1.028,points:6,norm:[0,0,1],shape:30,damp:3.2,grav:.9,wind:1.1,follow:.5,far:.16}],yukata:[1,-1].map(r=>({of:"Obi",pick:t=>t.hi[2]<-.09&&t.hi[0]-t.lo[0]>.2,axis:0,side:r,from:.03,to:.171,points:4,norm:[0,0,-1],shape:240,damp:9,grav:.25,wind:.9,follow:.6,far:.04}))},Sn=()=>new D,wm=Sn(),E1=Sn(),w1=new jt,T1=Sn().set(1,1,1);function Ef(r){let t=r.attributes.position.array,e=t.length/3,n=r.index.array,i=Int32Array.from({length:e},(l,c)=>c),s=l=>{for(;i[l]!==l;)l=i[l]=i[i[l]];return l},o=new Map,a=new Map;for(let l=0;l<e;l++){let c=`${Math.round(t[l*3]*5e3)},${Math.round(t[l*3+1]*5e3)},${Math.round(t[l*3+2]*5e3)}`,h=o.get(c);h===void 0?o.set(c,l):i[s(l)]=s(h)}for(let l=0;l<n.length;l+=3)i[s(n[l])]=s(n[l+1]),i[s(n[l+1])]=s(n[l+2]);for(let l=0;l<e;l++){let c=s(l),h=a.get(c)||{lo:[9,9,9],hi:[-9,-9,-9]};for(let u=0;u<3;u++)h.lo[u]=Math.min(h.lo[u],t[l*3+u]),h.hi[u]=Math.max(h.hi[u],t[l*3+u]);a.set(c,h)}return{of:l=>a.get(s(l))}}var Fc=class{constructor(t,e,n,i,s,o=Ef(t)){Object.assign(this,{o:n,skin:s});let a=t.attributes.position.array,l=a.length/3,c=n.points,h=n.side||1,u=n.to-n.from,d=new Float32Array(l).fill(-1);for(let _=0;_<l;_++)if(n.pick(o.of(_))){let y=a[_*3+n.axis]*(n.side?h:1);d[_]=qt.clamp((y-n.from)/u,-1,1)*(c-1)}let f=t.attributes.skinIndex,g=t.attributes.skinWeight,x=g.normalized?g.array instanceof Uint8Array?1/255:1/65535:1;this.rest=[],this.w=[];for(let _=0;_<c;_++){let y=Sn(),v={},b=0;for(let A=0;A<l;A++){let M=Math.max(0,1-Math.abs(d[A]-_)/.6);if(!(d[A]<-.5||!M)){b+=M,y.x+=a[A*3]*M,y.y+=a[A*3+1]*M,y.z+=a[A*3+2]*M;for(let w=0;w<4;w++){let P=g.array[A*4+w]*x*M;P&&(v[e[f.array[A*4+w]]]=(v[e[f.array[A*4+w]]]||0)+P)}}}this.rest.push(y.divideScalar(b));let S=Object.entries(v).sort((A,M)=>M[1]-A[1]).slice(0,4),E=S.reduce((A,M)=>A+M[1],0);this.w.push(S.map(([A,M])=>[A,M/E]))}this.main=this.w[0][0][0];let m=new Uint16Array(l*4),p=new Float32Array(l*4);for(let _=0;_<l*4;_++)m[_]=f.array[_],p[_]=g.array[_]*x;for(let _=0;_<l;_++)if(d[_]>0){let y=Math.min(Math.floor(d[_]),c-2),v=d[_]-y;m.set([i+y,i+y+1,0,0],_*4),p.set([1-v,v,0,0],_*4)}t.setAttribute("skinIndex",new Ct(m,4)),t.setAttribute("skinWeight",new Ct(p,4)),this.bones=this.rest.map(()=>({matrixWorld:new mt})),this.inverse=this.rest.map(_=>new mt().makeTranslation(-_.x,-_.y,-_.z)),this.p=this.rest.map(Sn),this.q=this.rest.map(Sn),this.g=this.rest.map(Sn),this.g0=this.rest.map(Sn),this.a=this.rest.map(Sn),this.v=this.rest.map(Sn),this.dv=this.rest.map(Sn),this.len=this.rest.map((_,y)=>y?_.distanceTo(this.rest[y-1]):0),this.ready=!1,this.t=0}reset(){this.ready=!1}goals(){this.rest.forEach((t,e)=>{let n=this.g[e].set(0,0,0);for(let[i,s]of this.w[e])n.addScaledVector(wm.copy(t).applyMatrix4(this.skin(i)),s)})}update(t,e){let{o:n,p:i,q:s,g:o,g0:a,rest:l}=this,c=i.length;if(this.goals(),!this.ready||o[0].distanceTo(a[0])>.6){for(let m=0;m<c;m++)i[m].copy(o[m]),a[m].copy(o[m]),s[m].set(0,0,0),this.v[m].set(0,0,0);this.ready=!0}let h=Math.max(1,Math.ceil(t*240)),u=t/h,d=w1.setFromRotationMatrix(this.skin(this.main)),f=E1.fromArray(n.norm).applyQuaternion(d);this.t+=t;let g=A1.copy(Tm).applyQuaternion(d).negate().add(Tm).multiplyScalar(9.8*n.grav),x=1-Math.exp(-20*t);if(t>0)for(let m=1;m<c;m++){let p=this.dv[m].subVectors(o[m],a[m]).divideScalar(t).sub(this.v[m]).multiplyScalar(x);this.v[m].add(p)}if(t>0)for(let m=1;m<=h;m++){i[0].lerpVectors(a[0],o[0],m/h);for(let p=1;p<c;p++){let _=p/(c-1),y=Mf.lerpVectors(a[p],o[p],m/h),v=bf.subVectors(o[p],a[p]).divideScalar(t);this.a[p].copy(i[p].addScaledVector(v,u*n.follow)),s[p].multiplyScalar(Math.exp(-n.damp*u)),s[p].addScaledVector(wm.subVectors(y,i[p]),n.shape*u).addScaledVector(g,u*_).addScaledVector(this.dv[p],-(1-n.follow)/h).addScaledVector(e,n.wind*_*u*(1+.6*Math.sin(this.t*7+p))),i[p].addScaledVector(s[p],u)}for(let p=0;p<3;p++)for(let _=1;_<c;_++){let y=_/(c-1),v=Mf.lerpVectors(a[_],o[_],m/h),b=this.len[_];i[_].sub(i[_-1]).setLength(b).add(i[_-1]);let S=bf.subVectors(i[_],v),E=S.dot(f);E<0&&(i[_].addScaledVector(f,-E),S.subVectors(i[_],v));let A=S.length(),M=n.far*y;A>M*.6&&i[_].copy(v).addScaledVector(S,M*(.6+.4*Math.tanh((A/M-.6)/.4))/A)}for(let p=1;p<c;p++)s[p].subVectors(i[p],this.a[p]).divideScalar(u)}for(let m=0;m<c;m++){a[m].copy(o[m]);let p=Math.max(m-1,0),_=Math.min(m+1,c-1),y=Mf.subVectors(o[_],o[p]).normalize(),v=bf.subVectors(i[_],i[p]).normalize();this.bones[m].matrixWorld.compose(i[m],R1.setFromUnitVectors(y,v).multiply(d),T1)}}},Mf=Sn(),bf=Sn(),A1=Sn(),R1=new jt,Tm=new D(0,-1,0);var C1=.6,I1=.016,P1=.04,L1={casual:"\u{1F455}",bikini:"\u{1F459}",pareo:"\u{1F33A}",sport:"\u{1F3C3}",hoodie:"\u{1F9E2}",sundress:"\u{1F452}",knit:"\u{1F9F6}",coat:"\u{1F9E3}",office:"\u{1F4BC}",cafe:"\u2615",yukata:"\u{1F386}",dress:"\u2728",pajama:"\u{1F319}"},D1={id:"casual",label:"T\u30B7\u30E3\u30C4\u3068\u30B8\u30FC\u30F3\u30BA",tints:{}};function Am(r){let t=new DataView(r);if(t.getUint32(0,!0)!==827804481)throw new Error("\u670D\u306E\u30D5\u30A1\u30A4\u30EB\u304C\u8AAD\u3081\u307E\u305B\u3093");let e=t.getUint32(4,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(r,8,e))),i=8+e;return{h:n,at:(s,[o,a])=>new s(r,i+o,a)}}function Rm(r,t){let e=new de,n=r.n,i=t(Uint16Array,r.pos),s=new Float32Array(n*3),[o,a]=r.box;for(let f=0;f<n*3;f++)s[f]=o[f%3]+i[f]/65535*(a[f%3]-o[f%3]);let l=t(Uint8Array,r.col),c=new Float32Array(n*3),h=new Float32Array(n);for(let f=0;f<n;f++){for(let g=0;g<3;g++)c[f*3+g]=l[f*4+g]/255*1.27;h[f]=l[f*4+3]/255}let u=t(Int8Array,r.nrm),d=new Float32Array(n*3);for(let f=0;f<n;f++)for(let g=0;g<3;g++)d[f*3+g]=u[f*4+g]/127;return e.setAttribute("position",new Ct(s,3)),e.setAttribute("normal",new Ct(d,3)),e.setAttribute("color",new Ct(c,3)),e.setAttribute("_ow",new Ct(h,1)),e.setAttribute("uv",r.uv?new Ct(t(Uint16Array,r.uv),2,!0):new Ct(new Float32Array(n*2),2)),e.setAttribute("skinIndex",new Ct(t(Uint8Array,r.ji),4)),e.setAttribute("skinWeight",new Ct(t(Uint8Array,r.jw),4,!0)),e.setIndex(new Ct(n<65536?t(Uint16Array,r.idx):t(Uint32Array,r.idx),1)),Nc(e)}var U1={sundress:{shape:12},knit:{shape:26,bend:2e-4},coat:{shape:34,bend:6e-5,air:3},cafe:{shape:16},yukata:{shape:20,bend:3e-4,air:3,sit:1.2,pinch:.4},dress:{shape:7,air:5},pareo:{shape:8}},Cm={casual:{of:/Shirt/,from:1.07,flare:.01},hoodie:{of:/Hoodie/,flare:.004,wave:.2,blouse:.009,shape:130},knit:{of:/Sweater/,flare:.005,wave:.3,blouse:.008,shape:110},office:{of:/Jacket/,flare:.013,wave:.25,shape:150,bend:6e-5},pajama:{of:/PajamaTop/,flare:.013,wave:.5,shape:60}},N1=(r,t)=>{let e=r.attributes.skinIndex.array,n=r.attributes.skinWeight.array,i=t.map(s=>s.startsWith("Skirt"));if(!i.includes(!0))return!1;for(let s=0;s<e.length;s++)if(i[e[s]]&&n[s]>3)return!0;return!1},Oc=class{constructor(t,e,n){this.ch=t,this.base=e+"wear/",this.ver=n,this.id="casual",this.tint=null,this.shown=!0,this.cache=new Map,this.dynamic=[],this.wind=new D,this.lift=0,this.want=0,this.casual={top:[],shoes:[]},t.model.traverse(i=>{if(!i.isSkinnedMesh)return;let s=i.name+"|"+(i.parent?.name||"");/Akane_Shoes/.test(s)?this.casual.shoes.push(i):/Akane_(Shirt|Jeans|Arms|Ankles|Neck)/.test(s)&&this.casual.top.push(i)}),this.inv={};for(let i of t.skins)i.skeleton.bones.forEach((s,o)=>{this.inv[s.name]||=i.skeleton.boneInverses[o]});this.tmp={}}async index(){return this.idx||=(async()=>{let t=await(await fetch(this.base+"wear.json"+this.ver)).json();return this.info=t,this.list=[D1,...t.list].map(e=>({...e,icon:L1[e.id]||"\u{1F457}"})),this.legs=t.legs,this.sleeves=Object.fromEntries(t.bones.map(e=>[e.n,new Uc(e,n=>this.skin(n))])),this.plain(),this.list})()}plain(){let t=g=>this.casual.top.filter(x=>g.test(x.name+"|"+(x.parent?.name||""))&&x.material.uniforms?.uShade),[e]=t(/Akane_Shirt/),[n]=t(/Akane_Jeans/);if(!e||!n)return;let i=e.skeleton.bones.map(g=>g.name),s=Cm.casual,o=e.geometry,a=this.casual.top.filter(g=>g.geometry===o),l=t(/Akane_(Arms|Neck|Ankles)/),c=new Float32Array(o.attributes.position.count);for(let g=0;g<c.length;g++)o.attributes.position.array[g*3+1]<1.02&&(c[g]=1);let h=[Pc("Tee",o,c),Pc("Jeans",n.geometry)],u=Rc(this.legs,Cc(n.geometry,n.skeleton.bones.map(g=>g.name)));for(let g of[n,...l])g.geometry.setAttribute("aOver",new Ct(g===n?new Uint8Array(g.geometry.attributes.position.count):Lc(g.name.startsWith("Akane_")?g.name:"Akane_Skin",g.geometry,h),1,!0)),g.material.defines.LAYER||(g.material.defines.LAYER=1,Object.assign(g.material.uniforms,Ic()),g.material.needsUpdate=!0);let d=new fa([o],i,u,g=>this.skin(g),{...s,inner:[n.geometry]}),f=new ds([...e.skeleton.bones,...d.bones],[...e.skeleton.boneInverses,...d.inverse]);for(let g of a)g.bind(f,g.bindMatrix);this.tee={hem:d,lit:[n.material],low:[]},this.id==="casual"&&!this.now&&(this.dynamic=[d])}skin(t){return(this.tmp[t]||=new mt).multiplyMatrices(this.ch.bones[t].matrixWorld,this.inv[t])}joint(t){return new D().setFromMatrixPosition(this.inv[t].clone().invert()).toArray()}async file(t){let e=await fetch(this.base+t+this.ver);if(!e.ok)throw new Error(t+" "+e.status);return e.arrayBuffer()}skeleton(t,e){let n=[],i=[];for(let s of t){let o=this.sleeves[s],a=s.startsWith("Skirt")?"Hips":s;n.push(o||this.ch.bones[a]),i.push(o?o.rest:this.inv[a])}return e&&(n.push(...e.bones),i.push(...e.inverse)),new ds(n,i)}mesh(t,e,n,i,s){let o=(l,c)=>{let h=new Hi(e,l);return h.bind(n,F1),h.frustumCulled=!1,h.name=(c?"line_":"wear_")+t.name,c?(this.ch.outlines.push(h),this.ch.lineOff&&h.layers.set(5)):h.castShadow=!0,s.add(h),h},a=o(i);return t.line&&(i.userData.line=o(Dc({w:t.line.w,mat:"line_"+t.name,color:new nt(t.line.color).toArray()},i.defines.TUCK,!1,!0),!0).material),a}async body(){return this.bd||=(async()=>{let{h:t,at:e}=Am(await this.file("body.bin"));this.bodyJoints=t.joints;let n=new Ue,i={},s=this.skeleton(t.joints);n.visible=!1;for(let o of t.meshes){let a=Rm(o,e),l=a.index.array;a.setAttribute("aOver",new Ct(new Uint8Array(a.attributes.position.count),1,!0)),a.setAttribute("aTuck",new Ct(new Uint8Array(a.attributes.position.count),1,!0));let c=fo(o.mat.name,o.mat,{},!0,{TUCK:1,LAYER:1});this.mesh(o,a,s,c,n),i[o.name]={g:a,full:l,mat:c}}return this.parts=i,this.ch.model.add(n),{G:n,parts:i}})()}async load(t){return this.cache.has(t)||this.cache.set(t,(async()=>{let{h:e,at:n}=Am(await this.file(t+".bin")),i=new Yi,s={},o=new Ue,a=e.meshes.map(E=>Rm(E,n));o.visible=!1;let l=null,c=a.filter(E=>N1(E,e.joints));c.length&&(this.sec||=Rc(this.legs,Cc((await this.body()).parts.Akane_Body.g,this.bodyJoints)),l=new dr(c,e.joints,this.sec,E=>this.skin(E),e.cloth||U1[t]),l.hands=["L","R"].map(E=>({bone:"Hand_"+E,a:this.joint("Hand_"+E),b:this.joint("Middle1_"+E)})));let h=Cm[t],u=h?e.meshes.flatMap((E,A)=>h.of.test(E.name)?[a[A]]:[]):[],d=this.layers(e.meshes.map(E=>E.name),a,e.joints,h);l&&a.forEach((E,A)=>{e.meshes[A].name==="Inner"&&this.slim(E)});let f=null,g=null;u.length&&(this.sec||=Rc(this.legs,Cc((await this.body()).parts.Akane_Body.g,this.bodyJoints)),f=new fa(u,e.joints,this.sec,E=>this.skin(E),{...h,inner:a.filter((E,A)=>/Pants|Slacks|Shorts|Pleats/.test(e.meshes[A].name))},l),g=this.skeleton(e.joints,f));let x=this.skeleton(e.joints,l),m=[],p={};for(let E of new Set((Sf[t]||[]).map(A=>A.of))){let A=e.meshes.findIndex(R=>R.name===E);if(A<0)continue;let M=Ef(a[A]),w=[],P=e.joints.length;for(let R of Sf[t].filter(N=>N.of===E))w.push(new Fc(a[A],e.joints,R,P,N=>this.skin(N),M)),P+=R.points;p[E]=this.skeleton(e.joints,{bones:w.flatMap(R=>R.bones),inverse:w.flatMap(R=>R.inverse)}),m.push(...w)}await Promise.all([...new Set(e.meshes.flatMap(E=>[E.tex,E.ntex]).filter(Boolean))].map(async E=>{let A=await i.loadAsync(this.base+E+".webp"+this.ver);A.flipY=!1,A.colorSpace=Fn,A.anisotropy=4,s[E]=A}));let _={},y=[],v=[],b=l?l.low<.3?[l.low+.02,.98,P1]:[l.low-.1,.98,I1]:[0,0,0];for(let[E,A]of e.meshes.entries()){let M=fo(A.mat.name,{...A.mat,map:A.tex,normalMap:A.ntex},s,!0,{TINT:1,LAYER:1});M.uniforms.uK.value=e.k,_[A.g]=[M,A.mat.color],this.mesh(A,a[E],p[A.name]||(u.includes(a[E])?g:x),M,o),/Pants|Slacks|Shorts|Tights|Leggings|Inner|Socks/.test(A.name)&&!c.includes(a[E])&&this.behind(M,b),(f&&!u.includes(a[E])?y:c.includes(a[E])||u.includes(a[E])?[]:v).push(M)}let S=Object.fromEntries(Object.entries(e.tuck).map(([E,A])=>[E,n(Uint8Array,A).slice()]));if(l&&!l.open){let E=(await this.body()).parts;for(let[A,M]of Object.entries(S)){let w=E[A].g.attributes.position.array;for(let P=0;P<M.length;P++){let R=w[P*3+1];M[P]<220&&R<.84&&Math.abs(w[P*3])<.24&&(M[P]=l.low<.3&&R>l.low+.2?255:Math.max(M[P],220*en(l.low+.1,l.low+.25,R)))}}}return this.ch.model.add(o),{h:e,G:o,mats:_,sk:x,hsk:g,fsk:p,flaps:m,drape:l,hem:f,over:d,lit:y,low:v,back:b,tuck:S,last:performance.now()}})().catch(e=>{throw this.cache.delete(t),e})),this.cache.get(t)}behind(t,e){t.uniforms.uBack.value.fromArray(e),t.userData.line?.uniforms.uBack.value.fromArray(e)}async skinOver(t){let e=await this.body();for(let[n,{g:i,mat:s}]of Object.entries(e.parts))this.behind(s,t.back),t.skin||={},i.setAttribute("aOver",new Ct(t.skin[n]||=Lc(n,i,t.over),1,!0))}layers(t,e,n,i){let s=e.map((o,a)=>{let l=o.attributes.skinIndex.array,c=o.attributes.skinWeight.array,h=o.attributes.position.array,u=new Float32Array(h.length/3),d=n.map(x=>x.startsWith("Skirt")),f=n.map(x=>/Arm|Hand|Fore|Sleeve/.test(x)),g=i?.of.test(t[a]);for(let x=0;x<u.length;x++){let m=0;for(let p=0;p<4;p++)d[l[x*4+p]]&&(u[x]+=c[x*4+p]/255),f[l[x*4+p]]&&c[x*4+p]&&(m=1);g&&!m&&h[x*3+1]<1&&(u[x]=1)}return Pc(t[a],o,u)});return e.forEach((o,a)=>{let l=Lc(t[a],o,s);/Hoodie|Sweater|Jacket|PajamaTop|Coat|Blouse|CafeShirt/.test(t[a])&&this.pit(o,l),o.setAttribute("aOver",new Ct(l,1,!0))}),s}slim(t){let e=t.attributes.position.array,n=e.length/3,i=[[0,0,0],[0,0,0]],[s,o]=[.88,1.02];for(let a=0;a<n;a++)if(e[a*3+1]<s){let l=i[e[a*3]<0?1:0];l[0]+=e[a*3],l[1]+=e[a*3+2],l[2]++}if(!(!i[0][2]||!i[1][2]))for(let a=0;a<n;a++){let l=e[a*3+1],c=i[e[a*3]<0?1:0],h=en(s,o,l),u=c[0]/c[2]*(1-h)-e[a*3],d=c[1]/c[2]-e[a*3+2],f=.014*(1-h)/(Math.hypot(u,d)||1);e[a*3]+=u*f,e[a*3+2]+=d*f}}pit(t,e){let n=t.attributes.position.array;for(let i of["UpperArm_L","UpperArm_R"]){let[s,o,a]=this.joint(i),l=t.attributes._ow;for(let c=0;c<e.length;c++){let h=Math.hypot((n[c*3]-s*.93)/.05,(n[c*3+1]-o+.075)/.05,(n[c*3+2]-a)/.06);h<1&&(e[c]=Math.max(e[c],Math.round((1-h)*200))),h<2.4&&(l.array[c]=h<2?h/2-1.001:l.array[c]*en(2,2.4,h))}}return e}color(t,e){let n=t.h.tints[e]||{};for(let[i,[s,o]]of Object.entries(t.mats))s.uniforms.uTint.value.set(n[i]||o).convertLinearToSRGB()}async set(t,e=null){await this.index();let n=++this.want,i=this.list.find(c=>c.id===t)||this.list[0];t=i.id;let s=Object.keys(i.tints);e=s.includes(e)?e:s[0]??null;let o=t==="casual"?null:await this.load(t),a=o?await this.body():null;if(n!==this.want)return!1;if(o&&(this.color(o,e),o.last=performance.now(),this.id!==t))for(let[c,{g:h,full:u}]of Object.entries(a.parts)){let d=o.tuck[c],f=h.attributes.aTuck;f.array.set(d),h.userData.from.forEach(([x,m],p)=>{f.array[h.userData.base+p]=(f.array[x]+f.array[m])/2}),f.needsUpdate=!0;let g=[];for(let x=0;x<u.length;x+=3)(f.array[u[x]]<255||f.array[u[x+1]]<255||d[u[x+2]]<255)&&g.push(u[x],u[x+1],u[x+2]);h.setIndex(new Ct(new u.constructor(g),1))}if(o&&await this.skinOver(o),n!==this.want)return!1;let l=this.id!==t;if(this.id=t,this.tint=e,this.now=o,this.lift=o?o.h.lift/1e3:0,this.stride=o?o.h.stride:1,this.dynamic=[],o){o.drape&&(l&&o.drape.reset(),this.dynamic.push(o.drape)),o.hem&&(l&&o.hem.reset(),this.dynamic.push(o.hem));for(let c of o.flaps)l&&c.reset(),this.dynamic.push(c);for(let c of Object.keys(this.sleeves))o.h.joints.includes(c)&&(l&&this.sleeves[c].reset(),this.dynamic.push(this.sleeves[c]))}else this.tee&&(this.dynamic=[this.tee.hem],l&&this.tee.hem.reset());return this.show(this.shown),this.trim(),!0}show(t){this.shown=t;let e=this.now;for(let n of this.casual.top)n.visible=t&&!e;for(let n of this.casual.shoes)n.visible=t&&(!e||e.h.base.includes("Akane_Shoes"));this.bd?.then(n=>{n.G.visible=t&&!!this.now});for(let n of this.cache.values())n.then(i=>{i.G.visible=t&&i===this.now}).catch(()=>{})}async trim(){let t=[];for(let[e,n]of this.cache){let i=await n.catch(()=>null);i&&t.push([e,i])}t.sort((e,n)=>n[1].last-e[1].last);for(let[e,n]of t.slice(4))n!==this.now&&(this.cache.delete(e),n.G.removeFromParent(),n.G.traverse(i=>{if(!i.isMesh)return;i.geometry.dispose(),i.material.uniforms.uMap?.value?.dispose(),i.material.uniforms.uNormal?.value?.dispose(),i.material.dispose();let s=this.ch.outlines.indexOf(i);s>=0&&this.ch.outlines.splice(s,1)}),n.sk.dispose(),n.hsk?.dispose(),Object.values(n.fsk).forEach(i=>i.dispose()))}update(t){for(let e of this.dynamic)if(e instanceof dr){e.wind.copy(this.wind).multiplyScalar(this.gust()),e.floor.copy(this.ch.root.position),e.floor.y-=this.lift+(this.ch.air||0),e.up.copy(this.ch.feet.n),e.seat=this.ch.chair?.box||null;{let n=this.ch.vigor||0,i=e.seat?0:e.low<.3?n>.9?C1:0:n,s=e.keep||0;e.keep=s+(i-s)*(1-Math.exp(-(i>s?30:5)*t))}e.update(t)}else e.update(t,this.wind);this.shade()}shade(){let t=this.now||this.tee;if(!t)return;let e=t.hem||t.drape,n=(i,s)=>{if(!i||!s.length)return;let o=s[0].uniforms;_m(i,o);for(let a of s)a.uniforms.uHem=o.uHem,a.uniforms.uHemInv=o.uHemInv,a.uniforms.uHemK=o.uHemK,a.uniforms.uHemT=o.uHemT};if(n(e,t.hem?t.lit:t.low),t.drape){let i=this.skins||=[];this.parts&&!i.length&&i.push(...Object.entries(this.parts).filter(([s])=>/Body|Leg/.test(s)).map(([,s])=>s.mat)),n(t.drape,i)}}gust(){let t=performance.now()/1e3;return .35+.65*(.5+.5*Math.sin(t*1.3)*Math.sin(t*.47+1))}get drape(){return this.now?.drape||null}get hem(){return(this.now||this.tee)?.hem||null}reset(){this.drape?.reset(),this.hem?.reset(),this.now?.flaps.forEach(t=>t.reset());for(let t of Object.values(this.sleeves||{}))t.reset()}},F1=new mt;var fe={radius:.0185,max:[.0085,.0032,.005],rest:0,spread:0,near:0,side:[.95,1.35],tall:[.7,1.1],speed:24,bounce:.86,pupil:.07,light:-.2,sway:.001,swaySpeed:15,swayBounce:.26,tiny:[.01,.006],lid:.62},Im={Wide:[.9,.84,.92,0],EyeSad:[1.03,1.08,1.2,1],Smile:[1,1.05,1.08,.15],EyeAngry:[.97,.9,.86,0],HalfLid:[1,1.04,.95,0]},nn=qt.clamp,wf=()=>new D,Tf=qt.smoothstep,Pm=(r,t)=>r/Math.pow(1+Math.pow(Math.abs(r)/t,4),.25),po=class{constructor(t=0){this.x=t,this.v=0}to(t,e,n,i){for(let s=Math.max(1,Math.ceil(i*240)),o=i/s;s--;)this.v+=(e*e*(t-this.x)-2*n*e*this.v)*o,this.x+=this.v*o;return this.x}set(t){this.x=t,this.v=0}},kc=class{hit(t,e,n){let[i,s,o,a]=this.ball,[l,c,h]=this.ball2,u=t.c.z-fe.radius,d=Math.tan(e)*t.s,f=Math.tan(n)/Math.cos(e),g=t.c.x*t.s,x=0,m=0;for(let p=0;p<6;p++){let _=g+x-i,y=t.c.y+m-s,v=o-a*_-h*(1-Math.sqrt(nn(1-(_/l)**2-(y/c)**2,.06,1))),b=nn(v-u,.006,.03);x=.5*x+.5*nn(d*b,-.014,.014),m=.5*m+.5*nn(f*b,-.012,.012)}return[x*t.s,m]}constructor(t,e){this.ch=t,this.on=!0,this.target=null,this.dark=0,this.snap=!0,this.t=0,this.next=1,this.off=[0,0],this.lid=0,this.wide=0,this.weight=0,this.fear=[1,1,1,0];let n=e.eye;this.ball=n.ball,this.ball2=n.ball2,this.eyes=[1,-1].map(s=>({s,c:wf().set(n.c[0]*s,n.c[1],n.front),x:new po,y:new po(fe.rest),lx:new po,ly:new po,out:{x:0,y:0},parts:{}})),t.model.traverse(s=>{let o=/Akane_Eye_([LR])_(Iris|Pupil|Ring|Light)/.exec(s.name);o&&s.material.uniforms?.uEyeM&&(this.eyes[o[1]==="L"?0:1].parts[o[2]]=s.material.uniforms)});for(let s of this.eyes)for(let o of Object.values(s.parts))o.uEyeC.value.set(n.c[0],n.c[1],s.s),o.uBall.value.fromArray(n.ball),o.uBall2.value.fromArray(n.ball2),o.uEyeLo.value=n.lo;let i=t.skins[0].skeleton;this.bone=i.bones.findIndex(s=>s.name==="Head"),this.sk=i,this.M=new mt,this.I=new mt,this.hq=null,this.hy=null,this.p=wf(),this.w=wf()}update(t){let{ch:e,M:n,I:i}=this;n.multiplyMatrices(this.sk.bones[this.bone].matrixWorld,this.sk.boneInverses[this.bone]),i.copy(n).invert(),this.t+=t;let s=this.on&&this.target?1:0,o=[[0,0],[0,0]];if(this.target){let m=this.p.copy(this.target).applyMatrix4(i),p=Math.atan2(m.x,m.z-this.eyes[0].c.z),_=Math.atan2(m.y-this.eyes[0].c.y,Math.hypot(m.x,m.z-this.eyes[0].c.z));s*=(1-Tf(Math.abs(p),...fe.side))*(1-Tf(Math.abs(_),...fe.tall)),this.eyes.forEach((y,v)=>{let b=m.x-y.c.x,S=m.y-y.c.y,E=m.z-y.c.z;o[v]=[qt.lerp(p,Math.atan2(b,E),fe.near),Math.atan2(S,Math.hypot(b,E))]})}this.weight=this.snap?s:qt.damp(this.weight,s,9,t),this.slow=this.snap?o[0][0]*s:qt.damp(this.slow,o[0][0]*s,2.5,t),Math.abs(o[0][0]*s-this.slow)>.3&&this.t-(this.shut||-9)>1.6&&(this.shut=this.t,e.canBlink&&e.blinkP<0&&Math.random()<.6&&(e.blinkT=0)),(this.next-=t)<0&&(this.next=.5+Math.random()*1.9,this.off=[(Math.random()*2-1)*fe.tiny[0],(Math.random()*2-1)*fe.tiny[1]]);let a=new jt().setFromRotationMatrix(n),l=this.w.setFromMatrixPosition(n).y,c=0,h=0;if(this.hq&&t>0&&!this.snap){let m=this.hq.clone().invert().multiply(a),p=m.w<0?-2:2;c=nn(-m.y*p/t*35e-5,-1,1)*1,h=nn(m.x*p/t*35e-5-(l-this.hy)/t*.0016,-1,1)}this.hq=a,this.hy=l;let u=[1,1,1,0];for(let m in Im){let p=nn(e.face[m]||0,0,1);for(let _=0;_<4;_++)u[_]+=(Im[m][_]-(_<3?1:0))*p}this.target&&(u[1]*=1+.07*(1-Tf(this.p.distanceTo(this.eyes[0].c),.45,1.3))),u[1]*=1+.08*this.dark;let d=nn(e.lidNow||0,0,1),f=nn(e.face.Wide||0,0,1),g=.003*nn(e.face.HalfLid||0,0,1)+.0026*nn(e.face.EyeAngry||0,0,1)+.004*this.lid;for(let[m,p]of this.eyes.entries()){let _=this.weight,[y,v]=this.hit(p,nn(o[m][0]*_,-.9,.9)+this.off[0],nn(o[m][1]*_,-.8,.8)+this.off[1]),b=Pm(y,fe.max[0])+fe.spread*p.s,S=Pm(v,v>0?fe.max[1]:fe.max[2])+fe.rest-.001*f;this.snap&&(p.x.set(b),p.y.set(S));let E=p.x.to(b,fe.speed,fe.bounce,t),A=p.y.to(S,fe.speed,fe.bounce,t);p.out.x=E,p.out.y=A;let M=et=>fe.sway*Math.tanh(et/fe.sway),w=M(p.lx.to(nn(c-p.x.v*.02,-.004,.004),fe.swaySpeed,fe.swayBounce,t)),P=M(p.ly.to(nn(h-p.y.v*.02,-.004,.004),fe.swaySpeed,fe.swayBounce,t)),R=u[3],N=this.t,F=R*22e-5*Math.sin(N*5.3+m),O=R*18e-5*Math.sin(N*7.1+m*2),I=1-.07*(E/fe.max[0])**2,G=1-.07*d,z=-7e-4*d,Z=(et,ht,Dt,ne,ue=ne)=>{let $t=p.parts[et];$t&&$t.uEyeM.value.set(ht,Dt,ne*I,ue*G)};Z("Iris",E,A+z,u[0]),Z("Ring",E,A+z,u[0]),Z("Pupil",E*(1+fe.pupil)-w*.18,(A-fe.rest)*(1+fe.pupil)+fe.rest+z-P*.18,u[0]*u[1]),Z("Light",E*(1+fe.light)+w+F,(A-fe.rest)*(1+fe.light)+fe.rest+z-g+P+O,u[0]*u[2]*(1+.05*R*Math.sin(N*6.1)))}let x=(this.eyes[0].out.y+this.eyes[1].out.y)/2-fe.rest+.001*f;this.lid=nn(-x*fe.lid/.0148,0,.3),this.wide=nn(x*fe.lid/.0045,0,.45),this.snap=!1}};var Qt=(r=0,t=0,e=0)=>new D(r,t,e),wn=()=>new jt,En=qt.clamp,Lm=qt.damp,Pe=Math.PI/180,pn=qt.smoothstep,hi={dip:[.77,.75,.75,.57],drag:[[1,2,.07],[2,3,.15],[3,4,.22],[1,3,.02],[2,4,.05]],freq:[8.5,7.6,6.6,7],thumb:7.5,zeta:.62,lag:.42,sway:.01,drift:2.6,flex:[-18,92],pip:[-2,108],spread:17,r:[.008,.0068,.0054],coin:{r:.0125,thick:.0019,sec:.25}},Dm=["Index","Middle","Ring","Little"],O1=[-1,-.25,.55,1];var Zn=[80,96,0],Af={open:{f:[[0,4,7],[0,4,3],[0,5,5],[-2,7,9]],thumb:{rest:[-4,16,2,0,0]}},peace:{f:[[2,4,11],[3,4,-9],Zn,Zn],thumb:{to:["Ring",1,1,.4]}},ok:{f:[[50,46,0],[2,8,3],[-4,8,6],[-10,8,10]],thumb:{to:["Index",2,-1,.55]}},fox:{f:[[-4,4,4],[62,26,0],[62,26,0],[-8,5,6]],thumb:{to:["Middle",2,-1,.6]}},point:{f:[[0,3,0],Zn,Zn,Zn],thumb:{to:["Middle",1,1,.4]}},heart:{f:[[34,34,0],Zn,Zn,Zn],thumb:{to:["Index",1,-1,.62]}},fist:{f:[Zn,Zn,Zn,Zn],thumb:{to:["Middle",1,1,.3]}},pinch:{f:[[52,40,0],[50,52,0],[66,88,0],[68,90,0]],thumb:{to:["Middle",2,-1,.5]}}},As=[{id:"peace",label:"\u30D4\u30FC\u30B9",icon:"\u270C\uFE0F",arm:"Sign",sec:3.2,face:"smile"},{id:"fox",label:"\u304D\u3064\u306D",icon:"\u{1F98A}",arm:"Sign",sec:3.8,turn:14,face:"normal"},{id:"ok",label:"OK",icon:"\u{1F44C}",arm:"Sign",sec:3,turn:52,face:"smile"},{id:"heart",label:"\u6307\u30CF\u30FC\u30C8",icon:"\u{1FAF0}",arm:"Sign",sec:3,turn:40,face:"smile"},{id:"count",label:"\u6307\u6298\u308A",icon:"\u{1F590}\uFE0F",arm:"Sign",sec:6.4,face:"normal"},{id:"ripple",label:"\u6307\u306E\u6CE2",icon:"\u{1F30A}",arm:"Sign",sec:5.2,face:"normal"},{id:"snap",label:"\u3071\u3061\u3093",icon:"\u{1F3B5}",arm:"Snap",sec:1.4,face:"normal"},{id:"coin",label:"\u30B3\u30A4\u30F3",icon:"\u{1FA99}",arm:"Coin",sec:8.4,face:"normal"}],zc=class{constructor(t,e){this.ch=t;let n=l=>Qt(l[0],l[2],-l[1]),i=Object.fromEntries(Object.entries(e.hand).map(([l,c])=>[l,n(c)])),s=t.skins[0].skeleton,o=Object.fromEntries(e.bones.map(l=>[l.n,l])),a=l=>{let c=s.boneInverses[s.bones.indexOf(t.bones[l])].clone().invert(),h=Qt(),u=wn();return c.decompose(h,u,Qt()),{p:h,q:u}};this.hands=["L","R"].map(l=>{let c=l==="L"?1:-1,h=m=>c>0?m.clone():Qt(m.x,-m.y,-m.z),u=m=>Qt(m.x*c,m.y,m.z),d=t.bones["Hand_"+l],f=a("Hand_"+l),g={s:l,k:c,bone:d,inv:s.boneInverses[s.bones.indexOf(d)],flex:h(i.flex),side:h(i.side),along:u(i.along),roll:h(i.along),tax:h(i.thumb),back:u(i.side),q0:null,w0:Qt(),p0:Qt(),v0:Qt(),hot:0},x=m=>[1,2,3].map(p=>{let _=m+p+"_"+l,y=t.bones[_],v=a(_),b=p===1?f:a(m+(p-1)+"_"+l);return{b:y,pre:b.q.clone().invert(),post:v.q.clone(),preI:b.q.clone(),postI:v.q.clone().invert(),h:v.p.clone(),t:n(o[_].t)}});return g.f=Dm.map((m,p)=>({n:m,i:p,j:x(m),x:new Float64Array(4),v:new Float64Array(4),g:new Float64Array(4),R:[wn(),wn(),wn()],P:[Qt(),Qt(),Qt(),Qt()]})),g.t={n:"Thumb",j:x("Thumb"),x:new Float64Array(5),v:new Float64Array(5),g:new Float64Array(5),hold:0,R:[wn(),wn(),wn()],P:[Qt(),Qt(),Qt(),Qt()]},g.palm=g.back.clone().negate(),g.tpalm=g.tax.clone().cross(g.t.j[2].t.clone().sub(g.t.j[1].h).normalize()),g}),this.trick=null,this.t=0,this.time=0,this.mix=0,this.rub=6,this.coin=null,this.tap=0,this.w=0}start(t){this.trick=As.find(e=>e.id===t)||null,this.t=0,this.snapped=!1}end(){this.trick=null}fk(t,e){let{j:n,x:i,R:s,P:o}=e,a=Ts,l=da;s[0].setFromAxisAngle(t.side,i[3]).multiply(a.setFromAxisAngle(t.flex,i[0])),s[1].copy(s[0]).multiply(a.setFromAxisAngle(t.flex,i[1])),s[2].copy(s[1]).multiply(a.setFromAxisAngle(t.flex,i[2])),o[0].copy(n[0].h);for(let c=0;c<3;c++)o[c+1].copy(l.copy(n[c].t).sub(n[c].h)).applyQuaternion(s[c]).add(o[c]);return o}tk(t,e=t.t.x){let{j:n,R:i,P:s}=t.t,o=Ts,a=da;i[0].setFromAxisAngle(t.roll,e[0]).multiply(o.setFromAxisAngle(t.side,-e[1])).multiply(o.setFromAxisAngle(t.tax,e[2])),i[1].copy(i[0]).multiply(o.setFromAxisAngle(t.tax,e[3])),i[2].copy(i[1]).multiply(o.setFromAxisAngle(t.tax,e[4])),s[0].copy(n[0].h);for(let l=0;l<3;l++)s[l+1].copy(a.copy(n[l].t).sub(n[l].h)).applyQuaternion(i[l]).add(s[l]);return s}pad(t,e){let{P:n,R:i}=t.t;return e.copy(n[2]).lerp(n[3],.62).add(da.copy(t.tpalm).applyQuaternion(i[2]).multiplyScalar(.0068))}on(t,e,n,i,s,o){return this.fk(t,e),o.copy(e.P[n]).lerp(e.P[n+1],s).add(da.copy(t.back).applyQuaternion(e.R[n]).multiplyScalar(i*(hi.r[n]+.001)))}reach(t,e,n){let i=[.5,.3,.35,.3,.3],s=Qt(),o=Qt(),a=[];for(let l=0;l<5&&(this.tk(t,n),this.pad(t,s),o.copy(e).sub(s),!(o.lengthSq()<1e-7));l++){let c=s.clone();for(let d=0;d<5;d++)n[d]+=.01,this.tk(t,n),a[d]=this.pad(t,Qt()).sub(c).multiplyScalar(100*i[d]),n[d]-=.01;let h=new Kt,u=[0,0,0,0,0,0,0,0,0];for(let d of a){let f=[d.x,d.y,d.z];for(let g=0;g<3;g++)for(let x=0;x<3;x++)u[g*3+x]+=f[g]*f[x]}u[0]+=4e-6,u[4]+=4e-6,u[8]+=4e-6,h.set(...u).invert(),o.applyMatrix3(h);for(let d=0;d<5;d++)n[d]=En(n[d]+En(a[d].dot(o)*i[d],-.35,.35),Bc[d][0]*Pe,Bc[d][1]*Pe)}return n}read(t){for(let n of t.f)for(let i=0;i<3;i++){let s=n.j[i],o=Ts.copy(s.preI).multiply(s.b.quaternion).multiply(s.postI),a=l=>2*Math.atan2((o.x*l.x+o.y*l.y+o.z*l.z)*(o.w<0?-1:1),Math.abs(o.w));n.g[i]=a(t.flex),i||(n.g[3]=a(t.side))}let e=t.t;e.g[0]=e.g[1]=0,e.j.forEach((n,i)=>{let s=Ts.copy(n.preI).multiply(n.b.quaternion).multiply(n.postI);e.g[2+i]=2*Math.atan2((s.x*t.tax.x+s.y*t.tax.y+s.z*t.tax.z)*(s.w<0?-1:1),Math.abs(s.w))}),e.to=null}sign(t,e,n=e,i=0,s=1){let o=qt.lerp;t.f.forEach((l,c)=>{let h=Af[e].f[c],u=Af[n].f[c],d=o(h[0],u[0],i)*Pe,f=o(h[1],u[1],i)*Pe,g=o(h[2],u[2],i)*Pe*Math.sign(O1[c])*t.k*t.k;l.g[0]=o(l.g[0],d,s),l.g[1]=o(l.g[1],f,s),l.g[2]=o(l.g[2],f*hi.dip[c],s),l.g[3]=o(l.g[3],g,s)});let a=Af[i<.5?e:n].thumb;if(a.to)t.t.to=[a.to,s*Math.abs(1-2*Math.min(i,1-i)*1)];else for(let l=0;l<5;l++)t.t.g[l]=o(t.t.g[l],a.rest[l]*Pe,s)}each(t,e,n,i,s=1){let o=t.f[e],a=qt.lerp;o.g[0]=a(o.g[0],n*Pe,s),o.g[1]=a(o.g[1],i*Pe,s),o.g[2]=a(o.g[2],i*hi.dip[e]*Pe,s)}tricks(t,e){let n=this.trick;if(!n||t.s!=="R")return;let i=this.t,s=pn(i,.1,.34)*(1-pn(i,n.sec-.42,n.sec-.12));if(n.id==="count"){let o=(i-.75)/.5;this.sign(t,"open","open",0,s);let a=c=>pn(o,c,c+.55)-pn(o,9-c,9.55-c);for(let c=0;c<4;c++){let h=a(c+1);this.each(t,c,4+78*h,6+90*h,s)}let l=a(0);t.t.fold=l,l>.01&&(t.t.to=[o<5?["Ring",0,-1,.1]:["Ring",0,-1,.1],l*s])}else if(n.id==="ripple"){this.sign(t,"open","open",0,s);let o=(i-.5)/1.35;for(let a=0;a<4;a++){let l=En(o%1*1.55-(3-a)*.16,0,1),c=o<0||o>3?0:.5-.5*Math.cos(2*Math.PI*l);this.each(t,a,2+76*c,6+84*c,s)}}else if(n.id==="snap"){let o=i<.6?0:pn(i,.6,.635);this.sign(t,"pinch","pinch",0,s),o&&(this.each(t,1,50+32*o,52+48*o,s),t.t.to=[["Index",1,-1,.5],s]),i>.62&&!this.snapped&&(this.snapped=!0,this.onsnap?.(this.at(t,1,Qt())))}else n.id==="coin"?this.roll(t,i,s):this.sign(t,n.id,n.id,0,s)}at(t,e,n){return this.fk(t,t.f[e]),this.world(t,n.copy(t.f[e].P[3]))}world(t,e){return e.applyMatrix4(t.inv).applyMatrix4(t.bone.matrixWorld)}roll(t,e,n){let i=hi.coin,s=3*i.sec+1,o=Math.max(0,e-.55)%s,a=o/i.sec;t.t.to=null;for(let l=0;l<4;l++){let c=u=>Math.exp(-(u*u)/.1),h=-15*c(a-(l-.45))+17*c(a-(l+.55));this.each(t,l,30+h*(a<3.7?1:0),46,n)}t.f.forEach((l,c)=>{l.g[3]*=1-n}),this.coinU=[o,n]}placeCoin(t){let e=hi.coin,n=this.trick;if(!n||n.id!=="coin"||!this.coinU){this.coin&&(this.coin.visible=!1);return}if(!this.coin){let f=new xi(e.r,e.r,e.thick,28).toNonIndexed(),g=new xi(e.r*1.09,e.r*1.09,e.thick*1.9,28),x=this.coin=new Ue;x.add(new ce(f,new gs({color:"#f1c15a",emissive:"#6b4312",emissiveIntensity:.35})),new ce(g,new Ve({color:"#7a4a2a",side:Oe}))),this.ch.root.parent.add(x)}let[i,s]=this.coinU,o=this.coin,a=(f,g=1)=>{let x=t.f[En(f,0,3)];return this.fk(t,x),Qt().copy(x.P[0]).lerp(x.P[1],.78).add(Qt().copy(t.back).applyQuaternion(x.R[0]).multiplyScalar(g*(hi.r[0]+e.thick*.8)))},l=i/e.sec,c=Qt().copy(t.along).applyQuaternion(t.f[1].R[0]),h=Qt(),u=Qt(),d=(f,g,x)=>{let m=x*x*(3-2*x),p=Math.PI*m,_=f.clone().add(g).multiplyScalar(.5),y=g.clone().sub(f).multiplyScalar(.5),v=y.clone().cross(c).normalize();v.dot(t.back)<0&&v.negate(),h.copy(_).addScaledVector(y,-Math.cos(p)).addScaledVector(v,Math.sin(p)*e.r*.8),u.copy(v).applyAxisAngle(c,(y.clone().cross(v).dot(c)>0?-1:1)*p)};if(l<3){let f=Math.floor(l);d(a(f),a(f+1),pn(l-f,.12,.95))}else{let f=(i-3*e.sec)/1,g=a(3),x=a(3,-1),m=a(0,-1),p=a(0),_=x.clone().sub(m).normalize();if(x.addScaledVector(t.palm,.01),m.addScaledVector(t.palm,.012),f<.28){let y=pn(f,0,.28)*Math.PI;h.copy(g).lerp(x,.5-.5*Math.cos(y)).addScaledVector(_,Math.sin(y)*.016),u.copy(t.back).applyAxisAngle(c,y*(_.clone().cross(t.back).dot(c)>0?1:-1))}else if(f<.74){let y=pn(f,.28,.74);h.copy(x).lerp(m,y),u.copy(t.palm)}else{let y=pn(f,.74,1)*Math.PI;h.copy(m).lerp(p,.5-.5*Math.cos(y)).addScaledVector(_,-Math.sin(y)*.017),u.copy(t.palm).applyAxisAngle(c,y*(_.clone().cross(t.back).dot(c)>0?1:-1))}f>.1&&(t.t.aim={p:h.clone().addScaledVector(t.palm,.003),w:s*pn(f,.1,.3)})}l<3&&(t.t.aim={p:a(0,-1).addScaledVector(t.palm,.014),w:s*(1-.6*pn(l,.1,.5)+.3*pn(l,2,3))}),o.visible=s>.05,o.scale.setScalar(En(s*1.6,.01,1)),this.world(t,o.position.copy(h)),u.normalize().transformDirection(Rf.copy(t.bone.matrixWorld).multiply(t.inv)),o.quaternion.setFromUnitVectors(da.set(0,1,0),u)}touch(t,e,n){let i=Rf.copy(t.bone.matrixWorld).multiply(t.inv),s=i.clone().invert(),o=e.map(h=>h.a?{a:h.a.clone().applyMatrix4(s),b:h.b.clone().applyMatrix4(s),r:h.r}:{n:Qt(0,1,0).transformDirection(s),p:Qt(0,h.y,0).applyMatrix4(s)}),a=Qt(),l=Qt(),c=h=>{let u=9;for(let d of o)if(d.n)u=Math.min(u,a.copy(h).sub(d.p).dot(d.n));else{a.copy(d.b).sub(d.a);let f=En(l.copy(h).sub(d.a).dot(a)/a.lengthSq(),0,1);u=Math.min(u,l.copy(d.a).addScaledVector(a,f).distanceTo(h)-(d.r[0]+(d.r[2]-d.r[0])*Math.max(0,(f-d.r[1])/(1-d.r[1]))))}return u};for(let h of t.f){let u=h.x,d=h.y||=new Float64Array(4);d.set(u),h.x=d;for(let f=0;f<3;f++){let g=f?hi.pip:hi.flex,x=hi.r[f],m=u[f]+n*Pe,p=Math.max(g[0]*Pe,-.35),_=m,y=v=>{d[f]=v;for(let b=f+1;b<3;b++)d[b]=0;if(this.fk(t,h),c(B1.copy(h.P[f]).lerp(h.P[f+1],.5))<x*.9)return!1;for(let b=f;b<3;b++)if(c(h.P[b+1])<hi.r[b])return!1;return!0};if(y(_))d[f]=_;else{for(let v=0;v<7;v++){let b=(p+_)/2;y(b)?p=b:_=b}d[f]=p,h.hit=!0}}h.x=u;for(let f=0;f<3;f++)u[f]+=(d[f]-u[f])*t.hot}}update(t){if(t<=0)return;if(this.time+=t,this.trick&&(this.t+=t,this.t>this.trick.sec)){let l=this.trick;this.end(),this.onend?.(l)}let e=this.ch,n=e.cur||"",i=hi,s=this.time,o=/^(Bow|Think|Sit|Seiza)$/.test(n)?.35:1,a=!n&&e.speed<.3;this.rub-=t,this.rub<-1.4&&(this.rub=5+6*Math.abs(Math.sin(s*1.7))),this.tap+=t,this.trick?.turn&&this.twist("R",this.trick.turn*Pe*pn(this.t,.08,.42)*(1-pn(this.t,this.trick.sec-.45,this.trick.sec-.1)));for(let l of this.hands){this.read(l),l.t.aim=null;for(let R of l.f){let N=s*.62+R.i*.9+(l.k>0?0:2.1),F=i.drift*o*Pe*(.6*Math.sin(N)+.4*Math.sin(N*2.3+R.i));R.g[0]+=F,R.g[1]+=F*.8,R.g[2]+=F*.5}if(a&&l.k<0&&this.rub<0&&!this.trick){let R=-this.rub/1.4,N=Math.sin(Math.PI*En(R,0,1));this.each(l,0,30,40,N*.8),l.t.to=[["Index",1,-1,.5+.4*Math.sin(R*18)],N]}if(n==="Chair"&&l.k<0){let R=this.tap%6.5;for(let N=0;N<4;N++){let F=0;for(let O of[0,.52,1.04])F+=Math.exp(-(((R-2.2-O-(3-N)*.085)/.055)**2));l.f[N].g[0]-=17*Pe*F,l.f[N].tap=F}}if(n==="ChairWarm")for(let R of l.f)R.g[0]+=5*Pe*Math.sin(s*3.1+R.i*.8);this.tricks(l,t);let c=l.f.map(R=>[R.g[0],R.g[1]]);for(let[R,N,F]of i.drag)for(let O of[0,1]){let I=(c[N-1][O]-c[R-1][O])*F;l.f[R-1].g[O]+=I*.6,l.f[N-1].g[O]-=I}let h=l.bone.getWorldQuaternion(k1),u=l.bone.getWorldPosition(z1),d=l.w1||=Qt(),f=Qt();if(l.q0&&u.distanceTo(l.p0)<.5){let R=Ts.copy(h).multiply(Um.copy(l.q0).invert()),N=R.w<0?-2:2;d.set(R.x,R.y,R.z).multiplyScalar(N/t),f.copy(u).sub(l.p0).divideScalar(t)}else d.set(0,0,0),l.v0.set(0,0,0);(l.q0||=wn()).copy(h),l.p0.copy(u);let g=Um.copy(h).multiply(Ts.setFromRotationMatrix(Rf.copy(l.inv))),x=R=>R.applyQuaternion(Ts.copy(g).invert()),m=x(Qt().copy(d).sub(l.w0)).clampLength(0,14),p=x(Qt().copy(f).sub(l.v0)).clampLength(0,1.6);l.w0.copy(d),l.v0.copy(f);let _=En(-m.dot(l.flex)*i.lag-p.dot(l.palm)/i.sway*.16,-9,9),y=En(-m.dot(l.side)*i.lag*.4,-3,3),v=Math.max(1,Math.ceil(t/.006)),b=t/v;for(let R of l.f){let N=2*Math.PI*i.freq[R.i],F=2*i.zeta*N;R.v[0]+=_,R.v[1]+=_*.6,R.v[2]+=_*.5,R.v[3]+=y;for(let O=0;O<v;O++)for(let I=0;I<4;I++)R.v[I]+=(N*N*(R.g[I]-R.x[I])-F*R.v[I])*b,R.x[I]+=R.v[I]*b;R.x[0]=En(R.x[0],i.flex[0]*Pe,i.flex[1]*Pe),R.x[1]=En(R.x[1],i.pip[0]*Pe,i.pip[1]*Pe),R.x[2]=En(R.x[2],-.1,1.45),R.x[3]=En(R.x[3],-i.spread*Pe,i.spread*Pe)*(1-.8*pn(R.x[0],.5,1.4)),R.hit=!1}let S=this.surfaces(l);l.hot=Lm(l.hot,S?1:0,9,t),S&&this.touch(l,S.list,S.press),l.s==="R"&&this.placeCoin(l);let E=l.t,A=2*Math.PI*i.thumb,M=2*.8*A,w=E.aim;if(E.to){let[[R,N,F,O],I]=E.to;w={p:this.on(l,l.f[Dm.indexOf(R)],N,F,O,Qt()),w:I}}let P=E.ik||=new Float64Array([.4,.1,.2,.3,.3]);if(w){this.reach(l,w.p,P);for(let R=0;R<5;R++)E.g[R]+=(P[R]-E.g[R])*w.w}else for(let R=0;R<5;R++)P[R]+=(E.g[R]-P[R])*.2;E.v[2]+=_*.3;for(let R=0;R<v;R++)for(let N=0;N<5;N++)E.v[N]+=(A*A*(E.g[N]-E.x[N])-M*E.v[N])*b,E.x[N]+=E.v[N]*b;for(let R=0;R<5;R++)E.x[R]=En(E.x[R],Bc[R][0]*Pe,Bc[R][1]*Pe);if(w&&w.w>.9&&Math.abs(E.g[0]-E.x[0])+Math.abs(E.g[3]-E.x[3])<.12){E.stick=Lm(E.stick||0,1,12,t);for(let R=0;R<5;R++)E.x[R]+=(P[R]-E.x[R])*E.stick}else E.stick=0;this.write(l)}}twist(t,e){let n=this.ch.bones,i=n["Hand_"+t],s=n["ForeHalf_"+t],o=i.getWorldPosition(Qt()).sub(n["LowerArm_"+t].getWorldPosition(Qt())).normalize(),a=(l,c)=>{let h=l.parent.getWorldQuaternion(wn());l.quaternion.premultiply(h.clone().invert().multiply(c).multiply(h))};s&&a(s,wn().setFromAxisAngle(o,e/2)),a(i,wn().setFromAxisAngle(o,e)),n["LowerArm_"+t].updateMatrixWorld(!0)}surfaces(t){let e=this.ch,n=e.cur||"",i=e.bones,s=o=>["L","R"].map(a=>({a:i["UpperLeg_"+a].getWorldPosition(Qt()),b:i["LowerLeg_"+a].getWorldPosition(Qt()),r:[.086+o,.56,.05+o]}));return/^(Chair|Seiza)$/.test(n)?{list:s(e.wear?.now?.h.kneel?.008:.002),press:10}:n==="ChairLean"&&e.seatTop!==void 0?{list:[{y:e.seatTop+.004}],press:6}:null}write(t){let e=Ts,n=(s,o)=>s.b.quaternion.copy(s.pre).multiply(o).multiply(s.post);for(let s of t.f)this.fk(t,s),n(s.j[0],s.R[0]),n(s.j[1],e.setFromAxisAngle(t.flex,s.x[1])),n(s.j[2],e.setFromAxisAngle(t.flex,s.x[2]));this.tk(t);let i=t.t;n(i.j[0],i.R[0]),n(i.j[1],e.setFromAxisAngle(t.tax,i.x[3])),n(i.j[2],e.setFromAxisAngle(t.tax,i.x[4])),t.bone.updateMatrixWorld(!0)}reset(){for(let t of this.hands){t.q0=null;for(let e of[...t.f,t.t])e.v.fill(0)}}},Bc=[[-14,78],[-26,34],[-18,52],[-12,66],[-14,84]],Ts=wn(),da=Qt(),k1=wn(),Rf=new mt,Um=wn(),B1=Qt(),z1=Qt();var Bn=()=>new D,pr=()=>new jt,Hc=qt.damp,ts=qt.clamp,Rs=[{id:"normal",label:"\u3075\u3064\u3046",icon:"\u{1F642}",k:{}},{id:"smile",label:"\u307B\u307B\u3048\u307F",icon:"\u{1F60A}",k:{Smile:1,BrowUp:.25,HalfLid:.12}},{id:"joy",label:"\u306B\u3063\u3053\u308A",icon:"\u{1F604}",k:{Joy:1,Grin:1,BrowUp:.35},blink:!1},{id:"laugh",label:"\u5927\u7B11\u3044",icon:"\u{1F606}",k:{Joy:1,Laugh:1,BrowUp:.5},blink:!1},{id:"wink",label:"\u30A6\u30A4\u30F3\u30AF",icon:"\u{1F609}",k:{Wink_L:1,Smile:1,BrowUp:.3},blink:!1},{id:"surprise",label:"\u3073\u3063\u304F\u308A",icon:"\u{1F632}",k:{Wide:1,BrowUp:1,O:1}},{id:"angry",label:"\u304A\u3053",icon:"\u{1F620}",k:{EyeAngry:1,BrowAngry:1,Frown:1}},{id:"sad",label:"\u3057\u3087\u3093\u307C\u308A",icon:"\u{1F97A}",k:{EyeSad:1,BrowSad:1,Frown:.8}},{id:"sleepy",label:"\u306D\u3080\u3044",icon:"\u{1F62A}",k:{HalfLid:1,Pout:1,BrowSad:.3}}],Wc=[{id:"Wave",label:"\u624B\u3092\u3075\u308B",icon:"\u{1F44B}",face:"smile"},{id:"Cheer",label:"\u3084\u3063\u305F\u30FC",icon:"\u{1F64C}",face:"laugh"},{id:"Dance",label:"\u304A\u3069\u308B",icon:"\u{1F483}",face:"joy"},{id:"Sit",label:"\u3059\u308F\u308B",icon:"\u{1F9CE}",face:"smile"},{id:"Bow",label:"\u304A\u3058\u304E",icon:"\u{1F647}",face:"smile"},{id:"Think",label:"\u304B\u3093\u304C\u3048\u308B",icon:"\u{1F914}",face:"normal"},{id:"Stretch",label:"\u306E\u3073\u30FC",icon:"\u{1F971}",face:"sleepy"}],Vc="?v=2d5e69b3";async function Fm(r,t){let e=await(await fetch(r+"akane.json"+Vc)).json(),n=new Yi,i={},s=new Set;for(let l of Object.values(e.materials))l.map&&s.add([l.map,!0]),l.normalMap&&s.add([l.normalMap,!1]),l.liftMap&&s.add([l.liftMap,!1]);await Promise.all([...s].map(async([l,c])=>{let h=await n.loadAsync(r+"tex/"+l.replace(".png",".webp")+Vc);h.flipY=!1,h.colorSpace=c?Ie:Fn,h.wrapS=h.wrapT=xn,h.anisotropy=4,i[l]=h}));let o=await new Promise((l,c)=>new Tc().load(r+"akane.glb"+Vc,l,h=>t?.(h.loaded/(h.total||102e5)),c)),a=new Cf(o,e,i);return a.wear=new Oc(a,r,Vc),a}var Cf=class{constructor(t,e,n){this.info=e,this.root=new Ue,this.model=t.scene,this.root.add(this.model),this.bones={},this.morphs=[],this.outlines=[],this.skins=[];let i={},s={},o=[];this.model.traverse(h=>{h.isBone&&(this.bones[h.name]=h),h.isSkinnedMesh&&o.push(h)});for(let h of o){let u=h.material.name,d=e.materials[u];h.geometry.attributes.color&&h.geometry.attributes.color.itemSize===4&&H1(h.geometry),/Akane_(Shirt|Jeans|Arms_1|Neck|Ankles)/.test(h.name)&&Nc(h.geometry);let f=/_Eye_[LR]_(Iris|Pupil|Ring|Light)/.test(h.name)?h.name:"";h.material=i[u+f]||=fo(u,d,n,d.vcol&&!!h.geometry.attributes.color,f?{IS_EYE:1}:{}),h.frustumCulled=!1,h.castShadow=!/Eye|Lash|Brow|Mouth|Fly/.test(h.name+(h.parent?.name||""));let g=e.outlines[h.name]?h.name:h.parent?.name;this.skins.push(h),h.morphTargetDictionary&&this.morphs.push(h);let x=e.outlines[g];if(x&&u!=="AK_LidWall"&&u!=="AK_Mouth"){let m=new Hi(h.geometry,s[g]||=Dc(x,!1,/Hair/.test(g)));m.bind(h.skeleton,h.bindMatrix),m.frustumCulled=!1,m.name="line_"+g,h.morphTargetInfluences&&(m.morphTargetInfluences=h.morphTargetInfluences,m.morphTargetDictionary=h.morphTargetDictionary),h.parent.add(m),m.position.copy(h.position),m.quaternion.copy(h.quaternion),m.scale.copy(h.scale),this.outlines.push(m)}}bm(e.head);let a=o[0].skeleton,l=a.bones.findIndex(h=>h.name==="Head"),c=()=>{ws.uHead.value.multiplyMatrices(a.bones[l].matrixWorld,a.boneInverses[l]),ws.uHeadInv.value.copy(ws.uHead.value).invert()};for(let h of[...o,...this.outlines])h.material.defines.IS_HAIR&&(h.onBeforeRender=c);this.mixer=new ea(this.model),this.act={};for(let h of t.animations){let u=e.clips[h.name];if(!u)continue;/^(Walk|Run|Dash)$/.test(h.name)||lm(h);let d=this.act[h.name]=this.mixer.clipAction(h);u.loop||(d.setLoop(hc),d.clampWhenFinished=!0)}for(let h of["Idle","Walk","Run","Dash"])this.act[h].play(),this.act[h].setEffectiveWeight(h==="Idle"?1:0),h!=="Idle"&&this.act[h].setEffectiveTimeScale(0);this.cur=null,this.emote=null,this.next=null,this.half=0,this.kick=null,this.go=null,this.mixer.addEventListener("finished",h=>{let u=h.action.getClip().name;u===this.cur&&(this.next=u)}),this.face={},this.goal={},this.tmpFace=null,this.blinkT=2,this.blinkP=-1,this.talkT=0,this.pop=0,this.lidNow=0,this.setFace("normal"),this.look=new Nt,this.lookTarget=null,this.lookSnap=!0,this.feet=new Ec(this),this.ground=null,this.gaze=new kc(this,e),this.mixer.update(0),this.model.updateMatrixWorld(!0),this.pose=new vc(this),this.body=new Mc(this),this.springs=new If(this,e),this.soft=new Sc(this,e),this.fingers=new zc(this,e),this.fingers.onend=h=>{this.cur===h.arm&&this.stop(.35)},this.chair=null,this.pin=null,this.skelHelper=new na(this.model),this.skelHelper.visible=!1,this.skelHelper.material.depthTest=!1,this.skelHelper.material.linewidth=2,this.skelHelper.renderOrder=10}play(t,e=.18){let n=this.act[t];n&&(this.cur&&this.cur!==t&&this.act[this.cur].stop(),this.fingers.trick&&this.fingers.trick.arm!==t&&this.fingers.end(),n.reset().setEffectiveWeight(1).play(),this.cur=t,this.join(e))}stop(t=.2){this.cur&&(this.act[this.cur].stop(),this.cur=null,this.rising=!1,this.fingers.end(),this.join(t),this.emote&&(this.emote=null,this.tmpFace=null,this.applyGoal(),this.onEmoteEnd?.()))}join(t){this.half=t>0?ts(t*.5,.045,.22):1e-4}doEmote(t){let e=Wc.find(n=>n.id===t);if(e){if(this.emote===t&&!(t==="Sit"&&this.rising)){t==="Sit"?this.rise():this.stop(.3);return}if(t==="Sit")this.sit();else{if(this.emote==="Sit"){this.rise();return}this.play(t,.25)}this.emote=t,this.faceId==="normal"&&(this.tmpFace=e.face,this.applyGoal())}}doTrick(t){let e=As.find(n=>n.id===t);if(e){if(this.emote===t){this.stop(.35);return}if(this.emote==="Sit"){this.rise();return}this.emote&&this.stop(.25),this.play(e.arm,.28),this.fingers.start(t),this.emote=t,this.faceId==="normal"&&(this.tmpFace=e.face,this.applyGoal())}}sitting(){return this.chair?"Chair":this.wear?.now?.h.kneel?"Seiza":"Sit"}sit(){let t=this.act[this.sitting()+"Down"],e=this.rising?t.time:0;this.rising=!1,this.play(this.sitting()+"Down",.2),t.setEffectiveTimeScale(1),t.time=e}rise(t=1.15){if(this.rising||!this.seated())return;let e=/^Chair/.test(this.cur)?"ChairDown":this.cur.replace("Down","")+"Down",n=this.act[e],i=this.cur===e?n.time:n.getClip().duration;this.rising=!0,this.play(e,.2),n.time=i,n.setEffectiveTimeScale(-t)}seated(){return/^(Sit|Seiza|Chair)/.test(this.cur||"")}low(){let t=this.act[this.cur];return/^Chair/.test(this.cur||"")?!1:this.cur==="Sit"||this.cur==="Seiza"||this.seated()&&t.time/t.getClip().duration>.55}setSpeed(t){this.speed=t}stride(t){let e=this.info.clips[this.cur]?.step,n=this.act[this.cur];if(!e)return 0;let i=e.length-1,s=n.getClip().duration,o=a=>{let l=ts(a/s,0,1)*i,c=Math.min(i-1,Math.floor(l)),h=l-c,u=e[c],d=e[c+1],f=e[Math.max(0,c-1)],g=e[Math.min(i,c+2)];return u+.5*h*(d-f+h*(2*f-5*u+4*d-g+h*(3*(u-d)+g-f)))};return o(n.time+t)-o(n.time)}setFace(t){this.faceId=t,this.tmpFace=null,this.applyGoal()}applyGoal(){let t=Rs.find(e=>e.id===(this.tmpFace||this.faceId))||Rs[0];this.goal={...t.k},this.canBlink=t.blink!==!1}talk(t=3){this.talkT=t}setMorph(t,e){for(let n of this.morphs){let i=n.morphTargetDictionary[t];i!==void 0&&(n.morphTargetInfluences[i]=e)}}updateFace(t){let e={...this.goal};if(this.talkT>0){this.talkT-=t;for(let u of["Smile","Grin","Laugh","O","Frown","Pout"])delete e[u];let o=performance.now()/1e3,a=["A","I","U","E","O","A","E","I","O","U"],l=Math.floor(o*7.5),c=a[(l*7+3*(l>>2))%10],h=Math.sin(Math.PI*(o*7.5%1))*.5+.35;this.talkT>0&&(e[c]=h*(l%6===5?.1:.85),l%6===5&&(e.Close=.8))}this.canBlink&&(this.blinkT-=t,this.blinkT<0&&this.blinkP<0&&(this.blinkP=0,this.blinkT=1.8+Math.random()*3.6,Math.random()<.18&&(this.blinkT=.28)));let n=0;if(this.blinkP>=0){this.blinkP+=t/.25;let o=this.blinkP;n=o<.28?Math.sin(o/.28*Math.PI/2):o<.4?1:Math.max(0,1-(o-.4)/.6),o>.4&&(n=n*n*(3-2*n)),o>=1&&(this.blinkP=-1,this.pop=.16)}this.pop=Hc(this.pop,0,10,t);let i=this.face,s=Math.max(0,1-Math.max(i.Blink||0,i.Joy||0,i.Wink_L||0,i.Wink_R||0,.7*(i.HalfLid||0)));for(let o of this.info.expressions){if(o==="Blink_L"||o==="Blink_R")continue;let a="AIUEO".includes(o)||o==="Close"?26:11,l=this.face[o]=Hc(this.face[o]||0,e[o]||0,a,t),c=l<.002?0:l;o==="Blink"&&(c=Math.max(c,n*(1-.35*(this.face.HalfLid||0)),this.gaze.lid*s),this.lidNow=c),o==="Wide"&&(c=Math.max(c,Math.max(this.gaze.wide,this.pop)*s*(1-n))),this.setMorph(o,c)}}updateLook(t){let e=0,n=0,i=this.bones.Head;if(this.lookTarget&&!/^(Bow|Dance|Stretch|Cheer|Turn[LR]|BrakeR?|Leap.*|OneTwo|Kick|Spin.*|Palm|Dodge)$/.test(this.cur||"")){let d=this.root.worldToLocal(this.lookTarget.clone()),f=this.root.worldToLocal(i.getWorldPosition(Bn()));d.sub(f),d.y-=.07;let g=Math.atan2(d.x,d.z),x=Math.atan2(d.y,Math.hypot(d.x,d.z)),m=Math.abs(g)>1.9?0:this.cur==="Think"?.25:this.cur==="Coin"?.35:1;e=ts(g,-1.05,1.05)*m,n=ts(x,-.6,.6)*m}this.lookSnap&&(this.look.set(e,n),this.lookSnap=!1),this.look.x=Hc(this.look.x,e,6,t),this.look.y=Hc(this.look.y,n,6,t);let{x:s,y:o}=this.look,a=Bn().set(0,1,0),l=Bn().set(1,0,0),c=this.root.getWorldQuaternion(pr()),h=(d,f,g)=>{let x=d.parent.getWorldQuaternion(pr()),m=x.clone().invert(),p=pr().setFromAxisAngle(a.clone().applyQuaternion(c),f).multiply(pr().setFromAxisAngle(l.clone().applyQuaternion(c),-g));d.quaternion.premultiply(m.multiply(p).multiply(x)),d.updateMatrixWorld(!0)},u=ts(s*.72+(this.body.head||0),-.9,.9)-s*.72;h(this.bones.Neck,s*.32+u*.4,o*.25),h(i,s*.4+u*.6,o*.42),this.gaze.update(t)}update(t,e=!0){let n=this.speed||0,i=this.info.clips;if(this.next){let p=this.next;this.next=null,p===this.cur&&!this.finished?.(p)&&(Nm[p]?this.play(Nm[p],.16):/Down$/.test(p)&&!this.rising?this.play(this.chair?.loop||this.sitting(),.4):this.stop(.3))}let s=i.Walk.speed,o=i.Run.speed,a=i.Dash.speed,l=ts((n-s*1.15)/(o*.82-s*1.15),0,1),c=ts((n-o*1.17)/(a*.92-o*1.17),0,1),h=ts(n/(s*.7),0,1)*(1-l),u=1-Math.min(1,h+l),d=this.cur?0:1;this.act.Idle.setEffectiveWeight(u*d+1e-4),this.act.Walk.setEffectiveWeight(h*d),this.act.Run.setEffectiveWeight(l*(1-c)*d),this.act.Dash.setEffectiveWeight(l*c*d),this.go?.moving&&!this.went&&n<.3&&(this.phase=this.go.err>0?.62:.12),this.went=!!this.go?.moving;let f=1/Gc(Gc(i.Walk.sec,i.Run.sec,l),i.Dash.sec,c)*ts(n/Math.max(Gc(Gc(s,o,l),a,c),.1),.6,1.6)/this.feet.stride;this.phase=((this.phase||0)+f*t)%1,this.pose.restore();let g=this.half,x=this.kick;this.half=0,this.kick=null;let m=p=>{for(let _ of["Walk","Run","Dash"])this.act[_].time=((this.phase+p)%1+1)%1*i[_].sec};g&&(m(-f*t),this.mixer.update(0),this.pose.before()),m(0),this.mixer.update(t),this.pose.after(t,g,x),this.root.updateMatrixWorld(!0),this.feet.update(t,{ground:this.ground,lie:this.low(),kneel:this.low()&&/^Seiza/.test(this.cur)}),this.fingers.update(t),this.updateFace(t),this.updateLook(t),this.springs.update(t),this.soft.update(t),this.wear&&(this.wear.wind.copy(this.springs.wind),this.wear.update(t))}reset(){this.root.updateMatrixWorld(!0),this.springs.reset(),this.soft.reset(),this.body.reset(),this.fingers.reset(),this.wear?.reset()}},Nm={Jump:"Fall",Leap:"LeapFall",LeapR:"LeapFallR"},Gc=(r,t,e)=>r+(t-r)*e;function H1(r){let t=r.attributes.color,e=t.count,n=new Float32Array(e*3);for(let i=0;i<e;i++)n[i*3]=t.getX(i),n[i*3+1]=t.getY(i),n[i*3+2]=t.getZ(i);r.setAttribute("color",new Ct(n,3))}var If=class{constructor(t,e){this.ch=t,this.wind=Bn(),this.list=[];let n=Object.fromEntries(e.bones.map(s=>[s.n,s])),i=s=>Bn().set(s[0],s[2],-s[1]);for(let s of e.bones){let o=/^Hair|^Earring/.exec(s.n);if(!o||!t.bones[s.n])continue;let a=t.bones[s.n],l=i(s.t).distanceTo(i(s.h)),c=/2(_|$)/.test(s.n),h=o[0]==="Hair"?{k:c?90:150,d:7.5,g:c?.9:.35,max:c?.34:.17,w:1}:{k:14,d:1.8,g:6.5,max:.8,w:.6},u=Bn().set(0,1,0);this.list.push({bone:a,axis:u,len:l,rest:a.quaternion.clone(),tip:Bn(),vel:Bn(),...h})}this.reset()}goal(t){return t.bone.localToWorld(t.axis.clone().multiplyScalar(t.len))}reset(){for(let t of this.list)t.bone.quaternion.copy(t.rest),t.bone.updateMatrixWorld(!0),t.tip.copy(this.goal(t)),t.vel.set(0,0,0)}update(t){let e=Math.min(4,Math.max(1,Math.ceil(t/.012))),n=Math.min(t,.05)/e,i=performance.now()/1e3,s=Bn(),o=Bn(),a=Bn(),l=pr(),c=pr(),h=Bn();this.list.forEach((u,d)=>{u.bone.quaternion.copy(u.rest),u.bone.updateMatrixWorld(!0),u.bone.getWorldPosition(s),o.copy(this.goal(u)),u.tip.distanceTo(o)>1&&(u.tip.copy(o),u.vel.set(0,0,0));let f=.5+.5*Math.sin(i*1.7+d*.6)*Math.sin(i*.63+d);for(let _=0;_<e;_++)a.copy(o).sub(u.tip).multiplyScalar(u.k),a.addScaledVector(u.vel,-u.d),a.y-=u.g,a.addScaledVector(this.wind,u.w*f),u.vel.addScaledVector(a,n),u.tip.addScaledVector(u.vel,n);let g=h.copy(o).sub(s).normalize().clone(),x=Bn().copy(u.tip).sub(s).normalize(),m=g.angleTo(x);m>u.max&&(x.copy(g).lerp(x,u.max/m).normalize(),u.vel.multiplyScalar(.8)),u.tip.copy(s).addScaledVector(x,u.len),l.setFromUnitVectors(g,x),u.bone.parent.getWorldQuaternion(c);let p=l.multiply(u.bone.getWorldQuaternion(pr()));u.bone.quaternion.copy(c.invert().multiply(p)),u.bone.updateMatrixWorld(!0)})}};var $n=(r=0,t=0,e=0)=>new D(r,t,e),Cs=14,qc=40,Xc=class{constructor(t){this.scene=t,this.pts=[],this.live=null;let e=this.tg=new de;e.setAttribute("position",new Ct(new Float32Array(Cs*6),3)),e.setAttribute("uv",new Ct(new Float32Array(Cs*4),2)),e.setAttribute("age",new Ct(new Float32Array(Cs*2),1));let n=[];for(let s=0;s<Cs-1;s++){let o=s*2;n.push(o,o+1,o+2,o+1,o+3,o+2)}e.setIndex(n),this.ribbon=new ce(e,new Se({transparent:!0,depthWrite:!1,side:Te,uniforms:{c:{value:new nt("#e8506a")}},vertexShader:"attribute float age; varying vec2 u; varying float a; void main(){ u=uv; a=age; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; varying float a; uniform vec3 c; void main(){ float e=1.-a, w=smoothstep(.0,.9,u.y), s=.62+.38*step(.35,fract(u.y*5.+.2)); float k=e*e*w*s; vec3 col=mix(c,vec3(1.),smoothstep(.72,.96,u.y)*e); gl_FragColor=vec4(col,k*.78); }"})),this.ribbon.frustumCulled=!1,this.ribbon.visible=!1,this.ribbon.renderOrder=5,t.add(this.ribbon);let i=this.pg=new de;this.d=Array.from({length:qc},()=>({p:$n(),v:$n(),t:9,l:1,s:0,k:0})),i.setAttribute("position",new Ct(new Float32Array(qc*3),3)),i.setAttribute("q",new Ct(new Float32Array(qc*3),3)),this.dots=new Xn(i,new Se({transparent:!0,depthWrite:!1,uniforms:{c:{value:new nt("#e9dcc6")},px:{value:1}},vertexShader:"attribute vec3 q; varying vec2 a; uniform float px; void main(){ a=q.yz; vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; gl_PointSize=q.x*px*projectionMatrix[1][1]/-m.z; }",fragmentShader:"varying vec2 a; uniform vec3 c; void main(){ vec2 p=gl_PointCoord*2.-1.; float r=length(p); if(a.y<.5){ float k=smoothstep(1.,.55,r)*a.x; if(k<.01) discard; gl_FragColor=vec4(mix(c,vec3(1.),smoothstep(.5,-.6,p.y)*.35),k*.62); } else { float t=atan(p.y,p.x), st=max(.22,pow(abs(cos(t*3.)),9.)); float k=smoothstep(st,st*.55,r)*a.x; if(k<.01) discard; gl_FragColor=vec4(mix(vec3(1.,.62,.45),vec3(1.),smoothstep(.55,.1,r)),k); } }"})),this.dots.frustumCulled=!1,this.dots.renderOrder=6,t.add(this.dots),this.i=0,this.acc=0}ground(t){this.dots.material.uniforms.c.value.set(t)}put(t,e,n,i,s=0){let o=this.d[this.i=(this.i+1)%qc];o.p.copy(t),o.v.copy(e),o.s=n,o.l=i,o.t=0,o.k=s}dust(t,e,n){for(let i=0;i<n;i++){let s=i*2.4+this.i;this.put($n(t.x+Math.cos(s)*.07,t.y+.03,t.z+Math.sin(s)*.07),$n(Math.cos(s)*.5+e.x*.9,.35+.25*Math.abs(Math.sin(s*3)),Math.sin(s)*.5+e.z*.9),.1+.06*Math.abs(Math.sin(s)),.45+.2*Math.abs(Math.cos(s)))}}skid(t,e,n,i){if(this.acc+=i*42,this.acc<1)return;this.acc%=1;let s=t.bones["Foot_"+e].getWorldPosition($n());s.y=t.root.position.y;let o=this.i*2.4;this.put(s,$n(n.x*.22+Math.cos(o)*.35,.5,n.z*.22+Math.sin(o)*.35),.13+.07*Math.abs(Math.sin(o)),.5)}burst(t,e){this.put(t,$n(),.34+.16*e,.16,1)}spark(t){this.put(t,$n(0,.15,0),.12,.26,1)}trail(t){this.live=t}update(t,e){for(let a of this.pts)a.t+=t;for(this.live&&this.pts.unshift({a:this.live[0],b:this.live[1],t:0});this.pts.length>Cs||this.pts.length&&this.pts.at(-1).t>.16;)this.pts.pop();let n=this.pts.length;if(this.ribbon.visible=n>1){let a=this.tg.attributes.position,l=this.tg.attributes.uv,c=this.tg.attributes.age;for(let h=0;h<Cs;h++){let u=this.pts[Math.min(h,n-1)],d=Math.min(1,u.t/.16);a.setXYZ(h*2,u.a.x,u.a.y,u.a.z),a.setXYZ(h*2+1,u.b.x+(u.a.x-u.b.x)*d*.7,u.b.y+(u.a.y-u.b.y)*d*.7,u.b.z+(u.a.z-u.b.z)*d*.7),l.setXY(h*2,h/Cs,1),l.setXY(h*2+1,h/Cs,0),c.setX(h*2,d),c.setX(h*2+1,d)}a.needsUpdate=l.needsUpdate=c.needsUpdate=!0}this.dots.material.uniforms.px.value=e;let s=this.pg.attributes.position,o=this.pg.attributes.q;this.d.forEach((a,l)=>{a.t+=t;let c=a.t/a.l;if(c>=1){o.setXYZ(l,0,0,0);return}a.p.addScaledVector(a.v,t),a.v.multiplyScalar(Math.pow(.5,t/.16)),s.setXYZ(l,a.p.x,a.p.y,a.p.z),a.k?o.setXYZ(l,a.s*(.6+.6*c),1-c*c,1):o.setXYZ(l,a.s*(.5+1.3*c),(1-c)*.9,0)}),s.needsUpdate=o.needsUpdate=!0}reset(){this.pts.length=0,this.live=null;for(let t of this.d)t.t=9}},Yc=class{constructor(t,e,n,i,{r:s=.34,h:o=1.25}={}){Object.assign(this,{mesh:t,x:e,y:n,z:i,r:s,h:o}),t.position.set(e,n,i),this.a=$n(),this.w=$n(),this.t0=null,this.spin=0}test(t,e){let n=qt.clamp((t.y-this.y)/this.h,0,1),i=this.x+this.a.x*n*this.h,s=this.z+this.a.z*n*this.h;return t.y>this.y-.05&&t.y<this.y+this.h+e&&Math.hypot(t.x-i,t.z-s)<this.r*(1.05-.45*n)+e}knock(t,e){this.w.addScaledVector(t,3.4*e),this.spin+=(e>1.2?5:2)*(t.x>0?1:-1)}tick(t){let e=Math.min(.05,this.t0===null?0:t-this.t0);this.t0=t;let n=4,i=e/n;for(let o=0;o<n;o++)this.w.addScaledVector(this.a,-46*i).multiplyScalar(1-1.5*i),this.a.addScaledVector(this.w,i);let s=this.a.length();s>.75&&(this.a.multiplyScalar(.75/s),this.w.multiplyScalar(.6)),this.spin*=Math.pow(.5,e/.3),this.yaw=(this.yaw||0)+this.spin*e,this.mesh.quaternion.setFromAxisAngle($n(this.a.z,0,-this.a.x).normalize(),s).multiply(new jt().setFromAxisAngle($n(0,1,0),this.yaw))}};var Ze=Math.PI,V1="const {sin,cos,sqrt,abs,min,max,exp}=Math; const sm=(a,b,v)=>{const t=min(max((v-a)/(b-a),0),1);return t*t*(3-2*t);}; const len=(a,b)=>sqrt(a*a+b*b);",Om=`float sm(float a,float b,float v){float t=clamp((v-a)/(b-a),0.0,1.0);return t*t*(3.0-2.0*t);} float len(float a,float b){return sqrt(a*a+b*b);}
`,Pf=r=>({js:new Function("x","z",V1+"return "+r+";"),gl:r}),Is=1,me=()=>(Is=Is*16807%2147483647,Is/2147483647),Ne=(r,t)=>r+(t-r)*me(),$e=class{constructor(){this.g=[],this.solid=[]}add(t,e,n=0,i=0,s=0,{rx:o=0,ry:a=0,rz:l=0,sx:c=1,sy:h=1,sz:u=1,top:d=null}={}){let f=t.index?t.toNonIndexed():t;f.deleteAttribute("uv");let g=f.attributes.position.count,x=new nt(e),m=d?new nt(d):null,p=new Float32Array(g*3),_=new nt;f.computeBoundingBox();let{min:y,max:v}=f.boundingBox;for(let b=0;b<g;b++)_.copy(x),m&&_.lerp(m,(f.attributes.position.getY(b)-y.y)/(v.y-y.y||1)),p.set([_.r,_.g,_.b],b*3);return f.setAttribute("color",new Ct(p,3)),f.applyMatrix4(new mt().compose(new D(n,i,s),new jt().setFromEuler(new vn(o,a,l,"YXZ")),new D(c,h,u))),this.g.push(f),this}box(t,e,n,i,s,o,a,l){return this.add(new fs(e,n,i),t,s,o,a,l)}cyl(t,e,n,i,s,o,a,l,c=12){return this.add(new xi(n,e,i,c),t,s,o,a,l)}ball(t,e,n,i,s,o,a=2){return this.add(new Xo(e,a),t,n,i,s,o)}wall(t,e,n){return this.solid.push([t,e,n]),this}mesh(t){let e=new ce(Ss(this.g),t);return e.castShadow=e.receiveShadow=!0,e}},mo;function Tn(r={}){return mo||(mo=new Vi(new Uint8Array([120,120,120,255,176,176,176,255,236,236,236,255,255,255,255,255]),4,1),mo.minFilter=mo.magFilter=ze,mo.needsUpdate=!0),new gs({vertexColors:!0,gradientMap:mo,...r})}function km(r){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d");e.fillStyle="#fff";for(let i=0;i<(r==="petal"?26:34);i++){let s=me()*6.283,o=Math.sqrt(me())*44,a=r==="petal"?9+me()*6:8+me()*8;if(e.save(),e.translate(64+Math.cos(s)*o,64+Math.sin(s)*o),e.rotate(me()*6.283),e.beginPath(),r==="petal")for(let l=0;l<5;l++)e.ellipse(Math.cos(l*1.2566)*a*.55,Math.sin(l*1.2566)*a*.55,a*.5,a*.42,l*1.2566,0,6.283);else e.ellipse(0,0,a,a*.48,0,0,6.283);e.fill(),e.restore()}let n=new $s(t);return n.generateMipmaps=!0,n}function G1(r,t,e,n,i){let s=[],o=[],a=[],l=[],c=new nt(n),h=new nt(i),u=new nt,d=new D,f=new D,g=new D,x=new D,m=Math.min(...r.map(y=>y[1]-y[3])),p=Math.max(...r.map(y=>y[1]+y[3]));for(let[y,v,b,S]of r)for(let E=0;E<t;E++){x.set(me()-.5,me()-.42,me()-.5).normalize();let A=S*(.7+.32*me()),M=e*(.7+.6*me());f.set(me()-.5,me()-.5,me()-.5).cross(x).normalize(),g.crossVectors(x,f).normalize(),f.addScaledVector(x,Ne(-.5,.5)).normalize(),d.set(y,v,b).addScaledVector(x,A),u.copy(c).lerp(h,qt.clamp(.62*(d.y-m)/(p-m)+.3*(x.y*.5+.5)+Ne(-.08,.14),0,1));for(let[w,P]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])s.push(d.x+(f.x*w+g.x*P)*M,d.y+(f.y*w+g.y*P)*M,d.z+(f.z*w+g.z*P)*M),o.push(x.x,x.y+.25,x.z),a.push(w*.5+.5,P*.5+.5),l.push(u.r,u.g,u.b)}let _=new de;for(let[y,v,b]of[["position",s,3],["normal",o,3],["uv",a,2],["color",l,3]])_.setAttribute(y,new ie(v,b));return _}function W1(r,t,e,n=5){let i=new $e;i.cyl(e,t,t*.55,r,0,r/2,0,{rz:.03},9);for(let s=0;s<n;s++){let o=s/n*6.283+me(),a=r*Ne(.45,.7);i.cyl(e,t*.42,t*.16,a,Math.sin(o)*a*.3,r*.82+a*.34,Math.cos(o)*a*.3,{rx:Math.cos(o)*.72,rz:-Math.sin(o)*.72},6)}return Ss(i.g)}function go(r){let t=[],{h:e,r:n,n:i=9,spread:s=1}=r;for(let o=0;o<i;o++){let a=o*2.4+me(),l=o===0?0:n*s*Ne(.55,.95);t.push([Math.cos(a)*l,e+n*(o===0?.75:Ne(-.12,.52)),Math.sin(a)*l,n*Ne(.52,.74)])}return{t:W1(e,r.tr||.2,r.trunk),l:G1(t,r.cards||70,r.size||.42,r.dark,r.light)}}function Bm(r,t,e,n,i="#000000"){let s=Tn({map:n,alphaTest:.45,side:Te,emissive:i}),o=Tn();q1(s,r,.05),t.forEach((a,l)=>{let c=e.filter((h,u)=>u%t.length===l);if(c.length)for(let[h,u]of[[a.t,o],[a.l,s]]){let d=new ri(h,u,c.length),f=new mt;c.forEach(([g,x,m,p],_)=>d.setMatrixAt(_,f.compose(new D(g,r.height(g,x)-.08,x),new jt().setFromAxisAngle(new D(0,1,0),p??me()*6.283),new D(m,m,m)))),d.castShadow=!0,d.receiveShadow=!1,d.frustumCulled=!1,r.group.add(d)}});for(let[a,l,c,,h]of e)r.solid.push([a,l,(h??.34)*c])}function q1(r,t,e){r.onBeforeCompile=n=>{n.uniforms.uT=t.uT,n.vertexShader=`uniform float uT;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      transformed.x += sin(uT * 1.3 + position.y * 1.1 + position.z) * ${e.toFixed(3)} * position.y * .3; transformed.z += cos(uT * 1.1 + position.x * 1.2) * ${e.toFixed(3)} * position.y * .2;`)}}var X1=r=>Math.min(1,Math.max(0,r));function Kc(r,{size:t=320,seg:e=190,colors:n,path:i,pathColor:s,mat:o}){let a=new Un(t,t,e,e).rotateX(-Ze/2),l=a.attributes.position,c=new Float32Array(l.count*3),[h,u,d]=n.map(y=>new nt(y)),f=new nt(s||n[0]),g=new nt;for(let y=0;y<l.count;y++){let v=l.getX(y),b=l.getZ(y),S=t/2;v=Math.sign(v)*S*Math.pow(Math.abs(v)/S,1.6),b=Math.sign(b)*S*Math.pow(Math.abs(b)/S,1.6),l.setXYZ(y,v,r.height(v,b),b);let E=.5+.5*Math.sin(v*.21+1.7*Math.sin(b*.13))*Math.cos(b*.17+1.3*Math.sin(v*.11));g.copy(h).lerp(u,E),d&&g.lerp(d,qt.smoothstep(Math.hypot(v,b),45,130)),i&&g.lerp(f,i.js(v,b)),r.tint&&r.tint(g,v,b),c.set([g.r,g.g,g.b],y*3)}a.setAttribute("color",new Ct(c,3)),a.computeVertexNormals();let x=t/2,m=y=>{let v=y/e*2-1;return Math.sign(v)*x*Math.pow(Math.abs(v),1.6)},p=y=>X1((Math.sign(y)*Math.pow(Math.abs(y)/x,1/1.6)+1)/2)*e;r.sole=(y,v)=>{let b=Math.min(p(y)|0,e-1),S=Math.min(p(v)|0,e-1),E=m(b),A=m(b+1),M=m(S),w=m(S+1),P=(y-E)/(A-E),R=(v-M)/(w-M),N=r.height,F=N(E,w),O=N(A,M);if(P+R<=1){let G=N(E,M);return G+P*(O-G)+R*(F-G)}let I=N(A,w);return I+(1-P)*(F-I)+(1-R)*(O-I)};let _=new ce(a,o||Tn());return _.receiveShadow=!0,r.group.add(_),_}function Lf(r,{count:t,radius:e=22,h:n=.34,w:i=.022,base:s,tip:o,tip2:a,clear:l="0.0",bend:c=1}){let h=new Qo;h.setAttribute("position",new ie([-1,0,0,1,0,0,-.72,.45,0,.72,.45,0,0,1,0],3)),h.setIndex([0,1,2,2,1,3,2,3,4]);let u=new Float32Array(t*4);for(let g=0;g<t;g++)u.set([(me()-.5)*2*e,(me()-.5)*2*e,me(),me()],g*4);h.setAttribute("off",new gi(u,4)),h.instanceCount=t;let d=new Se({side:Te,fog:!0,uniforms:{...ar.clone(ut.fog),uT:r.uT,uP:r.uP,uSun:r.uSun,uA:{value:new nt(s)},uB:{value:new nt(o)},uC:{value:new nt(a||o)}},vertexShader:`attribute vec4 off; uniform float uT; uniform vec3 uP; varying float vY, vK, vR;
      #include <fog_pars_vertex>
      ${Om} float H(float x, float z) { return ${r.h.gl}; } float CLR(float x, float z) { return ${l}; }
      void main() { vec2 q = mod(off.xy - uP.xz + ${e.toFixed(1)}, ${(e*2).toFixed(1)}) - ${e.toFixed(1)}; float r = length(q); vec2 p = q + uP.xz;
        float a = off.z * 6.283, big = .55 + .75 * off.w; big *= 1.0 - smoothstep(${(e*.72).toFixed(1)}, ${e.toFixed(1)}, r); big *= 1.0 - sm(.10, .45, CLR(p.x, p.y));
        float tall = ${n.toFixed(3)} * big * (.75 + .5 * sin(p.x * .31 + p.y * .23) * sin(p.y * .19));
        float t = position.y, gust = sin(uT * 1.7 + p.x * .35 + p.y * .28) * .5 + sin(uT * 3.1 + p.x * 1.1) * .16 + .35;
        vec2 dir = vec2(cos(a), sin(a)); vec3 v = vec3(p.x, 0.0, p.y);
        v.xz += dir * position.x * ${i.toFixed(4)} * (.7 + .6 * off.z) * (1.0 + r * .055) * step(.02, big); v.y = t * tall;
        vec2 lean = (vec2(.9, .35) * gust * .42 + vec2(-dir.y, dir.x) * (off.w - .4) * .55) * ${c.toFixed(2)}; float push = 1.0 - smoothstep(.12, .48, r);
        lean += normalize(q + 1e-4) * push * 1.5; v.xz += lean * t * t * tall; v.y *= 1.0 - .62 * push * t; v.y += H(p.x, p.y) - .015;
        vY = t; vK = off.w; vR = .5 + .5 * sin(p.x * .21 + 1.7 * sin(p.y * .13)) * cos(p.y * .17 + 1.3 * sin(p.x * .11));
        vec4 mvPosition = modelViewMatrix * vec4(v, 1.0); gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`uniform vec3 uA, uB, uC, uSun; varying float vY, vK, vR;
      #include <common>
      #include <fog_pars_fragment>
      void main() { vec3 c = mix(uA, mix(uB, uC, vR * .7 + vK * .3), vY * (.65 + .35 * vK)); gl_FragColor = vec4(c * uSun, 1.0);
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`}),f=new ce(h,d);f.frustumCulled=!1,r.group.add(f),r.grass=f,r.grassMax=t}function Y1(r,t,e,n=.055){let i=new $e;i.cyl("#6f9a56",.006,.004,.26,0,.13,0,{},4);let s=i.g[0],o=Tn({side:Te}),a=new $e;for(let l=0;l<5;l++){let c=l*1.2566;a.add(new Gi(n*.62,7),"#ffffff",Math.cos(c)*n*.72,.27,Math.sin(c)*n*.72,{rx:-1.25})}a.add(new Gi(n*.34,8),"#ffd76a",0,.278,0,{rx:-1.4});for(let[l,c]of[[s,!1],[Ss(a.g),!0]]){let h=new ri(l,o,t.length),u=new mt;t.forEach(([d,f,g],x)=>{u.compose(new D(d,r.height(d,f),f),new jt().setFromEuler(new vn(Ne(-.25,.25),me()*6.28,Ne(-.25,.25))),new D(g,g,g)),h.setMatrixAt(x,u),h.setColorAt(x,c?new nt(e[x%e.length]):new nt("#fff"))}),h.frustumCulled=!1,r.group.add(h)}}function ma(r,t){let e=new Se({side:Oe,depthWrite:!1,defines:{[t.kind||"DAY"]:1},uniforms:{uT:r.uT,a:{value:new nt(t.top)},b:{value:new nt(t.mid)},c:{value:new nt(t.low)},cl:{value:new nt(t.cloud||"#fff")},cs:{value:new nt(t.cloudShade||"#dfe3f5")},sd:{value:r.sunDir.clone().normalize()},cov:{value:t.cover??.5}},vertexShader:"varying vec3 d; void main() { d = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = p.xyww; }",fragmentShader:`varying vec3 d; uniform vec3 a, b, c, cl, cs, sd; uniform float uT, cov;
      float h(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
      float fbm(vec2 p) { float s = 0.0, w = .5; for (int i = 0; i < 5; i++) { s += n(p) * w; p = p * 2.03 + 7.1; w *= .5; } return s; }
      void main() { vec3 v = normalize(d); float y = v.y; vec3 k = mix(c, b, smoothstep(-.02, .22, y)); k = mix(k, a, smoothstep(.18, .85, y));
        float s = max(dot(v, sd), 0.0);
        #ifdef DAY
        k += vec3(1.0, .92, .82) * (pow(s, 900.0) * 1.2 + pow(s, 14.0) * .16);
        if (y > .01) { vec2 p = v.xz / (y + .16) * 1.05 + vec2(uT * .006, 0.0); float f = fbm(p * 1.25), g = fbm(p * 1.25 + sd.xz * .10 + .02), e = smoothstep(1.0 - cov, 1.0 - cov + .13, f); vec3 q = mix(cl, cs, smoothstep(-.02, .10, g - f + .35 * (f - .62))); k = mix(k, q, e * smoothstep(.01, .16, y)); }
        #endif
        #ifdef NIGHT
        vec2 g = vec2(atan(v.x, v.z) * 42.0, y * 60.0), id = floor(g); float r = h(id); if (r > .90 && y > .02) { vec2 q = fract(g) - .5 - (vec2(h(id + 3.1), h(id + 9.7)) - .5) * .6; k += vec3(1.0, .95, .98) * smoothstep(.11, .0, length(q)) * (.45 + .55 * sin(uT * (1.0 + r * 3.0) + r * 90.0)) * smoothstep(.02, .3, y); }
        #ifdef MOON
        k += vec3(1.0, .93, .80) * (smoothstep(.99870, .99885, s) * (.92 - .10 * n(v.xy * 60.0)) + pow(s, 60.0) * .22 + pow(s, 8.0) * .10);
        float f = fbm(v.xz / (y + .2) * 1.4 + uT * .01); k = mix(k, k * .8 + vec3(.13, .09, .18), smoothstep(.5, .8, f) * .7 * smoothstep(.0, .2, y));
        #endif
        #ifdef AURORA
        for (int i = 0; i < 3; i++) { float q = float(i), x = atan(v.x, -v.z) * 1.6; float w = .30 + .13 * q + .07 * sin(x * 2.3 + uT * .12 + q * 2.0) + .05 * sin(x * 5.1 - uT * .17 + q), z = (y - w) / .30;
          float band = smoothstep(-.03, .02, y - w) * exp(-max(z, 0.0) * 3.4), ray = .5 + .5 * n(vec2(x * 26.0 + uT * .4 + q * 9.0, y * 1.5)); k += mix(vec3(.25, 1.0, .68), vec3(.80, .42, 1.0), clamp(z * 1.4, 0.0, 1.0)) * band * ray * (.40 - .09 * q) * smoothstep(-2.6, -.4, -abs(x)); }
        #endif
        #endif
        gl_FragColor = vec4(k, 1.0);
        #include <colorspace_fragment>
      }`}),n=new ce(new ms(1,48,32),e);n.frustumCulled=!1,n.renderOrder=-10,r.group.add(n)}function pa(r,{n:t,size:e,color:n,color2:i,fall:s,box:o=14,shape:a="soft",glow:l=!1,wind:c=.5}){let h=new de,u=new Float32Array(t*3),d=new Float32Array(t*2);for(let x=0;x<t;x++)u.set([me()*o*2,me()*9,me()*o*2],x*3),d.set([me(),me()],x*2);h.setAttribute("position",new Ct(u,3)),h.setAttribute("sd",new Ct(d,2));let f=new Se({transparent:!0,depthWrite:!1,blending:l?xs:zi,defines:{["S_"+a.toUpperCase()]:1},uniforms:{uT:r.uT,uP:r.uP,uPx:r.uPx,a:{value:new nt(n)},b:{value:new nt(i||n)}},vertexShader:`attribute vec2 sd; uniform float uT, uPx; uniform vec3 uP; varying vec2 vS; varying float vA; varying float vR;
      void main() { vec3 q = position; q.y -= uT * ${s.toFixed(3)} * (.7 + .6 * sd.x); q.x += uT * ${c.toFixed(2)} * (.6 + .8 * sd.y) + sin(uT * (.8 + sd.x) + sd.y * 20.0) * .35; q.z += cos(uT * (.7 + sd.y) + sd.x * 17.0) * .35;
        q.xz = mod(q.xz - uP.xz, ${(o*2).toFixed(1)}) - ${o.toFixed(1)} + uP.xz; q.y = mod(q.y, 9.0) - .6 + uP.y; vec4 v = viewMatrix * vec4(q, 1.0); vS = sd; vR = uT * (1.0 + 2.0 * sd.x) + sd.y * 6.0;
        vA = smoothstep(.25, 1.0, -v.z) * (1.0 - smoothstep(${(o*.7).toFixed(1)}, ${o.toFixed(1)}, -v.z)); gl_Position = projectionMatrix * v; gl_PointSize = uPx * ${(e*1e3).toFixed(1)} * (.6 + .8 * sd.y) / max(-v.z, .4); }`,fragmentShader:`uniform vec3 a, b; uniform float uT; varying vec2 vS; varying float vA, vR;
      void main() { vec2 q = gl_PointCoord * 2.0 - 1.0; float m = 0.0; vec3 c = mix(a, b, vS.x);
        #ifdef S_PETAL
        float s = sin(vR), k = cos(vR); q = mat2(k, -s, s, k) * q; q.x /= .35 + .55 * abs(sin(vR * .7 + vS.y * 5.0)); float l = length(vec2(q.x * 1.25, q.y - .1 * abs(q.x))); m = 1.0 - smoothstep(.80, .92, l + .22 * smoothstep(.16, .0, abs(q.x)) * smoothstep(.4, 1.0, q.y)); c *= .92 + .12 * q.y;
        #else
        m = exp(-dot(q, q) * 4.0) * (1.0 - smoothstep(.8, 1.0, length(q)));
        #endif
        #ifdef S_FIRE
        m *= .5 + .5 * sin(uT * 2.0 + vS.x * 40.0); m += .8 * exp(-dot(q, q) * 40.0) * m;
        #endif
        if (m * vA < .01) discard; gl_FragColor = vec4(c, m * vA);
        #include <colorspace_fragment>
      }`}),g=new Xn(h,f);g.frustumCulled=!1,g.renderOrder=4,r.group.add(g),r.fx.push(g)}function ga(r,t,e){let n={id:r,label:t,group:new Ue,solid:[],seats:[],targets:[],fx:[],tick:[],uT:{value:0},uP:{value:new D},uPx:{value:1},uSun:{value:new nt(1,1,1)},bound:88,spawn:[0,0,0],night:0,wind:[.8,0,.25],step:"none",...e};return n.h=Pf(e.hexpr),n.height=n.sole=n.h.js,n}var xo=(r,t,e,n,i,s,o,a=.19,l=.21)=>{r.seats.push({x:t,z:e,yaw:n,h:i,w:s,loops:o,d:l});let c=Math.max(1,Math.round(s/.5));for(let h=0;h<c;h++){let u=c>1?(h/(c-1)-.5)*(s-.3):0;r.solid.push([t+Math.cos(n)*u-Math.sin(n)*.05,e-Math.sin(n)*u-Math.cos(n)*.05,a])}};function zm(r,t,e,n=0){let i=new $e,s=[];for(let u=0;u<=22;u++){let d=u/22,f=Math.PI*d;s.push(new Nt(Math.sin(f)*(.34-.1*d-.035*Math.sin(2*Math.PI*Math.min(1,d*1.12))),.585-Math.cos(f)*.585))}s[0].x=s[22].x=1e-4;let o=new Yo(s,32);i.add(o,"#e8566c",0,0,0);{let u=i.g[0],d=u.attributes.position,f=u.attributes.color,g=new nt("#fff6ee"),x=new nt("#ffd98a");for(let m=0;m<d.count;m++){let p=d.getX(m),_=d.getY(m),y=d.getZ(m),v=y>0&&Math.hypot(p/.19,(_-.86)/.19)<1,b=y>0&&Math.hypot(p/.2,(_-.36)/.22)<1;v||b?f.setXYZ(m,g.r,g.g,g.b):_>.6&&_<.66&&f.setXYZ(m,x.r,x.g,x.b)}}for(let u of[-1,1])i.add(new oi(.085,.17,4),"#e8566c",u*.13,1.13,0,{rz:-u*.32,ry:.78}).ball("#4a2f3a",.022,u*.075,.895,.222,{sy:1.5,sz:.5},1).ball("#ffb3b8",.03,u*.125,.835,.213,{sy:.6,sz:.4},1);i.ball("#d9707b",.013,0,.862,.243,{sz:.6},1).ball("#ffd98a",.045,0,.63,.272,{},2);let a=i.mesh(Tn({side:Te})),l=new Ue,c=r.height(t,e);a.rotation.y=n,l.add(a),r.group.add(l);let h=new Yc(l,t,c,e,{r:.32,h:1.2});r.targets.push(h),r.solid.push([t,e,.3]),r.tick.push(u=>h.tick(u))}var xa=(r,t,e,n,i,s)=>{r.light={sunCol:t,sunI:e,skyCol:n,gndCol:i,hemiI:s}};function K1(r){Is=11;let t=ga("field","\u6625\u306E\u8349\u539F",{icon:"\u{1F33C}",hint:"\u3069\u3053\u307E\u3067\u3082\u7D9A\u304F\u8349\u539F\u3002\u98A8\u8ECA\u3068\u6C17\u7403\u304C\u898B\u3048\u307E\u3059",sunDir:new D(.45,.62,.64),fog:["#dceafc",42,175],hexpr:"(1.5*sin(x*0.035+1.0)*cos(z*0.031)+0.8*sin(x*0.071+z*0.05)+0.22*sin(x*0.19)*sin(z*0.17))*sm(5.0,34.0,len(x,z))+sm(84.0,150.0,len(x,z))*(15.0+7.0*sin(x*0.045)*cos(z*0.05))",char:{sun:"#fffaf4",amb:"#fdf6ff",rim:.1,rimCol:"#fff2dc"}}),e=Pf("(1.0-sm(0.75,1.5,abs(x-7.0*sin(z*0.045)+0.2*sin(z*1.3))))");xa(t,"#fff1dc",2.5,"#dcebff","#c9dfa8",1.75),ma(t,{top:"#5da7ee",mid:"#a9d6fb",low:"#eaf5fd",cover:.5,cloudShade:"#ccd8f2"}),Kc(t,{colors:["#8fc463","#a9d472","#93c98e"],path:e,pathColor:"#dcc79c"}),Lf(t,{count:r.grass,base:"#76ad52",tip:"#b9e07c",tip2:"#d8ec94",clear:e.gl});let n=[];for(let h=0;h<900;h++){let u=h%9,d=u*2.1,f=7+u*6.5,g=Math.cos(d)*f+Ne(-6,6)*(.5+u*.12),x=Math.sin(d)*f+Ne(-6,6)*(.5+u*.12);e.js(g,x)<.2&&n.push([g,x,Ne(.75,1.35)])}Y1(t,n,["#ffffff","#ffb7cb","#ffe58a","#ff9db2","#d9c4ff"]);let i=km("leaf"),s={trunk:"#8a6a55",dark:"#5f9b57",light:"#b6df7e"},o=[go({...s,h:2.1,r:1.7}),go({...s,h:2.6,r:1.9,dark:"#5a9a68",light:"#a5da88"}),go({...s,h:1.7,r:1.5,light:"#cbe783"})],a=[[9.5,-9,1.9,0,.5]];for(let h=0;h<64;h++){let u=me()*6.283,d=Ne(24,96),f=Math.cos(u)*d,g=Math.sin(u)*d;e.js(f,g)<.01&&Math.hypot(f+34,g+40)>10&&a.push([f,g,Ne(.8,1.6)])}Bm(t,o,a,i);let l=new $e,c=(h,u)=>t.height(h,u);for(let h=0;h<26;h++){let u=-34+h*2.1,d=7*Math.sin(u*.045)-2.4,f=c(d,u);if(!(h>11&&h<17)){if(l.box("#f4ece0",.09,.95,.09,d,f+.42,u),h<25&&h!==11){let g=u+2.1,x=7*Math.sin(g*.045)-2.4,m=Math.atan2(x-d,2.1);for(let p of[.42,.74])l.box("#f4ece0",.05,.08,2.14,(d+x)/2,(f+c(x,g))/2+p,u+1.05,{ry:m,rx:-(c(x,g)-f)/2.1})}t.solid.push([d,u,.25])}}{let d=c(7.4,-5.2);l.box("#c98f63",1.5,.07,.42,7.4,d+.44,-5.2,{ry:.5}).box("#c98f63",1.5,.34,.06,7.4-.1,d+.74,-5.2-.19,{ry:.5,rx:-.15});for(let f of[-.6,.6])l.box("#7d5a48",.08,.44,.36,7.4+f*.88,d+.22,-5.2-f*.48,{ry:.5});xo(t,7.4,-5.2,.5,.475,1.5,["Chair","ChairLean"])}{let d=c(-2.1,-1.5);l.cyl("#8a6a55",.3,.235,.43,-2.1,d+.195,-1.5,{},13).cyl("#e6c79a",.225,.225,.012,-2.1,d+.414,-1.5,{},13).cyl("#c79f6e",.15,.15,.004,-2.1,d+.4215,-1.5,{},13).cyl("#e6c79a",.115,.115,.004,-2.1,d+.4235,-1.5,{},13);for(let f=0;f<4;f++)l.ball("#8a6a55",.1,-2.1+Math.cos(f*1.6+.4)*.27,d+.03,-1.5+Math.sin(f*1.6+.4)*.27,{sy:.6},1);xo(t,-2.1,-1.5,.7,.425,.42,["Chair"],.2)}zm(t,2.9,-1.9,-.4);{let d=c(-34,-40);l.cyl("#fff6ea",2.5,1.55,8.4,-34,d+4,-40,{},16).cyl("#d9707b",2,.1,2,-34,d+9.1,-40,{},16).box("#a8684d",1.1,2,.2,-33,d+1,-40+2.15,{ry:.43});for(let m of[3.4,5.9])l.box("#8fb8d8",.7,.8,.2,-34+.85,d+m,-40+1.85,{ry:.43,rx:-.1});t.solid.push([-34,-40,2.8]);let f=new $e;for(let m=0;m<4;m++){let p=m*Ze/2;f.box("#8a6a55",.12,4.6,.1,-Math.sin(p)*2.3,Math.cos(p)*2.3,0,{rz:p}),f.box("#fffaf2",.95,3.5,.04,-Math.sin(p)*2.75+Math.cos(p)*.42,Math.cos(p)*2.75+Math.sin(p)*.42,.03,{rz:p})}f.ball("#d9707b",.28,0,0,.15);let g=f.mesh(Tn({side:Te})),x=new Ue;x.position.set(-34+.85,d+8.1,-40+1.9),x.rotation.y=.43,x.add(g),t.group.add(x),t.tick.push(m=>{g.rotation.z=-m*.5})}return t.group.add(l.mesh(Tn())),[["#ff9fb2","#fff4ee",-30,24,-62],["#8fc7f0","#fffbe8",34,31,-74],["#ffd27a","#ff9f9f",62,27,-20]].forEach(([h,u,d,f,g],x)=>{let m=new $e;for(let _=0;_<12;_++)m.add(new ms(3.4,4,14,_*Ze/6,Ze/6),_%2?h:u,0,0,0,{sy:1.12});m.cyl("#b98257",.55,.7,.9,0,-5.6,0);for(let[_,y]of[[.5,.5],[-.5,.5],[.5,-.5],[-.5,-.5]])m.cyl("#8a6a55",.025,.025,2.4,_,-4.1,y,{},4);let p=m.mesh(Tn());p.castShadow=!1,t.group.add(p),t.tick.push(_=>p.position.set(d+Math.sin(_*.05+x)*6,f+Math.sin(_*.3+x*2)*.8,g))}),pa(t,{n:r.fx*.5|0,size:.028,color:"#ffffff",color2:"#ffe9f0",fall:.05,wind:.5,box:11}),t}function Z1(r){Is=23;let t=ga("beach","\u590F\u306E\u6D77\u8FBA",{icon:"\u{1F3D6}\uFE0F",hint:"\u6CE2\u6253\u3061\u304E\u308F\u3092\u6B69\u3051\u307E\u3059\u3002\u7802\u306B\u8DB3\u3042\u3068\u304C\u6B8B\u308A\u307E\u3059",sunDir:new D(-.5,.66,.3),fog:["#d5effa",60,260],bound:70,minZ:-17.5,spawn:[0,4,0],step:"sand",wind:[1.2,0,.8],hexpr:"sm(-34.0,14.0,z+2.5*sin(x*0.05))*4.0-2.55+0.10*sin(x*0.45)*sin(z*0.38)*sm(-6.0,4.0,z)+sm(16.0,46.0,z)*(3.2+0.9*sin(x*0.09))+sm(70.0,120.0,len(x,z-20.0))*sm(0.0,30.0,z)*12.0",char:{sun:"#fffbf2",amb:"#f3f8ff",rim:.13,rimCol:"#fff6e0"}});xa(t,"#fff4df",2.35,"#d9f1ff","#f0dfc0",1.55),ma(t,{top:"#2f8fe6",mid:"#86cdf8",low:"#e4f6fd",cover:.42,cloudShade:"#cfe0f5"}),t.tint=(l,c,h)=>{let u=t.height(c,h);l.lerp(new nt("#d2b58c"),(1-qt.smoothstep(u,.02,.3))*.75),l.lerp(new nt("#9cc878"),qt.smoothstep(h,26,36)*.9)},Kc(t,{colors:["#f6e3bd","#fbedcf"]}),Lf(t,{count:r.grass*.5|0,h:.5,w:.018,base:"#8fb765",tip:"#d3e39a",clear:"1.0-sm(24.0,33.0,z+3.0*sin(x*0.3))",bend:1.4});let e=new ce(new Un(700,420,1,1).rotateX(-Ze/2).translate(0,0,-190),new Se({transparent:!0,fog:!0,uniforms:{...ar.clone(ut.fog),uT:t.uT,sd:{value:t.sunDir.clone().normalize()}},vertexShader:`varying vec3 w; 
      #include <fog_pars_vertex>
      void main() { vec4 p = modelMatrix * vec4(position, 1.0); w = p.xyz; vec4 mvPosition = viewMatrix * p; gl_Position = projectionMatrix * mvPosition;
      #include <fog_vertex>
      }`,fragmentShader:`varying vec3 w; uniform float uT; uniform vec3 sd;
      #include <common>
      #include <fog_pars_fragment>
      ${Om} float H(float x, float z) { return ${t.h.gl}; }
      float h(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
      void main() { float swell = .16 * sin(uT * .55 + w.x * .05) + .05 * sin(uT * 1.1 + w.x * .22), dep = swell - H(w.x, w.z) + (n(w.xz * .9 + uT * .1) - .5) * .10; if (dep < 0.0) discard;
        vec3 c = mix(vec3(.50, .90, .90), vec3(.07, .52, .78), smoothstep(.1, 2.4, dep)); c = mix(c, vec3(.05, .33, .66), smoothstep(-40.0, -170.0, w.z)); float far = smoothstep(60.0, 8.0, distance(cameraPosition, w));
        float wv = n(w.xz * vec2(.35, 1.1) + vec2(uT * .25, uT * .5)) + .5 * n(w.xz * vec2(1.2, 2.9) - uT * .4); c = mix(c, vec3(.80, .97, 1.0), smoothstep(1.04, 1.10, wv) * (.25 + .5 * far));
        float r = n(w.xz * 1.6 + uT * .3), line = sin(dep * 7.5 - uT * 1.4 + r * 2.4), foam = (1.0 - smoothstep(.02, .16 + .10 * r, dep)) + smoothstep(.72, .95, line) * (1.0 - smoothstep(.2, 1.2, dep)) * .85; c = mix(c, vec3(1.0, 1.0, 1.0), clamp(foam, 0.0, 1.0));
        vec3 V = normalize(cameraPosition - w), N = normalize(vec3((n(w.xz * 1.3 + uT * .8) - .5) * .5, 1.0, (n(w.xz * 1.3 - uT * .7 + 9.0) - .5) * .5)); c += vec3(1.0, .97, .88) * smoothstep(.965, .99, dot(reflect(-sd, N), V)) * .9;
        gl_FragColor = vec4(c, clamp(smoothstep(0.0, .12, dep) * .55 + smoothstep(.2, 1.4, dep) * .5 + foam, 0.0, 1.0));
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`}));e.renderOrder=1,t.group.add(e);let n=new $e,i=t.height;for(let[l,c,h,u]of[[-8,13,1,.25],[-11.5,16,1.2,-.2],[12,15,1.15,-.3],[24,13,.95,.2],[-26,15,1.1,.3],[-40,17,1.2,.1],[38,18,1.2,-.2],[17,24,1.3,.2]]){let d=l,f=i(l,c)-.1,g=u;for(let x=0;x<9;x++){let m=.62*h;n.cyl(x%2?"#a98662":"#b99872",.17*h*(1-x*.05),.145*h*(1-x*.05),m*1.05,d+Math.sin(g)*m/2,f+Math.cos(g)*m/2,c,{rz:-g},8),d+=Math.sin(g)*m,f+=Math.cos(g)*m,g*=.82}for(let x=0;x<11;x++){let m=x*.5712+l,p=new Un(.62*h,2.7*h,2,7).translate(0,1.35*h,0),_=p.attributes.position;for(let y=0;y<_.count;y++){let v=_.getY(y)/(2.7*h),b=_.getX(y)*Math.sin(Math.PI*Math.min(1,v*.86+.12));_.setXYZ(y,b,(.42*Math.sin(v*2.2)-.95*v*v)*h-Math.abs(b)*.5,v*2.45*h)}p.computeVertexNormals(),n.add(p,"#5fa35a",d,f,c,{ry:m,top:"#a9d86a"})}for(let x=0;x<3;x++)n.ball("#8a5f43",.14*h,d+Math.cos(x*2.1)*.2,f-.12,c+Math.sin(x*2.1)*.2,{},1);t.solid.push([l,c,.3])}let s=(l,c,h,u)=>{let d=i(l,c);n.cyl("#fff",.03,.03,2.3,l,d+1.1,c,{rz:.1},6);for(let f=0;f<12;f++)n.add(new oi(1.45,.55,2,1,!0,f*Ze/6,Ze/6),f%2?h:u,l-.12,d+2.2,c,{rz:.1});t.solid.push([l,c,.15]),n.box(h,.75,.05,1.9,l+.9,d+.06,c+.2,{ry:.15}).box("#ffffff",.75,.052,.24,l+.84,d+.062,c-.3,{ry:.15})};s(-4.6,1.5,"#ff8fa6","#fffaf4"),s(7.5,2.4,"#69bfe8","#fffaf4"),s(15.5,.4,"#ffc861","#fffaf4");{for(let h=0;h<6;h++)n.add(new ms(.24,3,10,h*Ze/3,Ze/3),["#ff7f93","#fff","#5fb7ec"][h%3],1.9,i(1.9,1.6)+.23,1.6,{rz:.5});t.solid.push([1.9,1.6,.24])}{let h=i(-1.7,2.7),u=Ze-.25;n.cyl("#c9ad8a",.19,.165,1.75,-1.7,h+.185,2.7,{rz:Ze/2,ry:u,rx:0},10);for(let[d,f,g]of[[-.62,.42,.5],[.55,.34,-.7]])n.cyl("#bda07c",.05,.02,f,-1.7+Math.cos(u)*d,h+.38,2.7-Math.sin(u)*d,{rx:-.5,rz:g},6);xo(t,-1.7,2.7,u,.36,1.1,["ChairLean","Chair"],.18,.14)}n.ball("#7b9b78",13,-78,-3,-72,{sy:.55,sx:1.5}).ball("#8aa987",8,-62,-3,-76,{sy:.5}).cyl("#fffaf2",1.6,1.05,9,-74,8,-70,{},14).cyl("#e4626d",1.38,1.27,1.9,-74,8.4,-70,{},14).cyl("#6b7690",1.2,1.2,.25,-74,12.6,-70,{},14).cyl("#ffe7a0",.7,.7,1.2,-74,13.3,-70,{},10).cyl("#e4626d",.95,.05,.9,-74,14.3,-70,{},12),n.ball("#93b7a9",30,95,-8,-190,{sy:.5,sx:2}).ball("#a3c3b8",24,150,-8,-175,{sy:.5,sx:2}),t.group.add(n.mesh(Tn({side:Te})));let o=new $e;o.add(new ms(1,12,6,0,6.3,Ze/2,Ze/2),"#ffffff",0,.35,0,{sx:2.4,sy:.75,sz:.8}).cyl("#c08b62",.05,.04,4.6,.2,2.4,0,{},6).add(new de().setAttribute("position",new ie([0,0,0,2.1,.1,0,0,3.7,0],3)).setAttribute("normal",new ie([0,0,1,0,0,1,0,0,1],3)).setAttribute("uv",new ie([0,0,0,0,0,0],2)),"#ff9fb2",.3,.75,0);let a=o.mesh(Tn({side:Te}));return t.group.add(a),t.tick.push(l=>{a.position.set(16+Math.sin(l*.04)*9,-.05+.12*Math.sin(l*1.1),-44),a.rotation.set(.04*Math.sin(l*.9),.3,.05*Math.sin(l*1.2))}),pa(t,{n:r.fx*.25|0,size:.022,color:"#ffffff",fall:-.03,wind:.7,box:11}),t}function $1(r){Is=37;let t=ga("night","\u591C\u685C\u306E\u795E\u793E",{icon:"\u{1F338}",hint:"\u6E80\u6708\u3068\u63D0\u706F\u306E\u53C2\u9053\u3002\u82B1\u3073\u3089\u3068\u307B\u305F\u308B\u304C\u821E\u3044\u307E\u3059",sunDir:new D(-.42,.42,-.8),fog:["#3a2c5e",16,95],bound:58,night:1,wind:[.6,0,.3],spawn:[0,12,0],hexpr:"(0.5*sin(x*0.11+1.0)*cos(z*0.09)+0.3*sin(x*0.23+z*0.17))*sm(5.0,16.0,abs(x))+sm(26.0,60.0,abs(x))*5.0+sm(46.0,70.0,len(x,z))*6.0",char:{sun:"#ffe9ea",amb:"#c9b2ea",rim:.45,rimCol:"#bfa8ff"}}),e=Pf("(1.0-sm(1.75,1.95,abs(x)))");xa(t,"#d6c8ff",1.7,"#a99cd6","#8a6488",1.9),t.uSun.value.set("#a99ccb"),ma(t,{kind:"NIGHT",top:"#141338",mid:"#33265f",low:"#6d4a86"}),t.group.children.at(-1).material.defines.MOON=1,Kc(t,{colors:["#5d7362","#6a7a66","#54606c"],path:e,pathColor:"#b5a8b8"}),Lf(t,{count:r.grass*.6|0,h:.2,base:"#5c7a5a",tip:"#93ab80",tip2:"#c39ab0",clear:e.gl});let n=km("petal"),i={trunk:"#5c4150",dark:"#e08fb0",light:"#ffe6ee",size:.3,cards:150,glow:"#6b3a58"},s=[go({...i,h:2.3,r:2.1,spread:1.15}),go({...i,h:2,r:1.9,light:"#ffeef2"}),go({...i,h:2.6,r:2.2,dark:"#cf7ba2"})],o=[];for(let m=0;m<9;m++)for(let p of[-1,1])o.push([p*Ne(5.2,6.8),18-m*5.4+Ne(-.8,.8),Ne(1,1.35)]);for(let m=0;m<34;m++){let p=me()<.5?-1:1;o.push([p*Ne(11,42),Ne(-48,40),Ne(.9,1.6)])}Bm(t,s,o,n,"#5a3350");let a=new $e,l=new $e,c=t.height;for(let m=0;m<64;m++)for(let p of[-1.15,0,1.15])a.box(["#c6bac6","#b3a7b8","#bcb0bf"][me()*3|0],1.1,.08,.98,p,-.034+Ne(0,.008),28-m*1.04);{let m=t.sole;t.sole=(p,_)=>m(p,_)+(Math.abs(p)<1.72&&_<28.5&&_>-38?.01:0)}let h=(m,p)=>{for(let _ of[-1,1])a.cyl("#e0523f",.22*p,.18*p,4.6*p,_*2.35*p,2.3*p,m,{rz:_*.035},12).cyl("#3a3040",.28*p,.26*p,.5*p,_*2.42*p,.2*p,m,{},12),t.solid.push([_*2.4*p,m,.3*p]);a.box("#e0523f",5.6*p,.28*p,.26*p,0,3.72*p,m).box("#e0523f",6.5*p,.3*p,.36*p,0,4.62*p,m).box("#352a3c",7*p,.16*p,.5*p,0,4.85*p,m).box("#352a3c",.5*p,.72*p,.12*p,0,4.17*p,m)};h(6,1),h(-9,1),h(-24,1.05);for(let m=0;m<8;m++)for(let p of[-1,1]){let _=p*2.75,y=14-m*5.4;Math.abs(y+24)<1||(m%2?(a.cyl("#9b90a4",.3,.22,.25,_,.1,y,{},6).cyl("#a89db0",.13,.11,.8,_,.6,y,{},8).cyl("#9b90a4",.16,.3,.14,_,1.05,y,{},6).cyl("#9b90a4",.42,.06,.28,_,1.6,y,{},6).ball("#a89db0",.07,_,1.78,y,{},1),l.box("#ffd28a",.3,.32,.3,_,1.29,y),t.solid.push([_,y,.32])):(a.cyl("#4a3a48",.05,.04,2.6,_,1.3,y,{},6).box("#4a3a48",.7,.05,.05,_-p*.3,2.55,y),l.ball("#ff9a7a",.26,_-p*.55,2.12,y,{sy:1.25},2),a.cyl("#352a3c",.13,.13,.06,_-p*.55,2.45,y,{},10).cyl("#352a3c",.13,.13,.06,_-p*.55,1.79,y,{},10),t.solid.push([_,y,.12])))}{let _=c(2.62,11.3);a.box("#c8374a",.56,.035,1.62,2.62,_+.4125,11.3).box("#8f2438",.57,.06,.1,2.62,_+.385,11.3-.74).box("#8f2438",.57,.06,.1,2.62,_+.385,11.3+.74).box("#6b4a4a",.5,.06,1.5,2.62,_+.365,11.3);for(let y of[-1,1])for(let v of[-1,1])a.box("#5a3d42",.06,.36,.06,2.62+y*.2,_+.17,11.3+v*.64);xo(t,2.62,11.3,-Ze/2,.43,1.4,["Chair","ChairLean"],.19,.28)}{a.box("#a99db0",11,.7,9,0,.3,-36).box("#b8acbd",4,.35,1.2,0,.15,-36+4.9).box("#f4e6da",7.4,3,5.2,0,2.1,-36-.4);for(let p of[-3.6,-1.6,1.6,3.6])a.cyl("#d8503f",.17,.16,3.1,p,2.1,-36+2.9,{},10);a.box("#c9443a",8.2,.3,.3,0,3.6,-36+2.9);for(let p of[-1,1])for(let _=0;_<7;_++)a.box(_%2?"#4b4668":"#534e72",10.6-_*.28,.16,1,0,3.85+_*.36+(_>4?.1*(_-4):0),-36-.2+p*(4-_*.62),{rx:p*(.5+_*.04)});a.box("#3b3558",9,.36,.6,0,6.45,-36-.2),l.box("#ffc986",2.6,1.9,.08,0,1.75,-36+2.24);for(let p of[-.85,0,.85])a.box("#8a4a40",.07,1.95,.1,p,1.75,-36+2.26);for(let p of[-2.5,2.5])l.ball("#ffab7d",.34,p,2.85,-36+3.2,{sy:1.25},2);a.cyl("#d9b26a",.13,.13,1.6,0,2.7,-36+3.1,{},8),t.solid.push([-3.7,-36,5],[3.7,-36,5],[0,-36,5])}t.group.add(a.mesh(Tn()));let u=new ce(Ss(l.g),new Ve({vertexColors:!0}));t.group.add(u);let d=new de,f=[];for(let m=0;m<8;m++)for(let p of[-1,1]){let _=14-m*5.4;Math.abs(_+24)<1||f.push(m%2?p*2.75:p*2.2,m%2?1.3:2.12,_)}d.setAttribute("position",new ie(f,3));let g=document.createElement("canvas");g.width=g.height=64;{let m=g.getContext("2d"),p=m.createRadialGradient(32,32,0,32,32,32);p.addColorStop(0,"rgba(255,190,130,.75)"),p.addColorStop(.35,"rgba(255,150,110,.24)"),p.addColorStop(1,"rgba(255,130,110,0)"),m.fillStyle=p,m.fillRect(0,0,64,64)}let x=new ps({map:new $s(g),size:3.2,transparent:!0,depthWrite:!1,blending:xs,fog:!1});return t.group.add(new Xn(d,x)),t.tick.push(m=>{x.opacity=.85+.1*Math.sin(m*2.3)+.05*Math.sin(m*7.1)}),pa(t,{n:r.fx,size:.055,color:"#ffc3d6",color2:"#ffeaf1",fall:.42,wind:.35,shape:"petal",box:12}),pa(t,{n:r.fx*.12|0,size:.085,color:"#d8ff9a",color2:"#fff3a0",fall:0,wind:.08,shape:"fire",glow:!0,box:10}),t}function j1(r){Is=53;let t=ga("snow","\u96EA\u539F\u3068\u30AA\u30FC\u30ED\u30E9",{icon:"\u2744\uFE0F",hint:"\u8DB3\u3042\u3068\u3092\u3064\u3051\u3066\u6B69\u3051\u307E\u3059\u3002\u5C0F\u5C4B\u3068\u305F\u304D\u706B\u304C\u3042\u308A\u307E\u3059",sunDir:new D(.35,.6,.55),fog:["#8fa3d6",26,130],bound:74,night:.8,wind:[.9,0,-.3],step:"snow",spawn:[0,6,0],hexpr:"(0.9*sin(x*0.06+0.6)*cos(z*0.052)+0.45*sin(x*0.13+z*0.09)+0.10*sin(x*0.4)*cos(z*0.37))*sm(4.0,24.0,len(x,z))+sm(62.0,120.0,len(x,z))*(16.0+9.0*sin(x*0.07)*cos(z*0.06))",char:{sun:"#f6f3ff",amb:"#c4ccf2",rim:.42,rimCol:"#b9f2e6"}});xa(t,"#dfe6ff",1.9,"#a9b6ec","#a79fd0",1.7),ma(t,{kind:"NIGHT",top:"#0f1a45",mid:"#2c3f85",low:"#8ea0d8"}),t.group.children.at(-1).material.defines.AURORA=1,Kc(t,{colors:["#eef2ff","#dfe7fb","#cfdaf5"]});let e=a=>{let l=new $e;l.cyl("#6b5660",.16,.1,a*.4,0,a*.18,0,{},7);for(let c=0;c<6;c++){let h=a*.3*(1-c*.145),u=a*(.24+c*.125);l.add(new oi(h,a*.25,11,1),"#47698a",0,u,0,{ry:c,top:"#7fa3b4"}).add(new oi(h*.82,a*.17,11,1),"#e3ebff",0,u+a*.052,0,{ry:c,top:"#ffffff"})}return Ss(l.g)},n=[];for(let a=0;a<150;a++){let l=me()*6.283,c=Ne(13,90),h=Math.cos(l)*c,u=Math.sin(l)*c;Math.hypot(h+9,u+9)>6&&n.push([h,u,Ne(.8,1.7)])}[3.6,4.6].forEach((a,l)=>{let c=n.filter((d,f)=>f%2===l),h=new ri(e(a),Tn(),c.length),u=new mt;c.forEach(([d,f,g],x)=>{h.setMatrixAt(x,u.compose(new D(d,t.height(d,f)-.1,f),new jt().setFromAxisAngle(new D(0,1,0),me()*6),new D(g,g,g))),t.solid.push([d,f,.55*g])}),h.castShadow=!0,h.frustumCulled=!1,t.group.add(h)});let i=new $e,s=new $e,o=t.height;{let c=o(-9,-9),h={ry:.5},u=(d,f)=>[-9+d*Math.cos(.5)+f*Math.sin(.5),-9-d*Math.sin(.5)+f*Math.cos(.5)];for(let d=0;d<8;d++)i.box(d%2?"#9c6f58":"#a97a60",5,.33,4,-9,c+.1+d*.31,-9,h);for(let d of[-1,1]){let[f,g]=u(0,d*1.25);i.box("#f8faff",5.9,.34,3.05,f,c+3.12,g,{ry:.5,rx:d*.62})}for(let d of[-1,1]){let[f,g]=u(d*2.45,0);i.add(new xi(1.95,1.95,.1,3),"#a97a60",f,c+2.75,g,{ry:.5,rz:Ze/2,sx:.75})}{let[d,f]=u(1.4,-.9);i.box("#8d8aa0",.55,1.6,.55,d,c+3.8,f,h).box("#fff",.66,.16,.66,d,c+4.65,f,h)}{let[d,f]=u(-.9,2.04);i.box("#7a4a42",.95,1.75,.1,d,c+1.05,f,h)}{let[d,f]=u(1.05,2.05);s.box("#ffd58c",1.15,.85,.06,d,c+1.45,f,h),i.box("#7a4a42",.06,.9,.1,d,c+1.45,f,h).box("#7a4a42",1.2,.06,.1,d,c+1.45,f,h)}t.solid.push([-9,-9,2.7]);for(let d of[-1.5,1.5])t.solid.push([...u(d,0),2.2])}{let c=o(3.4,-1.2);i.ball("#ffffff",.52,3.4,c+.42,-1.2).ball("#ffffff",.38,3.4,c+1.12,-1.2).ball("#ffffff",.27,3.4,c+1.62,-1.2).add(new oi(.045,.28,7),"#ff9a4d",3.4,c+1.62,-1.2+.36,{rx:Ze/2}).cyl("#d9606c",.3,.3,.13,3.4,c+1.38,-1.2,{},14).box("#d9606c",.13,.42,.07,3.4+.14,c+1.16,-1.2+.33,{rz:.1}).cyl("#3b3450",.3,.3,.04,3.4,c+1.83,-1.2,{},14).cyl("#3b3450",.19,.18,.3,3.4,c+1.98,-1.2,{},14);for(let h of[-.1,.1])i.ball("#3b3450",.035,3.4+h,c+1.7,-1.2+.245,{},1);for(let h of[-1,1])i.cyl("#6b5660",.025,.015,.75,3.4+h*.62,c+1.28,-1.2,{rz:-h*1},5);t.solid.push([3.4,-1.2,.55])}{let c=o(-2.6,-3.6);for(let f=0;f<9;f++)i.ball("#8d8aa0",.15,-2.6+Math.cos(f*.7)*.52,c+.06,-3.6+Math.sin(f*.7)*.52,{},1);for(let f=0;f<4;f++)i.cyl("#7a5546",.07,.07,.85,-2.6,c+.16,-3.6,{ry:f*.8,rx:1.3},6);t.solid.push([-2.6,-3.6,.65]);let h=new $e;h.add(new oi(.26,.85,9),"#ff7a45",0,.42,0,{top:"#ffd36b"}).add(new oi(.15,.55,8),"#ffe28a",0,.32,0,{top:"#fffbe0"});let u=new ce(Ss(h.g),new Ve({vertexColors:!0}));u.position.set(-2.6,c+.12,-3.6),t.group.add(u);let d=new tr("#ff9a5a",14,9,1.8);d.position.set(-2.6,c+.9,-3.6),t.group.add(d),t.tick.push(f=>{u.scale.set(1+.1*Math.sin(f*9),1+.18*Math.sin(f*7.3)+.08*Math.sin(f*17),1+.1*Math.cos(f*8)),u.rotation.y=f*2,d.intensity=14+3*Math.sin(f*9.7)+2*Math.sin(f*23)}),i.cyl("#8a6555",.2,.2,1.5,-2.6-1.4,c+.2,-3.6+.5,{rx:Ze/2,ry:.3},9),xo(t,-2.6-1.4,-3.6+.5,1.871,.4,1.3,["ChairWarm","Chair"],.18,.15)}return t.group.add(i.mesh(Tn({side:Te}))),t.group.add(new ce(Ss(s.g),new Ve({vertexColors:!0}))),pa(t,{n:r.fx*1.4|0,size:.034,color:"#ffffff",color2:"#e3ecff",fall:.55,wind:.45,box:12}),t}function J1(){Is=71;let r=ga("studio","\u30B9\u30BF\u30B8\u30AA",{icon:"\u{1F380}",hint:"\u660E\u308B\u3044\u90E8\u5C4B\u3067\u3058\u3063\u304F\u308A\u898B\u3089\u308C\u307E\u3059",sunDir:new D(.35,.7,.6),fog:["#fdeef2",14,40],bound:9,wind:[0,0,0],hexpr:"0.0*x*z",char:{sun:"#fffdfb",amb:"#fff6fb",rim:0,rimCol:"#fff"}});xa(r,"#fff8f2",2,"#ffffff","#ffe9ef",2);let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d");e.fillStyle="#fdf1f4",e.fillRect(0,0,512,512),e.fillStyle="#fbe0e8";for(let s=0;s<8;s++)for(let o=0;o<8;o++)(s+o)%2&&e.fillRect(s*64,o*64,64,64);let n=new $s(t);n.colorSpace=Ie,n.wrapS=n.wrapT=xn,n.repeat.set(10,10),n.anisotropy=8;let i=new ce(new Gi(20,64).rotateX(-Ze/2),new gs({map:n}));i.receiveShadow=!0,r.group.add(i);{let s=new $e,o=1.75,a=-.5;s.cyl("#f5a9ba",.25,.25,.36,o,.22,a,{},28).cyl("#ffd3dd",.235,.225,.05,o,.418,a,{},28).cyl("#fff",.255,.255,.03,o,.385,a,{},28).cyl("#d9808f",.23,.24,.05,o,.025,a,{},28),r.group.add(s.mesh(Tn())),xo(r,o,a,-.35,.44,.44,["Chair"],.2)}return zm(r,-1.9,-.7,.5),ma(r,{kind:"PLAIN",top:"#f9cfdb",mid:"#fde6ec",low:"#fdeef2"}),r}var Zc=[{id:"field",label:"\u6625\u306E\u8349\u539F",icon:"\u{1F33C}",make:K1},{id:"beach",label:"\u590F\u306E\u6D77\u8FBA",icon:"\u{1F3D6}\uFE0F",make:Z1},{id:"night",label:"\u591C\u685C\u306E\u795E\u793E",icon:"\u{1F338}",make:$1},{id:"snow",label:"\u96EA\u539F\u3068\u30AA\u30FC\u30ED\u30E9",icon:"\u2744\uFE0F",make:j1},{id:"studio",label:"\u30B9\u30BF\u30B8\u30AA",icon:"\u{1F380}",make:J1}];var Q1="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",tM=`
varying vec2 vUv; uniform sampler2D tex; uniform vec2 dir; uniform float pick;
void main() {
  vec3 c = vec3(0.0); float s = 0.0;
  for (int i = -4; i <= 4; i++) {
    float w = exp(-float(i * i) / 7.0); vec3 t = min(texture2D(tex, vUv + dir * float(i) * 1.35).rgb, vec3(1.6));
    if (pick > 0.5) t *= mix(0.40, 1.0, smoothstep(0.35, 0.95, max(t.r, max(t.g, t.b))));
    c += t * w; s += w;
  }
  gl_FragColor = vec4(c / s, 1.0);
}`,eM=`
varying vec2 vUv; uniform sampler2D tex, soft; uniform float uShojo, uNight, uTime; uniform vec2 res;
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
vec3 toS(vec3 c) { return mix(c * 12.92, 1.055 * pow(max(c, 0.0), vec3(0.41666)) - 0.055, step(0.0031308, c)); }
void main() {
  vec3 c = texture2D(tex, vUv).rgb, b = texture2D(soft, vUv).rgb;
  c = toS(clamp(c, 0.0, 1.0)); b = toS(clamp(b, 0.0, 1.0));
  // \u30C7\u30A3\u30D5\u30E5\u30FC\u30B8\u30E7\u30F3: \u307C\u304B\u3057\u305F\u660E\u90E8\u3092\u30B9\u30AF\u30EA\u30FC\u30F3\u5408\u6210
  vec3 g = 1.0 - (1.0 - c) * (1.0 - b * b * mix(0.30, 0.42, uNight));
  g = mix(g, c, 0.28);
  // \u30D1\u30B9\u30C6\u30EB: \u9ED2\u3092\u7D2B\u304C\u304B\u3063\u305F\u7070\u3078\u6301\u3061\u4E0A\u3052\u3001\u4E2D\u9593\u3092\u660E\u308B\u304F\u3001\u5C11\u3057\u3060\u3051\u6843\u8272\u306B
  float l = dot(g, vec3(0.299, 0.587, 0.114));
  g = mix(g, g * (1.0 - 0.055) + vec3(0.050, 0.030, 0.050), 1.0 - 0.6 * uNight);
  g = pow(g, vec3(0.97)); g = mix(g, g * g * (3.0 - 2.0 * g), 0.16);
  g = mix(vec3(dot(g, vec3(0.299, 0.587, 0.114))), g, 1.20);
  g += vec3(0.010, -0.004, 0.004) * (1.0 - l);
  // \u6C34\u5F69\u7D19\u306E\u3080\u3089\u3068\u5468\u8FBA\u306E\u767D\u3044\u629C\u3051
  vec2 q = vUv * res;
  g *= 1.0 + (noise(q / 2.2) - 0.5) * 0.018 + (noise(q / 95.0) - 0.5) * 0.030;
  vec2 v = (vUv - 0.5) * vec2(1.0, 0.92); float e = smoothstep(0.36, 0.78, length(v));
  g = mix(g, mix(vec3(1.0, 0.965, 0.972), vec3(0.32, 0.22, 0.42), uNight), e * mix(0.28, 0.20, uNight));
  gl_FragColor = vec4(mix(c, g, uShojo), 1.0);
}`,$c=class{constructor(t){this.r=t,this.quad=new ce(new Un(2,2)),this.quad.frustumCulled=!1,this.scene=new Ys,this.scene.add(this.quad),this.cam=new Xs;let e={type:ci,depthBuffer:!1};this.main=new yn(4,4,{type:ci,samples:4}),this.a=new yn(4,4,e),this.b=new yn(4,4,e);let n=(i,s)=>new Se({vertexShader:Q1,fragmentShader:i,uniforms:s,depthTest:!1,depthWrite:!1});this.blur=n(tM,{tex:{value:null},dir:{value:new Nt},pick:{value:1}}),this.final=n(eM,{tex:{value:this.main.texture},soft:{value:this.b.texture},uShojo:{value:1},uNight:{value:0},uTime:{value:0},res:{value:new Nt}}),this.enabled=!0}resize(t,e){this.main.setSize(t,e);let n=Math.max(t,e)>1400?5:4;this.a.setSize(Math.max(4,t/n|0),Math.max(4,e/n|0)),this.b.setSize(this.a.width,this.a.height),this.final.uniforms.res.value.set(t,e)}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}render(t,e,n,i){if(!this.enabled||n<.01){this.r.setRenderTarget(null),this.r.render(t,e);return}this.r.setRenderTarget(this.main),this.r.render(t,e);let s=this.blur.uniforms,o=this.a,a=this.b,l=this.r.shadowMap.autoUpdate;this.r.shadowMap.autoUpdate=!1,s.pick.value=1,s.tex.value=this.main.texture,s.dir.value.set(1/o.width,0),this.pass(this.blur,o),s.pick.value=0,s.tex.value=o.texture,s.dir.value.set(0,1/o.height),this.pass(this.blur,a),s.tex.value=a.texture,s.dir.value.set(1.9/o.width,0),this.pass(this.blur,o),s.tex.value=o.texture,s.dir.value.set(0,1.9/o.height),this.pass(this.blur,a),this.final.uniforms.uShojo.value=n,this.final.uniforms.uNight.value=i,this.pass(this.final,null),this.r.shadowMap.autoUpdate=l}},jc=class{constructor(t=46){let e=new de,n=new Float32Array(t*3),i=new Float32Array(t*4);for(let s=0;s<t;s++){let o=Math.random()*6.283,a=.55+Math.random()**.7*2.3;n.set([Math.cos(o)*a,.15+Math.random()*2.1,Math.sin(o)*a],s*3),i.set([Math.random(),s%3===0?1:0,.5+Math.random(),Math.random()],s*4)}e.setAttribute("position",new Ct(n,3)),e.setAttribute("seed",new Ct(i,4)),this.mat=new Se({transparent:!0,depthWrite:!1,blending:xs,uniforms:{uT:{value:0},uK:{value:1},uPx:{value:1}},vertexShader:`attribute vec4 seed; uniform float uT, uPx; varying vec4 vS; varying float vA;
        void main() { vec3 p = position; float a = uT * (0.05 + 0.06 * seed.z) + seed.x * 6.283;
          p.xz = mat2(cos(a * 0.35), -sin(a * 0.35), sin(a * 0.35), cos(a * 0.35)) * p.xz; p.y += sin(uT * 0.5 + seed.x * 20.0) * 0.12;
          vec4 v = modelViewMatrix * vec4(p, 1.0); vS = seed;
          float tw = pow(0.5 + 0.5 * sin(uT * (0.9 + seed.z) + seed.w * 6.283), seed.y > 0.5 ? 1.0 : 3.0);
          vA = tw * smoothstep(0.5, 1.1, -v.z); gl_Position = projectionMatrix * v;
          gl_PointSize = uPx * (seed.y > 0.5 ? 52.0 : 60.0) * seed.z / max(-v.z, 0.6) * (seed.y > 0.5 ? 1.0 : 0.45 + 0.55 * tw); }`,fragmentShader:`uniform float uK; varying vec4 vS; varying float vA;
        void main() { vec2 q = gl_PointCoord * 2.0 - 1.0; float r = length(q), m; vec3 c;
          if (vS.y > 0.5) { m = (1.0 - smoothstep(0.86, 1.0, r)) * (0.10 + 0.16 * smoothstep(0.4, 0.95, r)); c = mix(vec3(1.0, 0.72, 0.80), vec3(0.86, 0.80, 1.0), vS.w); }
          else { float s = max(0.0, 1.0 - (abs(q.x) * 9.0 + abs(q.y))) + max(0.0, 1.0 - (abs(q.y) * 9.0 + abs(q.x))); m = clamp(s, 0.0, 1.0) + 0.35 * exp(-r * r * 26.0); c = vec3(1.0, 0.95, 0.93); }
          gl_FragColor = vec4(c * m * vA * uK, 1.0); #include <colorspace_fragment>
        }`.replace("#include",`
#include`).replace(`>
        }`,`>
}`)}),this.obj=new Xn(e,this.mat),this.obj.frustumCulled=!1,this.obj.renderOrder=5}update(t,e,n){let i=this.mat.uniforms;i.uT.value=t,i.uK.value=e,i.uPx.value=n,this.obj.visible=e>.02}};var Hm=qt.clamp,Df=qt.smoothstep,Vm=qt.damp,ya=r=>Math.atan2(Math.sin(r),Math.cos(r)),Ai=(r=0,t=0,e=0)=>new D(r,t,e),zn={run:3.5,dash:{speed:6,wait:.55,half:.28,room:20},turn:{min:2.2,angle:1.95,plant:.3,brake:.3,go:.4,sec:.68,pin:[.24,.5]},brake:{min:2.6,sec:.2,per:.026},guard:2.4,face:2.4,cut:{OneTwo:.5,Kick:.62,SpinKick:.86,Palm:.52,SpinHand:.8,Dodge:.44},hit:{OneTwo:[[.12,.19,"L",.7],[.33,.42,"R",1]],Kick:[[.29,.46,"FR",1.5]],SpinKick:[[.47,.64,"FR",1.9]],Palm:[[.28,.42,"R",1.5]],SpinHand:[[.4,.58,"R",1.4]]},trail:{OneTwo:[[.06,.17,"L"],[.26,.39,"R"]],Kick:[[.18,.52,"FR"]],SpinKick:[[.32,.7,"FR"]],Palm:[[.2,.36,"R"]],SpinHand:[[.28,.62,"R"]]},stop:.075},nM={free:["OneTwo","Kick","SpinKick"],calm:["OneTwo","Palm","SpinHand"]},Uf=/^(Guard|OneTwo|Kick|SpinKick|SpinHand|Palm|Dodge)$/,Jc=class{constructor({ch:t,P:e,D:n,fx:i,world:s}){Object.assign(this,{ch:t,P:e,D:n,fx:i,world:s}),this.reset()}reset(){this.state=null,this.fast=0,this.queue=!1,this.t=0,this.hold=0,this.freeze=0,this.shake=0,this.dash=0,this.push=Ai(),this.ch.pin=null,this.done={}}get calm(){let t=this.ch.wear;return!!(t?.now&&(t.now.h.kneel||/^(bikini|pareo)$/.test(t.id)))}get busy(){return this.state!==null}end(t=.2){this.state&&(this.state=null,this.ch.pin=null,this.fx.trail(null),this.ch.cur&&this.ch.stop(t),this.D.reset(this.P.yaw),this.D.sp=Math.max(0,this.P.vel.x*Math.sin(this.P.yaw)+this.P.vel.z*Math.cos(this.P.yaw)))}top(t,e,n){let i=zn,s=e&&this.world().bound>i.dash.room&&(this.ch.wear?.stride??1)>.93;return this.fast=s&&Math.abs(n)<.6?this.fast+t:e?Math.max(0,this.fast-t*3):0,this.dash=Vm(this.dash,this.fast>i.dash.wait?1:0,Math.LN2/i.dash.half,t),i.run+(i.dash.speed-i.run)*this.dash}turn(t){let{ch:e,P:n,D:i}=this,s=ya(t-n.yaw);this.state="turn",this.t=0,this.from=n.yaw,this.by=s,this.v0=Ai(n.vel.x,0,n.vel.z),this.to=t,e.play(s>0?"TurnL":"TurnR",.18),e.pin=null}brake(){let{ch:t,P:e}=this,n=t.phase||0;this.state="brake",this.t=0,this.v0=Ai(e.vel.x,0,e.vel.z),this.len=zn.brake.sec+zn.brake.per*this.v0.length(),t.play(n>.52||n<.06?"Brake":"BrakeR",.24)}attack(t){if(this.state==="combo"){this.ch.act[this.ch.cur].time>.1&&(this.queue=!0);return}(this.state==="turn"||this.state==="brake")&&(this.state=null),this.hit((this.state==="guard",0),t)}hit(t,e){let{ch:n,P:i}=this,s=nM[this.calm?"calm":"free"];this.i=t%3,this.state="combo",this.queue=!1,this.done={},this.v0=Ai(i.vel.x,0,i.vel.z).clampLength(0,3),this.t=0;let o=this.near();this.to=o?Math.atan2(o.x-i.pos.x,o.z-i.pos.z):e??i.yaw,n.emote&&n.stop(.1),n.play(s[this.i],.14),this.name=s[this.i]}near(){let t=this.P.pos,e=null,n=zn.face;for(let i of this.world().targets||[]){let s=Math.hypot(i.x-t.x,i.z-t.z);s<n&&(n=s,e=i)}return e}dodge(){let{ch:t}=this;this.state!=="dodge"&&(t.emote&&t.stop(.1),this.state="dodge",this.t=0,this.queue=!1,this.v0=Ai(),this.name="Dodge",this.to=this.P.yaw,this.fx.trail(null),t.play("Dodge",.18),this.fx.dust(this.P.pos,Ai(),5))}finished(t){return this.state==="brake"?(this.state=null,this.D.reset(this.P.yaw),!1):t==="Dodge"||this.state==="combo"&&Uf.test(t)?(this.state="guard",this.hold=zn.guard,this.ch.play("Guard",.22),this.fx.trail(null),!0):!1}update(t,{go:e,dir:n}){let{ch:i,P:s,D:o,state:a}=this,l=zn;if(this.shake=Vm(this.shake,0,14,t),this.push.set(0,0,0),!a)return!1;this.t+=t;let c=this.t,h=i.act[i.cur];if(!h||a==="turn"&&!/^Turn/.test(i.cur))return this.state=null,i.pin=null,!1;if(a==="turn"){let f=l.turn;if(e&&c<f.brake){let y=ya(n-this.to);this.to+=Hm(y,-4*t,4*t),this.by+=Hm(y,-4*t,4*t)}let g=Math.sign(this.by),x=Math.min(Math.abs(this.by),1.35);s.yaw=ya(this.from+g*(x*Df(c,0,f.plant)+(Math.abs(this.by)-x)*Df(c,f.brake*.72,f.sec*.96)));let m=Math.max(0,1-c/f.brake),p=Df(c,f.brake*.9,f.brake+f.go),_=Ai(Math.sin(this.to),0,Math.cos(this.to));return s.vel.copy(this.v0).multiplyScalar(m*m*(3-2*m)).addScaledVector(_,p*3.3),i.pin=c>f.pin[0]&&c<f.pin[1]?g>0?"R":"L":null,c<f.brake&&this.v0.length()*m>.8&&this.fx.skid(i,g>0?"R":"L",this.v0,t),c>f.pin[1]&&!this.kicked&&(this.kicked=!0,this.fx.dust(s.pos,_.clone().negate(),6)),c>=f.sec&&(this.kicked=!1,this.state=null,i.pin=null,o.reset(s.yaw),o.sp=3.3*p,i.phase=g>0?.06:.56,i.speed=o.sp,i.stop(.2)),!0}if(a==="brake"){if(e)return this.end(.16),!1;let f=Math.max(0,1-c/this.len);return s.vel.copy(this.v0).multiplyScalar(f*(2-f)),f>.15&&this.fx.skid(i,i.cur==="Brake"?"L":"R",this.v0,t),this.go(t),!0}if(a==="guard")return this.hold-=t,s.vel.multiplyScalar(Math.pow(.5,t/.05)),e||this.hold<0?(this.end(e?.18:.34),!e):!0;let u=ya(this.to-s.yaw);h.time<.16&&(s.yaw=ya(s.yaw+u*(1-Math.exp(-16*t)))),s.vel.copy(this.v0).multiplyScalar(Math.pow(.5,c/.07)),this.go(t);let d=l.cut[i.cur]??9;if(h.time>d){if(this.queue&&a==="combo")return this.hit(this.i+1,e?n:void 0),!0;if(e)return this.end(.2),!1}return!0}go(t){let e=this.ch.stride(t),n=this.P;this.push.set(Math.sin(n.yaw)*e,0,Math.cos(n.yaw)*e)}after(t){let{ch:e,fx:n}=this,i=e.cur,s=e.act[i];if(this.state!=="combo"||!s){n.trail(null);return}let o=s.time,a=(zn.trail[i]||[]).find(l=>o>=l[0]&&o<=l[1]);n.trail(a?this.limb(a[2]):null);for(let[l,c]of(zn.hit[i]||[]).entries())if(!this.done[l]&&o>=c[0]&&o<=c[1])for(let h of this.world().targets||[]){let[u]=this.limb(c[2]);if(h.test(u,.13)){this.done[l]=!0,h.knock(Ai(h.x-this.P.pos.x,0,h.z-this.P.pos.z).normalize(),c[3]),this.freeze=zn.stop*Math.min(1.3,.7+c[3]*.35),this.shake=.01*c[3],n.burst(u,c[3]),this.onhit?.(i,c[3]);break}}}limb(t){let e=this.ch.bones,n=t[0]==="F",i=t.at(-1),s=Ai(),o=Ai();return n?(e["Toe_"+i].getWorldPosition(s),e["LowerLeg_"+i].getWorldPosition(o).lerp(s,.55)):(e["Middle2_"+i].getWorldPosition(s),e["LowerArm_"+i].getWorldPosition(o).lerp(s,.5)),[s,o]}};var Gt=r=>document.querySelector(r),Ri=(r,t,e)=>{let n=document.createElement(r);return t&&(n.className=t),e!==void 0&&(n.innerHTML=e),n},_r=qt.clamp,yo=qt.damp,Hf=qt.smoothstep,Ps=new URLSearchParams(location.search),hh=matchMedia("(pointer: coarse)").matches||Ps.has("touch"),uh=matchMedia("(prefers-reduced-motion: reduce)").matches;hh&&document.body.classList.add("touch");var Ea={low:{grass:7e3,fx:130,dpr:1,shadow:0,label:"\u304B\u308B\u3044"},mid:{grass:2e4,fx:240,dpr:1.6,shadow:1024,range:7,label:"\u3075\u3064\u3046"},high:{grass:62e3,fx:420,dpr:2,min:1.5,shadow:2048,range:13,label:"\u304D\u308C\u3044"}},mn={get(r,t){try{return JSON.parse(localStorage.getItem("akane."+r))??t}catch{return t}},set(r,t){try{localStorage.setItem("akane."+r,JSON.stringify(t))}catch{}}},Le={tier:Ps.get("q")||mn.get("tier",hh?"mid":"high"),shojo:+(Ps.get("shojo")??mn.get("shojo",.85)),line:mn.get("line",1),sparkle:mn.get("sparkle",!uh),look:mn.get("look",!0)};Ea[Le.tier]||(Le.tier="mid");var Je;try{Je=new xc({canvas:Gt("#view"),antialias:!0,powerPreference:"high-performance"})}catch{Je=null}if(!Je)throw document.body.classList.add("nogl"),Gt("#boot").remove(),new Error("WebGL \u3092\u4F7F\u3048\u306A\u3044\u74B0\u5883\u306E\u305F\u3081\u3001\u9759\u6B62\u753B\u3092\u8868\u793A\u3057\u3066\u3044\u307E\u3059");Je.shadowMap.type=_l;Je.setClearColor("#fdeef2");var Vn=new Ys,_e=new Be(42,1,.05,600),$m=new $c(Je),Bf=new jc(hh?30:46),je=new nr("#fff",2),nh=new $o("#fff","#fff",1.6);Vn.add(je,je.target,nh,Bf.obj);var _a=new ce(new Un(1.15,1.15).rotateX(-Math.PI/2),new Se({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,uniforms:{k:{value:1}},vertexShader:"varying vec2 v; void main() { v = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec2 v; uniform float k; void main() { gl_FragColor = vec4(.22, .10, .20, .38 * k * pow(max(0.0, 1.0 - length(v)), 1.4)); }"}));_a.renderOrder=2;Vn.add(_a);var bt=null,Q=null,ih=!1,ah=1,re=null,Fe=null,es=0,vo=!1,Nf=22,Ii=new Xc(Vn),K={pos:new D,vel:new D,yaw:0,vy:0,air:!1,landT:0},jn=new bc,Qc={rest:new D},Xt={yaw:0,pitch:.1,dist:3.4,tDist:3.4,tYaw:0,tPitch:.1,h:1.1,free:!1},Vf=90,Mr=new ri(new Gi(.06,12).rotateX(-Math.PI/2).scale(.82,1,2),new Ve({transparent:!0,opacity:.26,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),Vf);Mr.frustumCulled=!1;Vn.add(Mr);var iM=0,Ff=0;function sM(){let r=new mt().makeScale(0,0,0);for(let t=0;t<Vf;t++)Mr.setMatrixAt(t,r);Mr.instanceMatrix.needsUpdate=!0}function rM(){let r=Math.floor(Q.phase*2);if(r===Ff||K.air||Q.cur||Q.speed<.3){Ff=r;return}Ff=r;let t=r?1:-1,e=K.pos.x+Math.cos(K.yaw)*.075*t,n=K.pos.z-Math.sin(K.yaw)*.075*t,i=bt.height(e,n);if(bt.id==="beach"&&i<.06)return;if(bt.step==="none"){re.dash>.45&&Ii.dust(sn.set(e,i,n),mr.set(-Math.sin(K.yaw),0,-Math.cos(K.yaw)),1);return}let s=.12,o=new D(bt.height(e-s,n)-bt.height(e+s,n),2*s,bt.height(e,n-s)-bt.height(e,n+s)).normalize(),a=new jt().setFromUnitVectors(new D(0,1,0),o).multiply(new jt().setFromAxisAngle(new D(0,1,0),K.yaw));re.dash>.45&&Ii.dust(sn.set(e,i,n),mr.set(-Math.sin(K.yaw),0,-Math.cos(K.yaw)),2),Mr.setMatrixAt(iM++%Vf,new mt().compose(new D(e,i+.012,n),a,new D(1,1,1))),Mr.instanceMatrix.needsUpdate=!0}function oM(r){Vn.remove(r.group),r.group.traverse(t=>{t.geometry?.dispose();for(let e of[].concat(t.material||[]))e.map?.dispose(),e.dispose();t.dispose?.()})}async function Mo(r,t){if(ih)return;ih=!0;let e=Zc.find(i=>i.id===r)||Zc[0];t||(Gt("#fade").classList.add("on"),await aM(380)),bt&&oM(bt);let n=Ea[Le.tier];bt=e.make({grass:n.grass,fx:uh?n.fx*.3|0:n.fx}),Vn.add(bt.group),Vn.fog=new Vo(bt.fog[0],bt.fog[1],bt.fog[2]),Je.setClearColor(bt.fog[0]),je.color.set(bt.light.sunCol),je.intensity=bt.light.sunI,nh.color.set(bt.light.skyCol),nh.groundColor.set(bt.light.gndCol),nh.intensity=bt.light.hemiI,kn.uSun.value.set(bt.char.sun),kn.uAmb.value.set(bt.char.amb),kn.uRimCol.value.set(bt.char.rimCol),kn.uRimAdd.value=bt.char.rim,Mr.material.color.set(bt.step==="snow"?"#7f92cf":"#a9845a"),sM(),K.pos.set(bt.spawn[0],0,bt.spawn[1]),K.pos.y=bt.height(K.pos.x,K.pos.z),K.yaw=bt.spawn[2],K.vel.set(0,0,0),K.vy=0,K.air=!1,K.prep=0,Xt.yaw=Xt.tYaw=K.yaw+(r==="studio"?0:.32),Xt.tPitch=Xt.pitch=.08,Xt.tDist=Xt.dist=innerWidth<innerHeight?3.9:3.3,Xt.h=1.05,Ii.reset(),Ii.ground({field:"#e6dcc0",beach:"#f3e2bd",night:"#cbbccd",snow:"#ffffff",studio:"#ffffff"}[bt.id]),es=0,Q&&(re&&(re.reset(),Fe.busy&&Q.stop(0),Fe.reset(),Uf.test(Q.cur||"")&&Q.stop(0),jn.reset(K.yaw)),Q.ground=bt,Q.lookSnap=!0,Kf(),Q.springs.wind.set(...bt.wind),Q.reset()),document.body.dataset.map=bt.id,Gt("#mapname").innerHTML=`<b>${e.icon}</b>${e.label}`,document.querySelectorAll(".map").forEach(i=>i.setAttribute("aria-pressed",i.dataset.id===bt.id)),mn.set("map",bt.id),hM(),Gt("#say").classList.remove("on"),ih=!1,Gt("#fade").classList.remove("on"),Qm(bt.hint),clearTimeout(Mo.t),Mo.t=setTimeout(()=>wa(lM[bt.id],4.2),3300)}var aM=r=>new Promise(t=>setTimeout(t,r)),lM={field:`\u98A8\u3001\u6C17\u6301\u3061\u3044\u3044\u306D\u3002
\u5C11\u3057\u3060\u3051\u3001\u3053\u3053\u306B\u3044\u3088\u3046\u3002`,beach:`\u6D77\u306D\u3002\u305A\u3044\u3076\u3093\u5802\u3005\u3068
\u6C34\u304C\u7F6E\u3044\u3066\u3042\u308B\u3002`,night:`\u685C\u3063\u3066\u3001\u591C\u306E\u307B\u3046\u304C
\u9759\u304B\u306B\u898B\u3048\u308B\u306D\u3002`,snow:`\u7A7A\u304C\u5149\u3063\u3066\u308B\u3002
\u2026\u2026\u5BD2\u3044\u3053\u3068\u4EE5\u5916\u306F\u5B8C\u74A7\u3002`,studio:`\u4F55\u3082\u306A\u3044\u90E8\u5C4B\u3063\u3066\u3001\u597D\u304D\u3002
\u8003\u3048\u4E8B\u304C\u6563\u3089\u304B\u3089\u306A\u3044\u3002`},cM={field:[`\u3042\u306E\u98A8\u8ECA\u3001\u4F11\u61A9\u3068\u304B
\u53D6\u308B\u306E\u304B\u306A\u3002`,`\u96F2\u3092\u898B\u3066\u305F\u3002
\u7279\u306B\u7528\u4E8B\u306F\u306A\u3044\u3051\u3069\u3002`,"\u8349\u306E\u5302\u3044\u3001\u5ACC\u3044\u3058\u3083\u306A\u3044\u3002",`\u6C17\u7403\u306B\u4E57\u308B\u306A\u3089\u3001
\u304A\u306B\u304E\u308A\u306F\u4E8C\u3064\u6301\u3063\u3066\u3044\u304F\u3002`,`\u4ECA\u3001\u98A8\u3068\u540C\u3058\u65B9\u5411\u3092
\u5411\u3044\u3066\u308B\u3002\u305F\u3076\u3093\u3002`,`\u5C11\u3057\u6B69\u3053\u3046\u304B\u3002
\u76EE\u7684\u5730\u306F\u6B69\u304D\u306A\u304C\u3089\u6C7A\u3081\u308B\u3002`,`\u8349\u306E\u4E0A\u3067\u5BDD\u305F\u3089\u3001
\u8349\u304B\u3089\u3069\u3046\u601D\u308F\u308C\u308B\u304B\u306A\u3002`,`\u2026\u2026\u9759\u304B\u3060\u306D\u3002
\u3053\u3046\u3044\u3046\u6642\u9593\u3001\u597D\u304D\u3002`],beach:[`\u6CE2\u3063\u3066\u3001\u5F8B\u5100\u306D\u3002
\u4F55\u5EA6\u3067\u3082\u6765\u308B\u3002`,`\u8C9D\u6BBB\u3092\u62FE\u304A\u3046\u304B\u306A\u3002
\u4F7F\u3044\u9053\u306F\u5F8C\u3067\u8003\u3048\u308B\u3002`,`\u6F6E\u98A8\u3067\u9AEA\u304C\u5909\u306A\u65B9\u5411\u306B\u2026\u2026
\u307E\u3042\u3001\u3044\u3044\u304B\u3002`,`\u3042\u306E\u706F\u53F0\u3001\u591C\u52E4\u304C
\u591A\u305D\u3046\u3060\u306D\u3002`,`\u7802\u306B\u8DB3\u3092\u57CB\u3081\u308B\u3068\u3001
\u5730\u9762\u306B\u63A1\u7528\u3055\u308C\u305F\u6C17\u304C\u3059\u308B\u3002`,`\u6D77\u306E\u5411\u3053\u3046\u3001
\u3061\u3087\u3063\u3068\u6C17\u306B\u306A\u308B\u306D\u3002`,`\u6CE2\u306E\u97F3\u3001\u305A\u3063\u3068\u805E\u3044\u3066\u3082
\u98FD\u304D\u306A\u3044\u304B\u3082\u3002`,`\u6CF3\u3050\u306E\u306F\u5F8C\u3067\u3002
\u4ECA\u306F\u6D77\u3092\u773A\u3081\u308B\u4FC2\u3002`],night:[`\u685C\u306E\u82B1\u3073\u3089\u3001
\u4E00\u679A\u3060\u3051\u6301\u3063\u3066\u5E30\u308D\u3046\u304B\u306A\u3002`,`\u304A\u53C2\u308A\u3057\u305F\u3089\u3001
\u795E\u69D8\u306B\u3082\u4F11\u3093\u3067\u307B\u3057\u3044\u3002`,`\u3042\u306E\u5149\u3001\u307B\u305F\u308B\u304B\u306A\u3002
\u79C1\u3088\u308A\u5149\u308A\u65B9\u304C\u4E0A\u624B\u306D\u3002`,`\u4F55\u304B\u8A00\u304A\u3046\u3068\u3057\u305F\u3051\u3069\u3001
\u591C\u306B\u4F3C\u5408\u308F\u306A\u3044\u304B\u3089\u3084\u3081\u305F\u3002`,`\u591C\u685C\u306B\u6328\u62F6\u3057\u3066\u304A\u3044\u305F\u3002
\u8FD4\u4E8B\u306F\u306A\u304B\u3063\u305F\u3002`,`\u5C11\u3057\u3086\u3063\u304F\u308A\u6B69\u3053\u3046\u3002
\u6025\u3050\u306B\u306F\u3001\u60DC\u3057\u3044\u591C\u3060\u3057\u3002`,`\u9858\u3044\u4E8B\u306F\u5185\u7DD2\u3002
\u307E\u3060\u6587\u7AE0\u306B\u3057\u3066\u306A\u3044\u304B\u3089\u3002`,`\u82B1\u3073\u3089\u3001\u9AEA\u306B\u3064\u3044\u3066\u308B\uFF1F
\u2026\u2026\u4E00\u679A\u306A\u3089\u8A31\u3059\u3002`],snow:[`\u5BD2\u3044\u3002\u4EE5\u4E0A\u3002
\u2026\u2026\u305F\u304D\u706B\u3001\u884C\u3053\u3046\u304B\u3002`,`\u96EA\u3060\u308B\u307E\u3001\u7121\u53E3\u3060\u306D\u3002
\u8A71\u304C\u5408\u3044\u305D\u3046\u3002`,`\u8DB3\u3042\u3068\u304C\u5897\u3048\u3066\u308B\u3002
\u79C1\u306E\u5206\u8EAB\u3001\u5E73\u305F\u3044\u306A\u3002`,`\u96EA\u306E\u97F3\u3063\u3066\u3001
\u6B69\u3044\u3066\u308B\u6642\u3060\u3051\u805E\u3053\u3048\u308B\u306D\u3002`,`\u3042\u3063\u305F\u304B\u3044\u98F2\u307F\u7269\u304C\u6B32\u3057\u3044\u3002
\u6E6F\u6C17\u3082\u8FBC\u307F\u3067\u3002`,`\u30AA\u30FC\u30ED\u30E9\u3001\u7DBA\u9E97\u3060\u306D\u3002
\u3061\u3087\u3063\u3068\u53CD\u5247\u3002`,`\u96EA\u306B\u540D\u524D\u3092\u66F8\u304F\u306E\u3001
\u306A\u3093\u3068\u306A\u304F\u6C17\u304C\u5F15\u3051\u308B\u3002`,`\u3082\u3046\u5C11\u3057\u898B\u3066\u3044\u305F\u3044\u3002
\u9F3B\u304C\u51B7\u305F\u3044\u3051\u3069\u3002`],studio:[`\u7279\u306B\u4F55\u3082\u3057\u3066\u306A\u3044\u3088\u3002
\u4F55\u3082\u3057\u306A\u3044\u306E\u306B\u96C6\u4E2D\u3057\u3066\u308B\u3002`,`\u3053\u306E\u30A4\u30E4\u30EA\u30F3\u30B0\u3001\u597D\u304D\u3002
\u5C0F\u3055\u3044\u306E\u306B\u5B58\u5728\u611F\u304C\u3042\u308B\u3002`,`\u4F55\u304B\u7528\uFF1F
\u2026\u2026\u7528\u304C\u306A\u304F\u3066\u3082\u3044\u3044\u3051\u3069\u3002`,`\u3044\u3044\u89D2\u5EA6\u3092\u63A2\u3057\u3066\u308B\u306E\uFF1F
\u79C1\u3082\u63A2\u3057\u3066\u308B\u3002`,`\u4ECA\u65E5\u306F\u96C6\u4E2D\u529B\u304C
\u56DB\u89D2\u3044\u3002\u4E38\u304F\u306A\u3044\u3002`,`\u5E8A\u306B\u70B9\u304C\u3042\u3063\u305F\u3089\u3001
\u305F\u3076\u3093\u8E0F\u307F\u306B\u884C\u304F\u3002`,`\u3058\u3063\u3068\u3057\u3066\u308B\u3068\u3001
\u305F\u307E\u306B\u81EA\u5206\u304C\u5BB6\u5177\u306B\u601D\u3048\u308B\u3002`,`\u6B21\u306F\u3069\u3053\u3078\u884C\u3053\u3046\u304B\u3002
\u4ECA\u306F\u307E\u3060\u6C7A\u3081\u306A\u304F\u3066\u3044\u3044\u306D\u3002`]};function hM(){let r=Ea[Le.tier];if(Je.shadowMap.enabled=!!r.shadow,je.castShadow=!!r.shadow,r.shadow){let t=r.range,e=je.shadow.camera;e.left=e.bottom=-t,e.right=e.top=t,e.near=1,e.far=60,e.updateProjectionMatrix(),je.shadow.mapSize.x!==r.shadow&&(je.shadow.mapSize.set(r.shadow,r.shadow),je.shadow.map?.dispose(),je.shadow.map=null),je.shadow.bias=-6e-4,je.shadow.normalBias=.02,je.shadow.radius=3}Vn.traverse(t=>{for(let e of[].concat(t.material||[]))e.needsUpdate=!0}),Gf()}function Gf(){let r=innerWidth,t=innerHeight,e=Ea[Le.tier],n=Math.min(Math.max(devicePixelRatio||1,e.min||1),e.dpr)*ah;Je.setPixelRatio(n),Je.setSize(r,t,!1),_e.aspect=r/t,_e.fov=r<t?52:40,_e.updateProjectionMatrix(),$m.resize(Math.floor(r*n),Math.floor(t*n)),kn.uDpr.value=n,kn.uPix.value=2*Math.tan(_e.fov*Math.PI/360)/(t*n)}addEventListener("resize",Gf);var Ci={},Jn={x:0,y:0,id:null},sh=!1,Hn=!1,xr=!1,yr=!1,lh={KeyW:"u",ArrowUp:"u",KeyS:"d",ArrowDown:"d",KeyA:"l",ArrowLeft:"l",KeyD:"r",ArrowRight:"r",ShiftLeft:"run",ShiftRight:"run"};addEventListener("keydown",r=>{if(!(r.target.closest("input, textarea, select")||r.metaKey||r.ctrlKey)){if(lh[r.code]){Ci[lh[r.code]]=1,r.code.startsWith("Arrow")&&r.preventDefault();return}r.repeat||(r.code==="Space"&&!r.target.closest("button")?(Hn=!0,r.preventDefault()):r.code==="KeyJ"?xr=!0:r.code==="KeyK"?yr=!0:r.code==="KeyF"?fh():r.code==="KeyR"?Xf(As[fM++%As.length].id):/^Digit[1-7]$/.test(r.code)?qf(Wc[+r.code[5]-1].id):r.code==="KeyE"?Wm(1):r.code==="KeyQ"?Wm(-1):r.code==="KeyM"?vr("maps"):r.code==="KeyC"?vr("wear"):r.code==="KeyT"?Sa():r.code==="KeyH"?document.body.classList.toggle("hideui"):r.code==="Escape"&&vr(null))}});addEventListener("keyup",r=>{lh[r.code]&&(Ci[lh[r.code]]=0)});addEventListener("blur",()=>{for(let r in Ci)Ci[r]=0});var Ma=Gt("#stick"),jm=Gt("#nub");Ma.addEventListener("pointerdown",r=>{Jn.id=r.pointerId,Ma.setPointerCapture(r.pointerId),Jm(r)});Ma.addEventListener("pointermove",r=>{r.pointerId===Jn.id&&Jm(r)});for(let r of["pointerup","pointercancel"])Ma.addEventListener(r,t=>{t.pointerId===Jn.id&&(Jn.id=null,Jn.x=Jn.y=0,jm.style.transform="")});function Jm(r){let t=Ma.getBoundingClientRect(),e=t.width/2,n=(r.clientX-t.left-e)/e,i=(r.clientY-t.top-e)/e,s=Math.hypot(n,i);s>1&&(n/=s,i/=s),Jn.x=n,Jn.y=i,jm.style.transform=`translate(${n*e*.62}px, ${i*e*.62}px)`}var ba=Gt("#view"),ns=new Map,va=0,_o=null;ba.addEventListener("pointerdown",r=>{if(ns.set(r.pointerId,[r.clientX,r.clientY]),ba.setPointerCapture(r.pointerId),_o={x:r.clientX,y:r.clientY,t:performance.now()},ns.size===2){let[t,e]=[...ns.values()];va=Math.hypot(t[0]-e[0],t[1]-e[1]),_o=null}vr(null)});ba.addEventListener("pointermove",r=>{let t=ns.get(r.pointerId);if(!t)return;let e=r.clientX-t[0],n=r.clientY-t[1];if(ns.set(r.pointerId,[r.clientX,r.clientY]),ns.size===2){let[i,s]=[...ns.values()],o=Math.hypot(i[0]-s[0],i[1]-s[1]);va&&(Xt.tDist=_r(Xt.tDist*va/o,.55,11)),va=o;return}Xt.tYaw-=e*.0062,Xt.tPitch=_r(Xt.tPitch+n*.005,-.42,1.25)});for(let r of["pointerup","pointercancel"])ba.addEventListener(r,t=>{ns.delete(t.pointerId),va=0,r==="pointerup"&&_o&&performance.now()-_o.t<260&&Math.hypot(t.clientX-_o.x,t.clientY-_o.y)<8&&uM(t.clientX,t.clientY)});ba.addEventListener("wheel",r=>{r.preventDefault(),Xt.tDist=_r(Xt.tDist*Math.exp(r.deltaY*.0011),.55,11)},{passive:!1});function uM(r,t){if(!Q)return;let e=K.pos.clone();e.y+=.85;let n=e.distanceTo(_e.position);e.project(_e);let i=(e.x*.5+.5)*innerWidth,s=(-e.y*.5+.5)*innerHeight,o=innerHeight/(n*Math.tan(_e.fov*Math.PI/360))*.5;Math.abs(r-i)<o*.32&&Math.abs(t-s)<o*.95&&Sa()}var rh=0,Gm=0;function wa(r,t=3){r&&(Gt("#say").textContent=r,rh=t,Gt("#say").classList.add("on"),Q?.talk(Math.min(t-.6,r.length*.13)))}function Sa(){let r=cM[bt.id];wa(r[Gm++%r.length],3.4),!Q.emote&&Q.faceId==="normal"&&(Q.tmpFace=["smile","joy","surprise","smile"][Gm%4],Q.applyGoal(),clearTimeout(Sa.t),Sa.t=setTimeout(()=>{Q.emote||(Q.tmpFace=null,Q.applyGoal())},3400))}var Wf=()=>Q&&!K.air&&!(K.prep>0)&&!re.busy&&(!Fe.busy||Fe.state==="sit");function qf(r){if(Wf()&&(vo=!0,es=0,!(r==="Sit"&&!Q.emote&&fh()))){if(Fe.state==="sit"){Q.rise(1.45),An();return}Q.cur==="Shift"&&Q.stop(.2),Q.doEmote(r),An()}}var fM=0;function Xf(r){if(!Wf())return;if(vo=!0,es=0,Fe.state==="sit"){Q.rise(1.45);return}Q.doTrick(r),An();let t=dM[r];t&&Q.emote===r&&wa(t,2.6)}function fh(){return!Wf()||Fe.busy?!1:(vo=!0,Q.emote&&(Q.stop(.25),An()),Fe.use())}var dM={peace:`\u30D4\u30FC\u30B9\u3002
\u2026\u2026\u4E8C\u672C\u3067\u8DB3\u308A\u308B\u3093\u3060\u3001\u5E73\u548C\u3002`,fox:`\u3053\u3093\u3002
\u2026\u2026\u4ECA\u306E\u306F\u3001\u304D\u3064\u306D\u304C\u8A00\u3063\u305F\u3002`,ok:`\u3044\u3044\u3088\u3002
\u4F55\u306E\u8A71\u304B\u306F\u3001\u3042\u3068\u3067\u805E\u304F\u3002`,heart:`\u5C0F\u3055\u3044\u3051\u3069\u3001
\u4E2D\u8EAB\u306F\u5165\u3063\u3066\u308B\u3002`,count:`\u3044\u3061\u3001\u306B\u3001\u3055\u3093\u2026\u2026
\u7528\u4E8B\u3001\u4E94\u3064\u3082\u3042\u3063\u305F\u3002`,ripple:`\u6307\u306E\u6E96\u5099\u4F53\u64CD\u3002
\u672C\u756A\u306E\u4E88\u5B9A\u306F\u306A\u3044\u3051\u3069\u3002`,snap:`\u3071\u3061\u3093\u3002
\u2026\u2026\u4F55\u3082\u8D77\u304D\u306A\u3044\u306D\u3002`,coin:`\u3053\u308C\u3060\u3051\u306F\u3001
\u5C11\u3057\u81EA\u4FE1\u304C\u3042\u308B\u3002`},pM={field:[`\u7279\u7B49\u5E2D\u306D\u3002
\u98A8\u306E\u901A\u308A\u9053\u3060\u3057\u3002`,`\u3053\u3053\u306B\u6839\u304C\u751F\u3048\u3066\u3082\u3001
\u8349\u539F\u306A\u3089\u81EA\u7136\u3060\u3068\u601D\u3046\u3002`],beach:[`\u6D41\u6728\u3063\u3066\u3001
\u3053\u3053\u307E\u3067\u65C5\u3057\u3066\u304D\u305F\u306E\u306D\u3002`,`\u6CE2\u306E\u89B3\u5BA2\u5E2D\u3002
\u5165\u5834\u306F\u7121\u6599\u3002`],night:[`\u5EA7\u3063\u3066\u898B\u308B\u685C\u306F\u3001
\u5C11\u3057\u3060\u3051\u5049\u305D\u3046\u3002`,`\u304A\u8336\u304C\u6B32\u3057\u3044\u3002
\u3042\u3068\u306F\u5168\u90E8\u305D\u308D\u3063\u3066\u308B\u3002`],snow:[`\u3042\u3063\u305F\u304B\u3044\u3002
\u624B\u304B\u3089\u5148\u306B\u5E30\u3063\u3066\u304D\u305F\u3002`,`\u706B\u3063\u3066\u3001\u898B\u3066\u308B\u3068
\u8003\u3048\u4E8B\u304C\u6EB6\u3051\u308B\u306D\u3002`],studio:[`\u3053\u306E\u6905\u5B50\u3001
\u7121\u53E3\u3067\u3044\u3044\u611F\u3058\u3002`,`\u5EA7\u3063\u305F\u3060\u3051\u306A\u306E\u306B\u3001
\u8003\u3048\u4E8B\u304C\u9032\u3080\u3002`]};function Wm(r){let t=Rs.findIndex(e=>e.id===Q.faceId);Yf(Rs[(t+r+Rs.length)%Rs.length].id)}var mM={field:["sundress","sport","hoodie"],beach:["bikini","pareo","sundress"],night:["yukata","dress"],snow:["coat","knit"],studio:["office","cafe"]},gM={casual:`\u3084\u3063\u3071\u308A\u3053\u308C\u306D\u3002
\u8133\u304C\u7740\u66FF\u3048\u3092\u8A8D\u8B58\u3057\u306A\u3044\u3002`,bikini:`\u968F\u5206\u3068\u8EAB\u8EFD\u306D\u3002
\u30DD\u30B1\u30C3\u30C8\u304C\u604B\u3057\u3044\u3002`,pareo:`\u98A8\u304C\u5439\u304F\u3068\u3001\u5E03\u304C\u5148\u306B
\u51FA\u304B\u3051\u305D\u3046\u306B\u306A\u308B\u3002`,sport:`\u8D70\u308C\u305D\u3046\u3002
\u8D70\u308B\u304B\u306F\u5225\u306E\u8A71\u3002`,hoodie:`\u3053\u306E\u8896\u3001\u843D\u3061\u7740\u304F\u3002
\u624B\u306E\u500B\u5BA4\u307F\u305F\u3044\u3002`,sundress:`\u3044\u3044\u306D\u3002\u56DE\u308A\u305F\u304F\u306A\u308B\u3002
\u4E00\u5468\u3067\u5341\u5206\u3060\u3051\u3069\u3002`,knit:`\u3042\u3063\u305F\u304B\u3044\u3002
\u3057\u3070\u3089\u304F\u3053\u3053\u306B\u4F4F\u3080\u3002`,coat:`\u9632\u5BD2\u3001\u5B8C\u4E86\u3002
\u9F3B\u3060\u3051\u306F\u7BA1\u8F44\u5916\u3002`,office:`\u4ED5\u4E8B\u304C\u3067\u304D\u305D\u3046\u306A\u670D\u306D\u3002
\u670D\u3060\u3051\u5148\u306B\u51FA\u4E16\u3057\u305F\u3002`,cafe:`\u3054\u6CE8\u6587\u306F\uFF1F
\u2026\u2026\u30E1\u30CB\u30E5\u30FC\u3001\u6C7A\u3081\u3066\u306A\u3044\u3002`,yukata:`\u6B69\u5E45\u304C\u5C0F\u3055\u304F\u306A\u308B\u306D\u3002
\u6642\u9593\u3082\u3086\u3063\u304F\u308A\u3067\u3044\u3044\u3002`,dress:`\u5C11\u3057\u7279\u5225\u306A\u611F\u3058\u3002
\u4E88\u5B9A\u306F\u7279\u306B\u306A\u3044\u3051\u3069\u3002`,pajama:`\u3082\u3046\u4ECA\u65E5\u306E\u7528\u4E8B\u306F\u7D42\u4E86\u3002
\u4ECA\u3001\u670D\u304C\u305D\u3046\u8A00\u3063\u305F\u3002`},qm=0;async function ch(r,t,e){if(!Q)return;let n=++qm,i=document.querySelector(`.fit[data-id="${r}"]`);i?.classList.add("busy");try{if(!await Q.wear.set(r,t??mn.get("tint."+r,null)))return;mn.set("wear",Q.wear.id),Q.wear.tint&&mn.set("tint."+Q.wear.id,Q.wear.tint),Kf(),re.state==="combo"&&re.end(.2),/^(Sit|Seiza)$/.test(Q.cur)&&Q.cur!==Q.sitting()&&Q.play(Q.sitting(),.5),e||wa(gM[Q.wear.id],3)}catch(s){console.error(s),n===qm&&Qm("\u670D\u3092\u8AAD\u307F\u3053\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u901A\u4FE1\u74B0\u5883\u3092\u78BA\u8A8D\u3057\u3066\u3001\u3082\u3046\u4E00\u5EA6\u9078\u3093\u3067\u304F\u3060\u3055\u3044")}finally{i?.classList.remove("busy"),An()}}function Yf(r){Q.setFace(r),An()}function An(){document.querySelectorAll(".emo").forEach(r=>r.setAttribute("aria-pressed",r.dataset.id===Q.emote)),document.querySelectorAll(".fac").forEach(r=>r.setAttribute("aria-pressed",r.dataset.id===Q.faceId)),xM()}function xM(){let r=Q?.wear;if(!r?.list)return;document.querySelectorAll(".fit").forEach(n=>{n.setAttribute("aria-pressed",n.dataset.id===r.id),n.classList.toggle("pick",!!mM[bt?.id]?.includes(n.dataset.id))});let t=Object.entries(r.list.find(n=>n.id===r.id).tints),e=Gt("#tints");e.textContent="",e.hidden=Gt("#tinth").hidden=t.length<2;for(let[n]of t){let i=Ri("button","tier",n);i.setAttribute("aria-pressed",n===r.tint),i.onclick=()=>ch(r.id,n,!0),e.append(i)}}var Xm;function Qm(r){let t=Gt("#toast");t.textContent=r,t.classList.add("on"),clearTimeout(Xm),Xm=setTimeout(()=>t.classList.remove("on"),3600)}function vr(r){document.querySelectorAll(".sheet").forEach(t=>t.classList.toggle("on",t.id===r&&!t.classList.contains("on"))),document.querySelectorAll("[data-sheet]").forEach(t=>t.setAttribute("aria-expanded",Gt("#"+t.dataset.sheet).classList.contains("on")))}function yM(){for(let n of Zc){let i=Ri("button","map",`<i>${n.icon}</i><span>${n.label}</span>`);i.dataset.id=n.id,i.onclick=()=>{vr(null),Mo(n.id)},Gt("#maps .grid").append(i)}for(let n of Wc){let i=Ri("button","emo",`<i>${n.icon}</i><span>${n.label}</span>`);i.dataset.id=n.id,i.onclick=()=>qf(n.id),Gt("#acts .grid").append(i)}for(let n of As){let i=Ri("button","emo",`<i>${n.icon}</i><span>${n.label}</span>`);i.dataset.id=n.id,i.onclick=()=>Xf(n.id),Gt("#acts .hands").append(i)}for(let n of Rs){let i=Ri("button","fac",`<i>${n.icon}</i><span>${n.label}</span>`);i.dataset.id=n.id,i.onclick=()=>Yf(n.id),Gt("#acts .faces").append(i)}document.querySelectorAll("[data-sheet]").forEach(n=>{n.onclick=()=>vr(n.dataset.sheet)}),document.querySelectorAll(".sheet .x").forEach(n=>{n.onclick=()=>vr(null)}),Gt("#jump").onpointerdown=n=>{n.preventDefault(),Hn=!0},Gt("#run").onclick=()=>{sh=!sh,Gt("#run").setAttribute("aria-pressed",sh)},Gt("#hit").onpointerdown=n=>{n.preventDefault(),xr=!0},Gt("#dodge").onpointerdown=n=>{n.preventDefault(),yr=!0},Gt("#sit").onclick=()=>{Fe.state==="sit"?Q.rise(1.45):fh()},Gt("#photo").onclick=_M,Gt("#talk").onclick=()=>{vo=!0,Sa()};let r=(n,i,s)=>{let o=Gt(n);o.value=Le[i],o.oninput=()=>{Le[i]=+o.value,mn.set(i,Le[i]),s?.()},s?.()};r("#shojo","shojo"),r("#line","line"),Gt("#sparkle").checked=Le.sparkle,Gt("#sparkle").onchange=n=>{Le.sparkle=n.target.checked,mn.set("sparkle",Le.sparkle)};for(let[n,i]of Object.entries(Ea)){let s=Ri("button","tier",i.label);s.setAttribute("aria-pressed",Le.tier===n),s.onclick=()=>{Le.tier=n,mn.set("tier",n),ah=1,document.querySelectorAll(".tier").forEach(o=>o.setAttribute("aria-pressed",o===s)),Mo(bt.id)},Gt("#tiers").append(s)}Q.wear.index().then(n=>{for(let i of n){let s=Ri("button","fit",`<span class="pic"><img alt="" loading="lazy" src="model/wear/${i.id}.webp?v=2d5e69b3"></span><span>${i.label}</span>`);s.dataset.id=i.id,s.onclick=()=>ch(i.id),Gt("#wear .grid").append(s)}An()}).catch(n=>{console.error(n),Gt("#wear .grid").textContent="\u670D\u306E\u4E00\u89A7\u3092\u8AAD\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u901A\u4FE1\u74B0\u5883\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002"});let t={hair:["\u9AEA",/Hair/],body:["\u4F53\u3068\u670D",/(?!)/],acc:["\u30A4\u30E4\u30EA\u30F3\u30B0",/Earring/],face:["\u982D\u3068\u76EE\u9F3B",/Head|Ears|Eye|Lash|Brow/]};for(let[n,[i,s]]of Object.entries(t))e(i,!0,o=>{if(n==="body")return Q.wear.show(o);Q.model.traverse(a=>{a.isMesh&&s.test(a.name+"|"+(a.parent?.name||""))&&!(n==="body"&&/Hair|Head/.test(a.name))&&(a.visible=o)})});e("\u30AB\u30E1\u30E9\u76EE\u7DDA",Le.look,n=>{Le.look=n,mn.set("look",n)}),e("\u8F2A\u90ED\u7DDA",!0,n=>{Q.lineOff=!n,Q.outlines.forEach(i=>{i.layers.set(n?0:5)})}),e("\u9AA8\u683C",!1,n=>{Q.skelHelper.visible=n});function e(n,i,s){let o=Ri("label","chk",`<input type="checkbox" ${i?"checked":""}><span>${n}</span>`);o.firstChild.onchange=a=>s(a.target.checked),Gt("#parts").append(o)}for(let[n,i]of[["\u6B63\u9762",0],["\u659C\u3081",45],["\u6A2A",90],["\u659C\u3081\u5F8C\u308D",135],["\u5F8C\u308D",180]]){let s=Ri("button","tier",n);s.onclick=()=>{Xt.tYaw=K.yaw+i*Math.PI/180,Xt.tPitch=.02},Gt("#angles").append(s)}for(let[n,i]of[["\u9854",.78],["\u4E0A\u534A\u8EAB",1.5],["\u5168\u8EAB",3.2]]){let s=Ri("button","tier",n);s.onclick=()=>{Xt.tDist=i,Xt.tPitch=.02},Gt("#angles").append(s)}}function _M(){Zf(0,!0),Je.domElement.toBlob(r=>{if(!r)return;let t=document.createElement("a");t.href=URL.createObjectURL(r),t.download=`akane_${bt.id}.png`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),4e3)},"image/png"),Gt("#flash").classList.remove("on"),Gt("#flash").offsetWidth,Gt("#flash").classList.add("on")}function Kf(){Q.root.position.copy(K.pos),Q.root.position.y+=Q.wear.lift,Q.root.rotation.y=K.yaw,Q.root.updateMatrixWorld(!0)}function vM(r){let t=(Ci.r||0)-(Ci.l||0)+Jn.x,e=(Ci.u||0)-(Ci.d||0)-Jn.y,n=Math.min(1,Math.hypot(t,e)),i={go:n>.12,jump:Hn,auto:null};i.go||Hn||xr||yr?(vo=!0,es=0):es+=r;let s=Fe.update(r,i),o=i.auto,a=Q.seated(),l=!K.air&&!(K.prep>0);a&&!s&&(i.go||Hn)&&(Q.rise(1.35),Hn=!1);let c=(i.go||!!o)&&!a&&!s,h=!o&&(Ci.run||sh),u=Math.atan2(t,e),d=o?o.dir:Xt.yaw+Math.PI-u;(s||a)&&(xr=yr=!1),s&&(Hn=!1),c&&(Q.emote||Q.cur==="Shift")&&(Q.stop(.18),An()),xr&&l&&(re.attack(c?d:void 0),An()),yr&&l&&(re.dodge(),An()),xr=yr=!1,Hn&&re.busy&&re.state!=="turn"&&re.end(.1);let f=!s&&l&&re.update(r,{go:c,dir:d});(!l||s)&&(re.state=null);let g=Math.hypot(K.vel.x,K.vel.z),x=c?Math.atan2(Math.sin(d-K.yaw),Math.cos(d-K.yaw)):0,m=re.top(r,c&&h&&!f&&!K.air,x);if(!f&&!s&&l&&!Q.cur&&(c&&g>zn.turn.min&&Math.abs(x)>zn.turn.angle?(re.turn(d),f=re.update(r,{go:c,dir:d})):!c&&g>zn.brake.min&&(re.brake(),f=re.update(r,{go:c,dir:d}))),f)re.fast*=Math.pow(.5,r/.4),Hn&&(Hn=!1);else if(!s){let M=o?o.top:h?m:1.42,w=c?(K.prep>0&&!h?.35:1)*M*Q.feet.pace*(Jn.id!==null&&!o?Hf(n,.1,.85):1):0;jn.yaw!==K.yaw&&jn.reset(K.yaw),jn.update(r,c?d:null,w,K.vel,K.air),K.yaw=jn.yaw}let p=K.pos.x+K.vel.x*r+(f?re.push.x:0),_=K.pos.z+K.vel.z*r+(f?re.push.z:0);if(!s)for(let[M,w,P]of bt.solid){let R=p-M,N=_-w,F=P+.2,O=R*R+N*N;if(O<F*F){let I=Math.sqrt(O)||.001;p=M+R/I*F,_=w+N/I*F}}let y=Math.hypot(p,_);y>bt.bound&&(p*=bt.bound/y,_*=bt.bound/y),bt.minZ!==void 0&&(_=Math.max(_,bt.minZ));let v=r>0?Math.hypot(p-K.pos.x,_-K.pos.z)/r:0;K.pos.x=p,K.pos.z=_;let b=bt.height(p,_);if(Hn&&!K.air&&!(K.prep>0)){let M=Math.hypot(K.vel.x,K.vel.z),w=M>2.2&&!re.calm,P=Q.phase;K.prep=M>1.8?.1:.3,Q.emote&&Q.stop(.1),K.leap=w?P>.35&&P<.86?"Leap":"LeapR":null,w?Q.play(K.leap,.16):(Q.play("Jump",M>1.8?.2:.15),Q.act.Jump.time=.3-K.prep),An()}if(Hn=!1,K.prep>0&&(K.prep-=r,K.prep<=0&&(K.air=!0,K.vy=2.9,K.late=-K.prep,K.leap&&Ii.dust(K.pos,sn.copy(K.vel).multiplyScalar(-.15),4))),K.air){let M=K.late??r;K.late=null,K.vy-=9.8*M,K.pos.y+=(K.vy+4.9*M)*M,K.vy<0&&K.pos.y<=b&&(Q.kick={v:new D(0,K.vy,0),t:Math.max(0,r-(b-K.pos.y)/-K.vy)},K.pos.y=b,K.air=!1,Math.hypot(K.vel.x,K.vel.z)<1.6?Q.play("Land",.16):(Q.stop(.17),Q.phase=K.leap==="LeapR"?.5:0,K.leap&&Ii.dust(K.pos,sn.copy(K.vel).multiplyScalar(.12),4)))}else K.pos.y=b;!K.air&&Q.cur==="Land"&&Math.hypot(K.vel.x,K.vel.z)>.8&&Q.stop(.24);let S=Math.max(0,K.pos.y-b),E=!f&&!s;Object.assign(Qc,{moving:c||f&&re.state!=="guard",air:K.air,fall:K.air?(K.vy+Math.sqrt(K.vy*K.vy+19.6*S))/9.8:0,vel:Math.hypot(K.vel.x,K.vel.z),acc:K.air||!E?0:jn.ac,spin:E?jn.spin:0,err:E?jn.err:0}),Qc.rest.set(Math.sin(K.yaw),0,Math.cos(K.yaw)).multiplyScalar(K.air||!E?0:jn.rest||0),Fe.state==="align"&&Qc.rest.set(Fe.left.x,0,Fe.left.z),Q.go=Qc,Q.vigor=re.busy?1:_r((Math.hypot(K.vel.x,K.vel.z)-1.9)/1.2,0,1)*.8;let A=Math.hypot(K.vel.x,K.vel.z);s||Q.setSpeed(yo(Q.speed||0,Math.min(v,A),v<A*.6?7:18,r)),(K.air||c)&&(es=0),vo&&es>Nf&&!Q.cur&&(Q.play("Shift",.5),Nf=es+12+12*Math.random()),es<1&&(Nf=20)}var mr=new D,sn=new D;function MM(r){if(Math.hypot(K.vel.x,K.vel.z)>.4&&!ns.size){let o=K.yaw+Math.PI-Xt.tYaw;o=Math.atan2(Math.sin(o),Math.cos(o)),Math.abs(o)<2.2&&(Xt.tYaw+=o*Math.min(1,r*.55))}Xt.fast=yo(Xt.fast||0,re.dash,5,r);let e=(_e.aspect<1?52:40)+7*Xt.fast;Math.abs(e-_e.fov)>.01&&(_e.fov=e,_e.updateProjectionMatrix(),kn.uPix.value=2*Math.tan(_e.fov*Math.PI/360)/Je.domElement.height),Xt.yaw=yo(Xt.yaw,Xt.tYaw,14,r),Xt.pitch=yo(Xt.pitch,Xt.tPitch,14,r),Xt.dist=yo(Xt.dist,Xt.tDist,9,r);let n=Q.emote==="Sit"?Fe.state==="sit"?.3:Fe.busy?0:.52:0;Xt.h=yo(Xt.h,qt.lerp(1.49,_e.aspect<1?.92:1,Hf(Xt.dist,.7,3.2))-n,7,r),mr.set(K.pos.x,K.pos.y+Xt.h,K.pos.z);let i=Math.cos(Xt.pitch);_e.position.set(mr.x+Math.sin(Xt.yaw)*i*Xt.dist,mr.y+Math.sin(Xt.pitch)*Xt.dist,mr.z+Math.cos(Xt.yaw)*i*Xt.dist);let s=bt.height(_e.position.x,_e.position.z)+.22;_e.position.y<s&&(_e.position.y=s),re.shake>1e-4&&!uh&&(_e.position.x+=Math.sin(gr*91)*re.shake,_e.position.y+=Math.sin(gr*113+1)*re.shake),_e.lookAt(mr),_e.updateMatrixWorld()}var zf=new D,Ym=new D,th=new D,Km=new D,gr=0;function Zf(r,t){re.freeze>0&&!t&&(re.freeze-=r,r*=.06),gr+=r,t||vM(r),Kf(),MM(r),th.set(Math.sin(Xt.yaw),0,Math.cos(Xt.yaw)),zf.set(th.z,0,-th.x),Ym.set(0,1,0),Km.copy(zf).multiplyScalar(.22).addScaledVector(Ym,.6).addScaledVector(th,.78),kn.uLight.value.copy(Km).multiplyScalar(bt.night>.9?.9:.72).addScaledVector(sn.copy(bt.sunDir).normalize(),bt.night>.9?.1:.28).normalize(),kn.uShojo.value=Le.shojo,kn.uLine.value=Le.line,Q.lookTarget=Le.look&&!(K.air||Q.speed>2.4||re.state==="guard")?_e.position:null,Q.gaze.target=_e.position,Q.gaze.on=Le.look,Q.gaze.dark=bt.night?1:0,r>0&&(Q.update(r),re.after(r)),rM(),Ii.update(r,Je.domElement.height),SM(),bt.uT.value=gr,bt.uP.value.copy(K.pos),bt.uPx.value=Je.domElement.height/900;for(let n of bt.tick)n(gr);je.target.position.copy(K.pos),je.position.copy(K.pos).addScaledVector(sn.copy(bt.sunDir).normalize(),28);let e=bt.height(K.pos.x,K.pos.z);_a.position.set(K.pos.x,e,K.pos.z).addScaledVector(Q.feet.n,.02),_a.quaternion.setFromUnitVectors(sn.set(0,1,0),Q.feet.n),_a.material.uniforms.k.value=(je.castShadow?.75:1.25)*(1-Hf(K.pos.y-e,0,.9)*.6),Bf.obj.position.copy(K.pos),Bf.update(uh?gr*.2:gr,Le.sparkle?Le.shojo*(bt.night?1:.8):0,Je.domElement.height/900),$m.render(Vn,_e,Le.shojo,bt.night),EM(r)}var Zm,bM=0;function SM(){let r=!Fe.busy&&!Q.emote&&!K.air&&!re.busy?Fe.near():null,t=r?"sit":Fe.state==="sit"&&Q.cur!=="ChairDown"?"up":"";if(t===Zm)return;Zm=t;let e=Gt("#sit");e.classList.toggle("on",!!t),t&&(e.innerHTML=hh?t==="sit"?"\u3053\u3053\u306B\u5EA7\u308B":"\u7ACB\u3064":t==="sit"?"<kbd>F</kbd>\u3053\u3053\u306B\u5EA7\u308B":"\u7ACB\u3064")}function EM(r){if(rh>0&&(rh-=r,rh<=0&&Gt("#say").classList.remove("on")),!Gt("#say").classList.contains("on"))return;Q.bones.Head.getWorldPosition(sn),sn.y+=.1,sn.addScaledVector(zf,.17),sn.project(_e);let t=Gt("#say"),e=t.offsetWidth,n=t.offsetHeight,i=(sn.x*.5+.5)*innerWidth,s=_r(i,10,innerWidth-e-10),o=(-sn.y*.5+.5)*innerHeight;i>s&&(Q.bones.Head.getWorldPosition(sn),sn.y+=.27,sn.project(_e),o+=Math.min(0,(-sn.y*.5+.5)*innerHeight-o)*_r((i-s)/24,0,1)),o=_r(o-n,64,innerHeight-n-90),t.style.transform=`translate(${s}px, ${o}px)`}var oh=0,eh=0,Of=0,kf=0;function t0(r){requestAnimationFrame(t0);let t=Math.min(.05,(r-oh)/1e3||0),e=r-oh;if(oh=r,!(ih||document.hidden)&&(Zf(t),e<400&&(eh+=e,Of++),eh>2400&&!Ps.has("q"))){let n=eh/Of;eh=Of=0,n>27&&++kf>=2?(kf=0,ah>.62?(ah*=.84,Gf()):bt.grass&&bt.grass.geometry.instanceCount>4e3?bt.grass.geometry.instanceCount=bt.grass.geometry.instanceCount*.6|0:je.castShadow&&(je.castShadow=!1,Je.shadowMap.enabled=!1,Vn.traverse(i=>{for(let s of[].concat(i.material||[]))s.needsUpdate=!0}))):n<=27&&(kf=0)}}fetch("version.json",{cache:"no-store"}).then(r=>r.json()).then(({mark:r})=>{if(!r||r==="2d5e69b3"||sessionStorage.getItem("akane.mark")===r)return;sessionStorage.setItem("akane.mark",r);let t=new URL(location.href);t.searchParams.set("v",r),location.replace(t)}).catch(()=>{});Gt("#ver").textContent="\u7248 3.4.0\uFF082d5e69b3\uFF09";(async()=>{try{Q=await Fm("model/",t=>{Gt("#bar").style.width=Math.min(100,t*100)+"%"}),Vn.add(Q.root,Q.skelHelper),Q.onEmoteEnd=An,re=new Jc({ch:Q,P:K,D:jn,fx:Ii,world:()=>bt}),Fe=new ho({ch:Q,P:K,D:jn,world:()=>bt}),Q.finished=t=>re.finished(t),Q.fingers.onsnap=t=>Ii.spark(t),Fe.onsit=()=>{An();let t=pM[bt.id];setTimeout(()=>{Fe.state==="sit"&&wa(t[bM++%t.length],3.4)},1900)},yM();let r=Ps.get("wear")||mn.get("wear","casual");if(r!=="casual"&&await ch(r,Ps.get("tint")??void 0,!0),await Mo(Ps.get("map")||mn.get("map","field"),!0),An(),Je.compile(Vn,_e),window.__akane={TRICKS:As,key:Ci,stick:Jn,ch:Q,C:Xt,P:K,D:jn,S:Le,act:re,seats:Fe,fx:Ii,go:Mo,emote:qf,trick:Xf,sitHere:fh,hit:()=>{xr=!0},dodge:()=>{yr=!0},jump:()=>{Hn=!0},setFace:Yf,dress:ch,frame:Zf,scene:Vn,cam:_e,renderer:Je,get W(){return bt}},Gt("#boot").classList.add("done"),setTimeout(()=>Gt("#boot").remove(),700),document.body.classList.add("ready"),Ps.has("manual"))return;requestAnimationFrame(t=>{oh=t,t0(t)})}catch(r){console.error(r),Gt("#bootmsg").textContent="\u8AAD\u307F\u8FBC\u307F\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002\u901A\u4FE1\u74B0\u5883\u3092\u78BA\u8A8D\u3057\u3066\u3001\u30DA\u30FC\u30B8\u3092\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044\u3002"}})();
