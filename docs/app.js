var mp=0,Mu=1,gp=2;var bu=1,Ol=2,Ri=3,Fn=0,Ve=1,Te=2,es=0,Yi=1,Es=2,wu=3,Su=4,xp=5,_s=100,yp=101,_p=102,vp=103,Mp=104,bp=200,wp=201,Sp=202,Ep=203,yl=204,_l=205,Tp=206,Ap=207,Rp=208,Cp=209,Ip=210,Pp=211,Lp=212,Dp=213,Up=214,zl=0,Bl=1,Hl=2,Ys=3,Vl=4,Gl=5,Wl=6,ql=7,Eu=0,Np=1,Fp=2,ns=0,kp=1,Op=2,zp=3,Bp=4,Hp=5,Vp=6,Gp=7,du="attached",Wp="detached",Tu=300,cr=301,hr=302,Xl=303,Yl=304,ma=306,vn=1e3,_i=1001,Kr=1002,sn=1003,Kl=1004;var ur=1005;var Xe=1006,ao=1007;var hi=1008;var ui=1009,Au=1010,Ru=1011,lo=1012,Zl=1013,Ts=1014,Tn=1015,fi=1016,jl=1017,$l=1018,co=1020,Cu=35902,Iu=35899,Pu=1021,Lu=1022,gn=1023,Zr=1026,ho=1027,uo=1028,Jl=1029,Du=1030,Ql=1031;var tc=1033,ga=33776,xa=33777,ya=33778,_a=33779,ec=35840,nc=35841,ic=35842,sc=35843,rc=36196,oc=37492,ac=37496,lc=37808,cc=37809,hc=37810,uc=37811,fc=37812,dc=37813,pc=37814,mc=37815,gc=37816,xc=37817,yc=37818,_c=37819,vc=37820,Mc=37821,bc=36492,wc=36494,Sc=36495,Ec=36283,Tc=36284,Ac=36285,Rc=36286,Cc=2200,qp=2201,Xp=2202,Ks=2300,Zs=2301,Xr=2302,qs=2400,Xs=2401,qo=2402,Ic=2500,Yp=2501,Uu=0,va=1,fo=2,Kp=3200,Zp=3201;var Pc=0,jp=1,zn="",Pe="srgb",rn="srgb-linear",Xo="linear",ye="srgb";var Ws=7680;var pu=519,$p=512,Jp=513,Qp=514,Nu=515,tm=516,em=517,nm=518,im=519,vl=35044;var Fu="300 es",ri=2e3,Yo=2001;var Mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dd=1234567,Go=Math.PI/180,js=180/Math.PI;function oi(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[r&255]+ln[r>>8&255]+ln[r>>16&255]+ln[r>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function se(r,t,e){return Math.max(t,Math.min(e,r))}function ku(r,t){return(r%t+t)%t}function j0(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function $0(r,t,e){return r!==t?(e-r)/(t-r):0}function Wo(r,t,e){return(1-e)*r+e*t}function J0(r,t,e,n){return Wo(r,t,1-Math.exp(-e*n))}function Q0(r,t=1){return t-Math.abs(ku(r,t*2)-t)}function tg(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function eg(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function ng(r,t){return r+Math.floor(Math.random()*(t-r+1))}function ig(r,t){return r+Math.random()*(t-r)}function sg(r){return r*(.5-Math.random())}function rg(r){r!==void 0&&(Dd=r);let t=Dd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function og(r){return r*Go}function ag(r){return r*js}function lg(r){return(r&r-1)===0&&r!==0}function cg(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function hg(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function ug(r,t,e,n,i){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),h=o((t+n)/2),u=s((t-n)/2),d=o((t-n)/2),f=s((n-t)/2),g=o((n-t)/2);switch(i){case"XYX":r.set(a*h,l*u,l*d,a*c);break;case"YZY":r.set(l*d,a*h,l*u,a*c);break;case"ZXZ":r.set(l*u,l*d,a*h,a*c);break;case"XZX":r.set(a*h,l*g,l*f,a*c);break;case"YXY":r.set(l*f,a*h,l*g,a*c);break;case"ZYZ":r.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function si(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function xe(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var Xt={DEG2RAD:Go,RAD2DEG:js,generateUUID:oi,clamp:se,euclideanModulo:ku,mapLinear:j0,inverseLerp:$0,lerp:Wo,damp:J0,pingpong:Q0,smoothstep:tg,smootherstep:eg,randInt:ng,randFloat:ig,randFloatSpread:sg,seededRandom:rg,degToRad:og,radToDeg:ag,isPowerOfTwo:lg,ceilPowerOfTwo:cg,floorPowerOfTwo:hg,setQuaternionFromProperEuler:ug,normalize:xe,denormalize:si},kt=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vt=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=s[o+0],f=s[o+1],g=s[o+2],x=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*x,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let b=Math.sqrt(_),w=Math.atan2(b,p*y);m=Math.sin(m*w)/b,a=Math.sin(a*w)/b}let v=a*y;if(l=l*m+d*v,c=c*m+f*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(s/2),d=l(n/2),f=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ud.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ud.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),u=2*(s*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=i+l*u+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return zh.copy(this).projectOnVector(t),this.sub(zh)}reflect(t){return this.sub(zh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zh=new U,Ud=new Vt,Qt=class r{constructor(t,e,n,i,s,o,a,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=i[0],m=i[3],p=i[6],y=i[1],_=i[4],v=i[7],b=i[2],w=i[5],T=i[8];return s[0]=o*x+a*y+l*b,s[3]=o*m+a*_+l*w,s[6]=o*p+a*v+l*T,s[1]=c*x+h*y+u*b,s[4]=c*m+h*_+u*w,s[7]=c*p+h*v+u*T,s[2]=d*x+f*y+g*b,s[5]=d*m+f*_+g*w,s[8]=d*p+f*v+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*s,f=c*s-o*l,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=d*x,t[4]=(h*e-i*l)*x,t[5]=(i*s-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Bh.makeScale(t,e)),this}rotate(t){return this.premultiply(Bh.makeRotation(-t)),this}translate(t,e){return this.premultiply(Bh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Bh=new Qt;function Ou(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function jr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function sm(){let r=jr("canvas");return r.style.display="block",r}var Nd={};function $r(r){r in Nd||(Nd[r]=!0,console.warn(r))}function rm(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var Fd=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kd=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fg(){let r={enabled:!0,workingColorSpace:rn,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ye&&(i.r=Xi(i.r),i.g=Xi(i.g),i.b=Xi(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ye&&(i.r=Yr(i.r),i.g=Yr(i.g),i.b=Yr(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===zn?Xo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return $r("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return $r("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[rn]:{primaries:t,whitePoint:n,transfer:Xo,toXYZ:Fd,fromXYZ:kd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:Fd,fromXYZ:kd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),r}var ce=fg();function Xi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Yr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Lr,Ml=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Lr===void 0&&(Lr=jr("canvas")),Lr.width=t.width,Lr.height=t.height;let i=Lr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Lr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=jr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Xi(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xi(e[n]/255)*255):e[n]=Xi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dg=0,Jr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=oi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Hh(i[o].image)):s.push(Hh(i[o]))}else s=Hh(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function Hh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ml.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var pg=0,Vh=new U,Ye=class r extends Mi{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=_i,i=_i,s=Xe,o=hi,a=gn,l=ui,c=r.DEFAULT_ANISOTROPY,h=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=oi(),this.name="",this.source=new Jr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Vh).x}get height(){return this.source.getSize(Vh).y}get depth(){return this.source.getSize(Vh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vn:t.x=t.x-Math.floor(t.x);break;case _i:t.x=t.x<0?0:1;break;case Kr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vn:t.y=t.y-Math.floor(t.y);break;case _i:t.y=t.y<0?0:1;break;case Kr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=Tu;Ye.DEFAULT_ANISOTROPY=1;var ue=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,v=(f+1)/2,b=(p+1)/2,w=(h+d)/4,T=(u+x)/4,S=(g+m)/4;return _>v&&_>b?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=w/n,s=T/n):v>b?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=w/i,s=S/i):b<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(b),n=T/s,i=S/s),this.set(n,i,s,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bl=class extends Mi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);let i={width:t,height:e,depth:n.depth},s=new Ye(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Xe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Jr(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends bl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ko=class extends Ye{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=sn,this.minFilter=sn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var wl=class extends Ye{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=sn,this.minFilter=sn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ei):ei.fromBufferAttribute(s,o),ei.applyMatrix4(t.matrixWorld),this.expandByPoint(ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ya.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ya.copy(n.boundingBox)),Ya.applyMatrix4(t.matrixWorld),this.union(Ya)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ei),ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(No),Ka.subVectors(this.max,No),Dr.subVectors(t.a,No),Ur.subVectors(t.b,No),Nr.subVectors(t.c,No),us.subVectors(Ur,Dr),fs.subVectors(Nr,Ur),Bs.subVectors(Dr,Nr);let e=[0,-us.z,us.y,0,-fs.z,fs.y,0,-Bs.z,Bs.y,us.z,0,-us.x,fs.z,0,-fs.x,Bs.z,0,-Bs.x,-us.y,us.x,0,-fs.y,fs.x,0,-Bs.y,Bs.x,0];return!Gh(e,Dr,Ur,Nr,Ka)||(e=[1,0,0,0,1,0,0,0,1],!Gh(e,Dr,Ur,Nr,Ka))?!1:(Za.crossVectors(us,fs),e=[Za.x,Za.y,Za.z],Gh(e,Dr,Ur,Nr,Ka))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},zi=[new U,new U,new U,new U,new U,new U,new U,new U],ei=new U,Ya=new kn,Dr=new U,Ur=new U,Nr=new U,us=new U,fs=new U,Bs=new U,No=new U,Ka=new U,Za=new U,Hs=new U;function Gh(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Hs.fromArray(r,s);let a=i.x*Math.abs(Hs.x)+i.y*Math.abs(Hs.y)+i.z*Math.abs(Hs.z),l=t.dot(Hs),c=e.dot(Hs),h=n.dot(Hs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var mg=new kn,Fo=new U,Wh=new U,bn=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):mg.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fo.subVectors(t,this.center);let e=Fo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Fo,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fo.copy(t.center).add(Wh)),this.expandByPoint(Fo.copy(t.center).sub(Wh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Bi=new U,qh=new U,ja=new U,ds=new U,Xh=new U,$a=new U,Yh=new U,$s=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bi.copy(this.origin).addScaledVector(this.direction,e),Bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){qh.copy(t).add(e).multiplyScalar(.5),ja.copy(e).sub(t).normalize(),ds.copy(this.origin).sub(qh);let s=t.distanceTo(e)*.5,o=-this.direction.dot(ja),a=ds.dot(this.direction),l=-ds.dot(ja),c=ds.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=s*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(qh).addScaledVector(ja,d),f}intersectSphere(t,e){Bi.subVectors(t.center,this.origin);let n=Bi.dot(this.direction),i=Bi.dot(Bi)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Bi)!==null}intersectTriangle(t,e,n,i,s){Xh.subVectors(e,t),$a.subVectors(n,t),Yh.crossVectors(Xh,$a);let o=this.direction.dot(Yh),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ds.subVectors(this.origin,t);let l=a*this.direction.dot($a.crossVectors(ds,$a));if(l<0)return null;let c=a*this.direction.dot(Xh.cross(ds));if(c<0||l+c>o)return null;let h=-a*ds.dot(Yh);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ht=class r{constructor(t,e,n,i,s,o,a,l,c,h,u,d,f,g,x,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,u,d,f,g,x,m)}set(t,e,n,i,s,o,a,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Fr.setFromMatrixColumn(t,0).length(),s=1/Fr.setFromMatrixColumn(t,1).length(),o=1/Fr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gg,t,xg)}lookAt(t,e,n){let i=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),ps.crossVectors(n,Un),ps.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),ps.crossVectors(n,Un)),ps.normalize(),Ja.crossVectors(Un,ps),i[0]=ps.x,i[4]=Ja.x,i[8]=Un.x,i[1]=ps.y,i[5]=Ja.y,i[9]=Un.y,i[2]=ps.z,i[6]=Ja.z,i[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],_=n[7],v=n[11],b=n[15],w=i[0],T=i[4],S=i[8],M=i[12],E=i[1],R=i[5],L=i[9],C=i[13],N=i[2],F=i[6],P=i[10],z=i[14],O=i[3],W=i[7],$=i[11],it=i[15];return s[0]=o*w+a*E+l*N+c*O,s[4]=o*T+a*R+l*F+c*W,s[8]=o*S+a*L+l*P+c*$,s[12]=o*M+a*C+l*z+c*it,s[1]=h*w+u*E+d*N+f*O,s[5]=h*T+u*R+d*F+f*W,s[9]=h*S+u*L+d*P+f*$,s[13]=h*M+u*C+d*z+f*it,s[2]=g*w+x*E+m*N+p*O,s[6]=g*T+x*R+m*F+p*W,s[10]=g*S+x*L+m*P+p*$,s[14]=g*M+x*C+m*z+p*it,s[3]=y*w+_*E+v*N+b*O,s[7]=y*T+_*R+v*F+b*W,s[11]=y*S+_*L+v*P+b*$,s[15]=y*M+_*C+v*z+b*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+s*l*u-i*c*u-s*a*d+n*c*d+i*a*f-n*l*f)+x*(+e*l*f-e*c*d+s*o*d-i*o*f+i*c*h-s*l*h)+m*(+e*c*u-e*a*f-s*o*u+n*o*f+s*a*h-n*c*h)+p*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],y=u*m*c-x*d*c+x*l*f-a*m*f-u*l*p+a*d*p,_=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,v=h*x*c-g*u*c+g*a*f-o*x*f-h*a*p+o*u*p,b=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,w=e*y+n*_+i*v+s*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/w;return t[0]=y*T,t[1]=(x*d*s-u*m*s-x*i*f+n*m*f+u*i*p-n*d*p)*T,t[2]=(a*m*s-x*l*s+x*i*c-n*m*c-a*i*p+n*l*p)*T,t[3]=(u*l*s-a*d*s-u*i*c+n*d*c+a*i*f-n*l*f)*T,t[4]=_*T,t[5]=(h*m*s-g*d*s+g*i*f-e*m*f-h*i*p+e*d*p)*T,t[6]=(g*l*s-o*m*s-g*i*c+e*m*c+o*i*p-e*l*p)*T,t[7]=(o*d*s-h*l*s+h*i*c-e*d*c-o*i*f+e*l*f)*T,t[8]=v*T,t[9]=(g*u*s-h*x*s-g*n*f+e*x*f+h*n*p-e*u*p)*T,t[10]=(o*x*s-g*a*s+g*n*c-e*x*c-o*n*p+e*a*p)*T,t[11]=(h*a*s-o*u*s-h*n*c+e*u*c+o*n*f-e*a*f)*T,t[12]=b*T,t[13]=(h*x*i-g*u*i+g*n*d-e*x*d-h*n*m+e*u*m)*T,t[14]=(g*a*i-o*x*i-g*n*l+e*x*l+o*n*m-e*a*m)*T,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*T,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,u=a+a,d=s*c,f=s*h,g=s*u,x=o*h,m=o*u,p=a*u,y=l*c,_=l*h,v=l*u,b=n.x,w=n.y,T=n.z;return i[0]=(1-(x+p))*b,i[1]=(f+v)*b,i[2]=(g-_)*b,i[3]=0,i[4]=(f-v)*w,i[5]=(1-(d+p))*w,i[6]=(m+y)*w,i[7]=0,i[8]=(g+_)*T,i[9]=(m-y)*T,i[10]=(1-(d+x))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=Fr.set(i[0],i[1],i[2]).length(),o=Fr.set(i[4],i[5],i[6]).length(),a=Fr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],ni.copy(this);let c=1/s,h=1/o,u=1/a;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,e.setFromRotationMatrix(ni),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,o,a=ri,l=!1){let c=this.elements,h=2*s/(e-t),u=2*s/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),g,x;if(l)g=s/(o-s),x=o*s/(o-s);else if(a===ri)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Yo)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=ri,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),g,x;if(l)g=1/(o-s),x=o/(o-s);else if(a===ri)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===Yo)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Fr=new U,ni=new ht,gg=new U(0,0,0),xg=new U(1,1,1),ps=new U,Ja=new U,Un=new U,Od=new ht,zd=new Vt,wn=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(se(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Od.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Od,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zd.setFromEuler(this),this.setFromQuaternion(zd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var Zo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},yg=0,Bd=new U,kr=new Vt,Hi=new ht,Qa=new U,ko=new U,_g=new U,vg=new Vt,Hd=new U(1,0,0),Vd=new U(0,1,0),Gd=new U(0,0,1),Wd={type:"added"},Mg={type:"removed"},Or={type:"childadded",child:null},Kh={type:"childremoved",child:null},Ae=class r extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new U,e=new wn,n=new Vt,i=new U(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ht},normalMatrix:{value:new Qt}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return kr.setFromAxisAngle(t,e),this.quaternion.multiply(kr),this}rotateOnWorldAxis(t,e){return kr.setFromAxisAngle(t,e),this.quaternion.premultiply(kr),this}rotateX(t){return this.rotateOnAxis(Hd,t)}rotateY(t){return this.rotateOnAxis(Vd,t)}rotateZ(t){return this.rotateOnAxis(Gd,t)}translateOnAxis(t,e){return Bd.copy(t).applyQuaternion(this.quaternion),this.position.add(Bd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hd,t)}translateY(t){return this.translateOnAxis(Vd,t)}translateZ(t){return this.translateOnAxis(Gd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qa.copy(t):Qa.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(ko,Qa,this.up):Hi.lookAt(Qa,ko,this.up),this.quaternion.setFromRotationMatrix(Hi),i&&(Hi.extractRotation(i.matrixWorld),kr.setFromRotationMatrix(Hi),this.quaternion.premultiply(kr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wd),Or.child=t,this.dispatchEvent(Or),Or.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mg),Kh.child=t,this.dispatchEvent(Kh),Kh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wd),Or.child=t,this.dispatchEvent(Or),Or.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,t,_g),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,vg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Ae.DEFAULT_UP=new U(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ii=new U,Vi=new U,Zh=new U,Gi=new U,zr=new U,Br=new U,qd=new U,jh=new U,$h=new U,Jh=new U,Qh=new ue,tu=new ue,eu=new ue,ys=class r{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ii.subVectors(t,e),i.cross(ii);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){ii.subVectors(i,e),Vi.subVectors(n,e),Zh.subVectors(t,e);let o=ii.dot(ii),a=ii.dot(Vi),l=ii.dot(Zh),c=Vi.dot(Vi),h=Vi.dot(Zh),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,Gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Gi.x),l.addScaledVector(o,Gi.y),l.addScaledVector(a,Gi.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return Qh.setScalar(0),tu.setScalar(0),eu.setScalar(0),Qh.fromBufferAttribute(t,e),tu.fromBufferAttribute(t,n),eu.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Qh,s.x),o.addScaledVector(tu,s.y),o.addScaledVector(eu,s.z),o}static isFrontFacing(t,e,n,i){return ii.subVectors(n,e),Vi.subVectors(t,e),ii.cross(Vi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ii.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),ii.cross(Vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;zr.subVectors(i,n),Br.subVectors(s,n),jh.subVectors(t,n);let l=zr.dot(jh),c=Br.dot(jh);if(l<=0&&c<=0)return e.copy(n);$h.subVectors(t,i);let h=zr.dot($h),u=Br.dot($h);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(zr,o);Jh.subVectors(t,s);let f=zr.dot(Jh),g=Br.dot(Jh);if(g>=0&&f<=g)return e.copy(s);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Br,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return qd.subVectors(s,i),a=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(qd,a);let p=1/(m+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(zr,o).addScaledVector(Br,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},om={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ms={h:0,s:0,l:0},tl={h:0,s:0,l:0};function nu(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var rt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ce.workingColorSpace){if(t=ku(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=nu(o,s,t+1/3),this.g=nu(o,s,t),this.b=nu(o,s,t-1/3)}return ce.colorSpaceToWorking(this,i),this}setStyle(t,e=Pe){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){let n=om[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}copyLinearToSRGB(t){return this.r=Yr(t.r),this.g=Yr(t.g),this.b=Yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return ce.workingToColorSpace(cn.copy(this),t),Math.round(se(cn.r*255,0,255))*65536+Math.round(se(cn.g*255,0,255))*256+Math.round(se(cn.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(cn.copy(this),e);let n=cn.r,i=cn.g,s=cn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=Pe){ce.workingToColorSpace(cn.copy(this),t);let e=cn.r,n=cn.g,i=cn.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ms),this.setHSL(ms.h+t,ms.s+e,ms.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ms),t.getHSL(tl);let n=Wo(ms.h,tl.h,e),i=Wo(ms.s,tl.s,e),s=Wo(ms.l,tl.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new rt;rt.NAMES=om;var bg=0,mn=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=oi(),this.name="",this.type="Material",this.blending=Yi,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yl,this.blendDst=_l,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ws,this.stencilZFail=Ws,this.stencilZPass=Ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Yi&&(n.blending=this.blending),this.side!==Fn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==yl&&(n.blendSrc=this.blendSrc),this.blendDst!==_l&&(n.blendDst=this.blendDst),this.blendEquation!==_s&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ws&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ws&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ws&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ke=class extends mn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Eu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},qi=wg();function wg(){let r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:o,offsetTable:a}}function Sg(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=se(r,-65504,65504),qi.floatView[0]=r;let t=qi.uint32View[0],e=t>>23&511;return qi.baseTable[e]+((t&8388607)>>qi.shiftTable[e])}function Eg(r){let t=r>>10;return qi.uint32View[0]=qi.mantissaTable[qi.offsetTable[t]+(r&1023)]+qi.exponentTable[t],qi.floatView[0]}var jo=class{static toHalfFloat(t){return Sg(t)}static fromHalfFloat(t){return Eg(t)}},Ge=new U,el=new kt,Tg=0,Ct=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vl,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)el.fromBufferAttribute(this,e),el.applyMatrix3(t),this.setXY(e,el.x,el.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=si(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=si(e,this.array)),e}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=si(e,this.array)),e}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=si(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=si(e,this.array)),e}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),i=xe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),i=xe(i,this.array),s=xe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==vl&&(t.usage=this.usage),t}};var $o=class extends Ct{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Jo=class extends Ct{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var oe=class extends Ct{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ag=0,Kn=new ht,iu=new Ae,Hr=new U,Nn=new kn,Oo=new kn,tn=new U,de=class r extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ou(t)?Jo:$o)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Qt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Kn.makeRotationFromQuaternion(t),this.applyMatrix4(Kn),this}rotateX(t){return Kn.makeRotationX(t),this.applyMatrix4(Kn),this}rotateY(t){return Kn.makeRotationY(t),this.applyMatrix4(Kn),this}rotateZ(t){return Kn.makeRotationZ(t),this.applyMatrix4(Kn),this}translate(t,e,n){return Kn.makeTranslation(t,e,n),this.applyMatrix4(Kn),this}scale(t,e,n){return Kn.makeScale(t,e,n),this.applyMatrix4(Kn),this}lookAt(t){return iu.lookAt(t),iu.updateMatrix(),this.applyMatrix4(iu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new oe(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];Nn.setFromBufferAttribute(s),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Oo.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(Nn.min,Oo.min),Nn.expandByPoint(tn),tn.addVectors(Nn.max,Oo.max),Nn.expandByPoint(tn)):(Nn.expandByPoint(Oo.min),Nn.expandByPoint(Oo.max))}Nn.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)tn.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(tn));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)tn.fromBufferAttribute(a,c),l&&(Hr.fromBufferAttribute(t,c),tn.add(Hr)),i=Math.max(i,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ct(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let S=0;S<n.count;S++)a[S]=new U,l[S]=new U;let c=new U,h=new U,u=new U,d=new kt,f=new kt,g=new kt,x=new U,m=new U;function p(S,M,E){c.fromBufferAttribute(n,S),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,E),d.fromBufferAttribute(s,S),f.fromBufferAttribute(s,M),g.fromBufferAttribute(s,E),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),a[S].add(x),a[M].add(x),a[E].add(x),l[S].add(m),l[M].add(m),l[E].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let S=0,M=y.length;S<M;++S){let E=y[S],R=E.start,L=E.count;for(let C=R,N=R+L;C<N;C+=3)p(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let _=new U,v=new U,b=new U,w=new U;function T(S){b.fromBufferAttribute(i,S),w.copy(b);let M=a[S];_.copy(M),_.sub(b.multiplyScalar(b.dot(M))).normalize(),v.crossVectors(w,M);let R=v.dot(l[S])<0?-1:1;o.setXYZW(S,_.x,_.y,_.z,R)}for(let S=0,M=y.length;S<M;++S){let E=y[S],R=E.start,L=E.count;for(let C=R,N=R+L;C<N;C+=3)T(t.getX(C+0)),T(t.getX(C+1)),T(t.getX(C+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ct(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new U,s=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)tn.fromBufferAttribute(t,e),tn.normalize(),t.setXYZ(e,tn.x,tn.y,tn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Ct(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xd=new ht,Vs=new $s,nl=new bn,Yd=new U,il=new U,sl=new U,rl=new U,su=new U,ol=new U,Kd=new U,al=new U,he=class extends Ae{constructor(t=new de,e=new Ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){ol.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(su.fromBufferAttribute(u,t),o?ol.addScaledVector(su,h):ol.addScaledVector(su.sub(e),h))}e.add(ol)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nl.copy(n.boundingSphere),nl.applyMatrix4(s),Vs.copy(t.ray).recast(t.near),!(nl.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(nl,Yd)===null||Vs.origin.distanceToSquared(Yd)>(t.far-t.near)**2))&&(Xd.copy(s).invert(),Vs.copy(t.ray).applyMatrix4(Xd),!(n.boundingBox!==null&&Vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vs)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),_=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,b=_;v<b;v+=3){let w=a.getX(v),T=a.getX(v+1),S=a.getX(v+2);i=ll(this,p,t,n,c,h,u,w,T,S),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let y=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);i=ll(this,o,t,n,c,h,u,y,_,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,b=_;v<b;v+=3){let w=v,T=v+1,S=v+2;i=ll(this,p,t,n,c,h,u,w,T,S),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let y=m,_=m+1,v=m+2;i=ll(this,o,t,n,c,h,u,y,_,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Rg(r,t,e,n,i,s,o,a){let l;if(t.side===Ve?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===Fn,a),l===null)return null;al.copy(a),al.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(al);return c<e.near||c>e.far?null:{distance:c,point:al.clone(),object:r}}function ll(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,il),r.getVertexPosition(l,sl),r.getVertexPosition(c,rl);let h=Rg(r,t,e,n,il,sl,rl,Kd);if(h){let u=new U;ys.getBarycoord(Kd,il,sl,rl,u),i&&(h.uv=ys.getInterpolatedAttribute(i,a,l,c,u,new kt)),s&&(h.uv1=ys.getInterpolatedAttribute(s,a,l,c,u,new kt)),o&&(h.normal=ys.getInterpolatedAttribute(o,a,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new U,materialIndex:0};ys.getNormal(il,sl,rl,d.normal),h.face=d,h.barycoord=u}return h}var vs=class r extends de{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2));function g(x,m,p,y,_,v,b,w,T,S,M){let E=v/T,R=b/S,L=v/2,C=b/2,N=w/2,F=T+1,P=S+1,z=0,O=0,W=new U;for(let $=0;$<P;$++){let it=$*R-C;for(let At=0;At<F;At++){let Ht=At*E-L;W[x]=Ht*y,W[m]=it*_,W[p]=N,c.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[p]=w>0?1:-1,h.push(W.x,W.y,W.z),u.push(At/T),u.push(1-$/S),z+=1}}for(let $=0;$<S;$++)for(let it=0;it<T;it++){let At=d+it+F*$,Ht=d+it+F*($+1),Jt=d+(it+1)+F*($+1),Ut=d+(it+1)+F*$;l.push(At,Ht,Ut),l.push(Ht,Jt,Ut),O+=6}a.addGroup(f,O,M),f+=O,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function fr(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function hn(r){let t={};for(let e=0;e<r.length;e++){let n=fr(r[e]);for(let i in n)t[i]=n[i]}return t}function Cg(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function zu(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var dr={clone:fr,merge:hn},Ig=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,we=class extends mn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ig,this.fragmentShader=Pg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fr(t.uniforms),this.uniformsGroups=Cg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Js=class extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gs=new U,Zd=new kt,jd=new kt,We=class extends Js{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=js*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Go*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return js*2*Math.atan(Math.tan(Go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gs.x,gs.y).multiplyScalar(-t/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gs.x,gs.y).multiplyScalar(-t/gs.z)}getViewSize(t,e){return this.getViewBounds(t,Zd,jd),e.subVectors(jd,Zd)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Go*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Vr=-90,Gr=1,Sl=class extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new We(Vr,Gr,t,e);i.layers=this.layers,this.add(i);let s=new We(Vr,Gr,t,e);s.layers=this.layers,this.add(s);let o=new We(Vr,Gr,t,e);o.layers=this.layers,this.add(o);let a=new We(Vr,Gr,t,e);a.layers=this.layers,this.add(a);let l=new We(Vr,Gr,t,e);l.layers=this.layers,this.add(l);let c=new We(Vr,Gr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===ri)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Yo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Qo=class extends Ye{constructor(t=[],e=cr,n,i,s,o,a,l,c,h){super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},El=class extends Mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Qo(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new vs(5,5,5),s=new we({name:"CubemapFromEquirect",uniforms:fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:es});s.uniforms.tEquirect.value=e;let o=new he(i,s),a=e.minFilter;return e.minFilter===hi&&(e.minFilter=Xe),new Sl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},Fe=class extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lg={type:"move"},Qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Lg)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var ta=class r{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new rt(t),this.near=e,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Qs=class extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},to=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=vl,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},pn=new U,eo=class r{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=si(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=si(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=si(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=si(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=si(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),i=xe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),i=xe(i,this.array),s=xe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new Ct(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new r(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var $d=new U,Jd=new ue,Qd=new ue,Dg=new U,tp=new ht,cl=new U,ru=new bn,ep=new ht,ou=new $s,Ki=class extends he{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=du,this.bindMatrix=new ht,this.bindMatrixInverse=new ht,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new kn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,cl),this.boundingBox.expandByPoint(cl)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,cl),this.boundingSphere.expandByPoint(cl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ru.copy(this.boundingSphere),ru.applyMatrix4(i),t.ray.intersectsSphere(ru)!==!1&&(ep.copy(i).invert(),ou.copy(t.ray).applyMatrix4(ep),!(this.boundingBox!==null&&ou.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ou)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ue,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===du?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Wp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;Jd.fromBufferAttribute(i.attributes.skinIndex,t),Qd.fromBufferAttribute(i.attributes.skinWeight,t),$d.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){let o=Qd.getComponent(s);if(o!==0){let a=Jd.getComponent(s);tp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Dg.copy($d).applyMatrix4(tp),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},no=class extends Ae{constructor(){super(),this.isBone=!0,this.type="Bone"}},ai=class extends Ye{constructor(t=null,e=1,n=1,i,s,o,a,l,c=sn,h=sn,u,d){super(null,o,a,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},np=new ht,Ug=new ht,Ms=class r{constructor(t=[],e=[]){this.uuid=oi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ht)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ht;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=t.length;s<o;s++){let a=t[s]?t[s].matrixWorld:Ug;np.multiplyMatrices(a,e[s]),np.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new ai(e,t,t,gn,Tn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){let s=t.bones[n],o=e[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new no),this.bones.push(o),this.boneInverses.push(new ht().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let i=0,s=e.length;i<s;i++){let o=e[i];t.bones.push(o.uuid);let a=n[i];t.boneInverses.push(a.toArray())}return t}},bi=class extends Ct{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Wr=new ht,ip=new ht,hl=[],sp=new kn,Ng=new ht,zo=new he,Bo=new bn,li=class extends he{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new bi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ng)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wr),sp.copy(t.boundingBox).applyMatrix4(Wr),this.boundingBox.union(sp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wr),Bo.copy(t.boundingSphere).applyMatrix4(Wr),this.boundingSphere.union(Bo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(zo.geometry=this.geometry,zo.material=this.material,zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bo.copy(this.boundingSphere),Bo.applyMatrix4(n),t.ray.intersectsSphere(Bo)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Wr),ip.multiplyMatrices(n,Wr),zo.matrixWorld=ip,zo.raycast(t,hl);for(let o=0,a=hl.length;o<a;o++){let l=hl[o];l.instanceId=s,l.object=this,e.push(l)}hl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new bi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ai(new Float32Array(i*this.count),i,this.count,uo,Tn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},au=new U,Fg=new U,kg=new Qt,yi=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=au.subVectors(n,e).cross(Fg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(au),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||kg.getNormalMatrix(t),i=this.coplanarPoint(au).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gs=new bn,Og=new kt(.5,.5),ul=new U,io=class{constructor(t=new yi,e=new yi,n=new yi,i=new yi,s=new yi,o=new yi){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ri,n=!1){let i=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],g=s[8],x=s[9],m=s[10],p=s[11],y=s[12],_=s[13],v=s[14],b=s[15];if(i[0].setComponents(c-o,f-h,p-g,b-y).normalize(),i[1].setComponents(c+o,f+h,p+g,b+y).normalize(),i[2].setComponents(c+a,f+u,p+x,b+_).normalize(),i[3].setComponents(c-a,f-u,p-x,b-_).normalize(),n)i[4].setComponents(l,d,m,v).normalize(),i[5].setComponents(c-l,f-d,p-m,b-v).normalize();else if(i[4].setComponents(c-l,f-d,p-m,b-v).normalize(),e===ri)i[5].setComponents(c+l,f+d,p+m,b+v).normalize();else if(e===Yo)i[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(t){Gs.center.set(0,0,0);let e=Og.distanceTo(t.center);return Gs.radius=.7071067811865476+e,Gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(ul.x=i.normal.x>0?t.max.x:t.min.x,ul.y=i.normal.y>0?t.max.y:t.min.y,ul.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ul)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var tr=class extends mn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Tl=new U,Al=new U,rp=new ht,Ho=new $s,fl=new bn,lu=new U,op=new U,er=class extends Ae{constructor(t=new de,e=new tr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Tl.fromBufferAttribute(e,i-1),Al.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Tl.distanceTo(Al);t.setAttribute("lineDistance",new oe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fl.copy(n.boundingSphere),fl.applyMatrix4(i),fl.radius+=s,t.ray.intersectsSphere(fl)===!1)return;rp.copy(i).invert(),Ho.copy(t.ray).applyMatrix4(rp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=h.getX(x),y=h.getX(x+1),_=dl(this,t,Ho,l,p,y,x);_&&e.push(_)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(f),p=dl(this,t,Ho,l,x,m,g-1);p&&e.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=dl(this,t,Ho,l,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=dl(this,t,Ho,l,g-1,f,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function dl(r,t,e,n,i,s,o){let a=r.geometry.attributes.position;if(Tl.fromBufferAttribute(a,i),Al.fromBufferAttribute(a,s),e.distanceSqToSegment(Tl,Al,lu,op)>n)return;lu.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(lu);if(!(c<t.near||c>t.far))return{distance:c,point:op.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var ap=new U,lp=new U,so=class extends er{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)ap.fromBufferAttribute(e,i),lp.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ap.distanceTo(lp);t.setAttribute("lineDistance",new oe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ea=class extends er{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},bs=class extends mn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},cp=new ht,mu=new $s,pl=new bn,ml=new U,Zn=class extends Ae{constructor(t=new de,e=new bs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pl.copy(n.boundingSphere),pl.applyMatrix4(i),pl.radius+=s,t.ray.intersectsSphere(pl)===!1)return;cp.copy(i).invert(),mu.copy(t.ray).applyMatrix4(cp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);ml.fromBufferAttribute(u,m),hp(ml,m,l,i,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)ml.fromBufferAttribute(u,g),hp(ml,g,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function hp(r,t,e,n,i,s,o){let a=mu.distanceSqToPoint(r);if(a<e){let l=new U;mu.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var nr=class extends Ye{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},na=class extends Ye{constructor(t,e,n=Ts,i,s,o,a=sn,l=sn,c,h=Zr,u=1){if(h!==Zr&&h!==ho)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Jr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ia=class extends Ye{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Zi=class r extends de{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new U,h=new kt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(a,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},wi=class r extends de{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],f=[],g=0,x=[],m=n/2,p=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(f,2));function y(){let v=new U,b=new U,w=0,T=(e-t)/n;for(let S=0;S<=s;S++){let M=[],E=S/s,R=E*(e-t)+t;for(let L=0;L<=i;L++){let C=L/i,N=C*l+a,F=Math.sin(N),P=Math.cos(N);b.x=R*F,b.y=-E*n+m,b.z=R*P,u.push(b.x,b.y,b.z),v.set(F,T,P).normalize(),d.push(v.x,v.y,v.z),f.push(C,1-E),M.push(g++)}x.push(M)}for(let S=0;S<i;S++)for(let M=0;M<s;M++){let E=x[M][S],R=x[M+1][S],L=x[M+1][S+1],C=x[M][S+1];(t>0||M!==0)&&(h.push(E,R,C),w+=3),(e>0||M!==s-1)&&(h.push(R,L,C),w+=3)}c.addGroup(p,w,0),p+=w}function _(v){let b=g,w=new kt,T=new U,S=0,M=v===!0?t:e,E=v===!0?1:-1;for(let L=1;L<=i;L++)u.push(0,m*E,0),d.push(0,E,0),f.push(.5,.5),g++;let R=g;for(let L=0;L<=i;L++){let N=L/i*l+a,F=Math.cos(N),P=Math.sin(N);T.x=M*P,T.y=m*E,T.z=M*F,u.push(T.x,T.y,T.z),d.push(0,E,0),w.x=F*.5+.5,w.y=P*.5*E+.5,f.push(w.x,w.y),g++}for(let L=0;L<i;L++){let C=b+L,N=R+L;v===!0?h.push(N,N+1,C):h.push(N+1,N,C),S+=3}c.addGroup(p,S,v===!0?1:2),p+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ci=class r extends wi{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Rl=class r extends de{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],o=[];a(i),c(n),h(),this.setAttribute("position",new oe(s,3)),this.setAttribute("normal",new oe(s.slice(),3)),this.setAttribute("uv",new oe(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new U,v=new U,b=new U;for(let w=0;w<e.length;w+=3)f(e[w+0],_),f(e[w+1],v),f(e[w+2],b),l(_,v,b,y)}function l(y,_,v,b){let w=b+1,T=[];for(let S=0;S<=w;S++){T[S]=[];let M=y.clone().lerp(v,S/w),E=_.clone().lerp(v,S/w),R=w-S;for(let L=0;L<=R;L++)L===0&&S===w?T[S][L]=M:T[S][L]=M.clone().lerp(E,L/R)}for(let S=0;S<w;S++)for(let M=0;M<2*(w-S)-1;M++){let E=Math.floor(M/2);M%2===0?(d(T[S][E+1]),d(T[S+1][E]),d(T[S][E])):(d(T[S][E+1]),d(T[S+1][E+1]),d(T[S+1][E]))}}function c(y){let _=new U;for(let v=0;v<s.length;v+=3)_.x=s[v+0],_.y=s[v+1],_.z=s[v+2],_.normalize().multiplyScalar(y),s[v+0]=_.x,s[v+1]=_.y,s[v+2]=_.z}function h(){let y=new U;for(let _=0;_<s.length;_+=3){y.x=s[_+0],y.y=s[_+1],y.z=s[_+2];let v=m(y)/2/Math.PI+.5,b=p(y)/Math.PI+.5;o.push(v,1-b)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let _=o[y+0],v=o[y+2],b=o[y+4],w=Math.max(_,v,b),T=Math.min(_,v,b);w>.9&&T<.1&&(_<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),b<.2&&(o[y+4]+=1))}}function d(y){s.push(y.x,y.y,y.z)}function f(y,_){let v=y*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function g(){let y=new U,_=new U,v=new U,b=new U,w=new kt,T=new kt,S=new kt;for(let M=0,E=0;M<s.length;M+=9,E+=6){y.set(s[M+0],s[M+1],s[M+2]),_.set(s[M+3],s[M+4],s[M+5]),v.set(s[M+6],s[M+7],s[M+8]),w.set(o[E+0],o[E+1]),T.set(o[E+2],o[E+3]),S.set(o[E+4],o[E+5]),b.copy(y).add(_).add(v).divideScalar(3);let R=m(b);x(w,E+0,y,R),x(T,E+2,_,R),x(S,E+4,v,R)}}function x(y,_,v,b){b<0&&y.x===1&&(o[_]=y.x-1),v.x===0&&v.z===0&&(o[_]=b/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.details)}};var sa=class r extends Rl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},ra=class r extends de{constructor(t=[new kt(0,-.5),new kt(.5,0),new kt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=se(i,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],h=1/e,u=new U,d=new kt,f=new U,g=new U,x=new U,m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let y=0;y<=e;y++){let _=n+y*h*i,v=Math.sin(_),b=Math.cos(_);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*v,u.y=t[w].y,u.z=t[w].x*b,o.push(u.x,u.y,u.z),d.x=y/e,d.y=w/(t.length-1),a.push(d.x,d.y);let T=l[3*w+0]*v,S=l[3*w+1],M=l[3*w+0]*b;c.push(T,S,M)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){let v=_+y*t.length,b=v,w=v+t.length,T=v+t.length+1,S=v+1;s.push(b,w,S),s.push(T,S,w)}this.setIndex(s),this.setAttribute("position",new oe(o,3)),this.setAttribute("uv",new oe(a,2)),this.setAttribute("normal",new oe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}};var On=class r extends de{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let y=p*d-o;for(let _=0;_<c;_++){let v=_*u-s;g.push(v,-y,0),x.push(0,0,1),m.push(_/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let _=y+c*p,v=y+c*(p+1),b=y+1+c*(p+1),w=y+1+c*p;f.push(_,v,w),f.push(v,b,w)}this.setIndex(f),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};var ws=class r extends de{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new U,d=new U,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let y=[],_=p/n,v=0;p===0&&o===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let b=0;b<=e;b++){let w=b/e;u.x=-t*Math.cos(i+w*s)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(i+w*s)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(w+v,1-_),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let _=h[p][y+1],v=h[p][y],b=h[p+1][y],w=h[p+1][y+1];(p!==0||o>0)&&f.push(_,v,w),(p!==n-1||l<Math.PI)&&f.push(v,b,w)}this.setIndex(f),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ir=class extends mn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pc,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Sn=class extends ir{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new kt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return se(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ss=class extends mn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new rt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pc,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Cl=class extends mn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Il=class extends mn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function gl(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function zg(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Bg(r){function t(i,s){return r[i]-r[s]}let e=r.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function up(r,t,e){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=e[s]*t;for(let l=0;l!==t;++l)i[o++]=r[a+l]}return i}function am(r,t,e,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(t.push(s.time),e.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(t.push(s.time),e.push(o)),s=r[i++];while(s!==void 0)}var ji=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];t:{e:{let o;n:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break e}o=e.length;break n}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ro=class extends ji{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qs,endingEnd:qs}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xs:s=t,a=2*e-n;break;case qo:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xs:o=t,l=2*n-e;break;case qo:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,_=(-1-f)*m+(1.5+f)*x+.5*g,v=f*m-f*x;for(let b=0;b!==a;++b)s[b]=p*o[h+b]+y*o[c+b]+_*o[l+b]+v*o[u+b];return s}},oa=class extends ji{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*u+o[l+d]*h;return s}},Pl=class extends ji{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},En=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=gl(e,this.TimeBufferType),this.values=gl(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:gl(t.times,Array),values:gl(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new oa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ro(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ks:e=this.InterpolantFactoryMethodDiscrete;break;case Zs:e=this.InterpolantFactoryMethodLinear;break;case Xr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ks;case this.InterpolantFactoryMethodLinear:return Zs;case this.InterpolantFactoryMethodSmooth:return Xr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&zg(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Xr,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Zs;var $i=class extends En{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Ks;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var aa=class extends En{constructor(t,e,n,i){super(t,e,n,i)}};aa.prototype.ValueTypeName="color";var Si=class extends En{constructor(t,e,n,i){super(t,e,n,i)}};Si.prototype.ValueTypeName="number";var Ll=class extends ji{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)Vt.slerpFlat(s,0,o,c-a,o,c,l);return s}},Ei=class extends En{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Ll(this.times,this.values,this.getValueSize(),t)}};Ei.prototype.ValueTypeName="quaternion";Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends En{constructor(t,e,n){super(t,e,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Ks;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends En{constructor(t,e,n,i){super(t,e,n,i)}};Ti.prototype.ValueTypeName="vector";var sr=class{constructor(t="",e=-1,n=[],i=Ic){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=oi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,i=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(Vg(n[o]).scale(i));let s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s.userData=JSON.parse(t.userData||"{}"),s}static toJSON(t){let e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let s=0,o=n.length;s!==o;++s)e.push(En.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(t,e,n,i){let s=e.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let h=Bg(l);l=up(l,1,h),c=up(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new Si(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){let c=t[a],h=c.name.match(s);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],e,n));return o}static parseAnimation(t,e){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,g,x){if(f.length!==0){let m=[],p=[];am(f,m,p,g),m.length!==0&&x.push(new u(d,m,p))}},i=[],s=t.name||"default",o=t.fps||30,a=t.blendMode,l=t.length||-1,c=t.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)f[d[g].morphTargets[x]]=-1;for(let x in f){let m=[],p=[];for(let y=0;y!==d[g].morphTargets.length;++y){let _=d[g];m.push(_.time),p.push(_.morphTarget===x?1:0)}i.push(new Si(".morphTargetInfluence["+x+"]",m,p))}l=f.length*o}else{let f=".bones["+e[u].name+"]";n(Ti,f+".position",d,"pos",i),n(Ei,f+".quaternion",d,"rot",i),n(Ti,f+".scale",d,"scl",i)}}return i.length===0?null:new this(s,l,i,a)}resetDuration(){let t=this.tracks,e=0;for(let n=0,i=t.length;n!==i;++n){let s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function Hg(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Si;case"vector":case"vector2":case"vector3":case"vector4":return Ti;case"color":return aa;case"quaternion":return Ei;case"bool":case"boolean":return $i;case"string":return Ji}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Vg(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=Hg(r.type);if(r.times===void 0){let e=[],n=[];am(r.keys,e,n,"value"),r.times=e,r.values=n}return t.parse!==void 0?t.parse(r):new t(r.name,r.times,r.values,r.interpolation)}var vi={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(this.files[r]=t)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},Dl=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},lm=new Dl,Ai=class{constructor(t){this.manager=t!==void 0?t:lm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ai.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wi={},gu=class extends Error{constructor(t,e){super(t),this.response=e}},oo=class extends Ai{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=vi.get(`file:${t}`);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(Wi[t]!==void 0){Wi[t].push({onLoad:e,onProgress:n,onError:i});return}Wi[t]=[],Wi[t].push({onLoad:e,onProgress:n,onError:i});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Wi[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,x=0,m=new ReadableStream({start(p){y();function y(){u.read().then(({done:_,value:v})=>{if(_)p.close();else{x+=v.byteLength;let b=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let w=0,T=h.length;w<T;w++){let S=h[w];S.onProgress&&S.onProgress(b)}p.enqueue(v),y()}},_=>{p.error(_)})}}});return new Response(m)}else throw new gu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{vi.add(`file:${t}`,c);let h=Wi[t];delete Wi[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Wi[t];if(h===void 0)throw this.manager.itemError(t),c;delete Wi[t];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var qr=new WeakMap,Ul=class extends Ai{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=vi.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let u=qr.get(o);u===void 0&&(u=[],qr.set(o,u)),u.push({onLoad:e,onError:i})}return o}let a=jr("img");function l(){h(),e&&e(this);let u=qr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}qr.delete(this),s.manager.itemEnd(t)}function c(u){h(),i&&i(u),vi.remove(`image:${t}`);let d=qr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}qr.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),vi.add(`image:${t}`,a),s.manager.itemStart(t),a.src=t,a}};var Qi=class extends Ai{constructor(t){super(t)}load(t,e,n,i){let s=new Ye,o=new Ul(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}},rr=class extends Ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},la=class extends rr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},cu=new ht,fp=new U,dp=new U,ca=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new io,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;fp.setFromMatrixPosition(t.matrixWorld),e.position.copy(fp),dp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(dp),e.updateMatrixWorld(),cu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(cu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},xu=class extends ca{constructor(){super(new We(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=js*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||i!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=i,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},ha=class extends rr{constructor(t,e,n=0,i=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new xu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},pp=new ht,Vo=new U,hu=new U,yu=class extends ca{constructor(){super(new We(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new kt(4,2),this._viewportCount=6,this._viewports=[new ue(2,1,1,1),new ue(0,1,1,1),new ue(3,1,1,1),new ue(1,1,1,1),new ue(3,0,1,1),new ue(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Vo.setFromMatrixPosition(t.matrixWorld),n.position.copy(Vo),hu.copy(n.position),hu.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(hu),n.updateMatrixWorld(),i.makeTranslation(-Vo.x,-Vo.y,-Vo.z),pp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pp,n.coordinateSystem,n.reversedDepth)}},or=class extends rr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new yu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ar=class extends Js{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},_u=class extends ca{constructor(){super(new ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lr=class extends rr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new _u}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ts=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},ua=class extends de{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var uu=new WeakMap,fa=class extends Ai{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=vi.get(`image-bitmap:${t}`);if(o!==void 0){if(s.manager.itemStart(t),o.then){o.then(c=>{if(uu.has(o)===!0)i&&i(uu.get(o)),s.manager.itemError(t),s.manager.itemEnd(t);else return e&&e(c),s.manager.itemEnd(t),c});return}return setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return vi.add(`image-bitmap:${t}`,c),e&&e(c),s.manager.itemEnd(t),c}).catch(function(c){i&&i(c),uu.set(l,c),vi.remove(`image-bitmap:${t}`),s.manager.itemError(t),s.manager.itemEnd(t)});vi.add(`image-bitmap:${t}`,l),s.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Nl=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Fl=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,s,o;switch(e){case"quaternion":i=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,i=this.valueSize,s=t*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[s+a]=n[a];o=e}else{o+=e;let a=e/o;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,i=t*e+e,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-s,e)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){a.setValue(n,i);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let s=n,o=i;s!==o;++s)e[s]=e[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,s){if(i>=.5)for(let o=0;o!==s;++o)t[e+o]=t[n+o]}_slerp(t,e,n,i){Vt.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,s){let o=this._workIndex*s;Vt.multiplyQuaternionsFlat(t,o,t,e,t,n),Vt.slerpFlat(t,e,t,e,t,o,i)}_lerp(t,e,n,i,s){let o=1-i;for(let a=0;a!==s;++a){let l=e+a;t[l]=t[l]*o+t[n+a]*i}}_lerpAdditive(t,e,n,i,s){for(let o=0;o!==s;++o){let a=e+o;t[a]=t[a]+t[n+o]*i}}},Bu="\\[\\]\\.:\\/",Gg=new RegExp("["+Bu+"]","g"),Hu="[^"+Bu+"]",Wg="[^"+Bu.replace("\\.","")+"]",qg=/((?:WC+[\/:])*)/.source.replace("WC",Hu),Xg=/(WCOD+)?/.source.replace("WCOD",Wg),Yg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hu),Kg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hu),Zg=new RegExp("^"+qg+Xg+Yg+Kg+"$"),jg=["material","materials","bones","map"],vu=class{constructor(t,e,n){let i=n||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Me=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gg,"")}static parseTrackName(t){let e=Zg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);jg.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=vu;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kl=class{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;let s=e.tracks,o=s.length,a=new Array(o),l={endingStart:qs,endingEnd:qs};for(let c=0;c!==o;++c){let h=s[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=qp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){let i=this._clip.duration,s=t._clip.duration,o=s/i,a=i/s;t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let i=this._mixer,s=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=s,l[1]=s+n,c[0]=t/o,c[1]=e/o,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}let s=this._startTime;if(s!==null){let l=(t-s)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);let o=this._updateTime(e),a=this._updateWeight(t);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Yp:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case Ic:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,i=this.time+t,s=this._loopCount,o=n===Xp;if(t===0)return s===-1?i:o&&(s&1)===1?e-i:i;if(n===Cc){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(s===-1&&(t>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=e||i<0){let a=Math.floor(i/e);i-=e*a,s+=Math.abs(a);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(s&1)===1)return e-i}return i}_setEndings(t,e,n){let i=this._interpolantSettings;n?(i.endingStart=Xs,i.endingEnd=Xs):(t?i.endingStart=this.zeroSlopeAtStart?Xs:qs:i.endingStart=qo,e?i.endingEnd=this.zeroSlopeAtEnd?Xs:qs:i.endingEnd=qo)}_scheduleFading(t,e,n){let i=this._mixer,s=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=s,l[0]=e,a[1]=s+t,l[1]=n,this}},$g=new Float32Array(1),da=class extends Mi{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){let n=t._localRoot||this._root,i=t._clip.tracks,s=i.length,o=t._propertyBindings,a=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==s;++u){let d=i[u],f=d.name,g=h[f];if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,f));continue}let x=e&&e._propertyBindings[u].binding.parsedPath;g=new Fl(Me.create(n,f,x),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,f),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,i=t._clip.uuid,s=this._actionsByClip[i];this._bindAction(t,s&&s.knownActions[0]),this._addInactiveAction(t,i,n)}let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let s=e[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let s=e[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let i=this._actions,s=this._actionsByClip,o=s[e];if(o===void 0)o={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,s[e]=o;else{let a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=i.length,i.push(t),o.actionByRoot[n]=t}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;let s=t._clip.uuid,o=this._actionsByClip,a=o[s],l=a.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;let u=a.actionByRoot,d=(t._localRoot||this._root).uuid;delete u[d],l.length===0&&delete o[s],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){let s=e[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_addInactiveBinding(t,e,n){let i=this._bindingsByRootAndName,s=this._bindings,o=i[e];o===void 0&&(o={},i[e]=o),o[n]=t,t._cacheIndex=s.length,s.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,i=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[i],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete a[s],Object.keys(a).length===0&&delete o[i]}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,s=e[i];t._cacheIndex=i,e[i]=t,s._cacheIndex=n,e[n]=s}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new oa(new Float32Array(2),new Float32Array(2),1,$g),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,s=e[i];t.__cacheIndex=i,e[i]=t,s.__cacheIndex=n,e[n]=s}clipAction(t,e,n){let i=e||this._root,s=i.uuid,o=typeof t=="string"?sr.findByName(i,t):t,a=o!==null?o.uuid:t,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Ic),l!==void 0){let u=l.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new kl(this,o,e,n);return this._bindAction(h,c),this._addInactiveAction(h,a,s),h}existingAction(t,e){let n=e||this._root,i=n.uuid,s=typeof t=="string"?sr.findByName(n,t):t,o=s?s.uuid:t,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,i=this.time+=t,s=Math.sign(t),o=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,s,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){let o=s.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,s=i[e];if(s!==void 0)for(let o in s){let a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var xs=new U,xl=new ht,fu=new ht,pa=class extends so{constructor(t){let e=cm(t),n=new de,i=[],s=[];for(let c=0;c<e.length;c++){let h=e[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),s.push(0,0,0),s.push(0,0,0))}n.setAttribute("position",new oe(i,3)),n.setAttribute("color",new oe(s,3));let o=new tr({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,o),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1;let a=new rt(255),l=new rt(65280);this.setColors(a,l)}updateMatrixWorld(t){let e=this.bones,n=this.geometry,i=n.getAttribute("position");fu.copy(this.root.matrixWorld).invert();for(let s=0,o=0;s<e.length;s++){let a=e[s];a.parent&&a.parent.isBone&&(xl.multiplyMatrices(fu,a.matrixWorld),xs.setFromMatrixPosition(xl),i.setXYZ(o,xs.x,xs.y,xs.z),xl.multiplyMatrices(fu,a.parent.matrixWorld),xs.setFromMatrixPosition(xl),i.setXYZ(o+1,xs.x,xs.y,xs.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}setColors(t,e){let i=this.geometry.getAttribute("color");for(let s=0;s<i.count;s+=2)i.setXYZ(s,t.r,t.g,t.b),i.setXYZ(s+1,e.r,e.g,e.b);return i.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};function cm(r){let t=[];r.isBone===!0&&t.push(r);for(let e=0;e<r.children.length;e++)t.push(...cm(r.children[e]));return t}function Vu(r,t,e,n){let i=Jg(n);switch(e){case Pu:return r*t;case uo:return r*t/i.components*i.byteLength;case Jl:return r*t/i.components*i.byteLength;case Du:return r*t*2/i.components*i.byteLength;case Ql:return r*t*2/i.components*i.byteLength;case Lu:return r*t*3/i.components*i.byteLength;case gn:return r*t*4/i.components*i.byteLength;case tc:return r*t*4/i.components*i.byteLength;case ga:case xa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ya:case _a:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case nc:case sc:return Math.max(r,16)*Math.max(t,8)/4;case ec:case ic:return Math.max(r,8)*Math.max(t,8)/2;case rc:case oc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ac:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case lc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case cc:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case hc:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case uc:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case fc:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case dc:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case pc:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case mc:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case gc:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case xc:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case yc:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case _c:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case vc:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Mc:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case bc:case wc:case Sc:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Ec:case Tc:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Ac:case Rc:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Jg(r){switch(r){case ui:case Au:return{byteLength:1,components:1};case lo:case Ru:case fi:return{byteLength:2,components:1};case jl:case $l:return{byteLength:2,components:4};case Ts:case Zl:case Tn:return{byteLength:4,components:1};case Cu:case Iu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Dm(){let r=null,t=!1,e=null,n=null;function i(s,o){e(s,o),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function tx(r){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=r.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(r.bindBuffer(c,a),u.length===0)r.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var ex=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nx=`#ifdef USE_ALPHAHASH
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
#endif`,ix=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ox=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ax=`#ifdef USE_AOMAP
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
#endif`,lx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cx=`#ifdef USE_BATCHING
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
#endif`,hx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ux=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,px=`#ifdef USE_IRIDESCENCE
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
#endif`,mx=`#ifdef USE_BUMPMAP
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
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_x=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Sx=`#define PI 3.141592653589793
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
} // validated`,Ex=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Tx=`vec3 transformedNormal = objectNormal;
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
#endif`,Ax=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ix=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Px="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dx=`#ifdef USE_ENVMAP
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
#endif`,Ux=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nx=`#ifdef USE_ENVMAP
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
#endif`,Fx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kx=`#ifdef USE_ENVMAP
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
#endif`,Ox=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vx=`#ifdef USE_GRADIENTMAP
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
}`,Gx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xx=`uniform bool receiveShadow;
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
#endif`,Yx=`#ifdef USE_ENVMAP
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
#endif`,Kx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jx=`PhysicalMaterial material;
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
#endif`,Qx=`struct PhysicalMaterial {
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
}`,ty=`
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
#endif`,ey=`#if defined( RE_IndirectDiffuse )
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
#endif`,ny=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ry=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ay=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ly=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hy=`#if defined( USE_POINTS_UV )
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
#endif`,uy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,py=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,my=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gy=`#ifdef USE_MORPHTARGETS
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
#endif`,xy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_y=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,My=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,by=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wy=`#ifdef USE_NORMALMAP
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
#endif`,Sy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ey=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ty=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ay=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ry=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Iy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Py=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ly=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Uy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ny=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ky=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Oy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zy=`float getShadowMask() {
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
}`,By=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hy=`#ifdef USE_SKINNING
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
#endif`,Vy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gy=`#ifdef USE_SKINNING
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
#endif`,Wy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ky=`#ifdef USE_TRANSMISSION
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
#endif`,Zy=`#ifdef USE_TRANSMISSION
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
#endif`,jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,t_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,e_=`uniform sampler2D t2D;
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
}`,n_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,s_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o_=`#include <common>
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
}`,a_=`#if DEPTH_PACKING == 3200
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
}`,l_=`#define DISTANCE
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
}`,c_=`#define DISTANCE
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
}`,h_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f_=`uniform float scale;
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
}`,d_=`uniform vec3 diffuse;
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
}`,p_=`#include <common>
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
}`,m_=`uniform vec3 diffuse;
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
}`,g_=`#define LAMBERT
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
}`,x_=`#define LAMBERT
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
}`,y_=`#define MATCAP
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
}`,__=`#define MATCAP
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
}`,v_=`#define NORMAL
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
}`,M_=`#define NORMAL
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
}`,b_=`#define PHONG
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
}`,w_=`#define PHONG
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
}`,S_=`#define STANDARD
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
}`,E_=`#define STANDARD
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
}`,T_=`#define TOON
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
}`,A_=`#define TOON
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
}`,R_=`uniform float size;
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
}`,C_=`uniform vec3 diffuse;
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
}`,I_=`#include <common>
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
}`,P_=`uniform vec3 color;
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
}`,L_=`uniform float rotation;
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
}`,D_=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:ex,alphahash_pars_fragment:nx,alphamap_fragment:ix,alphamap_pars_fragment:sx,alphatest_fragment:rx,alphatest_pars_fragment:ox,aomap_fragment:ax,aomap_pars_fragment:lx,batching_pars_vertex:cx,batching_vertex:hx,begin_vertex:ux,beginnormal_vertex:fx,bsdfs:dx,iridescence_fragment:px,bumpmap_pars_fragment:mx,clipping_planes_fragment:gx,clipping_planes_pars_fragment:xx,clipping_planes_pars_vertex:yx,clipping_planes_vertex:_x,color_fragment:vx,color_pars_fragment:Mx,color_pars_vertex:bx,color_vertex:wx,common:Sx,cube_uv_reflection_fragment:Ex,defaultnormal_vertex:Tx,displacementmap_pars_vertex:Ax,displacementmap_vertex:Rx,emissivemap_fragment:Cx,emissivemap_pars_fragment:Ix,colorspace_fragment:Px,colorspace_pars_fragment:Lx,envmap_fragment:Dx,envmap_common_pars_fragment:Ux,envmap_pars_fragment:Nx,envmap_pars_vertex:Fx,envmap_physical_pars_fragment:Yx,envmap_vertex:kx,fog_vertex:Ox,fog_pars_vertex:zx,fog_fragment:Bx,fog_pars_fragment:Hx,gradientmap_pars_fragment:Vx,lightmap_pars_fragment:Gx,lights_lambert_fragment:Wx,lights_lambert_pars_fragment:qx,lights_pars_begin:Xx,lights_toon_fragment:Kx,lights_toon_pars_fragment:Zx,lights_phong_fragment:jx,lights_phong_pars_fragment:$x,lights_physical_fragment:Jx,lights_physical_pars_fragment:Qx,lights_fragment_begin:ty,lights_fragment_maps:ey,lights_fragment_end:ny,logdepthbuf_fragment:iy,logdepthbuf_pars_fragment:sy,logdepthbuf_pars_vertex:ry,logdepthbuf_vertex:oy,map_fragment:ay,map_pars_fragment:ly,map_particle_fragment:cy,map_particle_pars_fragment:hy,metalnessmap_fragment:uy,metalnessmap_pars_fragment:fy,morphinstance_vertex:dy,morphcolor_vertex:py,morphnormal_vertex:my,morphtarget_pars_vertex:gy,morphtarget_vertex:xy,normal_fragment_begin:yy,normal_fragment_maps:_y,normal_pars_fragment:vy,normal_pars_vertex:My,normal_vertex:by,normalmap_pars_fragment:wy,clearcoat_normal_fragment_begin:Sy,clearcoat_normal_fragment_maps:Ey,clearcoat_pars_fragment:Ty,iridescence_pars_fragment:Ay,opaque_fragment:Ry,packing:Cy,premultiplied_alpha_fragment:Iy,project_vertex:Py,dithering_fragment:Ly,dithering_pars_fragment:Dy,roughnessmap_fragment:Uy,roughnessmap_pars_fragment:Ny,shadowmap_pars_fragment:Fy,shadowmap_pars_vertex:ky,shadowmap_vertex:Oy,shadowmask_pars_fragment:zy,skinbase_vertex:By,skinning_pars_vertex:Hy,skinning_vertex:Vy,skinnormal_vertex:Gy,specularmap_fragment:Wy,specularmap_pars_fragment:qy,tonemapping_fragment:Xy,tonemapping_pars_fragment:Yy,transmission_fragment:Ky,transmission_pars_fragment:Zy,uv_pars_fragment:jy,uv_pars_vertex:$y,uv_vertex:Jy,worldpos_vertex:Qy,background_vert:t_,background_frag:e_,backgroundCube_vert:n_,backgroundCube_frag:i_,cube_vert:s_,cube_frag:r_,depth_vert:o_,depth_frag:a_,distanceRGBA_vert:l_,distanceRGBA_frag:c_,equirect_vert:h_,equirect_frag:u_,linedashed_vert:f_,linedashed_frag:d_,meshbasic_vert:p_,meshbasic_frag:m_,meshlambert_vert:g_,meshlambert_frag:x_,meshmatcap_vert:y_,meshmatcap_frag:__,meshnormal_vert:v_,meshnormal_frag:M_,meshphong_vert:b_,meshphong_frag:w_,meshphysical_vert:S_,meshphysical_frag:E_,meshtoon_vert:T_,meshtoon_frag:A_,points_vert:R_,points_frag:C_,shadow_vert:I_,shadow_frag:P_,sprite_vert:L_,sprite_frag:D_},ft={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},Ci={basic:{uniforms:hn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:hn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new rt(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:hn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:hn([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:hn([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new rt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:hn([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:hn([ft.points,ft.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:hn([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:hn([ft.common,ft.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:hn([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:hn([ft.sprite,ft.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:hn([ft.common,ft.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:hn([ft.lights,ft.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};Ci.physical={uniforms:hn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var Lc={r:0,b:0,g:0},pr=new wn,U_=new ht;function N_(r,t,e,n,i,s,o){let a=new rt(0),l=s===!0?0:1,c,h,u=null,d=0,f=null;function g(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?e:t).get(v)),v}function x(_){let v=!1,b=g(_);b===null?p(a,l):b&&b.isColor&&(p(b,1),v=!0);let w=r.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(_,v){let b=g(v);b&&(b.isCubeTexture||b.mapping===ma)?(h===void 0&&(h=new he(new vs(1,1,1),new we({name:"BackgroundCubeMaterial",uniforms:fr(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,T,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),pr.copy(v.backgroundRotation),pr.x*=-1,pr.y*=-1,pr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(pr.y*=-1,pr.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(U_.makeRotationFromEuler(pr)),h.material.toneMapped=ce.getTransfer(b.colorSpace)!==ye,(u!==b||d!==b.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,f=r.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new he(new On(2,2),new we({name:"BackgroundMaterial",uniforms:fr(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ce.getTransfer(b.colorSpace)!==ye,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,f=r.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,v){_.getRGB(Lc,zu(r)),n.buffers.color.setClear(Lc.r,Lc.g,Lc.b,v,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:x,addToRenderList:m,dispose:y}}function F_(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,o=!1;function a(E,R,L,C,N){let F=!1,P=u(C,L,R);s!==P&&(s=P,c(s.object)),F=f(E,C,L,N),F&&g(E,C,L,N),N!==null&&t.update(N,r.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,v(E,R,L,C),N!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return r.createVertexArray()}function c(E){return r.bindVertexArray(E)}function h(E){return r.deleteVertexArray(E)}function u(E,R,L){let C=L.wireframe===!0,N=n[E.id];N===void 0&&(N={},n[E.id]=N);let F=N[R.id];F===void 0&&(F={},N[R.id]=F);let P=F[C];return P===void 0&&(P=d(l()),F[C]=P),P}function d(E){let R=[],L=[],C=[];for(let N=0;N<e;N++)R[N]=0,L[N]=0,C[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:C,object:E,attributes:{},index:null}}function f(E,R,L,C){let N=s.attributes,F=R.attributes,P=0,z=L.getAttributes();for(let O in z)if(z[O].location>=0){let $=N[O],it=F[O];if(it===void 0&&(O==="instanceMatrix"&&E.instanceMatrix&&(it=E.instanceMatrix),O==="instanceColor"&&E.instanceColor&&(it=E.instanceColor)),$===void 0||$.attribute!==it||it&&$.data!==it.data)return!0;P++}return s.attributesNum!==P||s.index!==C}function g(E,R,L,C){let N={},F=R.attributes,P=0,z=L.getAttributes();for(let O in z)if(z[O].location>=0){let $=F[O];$===void 0&&(O==="instanceMatrix"&&E.instanceMatrix&&($=E.instanceMatrix),O==="instanceColor"&&E.instanceColor&&($=E.instanceColor));let it={};it.attribute=$,$&&$.data&&(it.data=$.data),N[O]=it,P++}s.attributes=N,s.attributesNum=P,s.index=C}function x(){let E=s.newAttributes;for(let R=0,L=E.length;R<L;R++)E[R]=0}function m(E){p(E,0)}function p(E,R){let L=s.newAttributes,C=s.enabledAttributes,N=s.attributeDivisors;L[E]=1,C[E]===0&&(r.enableVertexAttribArray(E),C[E]=1),N[E]!==R&&(r.vertexAttribDivisor(E,R),N[E]=R)}function y(){let E=s.newAttributes,R=s.enabledAttributes;for(let L=0,C=R.length;L<C;L++)R[L]!==E[L]&&(r.disableVertexAttribArray(L),R[L]=0)}function _(E,R,L,C,N,F,P){P===!0?r.vertexAttribIPointer(E,R,L,N,F):r.vertexAttribPointer(E,R,L,C,N,F)}function v(E,R,L,C){x();let N=C.attributes,F=L.getAttributes(),P=R.defaultAttributeValues;for(let z in F){let O=F[z];if(O.location>=0){let W=N[z];if(W===void 0&&(z==="instanceMatrix"&&E.instanceMatrix&&(W=E.instanceMatrix),z==="instanceColor"&&E.instanceColor&&(W=E.instanceColor)),W!==void 0){let $=W.normalized,it=W.itemSize,At=t.get(W);if(At===void 0)continue;let Ht=At.buffer,Jt=At.type,Ut=At.bytesPerElement,q=Jt===r.INT||Jt===r.UNSIGNED_INT||W.gpuType===Zl;if(W.isInterleavedBufferAttribute){let J=W.data,xt=J.stride,Ot=W.offset;if(J.isInstancedInterleavedBuffer){for(let Pt=0;Pt<O.locationSize;Pt++)p(O.location+Pt,J.meshPerAttribute);E.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Pt=0;Pt<O.locationSize;Pt++)m(O.location+Pt);r.bindBuffer(r.ARRAY_BUFFER,Ht);for(let Pt=0;Pt<O.locationSize;Pt++)_(O.location+Pt,it/O.locationSize,Jt,$,xt*Ut,(Ot+it/O.locationSize*Pt)*Ut,q)}else{if(W.isInstancedBufferAttribute){for(let J=0;J<O.locationSize;J++)p(O.location+J,W.meshPerAttribute);E.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let J=0;J<O.locationSize;J++)m(O.location+J);r.bindBuffer(r.ARRAY_BUFFER,Ht);for(let J=0;J<O.locationSize;J++)_(O.location+J,it/O.locationSize,Jt,$,it*Ut,it/O.locationSize*J*Ut,q)}}else if(P!==void 0){let $=P[z];if($!==void 0)switch($.length){case 2:r.vertexAttrib2fv(O.location,$);break;case 3:r.vertexAttrib3fv(O.location,$);break;case 4:r.vertexAttrib4fv(O.location,$);break;default:r.vertexAttrib1fv(O.location,$)}}}}y()}function b(){S();for(let E in n){let R=n[E];for(let L in R){let C=R[L];for(let N in C)h(C[N].object),delete C[N];delete R[L]}delete n[E]}}function w(E){if(n[E.id]===void 0)return;let R=n[E.id];for(let L in R){let C=R[L];for(let N in C)h(C[N].object),delete C[N];delete R[L]}delete n[E.id]}function T(E){for(let R in n){let L=n[R];if(L[E.id]===void 0)continue;let C=L[E.id];for(let N in C)h(C[N].object),delete C[N];delete L[E.id]}}function S(){M(),o=!0,s!==i&&(s=i,c(s.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:S,resetDefaultState:M,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function k_(r,t,e){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function O_(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==gn&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let S=T===fi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==ui&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Tn&&!S)}function l(T){if(T==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),_=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,w=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:b,maxSamples:w}}function z_(r){let t=this,e=null,n=0,i=!1,s=!1,o=new yi,a=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):c();else{let y=s?0:n,_=y*4,v=p.clippingState||null;l.value=v,v=h(g,d,_,f);for(let b=0;b!==_;++b)v[b]=e[b];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,v=f;_!==x;++_,v+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function B_(r){let t=new WeakMap;function e(o,a){return a===Xl?o.mapping=cr:a===Yl&&(o.mapping=hr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Xl||a===Yl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new El(l.height);return c.fromEquirectangularTexture(r,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var mo=4,hm=[.125,.215,.35,.446,.526,.582],xr=20,Gu=new ar,um=new rt,Wu=null,qu=0,Xu=0,Yu=!1,gr=(1+Math.sqrt(5))/2,po=1/gr,fm=[new U(-gr,po,0),new U(gr,po,0),new U(-po,0,gr),new U(po,0,gr),new U(0,gr,-po),new U(0,gr,po),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],H_=new U,Nc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,s={}){let{size:o=256,position:a=H_}=s;Wu=this._renderer.getRenderTarget(),qu=this._renderer.getActiveCubeFace(),Xu=this._renderer.getActiveMipmapLevel(),Yu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Wu,qu,Xu),this._renderer.xr.enabled=Yu,t.scissorTest=!1,Dc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===cr||t.mapping===hr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Wu=this._renderer.getRenderTarget(),qu=this._renderer.getActiveCubeFace(),Xu=this._renderer.getActiveMipmapLevel(),Yu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Xe,minFilter:Xe,generateMipmaps:!1,type:fi,format:gn,colorSpace:rn,depthBuffer:!1},i=dm(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dm(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=V_(s)),this._blurMaterial=G_(s,t,e)}return i}_compileMaterial(t){let e=new he(this._lodPlanes[0],t);this._renderer.compile(e,Gu)}_sceneToCubeUV(t,e,n,i,s){let l=new We(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(um),u.toneMapping=ns,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let x=new Ke({name:"PMREM.Background",side:Ve,depthWrite:!1,depthTest:!1}),m=new he(new vs,x),p=!1,y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,p=!0):(x.color.copy(um),p=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[_],s.y,s.z)):v===1?(l.up.set(0,0,c[_]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[_],s.z)):(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[_]));let b=this._cubeSize;Dc(i,v*b,_>2?b:0,b,b),u.setRenderTarget(i),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=y}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===cr||t.mapping===hr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=mm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pm());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new he(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;Dc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Gu)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=fm[(i-s-1)%fm.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",s),this._halfBlur(o,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new he(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*xr-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):xr;m>xr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xr}`);let p=[],y=0;for(let T=0;T<xr;++T){let S=T/x,M=Math.exp(-S*S/2);p.push(M),T===0?y+=M:T<m&&(y+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;let v=this._sizeLods[i],b=3*v*(i>_-mo?i-_+mo:0),w=4*(this._cubeSize-v);Dc(e,b,w,3*v,2*v),l.setRenderTarget(e),l.render(u,Gu)}};function V_(r){let t=[],e=[],n=[],i=r,s=r-mo+1+hm.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>r-mo?l=hm[o-r+mo-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*f),_=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let w=0;w<f;w++){let T=w%3*2/3-1,S=w>2?0:-1,M=[T,S,0,T+2/3,S,0,T+2/3,S+1,0,T,S,0,T+2/3,S+1,0,T,S+1,0];y.set(M,x*g*w),_.set(d,m*g*w);let E=[w,w,w,w,w,w];v.set(E,p*g*w)}let b=new de;b.setAttribute("position",new Ct(y,x)),b.setAttribute("uv",new Ct(_,m)),b.setAttribute("faceIndex",new Ct(v,p)),t.push(b),i>mo&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function dm(r,t,e){let n=new Mn(r,t,e);return n.texture.mapping=ma,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Dc(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function G_(r,t,e){let n=new Float32Array(xr),i=new U(0,1,0);return new we({name:"SphericalGaussianBlur",defines:{n:xr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:sf(),fragmentShader:`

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
		`,blending:es,depthTest:!1,depthWrite:!1})}function pm(){return new we({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sf(),fragmentShader:`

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
		`,blending:es,depthTest:!1,depthWrite:!1})}function mm(){return new we({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function sf(){return`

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
	`}function W_(r){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Xl||l===Yl,h=l===cr||l===hr;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Nc(r)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Nc(r)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function q_(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&$r("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function X_(r,t,e,n){let i={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];let f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],r.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let _=0,v=y.length;_<v;_+=3){let b=y[_+0],w=y[_+1],T=y[_+2];d.push(b,w,w,T,T,b)}}else if(g!==void 0){let y=g.array;x=g.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let b=_+0,w=_+1,T=_+2;d.push(b,w,w,T,T,b)}}else return;let m=new(Ou(d)?Jo:$o)(d,1);m.version=x;let p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Y_(r,t,e){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*o),e.update(f,n,1)}function c(d,f,g){g!==0&&(r.drawElementsInstanced(n,f,s,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*x[y];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function K_(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Z_(r,t,e){let n=new WeakMap,i=new ue;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let M=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let w=new Float32Array(v*b*4*u),T=new Ko(w,v,b,u);T.type=Tn,T.needsUpdate=!0;let S=_*4;for(let E=0;E<u;E++){let R=m[E],L=p[E],C=y[E],N=v*b*4*E;for(let F=0;F<R.count;F++){let P=F*S;f===!0&&(i.fromBufferAttribute(R,F),w[N+P+0]=i.x,w[N+P+1]=i.y,w[N+P+2]=i.z,w[N+P+3]=0),g===!0&&(i.fromBufferAttribute(L,F),w[N+P+4]=i.x,w[N+P+5]=i.y,w[N+P+6]=i.z,w[N+P+7]=0),x===!0&&(i.fromBufferAttribute(C,F),w[N+P+8]=i.x,w[N+P+9]=i.y,w[N+P+10]=i.z,w[N+P+11]=C.itemSize===4?i.w:1)}}d={count:u,texture:T,size:new kt(v,b)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function j_(r,t,e,n){let i=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var Um=new Ye,gm=new na(1,1),Nm=new Ko,Fm=new wl,km=new Qo,xm=[],ym=[],_m=new Float32Array(16),vm=new Float32Array(9),Mm=new Float32Array(4);function xo(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=xm[i];if(s===void 0&&(s=new Float32Array(i),xm[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Ze(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function je(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function kc(r,t){let e=ym[t];e===void 0&&(e=new Int32Array(t),ym[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function $_(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function J_(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;r.uniform2fv(this.addr,t),je(e,t)}}function Q_(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;r.uniform3fv(this.addr,t),je(e,t)}}function tv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;r.uniform4fv(this.addr,t),je(e,t)}}function ev(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ze(e,n))return;Mm.set(n),r.uniformMatrix2fv(this.addr,!1,Mm),je(e,n)}}function nv(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ze(e,n))return;vm.set(n),r.uniformMatrix3fv(this.addr,!1,vm),je(e,n)}}function iv(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ze(e,n))return;_m.set(n),r.uniformMatrix4fv(this.addr,!1,_m),je(e,n)}}function sv(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function rv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;r.uniform2iv(this.addr,t),je(e,t)}}function ov(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;r.uniform3iv(this.addr,t),je(e,t)}}function av(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;r.uniform4iv(this.addr,t),je(e,t)}}function lv(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function cv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;r.uniform2uiv(this.addr,t),je(e,t)}}function hv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;r.uniform3uiv(this.addr,t),je(e,t)}}function uv(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;r.uniform4uiv(this.addr,t),je(e,t)}}function fv(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(gm.compareFunction=Nu,s=gm):s=Um,e.setTexture2D(t||s,i)}function dv(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Fm,i)}function pv(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||km,i)}function mv(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Nm,i)}function gv(r){switch(r){case 5126:return $_;case 35664:return J_;case 35665:return Q_;case 35666:return tv;case 35674:return ev;case 35675:return nv;case 35676:return iv;case 5124:case 35670:return sv;case 35667:case 35671:return rv;case 35668:case 35672:return ov;case 35669:case 35673:return av;case 5125:return lv;case 36294:return cv;case 36295:return hv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return fv;case 35679:case 36299:case 36307:return dv;case 35680:case 36300:case 36308:case 36293:return pv;case 36289:case 36303:case 36311:case 36292:return mv}}function xv(r,t){r.uniform1fv(this.addr,t)}function yv(r,t){let e=xo(t,this.size,2);r.uniform2fv(this.addr,e)}function _v(r,t){let e=xo(t,this.size,3);r.uniform3fv(this.addr,e)}function vv(r,t){let e=xo(t,this.size,4);r.uniform4fv(this.addr,e)}function Mv(r,t){let e=xo(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function bv(r,t){let e=xo(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function wv(r,t){let e=xo(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Sv(r,t){r.uniform1iv(this.addr,t)}function Ev(r,t){r.uniform2iv(this.addr,t)}function Tv(r,t){r.uniform3iv(this.addr,t)}function Av(r,t){r.uniform4iv(this.addr,t)}function Rv(r,t){r.uniform1uiv(this.addr,t)}function Cv(r,t){r.uniform2uiv(this.addr,t)}function Iv(r,t){r.uniform3uiv(this.addr,t)}function Pv(r,t){r.uniform4uiv(this.addr,t)}function Lv(r,t,e){let n=this.cache,i=t.length,s=kc(e,i);Ze(n,s)||(r.uniform1iv(this.addr,s),je(n,s));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Um,s[o])}function Dv(r,t,e){let n=this.cache,i=t.length,s=kc(e,i);Ze(n,s)||(r.uniform1iv(this.addr,s),je(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Fm,s[o])}function Uv(r,t,e){let n=this.cache,i=t.length,s=kc(e,i);Ze(n,s)||(r.uniform1iv(this.addr,s),je(n,s));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||km,s[o])}function Nv(r,t,e){let n=this.cache,i=t.length,s=kc(e,i);Ze(n,s)||(r.uniform1iv(this.addr,s),je(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Nm,s[o])}function Fv(r){switch(r){case 5126:return xv;case 35664:return yv;case 35665:return _v;case 35666:return vv;case 35674:return Mv;case 35675:return bv;case 35676:return wv;case 5124:case 35670:return Sv;case 35667:case 35671:return Ev;case 35668:case 35672:return Tv;case 35669:case 35673:return Av;case 5125:return Rv;case 36294:return Cv;case 36295:return Iv;case 36296:return Pv;case 35678:case 36198:case 36298:case 36306:case 35682:return Lv;case 35679:case 36299:case 36307:return Dv;case 35680:case 36300:case 36308:case 36293:return Uv;case 36289:case 36303:case 36311:case 36292:return Nv}}var Zu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=gv(e.type)}},ju=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fv(e.type)}},$u=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},Ku=/(\w+)(\])?(\[|\.)?/g;function bm(r,t){r.seq.push(t),r.map[t.id]=t}function kv(r,t,e){let n=r.name,i=n.length;for(Ku.lastIndex=0;;){let s=Ku.exec(n),o=Ku.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){bm(e,c===void 0?new Zu(a,r,t):new ju(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new $u(a),bm(e,u)),e=u}}}var go=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),o=t.getUniformLocation(e,s.name);kv(s,o,this)}}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function wm(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var Ov=37297,zv=0;function Bv(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Sm=new Qt;function Hv(r){ce._getMatrix(Sm,ce.workingColorSpace,r);let t=`mat3( ${Sm.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(r)){case Xo:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Em(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Bv(r.getShaderSource(t),a)}else return s}function Vv(r,t){let e=Hv(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Gv(r,t){let e;switch(t){case kp:e="Linear";break;case Op:e="Reinhard";break;case zp:e="Cineon";break;case Bp:e="ACESFilmic";break;case Vp:e="AgX";break;case Gp:e="Neutral";break;case Hp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Uc=new U;function Wv(){ce.getLuminanceCoefficients(Uc);let r=Uc.x.toFixed(4),t=Uc.y.toFixed(4),e=Uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qv(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ma).join(`
`)}function Xv(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Yv(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Ma(r){return r!==""}function Tm(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Am(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Kv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ju(r){return r.replace(Kv,jv)}var Zv=new Map;function jv(r,t){let e=ne[t];if(e===void 0){let n=Zv.get(t);if(n!==void 0)e=ne[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ju(e)}var $v=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rm(r){return r.replace($v,Jv)}function Jv(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Cm(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}function Qv(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===bu?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Ol?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Ri&&(t="SHADOWMAP_TYPE_VSM"),t}function t1(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case cr:case hr:t="ENVMAP_TYPE_CUBE";break;case ma:t="ENVMAP_TYPE_CUBE_UV";break}return t}function e1(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case hr:t="ENVMAP_MODE_REFRACTION";break}return t}function n1(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Eu:t="ENVMAP_BLENDING_MULTIPLY";break;case Np:t="ENVMAP_BLENDING_MIX";break;case Fp:t="ENVMAP_BLENDING_ADD";break}return t}function i1(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function s1(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Qv(e),c=t1(e),h=e1(e),u=n1(e),d=i1(e),f=qv(e),g=Xv(s),x=i.createProgram(),m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ma).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ma).join(`
`),p.length>0&&(p+=`
`)):(m=[Cm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ma).join(`
`),p=[Cm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ns?"#define TONE_MAPPING":"",e.toneMapping!==ns?ne.tonemapping_pars_fragment:"",e.toneMapping!==ns?Gv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,Vv("linearToOutputTexel",e.outputColorSpace),Wv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ma).join(`
`)),o=Ju(o),o=Tm(o,e),o=Am(o,e),a=Ju(a),a=Tm(a,e),a=Am(a,e),o=Rm(o),a=Rm(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=y+m+o,v=y+p+a,b=wm(i,i.VERTEX_SHADER,_),w=wm(i,i.FRAGMENT_SHADER,v);i.attachShader(x,b),i.attachShader(x,w),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function T(R){if(r.debug.checkShaderErrors){let L=i.getProgramInfoLog(x)||"",C=i.getShaderInfoLog(b)||"",N=i.getShaderInfoLog(w)||"",F=L.trim(),P=C.trim(),z=N.trim(),O=!0,W=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(O=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,b,w);else{let $=Em(i,b,"vertex"),it=Em(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+$+`
`+it)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(P===""||z==="")&&(W=!1);W&&(R.diagnostics={runnable:O,programLog:F,vertexShader:{log:P,prefix:m},fragmentShader:{log:z,prefix:p}})}i.deleteShader(b),i.deleteShader(w),S=new go(i,x),M=Yv(i,x)}let S;this.getUniforms=function(){return S===void 0&&T(this),S};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(x,Ov)),E},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=w,this}var r1=0,Qu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new tf(t),e.set(t,n)),n}},tf=class{constructor(t){this.id=r1++,this.code=t,this.usedTimes=0}};function o1(r,t,e,n,i,s,o){let a=new Zo,l=new Qu,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,E,R,L,C){let N=L.fog,F=C.geometry,P=M.isMeshStandardMaterial?L.environment:null,z=(M.isMeshStandardMaterial?e:t).get(M.envMap||P),O=z&&z.mapping===ma?z.image.height:null,W=g[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let $=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,it=$!==void 0?$.length:0,At=0;F.morphAttributes.position!==void 0&&(At=1),F.morphAttributes.normal!==void 0&&(At=2),F.morphAttributes.color!==void 0&&(At=3);let Ht,Jt,Ut,q;if(W){let ge=Ci[W];Ht=ge.vertexShader,Jt=ge.fragmentShader}else Ht=M.vertexShader,Jt=M.fragmentShader,l.update(M),Ut=l.getVertexShaderID(M),q=l.getFragmentShaderID(M);let J=r.getRenderTarget(),xt=r.state.buffers.depth.getReversed(),Ot=C.isInstancedMesh===!0,Pt=C.isBatchedMesh===!0,yt=!!M.map,$t=!!M.matcap,k=!!z,Gt=!!M.aoMap,Et=!!M.lightMap,Rt=!!M.bumpMap,wt=!!M.normalMap,ie=!!M.displacementMap,bt=!!M.emissiveMap,lt=!!M.metalnessMap,dt=!!M.roughnessMap,Nt=M.anisotropy>0,D=M.clearcoat>0,A=M.dispersion>0,H=M.iridescence>0,j=M.sheen>0,tt=M.transmission>0,Y=Nt&&!!M.anisotropyMap,mt=D&&!!M.clearcoatMap,st=D&&!!M.clearcoatNormalMap,gt=D&&!!M.clearcoatRoughnessMap,St=H&&!!M.iridescenceMap,nt=H&&!!M.iridescenceThicknessMap,ut=j&&!!M.sheenColorMap,Wt=j&&!!M.sheenRoughnessMap,Ft=!!M.specularMap,_t=!!M.specularColorMap,ee=!!M.specularIntensityMap,B=tt&&!!M.transmissionMap,ct=tt&&!!M.thicknessMap,pt=!!M.gradientMap,It=!!M.alphaMap,ot=M.alphaTest>0,et=!!M.alphaHash,Dt=!!M.extensions,te=ns;M.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(te=r.toneMapping);let Se={shaderID:W,shaderType:M.type,shaderName:M.name,vertexShader:Ht,fragmentShader:Jt,defines:M.defines,customVertexShaderID:Ut,customFragmentShaderID:q,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Pt,batchingColor:Pt&&C._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&C.instanceColor!==null,instancingMorph:Ot&&C.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:J===null?r.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:rn,alphaToCoverage:!!M.alphaToCoverage,map:yt,matcap:$t,envMap:k,envMapMode:k&&z.mapping,envMapCubeUVHeight:O,aoMap:Gt,lightMap:Et,bumpMap:Rt,normalMap:wt,displacementMap:d&&ie,emissiveMap:bt,normalMapObjectSpace:wt&&M.normalMapType===jp,normalMapTangentSpace:wt&&M.normalMapType===Pc,metalnessMap:lt,roughnessMap:dt,anisotropy:Nt,anisotropyMap:Y,clearcoat:D,clearcoatMap:mt,clearcoatNormalMap:st,clearcoatRoughnessMap:gt,dispersion:A,iridescence:H,iridescenceMap:St,iridescenceThicknessMap:nt,sheen:j,sheenColorMap:ut,sheenRoughnessMap:Wt,specularMap:Ft,specularColorMap:_t,specularIntensityMap:ee,transmission:tt,transmissionMap:B,thicknessMap:ct,gradientMap:pt,opaque:M.transparent===!1&&M.blending===Yi&&M.alphaToCoverage===!1,alphaMap:It,alphaTest:ot,alphaHash:et,combine:M.combine,mapUv:yt&&x(M.map.channel),aoMapUv:Gt&&x(M.aoMap.channel),lightMapUv:Et&&x(M.lightMap.channel),bumpMapUv:Rt&&x(M.bumpMap.channel),normalMapUv:wt&&x(M.normalMap.channel),displacementMapUv:ie&&x(M.displacementMap.channel),emissiveMapUv:bt&&x(M.emissiveMap.channel),metalnessMapUv:lt&&x(M.metalnessMap.channel),roughnessMapUv:dt&&x(M.roughnessMap.channel),anisotropyMapUv:Y&&x(M.anisotropyMap.channel),clearcoatMapUv:mt&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:st&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Wt&&x(M.sheenRoughnessMap.channel),specularMapUv:Ft&&x(M.specularMap.channel),specularColorMapUv:_t&&x(M.specularColorMap.channel),specularIntensityMapUv:ee&&x(M.specularIntensityMap.channel),transmissionMapUv:B&&x(M.transmissionMap.channel),thicknessMapUv:ct&&x(M.thicknessMap.channel),alphaMapUv:It&&x(M.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(wt||Nt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!F.attributes.uv&&(yt||It),fog:!!N,useFog:M.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xt,skinning:C.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:At,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&R.length>0,shadowMapType:r.shadowMap.type,toneMapping:te,decodeVideoTexture:yt&&M.map.isVideoTexture===!0&&ce.getTransfer(M.map.colorSpace)===ye,decodeVideoTextureEmissive:bt&&M.emissiveMap.isVideoTexture===!0&&ce.getTransfer(M.emissiveMap.colorSpace)===ye,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Te,flipSided:M.side===Ve,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Dt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&M.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Se.vertexUv1s=c.has(1),Se.vertexUv2s=c.has(2),Se.vertexUv3s=c.has(3),c.clear(),Se}function p(M){let E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)E.push(R),E.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(y(E,M),_(E,M),E.push(r.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function y(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function _(M,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let E=g[M.type],R;if(E){let L=Ci[E];R=dr.clone(L.uniforms)}else R=M.uniforms;return R}function b(M,E){let R;for(let L=0,C=h.length;L<C;L++){let N=h[L];if(N.cacheKey===E){R=N,++R.usedTimes;break}}return R===void 0&&(R=new s1(r,E,M,s),h.push(R)),R}function w(M){if(--M.usedTimes===0){let E=h.indexOf(M);h[E]=h[h.length-1],h.pop(),M.destroy()}}function T(M){l.remove(M)}function S(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:b,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:S}}function a1(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function l1(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Im(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Pm(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,f,g,x,m){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},r[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||l1),n.length>1&&n.sort(d||Im),i.length>1&&i.sort(d||Im)}function h(){for(let u=t,d=r.length;u<d;u++){let f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:h,sort:c}}function c1(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new Pm,r.set(n,[o])):i>=s.length?(o=new Pm,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function h1(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new rt};break;case"SpotLight":e={position:new U,direction:new U,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":e={color:new rt,position:new U,halfWidth:new U,halfHeight:new U};break}return r[t.id]=e,e}}}function u1(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var f1=0;function d1(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function p1(r){let t=new h1,e=u1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let i=new U,s=new ht,o=new ht;function a(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,y=0,_=0,v=0,b=0,w=0,T=0;c.sort(d1);for(let M=0,E=c.length;M<E;M++){let R=c[M],L=R.color,C=R.intensity,N=R.distance,F=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=L.r*C,u+=L.g*C,d+=L.b*C;else if(R.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(R.sh.coefficients[P],C);T++}else if(R.isDirectionalLight){let P=t.get(R);if(P.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let z=R.shadow,O=e.get(R);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,n.directionalShadow[f]=O,n.directionalShadowMap[f]=F,n.directionalShadowMatrix[f]=R.shadow.matrix,y++}n.directional[f]=P,f++}else if(R.isSpotLight){let P=t.get(R);P.position.setFromMatrixPosition(R.matrixWorld),P.color.copy(L).multiplyScalar(C),P.distance=N,P.coneCos=Math.cos(R.angle),P.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),P.decay=R.decay,n.spot[x]=P;let z=R.shadow;if(R.map&&(n.spotLightMap[b]=R.map,b++,z.updateMatrices(R),R.castShadow&&w++),n.spotLightMatrix[x]=z.matrix,R.castShadow){let O=e.get(R);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=F,v++}x++}else if(R.isRectAreaLight){let P=t.get(R);P.color.copy(L).multiplyScalar(C),P.halfWidth.set(R.width*.5,0,0),P.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=P,m++}else if(R.isPointLight){let P=t.get(R);if(P.color.copy(R.color).multiplyScalar(R.intensity),P.distance=R.distance,P.decay=R.decay,R.castShadow){let z=R.shadow,O=e.get(R);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,O.shadowCameraNear=z.camera.near,O.shadowCameraFar=z.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=R.shadow.matrix,_++}n.point[g]=P,g++}else if(R.isHemisphereLight){let P=t.get(R);P.skyColor.copy(R.color).multiplyScalar(C),P.groundColor.copy(R.groundColor).multiplyScalar(C),n.hemi[p]=P,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let S=n.hash;(S.directionalLength!==f||S.pointLength!==g||S.spotLength!==x||S.rectAreaLength!==m||S.hemiLength!==p||S.numDirectionalShadows!==y||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==b||S.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+b-w,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,S.directionalLength=f,S.pointLength=g,S.spotLength=x,S.rectAreaLength=m,S.hemiLength=p,S.numDirectionalShadows=y,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=b,S.numLightProbes=T,n.version=f1++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let _=c[p];if(_.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(_.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),f++}else if(_.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(_.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Lm(r){let t=new p1(r),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function m1(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new Lm(r),t.set(i,[a])):s>=o.length?(a=new Lm(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var g1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x1=`uniform sampler2D shadow_pass;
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
}`;function y1(r,t,e){let n=new io,i=new kt,s=new kt,o=new ue,a=new Cl({depthPacking:Zp}),l=new Il,c={},h=e.maxTextureSize,u={[Fn]:Ve,[Ve]:Fn,[Te]:Te},d=new we({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:g1,fragmentShader:x1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new de;g.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new he(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bu;let p=this.type;this.render=function(w,T,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let M=r.getRenderTarget(),E=r.getActiveCubeFace(),R=r.getActiveMipmapLevel(),L=r.state;L.setBlending(es),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let C=p!==Ri&&this.type===Ri,N=p===Ri&&this.type!==Ri;for(let F=0,P=w.length;F<P;F++){let z=w[F],O=z.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let W=O.getFrameExtents();if(i.multiply(W),s.copy(O.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/W.x),i.x=s.x*W.x,O.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/W.y),i.y=s.y*W.y,O.mapSize.y=s.y)),O.map===null||C===!0||N===!0){let it=this.type!==Ri?{minFilter:sn,magFilter:sn}:{};O.map!==null&&O.map.dispose(),O.map=new Mn(i.x,i.y,it),O.map.texture.name=z.name+".shadowMap",O.camera.updateProjectionMatrix()}r.setRenderTarget(O.map),r.clear();let $=O.getViewportCount();for(let it=0;it<$;it++){let At=O.getViewport(it);o.set(s.x*At.x,s.y*At.y,s.x*At.z,s.y*At.w),L.viewport(o),O.updateMatrices(z,it),n=O.getFrustum(),v(T,S,O.camera,z,this.type)}O.isPointLightShadow!==!0&&this.type===Ri&&y(O,S),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(M,E,R)};function y(w,T){let S=t.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Mn(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(T,null,S,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(T,null,S,f,x,null)}function _(w,T,S,M){let E=null,R=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)E=R;else if(E=S.isPointLight===!0?l:a,r.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let L=E.uuid,C=T.uuid,N=c[L];N===void 0&&(N={},c[L]=N);let F=N[C];F===void 0&&(F=E.clone(),N[C]=F,T.addEventListener("dispose",b)),E=F}if(E.visible=T.visible,E.wireframe=T.wireframe,M===Ri?E.side=T.shadowSide!==null?T.shadowSide:T.side:E.side=T.shadowSide!==null?T.shadowSide:u[T.side],E.alphaMap=T.alphaMap,E.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,E.map=T.map,E.clipShadows=T.clipShadows,E.clippingPlanes=T.clippingPlanes,E.clipIntersection=T.clipIntersection,E.displacementMap=T.displacementMap,E.displacementScale=T.displacementScale,E.displacementBias=T.displacementBias,E.wireframeLinewidth=T.wireframeLinewidth,E.linewidth=T.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let L=r.properties.get(E);L.light=S}return E}function v(w,T,S,M,E){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&E===Ri)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let C=t.update(w),N=w.material;if(Array.isArray(N)){let F=C.groups;for(let P=0,z=F.length;P<z;P++){let O=F[P],W=N[O.materialIndex];if(W&&W.visible){let $=_(w,W,M,E);w.onBeforeShadow(r,w,T,S,C,$,O),r.renderBufferDirect(S,null,C,$,w,O),w.onAfterShadow(r,w,T,S,C,$,O)}}}else if(N.visible){let F=_(w,N,M,E);w.onBeforeShadow(r,w,T,S,C,F,null),r.renderBufferDirect(S,null,C,F,w,null),w.onAfterShadow(r,w,T,S,C,F,null)}}let L=w.children;for(let C=0,N=L.length;C<N;C++)v(L[C],T,S,M,E)}function b(w){w.target.removeEventListener("dispose",b);for(let S in c){let M=c[S],E=w.target.uuid;E in M&&(M[E].dispose(),delete M[E])}}}var _1={[zl]:Bl,[Hl]:Wl,[Vl]:ql,[Ys]:Gl,[Bl]:zl,[Wl]:Hl,[ql]:Vl,[Gl]:Ys};function v1(r,t){function e(){let B=!1,ct=new ue,pt=null,It=new ue(0,0,0,0);return{setMask:function(ot){pt!==ot&&!B&&(r.colorMask(ot,ot,ot,ot),pt=ot)},setLocked:function(ot){B=ot},setClear:function(ot,et,Dt,te,Se){Se===!0&&(ot*=te,et*=te,Dt*=te),ct.set(ot,et,Dt,te),It.equals(ct)===!1&&(r.clearColor(ot,et,Dt,te),It.copy(ct))},reset:function(){B=!1,pt=null,It.set(-1,0,0,0)}}}function n(){let B=!1,ct=!1,pt=null,It=null,ot=null;return{setReversed:function(et){if(ct!==et){let Dt=t.get("EXT_clip_control");et?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),ct=et;let te=ot;ot=null,this.setClear(te)}},getReversed:function(){return ct},setTest:function(et){et?J(r.DEPTH_TEST):xt(r.DEPTH_TEST)},setMask:function(et){pt!==et&&!B&&(r.depthMask(et),pt=et)},setFunc:function(et){if(ct&&(et=_1[et]),It!==et){switch(et){case zl:r.depthFunc(r.NEVER);break;case Bl:r.depthFunc(r.ALWAYS);break;case Hl:r.depthFunc(r.LESS);break;case Ys:r.depthFunc(r.LEQUAL);break;case Vl:r.depthFunc(r.EQUAL);break;case Gl:r.depthFunc(r.GEQUAL);break;case Wl:r.depthFunc(r.GREATER);break;case ql:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}It=et}},setLocked:function(et){B=et},setClear:function(et){ot!==et&&(ct&&(et=1-et),r.clearDepth(et),ot=et)},reset:function(){B=!1,pt=null,It=null,ot=null,ct=!1}}}function i(){let B=!1,ct=null,pt=null,It=null,ot=null,et=null,Dt=null,te=null,Se=null;return{setTest:function(ge){B||(ge?J(r.STENCIL_TEST):xt(r.STENCIL_TEST))},setMask:function(ge){ct!==ge&&!B&&(r.stencilMask(ge),ct=ge)},setFunc:function(ge,Oi,xi){(pt!==ge||It!==Oi||ot!==xi)&&(r.stencilFunc(ge,Oi,xi),pt=ge,It=Oi,ot=xi)},setOp:function(ge,Oi,xi){(et!==ge||Dt!==Oi||te!==xi)&&(r.stencilOp(ge,Oi,xi),et=ge,Dt=Oi,te=xi)},setLocked:function(ge){B=ge},setClear:function(ge){Se!==ge&&(r.clearStencil(ge),Se=ge)},reset:function(){B=!1,ct=null,pt=null,It=null,ot=null,et=null,Dt=null,te=null,Se=null}}}let s=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,_=null,v=null,b=null,w=null,T=new rt(0,0,0),S=0,M=!1,E=null,R=null,L=null,C=null,N=null,F=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,z=0,O=r.getParameter(r.VERSION);O.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(O)[1]),P=z>=1):O.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),P=z>=2);let W=null,$={},it=r.getParameter(r.SCISSOR_BOX),At=r.getParameter(r.VIEWPORT),Ht=new ue().fromArray(it),Jt=new ue().fromArray(At);function Ut(B,ct,pt,It){let ot=new Uint8Array(4),et=r.createTexture();r.bindTexture(B,et),r.texParameteri(B,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(B,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Dt=0;Dt<pt;Dt++)B===r.TEXTURE_3D||B===r.TEXTURE_2D_ARRAY?r.texImage3D(ct,0,r.RGBA,1,1,It,0,r.RGBA,r.UNSIGNED_BYTE,ot):r.texImage2D(ct+Dt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ot);return et}let q={};q[r.TEXTURE_2D]=Ut(r.TEXTURE_2D,r.TEXTURE_2D,1),q[r.TEXTURE_CUBE_MAP]=Ut(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[r.TEXTURE_2D_ARRAY]=Ut(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),q[r.TEXTURE_3D]=Ut(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(r.DEPTH_TEST),o.setFunc(Ys),Rt(!1),wt(Mu),J(r.CULL_FACE),Gt(es);function J(B){h[B]!==!0&&(r.enable(B),h[B]=!0)}function xt(B){h[B]!==!1&&(r.disable(B),h[B]=!1)}function Ot(B,ct){return u[B]!==ct?(r.bindFramebuffer(B,ct),u[B]=ct,B===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ct),B===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ct),!0):!1}function Pt(B,ct){let pt=f,It=!1;if(B){pt=d.get(ct),pt===void 0&&(pt=[],d.set(ct,pt));let ot=B.textures;if(pt.length!==ot.length||pt[0]!==r.COLOR_ATTACHMENT0){for(let et=0,Dt=ot.length;et<Dt;et++)pt[et]=r.COLOR_ATTACHMENT0+et;pt.length=ot.length,It=!0}}else pt[0]!==r.BACK&&(pt[0]=r.BACK,It=!0);It&&r.drawBuffers(pt)}function yt(B){return g!==B?(r.useProgram(B),g=B,!0):!1}let $t={[_s]:r.FUNC_ADD,[yp]:r.FUNC_SUBTRACT,[_p]:r.FUNC_REVERSE_SUBTRACT};$t[vp]=r.MIN,$t[Mp]=r.MAX;let k={[bp]:r.ZERO,[wp]:r.ONE,[Sp]:r.SRC_COLOR,[yl]:r.SRC_ALPHA,[Ip]:r.SRC_ALPHA_SATURATE,[Rp]:r.DST_COLOR,[Tp]:r.DST_ALPHA,[Ep]:r.ONE_MINUS_SRC_COLOR,[_l]:r.ONE_MINUS_SRC_ALPHA,[Cp]:r.ONE_MINUS_DST_COLOR,[Ap]:r.ONE_MINUS_DST_ALPHA,[Pp]:r.CONSTANT_COLOR,[Lp]:r.ONE_MINUS_CONSTANT_COLOR,[Dp]:r.CONSTANT_ALPHA,[Up]:r.ONE_MINUS_CONSTANT_ALPHA};function Gt(B,ct,pt,It,ot,et,Dt,te,Se,ge){if(B===es){x===!0&&(xt(r.BLEND),x=!1);return}if(x===!1&&(J(r.BLEND),x=!0),B!==xp){if(B!==m||ge!==M){if((p!==_s||v!==_s)&&(r.blendEquation(r.FUNC_ADD),p=_s,v=_s),ge)switch(B){case Yi:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Es:r.blendFunc(r.ONE,r.ONE);break;case wu:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Su:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Yi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Es:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case wu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Su:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}y=null,_=null,b=null,w=null,T.set(0,0,0),S=0,m=B,M=ge}return}ot=ot||ct,et=et||pt,Dt=Dt||It,(ct!==p||ot!==v)&&(r.blendEquationSeparate($t[ct],$t[ot]),p=ct,v=ot),(pt!==y||It!==_||et!==b||Dt!==w)&&(r.blendFuncSeparate(k[pt],k[It],k[et],k[Dt]),y=pt,_=It,b=et,w=Dt),(te.equals(T)===!1||Se!==S)&&(r.blendColor(te.r,te.g,te.b,Se),T.copy(te),S=Se),m=B,M=!1}function Et(B,ct){B.side===Te?xt(r.CULL_FACE):J(r.CULL_FACE);let pt=B.side===Ve;ct&&(pt=!pt),Rt(pt),B.blending===Yi&&B.transparent===!1?Gt(es):Gt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),s.setMask(B.colorWrite);let It=B.stencilWrite;a.setTest(It),It&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),bt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?J(r.SAMPLE_ALPHA_TO_COVERAGE):xt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(B){E!==B&&(B?r.frontFace(r.CW):r.frontFace(r.CCW),E=B)}function wt(B){B!==mp?(J(r.CULL_FACE),B!==R&&(B===Mu?r.cullFace(r.BACK):B===gp?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):xt(r.CULL_FACE),R=B}function ie(B){B!==L&&(P&&r.lineWidth(B),L=B)}function bt(B,ct,pt){B?(J(r.POLYGON_OFFSET_FILL),(C!==ct||N!==pt)&&(r.polygonOffset(ct,pt),C=ct,N=pt)):xt(r.POLYGON_OFFSET_FILL)}function lt(B){B?J(r.SCISSOR_TEST):xt(r.SCISSOR_TEST)}function dt(B){B===void 0&&(B=r.TEXTURE0+F-1),W!==B&&(r.activeTexture(B),W=B)}function Nt(B,ct,pt){pt===void 0&&(W===null?pt=r.TEXTURE0+F-1:pt=W);let It=$[pt];It===void 0&&(It={type:void 0,texture:void 0},$[pt]=It),(It.type!==B||It.texture!==ct)&&(W!==pt&&(r.activeTexture(pt),W=pt),r.bindTexture(B,ct||q[B]),It.type=B,It.texture=ct)}function D(){let B=$[W];B!==void 0&&B.type!==void 0&&(r.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function A(){try{r.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function H(){try{r.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function j(){try{r.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function tt(){try{r.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Y(){try{r.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function mt(){try{r.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function st(){try{r.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function gt(){try{r.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function St(){try{r.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function nt(){try{r.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ut(B){Ht.equals(B)===!1&&(r.scissor(B.x,B.y,B.z,B.w),Ht.copy(B))}function Wt(B){Jt.equals(B)===!1&&(r.viewport(B.x,B.y,B.z,B.w),Jt.copy(B))}function Ft(B,ct){let pt=c.get(ct);pt===void 0&&(pt=new WeakMap,c.set(ct,pt));let It=pt.get(B);It===void 0&&(It=r.getUniformBlockIndex(ct,B.name),pt.set(B,It))}function _t(B,ct){let It=c.get(ct).get(B);l.get(ct)!==It&&(r.uniformBlockBinding(ct,It,B.__bindingPointIndex),l.set(ct,It))}function ee(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},W=null,$={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,_=null,v=null,b=null,w=null,T=new rt(0,0,0),S=0,M=!1,E=null,R=null,L=null,C=null,N=null,Ht.set(0,0,r.canvas.width,r.canvas.height),Jt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:J,disable:xt,bindFramebuffer:Ot,drawBuffers:Pt,useProgram:yt,setBlending:Gt,setMaterial:Et,setFlipSided:Rt,setCullFace:wt,setLineWidth:ie,setPolygonOffset:bt,setScissorTest:lt,activeTexture:dt,bindTexture:Nt,unbindTexture:D,compressedTexImage2D:A,compressedTexImage3D:H,texImage2D:St,texImage3D:nt,updateUBOMapping:Ft,uniformBlockBinding:_t,texStorage2D:st,texStorage3D:gt,texSubImage2D:j,texSubImage3D:tt,compressedTexSubImage2D:Y,compressedTexSubImage3D:mt,scissor:ut,viewport:Wt,reset:ee}}function M1(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,A){return f?new OffscreenCanvas(D,A):jr("canvas")}function x(D,A,H){let j=1,tt=Nt(D);if((tt.width>H||tt.height>H)&&(j=H/Math.max(tt.width,tt.height)),j<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Y=Math.floor(j*tt.width),mt=Math.floor(j*tt.height);u===void 0&&(u=g(Y,mt));let st=A?g(Y,mt):u;return st.width=Y,st.height=mt,st.getContext("2d").drawImage(D,0,0,Y,mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Y+"x"+mt+")."),st}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),D;return D}function m(D){return D.generateMipmaps}function p(D){r.generateMipmap(D)}function y(D){return D.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?r.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(D,A,H,j,tt=!1){if(D!==null){if(r[D]!==void 0)return r[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Y=A;if(A===r.RED&&(H===r.FLOAT&&(Y=r.R32F),H===r.HALF_FLOAT&&(Y=r.R16F),H===r.UNSIGNED_BYTE&&(Y=r.R8)),A===r.RED_INTEGER&&(H===r.UNSIGNED_BYTE&&(Y=r.R8UI),H===r.UNSIGNED_SHORT&&(Y=r.R16UI),H===r.UNSIGNED_INT&&(Y=r.R32UI),H===r.BYTE&&(Y=r.R8I),H===r.SHORT&&(Y=r.R16I),H===r.INT&&(Y=r.R32I)),A===r.RG&&(H===r.FLOAT&&(Y=r.RG32F),H===r.HALF_FLOAT&&(Y=r.RG16F),H===r.UNSIGNED_BYTE&&(Y=r.RG8)),A===r.RG_INTEGER&&(H===r.UNSIGNED_BYTE&&(Y=r.RG8UI),H===r.UNSIGNED_SHORT&&(Y=r.RG16UI),H===r.UNSIGNED_INT&&(Y=r.RG32UI),H===r.BYTE&&(Y=r.RG8I),H===r.SHORT&&(Y=r.RG16I),H===r.INT&&(Y=r.RG32I)),A===r.RGB_INTEGER&&(H===r.UNSIGNED_BYTE&&(Y=r.RGB8UI),H===r.UNSIGNED_SHORT&&(Y=r.RGB16UI),H===r.UNSIGNED_INT&&(Y=r.RGB32UI),H===r.BYTE&&(Y=r.RGB8I),H===r.SHORT&&(Y=r.RGB16I),H===r.INT&&(Y=r.RGB32I)),A===r.RGBA_INTEGER&&(H===r.UNSIGNED_BYTE&&(Y=r.RGBA8UI),H===r.UNSIGNED_SHORT&&(Y=r.RGBA16UI),H===r.UNSIGNED_INT&&(Y=r.RGBA32UI),H===r.BYTE&&(Y=r.RGBA8I),H===r.SHORT&&(Y=r.RGBA16I),H===r.INT&&(Y=r.RGBA32I)),A===r.RGB&&(H===r.UNSIGNED_INT_5_9_9_9_REV&&(Y=r.RGB9_E5),H===r.UNSIGNED_INT_10F_11F_11F_REV&&(Y=r.R11F_G11F_B10F)),A===r.RGBA){let mt=tt?Xo:ce.getTransfer(j);H===r.FLOAT&&(Y=r.RGBA32F),H===r.HALF_FLOAT&&(Y=r.RGBA16F),H===r.UNSIGNED_BYTE&&(Y=mt===ye?r.SRGB8_ALPHA8:r.RGBA8),H===r.UNSIGNED_SHORT_4_4_4_4&&(Y=r.RGBA4),H===r.UNSIGNED_SHORT_5_5_5_1&&(Y=r.RGB5_A1)}return(Y===r.R16F||Y===r.R32F||Y===r.RG16F||Y===r.RG32F||Y===r.RGBA16F||Y===r.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function v(D,A){let H;return D?A===null||A===Ts||A===co?H=r.DEPTH24_STENCIL8:A===Tn?H=r.DEPTH32F_STENCIL8:A===lo&&(H=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ts||A===co?H=r.DEPTH_COMPONENT24:A===Tn?H=r.DEPTH_COMPONENT32F:A===lo&&(H=r.DEPTH_COMPONENT16),H}function b(D,A){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==sn&&D.minFilter!==Xe?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function w(D){let A=D.target;A.removeEventListener("dispose",w),S(A),A.isVideoTexture&&h.delete(A)}function T(D){let A=D.target;A.removeEventListener("dispose",T),E(A)}function S(D){let A=n.get(D);if(A.__webglInit===void 0)return;let H=D.source,j=d.get(H);if(j){let tt=j[A.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&M(D),Object.keys(j).length===0&&d.delete(H)}n.remove(D)}function M(D){let A=n.get(D);r.deleteTexture(A.__webglTexture);let H=D.source,j=d.get(H);delete j[A.__cacheKey],o.memory.textures--}function E(D){let A=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(A.__webglFramebuffer[j]))for(let tt=0;tt<A.__webglFramebuffer[j].length;tt++)r.deleteFramebuffer(A.__webglFramebuffer[j][tt]);else r.deleteFramebuffer(A.__webglFramebuffer[j]);A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer[j])}else{if(Array.isArray(A.__webglFramebuffer))for(let j=0;j<A.__webglFramebuffer.length;j++)r.deleteFramebuffer(A.__webglFramebuffer[j]);else r.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&r.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let j=0;j<A.__webglColorRenderbuffer.length;j++)A.__webglColorRenderbuffer[j]&&r.deleteRenderbuffer(A.__webglColorRenderbuffer[j]);A.__webglDepthRenderbuffer&&r.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let H=D.textures;for(let j=0,tt=H.length;j<tt;j++){let Y=n.get(H[j]);Y.__webglTexture&&(r.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(H[j])}n.remove(D)}let R=0;function L(){R=0}function C(){let D=R;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),R+=1,D}function N(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function F(D,A){let H=n.get(D);if(D.isVideoTexture&&lt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&H.__version!==D.version){let j=D.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(H,D,A);return}}else D.isExternalTexture&&(H.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,H.__webglTexture,r.TEXTURE0+A)}function P(D,A){let H=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&H.__version!==D.version){q(H,D,A);return}e.bindTexture(r.TEXTURE_2D_ARRAY,H.__webglTexture,r.TEXTURE0+A)}function z(D,A){let H=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&H.__version!==D.version){q(H,D,A);return}e.bindTexture(r.TEXTURE_3D,H.__webglTexture,r.TEXTURE0+A)}function O(D,A){let H=n.get(D);if(D.version>0&&H.__version!==D.version){J(H,D,A);return}e.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture,r.TEXTURE0+A)}let W={[vn]:r.REPEAT,[_i]:r.CLAMP_TO_EDGE,[Kr]:r.MIRRORED_REPEAT},$={[sn]:r.NEAREST,[Kl]:r.NEAREST_MIPMAP_NEAREST,[ur]:r.NEAREST_MIPMAP_LINEAR,[Xe]:r.LINEAR,[ao]:r.LINEAR_MIPMAP_NEAREST,[hi]:r.LINEAR_MIPMAP_LINEAR},it={[$p]:r.NEVER,[im]:r.ALWAYS,[Jp]:r.LESS,[Nu]:r.LEQUAL,[Qp]:r.EQUAL,[nm]:r.GEQUAL,[tm]:r.GREATER,[em]:r.NOTEQUAL};function At(D,A){if(A.type===Tn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Xe||A.magFilter===ao||A.magFilter===ur||A.magFilter===hi||A.minFilter===Xe||A.minFilter===ao||A.minFilter===ur||A.minFilter===hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(D,r.TEXTURE_WRAP_S,W[A.wrapS]),r.texParameteri(D,r.TEXTURE_WRAP_T,W[A.wrapT]),(D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY)&&r.texParameteri(D,r.TEXTURE_WRAP_R,W[A.wrapR]),r.texParameteri(D,r.TEXTURE_MAG_FILTER,$[A.magFilter]),r.texParameteri(D,r.TEXTURE_MIN_FILTER,$[A.minFilter]),A.compareFunction&&(r.texParameteri(D,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(D,r.TEXTURE_COMPARE_FUNC,it[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===sn||A.minFilter!==ur&&A.minFilter!==hi||A.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");r.texParameterf(D,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Ht(D,A){let H=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",w));let j=A.source,tt=d.get(j);tt===void 0&&(tt={},d.set(j,tt));let Y=N(A);if(Y!==D.__cacheKey){tt[Y]===void 0&&(tt[Y]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,H=!0),tt[Y].usedTimes++;let mt=tt[D.__cacheKey];mt!==void 0&&(tt[D.__cacheKey].usedTimes--,mt.usedTimes===0&&M(A)),D.__cacheKey=Y,D.__webglTexture=tt[Y].texture}return H}function Jt(D,A,H){return Math.floor(Math.floor(D/H)/A)}function Ut(D,A,H,j){let Y=D.updateRanges;if(Y.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,A.width,A.height,H,j,A.data);else{Y.sort((nt,ut)=>nt.start-ut.start);let mt=0;for(let nt=1;nt<Y.length;nt++){let ut=Y[mt],Wt=Y[nt],Ft=ut.start+ut.count,_t=Jt(Wt.start,A.width,4),ee=Jt(ut.start,A.width,4);Wt.start<=Ft+1&&_t===ee&&Jt(Wt.start+Wt.count-1,A.width,4)===_t?ut.count=Math.max(ut.count,Wt.start+Wt.count-ut.start):(++mt,Y[mt]=Wt)}Y.length=mt+1;let st=r.getParameter(r.UNPACK_ROW_LENGTH),gt=r.getParameter(r.UNPACK_SKIP_PIXELS),St=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,A.width);for(let nt=0,ut=Y.length;nt<ut;nt++){let Wt=Y[nt],Ft=Math.floor(Wt.start/4),_t=Math.ceil(Wt.count/4),ee=Ft%A.width,B=Math.floor(Ft/A.width),ct=_t,pt=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,ee),r.pixelStorei(r.UNPACK_SKIP_ROWS,B),e.texSubImage2D(r.TEXTURE_2D,0,ee,B,ct,pt,H,j,A.data)}D.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,st),r.pixelStorei(r.UNPACK_SKIP_PIXELS,gt),r.pixelStorei(r.UNPACK_SKIP_ROWS,St)}}function q(D,A,H){let j=r.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(j=r.TEXTURE_2D_ARRAY),A.isData3DTexture&&(j=r.TEXTURE_3D);let tt=Ht(D,A),Y=A.source;e.bindTexture(j,D.__webglTexture,r.TEXTURE0+H);let mt=n.get(Y);if(Y.version!==mt.__version||tt===!0){e.activeTexture(r.TEXTURE0+H);let st=ce.getPrimaries(ce.workingColorSpace),gt=A.colorSpace===zn?null:ce.getPrimaries(A.colorSpace),St=A.colorSpace===zn||st===gt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let nt=x(A.image,!1,i.maxTextureSize);nt=dt(A,nt);let ut=s.convert(A.format,A.colorSpace),Wt=s.convert(A.type),Ft=_(A.internalFormat,ut,Wt,A.colorSpace,A.isVideoTexture);At(j,A);let _t,ee=A.mipmaps,B=A.isVideoTexture!==!0,ct=mt.__version===void 0||tt===!0,pt=Y.dataReady,It=b(A,nt);if(A.isDepthTexture)Ft=v(A.format===ho,A.type),ct&&(B?e.texStorage2D(r.TEXTURE_2D,1,Ft,nt.width,nt.height):e.texImage2D(r.TEXTURE_2D,0,Ft,nt.width,nt.height,0,ut,Wt,null));else if(A.isDataTexture)if(ee.length>0){B&&ct&&e.texStorage2D(r.TEXTURE_2D,It,Ft,ee[0].width,ee[0].height);for(let ot=0,et=ee.length;ot<et;ot++)_t=ee[ot],B?pt&&e.texSubImage2D(r.TEXTURE_2D,ot,0,0,_t.width,_t.height,ut,Wt,_t.data):e.texImage2D(r.TEXTURE_2D,ot,Ft,_t.width,_t.height,0,ut,Wt,_t.data);A.generateMipmaps=!1}else B?(ct&&e.texStorage2D(r.TEXTURE_2D,It,Ft,nt.width,nt.height),pt&&Ut(A,nt,ut,Wt)):e.texImage2D(r.TEXTURE_2D,0,Ft,nt.width,nt.height,0,ut,Wt,nt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){B&&ct&&e.texStorage3D(r.TEXTURE_2D_ARRAY,It,Ft,ee[0].width,ee[0].height,nt.depth);for(let ot=0,et=ee.length;ot<et;ot++)if(_t=ee[ot],A.format!==gn)if(ut!==null)if(B){if(pt)if(A.layerUpdates.size>0){let Dt=Vu(_t.width,_t.height,A.format,A.type);for(let te of A.layerUpdates){let Se=_t.data.subarray(te*Dt/_t.data.BYTES_PER_ELEMENT,(te+1)*Dt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ot,0,0,te,_t.width,_t.height,1,ut,Se)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ot,0,0,0,_t.width,_t.height,nt.depth,ut,_t.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ot,Ft,_t.width,_t.height,nt.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?pt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,ot,0,0,0,_t.width,_t.height,nt.depth,ut,Wt,_t.data):e.texImage3D(r.TEXTURE_2D_ARRAY,ot,Ft,_t.width,_t.height,nt.depth,0,ut,Wt,_t.data)}else{B&&ct&&e.texStorage2D(r.TEXTURE_2D,It,Ft,ee[0].width,ee[0].height);for(let ot=0,et=ee.length;ot<et;ot++)_t=ee[ot],A.format!==gn?ut!==null?B?pt&&e.compressedTexSubImage2D(r.TEXTURE_2D,ot,0,0,_t.width,_t.height,ut,_t.data):e.compressedTexImage2D(r.TEXTURE_2D,ot,Ft,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?pt&&e.texSubImage2D(r.TEXTURE_2D,ot,0,0,_t.width,_t.height,ut,Wt,_t.data):e.texImage2D(r.TEXTURE_2D,ot,Ft,_t.width,_t.height,0,ut,Wt,_t.data)}else if(A.isDataArrayTexture)if(B){if(ct&&e.texStorage3D(r.TEXTURE_2D_ARRAY,It,Ft,nt.width,nt.height,nt.depth),pt)if(A.layerUpdates.size>0){let ot=Vu(nt.width,nt.height,A.format,A.type);for(let et of A.layerUpdates){let Dt=nt.data.subarray(et*ot/nt.data.BYTES_PER_ELEMENT,(et+1)*ot/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,et,nt.width,nt.height,1,ut,Wt,Dt)}A.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,ut,Wt,nt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Ft,nt.width,nt.height,nt.depth,0,ut,Wt,nt.data);else if(A.isData3DTexture)B?(ct&&e.texStorage3D(r.TEXTURE_3D,It,Ft,nt.width,nt.height,nt.depth),pt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,ut,Wt,nt.data)):e.texImage3D(r.TEXTURE_3D,0,Ft,nt.width,nt.height,nt.depth,0,ut,Wt,nt.data);else if(A.isFramebufferTexture){if(ct)if(B)e.texStorage2D(r.TEXTURE_2D,It,Ft,nt.width,nt.height);else{let ot=nt.width,et=nt.height;for(let Dt=0;Dt<It;Dt++)e.texImage2D(r.TEXTURE_2D,Dt,Ft,ot,et,0,ut,Wt,null),ot>>=1,et>>=1}}else if(ee.length>0){if(B&&ct){let ot=Nt(ee[0]);e.texStorage2D(r.TEXTURE_2D,It,Ft,ot.width,ot.height)}for(let ot=0,et=ee.length;ot<et;ot++)_t=ee[ot],B?pt&&e.texSubImage2D(r.TEXTURE_2D,ot,0,0,ut,Wt,_t):e.texImage2D(r.TEXTURE_2D,ot,Ft,ut,Wt,_t);A.generateMipmaps=!1}else if(B){if(ct){let ot=Nt(nt);e.texStorage2D(r.TEXTURE_2D,It,Ft,ot.width,ot.height)}pt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ut,Wt,nt)}else e.texImage2D(r.TEXTURE_2D,0,Ft,ut,Wt,nt);m(A)&&p(j),mt.__version=Y.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function J(D,A,H){if(A.image.length!==6)return;let j=Ht(D,A),tt=A.source;e.bindTexture(r.TEXTURE_CUBE_MAP,D.__webglTexture,r.TEXTURE0+H);let Y=n.get(tt);if(tt.version!==Y.__version||j===!0){e.activeTexture(r.TEXTURE0+H);let mt=ce.getPrimaries(ce.workingColorSpace),st=A.colorSpace===zn?null:ce.getPrimaries(A.colorSpace),gt=A.colorSpace===zn||mt===st?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let St=A.isCompressedTexture||A.image[0].isCompressedTexture,nt=A.image[0]&&A.image[0].isDataTexture,ut=[];for(let et=0;et<6;et++)!St&&!nt?ut[et]=x(A.image[et],!0,i.maxCubemapSize):ut[et]=nt?A.image[et].image:A.image[et],ut[et]=dt(A,ut[et]);let Wt=ut[0],Ft=s.convert(A.format,A.colorSpace),_t=s.convert(A.type),ee=_(A.internalFormat,Ft,_t,A.colorSpace),B=A.isVideoTexture!==!0,ct=Y.__version===void 0||j===!0,pt=tt.dataReady,It=b(A,Wt);At(r.TEXTURE_CUBE_MAP,A);let ot;if(St){B&&ct&&e.texStorage2D(r.TEXTURE_CUBE_MAP,It,ee,Wt.width,Wt.height);for(let et=0;et<6;et++){ot=ut[et].mipmaps;for(let Dt=0;Dt<ot.length;Dt++){let te=ot[Dt];A.format!==gn?Ft!==null?B?pt&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,Dt,0,0,te.width,te.height,Ft,te.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,Dt,ee,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?pt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,Dt,0,0,te.width,te.height,Ft,_t,te.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,Dt,ee,te.width,te.height,0,Ft,_t,te.data)}}}else{if(ot=A.mipmaps,B&&ct){ot.length>0&&It++;let et=Nt(ut[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,It,ee,et.width,et.height)}for(let et=0;et<6;et++)if(nt){B?pt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,ut[et].width,ut[et].height,Ft,_t,ut[et].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ee,ut[et].width,ut[et].height,0,Ft,_t,ut[et].data);for(let Dt=0;Dt<ot.length;Dt++){let Se=ot[Dt].image[et].image;B?pt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,Dt+1,0,0,Se.width,Se.height,Ft,_t,Se.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,Dt+1,ee,Se.width,Se.height,0,Ft,_t,Se.data)}}else{B?pt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Ft,_t,ut[et]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ee,Ft,_t,ut[et]);for(let Dt=0;Dt<ot.length;Dt++){let te=ot[Dt];B?pt&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,Dt+1,0,0,Ft,_t,te.image[et]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+et,Dt+1,ee,Ft,_t,te.image[et])}}}m(A)&&p(r.TEXTURE_CUBE_MAP),Y.__version=tt.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function xt(D,A,H,j,tt,Y){let mt=s.convert(H.format,H.colorSpace),st=s.convert(H.type),gt=_(H.internalFormat,mt,st,H.colorSpace),St=n.get(A),nt=n.get(H);if(nt.__renderTarget=A,!St.__hasExternalTextures){let ut=Math.max(1,A.width>>Y),Wt=Math.max(1,A.height>>Y);tt===r.TEXTURE_3D||tt===r.TEXTURE_2D_ARRAY?e.texImage3D(tt,Y,gt,ut,Wt,A.depth,0,mt,st,null):e.texImage2D(tt,Y,gt,ut,Wt,0,mt,st,null)}e.bindFramebuffer(r.FRAMEBUFFER,D),bt(A)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,j,tt,nt.__webglTexture,0,ie(A)):(tt===r.TEXTURE_2D||tt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,j,tt,nt.__webglTexture,Y),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Ot(D,A,H){if(r.bindRenderbuffer(r.RENDERBUFFER,D),A.depthBuffer){let j=A.depthTexture,tt=j&&j.isDepthTexture?j.type:null,Y=v(A.stencilBuffer,tt),mt=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,st=ie(A);bt(A)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,st,Y,A.width,A.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,st,Y,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,Y,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,mt,r.RENDERBUFFER,D)}else{let j=A.textures;for(let tt=0;tt<j.length;tt++){let Y=j[tt],mt=s.convert(Y.format,Y.colorSpace),st=s.convert(Y.type),gt=_(Y.internalFormat,mt,st,Y.colorSpace),St=ie(A);H&&bt(A)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,St,gt,A.width,A.height):bt(A)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,St,gt,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,gt,A.width,A.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Pt(D,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(A.depthTexture);j.__renderTarget=A,(!j.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),F(A.depthTexture,0);let tt=j.__webglTexture,Y=ie(A);if(A.depthTexture.format===Zr)bt(A)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,tt,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,tt,0);else if(A.depthTexture.format===ho)bt(A)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,tt,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function yt(D){let A=n.get(D),H=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){let j=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),j){let tt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,j.removeEventListener("dispose",tt)};j.addEventListener("dispose",tt),A.__depthDisposeCallback=tt}A.__boundDepthTexture=j}if(D.depthTexture&&!A.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let j=D.texture.mipmaps;j&&j.length>0?Pt(A.__webglFramebuffer[0],D):Pt(A.__webglFramebuffer,D)}else if(H){A.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[j]),A.__webglDepthbuffer[j]===void 0)A.__webglDepthbuffer[j]=r.createRenderbuffer(),Ot(A.__webglDepthbuffer[j],D,!1);else{let tt=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Y=A.__webglDepthbuffer[j];r.bindRenderbuffer(r.RENDERBUFFER,Y),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,Y)}}else{let j=D.texture.mipmaps;if(j&&j.length>0?e.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=r.createRenderbuffer(),Ot(A.__webglDepthbuffer,D,!1);else{let tt=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Y=A.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Y),r.framebufferRenderbuffer(r.FRAMEBUFFER,tt,r.RENDERBUFFER,Y)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}function $t(D,A,H){let j=n.get(D);A!==void 0&&xt(j.__webglFramebuffer,D,D.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),H!==void 0&&yt(D)}function k(D){let A=D.texture,H=n.get(D),j=n.get(A);D.addEventListener("dispose",T);let tt=D.textures,Y=D.isWebGLCubeRenderTarget===!0,mt=tt.length>1;if(mt||(j.__webglTexture===void 0&&(j.__webglTexture=r.createTexture()),j.__version=A.version,o.memory.textures++),Y){H.__webglFramebuffer=[];for(let st=0;st<6;st++)if(A.mipmaps&&A.mipmaps.length>0){H.__webglFramebuffer[st]=[];for(let gt=0;gt<A.mipmaps.length;gt++)H.__webglFramebuffer[st][gt]=r.createFramebuffer()}else H.__webglFramebuffer[st]=r.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){H.__webglFramebuffer=[];for(let st=0;st<A.mipmaps.length;st++)H.__webglFramebuffer[st]=r.createFramebuffer()}else H.__webglFramebuffer=r.createFramebuffer();if(mt)for(let st=0,gt=tt.length;st<gt;st++){let St=n.get(tt[st]);St.__webglTexture===void 0&&(St.__webglTexture=r.createTexture(),o.memory.textures++)}if(D.samples>0&&bt(D)===!1){H.__webglMultisampledFramebuffer=r.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let st=0;st<tt.length;st++){let gt=tt[st];H.__webglColorRenderbuffer[st]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,H.__webglColorRenderbuffer[st]);let St=s.convert(gt.format,gt.colorSpace),nt=s.convert(gt.type),ut=_(gt.internalFormat,St,nt,gt.colorSpace,D.isXRRenderTarget===!0),Wt=ie(D);r.renderbufferStorageMultisample(r.RENDERBUFFER,Wt,ut,D.width,D.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+st,r.RENDERBUFFER,H.__webglColorRenderbuffer[st])}r.bindRenderbuffer(r.RENDERBUFFER,null),D.depthBuffer&&(H.__webglDepthRenderbuffer=r.createRenderbuffer(),Ot(H.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Y){e.bindTexture(r.TEXTURE_CUBE_MAP,j.__webglTexture),At(r.TEXTURE_CUBE_MAP,A);for(let st=0;st<6;st++)if(A.mipmaps&&A.mipmaps.length>0)for(let gt=0;gt<A.mipmaps.length;gt++)xt(H.__webglFramebuffer[st][gt],D,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+st,gt);else xt(H.__webglFramebuffer[st],D,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);m(A)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(mt){for(let st=0,gt=tt.length;st<gt;st++){let St=tt[st],nt=n.get(St),ut=r.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ut=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ut,nt.__webglTexture),At(ut,St),xt(H.__webglFramebuffer,D,St,r.COLOR_ATTACHMENT0+st,ut,0),m(St)&&p(ut)}e.unbindTexture()}else{let st=r.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(st=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(st,j.__webglTexture),At(st,A),A.mipmaps&&A.mipmaps.length>0)for(let gt=0;gt<A.mipmaps.length;gt++)xt(H.__webglFramebuffer[gt],D,A,r.COLOR_ATTACHMENT0,st,gt);else xt(H.__webglFramebuffer,D,A,r.COLOR_ATTACHMENT0,st,0);m(A)&&p(st),e.unbindTexture()}D.depthBuffer&&yt(D)}function Gt(D){let A=D.textures;for(let H=0,j=A.length;H<j;H++){let tt=A[H];if(m(tt)){let Y=y(D),mt=n.get(tt).__webglTexture;e.bindTexture(Y,mt),p(Y),e.unbindTexture()}}}let Et=[],Rt=[];function wt(D){if(D.samples>0){if(bt(D)===!1){let A=D.textures,H=D.width,j=D.height,tt=r.COLOR_BUFFER_BIT,Y=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,mt=n.get(D),st=A.length>1;if(st)for(let St=0;St<A.length;St++)e.bindFramebuffer(r.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+St,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,mt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+St,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer);let gt=D.texture.mipmaps;gt&&gt.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let St=0;St<A.length;St++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(tt|=r.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(tt|=r.STENCIL_BUFFER_BIT)),st){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,mt.__webglColorRenderbuffer[St]);let nt=n.get(A[St]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,nt,0)}r.blitFramebuffer(0,0,H,j,0,0,H,j,tt,r.NEAREST),l===!0&&(Et.length=0,Rt.length=0,Et.push(r.COLOR_ATTACHMENT0+St),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Et.push(Y),Rt.push(Y),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Rt)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Et))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),st)for(let St=0;St<A.length;St++){e.bindFramebuffer(r.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+St,r.RENDERBUFFER,mt.__webglColorRenderbuffer[St]);let nt=n.get(A[St]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,mt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+St,r.TEXTURE_2D,nt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let A=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[A])}}}function ie(D){return Math.min(i.maxSamples,D.samples)}function bt(D){let A=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function lt(D){let A=o.render.frame;h.get(D)!==A&&(h.set(D,A),D.update())}function dt(D,A){let H=D.colorSpace,j=D.format,tt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||H!==rn&&H!==zn&&(ce.getTransfer(H)===ye?(j!==gn||tt!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),A}function Nt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=C,this.resetTextureUnits=L,this.setTexture2D=F,this.setTexture2DArray=P,this.setTexture3D=z,this.setTextureCube=O,this.rebindTextures=$t,this.setupRenderTarget=k,this.updateRenderTargetMipmap=Gt,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=bt}function b1(r,t){function e(n,i=zn){let s,o=ce.getTransfer(i);if(n===ui)return r.UNSIGNED_BYTE;if(n===jl)return r.UNSIGNED_SHORT_4_4_4_4;if(n===$l)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Cu)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Iu)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Au)return r.BYTE;if(n===Ru)return r.SHORT;if(n===lo)return r.UNSIGNED_SHORT;if(n===Zl)return r.INT;if(n===Ts)return r.UNSIGNED_INT;if(n===Tn)return r.FLOAT;if(n===fi)return r.HALF_FLOAT;if(n===Pu)return r.ALPHA;if(n===Lu)return r.RGB;if(n===gn)return r.RGBA;if(n===Zr)return r.DEPTH_COMPONENT;if(n===ho)return r.DEPTH_STENCIL;if(n===uo)return r.RED;if(n===Jl)return r.RED_INTEGER;if(n===Du)return r.RG;if(n===Ql)return r.RG_INTEGER;if(n===tc)return r.RGBA_INTEGER;if(n===ga||n===xa||n===ya||n===_a)if(o===ye)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ga)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ya)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ga)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ya)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_a)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ec||n===nc||n===ic||n===sc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ec)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ic)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rc||n===oc||n===ac)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===rc||n===oc)return o===ye?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ac)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===lc||n===cc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===yc||n===_c||n===vc||n===Mc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===lc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_c)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mc)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bc||n===wc||n===Sc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===bc)return o===ye?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ec||n===Tc||n===Ac||n===Rc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ec)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Tc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ac)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===co?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var w1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S1=`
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

}`,ef=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ia(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new we({vertexShader:w1,fragmentShader:S1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new On(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nf=class extends Mi{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new ef,p={},y=e.getContextAttributes(),_=null,v=null,b=[],w=[],T=new kt,S=null,M=new We;M.viewport=new ue;let E=new We;E.viewport=new ue;let R=[M,E],L=new Nl,C=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let J=b[q];return J===void 0&&(J=new Qr,b[q]=J),J.getTargetRaySpace()},this.getControllerGrip=function(q){let J=b[q];return J===void 0&&(J=new Qr,b[q]=J),J.getGripSpace()},this.getHand=function(q){let J=b[q];return J===void 0&&(J=new Qr,b[q]=J),J.getHandSpace()};function F(q){let J=w.indexOf(q.inputSource);if(J===-1)return;let xt=b[J];xt!==void 0&&(xt.update(q.inputSource,q.frame,c||o),xt.dispatchEvent({type:q.type,data:q.inputSource}))}function P(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",P),i.removeEventListener("inputsourceschange",z);for(let q=0;q<b.length;q++){let J=w[q];J!==null&&(w[q]=null,b[q].disconnect(J))}C=null,N=null,m.reset();for(let q in p)delete p[q];t.setRenderTarget(_),f=null,d=null,u=null,i=null,v=null,Ut.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(_=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",P),i.addEventListener("inputsourceschange",z),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Ot=null,Pt=null;y.depth&&(Pt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=y.stencil?ho:Zr,Ot=y.stencil?co:Ts);let yt={colorFormat:e.RGBA8,depthFormat:Pt,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(yt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Mn(d.textureWidth,d.textureHeight,{format:gn,type:ui,depthTexture:new na(d.textureWidth,d.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let xt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,xt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Mn(f.framebufferWidth,f.framebufferHeight,{format:gn,type:ui,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Ut.setContext(i),Ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(q){for(let J=0;J<q.removed.length;J++){let xt=q.removed[J],Ot=w.indexOf(xt);Ot>=0&&(w[Ot]=null,b[Ot].disconnect(xt))}for(let J=0;J<q.added.length;J++){let xt=q.added[J],Ot=w.indexOf(xt);if(Ot===-1){for(let yt=0;yt<b.length;yt++)if(yt>=w.length){w.push(xt),Ot=yt;break}else if(w[yt]===null){w[yt]=xt,Ot=yt;break}if(Ot===-1)break}let Pt=b[Ot];Pt&&Pt.connect(xt)}}let O=new U,W=new U;function $(q,J,xt){O.setFromMatrixPosition(J.matrixWorld),W.setFromMatrixPosition(xt.matrixWorld);let Ot=O.distanceTo(W),Pt=J.projectionMatrix.elements,yt=xt.projectionMatrix.elements,$t=Pt[14]/(Pt[10]-1),k=Pt[14]/(Pt[10]+1),Gt=(Pt[9]+1)/Pt[5],Et=(Pt[9]-1)/Pt[5],Rt=(Pt[8]-1)/Pt[0],wt=(yt[8]+1)/yt[0],ie=$t*Rt,bt=$t*wt,lt=Ot/(-Rt+wt),dt=lt*-Rt;if(J.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(dt),q.translateZ(lt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Pt[10]===-1)q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let Nt=$t+lt,D=k+lt,A=ie-dt,H=bt+(Ot-dt),j=Gt*k/D*Nt,tt=Et*k/D*Nt;q.projectionMatrix.makePerspective(A,H,j,tt,Nt,D),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function it(q,J){J===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(J.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let J=q.near,xt=q.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(xt=m.depthFar)),L.near=E.near=M.near=J,L.far=E.far=M.far=xt,(C!==L.near||N!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),C=L.near,N=L.far),L.layers.mask=q.layers.mask|6,M.layers.mask=L.layers.mask&3,E.layers.mask=L.layers.mask&5;let Ot=q.parent,Pt=L.cameras;it(L,Ot);for(let yt=0;yt<Pt.length;yt++)it(Pt[yt],Ot);Pt.length===2?$(L,M,E):L.projectionMatrix.copy(M.projectionMatrix),At(q,L,Ot)};function At(q,J,xt){xt===null?q.matrix.copy(J.matrixWorld):(q.matrix.copy(xt.matrixWorld),q.matrix.invert(),q.matrix.multiply(J.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(J.projectionMatrix),q.projectionMatrixInverse.copy(J.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=js*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(q){return p[q]};let Ht=null;function Jt(q,J){if(h=J.getViewerPose(c||o),g=J,h!==null){let xt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Ot=!1;xt.length!==L.cameras.length&&(L.cameras.length=0,Ot=!0);for(let k=0;k<xt.length;k++){let Gt=xt[k],Et=null;if(f!==null)Et=f.getViewport(Gt);else{let wt=u.getViewSubImage(d,Gt);Et=wt.viewport,k===0&&(t.setRenderTargetTextures(v,wt.colorTexture,wt.depthStencilTexture),t.setRenderTarget(v))}let Rt=R[k];Rt===void 0&&(Rt=new We,Rt.layers.enable(k),Rt.viewport=new ue,R[k]=Rt),Rt.matrix.fromArray(Gt.transform.matrix),Rt.matrix.decompose(Rt.position,Rt.quaternion,Rt.scale),Rt.projectionMatrix.fromArray(Gt.projectionMatrix),Rt.projectionMatrixInverse.copy(Rt.projectionMatrix).invert(),Rt.viewport.set(Et.x,Et.y,Et.width,Et.height),k===0&&(L.matrix.copy(Rt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ot===!0&&L.cameras.push(Rt)}let Pt=i.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let k=u.getDepthInformation(xt[0]);k&&k.isValid&&k.texture&&m.init(k,i.renderState)}if(Pt&&Pt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let k=0;k<xt.length;k++){let Gt=xt[k].camera;if(Gt){let Et=p[Gt];Et||(Et=new ia,p[Gt]=Et);let Rt=u.getCameraImage(Gt);Et.sourceTexture=Rt}}}}for(let xt=0;xt<b.length;xt++){let Ot=w[xt],Pt=b[xt];Ot!==null&&Pt!==void 0&&Pt.update(Ot,J,c||o)}Ht&&Ht(q,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}let Ut=new Dm;Ut.setAnimationLoop(Jt),this.setAnimationLoop=function(q){Ht=q},this.dispose=function(){}}},mr=new wn,E1=new ht;function T1(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,zu(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ve&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ve&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),_=y.envMap,v=y.envMapRotation;_&&(m.envMap.value=_,mr.copy(v),mr.x*=-1,mr.y*=-1,mr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(mr.y*=-1,mr.z*=-1),m.envMapRotation.value.setFromMatrix4(E1.makeRotationFromEuler(mr)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ve&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function A1(r,t,e,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let v=_.program;n.uniformBlockBinding(y,v)}function c(y,_){let v=i[y.id];v===void 0&&(g(y),v=h(y),i[y.id]=v,y.addEventListener("dispose",m));let b=_.program;n.updateUBOMapping(y,b);let w=t.render.frame;s[y.id]!==w&&(d(y),s[y.id]=w)}function h(y){let _=u();y.__bindingPointIndex=_;let v=r.createBuffer(),b=y.__size,w=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,b,w),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,_,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let _=i[y.id],v=y.uniforms,b=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let w=0,T=v.length;w<T;w++){let S=Array.isArray(v[w])?v[w]:[v[w]];for(let M=0,E=S.length;M<E;M++){let R=S[M];if(f(R,w,M,b)===!0){let L=R.__offset,C=Array.isArray(R.value)?R.value:[R.value],N=0;for(let F=0;F<C.length;F++){let P=C[F],z=x(P);typeof P=="number"||typeof P=="boolean"?(R.__data[0]=P,r.bufferSubData(r.UNIFORM_BUFFER,L+N,R.__data)):P.isMatrix3?(R.__data[0]=P.elements[0],R.__data[1]=P.elements[1],R.__data[2]=P.elements[2],R.__data[3]=0,R.__data[4]=P.elements[3],R.__data[5]=P.elements[4],R.__data[6]=P.elements[5],R.__data[7]=0,R.__data[8]=P.elements[6],R.__data[9]=P.elements[7],R.__data[10]=P.elements[8],R.__data[11]=0):(P.toArray(R.__data,N),N+=z.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,L,R.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(y,_,v,b){let w=y.value,T=_+"_"+v;if(b[T]===void 0)return typeof w=="number"||typeof w=="boolean"?b[T]=w:b[T]=w.clone(),!0;{let S=b[T];if(typeof w=="number"||typeof w=="boolean"){if(S!==w)return b[T]=w,!0}else if(S.equals(w)===!1)return S.copy(w),!0}return!1}function g(y){let _=y.uniforms,v=0,b=16;for(let T=0,S=_.length;T<S;T++){let M=Array.isArray(_[T])?_[T]:[_[T]];for(let E=0,R=M.length;E<R;E++){let L=M[E],C=Array.isArray(L.value)?L.value:[L.value];for(let N=0,F=C.length;N<F;N++){let P=C[N],z=x(P),O=v%b,W=O%z.boundary,$=O+W;v+=W,$!==0&&b-$<z.storage&&(v+=b-$),L.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=z.storage}}}let w=v%b;return w>0&&(v+=b-w),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){let _=y.target;_.removeEventListener("dispose",m);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),r.deleteBuffer(i[_.id]),delete i[_.id],delete s[_.id]}function p(){for(let y in i)r.deleteBuffer(i[y]);o=[],i={},s={}}return{bind:l,update:c,dispose:p}}var Fc=class{constructor(t={}){let{canvas:e=sm(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ns,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,b=!1;this._outputColorSpace=Pe;let w=0,T=0,S=null,M=-1,E=null,R=new ue,L=new ue,C=null,N=new rt(0),F=0,P=e.width,z=e.height,O=1,W=null,$=null,it=new ue(0,0,P,z),At=new ue(0,0,P,z),Ht=!1,Jt=new io,Ut=!1,q=!1,J=new ht,xt=new U,Ot=new ue,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yt=!1;function $t(){return S===null?O:1}let k=n;function Gt(I,V){return e.getContext(I,V)}try{let I={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",ot,!1),k===null){let V="webgl2";if(k=Gt(V,I),k===null)throw Gt(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Et,Rt,wt,ie,bt,lt,dt,Nt,D,A,H,j,tt,Y,mt,st,gt,St,nt,ut,Wt,Ft,_t,ee;function B(){Et=new q_(k),Et.init(),Ft=new b1(k,Et),Rt=new O_(k,Et,t,Ft),wt=new v1(k,Et),Rt.reversedDepthBuffer&&d&&wt.buffers.depth.setReversed(!0),ie=new K_(k),bt=new a1,lt=new M1(k,Et,wt,bt,Rt,Ft,ie),dt=new B_(v),Nt=new W_(v),D=new tx(k),_t=new F_(k,D),A=new X_(k,D,ie,_t),H=new j_(k,A,D,ie),nt=new Z_(k,Rt,lt),st=new z_(bt),j=new o1(v,dt,Nt,Et,Rt,_t,st),tt=new T1(v,bt),Y=new c1,mt=new m1(Et),St=new N_(v,dt,Nt,wt,H,f,l),gt=new y1(v,H,Rt),ee=new A1(k,ie,Rt,wt),ut=new k_(k,Et,ie),Wt=new Y_(k,Et,ie),ie.programs=j.programs,v.capabilities=Rt,v.extensions=Et,v.properties=bt,v.renderLists=Y,v.shadowMap=gt,v.state=wt,v.info=ie}B();let ct=new nf(v,k);this.xr=ct,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let I=Et.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Et.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(I){I!==void 0&&(O=I,this.setSize(P,z,!1))},this.getSize=function(I){return I.set(P,z)},this.setSize=function(I,V,X=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=I,z=V,e.width=Math.floor(I*O),e.height=Math.floor(V*O),X===!0&&(e.style.width=I+"px",e.style.height=V+"px"),this.setViewport(0,0,I,V)},this.getDrawingBufferSize=function(I){return I.set(P*O,z*O).floor()},this.setDrawingBufferSize=function(I,V,X){P=I,z=V,O=X,e.width=Math.floor(I*X),e.height=Math.floor(V*X),this.setViewport(0,0,I,V)},this.getCurrentViewport=function(I){return I.copy(R)},this.getViewport=function(I){return I.copy(it)},this.setViewport=function(I,V,X,K){I.isVector4?it.set(I.x,I.y,I.z,I.w):it.set(I,V,X,K),wt.viewport(R.copy(it).multiplyScalar(O).round())},this.getScissor=function(I){return I.copy(At)},this.setScissor=function(I,V,X,K){I.isVector4?At.set(I.x,I.y,I.z,I.w):At.set(I,V,X,K),wt.scissor(L.copy(At).multiplyScalar(O).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(I){wt.setScissorTest(Ht=I)},this.setOpaqueSort=function(I){W=I},this.setTransparentSort=function(I){$=I},this.getClearColor=function(I){return I.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(I=!0,V=!0,X=!0){let K=0;if(I){let G=!1;if(S!==null){let at=S.texture.format;G=at===tc||at===Ql||at===Jl}if(G){let at=S.texture.type,vt=at===ui||at===Ts||at===lo||at===co||at===jl||at===$l,Lt=St.getClearColor(),Tt=St.getClearAlpha(),Yt=Lt.r,Zt=Lt.g,Bt=Lt.b;vt?(g[0]=Yt,g[1]=Zt,g[2]=Bt,g[3]=Tt,k.clearBufferuiv(k.COLOR,0,g)):(x[0]=Yt,x[1]=Zt,x[2]=Bt,x[3]=Tt,k.clearBufferiv(k.COLOR,0,x))}else K|=k.COLOR_BUFFER_BIT}V&&(K|=k.DEPTH_BUFFER_BIT),X&&(K|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),St.dispose(),Y.dispose(),mt.dispose(),bt.dispose(),dt.dispose(),Nt.dispose(),H.dispose(),_t.dispose(),ee.dispose(),j.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",xi),ct.removeEventListener("sessionend",Ad),Os.stop()};function pt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let I=ie.autoReset,V=gt.enabled,X=gt.autoUpdate,K=gt.needsUpdate,G=gt.type;B(),ie.autoReset=I,gt.enabled=V,gt.autoUpdate=X,gt.needsUpdate=K,gt.type=G}function ot(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function et(I){let V=I.target;V.removeEventListener("dispose",et),Dt(V)}function Dt(I){te(I),bt.remove(I)}function te(I){let V=bt.get(I).programs;V!==void 0&&(V.forEach(function(X){j.releaseProgram(X)}),I.isShaderMaterial&&j.releaseShaderCache(I))}this.renderBufferDirect=function(I,V,X,K,G,at){V===null&&(V=Pt);let vt=G.isMesh&&G.matrixWorld.determinant()<0,Lt=W0(I,V,X,K,G);wt.setMaterial(K,vt);let Tt=X.index,Yt=1;if(K.wireframe===!0){if(Tt=A.getWireframeAttribute(X),Tt===void 0)return;Yt=2}let Zt=X.drawRange,Bt=X.attributes.position,le=Zt.start*Yt,ve=(Zt.start+Zt.count)*Yt;at!==null&&(le=Math.max(le,at.start*Yt),ve=Math.min(ve,(at.start+at.count)*Yt)),Tt!==null?(le=Math.max(le,0),ve=Math.min(ve,Tt.count)):Bt!=null&&(le=Math.max(le,0),ve=Math.min(ve,Bt.count));let Ne=ve-le;if(Ne<0||Ne===1/0)return;_t.setup(G,K,Lt,X,Tt);let Ee,be=ut;if(Tt!==null&&(Ee=D.get(Tt),be=Wt,be.setIndex(Ee)),G.isMesh)K.wireframe===!0?(wt.setLineWidth(K.wireframeLinewidth*$t()),be.setMode(k.LINES)):be.setMode(k.TRIANGLES);else if(G.isLine){let qt=K.linewidth;qt===void 0&&(qt=1),wt.setLineWidth(qt*$t()),G.isLineSegments?be.setMode(k.LINES):G.isLineLoop?be.setMode(k.LINE_LOOP):be.setMode(k.LINE_STRIP)}else G.isPoints?be.setMode(k.POINTS):G.isSprite&&be.setMode(k.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)$r("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),be.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Et.get("WEBGL_multi_draw"))be.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let qt=G._multiDrawStarts,Ce=G._multiDrawCounts,pe=G._multiDrawCount,Ln=Tt?D.get(Tt).bytesPerElement:1,Pr=bt.get(K).currentProgram.getUniforms();for(let Dn=0;Dn<pe;Dn++)Pr.setValue(k,"_gl_DrawID",Dn),be.render(qt[Dn]/Ln,Ce[Dn])}else if(G.isInstancedMesh)be.renderInstances(le,Ne,G.count);else if(X.isInstancedBufferGeometry){let qt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ce=Math.min(X.instanceCount,qt);be.renderInstances(le,Ne,Ce)}else be.render(le,Ne)};function Se(I,V,X){I.transparent===!0&&I.side===Te&&I.forceSinglePass===!1?(I.side=Ve,I.needsUpdate=!0,Xa(I,V,X),I.side=Fn,I.needsUpdate=!0,Xa(I,V,X),I.side=Te):Xa(I,V,X)}this.compile=function(I,V,X=null){X===null&&(X=I),p=mt.get(X),p.init(V),_.push(p),X.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),I!==X&&I.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();let K=new Set;return I.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let at=G.material;if(at)if(Array.isArray(at))for(let vt=0;vt<at.length;vt++){let Lt=at[vt];Se(Lt,X,G),K.add(Lt)}else Se(at,X,G),K.add(at)}),p=_.pop(),K},this.compileAsync=function(I,V,X=null){let K=this.compile(I,V,X);return new Promise(G=>{function at(){if(K.forEach(function(vt){bt.get(vt).currentProgram.isReady()&&K.delete(vt)}),K.size===0){G(I);return}setTimeout(at,10)}Et.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let ge=null;function Oi(I){ge&&ge(I)}function xi(){Os.stop()}function Ad(){Os.start()}let Os=new Dm;Os.setAnimationLoop(Oi),typeof self<"u"&&Os.setContext(self),this.setAnimationLoop=function(I){ge=I,ct.setAnimationLoop(I),I===null?Os.stop():Os.start()},ct.addEventListener("sessionstart",xi),ct.addEventListener("sessionend",Ad),this.render=function(I,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(V),V=ct.getCamera()),I.isScene===!0&&I.onBeforeRender(v,I,V,S),p=mt.get(I,_.length),p.init(V),_.push(p),J.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Jt.setFromProjectionMatrix(J,ri,V.reversedDepth),q=this.localClippingEnabled,Ut=st.init(this.clippingPlanes,q),m=Y.get(I,y.length),m.init(),y.push(m),ct.enabled===!0&&ct.isPresenting===!0){let at=v.xr.getDepthSensingMesh();at!==null&&kh(at,V,-1/0,v.sortObjects)}kh(I,V,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(W,$),yt=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,yt&&St.addToRenderList(m,I),this.info.render.frame++,Ut===!0&&st.beginShadows();let X=p.state.shadowsArray;gt.render(X,I,V),Ut===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=m.opaque,G=m.transmissive;if(p.setupLights(),V.isArrayCamera){let at=V.cameras;if(G.length>0)for(let vt=0,Lt=at.length;vt<Lt;vt++){let Tt=at[vt];Cd(K,G,I,Tt)}yt&&St.render(I);for(let vt=0,Lt=at.length;vt<Lt;vt++){let Tt=at[vt];Rd(m,I,Tt,Tt.viewport)}}else G.length>0&&Cd(K,G,I,V),yt&&St.render(I),Rd(m,I,V);S!==null&&T===0&&(lt.updateMultisampleRenderTarget(S),lt.updateRenderTargetMipmap(S)),I.isScene===!0&&I.onAfterRender(v,I,V),_t.resetDefaultState(),M=-1,E=null,_.pop(),_.length>0?(p=_[_.length-1],Ut===!0&&st.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function kh(I,V,X,K){if(I.visible===!1)return;if(I.layers.test(V.layers)){if(I.isGroup)X=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(V);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Jt.intersectsSprite(I)){K&&Ot.setFromMatrixPosition(I.matrixWorld).applyMatrix4(J);let vt=H.update(I),Lt=I.material;Lt.visible&&m.push(I,vt,Lt,X,Ot.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Jt.intersectsObject(I))){let vt=H.update(I),Lt=I.material;if(K&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Ot.copy(I.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Ot.copy(vt.boundingSphere.center)),Ot.applyMatrix4(I.matrixWorld).applyMatrix4(J)),Array.isArray(Lt)){let Tt=vt.groups;for(let Yt=0,Zt=Tt.length;Yt<Zt;Yt++){let Bt=Tt[Yt],le=Lt[Bt.materialIndex];le&&le.visible&&m.push(I,vt,le,X,Ot.z,Bt)}}else Lt.visible&&m.push(I,vt,Lt,X,Ot.z,null)}}let at=I.children;for(let vt=0,Lt=at.length;vt<Lt;vt++)kh(at[vt],V,X,K)}function Rd(I,V,X,K){let G=I.opaque,at=I.transmissive,vt=I.transparent;p.setupLightsView(X),Ut===!0&&st.setGlobalState(v.clippingPlanes,X),K&&wt.viewport(R.copy(K)),G.length>0&&qa(G,V,X),at.length>0&&qa(at,V,X),vt.length>0&&qa(vt,V,X),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Cd(I,V,X,K){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new Mn(1,1,{generateMipmaps:!0,type:Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float")?fi:ui,minFilter:hi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));let at=p.state.transmissionRenderTarget[K.id],vt=K.viewport||R;at.setSize(vt.z*v.transmissionResolutionScale,vt.w*v.transmissionResolutionScale);let Lt=v.getRenderTarget(),Tt=v.getActiveCubeFace(),Yt=v.getActiveMipmapLevel();v.setRenderTarget(at),v.getClearColor(N),F=v.getClearAlpha(),F<1&&v.setClearColor(16777215,.5),v.clear(),yt&&St.render(X);let Zt=v.toneMapping;v.toneMapping=ns;let Bt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),Ut===!0&&st.setGlobalState(v.clippingPlanes,K),qa(I,X,K),lt.updateMultisampleRenderTarget(at),lt.updateRenderTargetMipmap(at),Et.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let ve=0,Ne=V.length;ve<Ne;ve++){let Ee=V[ve],be=Ee.object,qt=Ee.geometry,Ce=Ee.material,pe=Ee.group;if(Ce.side===Te&&be.layers.test(K.layers)){let Ln=Ce.side;Ce.side=Ve,Ce.needsUpdate=!0,Id(be,X,K,qt,Ce,pe),Ce.side=Ln,Ce.needsUpdate=!0,le=!0}}le===!0&&(lt.updateMultisampleRenderTarget(at),lt.updateRenderTargetMipmap(at))}v.setRenderTarget(Lt,Tt,Yt),v.setClearColor(N,F),Bt!==void 0&&(K.viewport=Bt),v.toneMapping=Zt}function qa(I,V,X){let K=V.isScene===!0?V.overrideMaterial:null;for(let G=0,at=I.length;G<at;G++){let vt=I[G],Lt=vt.object,Tt=vt.geometry,Yt=vt.group,Zt=vt.material;Zt.allowOverride===!0&&K!==null&&(Zt=K),Lt.layers.test(X.layers)&&Id(Lt,V,X,Tt,Zt,Yt)}}function Id(I,V,X,K,G,at){I.onBeforeRender(v,V,X,K,G,at),I.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),G.onBeforeRender(v,V,X,K,I,at),G.transparent===!0&&G.side===Te&&G.forceSinglePass===!1?(G.side=Ve,G.needsUpdate=!0,v.renderBufferDirect(X,V,K,G,I,at),G.side=Fn,G.needsUpdate=!0,v.renderBufferDirect(X,V,K,G,I,at),G.side=Te):v.renderBufferDirect(X,V,K,G,I,at),I.onAfterRender(v,V,X,K,G,at)}function Xa(I,V,X){V.isScene!==!0&&(V=Pt);let K=bt.get(I),G=p.state.lights,at=p.state.shadowsArray,vt=G.state.version,Lt=j.getParameters(I,G.state,at,V,X),Tt=j.getProgramCacheKey(Lt),Yt=K.programs;K.environment=I.isMeshStandardMaterial?V.environment:null,K.fog=V.fog,K.envMap=(I.isMeshStandardMaterial?Nt:dt).get(I.envMap||K.environment),K.envMapRotation=K.environment!==null&&I.envMap===null?V.environmentRotation:I.envMapRotation,Yt===void 0&&(I.addEventListener("dispose",et),Yt=new Map,K.programs=Yt);let Zt=Yt.get(Tt);if(Zt!==void 0){if(K.currentProgram===Zt&&K.lightsStateVersion===vt)return Ld(I,Lt),Zt}else Lt.uniforms=j.getUniforms(I),I.onBeforeCompile(Lt,v),Zt=j.acquireProgram(Lt,Tt),Yt.set(Tt,Zt),K.uniforms=Lt.uniforms;let Bt=K.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Bt.clippingPlanes=st.uniform),Ld(I,Lt),K.needsLights=X0(I),K.lightsStateVersion=vt,K.needsLights&&(Bt.ambientLightColor.value=G.state.ambient,Bt.lightProbe.value=G.state.probe,Bt.directionalLights.value=G.state.directional,Bt.directionalLightShadows.value=G.state.directionalShadow,Bt.spotLights.value=G.state.spot,Bt.spotLightShadows.value=G.state.spotShadow,Bt.rectAreaLights.value=G.state.rectArea,Bt.ltc_1.value=G.state.rectAreaLTC1,Bt.ltc_2.value=G.state.rectAreaLTC2,Bt.pointLights.value=G.state.point,Bt.pointLightShadows.value=G.state.pointShadow,Bt.hemisphereLights.value=G.state.hemi,Bt.directionalShadowMap.value=G.state.directionalShadowMap,Bt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Bt.spotShadowMap.value=G.state.spotShadowMap,Bt.spotLightMatrix.value=G.state.spotLightMatrix,Bt.spotLightMap.value=G.state.spotLightMap,Bt.pointShadowMap.value=G.state.pointShadowMap,Bt.pointShadowMatrix.value=G.state.pointShadowMatrix),K.currentProgram=Zt,K.uniformsList=null,Zt}function Pd(I){if(I.uniformsList===null){let V=I.currentProgram.getUniforms();I.uniformsList=go.seqWithValue(V.seq,I.uniforms)}return I.uniformsList}function Ld(I,V){let X=bt.get(I);X.outputColorSpace=V.outputColorSpace,X.batching=V.batching,X.batchingColor=V.batchingColor,X.instancing=V.instancing,X.instancingColor=V.instancingColor,X.instancingMorph=V.instancingMorph,X.skinning=V.skinning,X.morphTargets=V.morphTargets,X.morphNormals=V.morphNormals,X.morphColors=V.morphColors,X.morphTargetsCount=V.morphTargetsCount,X.numClippingPlanes=V.numClippingPlanes,X.numIntersection=V.numClipIntersection,X.vertexAlphas=V.vertexAlphas,X.vertexTangents=V.vertexTangents,X.toneMapping=V.toneMapping}function W0(I,V,X,K,G){V.isScene!==!0&&(V=Pt),lt.resetTextureUnits();let at=V.fog,vt=K.isMeshStandardMaterial?V.environment:null,Lt=S===null?v.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:rn,Tt=(K.isMeshStandardMaterial?Nt:dt).get(K.envMap||vt),Yt=K.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Zt=!!X.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Bt=!!X.morphAttributes.position,le=!!X.morphAttributes.normal,ve=!!X.morphAttributes.color,Ne=ns;K.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Ne=v.toneMapping);let Ee=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,be=Ee!==void 0?Ee.length:0,qt=bt.get(K),Ce=p.state.lights;if(Ut===!0&&(q===!0||I!==E)){let dn=I===E&&K.id===M;st.setState(K,I,dn)}let pe=!1;K.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==Ce.state.version||qt.outputColorSpace!==Lt||G.isBatchedMesh&&qt.batching===!1||!G.isBatchedMesh&&qt.batching===!0||G.isBatchedMesh&&qt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&qt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&qt.instancing===!1||!G.isInstancedMesh&&qt.instancing===!0||G.isSkinnedMesh&&qt.skinning===!1||!G.isSkinnedMesh&&qt.skinning===!0||G.isInstancedMesh&&qt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&qt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&qt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&qt.instancingMorph===!1&&G.morphTexture!==null||qt.envMap!==Tt||K.fog===!0&&qt.fog!==at||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==st.numPlanes||qt.numIntersection!==st.numIntersection)||qt.vertexAlphas!==Yt||qt.vertexTangents!==Zt||qt.morphTargets!==Bt||qt.morphNormals!==le||qt.morphColors!==ve||qt.toneMapping!==Ne||qt.morphTargetsCount!==be)&&(pe=!0):(pe=!0,qt.__version=K.version);let Ln=qt.currentProgram;pe===!0&&(Ln=Xa(K,V,G));let Pr=!1,Dn=!1,Uo=!1,Ie=Ln.getUniforms(),Xn=qt.uniforms;if(wt.useProgram(Ln.program)&&(Pr=!0,Dn=!0,Uo=!0),K.id!==M&&(M=K.id,Dn=!0),Pr||E!==I){wt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Ie.setValue(k,"projectionMatrix",I.projectionMatrix),Ie.setValue(k,"viewMatrix",I.matrixWorldInverse);let _n=Ie.map.cameraPosition;_n!==void 0&&_n.setValue(k,xt.setFromMatrixPosition(I.matrixWorld)),Rt.logarithmicDepthBuffer&&Ie.setValue(k,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Ie.setValue(k,"isOrthographic",I.isOrthographicCamera===!0),E!==I&&(E=I,Dn=!0,Uo=!0)}if(G.isSkinnedMesh){Ie.setOptional(k,G,"bindMatrix"),Ie.setOptional(k,G,"bindMatrixInverse");let dn=G.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),Ie.setValue(k,"boneTexture",dn.boneTexture,lt))}G.isBatchedMesh&&(Ie.setOptional(k,G,"batchingTexture"),Ie.setValue(k,"batchingTexture",G._matricesTexture,lt),Ie.setOptional(k,G,"batchingIdTexture"),Ie.setValue(k,"batchingIdTexture",G._indirectTexture,lt),Ie.setOptional(k,G,"batchingColorTexture"),G._colorsTexture!==null&&Ie.setValue(k,"batchingColorTexture",G._colorsTexture,lt));let Yn=X.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&nt.update(G,X,Ln),(Dn||qt.receiveShadow!==G.receiveShadow)&&(qt.receiveShadow=G.receiveShadow,Ie.setValue(k,"receiveShadow",G.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Xn.envMap.value=Tt,Xn.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&V.environment!==null&&(Xn.envMapIntensity.value=V.environmentIntensity),Dn&&(Ie.setValue(k,"toneMappingExposure",v.toneMappingExposure),qt.needsLights&&q0(Xn,Uo),at&&K.fog===!0&&tt.refreshFogUniforms(Xn,at),tt.refreshMaterialUniforms(Xn,K,O,z,p.state.transmissionRenderTarget[I.id]),go.upload(k,Pd(qt),Xn,lt)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(go.upload(k,Pd(qt),Xn,lt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Ie.setValue(k,"center",G.center),Ie.setValue(k,"modelViewMatrix",G.modelViewMatrix),Ie.setValue(k,"normalMatrix",G.normalMatrix),Ie.setValue(k,"modelMatrix",G.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let dn=K.uniformsGroups;for(let _n=0,Oh=dn.length;_n<Oh;_n++){let zs=dn[_n];ee.update(zs,Ln),ee.bind(zs,Ln)}}return Ln}function q0(I,V){I.ambientLightColor.needsUpdate=V,I.lightProbe.needsUpdate=V,I.directionalLights.needsUpdate=V,I.directionalLightShadows.needsUpdate=V,I.pointLights.needsUpdate=V,I.pointLightShadows.needsUpdate=V,I.spotLights.needsUpdate=V,I.spotLightShadows.needsUpdate=V,I.rectAreaLights.needsUpdate=V,I.hemisphereLights.needsUpdate=V}function X0(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(I,V,X){let K=bt.get(I);K.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),bt.get(I.texture).__webglTexture=V,bt.get(I.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:X,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,V){let X=bt.get(I);X.__webglFramebuffer=V,X.__useDefaultFramebuffer=V===void 0};let Y0=k.createFramebuffer();this.setRenderTarget=function(I,V=0,X=0){S=I,w=V,T=X;let K=!0,G=null,at=!1,vt=!1;if(I){let Tt=bt.get(I);if(Tt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(k.FRAMEBUFFER,null),K=!1;else if(Tt.__webglFramebuffer===void 0)lt.setupRenderTarget(I);else if(Tt.__hasExternalTextures)lt.rebindTextures(I,bt.get(I.texture).__webglTexture,bt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Bt=I.depthTexture;if(Tt.__boundDepthTexture!==Bt){if(Bt!==null&&bt.has(Bt)&&(I.width!==Bt.image.width||I.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");lt.setupDepthRenderbuffer(I)}}let Yt=I.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(vt=!0);let Zt=bt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Zt[V])?G=Zt[V][X]:G=Zt[V],at=!0):I.samples>0&&lt.useMultisampledRTT(I)===!1?G=bt.get(I).__webglMultisampledFramebuffer:Array.isArray(Zt)?G=Zt[X]:G=Zt,R.copy(I.viewport),L.copy(I.scissor),C=I.scissorTest}else R.copy(it).multiplyScalar(O).floor(),L.copy(At).multiplyScalar(O).floor(),C=Ht;if(X!==0&&(G=Y0),wt.bindFramebuffer(k.FRAMEBUFFER,G)&&K&&wt.drawBuffers(I,G),wt.viewport(R),wt.scissor(L),wt.setScissorTest(C),at){let Tt=bt.get(I.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+V,Tt.__webglTexture,X)}else if(vt){let Tt=V;for(let Yt=0;Yt<I.textures.length;Yt++){let Zt=bt.get(I.textures[Yt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Yt,Zt.__webglTexture,X,Tt)}}else if(I!==null&&X!==0){let Tt=bt.get(I.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Tt.__webglTexture,X)}M=-1},this.readRenderTargetPixels=function(I,V,X,K,G,at,vt,Lt=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=bt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&vt!==void 0&&(Tt=Tt[vt]),Tt){wt.bindFramebuffer(k.FRAMEBUFFER,Tt);try{let Yt=I.textures[Lt],Zt=Yt.format,Bt=Yt.type;if(!Rt.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Rt.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=I.width-K&&X>=0&&X<=I.height-G&&(I.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Lt),k.readPixels(V,X,K,G,Ft.convert(Zt),Ft.convert(Bt),at))}finally{let Yt=S!==null?bt.get(S).__webglFramebuffer:null;wt.bindFramebuffer(k.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(I,V,X,K,G,at,vt,Lt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=bt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&vt!==void 0&&(Tt=Tt[vt]),Tt)if(V>=0&&V<=I.width-K&&X>=0&&X<=I.height-G){wt.bindFramebuffer(k.FRAMEBUFFER,Tt);let Yt=I.textures[Lt],Zt=Yt.format,Bt=Yt.type;if(!Rt.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Rt.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let le=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,le),k.bufferData(k.PIXEL_PACK_BUFFER,at.byteLength,k.STREAM_READ),I.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Lt),k.readPixels(V,X,K,G,Ft.convert(Zt),Ft.convert(Bt),0);let ve=S!==null?bt.get(S).__webglFramebuffer:null;wt.bindFramebuffer(k.FRAMEBUFFER,ve);let Ne=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await rm(k,Ne,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,le),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,at),k.deleteBuffer(le),k.deleteSync(Ne),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,V=null,X=0){let K=Math.pow(2,-X),G=Math.floor(I.image.width*K),at=Math.floor(I.image.height*K),vt=V!==null?V.x:0,Lt=V!==null?V.y:0;lt.setTexture2D(I,0),k.copyTexSubImage2D(k.TEXTURE_2D,X,0,0,vt,Lt,G,at),wt.unbindTexture()};let K0=k.createFramebuffer(),Z0=k.createFramebuffer();this.copyTextureToTexture=function(I,V,X=null,K=null,G=0,at=null){at===null&&(G!==0?($r("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),at=G,G=0):at=0);let vt,Lt,Tt,Yt,Zt,Bt,le,ve,Ne,Ee=I.isCompressedTexture?I.mipmaps[at]:I.image;if(X!==null)vt=X.max.x-X.min.x,Lt=X.max.y-X.min.y,Tt=X.isBox3?X.max.z-X.min.z:1,Yt=X.min.x,Zt=X.min.y,Bt=X.isBox3?X.min.z:0;else{let Yn=Math.pow(2,-G);vt=Math.floor(Ee.width*Yn),Lt=Math.floor(Ee.height*Yn),I.isDataArrayTexture?Tt=Ee.depth:I.isData3DTexture?Tt=Math.floor(Ee.depth*Yn):Tt=1,Yt=0,Zt=0,Bt=0}K!==null?(le=K.x,ve=K.y,Ne=K.z):(le=0,ve=0,Ne=0);let be=Ft.convert(V.format),qt=Ft.convert(V.type),Ce;V.isData3DTexture?(lt.setTexture3D(V,0),Ce=k.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(lt.setTexture2DArray(V,0),Ce=k.TEXTURE_2D_ARRAY):(lt.setTexture2D(V,0),Ce=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,V.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,V.unpackAlignment);let pe=k.getParameter(k.UNPACK_ROW_LENGTH),Ln=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Pr=k.getParameter(k.UNPACK_SKIP_PIXELS),Dn=k.getParameter(k.UNPACK_SKIP_ROWS),Uo=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Ee.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ee.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Yt),k.pixelStorei(k.UNPACK_SKIP_ROWS,Zt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Bt);let Ie=I.isDataArrayTexture||I.isData3DTexture,Xn=V.isDataArrayTexture||V.isData3DTexture;if(I.isDepthTexture){let Yn=bt.get(I),dn=bt.get(V),_n=bt.get(Yn.__renderTarget),Oh=bt.get(dn.__renderTarget);wt.bindFramebuffer(k.READ_FRAMEBUFFER,_n.__webglFramebuffer),wt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Oh.__webglFramebuffer);for(let zs=0;zs<Tt;zs++)Ie&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,bt.get(I).__webglTexture,G,Bt+zs),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,bt.get(V).__webglTexture,at,Ne+zs)),k.blitFramebuffer(Yt,Zt,vt,Lt,le,ve,vt,Lt,k.DEPTH_BUFFER_BIT,k.NEAREST);wt.bindFramebuffer(k.READ_FRAMEBUFFER,null),wt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(G!==0||I.isRenderTargetTexture||bt.has(I)){let Yn=bt.get(I),dn=bt.get(V);wt.bindFramebuffer(k.READ_FRAMEBUFFER,K0),wt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Z0);for(let _n=0;_n<Tt;_n++)Ie?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Yn.__webglTexture,G,Bt+_n):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Yn.__webglTexture,G),Xn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,dn.__webglTexture,at,Ne+_n):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,dn.__webglTexture,at),G!==0?k.blitFramebuffer(Yt,Zt,vt,Lt,le,ve,vt,Lt,k.COLOR_BUFFER_BIT,k.NEAREST):Xn?k.copyTexSubImage3D(Ce,at,le,ve,Ne+_n,Yt,Zt,vt,Lt):k.copyTexSubImage2D(Ce,at,le,ve,Yt,Zt,vt,Lt);wt.bindFramebuffer(k.READ_FRAMEBUFFER,null),wt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Xn?I.isDataTexture||I.isData3DTexture?k.texSubImage3D(Ce,at,le,ve,Ne,vt,Lt,Tt,be,qt,Ee.data):V.isCompressedArrayTexture?k.compressedTexSubImage3D(Ce,at,le,ve,Ne,vt,Lt,Tt,be,Ee.data):k.texSubImage3D(Ce,at,le,ve,Ne,vt,Lt,Tt,be,qt,Ee):I.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,at,le,ve,vt,Lt,be,qt,Ee.data):I.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,at,le,ve,Ee.width,Ee.height,be,Ee.data):k.texSubImage2D(k.TEXTURE_2D,at,le,ve,vt,Lt,be,qt,Ee);k.pixelStorei(k.UNPACK_ROW_LENGTH,pe),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ln),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Pr),k.pixelStorei(k.UNPACK_SKIP_ROWS,Dn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Uo),at===0&&V.generateMipmaps&&k.generateMipmap(Ce),wt.unbindTexture()},this.initRenderTarget=function(I){bt.get(I).__webglFramebuffer===void 0&&lt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?lt.setTextureCube(I,0):I.isData3DTexture?lt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?lt.setTexture2DArray(I,0):lt.setTexture2D(I,0),wt.unbindTexture()},this.resetState=function(){w=0,T=0,S=null,wt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var $e=()=>new U,Bn=()=>new Vt,is=Xt.clamp,Oc=Math.LN2,rf=r=>Math.atan2(Math.sin(r),Math.cos(r)),_o={turn:{walk:.115,run:.145,stop:.07,air:.55,max:8.5,acc:75},speed:{start:.1,run:.17,stop:.085,brake:.15},lean:{fwd:.62,side:.6,max:[.22,.19,.19],freq:1.7,zeta:.58},lead:{chest:.34,head:.95,max:.62,freq:3.6,zeta:.85},bounce:{freq:2.1,zeta:.38,arm:1,elbow:1.3,head:.55,spine:.5},land:{half:.16},step:{far:.045,sec:.25,lift:.038}},As={freq:2.9,zeta:.26,gain:.34,side:1.25,limit:.024,turn:.5},R1={casual:1,bikini:1.1,pareo:1.1,hoodie:1.1,knit:1.1,cafe:1.2,pajama:1,dress:1.35,sundress:1.15,office:1.35,coat:1.6,yukata:1.8,sport:1.7};function Om(r,t,e,n,i){let s=2*Oc/n,o=r-e,a=t+o*s,l=Math.exp(-s*i);return[l*(o+a*i)+e,l*(t-a*s*i)]}var yo=class{constructor(t,e){this.w=2*Math.PI*t,this.z=e,this.x=this.v=0}to(t,e){let n=Math.max(1,Math.ceil(e/.008)),i=e/n;for(let s=0;s<n;s++)this.v+=(this.w*this.w*(t-this.x)-2*this.z*this.w*this.v)*i,this.x+=this.v*i;return this.x}reset(){this.x=this.v=0}},C1=(r,t)=>{let e=r.w<0?-1:1,n=Math.hypot(r.x,r.y,r.z);return n<1e-7?t.set(2*e*r.x,2*e*r.y,2*e*r.z):t.set(r.x,r.y,r.z).multiplyScalar(e*2*Math.atan2(n,e*r.w)/n)},I1=(r,t)=>{let e=r.length();if(e<1e-7)return t.set(r.x/2,r.y/2,r.z/2,1).normalize();let n=Math.sin(e/2)/e;return t.set(r.x*n,r.y*n,r.z*n,Math.cos(e/2))},of=(r,t,e)=>C1(P1.copy(t).invert().premultiply(r),e),P1=Bn(),L1=Bn(),Rs=$e(),af=class extends ro{interpolate_(t,e,n,i){let s=super.interpolate_(t,e,n,i),o=1/Math.hypot(s[0],s[1],s[2],s[3]);for(let a=0;a<4;a++)s[a]*=o;return s}};function zm(r){for(let t of r.tracks)if(t.ValueTypeName==="vector")t.setInterpolation(Xr);else if(t.ValueTypeName==="quaternion"){let e=t.values;for(let n=4;n<e.length;n+=4)if(e[n]*e[n-4]+e[n+1]*e[n-3]+e[n+2]*e[n-2]+e[n+3]*e[n-1]<0)for(let i=0;i<4;i++)e[n+i]*=-1;t.createInterpolant=function(n){return new af(this.times,this.values,4,n)}}}var zc=class{constructor(t){this.ch=t,this.half=0,this.live=!1,this.hips=t.bones.Hips,this.dt=1/60,this.list=Object.values(t.bones).filter(n=>!/^(Hair|Earring|Bust)/.test(n.name)).map(n=>({b:n,raw:n.quaternion.clone(),pos:n.position.clone(),o0:n.quaternion.clone(),o1:n.quaternion.clone(),t0:Bn(),x:$e(),v:$e()}));let e=this.hips.position;this.h={o0:e.clone(),o1:e.clone(),t0:$e(),x:$e(),v:$e()}}restore(){for(let t of this.list)t.b.quaternion.copy(t.raw),t.b.position.copy(t.pos)}before(){for(let t of this.list)t.t0.copy(t.b.quaternion);this.h.t0.copy(this.hips.position)}after(t,e,n){for(let a of this.list)a.raw.copy(a.b.quaternion),a.pos.copy(a.b.position);let i=e>0,s=this.h,o=t||1/60;if(i){this.half=e,this.live=!0;for(let a of this.list)of(a.o0,a.t0,a.x),of(a.o0,a.o1,a.v).divideScalar(this.dt),a.v.sub(of(a.raw,a.t0,Rs).divideScalar(o)).clampLength(0,7);s.x.copy(s.o0).sub(s.t0),s.v.copy(s.o0).sub(s.o1).divideScalar(this.dt).sub(Rs.copy(this.hips.position).sub(s.t0).divideScalar(o)).clampLength(0,2.5)}if(i&&(s.half=e),n){this.live=!0,this.half=this.half||.08,s.half=_o.land.half;let a=this.hips.parent.getWorldQuaternion(Bn()).invert();Rs.copy(n.v).applyQuaternion(a),s.v.add(Rs),s.x.addScaledVector(Rs,-(n.t||0))}if(this.live){let a=2*Oc/this.half,l=Math.exp(-a*t),c=0,h=(u,d)=>{Rs.copy(d).addScaledVector(u,a),u.addScaledVector(Rs,t).multiplyScalar(l),d.addScaledVector(Rs,-a*t).multiplyScalar(l),c=Math.max(c,u.lengthSq(),d.lengthSq()*.003)};for(let u of this.list)h(u.x,u.v),u.b.quaternion.premultiply(I1(u.x,L1));if(a=2*Oc/s.half,l=Math.exp(-a*t),h(s.x,s.v),this.hips.position.add(s.x),c<1e-8){this.live=!1,this.half=0;for(let u of this.list)u.x.set(0,0,0),u.v.set(0,0,0);s.x.set(0,0,0),s.v.set(0,0,0)}}for(let a of this.list)a.o1.copy(a.o0),a.o0.copy(a.b.quaternion);s.o1.copy(s.o0),s.o0.copy(this.hips.position),this.dt=o}},Bc=class{constructor(t){this.ch=t;let e=_o;this.p=new yo(e.lean.freq,e.lean.zeta),this.r=new yo(e.lean.freq,e.lean.zeta),this.l=new yo(e.lead.freq,e.lead.zeta),this.b=new yo(e.bounce.freq,e.bounce.zeta),this.on={fwd:0,side:0,lead:0},this.reset()}reset(){for(let t of[this.p,this.r,this.l,this.b])t.reset();this.y=null,this.lag=this.lagV=0}turn(t,e){let n=t.parent.getWorldQuaternion(Bn());t.quaternion.premultiply(n.clone().invert().multiply(e).multiply(n)),t.updateMatrixWorld(!0)}apply(t){let e=this.ch,n=e.bones,i=_o,s=e.go||{},o=i.lean.max,a=e.root.getWorldQuaternion(Bn()),l=e.seated()?0:1,c=this.p.to(is((s.acc||0)/9.8*i.lean.fwd,-o[1],o[0])*l,t),h=this.r.to(is((s.vel||0)*(s.spin||0)/9.8*i.lean.side,-o[2],o[2])*l,t),u=this.l.to(is((s.err||0)*.75,-i.lead.max,i.lead.max)*l,t),d=n.Hips.getWorldPosition($e()),f=d.y;(this.y===null||Math.abs(f-this.y)>.6)&&(this.y=f,this.lag=0,this.lagV=0,this.vy=0);let g=Math.max(1,Math.ceil(t/.008)),x=t/g,m=this.b.w,p=t>0?(f-this.y)/t:0,y=is(p-(this.vy||0),-3.2,3.2)/g;for(let M=0;M<g;M++)this.lagV+=(-m*m*this.lag-2*this.b.z*m*this.lagV)*x-y,this.lag+=this.lagV*x;this.vy=p,this.y=f;let _=.14*Math.tanh(this.lag/.14)*l;this.e=_;let v=$e().set(0,0,1).applyQuaternion(a),b=$e().set(1,0,0).applyQuaternion(a),w=$e().set(0,1,0),T=(M,E,R=0)=>Bn().setFromAxisAngle(w,R).multiply(Bn().setFromAxisAngle(v,-E)).multiply(Bn().setFromAxisAngle(b,M));if(Math.abs(c)+Math.abs(h)+Math.abs(u)+Math.abs(_)<1e-5)return this.now=null,!1;let S=e.root.position;d.sub(S).applyQuaternion(T(c*.55,h*.75)).add(S),n.Hips.position.copy(n.Hips.parent.worldToLocal(d)),this.turn(n.Hips,T(c*.55,h*.75,u*.1)),this.turn(n.Spine,T(c*.25-_*i.bounce.spine*.5,h*.15,u*i.lead.chest*.5)),this.turn(n.Chest,T(c*.2-_*i.bounce.spine*.5,h*.1,u*i.lead.chest*.5)),this.turn(n.Neck,T(-c*.35-_*i.bounce.head*.4,-h*.4)),this.turn(n.Head,T(-c*.35-_*i.bounce.head*.6,-h*.4)),this.head=u*i.lead.head;for(let[M,E]of[["L",1],["R",-1]]){let R=is(_*i.bounce.arm+Math.abs(c)*.25,-.05,.22);this.turn(n["UpperArm_"+M],T(c*-.5,-E*R)),this.turn(n["LowerArm_"+M],T(-Math.abs(_)*i.bounce.elbow-Math.abs(c)*.4,0))}return!0}},Hc=class{constructor(){this.reset(0)}reset(t){this.yaw=t,this.spin=0,this.sp=0,this.ac=0,this.err=0}update(t,e,n,i,s){let o=_o,a=is(this.sp/3.2,0,1),l=e===null?0:rf(e-this.yaw);if(e!==null){let x=this.yaw,m=this.spin,p=s?o.turn.air:o.turn.walk+(o.turn.run-o.turn.walk)*a,y=Om(x,m,x+l,p,t)[1];this.spin=is(is(y,m-o.turn.acc*t,m+o.turn.acc*t),-o.turn.max,o.turn.max),this.yaw=x+(m+this.spin)/2*t,l=rf(e-this.yaw)}else this.spin*=Math.pow(.5,t/o.turn.stop),this.yaw+=this.spin*t;if(this.yaw=rf(this.yaw),this.err=l,s){let x=Math.sin(this.yaw)*i.x+Math.cos(this.yaw)*i.z;i.x+=(Math.sin(this.yaw)*Math.max(x,n*.5)-i.x)*(1-Math.exp(-1.6*t))*(e===null?0:1),i.z+=(Math.cos(this.yaw)*Math.max(x,n*.5)-i.z)*(1-Math.exp(-1.6*t))*(e===null?0:1),this.sp=Math.max(0,x),this.ac=0;return}let c=n*is((Math.cos(l)+.55)/1.35,.1,1),h=c>this.sp,u=o.speed,d=h?n>1.8?u.run:u.start:u.stop+(u.brake-u.stop)*a;[this.sp,this.ac]=Om(this.sp,this.ac,c,d,t),this.sp=Math.max(0,this.sp);let f=2*Oc/u.stop;this.rest=Math.max(0,2*this.sp/f+this.ac/f/f+this.sp/13);let g=1-Math.exp(-13*t);i.x+=(Math.sin(this.yaw)*this.sp-i.x)*g,i.z+=(Math.cos(this.yaw)*this.sp-i.z)*g,e===null&&this.sp<.01&&(i.x*=.7,i.z*=.7)}},Vc=class{constructor(t,e){this.ch=t,this.list=e.bones.filter(n=>/^Bust/.test(n.n)&&t.bones[n.n]).map(n=>{let i=t.bones[n.n];return{bone:i,len:Math.hypot(...n.t.map((s,o)=>s-n.h[o])),rest:i.quaternion.clone(),pos:i.position.clone(),g:$e(),g0:$e(),v0:$e(),x:$e(),v:$e()}})}goal(t,e){return t.bone.quaternion.copy(t.rest),t.bone.position.copy(t.pos),t.bone.updateMatrixWorld(!0),t.bone.localToWorld(e.set(0,t.len,0))}reset(){for(let t of this.list)this.goal(t,t.g),t.g0.copy(t.g),t.v0.set(0,0,0),t.x.set(0,0,0),t.v.set(0,0,0)}update(t){if(t<=0)return;let e=R1[this.ch.wear?.id]||1,n=2*Math.PI*As.freq*Math.sqrt(e),i=2*As.zeta*Math.sqrt(e)*n,s=As.limit/e,o=Math.max(1,Math.ceil(t/.004)),a=t/o,l=$e(),c=$e(),h=$e(),u=this.ch.root.getWorldQuaternion(Bn()),d=u.clone().invert();for(let f of this.list){this.goal(f,f.g),f.g.distanceTo(f.g0)>.6&&(f.g0.copy(f.g),f.v0.set(0,0,0),f.x.set(0,0,0),f.v.set(0,0,0));let g=c.copy(f.g).sub(f.g0).divideScalar(t),x=l.copy(g).sub(f.v0).clampLength(0,3.2).applyQuaternion(d).multiplyScalar(As.gain/e/o);f.v0.copy(g),f.g0.copy(f.g),x.x*=.6,x.z*=.45;for(let w=0;w<o;w++){let T=f.x.lengthSq()/(s*s),S=n*n*(1+.6*T);f.v.sub(x),h.set(f.x.x*As.side,f.x.y,f.x.z*As.side).multiplyScalar(-S).addScaledVector(f.v,-i*(1+.4*T)),f.v.addScaledVector(h,a),f.x.addScaledVector(f.v,a)}let m=f.x.length(),p=m>1e-7?1.25*s*Math.tanh(m/(1.25*s))/m:1;if(h.copy(f.x).multiplyScalar(p).applyQuaternion(u),f.out=m*p,m<1e-6)continue;let y=f.bone.getWorldPosition($e()),_=f.g.clone().sub(y).normalize(),v=f.g.clone().addScaledVector(h,As.turn).sub(y).normalize(),b=Bn().setFromUnitVectors(_,v).multiply(f.bone.getWorldQuaternion(Bn()));f.bone.quaternion.copy(f.bone.parent.getWorldQuaternion(Bn()).invert().multiply(b)),f.bone.position.copy(f.bone.parent.worldToLocal(y.addScaledVector(h,1-As.turn))),f.bone.updateMatrixWorld(!0)}}};var lf=Xt.clamp,fE=Xt.damp,D1=Xt.smoothstep,cf=r=>Math.atan2(Math.sin(r),Math.cos(r)),di={height:.44,front:.408,near:1.9,side:.3,turn:.2,slow:2.2,change:[9,16]},vo=class{constructor({ch:t,P:e,D:n,world:i}){Object.assign(this,{ch:t,P:e,D:n,world:i}),this.left={x:0,z:0},this.reset()}reset(){this.state=null,this.seat=null,this.t=0,this.ch.chair=null,this.ch.seatTop=void 0}get busy(){return this.state!==null}loops(t){let e=this.ch.wear,n=e?.now&&(e.now.h.kneel||/^(bikini|pareo)$/.test(e.id)),i=n?t.loops.filter(s=>s!=="ChairLean"):t.loops;return i.length?i:["Chair"]}foot(t){return{x:t.x+Math.sin(t.yaw)*di.front,z:t.z+Math.cos(t.yaw)*di.front}}spot(t){let e=this.P.pos;if(t.of)return t;if(t.round){let o=Math.atan2(e.x-t.x,e.z-t.z);return{...t,yaw:o,u:0,of:t}}let n=(e.x-t.x)*Math.cos(t.yaw)-(e.z-t.z)*Math.sin(t.yaw),i=Math.max(0,(t.w||.4)/2-di.side),s=lf(n,-i,i);return{...t,x:t.x+Math.cos(t.yaw)*s,z:t.z-Math.sin(t.yaw)*s,y:t.y??this.world().height(t.x,t.z)+t.h,u:s,of:t}}near(){let t=this.P.pos,e=null,n=9;for(let i of this.world().seats||[]){if(Math.hypot(i.x-t.x,i.z-t.z)>di.near+(i.w||.4))continue;let s=this.spot(i),o=this.foot(s);if(Math.hypot(s.x-t.x,s.z-t.z)>di.near)continue;let l=Math.hypot(o.x-t.x,o.z-t.z);l<n&&(n=l,e=s)}return e}use(t=this.near()){return!t||this.busy?!1:(t=this.spot(t),this.seat=t,this.state="walk",this.t=0,this.side=null,!0)}way(){let t=this.seat,e=this.P.pos,n=this.foot(t),i=e.x-t.x,s=e.z-t.z,o=Math.cos(t.yaw),a=Math.sin(t.yaw),l=i*o-s*a,c=i*a+s*o,h=(x,m)=>({x:t.x+x*o+m*a,z:t.z-x*a+m*o});if(c>.3||Math.abs(l)<.1&&c>.2)return{...n,last:!0};let u=t.u||0,d=(t.w||.4)/2,f=l+u;this.side||=f>=0?1:-1;let g=this.side*(d+.5)-u;return Math.abs(f)<d+.36?h(g,Math.min(c,-.1)-.02):h(g-this.side*.02,.52)}update(t,e){let{ch:n,P:i,D:s,seat:o,state:a}=this;if(!a)return!1;if(this.t+=t,a==="walk"){if(e.go||this.t>9)return this.reset(),!1;let c=this.way(),h=Math.hypot(c.x-i.pos.x,c.z-i.pos.z);return c.last&&h<.42?(this.state="align",this.t=0,this.v={x:i.vel.x,z:i.vel.z},this.wy=0,this.hl=di.turn*(Math.hypot(this.v.x,this.v.z)<.5?di.slow:1),this.align(t)):(e.auto={dir:Math.atan2(c.x-i.pos.x,c.z-i.pos.z),top:c.last?lf(h*2.4,.45,1.42):1.3},!1)}if(a==="align")return e.go&&this.t>.1?(s.reset(i.yaw),this.reset(),!1):this.align(t);i.vel.set(0,0,0);let l=n.cur;if(!/^Chair/.test(l||""))return this.reset(),s.reset(i.yaw),!1;if(a==="sit"){let c=this.rest;if(c){let h=this.foot(o),u=2*Math.LN2/.16,d=Math.exp(-u*t),f=(g,x)=>{let m=x+g*u;return[d*(g+m*t),d*(x-m*u*t)]};[c.x,c.v.x]=f(c.x,c.v.x),[c.z,c.v.z]=f(c.z,c.v.z),[c.a,c.w]=f(c.a,c.w),i.pos.x=h.x+c.x,i.pos.z=h.z+c.z,i.yaw=cf(o.yaw+c.a),s.reset(i.yaw),Math.abs(c.x)+Math.abs(c.z)+Math.abs(c.a)<1e-5&&(this.rest=null)}if(e.go||e.jump)return n.rise(1.45),this.state="up",!0;if(l!=="ChairDown"){this.wait=(this.wait??11)-t;let h=this.loops(o);if(this.wait<0&&h.length>1){let u=h.indexOf(l);n.play(h[(u+1)%h.length],.55),this.wait=di.change[0]+(di.change[1]-di.change[0])*Math.random()}}}return!0}align(t){let{ch:e,P:n,D:i,seat:s}=this,o=this.foot(s),a=2*Math.LN2/this.hl,l=Math.exp(-a*t),c=(f,g,x)=>{let m=f-x,p=g+m*a;return[l*(m+p*t)+x,l*(g-p*a*t)]};[n.pos.x,this.v.x]=c(n.pos.x,this.v.x,o.x),[n.pos.z,this.v.z]=c(n.pos.z,this.v.z,o.z);let h=cf(n.yaw-s.yaw),[u,d]=c(h,lf(this.wy,-7,7),0);if(this.wy=d,n.yaw=cf(s.yaw+u),n.vel.set(0,0,0),e.speed=Math.hypot(this.v.x,this.v.z),this.left={x:o.x-n.pos.x,z:o.z-n.pos.z},Math.abs(u)<.05&&Math.hypot(n.pos.x-o.x,n.pos.z-o.z)<.015&&this.t>.3){this.rest={x:n.pos.x-o.x,z:n.pos.z-o.z,a:u,v:{...this.v},w:this.wy},i.reset(n.yaw),this.state="sit",this.wait=7;let f=this.world(),g=f.height(o.x,o.z),x=s.y??f.height(s.x,s.z)+s.h;e.chair={top:x,seat:s,loop:this.loops(s)[0],box:{x:(s.of||s).x,z:(s.of||s).z,s:Math.sin(s.yaw),c:Math.cos(s.yaw),w:(s.w||.4)/2+.05,d:s.d??.21,top:x}},e.seatTop=x,e.emote="Sit",e.sit(),this.onsit?.(s)}return!0}static drop(t){let e=t.chair;if(!e||!/^Chair/.test(t.cur||""))return 0;let n=e.top-t.root.position.y-di.height;if(t.cur!=="ChairDown")return n;let i=t.act.ChairDown;return n*D1(i.time/i.getClip().duration,.22,.7)}};var Le=()=>new U,De=()=>new Vt,ba=new U(0,1,0),Gc=new Vt,ss=Xt.damp,pi=Xt.clamp,bo=Math.PI/180,Bm=32*bo,U1=36*bo,N1=115.19*bo,F1=[.006,-.106],Wc=[.092,-.048],k1=[.03,.062],O1={sag:[8,.5],early:.3,soft:26,slack:.018,even:1},Mo={cap:40,soft:8,fold:1.9,lift:[.02,.2],toe:.5},qc=class{constructor(t){this.ch=t,this.o=O1,this.on=this.stand=1,this.tilt=0,this.kn=0,this.drop=0,this.reach=0,this.stride=1,this.pace=1,this.n=Le().set(0,1,0),this.legs=["L","R"].map(e=>({up:t.bones["UpperLeg_"+e],half:t.bones["LegHalf_"+e],low:t.bones["LowerLeg_"+e],foot:t.bones["Foot_"+e],toe:t.bones["Toe_"+e],H:Le(),K:Le(),A:Le(),T:Le(),q:De()})),this.flat={height:()=>0,sole:()=>0}}normal(t,e,n,i,s=.06){i.set(t.height(e-s,n)-t.height(e+s,n),2*s,t.height(e,n-s)-t.height(e,n+s)).normalize();let o=Math.acos(pi(i.y,-1,1));return o>Bm&&i.lerp(ba,1-Bm/o).normalize(),i}raise(t){let e=this.ch.wear?.lift||0;return e?((this.up?.G!==t||this.up.h!==e)&&(this.up={G:t,h:e,height:(n,i)=>t.height(n,i)+e,sole:(n,i)=>t.sole(n,i)+e}),this.up):t}turn(t,e){let n=t.getWorldQuaternion(De()),i=t.parent.getWorldQuaternion(De()).invert();t.quaternion.copy(i.multiply(e.clone().multiply(n)))}tame(t,e){if(this.tamed=ss(this.tamed||0,e?1:0,8,t),this.tamed<.01)return;let n=this.ch,i=this.raise(n.ground||this.flat),s=Le().set(0,0,1).applyQuaternion(n.root.quaternion),o=Mo.cap*bo,a=Mo.soft*bo,l=Xt.smoothstep;for(let c of this.legs){let h=c.up.getWorldPosition(Le()),u=c.low.getWorldPosition(Le()),d=c.foot.getWorldPosition(Le()),f=h.distanceTo(u),g=u.clone().sub(h).divideScalar(f),x=Math.acos(pi(-g.y,-1,1)),m=x-o;if(m<=0)continue;let p=this.tamed*l(g.dot(s),0,.3)*l(d.y-i.height(d.x,d.z)-Wc[0],Mo.lift[0],Mo.lift[1]),y=(m-a*(1-Math.exp(-m/a)))*p;if(y<1e-4)continue;let _=Le().set(g.z,0,-g.x).normalize(),v=De().setFromAxisAngle(_,y),b=y*Mo.fold,w=c.low.getWorldQuaternion(De()),T=c.foot.getWorldQuaternion(De());this.turn(c.half,Gc.clone().slerp(v,.5)),this.turn(c.up,v),c.up.updateMatrixWorld(!0),c.low.quaternion.copy(c.up.getWorldQuaternion(De()).invert().multiply(De().setFromAxisAngle(_,b).multiply(w))),c.low.updateMatrixWorld(!0),c.foot.quaternion.copy(c.low.getWorldQuaternion(De()).invert().multiply(De().setFromAxisAngle(_,b*Mo.toe).multiply(T))),c.foot.updateMatrixWorld(!0)}}update(t,{ground:e,lie:n,kneel:i}){let s=this.ch,o=this.raise(e||this.flat),a=s.root.position,l=s.wear?.stride??1,c=o.height(a.x,a.z),h=a.y-c;s.air=h,this.stand=ss(this.stand,n?0:1,14,t),this.on=this.stand*(1-Xt.smoothstep(h,.06,.42)),this.tilt=ss(this.tilt,n?1:0,8,t);let u=this.normal(o,a.x,a.z,this.n,.3),d=u.clone().applyQuaternion(s.root.quaternion.clone().invert());s.model.quaternion.copy(Gc).slerp(De().setFromUnitVectors(ba,d),this.tilt),s.model.position.y=this.tilt*((o.sole(a.x-.3,a.z)+o.sole(a.x+.3,a.z)+o.sole(a.x,a.z-.3)+o.sole(a.x,a.z+.3))/4-c);let f=this.tilt*(s.wear?.lift||0);if(s.model.position.y-=f,s.root.updateMatrixWorld(!0),this.kn=ss(this.kn,i?1:0,8,t),this.kn>.02){let P=0,z=a.y+s.model.position.y,O=Le();for(let W of this.legs)P=Math.min(P,W.low.getWorldPosition(O).y-z-.055,W.foot.getWorldPosition(O).y-z-.038,W.toe.getWorldPosition(O).y-z-.02);P<0&&(s.model.position.y-=P*this.kn,s.root.updateMatrixWorld(!0))}let g=Le().set(0,0,1).applyQuaternion(s.root.quaternion),x=Le().crossVectors(ba,g),m=Math.abs(Math.atan2(-(u.x*g.x+u.z*g.z),u.y))/bo;if(this.stride=ss(this.stride,pi(1-.018*(m-3),.5,1)*l,5,t),this.pace=pi(1-.012*(m-5),.65,1)*l,i||this.on<.002&&!n){this.drop=0,s.body.apply(t);for(let P of this.legs)P.last=null;return}let p=s.go,y=p?.air&&p.fall<.16?1-p.fall/.16:0;this.reach=y>this.reach?y:ss(this.reach,y,s.speed>.5?14:7,t),this.even=ss(this.even||0,s.speed<.3?Xt.smoothstep(m,12,30)*this.o.even:0,5,t);let _=1-this.stride*(1-this.even),v=0,b=1e9,w=s.root.quaternion.clone().multiply(s.model.quaternion).multiply(s.root.quaternion.clone().invert()),T=w.clone().invert(),S=ba.clone().applyQuaternion(w),M=P=>a.y+s.model.position.y+f-(S.x*(P.x-a.x)+S.z*(P.z-a.z))/S.y,E=P=>{let z=Le().set(0,1,0).applyQuaternion(T.clone().multiply(P.fw).multiply(this.rest(P)));return Math.atan2(z.dot(g),z.y)};for(let P of this.legs){P.up.getWorldPosition(P.H),P.low.getWorldPosition(P.K),P.foot.getWorldPosition(P.A),P.fw=P.foot.getWorldQuaternion(De());let z=E(P),O=z<0?F1:k1,W=Wc[0]-O[0],$=Wc[1]-O[1],it=P.A.clone().sub(a).dot(g)-(W*Math.sin(z)+$*Math.cos(z))+$,At=P.A.y-M(P.A)-(O[0]+W*Math.cos(z)-$*Math.sin(z));P.lift=h+Math.max(At,0),P.A0=P.A.clone(),P.A.addScaledVector(g,-(it-Wc[1])*_*this.on),P.h0=At}this.footwork(t,n,x);let R=Math.min(this.legs[0].h0,this.legs[1].h0);for(let P of this.legs){let z=P.h0,O=Le().set(P.A.x,a.y,P.A.z),W=this.normal(o,P.A.x,P.A.z,Le());P.q.copy(Gc).slerp(De().setFromUnitVectors(ba,W),this.on),P.T.copy(P.A).sub(O).applyQuaternion(P.q).add(O),P.T.y+=(o.sole(P.A.x,P.A.z)-c)*this.on+Math.max(-z,0)-Math.max(z,0)*this.reach*pi(1-(z-R-.14)/.1,0,1),P.a=P.H.distanceTo(P.K),P.b=P.K.distanceTo(P.A0),P.toA=P.toe.getWorldPosition(Le()).sub(P.A0).applyQuaternion(P.q),P.far=Math.max((P.a+P.b)*.9985,P.H.distanceTo(P.A0)),v+=(P.T.y-P.A.y-Math.max(-z,0))/2,b=Math.min(b,P.T.y+Math.sqrt(Math.max(P.far*P.far-(P.T.x-P.H.x)**2-(P.T.z-P.H.z)**2,.01))-P.H.y+P.lift*(1-this.o.early))}let L=Math.min(v,b);if(s.chair&&/^Chair/.test(s.cur||""))this.drop=vo.drop(s);else{let P=ss(this.drop,L,L<this.drop?this.o.sag[0]:h>.01?12:s.speed>.3?this.o.sag[1]:6,t);this.drop=Math.min(P,Math.max(b,Math.min(ss(this.drop,b,this.o.soft,t),b+this.o.slack)))}let C=s.bones.Hips,N=C.getWorldPosition(Le());N.y+=this.drop,C.position.copy(C.parent.worldToLocal(N)),C.updateMatrixWorld(!0);for(let P of this.legs)P.foot.getWorldPosition(P.A0);s.body.apply(t);let F=Le();for(let P of this.legs){let z=P.up.getWorldPosition(P.H),O=P.low.getWorldPosition(P.K);F.copy(P.A0);let W=P.foot.getWorldPosition(P.A0);P.T.addScaledVector(F.subVectors(W,F),1-this.on),P.heel=0;let $=P.T.clone(),it=P.toA.clone().add($),At=P.toA.clone().normalize(),Ht=this.solve(P,z,O,W);for(let J=0;J<4;J++){let xt=this.dorsi(Ht,At.clone().applyAxisAngle(x,P.heel))-U1;if(xt<.004&&P.heel<.004)break;P.heel=pi(P.heel+xt*.75,0,1),P.T.copy($).sub(it).applyAxisAngle(x,P.heel).add(it),Ht=this.solve(P,z,O,W)}P.heel*=this.on;let{qu:Jt,ql:Ut}=Ht,q=P.low.getWorldQuaternion(De());this.turn(P.half,Gc.clone().slerp(Jt,.5)),this.turn(P.up,Jt),P.up.updateMatrixWorld(!0),P.low.quaternion.copy(P.up.getWorldQuaternion(De()).invert().multiply(Ut.clone().multiply(q))),P.low.updateMatrixWorld(!0),P.foot.quaternion.copy(P.low.getWorldQuaternion(De()).invert().multiply(De().setFromAxisAngle(x,P.heel).multiply(P.q).multiply(P.fw))),P.foot.updateMatrixWorld(!0),P.heel>1e-4&&this.turn(P.toe,De().setFromAxisAngle(x,-P.heel)),P.up.updateMatrixWorld(!0)}}footwork(t,e,n){let i=this.ch,s=_o.step,o=i.go,a=i.cur,l=a==="Land"?i.act.Land.time:9,c=o&&!o.moving&&!o.air&&!e&&i.speed<1.15&&this.on>.97&&(!a||["Wave","Cheer","Bow","Think","Stretch","Land","Sign","Coin","Snap","ChairDown"].includes(a)),h=Le(),u=Le(),d=[0,0];c&&this.legs.forEach((f,g)=>{f.plant||=(f.last||f.A).clone(),d[g]=Math.hypot(f.A.x+o.rest.x-f.plant.x,f.A.z+o.rest.z-f.plant.z)}),this.legs.forEach((f,g)=>{let x=this.legs[1-g];if(f.off||=Le(),f.up2=0,c){let m=f.h0>.03&&i.speed>.25&&!(f.s>=0),p=_=>_*_*_*(_*(6*_-15)+10),y=l<.34?.3:s.far;if(!(f.s>=0)&&d[g]>y&&!(x.s>=0&&x.s<.7)&&(m||d[g]>=d[1-g]||x.s>=.7)&&(f.s=0,f.from=f.plant.clone(),f.high=pi(d[g]/.14,.7,1.25),m)){f.s=.3,f.high=0;let _=p(.3);f.from.sub(h.copy(f.A).add(o.rest).multiplyScalar(_)).divideScalar(1-_)}if(f.s>=0){f.s+=t/s.sec;let _=pi(f.s,0,1),v=p(_);f.plant.lerpVectors(f.from,h.copy(f.A).add(o.rest),v),f.up2=f.high*s.lift*Math.sin(Math.PI*_)**1.2,f.fw.premultiply(De().setFromAxisAngle(n,.55*f.high*Math.sin(Math.PI*_)*(1-_))),_>=1&&(f.s=-1)}f.off.set(f.plant.x-f.A.x,0,f.plant.z-f.A.z)}else if(i.pin==="LR"[g]){let m=f.toe.getWorldPosition(Le()).sub(f.A0).add(f.A);f.hold||=m.clone().add(f.off),f.off.set(f.hold.x-m.x,0,f.hold.z-m.z),f.plant=null,f.s=-1}else f.plant=null,f.s=-1,f.off.multiplyScalar(Math.pow(.5,t/(/^Chair/.test(a||"")?.2:.05)));i.pin!=="LR"[g]&&(f.hold=null),f.A.x+=f.off.x,f.A.z+=f.off.z,f.A.y+=f.up2,f.last=u.copy(f.A).clone()})}dorsi({shin:t},e){return N1-Math.acos(pi(-t.dot(e),-1,1))}rest(t){return t.r0||=De().setFromRotationMatrix(new ht().extractRotation(this.inv(t.foot)))}inv(t){let e=this.ch.skins[0].skeleton;return e.boneInverses[e.bones.indexOf(t)]}solve(t,e,n,i){let s=pi(e.distanceTo(t.T),Math.abs(t.a-t.b)+.02,t.a+t.b-1e-5),o=t.T.clone().sub(e).normalize(),a=De().setFromUnitVectors(i.clone().sub(e).normalize(),o),l=n.clone().sub(e).applyQuaternion(a),c=l.clone().addScaledVector(o,-l.dot(o));c.lengthSq()<1e-7&&c.set(0,0,1).applyQuaternion(this.ch.root.quaternion),c.normalize();let h=pi((t.a*t.a+s*s-t.b*t.b)/(2*t.a*s),-1,1),u=o.clone().multiplyScalar(t.a*h).addScaledVector(c,t.a*Math.sqrt(1-h*h)),d=De().setFromUnitVectors(l.normalize(),u.clone().normalize()).multiply(a),f=i.clone().sub(n).applyQuaternion(d).normalize(),g=t.T.clone().sub(e).sub(u).normalize();return{qu:d,ql:De().setFromUnitVectors(f,g).multiply(d),shin:g}}};function Cs(r,t=!1){let e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new de,c=0;for(let h=0;h<r.length;++h){let u=r[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<r.length;++d){let f=r[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=r[d].attributes.position.count}l.setIndex(u)}for(let h in s){let u=Hm(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let g=Hm(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Hm(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let o=new t(s),a=new Ct(o,e,n),l=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function hf(r,t){if(t===Uu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(t===fo||t===va){let e=r.getIndex();if(e===null){let o=[],a=r.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);r.setIndex(o),e=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=e.count-2,i=[];if(t===fo)for(let o=1;o<=n;o++)i.push(e.getX(0)),i.push(e.getX(o)),i.push(e.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(e.getX(o)),i.push(e.getX(o+1)),i.push(e.getX(o+2))):(i.push(e.getX(o+2)),i.push(e.getX(o+1)),i.push(e.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),r}var Xc=class extends Ai{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new xf(e)}),this.register(function(e){return new yf(e)}),this.register(function(e){return new Af(e)}),this.register(function(e){return new Rf(e)}),this.register(function(e){return new Cf(e)}),this.register(function(e){return new vf(e)}),this.register(function(e){return new Mf(e)}),this.register(function(e){return new bf(e)}),this.register(function(e){return new wf(e)}),this.register(function(e){return new gf(e)}),this.register(function(e){return new Sf(e)}),this.register(function(e){return new _f(e)}),this.register(function(e){return new Tf(e)}),this.register(function(e){return new Ef(e)}),this.register(function(e){return new pf(e)}),this.register(function(e){return new If(e)}),this.register(function(e){return new Pf(e)})}load(t,e,n,i){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ts.extractUrlBase(t);o=ts.resolveURL(c,this.path)}else o=ts.extractUrlBase(t);this.manager.itemStart(t);let a=function(c){i?i(c):console.error(c),s.manager.itemError(t),s.manager.itemEnd(t)},l=new oo(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{s.parse(c,o,function(h){e(h),s.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let s,o={},a={},l=new TextDecoder;if(typeof t=="string")s=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Xm){try{o[ae.KHR_BINARY_GLTF]=new Lf(t)}catch(u){i&&i(u);return}s=JSON.parse(o[ae.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(t));else s=t;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new zf(s,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case ae.KHR_MATERIALS_UNLIT:o[u]=new mf;break;case ae.KHR_DRACO_MESH_COMPRESSION:o[u]=new Df(s,this.dracoLoader);break;case ae.KHR_TEXTURE_TRANSFORM:o[u]=new Uf;break;case ae.KHR_MESH_QUANTIZATION:o[u]=new Nf;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(t,e){let n=this;return new Promise(function(i,s){n.parse(t,e,i,s)})}};function z1(){let r={};return{get:function(t){return r[t]},add:function(t,e){r[t]=e},remove:function(t){delete r[t]},removeAll:function(){r={}}}}var ae={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},pf=class{constructor(t){this.parser=t,this.name=ae.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){let s=e[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,i=e.cache.get(n);if(i)return i;let s=e.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[t],c,h=new rt(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],rn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new lr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new or(h),c.distance=u;break;case"spot":c=new ha(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ii(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),i=Promise.resolve(c),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,s=n.json.nodes[t],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}},mf=class{constructor(){this.name=ae.KHR_MATERIALS_UNLIT}getMaterialType(){return Ke}extendParams(t,e,n){let i=[];t.color=new rt(1,1,1),t.opacity=1;let s=e.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],rn),t.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",s.baseColorTexture,Pe))}return Promise.all(i)}},gf=class{constructor(t){this.parser=t,this.name=ae.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(e.emissiveIntensity=s),Promise.resolve()}},xf=class{constructor(t){this.parser=t,this.name=ae.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(e.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(e,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new kt(a,a)}return Promise.all(s)}},yf=class{constructor(t){this.parser=t,this.name=ae.KHR_MATERIALS_DISPERSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return e.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},_f=class{constructor(t){this.parser=t,this.name=ae.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(e.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(e.iridescenceIOR=o.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(e,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},vf=class{constructor(t){this.parser=t,this.name=ae.KHR_MATERIALS_SHEEN}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];e.sheenColor=new rt(0,0,0),e.sheenRoughness=0,e.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],rn)}return o.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(e,"sheenColorMap",o.sheenColorTexture,Pe)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(e,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},Mf=class{constructor(t){this.parser=t,this.name=ae.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(e.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(e,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},bf=class{constructor(t){this.parser=t,this.name=ae.KHR_MATERIALS_VOLUME}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];e.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(e,"thicknessMap",o.thicknessTexture)),e.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return e.attenuationColor=new rt().setRGB(a[0],a[1],a[2],rn),Promise.all(s)}},wf=class{constructor(t){this.parser=t,this.name=ae.KHR_MATERIALS_IOR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(t,e){let i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return e.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Sf=class{constructor(t){this.parser=t,this.name=ae.KHR_MATERIALS_SPECULAR}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];e.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(e,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return e.specularColor=new rt().setRGB(a[0],a[1],a[2],rn),o.specularColorTexture!==void 0&&s.push(n.assignTexture(e,"specularColorMap",o.specularColorTexture,Pe)),Promise.all(s)}},Ef=class{constructor(t){this.parser=t,this.name=ae.EXT_MATERIALS_BUMP}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return e.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(e,"bumpMap",o.bumpTexture)),Promise.all(s)}},Tf=class{constructor(t){this.parser=t,this.name=ae.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(t,e){let n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(e.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(e.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(e,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},Af=class{constructor(t){this.parser=t,this.name=ae.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,s.source,o)}},Rf=class{constructor(t){this.parser=t,this.name=ae.EXT_TEXTURE_WEBP}loadTexture(t){let e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;let o=s.extensions[e],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}},Cf=class{constructor(t){this.parser=t,this.name=ae.EXT_TEXTURE_AVIF}loadTexture(t){let e=this.name,n=this.parser,i=n.json,s=i.textures[t];if(!s.extensions||!s.extensions[e])return null;let o=s.extensions[e],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}},If=class{constructor(t){this.name=ae.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},Pf=class{constructor(t){this.name=ae.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=e.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==jn.TRIANGLES&&c.mode!==jn.TRIANGLE_STRIP&&c.mode!==jn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let g of u){let x=new ht,m=new U,p=new Vt,y=new U(1,1,1),_=new li(g.geometry,g.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&y.fromBufferAttribute(l.SCALE,v),_.setMatrixAt(v,x.compose(m,p,y));for(let v in l)if(v==="_COLOR_0"){let b=l[v];_.instanceColor=new bi(b.array,b.itemSize,b.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,l[v]);Ae.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),f.push(_)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Xm="glTF",wa=12,Vm={JSON:1313821514,BIN:5130562},Lf=class{constructor(t){this.name=ae.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,wa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Xm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-wa,s=new DataView(t,wa),o=0;for(;o<i;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===Vm.JSON){let c=new Uint8Array(t,wa+o,a);this.content=n.decode(c)}else if(l===Vm.BIN){let c=wa+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Df=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ae.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,i=this.dracoLoader,s=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=kf[h]||h.toLowerCase();a[u]=o[h]}for(let h in t.attributes){let u=kf[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[t.attributes[h]],f=wo[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return e.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let g in f.attributes){let x=f.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}u(f)},a,c,rn,d)})})}},Uf=class{constructor(){this.name=ae.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}},Nf=class{constructor(){this.name=ae.KHR_MESH_QUANTIZATION}},Yc=class extends ji{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i*3+i;for(let o=0;o!==i;o++)e[o]=n[s+o];return e}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-e,u=(n-e)/h,d=u*u,f=d*u,g=t*c,x=g-c,m=-2*f+3*d,p=f-d,y=1-m,_=p-d+u;for(let v=0;v!==a;v++){let b=o[x+v+a],w=o[x+v+l]*h,T=o[g+v+a],S=o[g+v]*h;s[v]=y*b+_*w+m*T+p*S}return s}},B1=new Vt,Ff=class extends Yc{interpolate_(t,e,n,i){let s=super.interpolate_(t,e,n,i);return B1.fromArray(s).normalize().toArray(s),s}},jn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},wo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Gm={9728:sn,9729:Xe,9984:Kl,9985:ao,9986:ur,9987:hi},Wm={33071:_i,33648:Kr,10497:vn},uf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},kf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Is={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},H1={CUBICSPLINE:void 0,LINEAR:Zs,STEP:Ks},ff={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function V1(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new ir({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Fn})),r.DefaultMaterial}function yr(r,t,e){for(let n in e.extensions)r[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Ii(r,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(r.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function G1(r,t,e){let n=!1,i=!1,s=!1;for(let c=0,h=t.length;c<h;c++){let u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){let u=t[c];if(n){let d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):r.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(d)}if(s){let d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function W1(r,t){if(r.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)r.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(r.morphTargetInfluences.length===e.length){r.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)r.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function q1(r){let t,e=r.extensions&&r.extensions[ae.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+df(e.attributes):t=r.indices+":"+df(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)t+=":"+df(r.targets[n]);return t}function df(r){let t="",e=Object.keys(r).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+r[e[n]]+";";return t}function Of(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function X1(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Y1=new ht,zf=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new z1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new Qi(this.options.manager):this.textureLoader=new fa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new oo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return yr(s,a,i),Ii(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=e.length;i<s;i++){let o=e[i].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let i=0,s=t.length;i<s;i++){let o=t[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let i=n.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())s(h,a.children[c])};return s(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let i=t(e[n]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let i=0;i<e.length;i++){let s=t(e[i]);s&&n.push(s)}return n}getDependency(t,e){let n=t+":"+e,i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(e)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(s,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[ae.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(ts.resolveURL(e.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let i=e.byteLength||0,s=e.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(t){let e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let o=uf[i.type],a=wo[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Ct(c,o,l))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=uf[i.type],c=wo[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,m;if(f&&f!==u){let p=Math.floor(d/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,_=e.cache.get(y);_||(x=new c(a,p*f,i.count*f/h),_=new to(x,f/h),e.cache.add(y,_)),m=new eo(_,l,d%f/h,g)}else a===null?x=new c(i.count*l):x=new c(a,d,i.count*l),m=new Ct(x,l,g);if(i.sparse!==void 0){let p=uf.SCALAR,y=wo[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,b=new y(o[1],_,i.sparse.count*p),w=new c(o[2],v,i.sparse.count*l);a!==null&&(m=new Ct(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,S=b.length;T<S;T++){let M=b[T];if(m.setX(M,w[T*l]),l>=2&&m.setY(M,w[T*l+1]),l>=3&&m.setZ(M,w[T*l+2]),l>=4&&m.setW(M,w[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(t){let e=this.json,n=this.options,s=e.textures[t].source,o=e.images[s],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,s,a)}loadTextureImage(t,e,n){let i=this,s=this.json,o=s.textures[t],a=s.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(s.samplers||{})[o.sampler]||{};return h.magFilter=Gm[d.magFilter]||Xe,h.minFilter=Gm[d.minFilter]||hi,h.wrapS=Wm[d.wrapS]||vn,h.wrapT=Wm[d.wrapT]||vn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==sn&&h.minFilter!==Xe,i.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){let n=this,i=this.json,s=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let o=i.images[t],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;e.isImageBitmapLoader===!0&&(g=function(x){let m=new Ye(x);m.needsUpdate=!0,d(m)}),e.load(ts.resolveURL(u,s.path),g,void 0,f)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Ii(u,o),u.userData.mimeType=o.mimeType||X1(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[ae.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ae.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[ae.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,i=e.attributes.tangent===void 0,s=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new bs,mn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new tr,mn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return ir}loadMaterial(t){let e=this,n=this.json,i=this.extensions,s=n.materials[t],o,a={},l=s.extensions||{},c=[];if(l[ae.KHR_MATERIALS_UNLIT]){let u=i[ae.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,s,e))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new rt(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],rn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,Pe)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}s.doubleSided===!0&&(a.side=Te);let h=s.alphaMode||ff.OPAQUE;if(h===ff.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===ff.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Ke&&(c.push(e.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new kt(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==Ke&&(c.push(e.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Ke){let u=s.emissiveFactor;a.emissive=new rt().setRGB(u[0],u[1],u[2],rn)}return s.emissiveTexture!==void 0&&o!==Ke&&c.push(e.assignTexture(a,"emissiveMap",s.emissiveTexture,Pe)),Promise.all(c).then(function(){let u=new o(a);return s.name&&(u.name=s.name),Ii(u,s),e.associations.set(u,{materials:t}),s.extensions&&yr(i,u,s),u})}createUniqueName(t){let e=Me.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[ae.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return qm(l,a,e)})}let o=[];for(let a=0,l=t.length;a<l;a++){let c=t[a],h=q1(c),u=i[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[ae.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=qm(new de,c,e),i[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,i=this.extensions,s=n.meshes[t],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?V1(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let x=h[f],m=o[f],p,y=c[f];if(m.mode===jn.TRIANGLES||m.mode===jn.TRIANGLE_STRIP||m.mode===jn.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new Ki(x,y):new he(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===jn.TRIANGLE_STRIP?p.geometry=hf(p.geometry,va):m.mode===jn.TRIANGLE_FAN&&(p.geometry=hf(p.geometry,fo));else if(m.mode===jn.LINES)p=new so(x,y);else if(m.mode===jn.LINE_STRIP)p=new er(x,y);else if(m.mode===jn.LINE_LOOP)p=new ea(x,y);else if(m.mode===jn.POINTS)p=new Zn(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&W1(p,s),p.name=e.createUniqueName(s.name||"mesh_"+t),Ii(p,s),m.extensions&&yr(i,p,m),e.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return s.extensions&&yr(i,u[0],s),u[0];let d=new Fe;s.extensions&&yr(i,d,s),e.associations.set(d,{meshes:t});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(t){let e,n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new We(Xt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new ar(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Ii(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let i=0,s=e.joints.length;i<s;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new ht;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new Ms(a,l)})}loadAnimation(t){let e=this.json,n=this,i=e.animations[t],s=i.name?i.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],g=i.samplers[f.sampler],x=f.target,m=x.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let _=0,v=d.length;_<v;_++){let b=d[_],w=f[_],T=g[_],S=x[_],M=m[_];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let E=n._createAnimationTracks(b,w,T,S,M);if(E)for(let R=0;R<E.length;R++)p.push(E[R])}let y=new sr(s,void 0,p);return Ii(y,i),y})}createNodeMesh(t){let e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(t){let e=this.json,n=this,i=e.nodes[t],s=n._loadNodeShallow(t),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Y1)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let s=e.nodes[t],o=s.name?i.createUniqueName(s.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(c){return i._getNodeRef(i.cameraCache,s.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(s.isBone===!0?h=new no:c.length>1?h=new Fe:c.length===1?h=c[0]:h=new Ae,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=o),Ii(h,s),s.extensions&&yr(n,h,s),s.matrix!==void 0){let u=new ht;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],i=this,s=new Fe;n.name&&(s.name=i.createUniqueName(n.name)),Ii(s,n),n.extensions&&yr(e,s,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);let c=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof mn||d instanceof Ye)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(s),s})}_createAnimationTracks(t,e,n,i,s){let o=[],a=t.name?t.name:t.uuid,l=[];Is[s.path]===Is.weights?t.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(Is[s.path]){case Is.weights:c=Si;break;case Is.rotation:c=Ei;break;case Is.translation:case Is.scale:c=Ti;break;default:switch(n.itemSize){case 1:c=Si;break;case 2:case 3:default:c=Ti;break}break}let h=i.interpolation!==void 0?H1[i.interpolation]:Zs,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let g=new c(l[d]+"."+Is[s.path],e.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=Of(e.constructor),i=new Float32Array(e.length);for(let s=0,o=e.length;s<o;s++)i[s]=e[s]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let i=this instanceof Ei?Ff:Yc;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function K1(r,t,e){let n=t.attributes,i=new kn;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new U(l[0],l[1],l[2]),new U(c[0],c[1],c[2])),a.normalized){let h=Of(wo[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=t.targets;if(s!==void 0){let a=new U,l=new U;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let d=e.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let x=Of(wo[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;let o=new bn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function qm(r,t,e){let n=t.attributes,i=[];function s(o,a){return e.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(let o in n){let a=kf[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(t.indices!==void 0&&!r.index){let o=e.getDependency("accessor",t.indices).then(function(a){r.setIndex(a)});i.push(o)}return ce.workingColorSpace!==rn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ce.workingColorSpace}" not supported.`),Ii(r,t),K1(r,t,e),Promise.all(i).then(function(){return t.targets!==void 0?G1(r,t.targets,e):r})}var Z1={cols:44,row:.046,rate:480,least:240,budget:4,gravity:9.8,shear:2e-5,bend:.0024,press:2e-4,shape:14,damp:1.1,air:5,skim:.5,follow:.45,skin:.007,rub:.05,pinch:.9,slip:.85,shin:.004,palm:.02,floor:.01,grip:.2,self:.012,sit:.7,under:.012,pin:.65,lap:4,step:.85,cone:.62,keep:[.8,1.1,5],pop:.0025,still:[.1,.002,.01],rest:14,wrap:-.35,cross:.006,snag:[1.6,16,16],catch:.05,raise:[.35,.85],pleat:0,crisp:[.3,1.8],tent:.006,taut:1.12,stretch:1.015,speed:9},Je=(r,t,e)=>Math.min(e,Math.max(t,r)),un=Math.PI*2,Kc=-.01,Oe=(r,t,e)=>{let n=Je((e-r)/(t-r),0,1);return n*n*(3-2*n)},rs=(r,t)=>{let e=Math.atan2(r,t-Kc);return e<0?e+un:e},Ym=["UpperLeg_L","UpperLeg_R","LowerLeg_L","LowerLeg_R","Hips","Foot_L","Foot_R"],j1=[[.086,.046,-.078],[.082,.036,.105],.046];function Zc(r,t){let e=s=>({y0:s.z[0]/1e3,y1:s.z[1]/1e3,n:s.t.length-1,t:Float64Array.from(s.t.flatMap(([o,a,l,c])=>[o/1e3,-a/1e3,l/1e3,c/1e3]))}),n=e(r.UpperLeg),i=e(r.LowerLeg);return[n,n,i,i,t]}function jc(r,t){let e=r.attributes.position.array,n=r.attributes.skinIndex.array,i=r.attributes.skinWeight.array,s=.84,o=1.02,a=9,l=new Float64Array((a+1)*4),c=t.map(d=>/^(Hips|Spine|UpperLeg)/.test(d)),h=Array.from({length:a+1},()=>[0,9,-9]),u=Hf(i);for(let d=0;d<e.length/3;d++){let f=e[d*3+1];if(f<s-.02||f>o+.02)continue;let g=0;for(let m=0;m<4;m++)c[n[d*4+m]]&&(g+=i[d*4+m]*u);if(g<.5)continue;let x=h[Je(Math.round((f-s)/(o-s)*a),0,a)];x[0]=Math.max(x[0],Math.abs(e[d*3])),x[1]=Math.min(x[1],e[d*3+2]),x[2]=Math.max(x[2],e[d*3+2])}return h.forEach((d,f)=>{d[1]>d[2]&&f&&(h[f]=h[f-1].slice())}),h.forEach((d,f)=>l.set([0,(d[1]+d[2])/2,d[0],(d[2]-d[1])/2],f*4)),{y0:s,y1:o,n:a,t:l}}var Hf=r=>r instanceof Uint8Array?1/255:r instanceof Uint16Array?1/65535:1,_r=class{constructor(t,e,n,i,s={}){this.o={...Z1,...s},this.sec=n,this.get=i,this.floor=new U(0,-9,0),this.up=new U(0,1,0),this.wind=new U,this.ready=!1,this.ms=0,this.names=e,this.sk=e.map(o=>o.startsWith("Skirt")),this.grid(t),this.build(),this.threads(),this.margins(),this.base=e.length,this.attach(t,e)}pick(t){let e=t.attributes.skinIndex.array,n=t.attributes.skinWeight.array,i=Hf(n),s=new Float32Array(e.length/4);for(let o=0;o<e.length;o++)this.sk[e[o]]&&(s[o>>2]+=n[o]*i);return s}topOf(t){return Math.min(.985,Math.max(...t.map(e=>e[1])))}grid(t){let e=this.o,n=[];for(let m of t){let p=m.attributes.position.array,y=this.pick(m),_=[];for(let v=0;v<y.length;v++)y[v]>.5&&_.push([rs(p[v*3],p[v*3+2]),p[v*3+1],Math.hypot(p[v*3],p[v*3+2]-Kc)]);_.length>n.length&&(n.length=0,n.push(..._))}let i=this.top=this.topOf(n),s=n.filter(m=>m[1]<i-.06).map(m=>m[0]).sort((m,p)=>m-p),o=0,a=0;for(let m=0;m<s.length;m++){let p=m?s[m]-s[m-1]:s[0]+un-s[s.length-1];p>o&&(o=p,a=s[m])}let l=this.open=o>.062,c=this.C=l?Math.max(12,Math.round(e.cols*(un-o)/un)):e.cols;this.a0=l?a:0,this.da=l?(un-o)/(c-1):un/c;let h=120,u=new Float64Array(h).fill(9);for(let[m,p]of n){let y=Math.floor(m/un*h)%h;u[y]=Math.min(u[y],p)}for(let m=0;m<h;m++)for(let p=0;p<h;p++)u[p]===9&&(u[p]=Math.min(u[(p+1)%h],u[(p+h-1)%h]));this.hem=Float64Array.from(u,(m,p)=>{let y=0;for(let _=-2;_<=2;_++)y+=u[(p+_+h)%h];return y/5}),this.low=Math.min(...this.hem);let d=this.R=Je(Math.round((i-this.low)/e.row),6,22)+1,f=this.N=c*d;this.rest=new Float64Array(f*3),this.inner=new Float64Array(f);let g=90,x=Array.from({length:g},()=>[]);for(let m of n)x[Math.floor(m[0]/un*g)%g].push(m);for(let m=0;m<c;m++){let p=(this.a0+m*this.da)%un,y=this.hemAt(p);for(let _=0;_<d;_++){let v=i+(y-i)*_/(d-1),b=0,w=0,T=9,S=9,M=.2,E=this.da*.55,R=e.row*.5,L=Math.ceil(E*2.5/un*g),C=Math.floor(p/un*g);for(let P=-L;P<=L;P++)for(let z of x[(C+P+g)%g]){let O=z[0]-p;O-=un*Math.round(O/un);let W=(z[1]-v)/R;if(Math.abs(W)>2.5)continue;let $=Math.exp(-.5*((O/E)**2+W*W));b+=$,w+=$*z[2],$>.3&&(T=Math.min(T,z[2]));let it=Math.abs(O)+Math.abs(W);it<S&&(S=it,M=z[2])}let N=b>1e-4?w/b:M,F=(m+_*c)*3;this.rest[F]=N*Math.sin(p),this.rest[F+1]=v,this.rest[F+2]=Kc+N*Math.cos(p),this.inner[m+_*c]=T<9?Math.max(0,N-T):0}}for(let m of["p","q","v","g","g0","n"])this[m]=new Float64Array(f*3);this.touch=new Uint8Array(f),this.slide=new Float32Array(f),this.flat=new Uint8Array(f),this.hold=new Float64Array(f).fill(1),this.calm=this.wide=this.loose=0,this.bent=[0,0],this.ease=[1,1],this.fold=[!1,!1],this.drag=[0,0,0],this.F=new Float64Array(f*9),this.F0=new Float64Array(f*9),this.frames(this.rest,this.F0)}build(){let{N:t}=this;this.bones=[],this.inverse=[];let e=this.F0,n=this.rest;for(let i=0;i<t;i++){let s=i*9,o=i*3,a=new ht().set(e[s],e[s+1],e[s+2],0,e[s+3],e[s+4],e[s+5],0,e[s+6],e[s+7],e[s+8],0,0,0,0,1);a.multiply(new ht().makeTranslation(-n[o],-n[o+1],-n[o+2])),this.inverse.push(a),this.bones.push({matrixWorld:new ht})}}hemAt(t){let e=this.hem.length,n=t/un*e-.5,i=Math.floor(n),s=n-i;return this.hem[(i+e)%e]*(1-s)+this.hem[(i+1+e)%e]*s}threads(){let{C:t,R:e,rest:n,open:i,o:s}=this,o=[],a=(u,d,f)=>o.push([u,d,Math.hypot(n[u*3]-n[d*3],n[u*3+1]-n[d*3+1],n[u*3+2]-n[d*3+2]),f]),l=(u,d)=>(i?u:(u+t)%t)+d*t,c=i?t-1:t;for(let u=1;u<e;u++){for(let d=0;d<c;d++)a(l(d,u),l(d+1,u),0);for(let d=0;d<t;d++)a(l(d,u-1),l(d,u),0)}for(let u=1;u<e;u++)for(let d=0;d<c;d++)a(l(d,u-1),l(d+1,u),s.shear),a(l(d+1,u-1),l(d,u),s.shear);for(let u=1;u<e;u++)for(let d=0;d<c-(i?1:0);d++)a(l(d,u),l(d+2,u),s.bend);for(let u=2;u<e;u++)for(let d=0;d<t;d++)a(l(d,u-2),l(d,u),s.bend);this.M=o.length,this.ea=Int32Array.from(o,u=>u[0]),this.eb=Int32Array.from(o,u=>u[1]),this.el=Float64Array.from(o,u=>u[2]),this.ec=Float64Array.from(o,u=>u[3]),this.ew=Float64Array.from(o,u=>{let d=Math.abs(u[0]%t-u[1]%t);return Math.floor(u[0]/t)===Math.floor(u[1]/t)?1:d?.5:0}),this.mids=c*(e-1)+t*(e-1),this.face=Array.from({length:t},(u,d)=>{let f=n[d*3],g=n[d*3+2]-Kc,x=Math.hypot(f,g)||1;return[g/x,f/x]}),this.lowr=Float64Array.from({length:this.N},(u,d)=>Oe(.75,.35,n[d*3+1]));let h=0;for(let u=0;u<c;u++){let d=(u+(e-1)*t)*3,f=l(u+1,e-1)*3;h+=Math.hypot(n[d]-n[f],n[d+2]-n[f+2])}this.girth=h,this.high=new Uint8Array(this.N+this.mids);for(let u=0;u<this.N;u++)this.high[u]=n[u*3+1]>.46?1:0;for(let u=0;u<this.mids;u++)this.high[this.N+u]=this.high[this.ea[u]]|this.high[this.eb[u]];this.side=new Float64Array((this.N+this.mids)*10),this.reach=new Float64Array(this.N);for(let u=t;u<this.N;u++){let d=u-t;this.reach[u]=this.reach[d]+Math.hypot(n[u*3]-n[d*3],n[u*3+1]-n[d*3+1],n[u*3+2]-n[d*3+2])}}margins(){let t=this.m=new Float64Array(this.N),e=this.gap0=new Float64Array(this.N),n=[0,0,0],i=Array(7).fill(new ht().elements);for(let o=0;o<this.N;o++){let a=0,l=.04;for(let c=0;c<9;c++){let h=(a+l)/2;n[0]=this.rest[o*3],n[1]=this.rest[o*3+1],n[2]=this.rest[o*3+2],this.body(n,0,h,i)?l=h:a=h}e[o]=a,t[o]=Je(Math.min(this.o.skin+this.inner[o],a-.001),.003,.03)}this.side.fill(0);let s=this.rest;for(let o=0;o<this.N+this.mids;o++){let a=o<this.N?o:this.ea[o-this.N],l=o<this.N?o:this.eb[o-this.N];for(let c=0;c<3;c++)n[c]=(s[a*3+c]+s[l*3+c])/2;this.body(n,0,0,i,o,31,!0)}this.side0=this.side.slice(),this.tailor(),this.snag=new Int16Array(this.C),this.ghost=new Uint8Array(this.C)}tailor(){let t=this.rest,e=this.sec,n=this.want=new Float32Array((this.N+this.mids)*10);for(let i=0;i<this.N+this.mids;i++){let s=(i<this.N?i:this.ea[i-this.N])*3,o=(i<this.N?i:this.eb[i-this.N])*3,a=(t[s]+t[o])/2,l=(t[s+1]+t[o+1])/2,c=(t[s+2]+t[o+2])/2;for(let h=0;h<4;h++){let u=e[h],d=h&1?-1:1;if(l>u.y1+.1)continue;let f=Je(l,u.y0,u.y1),g=(f-u.y0)/(u.y1-u.y0)*u.n,x=Math.min(u.n-1,g|0),m=g-x,p=x*4,y=u.t,_=T=>y[p+T]+(y[p+4+T]-y[p+T])*m,v=(a*d-_(0))/_(2),b=(c-_(1))/_(3),w=Math.hypot(v,b);w<.3||(n[(i*5+h)*2]=v/w,n[(i*5+h)*2+1]=b/w)}}}attach(t,e){let{C:n,R:i,open:s}=this;for(let o of t){let a=o.attributes.position.array,l=o.attributes.skinIndex.array,c=o.attributes.skinWeight.array,h=Hf(c),u=this.pick(o),d=a.length/3,f=new Uint16Array(d*4),g=new Float32Array(d*4);for(let x=0;x<d;x++){let m=u[x],p=[];for(let _=0;_<4;_++){let v=c[x*4+_]*h;v&&!this.sk[l[x*4+_]]&&!(this.whole&&m>.5)&&p.push([l[x*4+_],v])}if(m>.002){let _=rs(a[x*3],a[x*3+2]),v=a[x*3+1],b=this.hemAt(_),w=_-this.a0;w<0&&(w+=un),w/=this.da,s&&w>n-1&&(w=w>(n-1+un/this.da)/2?0:n-1);let T=Je((this.top-v)/Math.max(this.top-b,.02)*(i-1),0,i-1),S=Math.min(Math.floor(w),s?n-2:n-1),M=Math.min(Math.floor(T),i-2),E=w-S,R=T-M,L=s?S+1:(S+1)%n;for(let[C,N]of[[S+M*n,(1-E)*(1-R)],[L+M*n,E*(1-R)],[S+(M+1)*n,(1-E)*R],[L+(M+1)*n,E*R]])N>1e-4&&p.push([this.base+C,N*m])}p.sort((_,v)=>v[1]-_[1]),p.length>4&&(p.length=4);let y=p.reduce((_,v)=>_+v[1],0);p.forEach(([_,v],b)=>{f[x*4+b]=_,g[x*4+b]=v/y})}o.setAttribute("skinIndex",new Ct(f,4)),o.setAttribute("skinWeight",new Ct(g,4))}}frames(t,e){let{C:n,R:i,open:s}=this;for(let o=0;o<i;o++)for(let a=0;a<n;a++){let l=a+o*n,c=(s?Math.max(a-1,0):(a+n-1)%n)+o*n,h=(s?Math.min(a+1,n-1):(a+1)%n)+o*n,u=l-(o?n:0),d=l+(o<i-1?n:0),f=t[h*3]-t[c*3],g=t[h*3+1]-t[c*3+1],x=t[h*3+2]-t[c*3+2],m=t[d*3]-t[u*3],p=t[d*3+1]-t[u*3+1],y=t[d*3+2]-t[u*3+2],_=1/(Math.sqrt(m*m+p*p+y*y)||1);m*=_,p*=_,y*=_;let v=f*m+g*p+x*y;f-=m*v,g-=p*v,x-=y*v,_=1/(Math.sqrt(f*f+g*g+x*x)||1),f*=_,g*=_,x*=_;let b=l*9;e[b]=f,e[b+1]=g,e[b+2]=x,e[b+3]=m,e[b+4]=p,e[b+5]=y,e[b+6]=g*y-x*p,e[b+7]=x*m-f*y,e[b+8]=f*p-g*m}}body(t,e,n,i,s=-1,o=31,a=!1){let l=0,c=0,h=0,u=0,d=!1,f=0,g=0,x=0,m=this.sec,p=this.side,y=s>=0?this.want:null,_=this.loose>.3?-2:this.o.wrap,v=t[e],b=t[e+1],w=t[e+2],T=s>=0&&s<this.N;for(let S=0;S<5;S++){if(!(o&1<<S)||(S===2||S===3)&&s>=0&&this.fold[S-2]&&this.high[s]&&p[(s*5+S-2)*2+1]<-.1)continue;let M=m[S],E=S===1||S===3?-1:1,R=i[S],L=t[e]-R[12],C=t[e+1]-R[13],N=t[e+2]-R[14],F=L*R[4]+C*R[5]+N*R[6],P=S<2?M.y1-this.bent[S]*.085:M.y1,z=(s*5+S)*2;if(F<M.y0-.06||F>P+.06){s>=0&&(p[z]=p[z+1]=0);continue}let O=F<M.y0?M.y0:F>P?P:F,W=(F-O)/.06,$=1-W*W;if($<.01)continue;let it=(L*R[0]+C*R[1]+N*R[2])*E,At=L*R[8]+C*R[9]+N*R[10],Ht=(O-M.y0)/(M.y1-M.y0)*M.n,Jt=Ht>=M.n?M.n-1:Ht|0,Ut=Ht-Jt,q=Jt*4,J=M.t,xt=Math.sqrt($),Ot=J[q]+(J[q+4]-J[q])*Ut,Pt=J[q+1]+(J[q+5]-J[q+1])*Ut,yt=(S===2||S===3)&&s>=0&&this.fold[S-2]?n+this.o.shin:n,$t=(J[q+2]+(J[q+6]-J[q+2])*Ut+yt)*xt,k=(J[q+3]+(J[q+7]-J[q+3])*Ut+yt)*xt,Gt=(it-Ot)/$t,Et=(At-Pt)/k,Rt=Gt*Gt+Et*Et,wt=W&&(W<0?S<2||S===4:S===2||S===3);if(Rt>=1){if(s>=0&&Rt<9&&!(wt&&Rt*$<.4)){let A=1/Math.sqrt(Rt);(!y||S>3||(Gt*y[z]+Et*y[z+1])*A>=_)&&(p[z]=Gt*A,p[z+1]=Et*A)}continue}if(a)continue;l++;let ie,bt=0,lt;if(wt){let A=1/Math.sqrt(Math.max(Rt*$+W*W,1e-4))-1;ie=(it-Ot)*A*E,bt=(F-O)*A,lt=(At-Pt)*A}else{let A=Gt/$t,H=Et/k,j=Math.sqrt(A*A+H*H);j<1e-6&&(A=0,H=1,j=1),A/=j,H/=j;let tt=!1;if(y&&S<4&&!p[z]&&!p[z+1]&&(y[z]||y[z+1])&&Gt*y[z]+Et*y[z+1]<_*Math.sqrt(Rt)&&(p[z]=y[z],p[z+1]=y[z+1]),s>=0&&(p[z]||p[z+1])){let nt=p[z],ut=p[z+1],Wt=Gt*nt+Et*ut;tt=Wt<0,(Wt<.5*Math.sqrt(Rt)||Rt<.16)&&(A=nt,H=ut)}let Y=A/$t,mt=H/k,st=Y*Y+mt*mt,gt=Gt*Y+Et*mt,St=(Math.sqrt(gt*gt-st*(Rt-1))-gt)/st;if(ie=A*St*E,lt=H*St,tt){let nt=Math.sqrt(ie*ie+lt*lt),ut=this.o.cross;nt>ut&&(ie*=ut/nt,lt*=ut/nt)}}S<2&&this.ease[S]<1&&(ie*=this.ease[S],bt*=this.ease[S],lt*=this.ease[S]);let dt=R[0]*ie+R[4]*bt+R[8]*lt,Nt=R[1]*ie+R[5]*bt+R[9]*lt,D=R[2]*ie+R[6]*bt+R[10]*lt;if(c*dt+h*Nt+u*D<-1e-6&&(d=!0,S===4&&!this.seat&&this.loose<.3&&s>=0)){let A=1/Math.sqrt(c*c+h*h+u*u),H=1/Math.sqrt(dt*dt+Nt*Nt+D*D);f=c*A+dt*H,g=h*A+Nt*H,x=u*A+D*H}if(c+=dt,h+=Nt,u+=D,t[e]+=dt,t[e+1]+=Nt,t[e+2]+=D,T){let A=this.Mp[S],H=it*E+ie,j=F+bt,tt=At+lt,Y=this.q,mt=A[0]*H+A[4]*j+A[8]*tt+A[12]-Y[e],st=A[1]*H+A[5]*j+A[9]*tt+A[13]-Y[e+1],gt=A[2]*H+A[6]*j+A[10]*tt+A[14]-Y[e+2],St=Math.sqrt(dt*dt+Nt*Nt+D*D)||1,nt=(mt*dt+st*Nt+gt*D)/(St*St),ut=this.o.rub*(1-this.slide[s]);mt-=dt*nt,st-=Nt*nt,gt-=D*nt,Bf[0]=mt,Bf[1]=st,Bf[2]=gt,t[e]+=mt*ut,t[e+1]+=st*ut,t[e+2]+=gt*ut}}if(d&&(f||g||x)){let S=Math.sqrt(f*f+g*g+x*x),M=S>.15?this.o.tent/S:0;t[e]=v+(t[e]-v)*.5+f*M,t[e+1]=b+(t[e+1]-b)*.5+g*M,t[e+2]=w+(t[e+2]-w)*.5+x*M}else if(d){let S=this.o.pinch,M=this.q;t[e]=v+(t[e]-v)*.5,t[e+1]=b+(t[e+1]-b)*.5,t[e+2]=w+(t[e+2]-w)*.5,T&&(t[e]+=(M[e]+this.drag[0]-t[e])*S,t[e+1]+=(M[e+1]+this.drag[1]-t[e+1])*S,t[e+2]+=(M[e+2]+this.drag[2]-t[e+2])*S)}return l>0}foot(t,e,n,i){let s=!1;for(let o=0;o<2;o++){let a=o?-1:1,l=i[5+o],[c,h,u]=j1,d=t[e]-l[12],f=t[e+1]-l[13],g=t[e+2]-l[14];if(d*d+f*f+g*g>1.2)continue;let x=(d*l[0]+f*l[1]+g*l[2])*a,m=d*l[4]+f*l[5]+g*l[6],p=d*l[8]+f*l[9]+g*l[10],y=u+n;if(m>.16||p<-.18||p>.22||Math.abs(x-.085)>.1)continue;if(this.sole&&this.loose<.8){let[L,C]=this.sole,N=x-L[0],F=m-L[1],P=p-L[2],z=C[0]+n-Math.abs(N),O=C[1]+n-Math.abs(F),W=C[2]+n-Math.abs(P);if(z>0&&O>0&&W>0){s=!0;let $=0,it=0,At=0;O<=z&&O<=W?it=F<0?-O:O:z<W?$=(N<0?-z:z)*a:At=P<0?-W:W,t[e]+=l[0]*$+l[4]*it+l[8]*At,t[e+1]+=l[1]*$+l[5]*it+l[9]*At,t[e+2]+=l[2]*$+l[6]*it+l[10]*At;continue}}let _=h[0]-c[0],v=h[1]-c[1],b=h[2]-c[2],w=Je(((x-c[0])*_+(m-c[1])*v+(p-c[2])*b)/(_*_+v*v+b*b),0,1),T=x-c[0]-_*w,S=m-c[1]-v*w,M=p-c[2]-b*w,E=Math.sqrt(T*T+S*S+M*M);if(E>=y||E<1e-6)continue;s=!0;let R=(y-E)/E;T*=R*a,S*=R,M*=R,t[e]+=l[0]*T+l[4]*S+l[8]*M,t[e+1]+=l[1]*T+l[5]*S+l[9]*M,t[e+2]+=l[2]*T+l[6]*S+l[10]*M}return s}reset(){this.ready=this.shown_=!1,this.calm=0}goals(t,e){let n=e[4],i=this.rest;for(let s=0;s<this.N*3;s+=3){let o=i[s],a=i[s+1],l=i[s+2];t[s]=n[0]*o+n[4]*a+n[8]*l+n[12],t[s+1]=n[1]*o+n[5]*a+n[9]*l+n[13],t[s+2]=n[2]*o+n[6]*a+n[10]*l+n[14]}}turn(){return this.M1[4]}update(t){let e=performance.now(),n=this.o,{p:i,q:s,v:o,g:a,g0:l,n:c,N:h,C:u,hold:d,rest:f}=this,g=()=>Ym.map(()=>new Float64Array(16)),x=this.Mt||=g(),m=this.Mp||=g(),p=this.M1||=g(),y=this.M0||=g();Ym.forEach((T,S)=>{p[S].set(this.get(T).elements),this.ready||y[S].set(p[S])});let _=p[4],v=y[4],b=!this.whole&&_[13]+_[5]-this.floor.y>.85;if(this.warm&&b){let T=Oe(2,28,this.warm);for(let S of p)if(S!==_)for(let M=0;M<15;M++)S[M]=_[M]+(S[M]-_[M])*T}this.g0.set(a),this.goals(a,p);let w=Math.hypot(_[12]+_[4]-v[12]-v[4],_[13]+_[5]-v[13]-v[5],_[14]+_[6]-v[14]-v[6]);if((!this.ready||w>.6)&&(i.set(a),s.set(a),this.g0.set(a),o.fill(0),this.side.set(this.side0),p.forEach((T,S)=>y[S].set(T)),this.ready=!0,!this.warm)){for(this.warm=1;this.warm<=40;this.warm++){if(this.warm===1&&b)for(let T of y)T.set(_);this.update(1/60)}this.warm=0;return}if(t>0){let T=Je(Math.min(Math.ceil(t*n.rate),Math.max(Math.ceil(t*n.least),Math.floor(n.budget/(this.cost||.1)))),2,26),S=performance.now(),M=t/T,E=1/(M*M),R=this.up,L=this.floor,C=this.wind,N=this.fz||(this.fz=L.clone()),F=[L.x-N.x,L.y-N.y,L.z-N.z];Math.sqrt(F[0]**2+F[1]**2+F[2]**2)>.6&&(N.copy(L),F.fill(0));let P=F[0]*n.follow,z=F[2]*n.follow;for(let yt=u;yt<h;yt++)this.touch[yt]&2||(i[yt*3]+=P,i[yt*3+2]+=z);let O=(F[0]-P)/t,W=0,$=(F[2]-z)/t;{let yt=(ie,bt)=>{let lt=p[ie],dt=Math.max(bt,.12);return[lt[12]+lt[4]*dt,lt[14]+lt[6]*dt]},$t=this.low,[k,Gt]=yt(2,$t),[Et,Rt]=yt(3,$t),wt=2*Math.hypot(k-Et,Gt-Rt)+.42;this.wide=Je(wt/this.girth-1,0,n.step)}if(this.whole)for(let yt of[0,1])this.ease[yt]=1-Oe(.45,.95,this.bent[yt]);let it=yt=>{let $t=p[yt];return Oe(.35,.8,_[4]*$t[4]+_[5]*$t[5]+_[6]*$t[6])},At=this.loose=0,Ht=this.bent.forEach((yt,$t,k)=>{let Gt=p[$t];k[$t]=Oe(.92,.3,_[4]*Gt[4]+_[5]*Gt[5]+_[6]*Gt[6]);let Et=p[$t+2],Rt=Gt[4]*Et[4]+Gt[5]*Et[5]+Gt[6]*Et[6];this.fold[$t]=Rt<.1,this.loose+=Oe(.35,-.5,Rt)/2}),Jt=n.shape*(this.whole?1:Math.min(it(0),it(1))*Oe(.5,.9,_[5]));this.frames(i,this.F);for(let yt=0;yt<h;yt++)c[yt*3]=this.F[yt*9+6],c[yt*3+1]=this.F[yt*9+7],c[yt*3+2]=this.F[yt*9+8];{let yt=0;for(let $t=0;$t<5;$t++){let k=y[$t],Gt=p[$t];for(let Et of[0,.4])yt=Math.max(yt,Math.hypot(Gt[12]+Gt[4]*Et-k[12]-k[4]*Et,Gt[13]+Gt[5]*Et-k[13]-k[5]*Et,Gt[14]+Gt[6]*Et-k[14]-k[6]*Et))}this.pace=Math.max(Math.min(1,yt/t),(this.pace||0)-1.2*t),this.calm+=(Oe(.25,.06,yt/t)*Math.max(Oe(.2,.8,this.loose),this.seat&&!this.whole?.8:0)-this.calm)*(1-Math.exp(-6*t))}this.palms(p),this.broad();let Ut=this.near(),q=this.whole?0:this.keep||0,J=n.gravity*(1+n.keep[1]*q),xt=Math.exp(-(n.damp+n.rest*this.calm+n.keep[2]*q)*M),Ot=1-Math.exp(-n.air*M),Pt=1-Math.exp(-n.skim*M);for(let yt=1;yt<=T;yt++){let $t=yt/T,k=(yt-1)/T;for(let lt=0;lt<7;lt++){let dt=y[lt],Nt=p[lt],D=x[lt],A=m[lt];for(let H=0;H<15;H++)D[H]=dt[H]+(Nt[H]-dt[H])*$t,A[H]=dt[H]+(Nt[H]-dt[H])*k}{let lt=x[2],dt=m[2],Nt=x[3],D=m[3];for(let A=0;A<3;A++)this.drag[A]=(lt[12+A]-dt[12+A]+(lt[4+A]-dt[4+A])*.3+(Nt[12+A]-D[12+A]+(Nt[4+A]-D[4+A])*.3))/2}let Gt=N.x+F[0]*$t,Et=N.y+F[1]*$t,Rt=N.z+F[2]*$t,wt=this.seat&&!this.whole?n.lap*M:0,ie=x[0],bt=x[1];for(let lt=u;lt<h;lt++){let dt=lt*3,Nt=o[dt],D=o[dt+1]-J*M,A=o[dt+2],H=C.x-Nt-P/t,j=C.y-D,tt=C.z-A-z/t,Y=(H*c[dt]+j*c[dt+1]+tt*c[dt+2])*Ot;if(Nt+=c[dt]*Y+H*Pt,D+=c[dt+1]*Y+j*Pt,A+=c[dt+2]*Y+tt*Pt,wt){let gt=f[dt]>0?ie:bt,St=wt*Oe(-.45,.25,f[dt+2]/(Math.abs(f[dt])+Math.abs(f[dt+2])+1e-6));Nt-=gt[4]*St,D-=gt[5]*St,A-=gt[6]*St}let mt=Jt*d[lt]*M;Nt+=(a[dt]-i[dt])*mt,D+=(a[dt+1]-i[dt+1])*mt,A+=(a[dt+2]-i[dt+2])*mt,Nt=O+(Nt-O)*xt,D=W+(D-W)*xt,A=$+(A-$)*xt;let st=Math.sqrt((Nt-O)*(Nt-O)+(D-W)*(D-W)+(A-$)*(A-$));if(st>n.speed){let gt=n.speed/st;Nt=O+(Nt-O)*gt,D=W+(D-W)*gt,A=$+(A-$)*gt}o[dt]=Nt,o[dt+1]=D,o[dt+2]=A,s[dt]=i[dt],s[dt+1]=i[dt+1],s[dt+2]=i[dt+2],i[dt]+=Nt*M,i[dt+1]+=D*M,i[dt+2]+=A*M}for(let lt=0;lt<u*3;lt++)i[lt]=l[lt]+(a[lt]-l[lt])*$t;this.solve(E),this.touch.fill(0);for(let lt=0;lt<Ut.length;lt+=2){let dt=Ut[lt]*3,Nt=Ut[lt+1]*3,D=i[dt]-i[Nt],A=i[dt+1]-i[Nt+1],H=i[dt+2]-i[Nt+2],j=D*D+A*A+H*H,tt=n.self;if(j>=tt*tt||j<1e-12)continue;let Y=Math.sqrt(j),mt=(tt-Y)/Y*.5;i[dt]+=D*mt,i[dt+1]+=A*mt,i[dt+2]+=H*mt,i[Nt]-=D*mt,i[Nt+1]-=A*mt,i[Nt+2]-=H*mt}this.tame(),this.contact(x,R,Gt,Et,Rt,yt);for(let lt=u*3;lt<h*3;lt++)o[lt]=(i[lt]-s[lt])/M}this.cost=(this.cost||0)*.95+(performance.now()-S)/T*.05,this.free(),this.fz.copy(L),p.forEach((yt,$t)=>y[$t].set(yt))}this.still(t,_,w),this.write(),this.ms=this.ms*.95+(performance.now()-e)*.05}sat(t,e){let n=this.seat;if(!n||t[e+1]>n.top+this.o.under||t[e+1]<n.top-.1)return 0;let i=t[e]-n.x,s=t[e+2]-n.z,o=i*n.c-s*n.s,a=i*n.s+s*n.c;return o<n.w&&o>-n.w&&a<n.d&&a>-n.d?1:0}quiet(t,e,n,i){let{p:s,q:o}=this,a=(s[t]-o[t])*e+(s[t+1]-o[t+1])*n+(s[t+2]-o[t+2])*i-this.o.pop;a>0&&(o[t]+=e*a,o[t+1]+=n*a,o[t+2]+=i*a)}tame(){let{C:t,R:e,p:n,q:i,el:s,o,slide:a}=this,l=this.open?t-1:t,c=o.taut;a.fill(0);for(let h=1;h<e;h++){let u=(h-1)*(l+t)+l;for(let d=0;d<t;d++){let f=(d+h*t)*3,g=f-t*3,x=s[u+d]*c,m=n[f]-n[g],p=n[f+1]-n[g+1],y=n[f+2]-n[g+2],_=m*m+p*p+y*y;if(_<=x*x)continue;a[d+h*t]=o.slip,h>1&&(a[d+h*t-t]=o.slip);let v=1-x/Math.sqrt(_),b=h>1?v*.45:0,w=v*(h>1?.45:.9);n[g]+=m*b,n[g+1]+=p*b,n[g+2]+=y*b,i[g]+=m*b,i[g+1]+=p*b,i[g+2]+=y*b,n[f]-=m*w,n[f+1]-=p*w,n[f+2]-=y*w,i[f]-=m*w,i[f+1]-=p*w,i[f+2]-=y*w}}}shoe(t){let e=9,n=o=>{for(let a of t){let l=a.attributes.position.array;for(let c=0;c<l.length;c+=3)l[c]>.02&&l[c]<.19&&l[c+1]<.12&&o(l[c],l[c+1],l[c+2])}};if(n((o,a)=>{e=Math.min(e,a)}),e>1)return;let i=[9,9,9],s=[-9,-9,-9];n((...o)=>{if(o[1]<e+.05)for(let a=0;a<3;a++)i[a]=Math.min(i[a],o[a]),s[a]=Math.max(s[a],o[a])}),this.sole=[i.map((o,a)=>(o+s[a])/2),i.map((o,a)=>(s[a]-o)/2)]}free(){let{C:t,R:e,p:n,q:i,v:s,g:o,el:a,snag:l,ghost:c,side:h,N:u,o:d}=this,f=this.open?t-1:t,[g,x,m]=d.snag,p=!1,y=!this.seat&&this.loose<.05&&Math.max(...this.bent)<.1&&this.pace<.2,_=[],v=(e-1)*t,b=this.up,w=0;if(y)for(let S=0;S<t;S++){let M=(v+S)*3;w+=_[S]=(n[M]-o[M])*b.x+(n[M+1]-o[M+1])*b.y+(n[M+2]-o[M+2])*b.z>d.catch}if(w>t*.3&&(_.length=0),this.loose>.8&&!this.seat){c.fill(0),l.fill(0);return}for(let S=0;S<t;S++){if(c[S]>0){if(c[S]--,p=!0,!c[S]){l[S]=-60;for(let E=1;E<e;E++)h.fill(0,(S+E*t)*10,(S+E*t)*10+10);for(let E=0;E<this.mids;E++)(this.ea[E]%t===S||this.eb[E]%t===S)&&h.fill(0,(u+E)*10,(u+E)*10+10)}continue}let M=!1;for(let E=2;E<e&&!M;E++){let R=S+(E-1)*t,L=R+t,C=(E-1)*(f+t)+f+S,N=n[R*3]-n[L*3],F=n[R*3+1]-n[L*3+1],P=n[R*3+2]-n[L*3+2];M=N*N+F*F+P*P>(a[C]*g)**2}!M&&y&&_[S]&&(M=!0),l[S]=M?Math.min(250,l[S]+1):l[S]<0?l[S]+1:Math.max(0,l[S]-1),l[S]>x&&(c[S]=m,p=!0)}if(!p)return;let T=S=>this.open?Je(S,0,t-1):(S+t)%t;for(let S=0;S<t;S++){if(!c[S])continue;let M=1,E=1;for(;M<8&&c[T(S-M)]&&T(S-M)!==T(S-M-1);)M++;for(;E<8&&c[T(S+E)]&&T(S+E)!==T(S+E+1);)E++;let R=T(S-M),L=T(S+E),C=M/(M+E);for(let N=1;N<e;N++){let F=(S+N*t)*3,P=(R+N*t)*3,z=(L+N*t)*3;for(let O=0;O<3;O++){let W=(n[P+O]+(n[z+O]-n[P+O])*C-n[F+O])*.22;n[F+O]+=W,i[F+O]+=W,s[F+O]=s[P+O]+(s[z+O]-s[P+O])*C}}}}solve(t){let{p:e,q:n,ea:i,eb:s,el:o,ec:a,ew:l,M:c,C:h,N:u,reach:d,o:f}=this,g=f.press,x=this.loose*f.sit,m=this.wide,p=this.M1[4],y=this.floor,_=this.up,v=(p[12]+p[4]-y.x)*_.x+(p[13]+p[5]-y.y)*_.y+(p[14]+p[6]-y.z)*_.z,b=this.whole?0:(this.keep||0)*f.keep[0],w=this.whole?0:f.cone*(1-Oe(.35,.9,Math.max(this.bent[0],this.bent[1])))*Oe(.78,.9,v);for(let S=0;S<c;S++){let M=i[S],E=s[S],R=M*3,L=E*3,C=M<h?0:1,N=E<h?0:1,F=e[R]-e[L],P=e[R+1]-e[L+1],z=e[R+2]-e[L+2],O=Math.sqrt(F*F+P*P+z*z);if(O<1e-9||!(C+N))continue;let W=o[S],$;if(O<W)$=(W-O)/O/(C+N+(a[S]<g?g:a[S])*t);else{let it=W*(1+Math.max(x,m*this.lowr[E])*l[S]);if(O<it)continue;$=(it-O)/O/(C+N+a[S]*t)}C&&(e[R]+=F*$,e[R+1]+=P*$,e[R+2]+=z*$),N&&(e[L]-=F*$,e[L+1]-=P*$,e[L+2]-=z*$)}let T=this.freed||=new Float64Array(h);if(b||w){let[S,M]=this.bent.map(E=>Oe(f.raise[0],f.raise[1],E));for(let E=0;E<h;E++){let[R,L]=this.face[E];T[E]=1-Math.max(S*Oe(-.45,.15,L),M*Oe(-.45,.15,-L))*Oe(-.35,.25,R)}}for(let S=h;S<u;S++){let M=S*3,E=S%h*3,R=e[M]-e[E],L=e[M+1]-e[E+1],C=e[M+2]-e[E+2],N=d[S]*f.stretch,F=R*R+L*L+C*C;if(F>N*N){let z=N/Math.sqrt(F);e[M]=e[E]+R*z,e[M+1]=e[E+1]+L*z,e[M+2]=e[E+2]+C*z}let P=T[S%h];if(b&&P>.02){let z=(e[M]-e[E])*_.x+(e[M+1]-e[E+1])*_.y+(e[M+2]-e[E+2])*_.z+d[S]*b;if(z>0){let O=z*.5*P;e[M]-=_.x*O,e[M+1]-=_.y*O,e[M+2]-=_.z*O,n[M]-=_.x*O,n[M+1]-=_.y*O,n[M+2]-=_.z*O}}if(w&&P>.02){let z=(e[M]-e[E])*p[4]+(e[M+1]-e[E+1])*p[5]+(e[M+2]-e[E+2])*p[6]+d[S]*w;if(z>0){let O=z*.25*P;e[M]-=p[4]*O,e[M+1]-=p[5]*O,e[M+2]-=p[6]*O}}}}contact(t,e,n,i,s,o){let{p:a,q:l,m:c,C:h,N:u,ea:d,eb:f,touch:g,o:x,mask:m}=this,p=$1;if(o&1)for(let y=0;y<this.mids;y++){let _=d[y],v=f[y],b=_*3,w=v*3;if(_<h||!m[u+y]||this.flat[_]&&this.flat[v]||this.ghost[_%h]||this.ghost[v%h])continue;p[0]=(a[b]+a[w])/2,p[1]=(a[b+1]+a[w+1])/2,p[2]=(a[b+2]+a[w+2])/2;let T=p[0],S=p[1],M=p[2];if(!this.body(p,0,(c[_]+c[v])/2,t,u+y,m[u+y]))continue;let E=p[0]-T,R=p[1]-S,L=p[2]-M,C=Math.sqrt(E*E+R*R+L*L);if(!(C<1e-9))for(let N of[b,w])a[N]+=E,a[N+1]+=R,a[N+2]+=L,this.quiet(N,E/C,R/C,L/C)}for(let y=h;y<u;y++){let _=y*3,v=(a[_]-n)*e.x+(a[_+1]-i)*e.y+(a[_+2]-s)*e.z-x.floor;v<0&&(a[_]-=e.x*v,a[_+1]-=e.y*v,a[_+2]-=e.z*v,a[_]+=(l[_]-a[_])*x.grip,a[_+2]+=(l[_+2]-a[_+2])*x.grip,g[y]|=2),m[y]&32&&this.foot(a,_,c[y],t)&&(g[y]|=1);let b=this.flat[y]=this.ghost[y%h]?1:this.sat(a,_);b&&(g[y]|=1);let w=a[_],T=a[_+1],S=a[_+2];if(!b&&m[y]&31&&this.body(a,_,c[y],t,y,m[y])){g[y]|=1;let E=a[_]-w,R=a[_+1]-T,L=a[_+2]-S,C=Math.sqrt(E*E+R*R+L*L);C>1e-9&&this.quiet(_,E/C,R/C,L/C)}let M=this.seat;if(M){let E=a[_]-M.x,R=a[_+2]-M.z,L=E*M.c-R*M.s,C=E*M.s+R*M.c,N=M.top+(g[y]&1?-.014:.005)-a[_+1],F=M.d-C,P=this.slide[y],z=N>F&&P&&N<.09&&F<.05;if(N>0&&N<.46&&F>0&&C>-M.d&&L<M.w&&L>-M.w)if(z){let O=Math.min(N,x.cross);a[_+1]+=O,this.quiet(_,0,1,0)}else if(N<F){let O=g[y]&1?x.pin:x.grip*(1-P);a[_+1]+=N,this.quiet(_,0,1,0),a[_]+=(l[_]-a[_])*O,a[_+2]+=(l[_+2]-a[_+2])*O}else a[_]+=M.s*F,a[_+2]+=M.c*F,this.quiet(_,M.s,0,M.c)}if(m[y]&64)for(let E of this.press){let R=E[3]-E[0],L=E[4]-E[1],C=E[5]-E[2],N=Je(((a[_]-E[0])*R+(a[_+1]-E[1])*L+(a[_+2]-E[2])*C)/(R*R+L*L+C*C),-.1,1.7),F=a[_]-E[0]-R*N,P=a[_+1]-E[1]-L*N,z=a[_+2]-E[2]-C*N,O=F*E[6]+P*E[7]+z*E[8];if(O>x.palm||O<-.09)continue;let W=F*F+P*P+z*z-O*O,$=W<.0025?1:W<.0064?(.0064-W)/.0039:0;if(!$)continue;let it=(x.palm-O)*$;a[_]+=E[6]*it,a[_+1]+=E[7]*it,a[_+2]+=E[8]*it,l[_]+=(a[_]-l[_])*.5,l[_+1]+=(a[_+1]-l[_+1])*.5,l[_+2]+=(a[_+2]-l[_+2])*.5}}}broad(){let{p:t,N:e,C:n,M0:i,M1:s,side:o,o:a}=this,l=this.sec,c=this.floor,h=this.up,u=0;this.box||=l.map(f=>{let g=0;for(let m=0;m<=f.n;m++)g=Math.max(g,Math.hypot(Math.abs(f.t[m*4])*.15+f.t[m*4+2],Math.abs(f.t[m*4+1])+f.t[m*4+3]));let x=0;for(let m=0;m<=f.n;m++)x+=f.t[m*4]/(f.n+1);return[x,f.y0,f.y1,g+.1]}),this.mask||=new Uint8Array(e+this.mids);let d=this.ends||=new Float64Array(40);for(let f=0;f<5;f++){let[g,x,m,p]=this.box[f],y=f===1||f===3?-g:g,_=s[f],v=i[f],b=f*8;for(let w=0;w<3;w++){let T=(_[w]*y+_[4+w]*x+_[12+w]+v[w]*y+v[4+w]*x+v[12+w])/2,S=(_[w]*y+_[4+w]*m+_[12+w]+v[w]*y+v[4+w]*m+v[12+w])/2;d[b+w]=T,d[b+3+w]=S-T}d[b+6]=1/(d[b+3]**2+d[b+4]**2+d[b+5]**2),d[b+7]=(p+.05)**2}for(let f=n;f<e;f++){let g=f*3,x=t[g],m=t[g+1],p=t[g+2],y=0;for(let v=0;v<5;v++){let b=v*8,w=x-d[b],T=m-d[b+1],S=p-d[b+2],M=d[b+3],E=d[b+4],R=d[b+5],L=(w*M+T*E+S*R)*d[b+6];L=L<0?0:L>1?1:L;let C=w-M*L,N=T-E*L,F=S-R*L;C*C+N*N+F*F<d[b+7]?y|=1<<v:o[(f*5+v)*2]=o[(f*5+v)*2+1]=0}(x-c.x)*h.x+(m-c.y)*h.y+(p-c.z)*h.z<.3&&(y|=32);for(let v of this.press)(x-(v[0]+v[3])/2)**2+(m-(v[1]+v[4])/2)**2+(p-(v[2]+v[5])/2)**2<.04&&(y|=64);this.mask[f]=this.whole?this.only(f,y):y}for(u=0;u<this.mids;u++){let f=this.ea[u],g=this.eb[u],x=(f<n?31:this.mask[f])|this.mask[g];this.mask[e+u]=x&31;for(let m=0;m<5;m++)x&1<<m||(o[((e+u)*5+m)*2]=o[((e+u)*5+m)*2+1]=0)}}near(){let{p:t,rest:e,N:n,C:i,o:s}=this,o=s.self*1.6,a=Q1,l=this.pairs||(this.pairs=[]);if(a.clear(),l.length=0,!s.self)return l;let c=(h,u,d)=>h*73856093^u*19349663^d*83492791;for(let h=i;h<n;h++){let u=h*3,d=Math.floor(t[u]/o),f=Math.floor(t[u+1]/o),g=Math.floor(t[u+2]/o);for(let p=-1;p<=1;p++)for(let y=-1;y<=1;y++)for(let _=-1;_<=1;_++){let v=a.get(c(d+p,f+y,g+_));if(v)for(let b of v){let w=b*3;(t[u]-t[w])**2+(t[u+1]-t[w+1])**2+(t[u+2]-t[w+2])**2<o*o&&(e[u]-e[w])**2+(e[u+1]-e[w+1])**2+(e[u+2]-e[w+2])**2>o*o*2.5&&l.push(h,b)}}let x=c(d,f,g),m=a.get(x);m?m.push(h):a.set(x,[h])}return l}palms(t){let e=this.press||=[];if(e.length=0,!(!this.hands||this.loose<.15))for(let{bone:n,a:i,b:s}of this.hands){let o=this.get(n).elements,a=d=>[0,1,2].map(f=>o[f]*d[0]+o[4+f]*d[1]+o[8+f]*d[2]+o[12+f]),l=a(i),c=a(s),h=l.map((d,f)=>(d+c[f])/2),u=null;for(let d of[0,1]){let f=t[d],g=this.sec[d],x=d?-.08:.08,m=[0,1,2].map(b=>f[b]*x+f[4+b]*g.y1+f[12+b]),p=[0,1,2].map(b=>f[4+b]*(g.y0-g.y1)),y=Je(((h[0]-m[0])*p[0]+(h[1]-m[1])*p[1]+(h[2]-m[2])*p[2])/(p[0]**2+p[1]**2+p[2]**2),0,1),_=m.map((b,w)=>b+p[w]*y-h[w]),v=Math.hypot(..._);(!u||v<u.l)&&(u={l:v,d:_.map(b=>b/v)})}u.l<.17&&e.push([...l,...c,...u.d])}}still(t,e,n){let{p:i,N:s}=this,[o,a,l]=this.o.still,c=this.shown||=new Float64Array(s*3),h=this.seen||=[0,0,0];if(n>.6||!this.shown_){c.set(i),this.shown_=!0,h[0]=e[12],h[1]=e[13],h[2]=e[14];return}let u=e[12]-h[0],d=e[13]-h[1],f=e[14]-h[2];if(h[0]=e[12],h[1]=e[13],h[2]=e[14],t>0)for(let g=0;g<s*3;g+=3){let x=c[g]+u,m=c[g+1]+d,p=c[g+2]+f,y=i[g]-x,_=i[g+1]-m,v=i[g+2]-p,b=1-Math.pow(1-Math.min(.999,o+(1-o)*Oe(a,l,Math.sqrt(y*y+_*_+v*v))),t*60);c[g]=x+y*b,c[g+1]=m+_*b,c[g+2]=p+v*b}}pleats(t){let{C:e,R:n,N:i,open:s,rest:o}=this,a=this.o.pleat;if(!a)return null;let l=this.fold_||=new Float32Array(i).fill(1),c=this.tmp_||=new Float32Array(i),h=this.wide0||=Float32Array.from({length:i},(d,f)=>{let[g,x]=this.beside(f);return Math.hypot(o[g]-o[x],o[g+1]-o[x+1],o[g+2]-o[x+2])||1}),u=a*a;for(let d=0;d<i;d++){let[f,g]=this.beside(d),x=Je(Math.hypot(t[f]-t[g],t[f+1]-t[g+1],t[f+2]-t[g+2])/h[d],.6,a);c[d]=1+(Je(Math.sqrt((u-x*x)/(u-1)),this.o.crisp[0],this.o.crisp[1])-1)*Oe(0,.3,Math.floor(d/e)/(n-1))}for(let d=0;d<i;d++){let f=d%e,g=s?Math.max(f-1,0):(f+e-1)%e,x=s?Math.min(f+1,e-1):(f+1)%e;l[d]+=((c[d]*2+c[d-f+g]+c[d-f+x])/4-l[d])*.35}return l}beside(t){let{C:e,open:n}=this,i=t%e,s=t-i;return[(s+(n?Math.max(i-1,0):(i+e-1)%e))*3,(s+(n?Math.min(i+1,e-1):(i+1)%e))*3]}write(){let{F:t,N:e,C:n,shown:i}=this,s=this.pleats(i);this.frames(i,t),this.frames0||=this.F0;for(let o=0;o<e;o++){let a=this.bones[o].matrixWorld.elements,l=o*9,c=o*3,h=t,u=l;if(o<n){let f=this.F0,g=this.turn(o);h=J1,u=0;for(let x=0;x<3;x++){let m=f[l+x*3],p=f[l+x*3+1],y=f[l+x*3+2];h[x*3]=g[0]*m+g[4]*p+g[8]*y,h[x*3+1]=g[1]*m+g[5]*p+g[9]*y,h[x*3+2]=g[2]*m+g[6]*p+g[10]*y}}a[0]=h[u],a[1]=h[u+1],a[2]=h[u+2],a[3]=0,a[4]=h[u+3],a[5]=h[u+4],a[6]=h[u+5],a[7]=0;let d=s?s[o]:1;a[8]=h[u+6]*d,a[9]=h[u+7]*d,a[10]=h[u+8]*d,a[11]=0,a[12]=i[c],a[13]=i[c+1],a[14]=i[c+2],a[15]=1}}},$1=new Float64Array(3),Bf=new Float64Array(3),J1=new Float64Array(9),Q1=new Map;var tM={from:1.05,row:.022,cols:36,rate:240,least:180,flare:.01,wave:.35,blouse:0,shape:90,hold:5,bend:3e-4,damp:5,air:2.5,skim:.3,follow:.85,skin:.012,rub:.02,self:0,slack:.045,over:.005,tight:1.2},os=Math.PI*2,Pi=-.01,Vf=32,Sa=class extends _r{constructor(t,e,n,i,s={},o=null){super(t,e,n,i,{...tM,...s}),this.under=o}get whole(){return!0}pick(t){let e=t.attributes.position.array,n=t.attributes.skinIndex.array,i=t.attributes.skinWeight.array,s=n.length/4,o=new Float32Array(s),a=this.arm||=this.names.map(l=>/Arm|Hand|Fore|Sleeve|Shoulder|Thumb|Index|Middle|Ring|Little/.test(l));for(let l=0;l<s;l++){if(e[l*3+1]>this.o.from)continue;let c=0;for(let h=0;h<4;h++)i[l*4+h]&&a[n[l*4+h]]&&(c=1);o[l]=c?0:1}return o}topOf(){return this.o.from}build(){let{N:t,C:e,R:n,rest:i,o:s}=this;super.build();for(let o=0;o<t;o++){let a=Math.floor(o/e)/(n-1),l=rs(i[o*3],i[o*3+2]),c=(Math.sin(3*l+.7)*.5+Math.sin(5*l+2.1)*.3+Math.sin(8*l+4)*.2)*s.wave,h=s.flare*Math.pow(a,1.5)*(1+c)+s.blouse*Math.pow(Math.sin(Math.PI*Je(a/.85,0,1)),2),u=Math.hypot(i[o*3],i[o*3+2]-Pi),d=(u+h)/u;i[o*3]*=d,i[o*3+2]=Pi+(i[o*3+2]-Pi)*d,this.hold[o]=1+s.hold*(1-a)**2}this.GM=new Float64Array(t*12)}margins(){super.margins();let{C:t,N:e,R:n,o:i,rest:s,m:o,gap0:a}=this,l=[];for(let c of i.inner||[]){let h=c.attributes.position.array;for(let u=0;u<h.length;u+=3)h[u+1]>this.low-.03&&h[u+1]<i.from&&l.push([rs(h[u],h[u+2]),h[u+1],Math.hypot(h[u],h[u+2]-Pi)])}if(l.length)for(let c=0;c<e;c++){let h=rs(s[c*3],s[c*3+2]),u=s[c*3+1],d=0;for(let[f,g,x]of l){if(Math.abs(g-u)>.014)continue;let m=f-h;m-=os*Math.round(m/os),Math.abs(m)<.12&&x>d&&(d=x)}d&&(o[c]=Je(a[c]-(Math.hypot(s[c*3],s[c*3+2]-Pi)-d)+i.over,o[c],Math.max(o[c],a[c]-5e-4)))}this.lim=Float64Array.from({length:e},(c,h)=>.004+i.slack*Math.pow(Math.floor(h/t)/(n-1),1.2))}attach(t,e){let{N:n,rest:i}=this,s=[];for(let a of t){let l=a.attributes.position.array,c=this.pick(a),h=a.attributes.skinIndex,u=a.attributes.skinWeight;for(let d=0;d<c.length;d++)c[d]&&s.push([rs(l[d*3],l[d*3+2]),l[d*3+1],h,u,d])}let o=new Map;this.nw=[];for(let a=0;a<n;a++){let l=rs(i[a*3],i[a*3+2]),c=i[a*3+1],h=new Map,u=0;for(let[g,x,m,p,y]of s){let _=g-l;_-=os*Math.round(_/os);let v=(_*.13/.02)**2+((x-c)/.015)**2;if(v>9)continue;let b=Math.exp(-v/2);u+=b;for(let w=0;w<4;w++){let T=p.getComponent(y,w);T>0&&h.set(m.array[y*4+w],(h.get(m.array[y*4+w])||0)+T*b)}}let d=[...h].sort((g,x)=>x[1]-g[1]).slice(0,5),f=d.reduce((g,x)=>g+x[1],0)||1;this.nw.push(d.map(([g,x])=>{let m=e[g].startsWith("Skirt")?"Hips":e[g];return o.has(m)||o.set(m,o.size),[o.get(m),x/f]}))}this.follows=[...o.keys()],super.attach(t,e)}goals(t){let{N:e,GM:n,rest:i}=this,s=this.follows.map(o=>this.get(o).elements.slice());for(let o=0;o<e;o++){let a=o*12;for(let u=0;u<12;u++)n[a+u]=0;for(let[u,d]of this.nw[o]){let f=s[u];for(let g=0;g<4;g++)for(let x=0;x<3;x++)n[a+g*3+x]+=f[g*4+x]*d}let l=i[o*3],c=i[o*3+1],h=i[o*3+2];for(let u=0;u<3;u++)t[o*3+u]=n[a+u]*l+n[a+3+u]*c+n[a+6+u]*h+n[a+9+u]}}turn(t){let e=this.GM,n=t*12,i=this.te||=new Float64Array(16);for(let s=0;s<3;s++)for(let o=0;o<3;o++)i[s*4+o]=e[n+s*3+o];return i}update(t){this.under&&this.inside(),super.update(t)}inside(){let t=this.under,e=this.get("Hips").elements,n=this.tab||={n:t.C,y:new Float64Array(t.C*4),r:new Float64Array(t.C*4)};if(t.shown)for(let i=0;i<t.C;i++)for(let s=0;s<4;s++){let o=(i+s*t.C)*3,a=t.shown[o]-e[12],l=t.shown[o+1]-e[13],c=t.shown[o+2]-e[14],h=a*e[0]+l*e[1]+c*e[2],u=a*e[8]+l*e[9]+c*e[10];n.y[i*4+s]=a*e[4]+l*e[5]+c*e[6],n.r[i*4+s]=Math.hypot(h,u-Pi)}}only(t,e){return(this.bent[0]>.3||this.bent[1]>.3)&&Math.cos(rs(this.rest[t*3],this.rest[t*3+2]))<.25?e&-16:e}contact(t,e,n,i,s,o){let{p:a,g:l,N:c,C:h,lim:u,tab:d,under:f,o:g}=this;for(let x=h;x<c;x++){let m=x*3,p=a[m]-l[m],y=a[m+1]-l[m+1],_=a[m+2]-l[m+2],v=Math.sqrt(p*p+y*y+_*_),b=u[x];if(v>b){let w=b/v;a[m]=l[m]+p*w,a[m+1]=l[m+1]+y*w,a[m+2]=l[m+2]+_*w}}if(super.contact(t,e,n,i,s,o),d&&f.shown){let x=t[4];for(let b=h;b<c;b++){let w=b*3,T=a[w]-x[12],S=a[w+1]-x[13],M=a[w+2]-x[14],E=T*x[0]+S*x[1]+M*x[2],R=T*x[4]+S*x[5]+M*x[6],L=T*x[8]+S*x[9]+M*x[10]-Pi,C=Math.sqrt(E*E+L*L),N=Math.atan2(E,L)-f.a0;N-=os*Math.floor(N/os);let F=N/f.da,P=Math.floor(F)%d.n,z=F-Math.floor(F),O=0;for(let[W,$]of[[P,1-z],[(P+1)%d.n,z]]){let it=W*4,At=0;for(let Ht=0;Ht<3;Ht++){let Jt=d.y[it+Ht],Ut=d.y[it+Ht+1];if(R<=Jt+1e-6&&R>Ut){let q=(Jt-R)/(Jt-Ut||1);At=d.r[it+Ht]+(d.r[it+Ht+1]-d.r[it+Ht])*q;break}}O+=At*$,At||(O=-9)}if(O>0&&C<O+g.over){let W=Math.min(O+g.over-C,.03)/C,$=E*W,it=L*W;a[w]+=x[0]*$+x[8]*it,a[w+1]+=x[1]*$+x[9]*it,a[w+2]+=x[2]*$+x[10]*it}}let{q:m,el:p,R:y,open:_}=this,v=_?h-1:h;for(let b=1;b<y;b++)for(let w=0;w<h;w++){let T=(w+b*h)*3,S=T-h*3,M=p[(b-1)*(v+h)+v+w]*g.tight,E=a[T]-a[S],R=a[T+1]-a[S+1],L=a[T+2]-a[S+2],C=Math.sqrt(E*E+R*R+L*L);if(C<=M)continue;let N=M/C-1;a[T]+=E*N,a[T+1]+=R*N,a[T+2]+=L*N,m[T]+=E*N,m[T+1]+=R*N,m[T+2]+=L*N}}}};function Km(r,t){let e=r.M1?.[4];if(!e||!r.shown)return;let n=t.uHemInv.value.elements,i=t.uHem.value;for(let g=0;g<3;g++){for(let x=0;x<3;x++)n[x*4+g]=e[g*4+x];n[12+g]=-(e[g*4]*e[12]+e[g*4+1]*e[13]+e[g*4+2]*e[14]),n[g*4+3]=0}n[15]=1;let{C:s,R:o,da:a,a0:l,open:c,shown:h}=r,u=(o-1)*s,d=r.line||=Array.from({length:s},()=>[0,0,0]),f=r.r0||=Float64Array.from({length:s},(g,x)=>Math.hypot(r.rest[(u+x)*3],r.rest[(u+x)*3+2]-Pi));for(let g=0;g<s;g++){let x=(u+g)*3,m=h[x],p=h[x+1],y=h[x+2],_=n[0]*m+n[4]*p+n[8]*y+n[12],v=n[1]*m+n[5]*p+n[9]*y+n[13],b=n[2]*m+n[6]*p+n[10]*y+n[14]-Pi;d[g][0]=v;let w=Math.hypot(_,b);d[g][1]=r.whole?Je(w-f[g]+r.o.flare+.003,.003,.03):.034,d[g][2]=w}for(let g=0;g<Vf;g++){let x=g/Vf*os-l;x-=os*Math.floor(x/os);let m=x/a,p=Math.floor(m),y=m-p;if(c&&p>=s-1){i.set([9,0,0],g*3);continue}let _=d[p%s],v=d[(p+1)%s];for(let b=0;b<3;b++)i[g*3+b]=_[b]*(1-y)+v[b]*y}t.uHemT.value.set(r.top,r.rt||=Math.hypot(r.rest[0],r.rest[2]-Pi)+.012),t.uHemK.value=r.whole?1:Je(1-r.loose*1.6-Math.max(...r.bent)*.9,0,1)}var $c=()=>({uHemInv:{value:new ht},uHem:{value:new Float32Array(Vf*3).fill(9)},uHemK:{value:0},uHemT:{value:new kt(1,.15)},uBack:{value:new U}}),eM=[[/Inner/,0],[/Tights|Leggings|Socks/,1],[/Pants|Slacks|Shorts|Pleats|Jeans/,2],[/Blouse|CafeShirt/,3],[/Boots|Shoes|Pumps|Loafers|Slippers/,3],[/Apron|Coat|Jacket/,5],[/Scarf|Obi/,6]],Zm=r=>(eM.find(([t])=>t.test(r))||[0,4])[1];function Jc(r,t,e){let n=t.attributes.position.array,i=t.index.array,s=new Map,o=new Int32Array(n.length/3),a=new Map,l=[];for(let c=0;c<o.length;c++){let h=((Math.round(n[c*3]*1e4)+16384)*32768+Math.round(n[c*3+1]*1e4))*32768+Math.round(n[c*3+2]*1e4)+16384,u=s.get(h);u===void 0&&s.set(h,c),o[c]=u??c}for(let c=0;c<i.length;c+=3)for(let h=0;h<3;h++){let u=o[i[c+h]],d=o[i[c+(h+1)%3]],f=Math.min(u,d)*1e6+Math.max(u,d);u!==d&&a.set(f,(a.get(f)||0)+1)}for(let[c,h]of a)if(h===1){let u=Math.floor(c/1e6),d=c%1e6;if(e&&(e[u]>.4||e[d]>.4))continue;let f=Math.hypot(n[u*3]-n[d*3],n[u*3+1]-n[d*3+1],n[u*3+2]-n[d*3+2]),g=Math.max(1,Math.ceil(f/.005));for(let x=0;x<g;x++)l.push([0,1,2].map(m=>n[u*3+m]+(n[d*3+m]-n[u*3+m])*x/g))}return{rank:Zm(r),pts:l}}function Qc(r,t,e,n=.02){let i=t.attributes.position.array,s=i.length/3,o=new Uint8Array(s),a=r.startsWith("Akane_")&&!/Jeans|Shirt/.test(r)?-1:Zm(r),l=new Map,c=(h,u,d)=>h*73856093^u*19349663^d*83492791;for(let h of e)if(h.rank>a)for(let u of h.pts){let d=c(...u.map(g=>Math.floor(g/n))),f=l.get(d);f?f.push(u):l.set(d,[u])}if(!l.size)return o;for(let h=0;h<s;h++){let u=i[h*3],d=i[h*3+1],f=i[h*3+2],g=Math.floor(u/n),x=Math.floor(d/n),m=Math.floor(f/n),p=n*n;for(let y=-1;y<=1;y++)for(let _=-1;_<=1;_++)for(let v=-1;v<=1;v++){let b=l.get(c(g+y,x+_,m+v));if(b)for(let w of b)p=Math.min(p,(w[0]-u)**2+(w[1]-d)**2+(w[2]-f)**2)}o[h]=Math.round(255*(1-Math.sqrt(p)/n))}return o}var Hn={uLight:{value:new U(.22,.6,.78)},uSun:{value:new rt(1,1,1)},uAmb:{value:new rt(1,1,1)},uRimCol:{value:new rt(1,.93,.92)},uRimAdd:{value:0},uLine:{value:1},uShojo:{value:1},uPix:{value:.001},uDpr:{value:1}},jm=`
#ifdef IS_HAIR
uniform sampler2D uHeadR, uLock; uniform vec3 uHeadC; uniform mat4 uHead, uHeadInv; attribute vec2 aLock;
vec3 lockOff() { return transpose(mat3(modelMatrix)) * texelFetch(uLock, ivec2(int(aLock.x + 0.5), 0), 0).xyz * aLock.y / dot(modelMatrix[0].xyz, modelMatrix[0].xyz); }        // \u6BDB\u675F\u3054\u3068\u306E\u63FA\u308C\uFF08locks.js\uFF09
float headR(vec3 d) { return textureLod(uHeadR, vec2(atan(d.x, d.z) / 6.2831853 + 0.5, asin(clamp(d.y, -1.0, 1.0)) / 3.1415927 + 0.5), 0.0).r * 0.2; }
vec3 clearHead(vec3 p, vec3 rest) {                          // p: \u3044\u307E\u306E\u30E2\u30C7\u30EB\u5EA7\u6A19\u3001rest: \u4F11\u307F\u59FF\u52E2\u306E\u4F4D\u7F6E
  vec3 r0 = rest - uHeadC, v = (uHeadInv * (modelMatrix * vec4(p, 1.0))).xyz - uHeadC; float l0 = length(r0), l = length(v);
  float c0 = l0 - headR(r0 / l0), c = l - headR(v / l), lo = min(c0, 0.0012), hi = min(c0, 0.007);      // \u3082\u3068\u304B\u3089\u982D\u306E\u4E2D\u306B\u3042\u308B\u6839\u5143\u306F\u52D5\u304B\u3055\u306A\u3044
  if (c >= hi) return p;
  float w = lo + (hi - lo) * exp((c - hi) / max(hi - lo, 1e-6));                                       // \u8FD1\u3065\u304F\u307B\u3069\u5F37\u304F\u62BC\u3057\u8FD4\u3057\u3001\u6BDB\u675F\u306E\u91CD\u306A\u308A\u9806\u306F\u4FDD\u3064
  vec3 d = mat3(uHead) * (v / l * (w - c)); return p + transpose(mat3(modelMatrix)) * d / dot(modelMatrix[0].xyz, modelMatrix[0].xyz);
}
#endif`,nM=`
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
${jm}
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
  transformed = clearHead(transformed + lockOff(), position);
  #endif
  vP = (modelMatrix * vec4(transformed, 1.0)).xyz;
  #include <project_vertex>
  #ifdef LAYER
  { float k = mix(uBack.z, max(uBack.z, 0.045), smoothstep(uBack.x + 0.16, uBack.x + 0.24, position.y)) * smoothstep(uBack.x, uBack.x + 0.04, position.y) * (1.0 - smoothstep(uBack.y - 0.04, uBack.y, position.y)) * step(abs(position.x), 0.24);
    vec4 q = projectionMatrix * vec4(mvPosition.xy, mvPosition.z - k, 1.0); gl_Position.z = q.z / q.w * gl_Position.w; }
  #endif
  #include <fog_vertex>
}`,iM=`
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
}`,sM=`
#include <common>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
${jm}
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
  transformed = clearHead(transformed + lockOff(), position);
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
  { float k = mix(uBack.z, max(uBack.z, 0.045), smoothstep(uBack.x + 0.16, uBack.x + 0.24, position.y)) * smoothstep(uBack.x, uBack.x + 0.04, position.y) * (1.0 - smoothstep(uBack.y - 0.04, uBack.y, position.y)) * step(abs(position.x), 0.24);
    vec4 q = projectionMatrix * vec4(mvPosition.xy, mvPosition.z - k, 1.0); gl_Position.z = q.z / q.w * gl_Position.w; }
  #endif
  gl_Position.z += 0.00002 * gl_Position.w;
  #include <fog_vertex>
}`,rM=`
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
}`,Li={uHeadR:{value:null},uLock:{value:null},uHeadC:{value:new U},uHead:{value:new ht},uHeadInv:{value:new ht}};function $m(r){let t=Uint8Array.from(atob(r.r),s=>s.charCodeAt(0)),e=new Uint16Array(t.buffer),n=new Uint16Array(e.length);for(let s=0;s<e.length;s++)n[s]=jo.toHalfFloat(e[s]/4e4);let i=new ai(n,r.n[0],r.n[1],uo,fi);i.magFilter=i.minFilter=Xe,i.wrapS=vn,i.needsUpdate=!0,Li.uHeadR.value=i,Li.uHeadC.value.fromArray(r.c)}var Jm=()=>dr.clone(ft.fog);function So(r,t,e,n,i={}){let s={...i},o=t.kind==="hair";t.map&&(s.HAS_MAP=1),t.normalMap&&(s.HAS_NORMAL=1),t.liftMap&&(s.HAS_LIFT=1),o&&(s.IS_HAIR=1);let a=t.shade.every(c=>c===1);return new we({name:r,defines:s,vertexShader:nM,fragmentShader:iM,fog:!0,vertexColors:n,side:t.double?Te:Fn,uniforms:{...Jm(),...Hn,...o?Li:{},uColor:{value:new rt(t.color)},uShade:{value:new U(...t.shade)},uThr:{value:t.thr},uSoft:{value:t.soft},uRim:{value:t.rim},uSpec:{value:t.spec},uNstr:{value:t.nstr??1},uHl:{value:new rt(t.hl||"#ffffff")},uFlat:{value:a?1:0},uSkin:{value:/Skin|Ear$|LidWall|Nail/.test(r)?1:0},...i.IS_EYE?{uEyeC:{value:new U},uEyeM:{value:new ue(0,0,1,1)},uBall:{value:new ue},uBall2:{value:new U(1,1,0)},uEyeLo:{value:new Array(8).fill(0)}}:{},uMap:{value:t.map?e[t.map]:null},uNormal:{value:t.normalMap?e[t.normalMap]:null},uLift:{value:t.liftMap?e[t.liftMap]:null},uLiftK:{value:t.lift??0},uTint:{value:new rt(1,1,1)},uK:{value:1},...i.LAYER?$c():{}}})}function th(r,t,e,n){return new we({name:r.mat,defines:{...t?{TUCK:1}:{},...e?{IS_HAIR:1}:{},...n?{FOLD:1}:{}},vertexShader:sM,fragmentShader:rM,fog:!0,side:Ve,uniforms:{...Jm(),...Hn,...e?Li:{},uWidth:{value:r.w},uBack:{value:new U},uColor:{value:new rt().setRGB(...r.color)}}})}var An={grip:.22,stiff:1.35,zeta:[.2,.34],drag:.76,max:.11,stick:2.2,near:.014,apart:.6,wind:.55,hand:{palm:.04,tip:.011,reach:.3}},Eo=()=>new U,Qm=Eo(),CE=Eo(),oM=new ht,aM=(r,t,e)=>Math.min(e,Math.max(t,r)),t0=r=>{let t=Math.sin(r*127.1+11.7)*43758.5453;return t-Math.floor(t)},e0=r=>{let t=aM((r-An.grip)/(1-An.grip),0,1);return t*t},eh=class{constructor(t){this.ch=t;let e=this.list=[],n=new Map;for(let s of t.skins){if(!/Akane_Hair(Fly)?$/.test(s.name)||n.has(s.geometry))continue;let o=s.geometry,a=o.attributes.position,l=o.attributes.uv1,c=o.index.array,h=a.count,u=new Map,d=new Uint32Array(h),f=[];n.set(o,1);for(let p=0;p<h;p++){let y=`${Math.round(a.getX(p)*1e5)},${Math.round(a.getY(p)*1e5)},${Math.round(a.getZ(p)*1e5)}`,_=u.get(y);_===void 0&&(_=f.length,f.push(_),u.set(y,_)),d[p]=_}let g=p=>{for(;f[p]!==p;)f[p]=f[f[p]],p=f[p];return p};for(let p=0;p<c.length;p+=3){let y=g(d[c[p]]);f[g(d[c[p+1]])]=y,f[g(d[c[p+2]])]=y}let x=new Map,m=new Float32Array(h*2);for(let p=0;p<h;p++){let y=g(d[p]);x.has(y)||(x.set(y,e.length),e.push({m:s,v:[]}));let _=x.get(y);e[_].v.push(p),m[p*2]=_+1,m[p*2+1]=e0(l.getY(p))}o.setAttribute("aLock",new Ct(m,2))}let i=this.N=e.length;this.x=new Float32Array(i*3),this.v=new Float32Array(i*3),this.g=new Float32Array(i*3),this.vg=new Float32Array(i*3),this.data=new Float32Array((i+1)*4),this.tex=new ai(this.data,i+1,1,gn,Tn),this.tex.needsUpdate=!0,Li.uLock.value=this.tex,e.forEach((s,o)=>{let a=s.m.geometry,l=a.attributes.position,c=a.attributes.uv1,h=a.attributes.skinIndex,u=a.attributes.skinWeight;s.at=[.5,.76,1].map(p=>{let y=.05,_=[];for(;_.length<4&&y<.5;)_=s.v.filter(T=>Math.abs(c.getY(T)-p)<y),y+=.05;let v=[0,0,0],b=new Map;for(let T of _){v[0]+=l.getX(T),v[1]+=l.getY(T),v[2]+=l.getZ(T);for(let S=0;S<4;S++){let M=u.getComponent(T,S),E=h.getComponent(T,S);M>0&&b.set(E,(b.get(E)||0)+M)}}let w=[...b.values()].reduce((T,S)=>T+S,0)||1;return{w:e0(p),p:v.map(T=>T/_.length),b:[...b].map(([T,S])=>[T,S/w]),now:Eo()}});let d=[0,0,0],f=0;for(let p of s.v)c.getY(p)<.08&&(d[0]+=l.getX(p),d[1]+=l.getY(p),d[2]+=l.getZ(p),f++);d=f?d.map(p=>p/f):s.at[0].p;let[g,,x]=s.at.map(p=>p.p),m=(p,y)=>Math.hypot(p[0]-y[0],p[1]-y[1],p[2]-y[2]);s.len=Math.max(.02,m(d,g)+m(g,x)),s.sk=s.m.skeleton,delete s.v,s.k=An.stiff**2*1.5*9.8/(s.len*(1-An.grip)),s.c=2*(An.zeta[0]+(An.zeta[1]-An.zeta[0])*t0(o))*Math.sqrt(s.k),s.max=An.max*s.len,s.h=t0(o+300)*6.283}),this.pairs=[];for(let s=0;s<i;s++){let o=e[s].at[2].p,a=[];for(let l=0;l<i;l++){if(l===s)continue;let c=e[l].at[2].p,h=Math.hypot(o[0]-c[0],o[1]-c[1],o[2]-c[2]);h<An.near&&a.push([h,l])}a.sort((l,c)=>l[0]-c[0]);for(let[l,c]of a.slice(0,3))(s<c||!a.length)&&this.pairs.push([s,c,l])}this.fresh=!0}reset(){this.x.fill(0),this.v.fill(0),this.fresh=!0}hands(){let t=this.ch.bones,e=t.Head.getWorldPosition(Qm),n=An.hand,i=[];e.y+=.08;for(let s of["L","R"]){if(!t["Hand_"+s])continue;let o=t["Hand_"+s].getWorldPosition(Eo()),a=t["Middle1_"+s].getWorldPosition(Eo());if(!(a.distanceTo(e)>n.reach)){i.push([o.lerp(a,.55),n.palm]);for(let l of["Thumb","Index","Middle","Ring","Little"]){let c=t[`${l}3_${s}`]||t[`${l}2_${s}`];c&&i.push([c.getWorldPosition(Eo()),n.tip])}}}return i}update(t,e){if(!(t>0))return;let n=performance.now(),{list:i,N:s,x:o,v:a,g:l,vg:c,data:h}=this,u=Math.max(1,Math.min(6,Math.ceil(t/.009))),d=Math.min(t,.05)/u,f=performance.now()/1e3,g=this.hands(),x=new Map;for(let p=0;p<s;p++){let y=i[p],_=p*3,v=x.get(y.sk);v||(v=y.sk.bones.map((T,S)=>/^Hair|^Head$/.test(T.name)?oM.multiplyMatrices(T.matrixWorld,y.sk.boneInverses[S]).clone():null),x.set(y.sk,v));for(let T of g.length?y.at:[y.at[2]]){T.now.set(0,0,0);let S=0;for(let[M,E]of T.b)v[M]&&(T.now.addScaledVector(Qm.fromArray(T.p).applyMatrix4(v[M]),E),S+=E);S>0&&T.now.divideScalar(S)}let b=y.at[2].now;if(this.fresh||Math.hypot(b.x-l[_],b.y-l[_+1],b.z-l[_+2])>.6)o[_]=o[_+1]=o[_+2]=a[_]=a[_+1]=a[_+2]=0,c[_]=c[_+1]=c[_+2]=0;else{let T=1-An.drag,S=(b.x-l[_])/t,M=(b.y-l[_+1])/t,E=(b.z-l[_+2])/t;a[_]-=(S-c[_])*T,a[_+1]-=(M-c[_+1])*T,a[_+2]-=(E-c[_+2])*T,c[_]=S,c[_+1]=M,c[_+2]=E}l[_]=b.x,l[_+1]=b.y,l[_+2]=b.z;let w=An.wind*(.5+.5*Math.sin(f*2.3+y.h)*Math.sin(f*.9+y.h*2));y.w=[e.x*w,e.y*w,e.z*w]}this.fresh=!1;let m=Math.min(1,An.stick*d);for(let p=0;p<u;p++){for(let y=0;y<s;y++){let _=i[y],v=y*3;for(let w=0;w<3;w++)a[v+w]+=(-_.k*o[v+w]-_.c*a[v+w]+_.w[w])*d,o[v+w]+=a[v+w]*d;let b=Math.hypot(o[v],o[v+1],o[v+2]);if(b>1e-9){let w=_.max*Math.tanh(b/_.max)/b;b>_.max*.5&&(o[v]*=w,o[v+1]*=w,o[v+2]*=w,a[v]*=w,a[v+1]*=w,a[v+2]*=w)}}for(let[y,_,v]of this.pairs){let b=y*3,w=_*3;for(let L=0;L<3;L++){let C=(a[w+L]-a[b+L])*m*.5;a[b+L]+=C,a[w+L]-=C}let T=l[w]+o[w]-l[b]-o[b],S=l[w+1]+o[w+1]-l[b+1]-o[b+1],M=l[w+2]+o[w+2]-l[b+2]-o[b+2],E=Math.hypot(T,S,M),R=v*An.apart;if(E<R&&E>1e-6){let L=(R-E)/E*.25;o[b]-=T*L,o[b+1]-=S*L,o[b+2]-=M*L,o[w]+=T*L,o[w+1]+=S*L,o[w+2]+=M*L}}}if(g.length)for(let p=0;p<s;p++)for(let y of i[p].at)for(let[_,v]of g){let b=p*3,w=y.now.x+o[b]*y.w-_.x,T=y.now.y+o[b+1]*y.w-_.y,S=y.now.z+o[b+2]*y.w-_.z,M=Math.hypot(w,T,S);if(M>=v||M<1e-6)continue;let E=Math.min((v-M)/M/Math.max(y.w,.2),i[p].max*2/M)*Math.min(1,t*18);o[b]+=w*E,o[b+1]+=T*E,o[b+2]+=S*E,a[b]*=.8,a[b+1]*=.8,a[b+2]*=.8}for(let p=0;p<s;p++)h[p*4+4]=o[p*3],h[p*4+5]=o[p*3+1],h[p*4+6]=o[p*3+2];this.tex.needsUpdate=!0,this.cost=(this.cost||0)*.95+(performance.now()-n)*.05}};var lM=new U,cM=new U,Gf=new Vt,hM=new Vt,uM=new U(1,1,1),fM=new U(0,-1,0),nh=class{constructor(t,e){this.h=new U(...t.h);let n=new U(...t.t);this.len=n.distanceTo(this.h),this.axis=n.sub(this.h).normalize(),this.parent=t.p,this.get=e,this.matrixWorld=new ht,this.rest=new ht().makeTranslation(-this.h.x,-this.h.y,-this.h.z),this.tip=new U,this.vel=new U,this.ready=!1}reset(){this.ready=!1}update(t,e){let n=this.get(this.parent),i=cM.copy(this.h).applyMatrix4(n);Gf.setFromRotationMatrix(n);let s=lM.copy(this.axis).applyQuaternion(Gf),o=dM.copy(s).multiplyScalar(.45).add(fM).normalize().multiplyScalar(this.len).add(i);(!this.ready||this.tip.distanceTo(o)>1)&&(this.tip.copy(o),this.vel.set(0,0,0),this.ready=!0);let a=Math.max(1,Math.ceil(t/.0125)),l=t/a;for(let h=0;h<a;h++)this.vel.addScaledVector(n0.copy(o).sub(this.tip).multiplyScalar(90).addScaledVector(this.vel,-9).addScaledVector(e,.5),l),this.tip.addScaledVector(this.vel,l);let c=n0.copy(this.tip).sub(i).normalize();this.tip.copy(i).addScaledVector(c,this.len),this.matrixWorld.compose(i,hM.setFromUnitVectors(s,c).multiply(Gf),uM)}},dM=new U,n0=new U;function ih(r,{angle:t=6,min:e=.0065,pass:n=2}={}){let i=r.attributes.position.count,s=[];for(let o=0;o<n&&pM(r,Math.cos(t*Math.PI/180),e*e,s);o++);return r.userData.base=i,r.userData.from=s,r}function pM(r,t,e,n){let i=r.attributes.position.array,s=r.attributes.normal.array,o=r.index.array,a=r.attributes.position.count,l=new Map,c=[],h=[],u=[],d=(p,y)=>{let _=i[p*3]-i[y*3],v=i[p*3+1]-i[y*3+1],b=i[p*3+2]-i[y*3+2];if(_*_+v*v+b*b<e||s[p*3]*s[y*3]+s[p*3+1]*s[y*3+1]+s[p*3+2]*s[y*3+2]>t)return-1;let w=p<y?p*1e6+y:y*1e6+p,T=l.get(w);return T===void 0&&(T=a+c.length,l.set(w,T),c.push(p),h.push(y)),T};for(let p=0;p<o.length;p+=3){let y=[o[p],o[p+1],o[p+2]],_=[d(y[0],y[1]),d(y[1],y[2]),d(y[2],y[0])],v=_.filter(b=>b>=0).length;if(!v)u.push(...y);else if(v===3)u.push(y[0],_[0],_[2],_[0],y[1],_[1],_[2],_[1],y[2],_[0],_[1],_[2]);else if(v===1){let b=_.findIndex(M=>M>=0),w=y[b],T=y[(b+1)%3],S=y[(b+2)%3];u.push(w,_[b],S,_[b],T,S)}else{let b=_.findIndex(R=>R<0),w=y[b],T=y[(b+1)%3],S=y[(b+2)%3],M=_[(b+1)%3],E=_[(b+2)%3];u.push(M,S,E,w,T,M,w,M,E)}}let f=c.length;if(!f)return!1;for(let[p,y]of Object.entries(r.attributes)){let _=y.itemSize,v=new y.array.constructor((a+f)*_);if(v.set(y.array),p!=="skinIndex"&&p!=="skinWeight")for(let b=0;b<f;b++)for(let w=0;w<_;w++)v[(a+b)*_+w]=(y.array[c[b]*_+w]+y.array[h[b]*_+w])/2;if(p==="normal")for(let b=a;b<a+f;b++){let w=1/(Math.hypot(v[b*3],v[b*3+1],v[b*3+2])||1);for(let T=0;T<3;T++)v[b*3+T]*=w}if(p==="position")for(let b=0;b<f;b++){let w=(a+b)*3,T=[v[w],v[w+1],v[w+2]];for(let S of[c[b]*3,h[b]*3]){let M=(T[0]-i[S])*s[S]+(T[1]-i[S+1])*s[S+1]+(T[2]-i[S+2])*s[S+2];for(let E=0;E<3;E++)v[w+E]-=M*s[S+E]*.25}}r.setAttribute(p,new Ct(v,_,y.normalized))}let g=r.attributes.skinIndex.array,x=r.attributes.skinWeight.array,m=r.attributes.skinWeight.normalized?255:1;for(let p=0;p<f;p++){let y=new Map;for(let w of[c[p],h[p]])for(let T=0;T<4;T++)x[w*4+T]>0&&y.set(g[w*4+T],(y.get(g[w*4+T])||0)+x[w*4+T]);let _=[...y].sort((w,T)=>T[1]-w[1]).slice(0,4),v=_.reduce((w,T)=>w+T[1],0)||1,b=m;for(let w=_.length-1;w>=0;w--){let T=w?m===255?Math.round(_[w][1]/v*255):_[w][1]/v:b;g[(a+p)*4+w]=_[w][0],x[(a+p)*4+w]=T,b-=T}}r.setIndex(new Ct(a+f<65536?new Uint16Array(u):new Uint32Array(u),1));for(let p=0;p<f;p++)n.push([c[p],h[p]]);return!0}var mi={from:.86,to:1.345,step:.015,turns:72,parts:[["Hips",-9,1.03],["Spine",1.03,1.16],["Chest",1.16,9]],arm:[[0,.62],[0,.82],[1,.02],[1,.25],[1,.5],[1,.75],[2,.35],[2,1]],palm:.015,slack:.004,bend:.05,elbow:12,most:26,speed:[80,12]},c0={from:1.405,to:1.625,step:.012,turns:60,wide:.12,parts:[["Head",-9,9]]},i0=Math.PI/180,Di=()=>new U,s0=Math.PI*2,Ea=Xt.clamp,mM=r=>r.normalized?r.array instanceof Uint8Array?1/255:1/65535:1,To=class{constructor(t,e,n,i=mi){this.o=i;let s=this.H=Math.round((i.to-i.from)/i.step)+1,o=i.turns;this.skin=n,this.c=new Float32Array(s);let a=new Float32Array(s).fill(9),l=new Float32Array(s).fill(-9),c=[],h={L:[],R:[]},u=Object.fromEntries(["L","R"].map(x=>[x,["UpperArm_","LowerArm_","Hand_"].map(m=>e(m+x))]));this.ends=u;for(let{g:x,names:m}of t){let p=x.attributes.position.array,y=x.attributes.skinIndex,_=x.attributes.skinWeight,v=mM(_),b=m.map(T=>/Arm|Hand|Thumb|Index|Middle|Ring|Little|Sleeve/.test(T||"")?1:(i===mi?/Leg|Foot|Toe|Neck|Head/:/Neck|Chest|Shoulder/).test(T||"")?2:0),w=m.map(T=>/LowerArm_L/.test(T)?"L":/LowerArm_R/.test(T)?"R":0);for(let T=0;T<p.length/3;T++){let S=p[T*3+1];if(S<i.from-.02||S>i.to+.02)continue;let M=0,E=0,R=0;for(let C=0;C<4;C++){let N=_.array[T*4+C]*v,F=y.array[T*4+C];N&&((b[F]===1||b[F]&&i!==mi)&&(M+=N),w[F]&&(E+=N,R=w[F]))}if(E>.8){let[,C,N]=u[R],F=[0,1,2].map(O=>N[O]-C[O]),P=F[0]**2+F[1]**2+F[2]**2,z=Ea(((p[T*3]-C[0])*F[0]+(S-C[1])*F[1]+(p[T*3+2]-C[2])*F[2])/P,0,1);z>.1&&z<.8&&h[R].push(Math.hypot(p[T*3]-C[0]-F[0]*z,S-C[1]-F[1]*z,p[T*3+2]-C[2]-F[2]*z))}if(M>.25||Math.abs(p[T*3])>(i.wide||.19))continue;let L=Ea(Math.round((S-i.from)/i.step),0,s-1);a[L]=Math.min(a[L],p[T*3+2]),l[L]=Math.max(l[L],p[T*3+2]),c.push([p[T*3],S,p[T*3+2]])}}for(let x=0;x<s;x++)this.c[x]=l[x]>a[x]?(l[x]+a[x])/2:0;let d=this.c.slice();for(let x=0;x<s;x++){let m=0,p=0;for(let y=-2;y<=2;y++)x+y>=0&&x+y<s&&(m+=d[x+y],p++);this.c[x]=m/p}let f=this.r=new Float32Array(s*o);for(let[x,m,p]of c){let y=Ea(Math.round((m-i.from)/i.step),0,s-1),_=p-this.c[y],v=Math.floor((Math.atan2(x,_)/s0+1)*o)%o,b=Math.hypot(x,_);b>f[y*o+v]&&(f[y*o+v]=b)}for(let x=0;x<24;x++){let m=f.slice(),p=0;for(let y=0;y<s;y++)for(let _=0;_<o;_++){if(m[y*o+_])continue;let v=0,b=0;for(let[w,T]of[[0,1],[0,o-1],[1,0],[-1,0]]){let S=y+w;if(S<0||S>=s)continue;let M=m[S*o+(_+T)%o];M&&(v+=M,b++)}b?f[y*o+_]=v/b:p++}if(!p)break}let g=f.slice();for(let x=0;x<s;x++)for(let m=0;m<o;m++)f[x*o+m]=(g[x*o+m]*2+g[x*o+(m+1)%o]+g[x*o+(m+o-1)%o])/4;this.fat=Object.fromEntries(["L","R"].map(x=>{let m=h[x].sort((p,y)=>p-y);return[x,Ea(m[Math.floor(m.length*.8)]||.03,.026,.056)]})),this.m=new Map(i.parts.map(([x])=>[x,[new ht,new ht]]))}frame(){for(let[t,[e,n]]of this.m)e.copy(this.skin(t)),n.copy(e).invert()}at(t,e,n){let{H:i,r:s,o}=this,a=o.turns,l=-9;for(let[c,h,u]of o.parts){let[d,f]=this.m.get(c),g=gM.copy(t).applyMatrix4(f);if(g.y<Math.max(h-.02,o.from)||g.y>Math.min(u+.02,o.to))continue;let x=Ea((g.y-o.from)/o.step,0,i-1.001),m=x|0,p=x-m,y=this.c[m]+(this.c[m+1]-this.c[m])*p,_=g.z-y,v=Math.hypot(g.x,_),b=((Math.atan2(g.x,_)/s0+1)*a+a-.5)%a,w=b|0,T=b-w,S=(w+1)%a,M=(s[m*a+w]*(1-T)+s[m*a+S]*T)*(1-p)+(s[(m+1)*a+w]*(1-T)+s[(m+1)*a+S]*T)*p,E=M+e-v;if(E>l&&(l=E,n)){let R=1/(v||1);n.set(g.x*R,0,_*R),v<.02&&n.set(t.x>0?1:-1,0,0),n.transformDirection(d)}}return l}},sh=class{constructor(t){this.ch=t,this.last={L:0,R:0},this.off={L:new Vt,R:new Vt},this.x={L:Di(),R:Di()},this.v={L:Di(),R:Di()},this.on=!0}point(t,e,n,i){let s=this.ch.bones;return s[["UpperArm_","LowerArm_","Hand_"][e]+t].getWorldPosition(i),i.lerp(s[["LowerArm_","Hand_","Middle1_"][e]+t].getWorldPosition(Wf),n)}deep(t,e){let n=-9,i=null;for(let[s,o]of mi.arm){let a=this.point(e,s,o,xM),l=t.at(a,s>1?mi.palm:t.fat[e]*(s&&o>.6?.9:1),r0);l>n&&(n=l,i={p:a.clone(),n:r0.clone(),k:s,u:o})}return[n,i]}reset(){for(let t of["L","R"])this.off[t].identity(),this.x[t].set(0,0,0),this.v[t].set(0,0,0)}update(t){let e=this.ch.wear?.trunk;if(!e||!this.on)return this.reset();e.frame();for(let n of["L","R"]){let i=0,s=this.ch.bones,o=s["UpperArm_"+n],a=s["Hand_"+n],l=a.getWorldQuaternion(_M),c=mi.most*i0,h=vM.copy(o.quaternion);for(let b=0;b<6;b++){let[w,T]=this.deep(e,n);if(w<=mi.slack)break;let S=o.getWorldPosition(yM),M=T.p.sub(S),E=a.getWorldPosition(Wf).sub(S).normalize(),R=vr.crossVectors(E,M).dot(T.n),L=Math.abs(R),C=L>mi.bend&&b<2;if(C)vr.copy(E).multiplyScalar(Math.sign(R));else{if(vr.crossVectors(M,T.n),L=vr.length(),L<.03)break;vr.multiplyScalar(1/L)}let N=Math.min((w-mi.slack)/L,C?mi.elbow*i0:c);if(N<1e-4)break;i+=N;let F=o0.setFromAxisAngle(vr,N),P=o.parent.getWorldQuaternion(a0);o.quaternion.premultiply(P).premultiply(F).premultiply(l0.copy(P).invert()),o.updateMatrixWorld(!0)}let u=o0.copy(h).invert().multiply(o.quaternion),d=this.off[n],f=b=>2*Math.acos(Math.min(1,Math.abs(b.w)));f(u)>c&&u.slerp(l0.identity(),1-c/f(u));let g=this.x[n],x=this.v[n],m=vr.set(u.x,u.y,u.z).multiplyScalar(u.w<0?-2:2),p=mi.speed[m.length()>g.length()?0:1],y=Math.max(1,Math.ceil(t*120)),_=t/y;if(t)for(let b=0;b<y;b++)x.addScaledVector(Wf.copy(m).sub(g),p*p*_).multiplyScalar(1/(1+2*p*_)),g.addScaledVector(x,_);else g.copy(m),x.set(0,0,0);let v=Math.min(1,g.length()/2);d.set(g.x/2,g.y/2,g.z/2,Math.sqrt(1-v*v)),i=f(d),o.quaternion.copy(h).multiply(d),o.updateMatrixWorld(!0),i>1e-4&&(a.quaternion.copy(a.parent.getWorldQuaternion(a0).invert().multiply(l)),a.updateMatrixWorld(!0)),this.last[n]=i}}},gM=Di(),Wf=Di(),xM=Di(),r0=Di(),yM=Di(),vr=Di(),o0=new Vt,a0=new Vt,l0=new Vt,_M=new Vt,vM=new Vt;var h0=(r,t,e)=>{let n=Math.min(1,Math.max(0,(e-r)/(t-r)));return n*n*(3-2*n)},Yf={hoodie:[...[1,-1].map(r=>({of:"Hoodie",pick:t=>t.hi[1]<1.4&&t.lo[1]>1.2&&t.hi[0]-t.lo[0]<.02&&t.lo[0]*r>0,axis:1,from:1.368,to:1.226,points:5,norm:[0,.5,.87],shape:26,damp:2.2,grav:.9,wind:.7,follow:.35,far:.075})),{of:"Hoodie",pick:r=>r.lo[1]>1.31&&r.hi[1]<1.42&&r.hi[0]>.08&&r.lo[0]<-.08,axis:2,side:-1,from:.02,to:.14,points:4,norm:[0,.35,-1],shape:210,damp:8,grav:.1,wind:.2,follow:.55,far:.018}],office:[1,-1].map(r=>({of:"Jacket",pick:t=>t.lo[1]>1.12&&t.hi[1]<1.36&&t.hi[0]*t.lo[0]>0&&t.lo[0]*r>0&&t.hi[1]-t.lo[1]>.15,axis:0,side:r,from:.035,to:.102,points:3,norm:[0,0,1],shape:420,damp:13,grav:.05,wind:.5,follow:.7,far:.006})),coat:[...[1,-1].map(r=>({of:"Coat",pick:t=>t.lo[1]>1.31&&t.hi[1]<1.41&&t.hi[0]-t.lo[0]>.2,fade:(t,e,n)=>h0(.03,.07,t*r)*h0(-.02,.04,n),axis:1,from:1.385,to:1.322,points:3,norm:[0,0,1],shape:380,damp:12,grav:.1,wind:.5,follow:.65,far:.007})),{of:"Scarf",pick:r=>r.lo[1]<1.07,axis:1,from:1.335,to:1.028,points:6,norm:[0,0,1],shape:30,damp:3.2,grav:.9,wind:1.1,follow:.5,far:.16}],yukata:[1,-1].map(r=>({of:"Obi",pick:t=>t.hi[2]<-.09&&t.hi[0]-t.lo[0]>.2,axis:0,side:r,from:.03,to:.171,points:4,norm:[0,0,-1],shape:240,damp:9,grav:.25,wind:.9,follow:.6,far:.04}))},Rn=()=>new U,u0=Rn(),MM=Rn(),bM=new Vt,wM=Rn().set(1,1,1);function Kf(r){let t=r.attributes.position.array,e=t.length/3,n=r.index.array,i=Int32Array.from({length:e},(l,c)=>c),s=l=>{for(;i[l]!==l;)l=i[l]=i[i[l]];return l},o=new Map,a=new Map;for(let l=0;l<e;l++){let c=`${Math.round(t[l*3]*5e3)},${Math.round(t[l*3+1]*5e3)},${Math.round(t[l*3+2]*5e3)}`,h=o.get(c);h===void 0?o.set(c,l):i[s(l)]=s(h)}for(let l=0;l<n.length;l+=3)i[s(n[l])]=s(n[l+1]),i[s(n[l+1])]=s(n[l+2]);for(let l=0;l<e;l++){let c=s(l),h=a.get(c)||{lo:[9,9,9],hi:[-9,-9,-9]};for(let u=0;u<3;u++)h.lo[u]=Math.min(h.lo[u],t[l*3+u]),h.hi[u]=Math.max(h.hi[u],t[l*3+u]);a.set(c,h)}return{of:l=>a.get(s(l))}}var rh=class{constructor(t,e,n,i,s,o=Kf(t)){Object.assign(this,{o:n,skin:s});let a=t.attributes.position.array,l=a.length/3,c=n.points,h=n.side||1,u=n.to-n.from,d=new Float32Array(l).fill(-1);for(let y=0;y<l;y++)if(n.pick(o.of(y))){let _=n.fade?n.fade(a[y*3],a[y*3+1],a[y*3+2]):1;if(_<.02)continue;let v=a[y*3+n.axis]*(n.side?h:1);d[y]=_*Xt.clamp((v-n.from)/u,-1,1)*(c-1)}let f=t.attributes.skinIndex,g=t.attributes.skinWeight,x=g.normalized?g.array instanceof Uint8Array?1/255:1/65535:1;this.rest=[],this.w=[];for(let y=0;y<c;y++){let _=Rn(),v={},b=0;for(let S=0;S<l;S++){let M=Math.max(0,1-Math.abs(d[S]-y)/.6);if(!(d[S]<-.5||!M)){b+=M,_.x+=a[S*3]*M,_.y+=a[S*3+1]*M,_.z+=a[S*3+2]*M;for(let E=0;E<4;E++){let R=g.array[S*4+E]*x*M;R&&(v[e[f.array[S*4+E]]]=(v[e[f.array[S*4+E]]]||0)+R)}}}this.rest.push(_.divideScalar(b));let w=Object.entries(v).sort((S,M)=>M[1]-S[1]).slice(0,4),T=w.reduce((S,M)=>S+M[1],0);this.w.push(w.map(([S,M])=>[S,M/T]))}this.main=this.w[0][0][0];let m=new Uint16Array(l*4),p=new Float32Array(l*4);for(let y=0;y<l*4;y++)m[y]=f.array[y],p[y]=g.array[y]*x;for(let y=0;y<l;y++)if(d[y]>0){let _=Math.min(Math.floor(d[y]),c-2),v=d[y]-_;m.set([i+_,i+_+1,0,0],y*4),p.set([1-v,v,0,0],y*4)}t.setAttribute("skinIndex",new Ct(m,4)),t.setAttribute("skinWeight",new Ct(p,4)),this.bones=this.rest.map(()=>({matrixWorld:new ht})),this.inverse=this.rest.map(y=>new ht().makeTranslation(-y.x,-y.y,-y.z)),this.p=this.rest.map(Rn),this.q=this.rest.map(Rn),this.g=this.rest.map(Rn),this.g0=this.rest.map(Rn),this.a=this.rest.map(Rn),this.v=this.rest.map(Rn),this.dv=this.rest.map(Rn),this.len=this.rest.map((y,_)=>_?y.distanceTo(this.rest[_-1]):0),this.ready=!1,this.t=0}reset(){this.ready=!1}goals(){this.rest.forEach((t,e)=>{let n=this.g[e].set(0,0,0);for(let[i,s]of this.w[e])n.addScaledVector(u0.copy(t).applyMatrix4(this.skin(i)),s)})}update(t,e){let{o:n,p:i,q:s,g:o,g0:a,rest:l}=this,c=i.length;if(this.goals(),!this.ready||o[0].distanceTo(a[0])>.6){for(let m=0;m<c;m++)i[m].copy(o[m]),a[m].copy(o[m]),s[m].set(0,0,0),this.v[m].set(0,0,0);this.ready=!0}let h=Math.max(1,Math.ceil(t*240)),u=t/h,d=bM.setFromRotationMatrix(this.skin(this.main)),f=MM.fromArray(n.norm).applyQuaternion(d);this.t+=t;let g=SM.copy(f0).applyQuaternion(d).negate().add(f0).multiplyScalar(9.8*n.grav),x=1-Math.exp(-20*t);if(t>0)for(let m=1;m<c;m++){let p=this.dv[m].subVectors(o[m],a[m]).divideScalar(t).sub(this.v[m]).multiplyScalar(x);this.v[m].add(p)}if(t>0)for(let m=1;m<=h;m++){i[0].lerpVectors(a[0],o[0],m/h);for(let p=1;p<c;p++){let y=p/(c-1),_=qf.lerpVectors(a[p],o[p],m/h),v=Xf.subVectors(o[p],a[p]).divideScalar(t);this.a[p].copy(i[p].addScaledVector(v,u*n.follow)),s[p].multiplyScalar(Math.exp(-n.damp*u)),s[p].addScaledVector(u0.subVectors(_,i[p]),n.shape*u).addScaledVector(g,u*y).addScaledVector(this.dv[p],-(1-n.follow)/h).addScaledVector(e,n.wind*y*u*(1+.6*Math.sin(this.t*7+p))),i[p].addScaledVector(s[p],u)}for(let p=0;p<3;p++)for(let y=1;y<c;y++){let _=y/(c-1),v=qf.lerpVectors(a[y],o[y],m/h),b=this.len[y];i[y].sub(i[y-1]).setLength(b).add(i[y-1]);let w=Xf.subVectors(i[y],v),T=w.dot(f);T<0&&(i[y].addScaledVector(f,-T),w.subVectors(i[y],v));let S=w.length(),M=n.far*_;S>M*.6&&i[y].copy(v).addScaledVector(w,M*(.6+.4*Math.tanh((S/M-.6)/.4))/S)}for(let p=1;p<c;p++)s[p].subVectors(i[p],this.a[p]).divideScalar(u)}for(let m=0;m<c;m++){a[m].copy(o[m]);let p=Math.max(m-1,0),y=Math.min(m+1,c-1),_=qf.subVectors(o[y],o[p]).normalize(),v=Xf.subVectors(i[y],i[p]).normalize();this.bones[m].matrixWorld.compose(i[m],EM.setFromUnitVectors(_,v).multiply(d),wM)}}},qf=Rn(),Xf=Rn(),SM=Rn(),EM=new Vt,f0=new U(0,-1,0);var TM=.6,AM=.016,RM=.04,CM={casual:"\u{1F455}",bikini:"\u{1F459}",pareo:"\u{1F33A}",sport:"\u{1F3C3}",hoodie:"\u{1F9E2}",sundress:"\u{1F452}",knit:"\u{1F9F6}",coat:"\u{1F9E3}",office:"\u{1F4BC}",cafe:"\u2615",yukata:"\u{1F386}",dress:"\u2728",pajama:"\u{1F319}"},IM={id:"casual",label:"T\u30B7\u30E3\u30C4\u3068\u30B8\u30FC\u30F3\u30BA",tints:{}};function Zf(r){let t=new DataView(r);if(t.getUint32(0,!0)!==827804481)throw new Error("\u670D\u306E\u30D5\u30A1\u30A4\u30EB\u304C\u8AAD\u3081\u307E\u305B\u3093");let e=t.getUint32(4,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(r,8,e))),i=8+e;return{h:n,at:(s,[o,a])=>new s(r,i+o,a)}}function d0(r,t){let e=new de,n=r.n,i=t(Uint16Array,r.pos),s=new Float32Array(n*3),[o,a]=r.box;for(let f=0;f<n*3;f++)s[f]=o[f%3]+i[f]/65535*(a[f%3]-o[f%3]);let l=t(Uint8Array,r.col),c=new Float32Array(n*3),h=new Float32Array(n);for(let f=0;f<n;f++){for(let g=0;g<3;g++)c[f*3+g]=l[f*4+g]/255*1.27;h[f]=l[f*4+3]/255}let u=t(Int8Array,r.nrm),d=new Float32Array(n*3);for(let f=0;f<n;f++)for(let g=0;g<3;g++)d[f*3+g]=u[f*4+g]/127;return e.setAttribute("position",new Ct(s,3)),e.setAttribute("normal",new Ct(d,3)),e.setAttribute("color",new Ct(c,3)),e.setAttribute("_ow",new Ct(h,1)),e.setAttribute("uv",r.uv?new Ct(t(Uint16Array,r.uv),2,!0):new Ct(new Float32Array(n*2),2)),e.setAttribute("skinIndex",new Ct(t(Uint8Array,r.ji),4)),e.setAttribute("skinWeight",new Ct(t(Uint8Array,r.jw),4,!0)),e.setIndex(new Ct(n<65536?t(Uint16Array,r.idx):t(Uint32Array,r.idx),1)),ih(e)}var Ta={raise:[.8,1.3]},PM={sundress:{...Ta,shape:12,cone:.7,pleat:1.09},knit:{...Ta,shape:26,bend:.0012,pleat:1.55},coat:{...Ta,shape:34,bend:3e-4,air:3},cafe:{...Ta,shape:16},yukata:{shape:20,bend:.0012,air:3,sit:1.2,pinch:.4},dress:{shape:7,air:5,pleat:1.085},pareo:{...Ta,shape:8,cone:.7}},p0={casual:{of:/Shirt/,from:1.07,flare:.01},hoodie:{of:/Hoodie/,flare:.004,wave:.2,blouse:.009,shape:130},knit:{of:/Sweater/,flare:.005,wave:.3,blouse:.008,shape:110},office:{of:/Jacket/,flare:.013,wave:.25,shape:150,bend:6e-5},pajama:{of:/PajamaTop/,flare:.013,wave:.5,shape:60}},LM=(r,t)=>{let e=r.attributes.skinIndex.array,n=r.attributes.skinWeight.array,i=t.map(s=>s.startsWith("Skirt"));if(!i.includes(!0))return!1;for(let s=0;s<e.length;s++)if(i[e[s]]&&n[s]>3)return!0;return!1},oh=class{constructor(t,e,n){this.ch=t,this.base=e+"wear/",this.ver=n,this.id="casual",this.tint=null,this.shown=!0,this.cache=new Map,this.dynamic=[],this.wind=new U,this.lift=0,this.want=0,this.casual={top:[],shoes:[]},t.model.traverse(i=>{if(!i.isSkinnedMesh)return;let s=i.name+"|"+(i.parent?.name||"");/Akane_Shoes/.test(s)?this.casual.shoes.push(i):/Akane_(Shirt|Jeans|Arms|Ankles|Neck)/.test(s)&&this.casual.top.push(i)}),this.inv={};for(let i of t.skins)i.skeleton.bones.forEach((s,o)=>{this.inv[s.name]||=i.skeleton.boneInverses[o]});this.tmp={}}async index(){return this.idx||=(async()=>{let t=await(await fetch(this.base+"wear.json"+this.ver)).json();return this.info=t,this.list=[IM,...t.list].map(e=>({...e,icon:CM[e.id]||"\u{1F457}"})),this.legs=t.legs,this.sleeves=Object.fromEntries(t.bones.map(e=>[e.n,new nh(e,n=>this.skin(n))])),this.plain(),this.list})()}plain(){let t=x=>this.casual.top.filter(m=>x.test(m.name+"|"+(m.parent?.name||""))&&m.material.uniforms?.uShade),[e]=t(/Akane_Shirt/),[n]=t(/Akane_Jeans/);if(!e||!n)return;let i=e.skeleton.bones.map(x=>x.name),s=p0.casual,o=e.geometry,a=this.casual.top.filter(x=>x.geometry===o),l=t(/Akane_(Arms|Neck|Ankles)/),c=new Float32Array(o.attributes.position.count);for(let x=0;x<c.length;x++)o.attributes.position.array[x*3+1]<1.02&&(c[x]=1);let h=[Jc("Tee",o,c),Jc("Jeans",n.geometry)],u=Zc(this.legs,jc(n.geometry,n.skeleton.bones.map(x=>x.name)));for(let x of[n,...l])x.geometry.setAttribute("aOver",new Ct(x===n?new Uint8Array(x.geometry.attributes.position.count):Qc(x.name.startsWith("Akane_")?x.name:"Akane_Skin",x.geometry,h),1,!0)),x.material.defines.LAYER||(x.material.defines.LAYER=1,Object.assign(x.material.uniforms,$c()),x.material.needsUpdate=!0);let d=new Sa([o],i,u,x=>this.skin(x),{...s,inner:[n.geometry]}),f=new Ms([...e.skeleton.bones,...d.bones],[...e.skeleton.boneInverses,...d.inverse]);for(let x of a)x.bind(f,x.bindMatrix);this.plainTrunk=new To([e,...l].map(x=>({g:x.geometry,names:x.skeleton.bones.map(m=>m?.name)})),x=>this.joint(x),x=>this.skin(x));let g=[];this.ch.model.traverse(x=>{x.isSkinnedMesh&&/^Akane_(Head\d*|Ears|HairCap)$/.test(x.name)&&g.push({g:x.geometry,names:x.skeleton.bones.map(m=>m?.name)})}),this.head=new To(g,x=>this.joint(x),x=>this.skin(x),c0),this.tee={hem:d,lit:[n.material],low:[]},this.id==="casual"&&!this.now&&(this.dynamic=[d])}skin(t){return(this.tmp[t]||=new ht).multiplyMatrices(this.ch.bones[t].matrixWorld,this.inv[t])}joint(t){return new U().setFromMatrixPosition(this.inv[t].clone().invert()).toArray()}async file(t){let e=await fetch(this.base+t+this.ver);if(!e.ok)throw new Error(t+" "+e.status);return e.arrayBuffer()}skeleton(t,e){let n=[],i=[];for(let s of t){let o=this.sleeves[s],a=s.startsWith("Skirt")?"Hips":s;n.push(o||this.ch.bones[a]),i.push(o?o.rest:this.inv[a])}return e&&(n.push(...e.bones),i.push(...e.inverse)),new Ms(n,i)}mesh(t,e,n,i,s){let o=(l,c)=>{let h=new Ki(e,l);return h.bind(n,DM),h.frustumCulled=!1,h.name=(c?"line_":"wear_")+t.name,c?(this.ch.outlines.push(h),this.ch.lineOff&&h.layers.set(5)):h.castShadow=!0,s.add(h),h},a=o(i);return t.line&&(i.userData.line=o(th({w:t.line.w,mat:"line_"+t.name,color:new rt(t.line.color).toArray()},i.defines.TUCK,!1,!0),!0).material),a}async body(){return this.bd||=(async()=>{let{h:t,at:e}=Zf(await this.file("body.bin"));this.bodyJoints=t.joints;let n=new Fe,i={},s=this.skeleton(t.joints);n.visible=!1;for(let o of t.meshes){let a=d0(o,e),l=a.index.array;a.setAttribute("aOver",new Ct(new Uint8Array(a.attributes.position.count),1,!0)),a.setAttribute("aTuck",new Ct(new Uint8Array(a.attributes.position.count),1,!0));let c=So(o.mat.name,o.mat,{},!0,{TUCK:1,LAYER:1});this.mesh(o,a,s,c,n),i[o.name]={g:a,full:l,mat:c}}return this.parts=i,this.ch.model.add(n),{G:n,parts:i}})()}async warm(t){if(t==="casual"||this.cache.has(t))return;let{h:e}=Zf(await this.file(t+".bin"));await Promise.all([...new Set(e.meshes.flatMap(n=>[n.tex,n.ntex]).filter(Boolean))].map(async n=>(await fetch(this.base+n+".webp"+this.ver)).blob()))}async load(t){return this.cache.has(t)||this.cache.set(t,(async()=>{let{h:e,at:n}=Zf(await this.file(t+".bin")),i=new Qi,s={},o=new Fe,a=e.meshes.map(S=>d0(S,n));o.visible=!1;let l=null,c=a.filter(S=>LM(S,e.joints));if(c.length&&(this.sec||=Zc(this.legs,jc((await this.body()).parts.Akane_Body.g,this.bodyJoints)),l=new _r(c,e.joints,this.sec,S=>this.skin(S),e.cloth||PM[t]),l.hands=["L","R"].map(S=>({bone:"Hand_"+S,a:this.joint("Hand_"+S),b:this.joint("Middle1_"+S)}))),l){let S=e.meshes.flatMap((M,E)=>/Geta|Sandal|Boots|Loafers|Pumps|Shoes|Mule|Slipper/.test(M.name)?[a[E]]:[]);l.shoe(S.length?S:[(await this.body()).parts.Akane_Body.g])}let h=p0[t],u=h?e.meshes.flatMap((S,M)=>h.of.test(S.name)?[a[M]]:[]):[],d=this.layers(e.meshes.map(S=>S.name),a,e.joints,h);l&&a.forEach((S,M)=>{e.meshes[M].name==="Inner"&&this.slim(S)});let f=null,g=null;u.length&&(this.sec||=Zc(this.legs,jc((await this.body()).parts.Akane_Body.g,this.bodyJoints)),f=new Sa(u,e.joints,this.sec,S=>this.skin(S),{...h,inner:a.filter((S,M)=>/Pants|Slacks|Shorts|Pleats/.test(e.meshes[M].name))},l),g=this.skeleton(e.joints,f));let x=this.skeleton(e.joints,l),m=[],p={};for(let S of new Set((Yf[t]||[]).map(M=>M.of))){let M=e.meshes.findIndex(N=>N.name===S);if(M<0)continue;let E=Kf(a[M]),R=[],L=u.includes(a[M])?f:c.includes(a[M])?l:null,C=e.joints.length+(L?L.bones.length:0);for(let N of Yf[t].filter(F=>F.of===S))R.push(new rh(a[M],e.joints,N,C,F=>this.skin(F),E)),C+=N.points;p[S]=this.skeleton(e.joints,{bones:[...L?.bones||[],...R.flatMap(N=>N.bones)],inverse:[...L?.inverse||[],...R.flatMap(N=>N.inverse)]}),m.push(...R)}await Promise.all([...new Set(e.meshes.flatMap(S=>[S.tex,S.ntex]).filter(Boolean))].map(async S=>{let M=await i.loadAsync(this.base+S+".webp"+this.ver);M.flipY=!1,M.colorSpace=zn,M.anisotropy=4,s[S]=M}));let y={},_=[],v=[],b=l?l.low<.3?[l.low+.02,.98,RM]:[l.low-.1,.98,AM]:[0,0,0];for(let[S,M]of e.meshes.entries()){let E=So(M.mat.name,{...M.mat,map:M.tex,normalMap:M.ntex},s,!0,{TINT:1,LAYER:1});E.uniforms.uK.value=e.k,y[M.g]=[E,M.mat.color],this.mesh(M,a[S],p[M.name]||(u.includes(a[S])?g:x),E,o),/Pants|Slacks|Shorts|Tights|Leggings|Inner|Socks/.test(M.name)&&!c.includes(a[S])&&this.behind(E,b),(f&&!u.includes(a[S])?_:c.includes(a[S])||u.includes(a[S])?[]:v).push(E)}let w=Object.fromEntries(Object.entries(e.tuck).map(([S,M])=>[S,n(Uint8Array,M).slice()]));if(l&&!l.open){let S=(await this.body()).parts;for(let[M,E]of Object.entries(w)){let R=S[M].g.attributes.position.array;for(let L=0;L<E.length;L++){let C=R[L*3+1];E[L]<220&&C<.84&&Math.abs(R[L*3])<.24&&(E[L]=l.low<.3&&C>l.low+.2?255:Math.max(E[L],220*Oe(l.low+.1,l.low+.25,C)))}}}let T=new To([...a.map(S=>({g:S,names:e.joints})),{g:(await this.body()).parts.Akane_Body.g,names:this.bodyJoints}],S=>this.joint(S),S=>this.skin(S));return this.ch.model.add(o),{h:e,G:o,trunk:T,mats:y,sk:x,hsk:g,fsk:p,flaps:m,drape:l,hem:f,over:d,lit:_,low:v,back:b,tuck:w,last:performance.now()}})().catch(e=>{throw this.cache.delete(t),e})),this.cache.get(t)}behind(t,e){t.uniforms.uBack.value.fromArray(e),t.userData.line?.uniforms.uBack.value.fromArray(e)}async skinOver(t){let e=await this.body();for(let[n,{g:i,mat:s}]of Object.entries(e.parts))this.behind(s,t.back),t.skin||={},i.setAttribute("aOver",new Ct(t.skin[n]||=Qc(n,i,t.over),1,!0))}layers(t,e,n,i){let s=e.map((o,a)=>{let l=o.attributes.skinIndex.array,c=o.attributes.skinWeight.array,h=o.attributes.position.array,u=new Float32Array(h.length/3),d=n.map(x=>x.startsWith("Skirt")),f=n.map(x=>/Arm|Hand|Fore|Sleeve/.test(x)),g=i?.of.test(t[a]);for(let x=0;x<u.length;x++){let m=0;for(let p=0;p<4;p++)d[l[x*4+p]]&&(u[x]+=c[x*4+p]/255),f[l[x*4+p]]&&c[x*4+p]&&(m=1);g&&!m&&h[x*3+1]<1&&(u[x]=1)}return Jc(t[a],o,u)});return e.forEach((o,a)=>{let l=Qc(t[a],o,s);/Hoodie|Sweater|Jacket|PajamaTop|Coat|Blouse|CafeShirt/.test(t[a])&&this.pit(o,l),o.setAttribute("aOver",new Ct(l,1,!0))}),s}slim(t){let e=t.attributes.position.array,n=e.length/3,i=[[0,0,0],[0,0,0]],[s,o]=[.88,1.02];for(let a=0;a<n;a++)if(e[a*3+1]<s){let l=i[e[a*3]<0?1:0];l[0]+=e[a*3],l[1]+=e[a*3+2],l[2]++}if(!(!i[0][2]||!i[1][2]))for(let a=0;a<n;a++){let l=e[a*3+1],c=i[e[a*3]<0?1:0],h=Oe(s,o,l),u=c[0]/c[2]*(1-h)-e[a*3],d=c[1]/c[2]-e[a*3+2],f=.014*(1-h)/(Math.hypot(u,d)||1);e[a*3]+=u*f,e[a*3+2]+=d*f}}pit(t,e){let n=t.attributes.position.array;for(let i of["UpperArm_L","UpperArm_R"]){let[s,o,a]=this.joint(i),l=t.attributes._ow;for(let c=0;c<e.length;c++){let h=Math.hypot((n[c*3]-s*.93)/.05,(n[c*3+1]-o+.075)/.05,(n[c*3+2]-a)/.06);h<1&&(e[c]=Math.max(e[c],Math.round((1-h)*200))),h<2.4&&(l.array[c]=h<2?h/2-1.001:l.array[c]*Oe(2,2.4,h))}}return e}color(t,e){let n=t.h.tints[e]||{};for(let[i,[s,o]]of Object.entries(t.mats))s.uniforms.uTint.value.set(n[i]||o).convertLinearToSRGB()}async set(t,e=null){await this.index();let n=++this.want,i=this.list.find(c=>c.id===t)||this.list[0];t=i.id;let s=Object.keys(i.tints);e=s.includes(e)?e:s[0]??null;let o=t==="casual"?null:await this.load(t),a=o?await this.body():null;if(n!==this.want)return!1;if(o&&(this.color(o,e),o.last=performance.now(),this.id!==t))for(let[c,{g:h,full:u}]of Object.entries(a.parts)){let d=o.tuck[c],f=h.attributes.aTuck;f.array.set(d),h.userData.from.forEach(([x,m],p)=>{f.array[h.userData.base+p]=(f.array[x]+f.array[m])/2}),f.needsUpdate=!0;let g=[];for(let x=0;x<u.length;x+=3)(f.array[u[x]]<255||f.array[u[x+1]]<255||d[u[x+2]]<255)&&g.push(u[x],u[x+1],u[x+2]);h.setIndex(new Ct(new u.constructor(g),1))}if(o&&await this.skinOver(o),n!==this.want)return!1;let l=this.id!==t;if(this.id=t,this.tint=e,this.now=o,this.lift=o?o.h.lift/1e3:0,this.stride=o?o.h.stride:1,this.dynamic=[],o){o.drape&&(l&&o.drape.reset(),this.dynamic.push(o.drape)),o.hem&&(l&&o.hem.reset(),this.dynamic.push(o.hem));for(let c of o.flaps)l&&c.reset(),this.dynamic.push(c);for(let c of Object.keys(this.sleeves))o.h.joints.includes(c)&&(l&&this.sleeves[c].reset(),this.dynamic.push(this.sleeves[c]))}else this.tee&&(this.dynamic=[this.tee.hem],l&&this.tee.hem.reset());return this.show(this.shown),this.trim(),!0}show(t){this.shown=t;let e=this.now;for(let n of this.casual.top)n.visible=t&&!e;for(let n of this.casual.shoes)n.visible=t&&(!e||e.h.base.includes("Akane_Shoes"));this.bd?.then(n=>{n.G.visible=t&&!!this.now});for(let n of this.cache.values())n.then(i=>{i.G.visible=t&&i===this.now}).catch(()=>{})}async trim(){let t=[];for(let[e,n]of this.cache){let i=await n.catch(()=>null);i&&t.push([e,i])}t.sort((e,n)=>n[1].last-e[1].last);for(let[e,n]of t.slice(4))n!==this.now&&(this.cache.delete(e),n.G.removeFromParent(),n.G.traverse(i=>{if(!i.isMesh)return;i.geometry.dispose(),i.material.uniforms.uMap?.value?.dispose(),i.material.uniforms.uNormal?.value?.dispose(),i.material.dispose();let s=this.ch.outlines.indexOf(i);s>=0&&this.ch.outlines.splice(s,1)}),n.sk.dispose(),n.hsk?.dispose(),Object.values(n.fsk).forEach(i=>i.dispose()))}get trunk(){return this.now?this.now.trunk:this.plainTrunk}update(t){let e=performance.now();for(let n of this.dynamic)if(n instanceof _r){n.wind.copy(this.wind).multiplyScalar(this.gust()),n.floor.copy(this.ch.root.position),n.floor.y-=this.lift+(this.ch.air||0),n.up.copy(this.ch.feet.n),n.seat=this.ch.chair?.box||null;{let i=this.ch.vigor||0,s=n.seat?0:n.low<.3?i>.9?TM:0:i,o=n.keep||0;n.keep=o+(s-o)*(1-Math.exp(-(s>o?30:5)*t))}n.update(t)}else n.update(t,this.wind);this.shade(),this.cost=(this.cost||0)*.95+(performance.now()-e)*.05}shade(){let t=this.now||this.tee;if(!t)return;let e=t.hem||t.drape,n=(i,s)=>{if(!i||!s.length)return;let o=s[0].uniforms;Km(i,o);for(let a of s)a.uniforms.uHem=o.uHem,a.uniforms.uHemInv=o.uHemInv,a.uniforms.uHemK=o.uHemK,a.uniforms.uHemT=o.uHemT};if(n(e,t.hem?t.lit:t.low),t.drape){let i=this.skins||=[];this.parts&&!i.length&&i.push(...Object.entries(this.parts).filter(([s])=>/Body|Leg/.test(s)).map(([,s])=>s.mat)),n(t.drape,i)}}gust(){let t=performance.now()/1e3;return .35+.65*(.5+.5*Math.sin(t*1.3)*Math.sin(t*.47+1))}get drape(){return this.now?.drape||null}get hem(){return(this.now||this.tee)?.hem||null}reset(){this.drape?.reset(),this.hem?.reset(),this.now?.flaps.forEach(t=>t.reset());for(let t of Object.values(this.sleeves||{}))t.reset()}},DM=new ht;var fe={radius:.0185,max:[.0085,.0032,.005],rest:0,spread:0,near:0,side:[.95,1.35],tall:[.7,1.1],speed:24,bounce:.86,pupil:.07,light:-.2,sway:.001,swaySpeed:15,swayBounce:.26,tiny:[.01,.006],lid:.62},m0={Wide:[.9,.84,.92,0],EyeSad:[1.03,1.08,1.2,1],Smile:[1,1.05,1.08,.15],EyeAngry:[.97,.9,.86,0],HalfLid:[1,1.04,.95,0]},on=Xt.clamp,jf=()=>new U,$f=Xt.smoothstep,g0=(r,t)=>r/Math.pow(1+Math.pow(Math.abs(r)/t,4),.25),Ao=class{constructor(t=0){this.x=t,this.v=0}to(t,e,n,i){for(let s=Math.max(1,Math.ceil(i*240)),o=i/s;s--;)this.v+=(e*e*(t-this.x)-2*n*e*this.v)*o,this.x+=this.v*o;return this.x}set(t){this.x=t,this.v=0}},ah=class{hit(t,e,n){let[i,s,o,a]=this.ball,[l,c,h]=this.ball2,u=t.c.z-fe.radius,d=Math.tan(e)*t.s,f=Math.tan(n)/Math.cos(e),g=t.c.x*t.s,x=0,m=0;for(let p=0;p<6;p++){let y=g+x-i,_=t.c.y+m-s,v=o-a*y-h*(1-Math.sqrt(on(1-(y/l)**2-(_/c)**2,.06,1))),b=on(v-u,.006,.03);x=.5*x+.5*on(d*b,-.014,.014),m=.5*m+.5*on(f*b,-.012,.012)}return[x*t.s,m]}constructor(t,e){this.ch=t,this.on=!0,this.target=null,this.dark=0,this.snap=!0,this.t=0,this.next=1,this.off=[0,0],this.lid=0,this.wide=0,this.weight=0,this.fear=[1,1,1,0];let n=e.eye;this.ball=n.ball,this.ball2=n.ball2,this.eyes=[1,-1].map(s=>({s,c:jf().set(n.c[0]*s,n.c[1],n.front),x:new Ao,y:new Ao(fe.rest),lx:new Ao,ly:new Ao,out:{x:0,y:0},parts:{}})),t.model.traverse(s=>{let o=/Akane_Eye_([LR])_(Iris|Pupil|Ring|Light)/.exec(s.name);o&&s.material.uniforms?.uEyeM&&(this.eyes[o[1]==="L"?0:1].parts[o[2]]=s.material.uniforms)});for(let s of this.eyes)for(let o of Object.values(s.parts))o.uEyeC.value.set(n.c[0],n.c[1],s.s),o.uBall.value.fromArray(n.ball),o.uBall2.value.fromArray(n.ball2),o.uEyeLo.value=n.lo;let i=t.skins[0].skeleton;this.bone=i.bones.findIndex(s=>s.name==="Head"),this.sk=i,this.M=new ht,this.I=new ht,this.hq=null,this.hy=null,this.p=jf(),this.w=jf()}update(t){let{ch:e,M:n,I:i}=this;n.multiplyMatrices(this.sk.bones[this.bone].matrixWorld,this.sk.boneInverses[this.bone]),i.copy(n).invert(),this.t+=t;let s=this.on&&this.target?1:0,o=[[0,0],[0,0]];if(this.target){let m=this.p.copy(this.target).applyMatrix4(i),p=Math.atan2(m.x,m.z-this.eyes[0].c.z),y=Math.atan2(m.y-this.eyes[0].c.y,Math.hypot(m.x,m.z-this.eyes[0].c.z));s*=(1-$f(Math.abs(p),...fe.side))*(1-$f(Math.abs(y),...fe.tall)),this.eyes.forEach((_,v)=>{let b=m.x-_.c.x,w=m.y-_.c.y,T=m.z-_.c.z;o[v]=[Xt.lerp(p,Math.atan2(b,T),fe.near),Math.atan2(w,Math.hypot(b,T))]})}this.weight=this.snap?s:Xt.damp(this.weight,s,9,t),this.slow=this.snap?o[0][0]*s:Xt.damp(this.slow,o[0][0]*s,2.5,t),Math.abs(o[0][0]*s-this.slow)>.3&&this.t-(this.shut||-9)>1.6&&(this.shut=this.t,e.canBlink&&e.blinkP<0&&Math.random()<.6&&(e.blinkT=0)),(this.next-=t)<0&&(this.next=.5+Math.random()*1.9,this.off=[(Math.random()*2-1)*fe.tiny[0],(Math.random()*2-1)*fe.tiny[1]]);let a=new Vt().setFromRotationMatrix(n),l=this.w.setFromMatrixPosition(n).y,c=0,h=0;if(this.hq&&t>0&&!this.snap){let m=this.hq.clone().invert().multiply(a),p=m.w<0?-2:2;c=on(-m.y*p/t*35e-5,-1,1)*1,h=on(m.x*p/t*35e-5-(l-this.hy)/t*.0016,-1,1)}this.hq=a,this.hy=l;let u=[1,1,1,0];for(let m in m0){let p=on(e.face[m]||0,0,1);for(let y=0;y<4;y++)u[y]+=(m0[m][y]-(y<3?1:0))*p}this.target&&(u[1]*=1+.07*(1-$f(this.p.distanceTo(this.eyes[0].c),.45,1.3))),u[1]*=1+.08*this.dark;let d=on(e.lidNow||0,0,1),f=on(e.face.Wide||0,0,1),g=.003*on(e.face.HalfLid||0,0,1)+.0026*on(e.face.EyeAngry||0,0,1)+.004*this.lid;for(let[m,p]of this.eyes.entries()){let y=this.weight,[_,v]=this.hit(p,on(o[m][0]*y,-.9,.9)+this.off[0],on(o[m][1]*y,-.8,.8)+this.off[1]),b=g0(_,fe.max[0])+fe.spread*p.s,w=g0(v,v>0?fe.max[1]:fe.max[2])+fe.rest-.001*f;this.snap&&(p.x.set(b),p.y.set(w));let T=p.x.to(b,fe.speed,fe.bounce,t),S=p.y.to(w,fe.speed,fe.bounce,t);p.out.x=T,p.out.y=S;let M=$=>fe.sway*Math.tanh($/fe.sway),E=M(p.lx.to(on(c-p.x.v*.02,-.004,.004),fe.swaySpeed,fe.swayBounce,t)),R=M(p.ly.to(on(h-p.y.v*.02,-.004,.004),fe.swaySpeed,fe.swayBounce,t)),L=u[3],C=this.t,N=L*22e-5*Math.sin(C*5.3+m),F=L*18e-5*Math.sin(C*7.1+m*2),P=1-.07*(T/fe.max[0])**2,z=1-.07*d,O=-7e-4*d,W=($,it,At,Ht,Jt=Ht)=>{let Ut=p.parts[$];Ut&&Ut.uEyeM.value.set(it,At,Ht*P,Jt*z)};W("Iris",T,S+O,u[0]),W("Ring",T,S+O,u[0]),W("Pupil",T*(1+fe.pupil)-E*.18,(S-fe.rest)*(1+fe.pupil)+fe.rest+O-R*.18,u[0]*u[1]),W("Light",T*(1+fe.light)+E+N,(S-fe.rest)*(1+fe.light)+fe.rest+O-g+R+F,u[0]*u[2]*(1+.05*L*Math.sin(C*6.1)))}let x=(this.eyes[0].out.y+this.eyes[1].out.y)/2-fe.rest+.001*f;this.lid=on(-x*fe.lid/.0148,0,.3),this.wide=on(x*fe.lid/.0045,0,.45),this.snap=!1}};var Kt=(r=0,t=0,e=0)=>new U(r,t,e),Cn=()=>new Vt,ze=Xt.clamp,lh=Xt.damp,Re=Math.PI/180,xn=Xt.smoothstep,fn={dip:[.77,.75,.75,.57],drag:[[1,2,.07],[2,3,.15],[3,4,.22],[1,3,.02],[2,4,.05]],freq:[8.5,7.6,6.6,7],thumb:7.5,zeta:.62,lag:.42,sway:.01,drift:2.6,flex:[-18,92],pip:[-2,108],spread:17,r:[.008,.0068,.0054],reach:.13,soft:16,gap:.0012,coin:{r:.0125,thick:.0019,sec:.25}},x0=["Index","Middle","Ring","Little"],UM=[-1,-.25,.55,1];var $n=[80,96,0],Jf={open:{f:[[0,4,7],[0,4,3],[0,5,5],[-2,7,9]],thumb:{rest:[-4,16,2,0,0]}},peace:{f:[[2,4,11],[3,4,-9],$n,$n],thumb:{to:["Ring",1,1,.4]}},ok:{f:[[50,46,0],[2,8,3],[-4,8,6],[-10,8,10]],thumb:{to:["Index",2,-1,.55]}},fox:{f:[[-4,4,4],[62,26,0],[62,26,0],[-8,5,6]],thumb:{to:["Middle",2,-1,.6]}},point:{f:[[0,3,0],$n,$n,$n],thumb:{to:["Middle",1,1,.4]}},heart:{f:[[34,34,0],$n,$n,$n],thumb:{to:["Index",1,-1,.62]}},fist:{f:[$n,$n,$n,$n],thumb:{to:["Middle",1,1,.3]}},pinch:{f:[[52,40,0],[50,52,0],[66,88,0],[68,90,0]],thumb:{to:["Middle",2,-1,.5]}}},Ls=[{id:"peace",label:"\u30D4\u30FC\u30B9",icon:"\u270C\uFE0F",arm:"Sign",sec:3.2,face:"smile"},{id:"fox",label:"\u304D\u3064\u306D",icon:"\u{1F98A}",arm:"Sign",sec:3.8,turn:14,face:"normal"},{id:"ok",label:"OK",icon:"\u{1F44C}",arm:"Sign",sec:3,turn:52,face:"smile"},{id:"heart",label:"\u6307\u30CF\u30FC\u30C8",icon:"\u{1FAF0}",arm:"Sign",sec:3,turn:40,face:"smile"},{id:"count",label:"\u6307\u6298\u308A",icon:"\u{1F590}\uFE0F",arm:"Sign",sec:6.4,face:"normal"},{id:"ripple",label:"\u6307\u306E\u6CE2",icon:"\u{1F30A}",arm:"Sign",sec:5.2,face:"normal"},{id:"snap",label:"\u3071\u3061\u3093",icon:"\u{1F3B5}",arm:"Snap",sec:1.4,face:"normal"},{id:"coin",label:"\u30B3\u30A4\u30F3",icon:"\u{1FA99}",arm:"Coin",sec:8.4,face:"normal"}],hh=class{constructor(t,e){this.ch=t;let n=l=>Kt(l[0],l[2],-l[1]),i=Object.fromEntries(Object.entries(e.hand).map(([l,c])=>[l,n(c)])),s=t.skins[0].skeleton,o=Object.fromEntries(e.bones.map(l=>[l.n,l])),a=l=>{let c=s.boneInverses[s.bones.indexOf(t.bones[l])].clone().invert(),h=Kt(),u=Cn();return c.decompose(h,u,Kt()),{p:h,q:u}};this.hands=["L","R"].map(l=>{let c=l==="L"?1:-1,h=m=>c>0?m.clone():Kt(m.x,-m.y,-m.z),u=m=>Kt(m.x*c,m.y,m.z),d=t.bones["Hand_"+l],f=a("Hand_"+l),g={s:l,k:c,bone:d,inv:s.boneInverses[s.bones.indexOf(d)],flex:h(i.flex),side:h(i.side),along:u(i.along),roll:h(i.along),tax:h(i.thumb),back:u(i.side),q0:null,w0:Kt(),p0:Kt(),v0:Kt(),hot:0},x=m=>[1,2,3].map(p=>{let y=m+p+"_"+l,_=t.bones[y],v=a(y),b=p===1?f:a(m+(p-1)+"_"+l);return{b:_,pre:b.q.clone().invert(),post:v.q.clone(),preI:b.q.clone(),postI:v.q.clone().invert(),h:v.p.clone(),t:n(o[y].t)}});return g.f=x0.map((m,p)=>({n:m,i:p,j:x(m),x:new Float64Array(4),v:new Float64Array(4),g:new Float64Array(4),R:[Cn(),Cn(),Cn()],P:[Kt(),Kt(),Kt(),Kt()]})),g.t={n:"Thumb",j:x("Thumb"),x:new Float64Array(5),v:new Float64Array(5),g:new Float64Array(5),hold:0,R:[Cn(),Cn(),Cn()],P:[Kt(),Kt(),Kt(),Kt()]},g.palm=g.back.clone().negate(),g.tpalm=g.tax.clone().cross(g.t.j[2].t.clone().sub(g.t.j[1].h).normalize()),g}),this.trick=null,this.t=0,this.time=0,this.mix=0,this.rub=6,this.coin=null,this.tap=0,this.w=0}start(t){this.trick=Ls.find(e=>e.id===t)||null,this.t=0,this.snapped=!1}end(){this.trick=null}fk(t,e){let{j:n,x:i,R:s,P:o}=e,a=Ps,l=Aa;s[0].setFromAxisAngle(t.side,i[3]).multiply(a.setFromAxisAngle(t.flex,i[0])),s[1].copy(s[0]).multiply(a.setFromAxisAngle(t.flex,i[1])),s[2].copy(s[1]).multiply(a.setFromAxisAngle(t.flex,i[2])),o[0].copy(n[0].h);for(let c=0;c<3;c++)o[c+1].copy(l.copy(n[c].t).sub(n[c].h)).applyQuaternion(s[c]).add(o[c]);return o}tk(t,e=t.t.x){let{j:n,R:i,P:s}=t.t,o=Ps,a=Aa;i[0].setFromAxisAngle(t.roll,e[0]).multiply(o.setFromAxisAngle(t.side,-e[1])).multiply(o.setFromAxisAngle(t.tax,e[2])),i[1].copy(i[0]).multiply(o.setFromAxisAngle(t.tax,e[3])),i[2].copy(i[1]).multiply(o.setFromAxisAngle(t.tax,e[4])),s[0].copy(n[0].h);for(let l=0;l<3;l++)s[l+1].copy(a.copy(n[l].t).sub(n[l].h)).applyQuaternion(i[l]).add(s[l]);return s}pad(t,e){let{P:n,R:i}=t.t;return e.copy(n[2]).lerp(n[3],.62).add(Aa.copy(t.tpalm).applyQuaternion(i[2]).multiplyScalar(.0068))}on(t,e,n,i,s,o){return this.fk(t,e),o.copy(e.P[n]).lerp(e.P[n+1],s).add(Aa.copy(t.back).applyQuaternion(e.R[n]).multiplyScalar(i*(fn.r[n]+.001)))}reach(t,e,n){let i=[.5,.3,.35,.3,.3],s=Kt(),o=Kt(),a=[];for(let l=0;l<5&&(this.tk(t,n),this.pad(t,s),o.copy(e).sub(s),!(o.lengthSq()<1e-7));l++){let c=s.clone();for(let d=0;d<5;d++)n[d]+=.01,this.tk(t,n),a[d]=this.pad(t,Kt()).sub(c).multiplyScalar(100*i[d]),n[d]-=.01;let h=new Qt,u=[0,0,0,0,0,0,0,0,0];for(let d of a){let f=[d.x,d.y,d.z];for(let g=0;g<3;g++)for(let x=0;x<3;x++)u[g*3+x]+=f[g]*f[x]}u[0]+=4e-6,u[4]+=4e-6,u[8]+=4e-6,h.set(...u).invert(),o.applyMatrix3(h);for(let d=0;d<5;d++)n[d]=ze(n[d]+ze(a[d].dot(o)*i[d],-.35,.35),ch[d][0]*Re,ch[d][1]*Re)}return n}read(t){for(let n of t.f)for(let i=0;i<3;i++){let s=n.j[i],o=Ps.copy(s.preI).multiply(s.b.quaternion).multiply(s.postI),a=l=>2*Math.atan2((o.x*l.x+o.y*l.y+o.z*l.z)*(o.w<0?-1:1),Math.abs(o.w));n.g[i]=a(t.flex),i||(n.g[3]=a(t.side))}let e=t.t;e.g[0]=e.g[1]=0,e.j.forEach((n,i)=>{let s=Ps.copy(n.preI).multiply(n.b.quaternion).multiply(n.postI);e.g[2+i]=2*Math.atan2((s.x*t.tax.x+s.y*t.tax.y+s.z*t.tax.z)*(s.w<0?-1:1),Math.abs(s.w))}),e.to=null}sign(t,e,n=e,i=0,s=1){let o=Xt.lerp;t.f.forEach((l,c)=>{let h=Jf[e].f[c],u=Jf[n].f[c],d=o(h[0],u[0],i)*Re,f=o(h[1],u[1],i)*Re,g=o(h[2],u[2],i)*Re*Math.sign(UM[c])*t.k*t.k;l.g[0]=o(l.g[0],d,s),l.g[1]=o(l.g[1],f,s),l.g[2]=o(l.g[2],f*fn.dip[c],s),l.g[3]=o(l.g[3],g,s)});let a=Jf[i<.5?e:n].thumb;if(a.to)t.t.to=[a.to,s*Math.abs(1-2*Math.min(i,1-i)*1)];else for(let l=0;l<5;l++)t.t.g[l]=o(t.t.g[l],a.rest[l]*Re,s)}each(t,e,n,i,s=1){let o=t.f[e],a=Xt.lerp;o.g[0]=a(o.g[0],n*Re,s),o.g[1]=a(o.g[1],i*Re,s),o.g[2]=a(o.g[2],i*fn.dip[e]*Re,s)}tricks(t,e){let n=this.trick;if(!n||t.s!=="R")return;let i=this.t,s=xn(i,.1,.34)*(1-xn(i,n.sec-.42,n.sec-.12));if(n.id==="count"){let o=(i-.75)/.5;this.sign(t,"open","open",0,s);let a=c=>xn(o,c,c+.55)-xn(o,9-c,9.55-c);for(let c=0;c<4;c++){let h=a(c+1);this.each(t,c,4+78*h,6+90*h,s)}let l=a(0);t.t.fold=l,l>.01&&(t.t.to=[o<5?["Ring",0,-1,.1]:["Ring",0,-1,.1],l*s])}else if(n.id==="ripple"){this.sign(t,"open","open",0,s);let o=(i-.5)/1.35;for(let a=0;a<4;a++){let l=ze(o%1*1.55-(3-a)*.16,0,1),c=o<0||o>3?0:.5-.5*Math.cos(2*Math.PI*l);this.each(t,a,2+76*c,6+84*c,s)}}else if(n.id==="snap"){let o=i<.6?0:xn(i,.6,.635);this.sign(t,"pinch","pinch",0,s),o&&(this.each(t,1,50+32*o,52+48*o,s),t.t.to=[["Index",1,-1,.5],s]),i>.62&&!this.snapped&&(this.snapped=!0,this.onsnap?.(this.at(t,1,Kt())))}else n.id==="coin"?this.roll(t,i,s):this.sign(t,n.id,n.id,0,s)}at(t,e,n){return this.fk(t,t.f[e]),this.world(t,n.copy(t.f[e].P[3]))}world(t,e){return e.applyMatrix4(t.inv).applyMatrix4(t.bone.matrixWorld)}roll(t,e,n){let i=fn.coin,s=3*i.sec+1,o=Math.max(0,e-.55)%s,a=o/i.sec;t.t.to=null;for(let l=0;l<4;l++){let c=u=>Math.exp(-(u*u)/.1),h=-15*c(a-(l-.45))+17*c(a-(l+.55));this.each(t,l,30+h*(a<3.7?1:0),46,n)}t.f.forEach((l,c)=>{l.g[3]*=1-n}),this.coinU=[o,n]}placeCoin(t){let e=fn.coin,n=this.trick;if(!n||n.id!=="coin"||!this.coinU){this.coin&&(this.coin.visible=!1);return}if(!this.coin){let f=new wi(e.r,e.r,e.thick,28).toNonIndexed(),g=new wi(e.r*1.09,e.r*1.09,e.thick*1.9,28),x=this.coin=new Fe;x.add(new he(f,new Ss({color:"#f1c15a",emissive:"#6b4312",emissiveIntensity:.35})),new he(g,new Ke({color:"#7a4a2a",side:Ve}))),this.ch.root.parent.add(x)}let[i,s]=this.coinU,o=this.coin,a=(f,g=1)=>{let x=t.f[ze(f,0,3)];return this.fk(t,x),Kt().copy(x.P[0]).lerp(x.P[1],.78).add(Kt().copy(t.back).applyQuaternion(x.R[0]).multiplyScalar(g*(fn.r[0]+e.thick*.8)))},l=i/e.sec,c=Kt().copy(t.along).applyQuaternion(t.f[1].R[0]),h=Kt(),u=Kt(),d=(f,g,x)=>{let m=x*x*(3-2*x),p=Math.PI*m,y=f.clone().add(g).multiplyScalar(.5),_=g.clone().sub(f).multiplyScalar(.5),v=_.clone().cross(c).normalize();v.dot(t.back)<0&&v.negate(),h.copy(y).addScaledVector(_,-Math.cos(p)).addScaledVector(v,Math.sin(p)*e.r*.8),u.copy(v).applyAxisAngle(c,(_.clone().cross(v).dot(c)>0?-1:1)*p)};if(l<3){let f=Math.floor(l);d(a(f),a(f+1),xn(l-f,.12,.95))}else{let f=(i-3*e.sec)/1,g=a(3),x=a(3,-1),m=a(0,-1),p=a(0),y=x.clone().sub(m).normalize();if(x.addScaledVector(t.palm,.01),m.addScaledVector(t.palm,.012),f<.28){let _=xn(f,0,.28)*Math.PI;h.copy(g).lerp(x,.5-.5*Math.cos(_)).addScaledVector(y,Math.sin(_)*.016),u.copy(t.back).applyAxisAngle(c,_*(y.clone().cross(t.back).dot(c)>0?1:-1))}else if(f<.74){let _=xn(f,.28,.74);h.copy(x).lerp(m,_),u.copy(t.palm)}else{let _=xn(f,.74,1)*Math.PI;h.copy(m).lerp(p,.5-.5*Math.cos(_)).addScaledVector(y,-Math.sin(_)*.017),u.copy(t.palm).applyAxisAngle(c,_*(y.clone().cross(t.back).dot(c)>0?1:-1))}f>.1&&(t.t.aim={p:h.clone().addScaledVector(t.palm,.003),w:s*xn(f,.1,.3)})}l<3&&(t.t.aim={p:a(0,-1).addScaledVector(t.palm,.014),w:s*(1-.6*xn(l,.1,.5)+.3*xn(l,2,3))}),o.visible=s>.05,o.scale.setScalar(ze(s*1.6,.01,1)),this.world(t,o.position.copy(h)),u.normalize().transformDirection(ed.copy(t.bone.matrixWorld).multiply(t.inv)),o.quaternion.setFromUnitVectors(Aa.set(0,1,0),u)}touch(t,e,n,i){let s=ed.copy(t.bone.matrixWorld).multiply(t.inv),o=s.clone().invert(),a=e.map(u=>u.a?{a:u.a.clone().applyMatrix4(o),b:u.b.clone().applyMatrix4(o),r:u.r}:u.shell?u:{n:Kt(0,1,0).transformDirection(o),p:Kt(0,u.y,0).applyMatrix4(o)}),l=Kt(),c=Kt(),h=u=>{let d=9;for(let f of a)if(f.shell)d=Math.min(d,-f.shell.at(c.copy(u).applyMatrix4(s),0));else if(f.n)d=Math.min(d,l.copy(u).sub(f.p).dot(f.n));else{l.copy(f.b).sub(f.a);let g=ze(c.copy(u).sub(f.a).dot(l)/l.lengthSq(),0,1);d=Math.min(d,c.copy(f.a).addScaledVector(l,g).distanceTo(u)-(f.r[0]+(f.r[2]-f.r[0])*Math.max(0,(g-f.r[1])/(1-f.r[1]))))}return d};for(let u of t.f){let d=u.x,f=u.y||=new Float64Array(4);f.set(d),u.x=f;for(let g=0;g<3;g++){let x=g?fn.pip:fn.flex,m=fn.r[g],p=d[g]+n*Re,y=Math.max(x[0]*Re,-.35),_=p,v=b=>{f[g]=b;for(let w=g+1;w<3;w++)f[w]=0;if(this.fk(t,u),h(HM.copy(u.P[g]).lerp(u.P[g+1],.5))<m*.9)return!1;for(let w=g;w<3;w++)if(h(u.P[w+1])<fn.r[w])return!1;return!0};if(v(_))f[g]=_;else{for(let b=0;b<7;b++){let w=(y+_)/2;v(w)?y=w:_=w}f[g]=n||v(y)?y:d[g],u.hit=!0}}if(u.x=d,n)for(let g=0;g<3;g++)d[g]+=(f[g]-d[g])*t.hot;else for(let g=0;g<3;g++)(u.off||=[0,0,0])[g]=lh(u.off[g],ze(f[g]-d[g],-.6,.6),fn.soft,i)}}apart(t){let e=fn.r,n=fn.spread*Re*1.3;for(let i of t.f)this.fk(t,i);for(let i=0;i<2;i++)for(let s=0;s<3;s++){let o=t.f[s],a=t.f[s+1],l=0,c=1,h=0;for(let d=0;d<3;d++)for(let f=0;f<3;f++){if(!d&&!f)continue;let g=NM(o.P[d],o.P[d+1],a.P[f],a.P[f+1],Qf,td),x=e[d]+e[f]-fn.gap-g;if(x>l){l=x;let m=Qf.clone().sub(o.P[0]),p=td.clone().sub(a.P[0]);c=Math.max(.02,(m.length()+p.length())/2),h=Math.sign(FM.crossVectors(t.side,m).dot(td.clone().sub(Qf).multiplyScalar(-1)))||(o.x[3]>=a.x[3]?1:-1)}}if(!l)continue;let u=Math.min(l/c,.22)/2;o.x[3]=ze(o.x[3]+h*u,-n,n),a.x[3]=ze(a.x[3]-h*u,-n,n),this.fk(t,o),this.fk(t,a)}}update(t){if(t<=0)return;if(this.time+=t,this.trick&&(this.t+=t,this.t>this.trick.sec)){let l=this.trick;this.end(),this.onend?.(l)}let e=this.ch,n=e.cur||"",i=fn,s=this.time,o=/^(Bow|Think|Sit|Seiza)$/.test(n)?.35:1,a=!n&&e.speed<.3;this.rub-=t,this.rub<-1.4&&(this.rub=5+6*Math.abs(Math.sin(s*1.7))),this.tap+=t,this.trick?.turn&&this.twist("R",this.trick.turn*Re*xn(this.t,.08,.42)*(1-xn(this.t,this.trick.sec-.45,this.trick.sec-.1)));for(let l of this.hands){this.read(l),l.t.aim=null;for(let C of l.f){let N=s*.62+C.i*.9+(l.k>0?0:2.1),F=i.drift*o*Re*(.6*Math.sin(N)+.4*Math.sin(N*2.3+C.i));C.g[0]+=F,C.g[1]+=F*.8,C.g[2]+=F*.5}if(a&&l.k<0&&this.rub<0&&!this.trick){let C=-this.rub/1.4,N=Math.sin(Math.PI*ze(C,0,1));this.each(l,0,30,40,N*.8),l.t.to=[["Index",1,-1,.5+.4*Math.sin(C*18)],N]}if(n==="Chair"&&l.k<0){let C=this.tap%6.5;for(let N=0;N<4;N++){let F=0;for(let P of[0,.52,1.04])F+=Math.exp(-(((C-2.2-P-(3-N)*.085)/.055)**2));l.f[N].g[0]-=17*Re*F,l.f[N].tap=F}}if(n==="ChairWarm")for(let C of l.f)C.g[0]+=5*Re*Math.sin(s*3.1+C.i*.8);this.tricks(l,t);let c=l.f.map(C=>[C.g[0],C.g[1]]);for(let[C,N,F]of i.drag)for(let P of[0,1]){let z=(c[N-1][P]-c[C-1][P])*F;l.f[C-1].g[P]+=z*.6,l.f[N-1].g[P]-=z}let h=l.bone.getWorldQuaternion(BM),u=l.bone.getWorldPosition(VM),d=l.w1||=Kt(),f=Kt();if(l.q0&&u.distanceTo(l.p0)<.5){let C=Ps.copy(h).multiply(y0.copy(l.q0).invert()),N=C.w<0?-2:2;d.set(C.x,C.y,C.z).multiplyScalar(N/t),f.copy(u).sub(l.p0).divideScalar(t)}else d.set(0,0,0),l.v0.set(0,0,0);(l.q0||=Cn()).copy(h),l.p0.copy(u);let g=y0.copy(h).multiply(Ps.setFromRotationMatrix(ed.copy(l.inv))),x=C=>C.applyQuaternion(Ps.copy(g).invert()),m=x(Kt().copy(d).sub(l.w0)).clampLength(0,14),p=x(Kt().copy(f).sub(l.v0)).clampLength(0,1.6);l.w0.copy(d),l.v0.copy(f);let y=ze(-m.dot(l.flex)*i.lag-p.dot(l.palm)/i.sway*.16,-9,9),_=ze(-m.dot(l.side)*i.lag*.4,-3,3),v=Math.max(1,Math.ceil(t/.006)),b=t/v;for(let C of l.f){let N=2*Math.PI*i.freq[C.i],F=2*i.zeta*N;C.v[0]+=y,C.v[1]+=y*.6,C.v[2]+=y*.5,C.v[3]+=_;for(let P=0;P<v;P++)for(let z=0;z<4;z++)C.v[z]+=(N*N*(C.g[z]-C.x[z])-F*C.v[z])*b,C.x[z]+=C.v[z]*b;C.x[0]=ze(C.x[0],i.flex[0]*Re,i.flex[1]*Re),C.x[1]=ze(C.x[1],i.pip[0]*Re,i.pip[1]*Re),C.x[2]=ze(C.x[2],-.1,1.45),C.x[3]=ze(C.x[3],-i.spread*Re,i.spread*Re)*(1-.8*xn(C.x[0],.5,1.4)),C.hit=!1}this.apart(l);let w=this.surfaces(l),T=w?null:this.near(l);l.hot=lh(l.hot,w?1:0,9,t),(w||T)&&this.touch(l,w?w.list:T,w?w.press:0,t);for(let C of l.f)if(C.off)for(let N=0;N<3;N++)T||(C.off[N]=lh(C.off[N],0,i.soft*.5,t));l.s==="R"&&this.placeCoin(l);let S=l.t,M=2*Math.PI*i.thumb,E=2*.8*M,R=S.aim;if(S.to){let[[C,N,F,P],z]=S.to;R={p:this.on(l,l.f[x0.indexOf(C)],N,F,P,Kt()),w:z}}let L=S.ik||=new Float64Array([.4,.1,.2,.3,.3]);if(R){this.reach(l,R.p,L);for(let C=0;C<5;C++)S.g[C]+=(L[C]-S.g[C])*R.w}else for(let C=0;C<5;C++)L[C]+=(S.g[C]-L[C])*.2;S.v[2]+=y*.3;for(let C=0;C<v;C++)for(let N=0;N<5;N++)S.v[N]+=(M*M*(S.g[N]-S.x[N])-E*S.v[N])*b,S.x[N]+=S.v[N]*b;for(let C=0;C<5;C++)S.x[C]=ze(S.x[C],ch[C][0]*Re,ch[C][1]*Re);if(R&&R.w>.9&&Math.abs(S.g[0]-S.x[0])+Math.abs(S.g[3]-S.x[3])<.12){S.stick=lh(S.stick||0,1,12,t);for(let C=0;C<5;C++)S.x[C]+=(L[C]-S.x[C])*S.stick}else S.stick=0;this.write(l)}}twist(t,e){let n=this.ch.bones,i=n["Hand_"+t],s=n["ForeHalf_"+t],o=i.getWorldPosition(Kt()).sub(n["LowerArm_"+t].getWorldPosition(Kt())).normalize(),a=(l,c)=>{let h=l.parent.getWorldQuaternion(Cn());l.quaternion.premultiply(h.clone().invert().multiply(c).multiply(h))};s&&a(s,Cn().setFromAxisAngle(o,e/2)),a(i,Cn().setFromAxisAngle(o,e)),n["LowerArm_"+t].updateMatrixWorld(!0)}surfaces(t){let e=this.ch,n=e.cur||"",i=e.bones,s=o=>["L","R"].map(a=>({a:i["UpperLeg_"+a].getWorldPosition(Kt()),b:i["LowerLeg_"+a].getWorldPosition(Kt()),r:[.086+o,.56,.05+o]}));return/^(Chair|Seiza)$/.test(n)?{list:s(e.wear?.now?.h.kneel?.008:.002),press:10}:n==="ChairLean"&&e.seatTop!==void 0?{list:[{y:e.seatTop+.004}],press:6}:null}near(t){let e=this.ch,n=e.wear,i=e.bones,s=t.s==="L"?"R":"L",o=[],a=i["Middle1_"+t.s].getWorldPosition(Kt()),l=f=>i[f].getWorldPosition(Kt()),c=fn.reach,h=n?.trunk,u=h?h.fat[s]:.032;h&&(h.frame(),h.at(a,0)>-c&&o.push({shell:h}),n.head&&(n.head.frame(),n.head.at(a,0)>-c&&o.push({shell:n.head})));let d=(f,g,x)=>{let m=g.clone().sub(f),p=ze(a.clone().sub(f).dot(m)/m.lengthSq(),0,1);f.clone().addScaledVector(m,p).distanceTo(a)-x[0]<c&&o.push({a:f,b:g,r:x})};d(l("UpperArm_"+s),l("LowerArm_"+s),[u+.003,.7,u]),d(l("LowerArm_"+s),l("Hand_"+s),[u,.3,u*.85]),d(l("Hand_"+s),l("Middle1_"+s),[.017,.5,.014]);for(let f of["L","R"])d(l("UpperLeg_"+f),l("LowerLeg_"+f),[.084,.56,.05]);return(t.close=o.filter(f=>{if(f.shell)return f.shell.at(a,0)<.004;let g=f.b.clone().sub(f.a),x=ze(a.clone().sub(f.a).dot(g)/g.lengthSq(),0,1);return f.a.clone().addScaledVector(g,x).distanceTo(a)>f.r[0]*.9})).length?t.close:null}write(t){let e=Ps,n=(s,o)=>s.b.quaternion.copy(s.pre).multiply(o).multiply(s.post);for(let s of t.f){let o=s.x;s.off&&(s.x=[o[0]+s.off[0],o[1]+s.off[1],o[2]+s.off[2],o[3]]),this.fk(t,s),n(s.j[0],s.R[0]),n(s.j[1],e.setFromAxisAngle(t.flex,s.x[1])),n(s.j[2],e.setFromAxisAngle(t.flex,s.x[2])),s.x=o}this.tk(t);let i=t.t;n(i.j[0],i.R[0]),n(i.j[1],e.setFromAxisAngle(t.tax,i.x[3])),n(i.j[2],e.setFromAxisAngle(t.tax,i.x[4])),t.bone.updateMatrixWorld(!0)}reset(){for(let t of this.hands){t.q0=null;for(let e of[...t.f,t.t])e.v.fill(0),e.off?.fill(0)}}},ch=[[-14,78],[-26,34],[-18,52],[-12,66],[-14,84]],NM=(r,t,e,n,i,s)=>{let o=kM.copy(t).sub(r),a=OM.copy(n).sub(e),l=zM.copy(r).sub(e),c=o.dot(o),h=o.dot(a),u=a.dot(a),d=o.dot(l),f=a.dot(l),g=c*u-h*h,x=g>1e-12?ze((h*f-u*d)/g,0,1):0,m=u>1e-12?ze((h*x+f)/u,0,1):0;return x=c>1e-12?ze((h*m-d)/c,0,1):0,i.copy(r).addScaledVector(o,x).distanceTo(s.copy(e).addScaledVector(a,m))},Qf=Kt(),td=Kt(),FM=Kt(),kM=Kt(),OM=Kt(),zM=Kt(),Ps=Cn(),Aa=Kt(),BM=Cn(),ed=new ht,y0=Cn(),HM=Kt(),VM=Kt();var Vn=()=>new U,Mr=()=>new Vt,uh=Xt.damp,as=Xt.clamp,GM=.35,Ds=[{id:"normal",label:"\u3075\u3064\u3046",icon:"\u{1F642}",k:{}},{id:"smile",label:"\u307B\u307B\u3048\u307F",icon:"\u{1F60A}",k:{Smile:1,BrowUp:.25,HalfLid:.12}},{id:"joy",label:"\u306B\u3063\u3053\u308A",icon:"\u{1F604}",k:{Joy:1,Grin:1,BrowUp:.35},blink:!1},{id:"laugh",label:"\u5927\u7B11\u3044",icon:"\u{1F606}",k:{Joy:1,Laugh:1,BrowUp:.5},blink:!1},{id:"wink",label:"\u30A6\u30A4\u30F3\u30AF",icon:"\u{1F609}",k:{Wink_L:1,Smile:1,BrowUp:.3},blink:!1},{id:"surprise",label:"\u3073\u3063\u304F\u308A",icon:"\u{1F632}",k:{Wide:1,BrowUp:1,O:1}},{id:"angry",label:"\u304A\u3053",icon:"\u{1F620}",k:{EyeAngry:1,BrowAngry:1,Frown:1}},{id:"sad",label:"\u3057\u3087\u3093\u307C\u308A",icon:"\u{1F97A}",k:{EyeSad:1,BrowSad:1,Frown:.8}},{id:"sleepy",label:"\u306D\u3080\u3044",icon:"\u{1F62A}",k:{HalfLid:1,Pout:1,BrowSad:.3}}],ph=[{id:"Wave",label:"\u624B\u3092\u3075\u308B",icon:"\u{1F44B}",face:"smile"},{id:"Cheer",label:"\u3084\u3063\u305F\u30FC",icon:"\u{1F64C}",face:"laugh"},{id:"Dance",label:"\u304A\u3069\u308B",icon:"\u{1F483}",face:"joy"},{id:"Sit",label:"\u3059\u308F\u308B",icon:"\u{1F9CE}",face:"smile"},{id:"Bow",label:"\u304A\u3058\u304E",icon:"\u{1F647}",face:"smile"},{id:"Think",label:"\u304B\u3093\u304C\u3048\u308B",icon:"\u{1F914}",face:"normal"},{id:"Stretch",label:"\u306E\u3073\u30FC",icon:"\u{1F971}",face:"sleepy"}],fh="?v=44477c39";async function _0(r,t){let e=await(await fetch(r+"akane.json"+fh)).json(),n=new Qi,i={},s=new Set;for(let l of Object.values(e.materials))l.map&&s.add([l.map,!0]),l.normalMap&&s.add([l.normalMap,!1]),l.liftMap&&s.add([l.liftMap,!1]);await Promise.all([...s].map(async([l,c])=>{let h=await n.loadAsync(r+"tex/"+l.replace(".png",".webp")+fh);h.flipY=!1,h.colorSpace=c?Pe:zn,h.wrapS=h.wrapT=vn,h.anisotropy=4,i[l]=h}));let o=await new Promise((l,c)=>new Xc().load(r+"akane.glb"+fh,l,h=>t?.(h.loaded/(h.total||102e5)),c)),a=new id(o,e,i);return a.wear=new oh(a,r,fh),a}var id=class{constructor(t,e,n){this.info=e,this.root=new Fe,this.model=t.scene,this.root.add(this.model),this.bones={},this.morphs=[],this.outlines=[],this.skins=[];let i={},s={},o=[];this.model.traverse(h=>{h.isBone&&(this.bones[h.name]=h),h.isSkinnedMesh&&o.push(h)});for(let h of o){let u=h.material.name,d=e.materials[u];h.geometry.attributes.color&&h.geometry.attributes.color.itemSize===4&&WM(h.geometry),/Akane_(Shirt|Jeans|Arms_1|Neck|Ankles)/.test(h.name)&&ih(h.geometry);let f=/_Eye_[LR]_(Iris|Pupil|Ring|Light)/.test(h.name)?h.name:"";h.material=i[u+f]||=So(u,d,n,d.vcol&&!!h.geometry.attributes.color,f?{IS_EYE:1}:{}),h.frustumCulled=!1,h.castShadow=!/Eye|Lash|Brow|Mouth|Fly/.test(h.name+(h.parent?.name||""));let g=e.outlines[h.name]?h.name:h.parent?.name;this.skins.push(h),h.morphTargetDictionary&&this.morphs.push(h);let x=e.outlines[g];if(x&&u!=="AK_LidWall"&&u!=="AK_Mouth"){let m=new Ki(h.geometry,s[g]||=th(x,!1,/Hair/.test(g)));m.bind(h.skeleton,h.bindMatrix),m.frustumCulled=!1,m.name="line_"+g,h.morphTargetInfluences&&(m.morphTargetInfluences=h.morphTargetInfluences,m.morphTargetDictionary=h.morphTargetDictionary),h.parent.add(m),m.position.copy(h.position),m.quaternion.copy(h.quaternion),m.scale.copy(h.scale),this.outlines.push(m)}}$m(e.head);let a=o[0].skeleton,l=a.bones.findIndex(h=>h.name==="Head"),c=()=>{Li.uHead.value.multiplyMatrices(a.bones[l].matrixWorld,a.boneInverses[l]),Li.uHeadInv.value.copy(Li.uHead.value).invert()};for(let h of[...o,...this.outlines])h.material.defines.IS_HAIR&&(h.onBeforeRender=c);this.mixer=new da(this.model),this.act={};for(let h of t.animations){let u=e.clips[h.name];if(!u)continue;/^(Walk|Run|Dash)$/.test(h.name)||zm(h);let d=this.act[h.name]=this.mixer.clipAction(h);u.loop||(d.setLoop(Cc),d.clampWhenFinished=!0)}for(let h of["Idle","Walk","Run","Dash"])this.act[h].play(),this.act[h].setEffectiveWeight(h==="Idle"?1:0),h!=="Idle"&&this.act[h].setEffectiveTimeScale(0);this.cur=null,this.emote=null,this.next=null,this.half=0,this.kick=null,this.go=null,this.mixer.addEventListener("finished",h=>{let u=h.action.getClip().name;u===this.cur&&(this.next=u)}),this.face={},this.goal={},this.tmpFace=null,this.blinkT=2,this.blinkP=-1,this.talkT=0,this.pop=0,this.lidNow=0,this.setFace("normal"),this.look=new kt,this.lookTarget=null,this.lookSnap=!0,this.feet=new qc(this),this.ground=null,this.gaze=new ah(this,e),this.mixer.update(0),this.model.updateMatrixWorld(!0),this.pose=new zc(this),this.body=new Bc(this),this.springs=new sd(this,e),this.locks=new eh(this),this.soft=new Vc(this,e),this.fingers=new hh(this,e),this.arms=new sh(this),this.fingers.onend=h=>{this.cur===h.arm&&this.stop(.35)},this.chair=null,this.pin=null,this.skelHelper=new pa(this.model),this.skelHelper.visible=!1,this.skelHelper.material.depthTest=!1,this.skelHelper.material.linewidth=2,this.skelHelper.renderOrder=10}play(t,e=.18){let n=this.act[t];n&&(this.cur&&this.cur!==t&&this.act[this.cur].stop(),this.fingers.trick&&this.fingers.trick.arm!==t&&this.fingers.end(),n.reset().setEffectiveWeight(1).play(),this.cur=t,this.join(e))}stop(t=.2){this.cur&&(this.act[this.cur].stop(),this.cur=null,this.rising=!1,this.fingers.end(),this.join(t),this.emote&&(this.emote=null,this.tmpFace=null,this.applyGoal(),this.onEmoteEnd?.()))}join(t){this.half=t>0?as(t*.5,.045,.22):1e-4}doEmote(t){let e=ph.find(n=>n.id===t);if(e){if(this.emote===t&&!(t==="Sit"&&this.rising)){t==="Sit"?this.rise():this.stop(.3);return}if(t==="Sit")this.sit();else{if(this.emote==="Sit"){this.rise();return}this.play(t,.25)}this.emote=t,this.faceId==="normal"&&(this.tmpFace=e.face,this.applyGoal())}}doTrick(t){let e=Ls.find(n=>n.id===t);if(e){if(this.emote===t){this.stop(.35);return}if(this.emote==="Sit"){this.rise();return}this.emote&&this.stop(.25),this.play(e.arm,.28),this.fingers.start(t),this.emote=t,this.faceId==="normal"&&(this.tmpFace=e.face,this.applyGoal())}}sitting(){return this.chair?"Chair":this.wear?.now?.h.kneel?"Seiza":"Sit"}sit(){let t=this.act[this.sitting()+"Down"],e=this.rising?t.time:0;this.rising=!1,this.play(this.sitting()+"Down",.2),t.setEffectiveTimeScale(1),t.time=e}rise(t=1.15){if(this.rising||!this.seated())return;let e=/^Chair/.test(this.cur)?"ChairDown":this.cur.replace("Down","")+"Down",n=this.act[e],i=this.cur===e?n.time:n.getClip().duration;this.rising=!0,this.play(e,.2),n.time=i,n.setEffectiveTimeScale(-t)}seated(){return/^(Sit|Seiza|Chair)/.test(this.cur||"")}low(){let t=this.act[this.cur];return/^Chair/.test(this.cur||"")?!1:this.cur==="Sit"||this.cur==="Seiza"||this.seated()&&t.time/t.getClip().duration>.55}setSpeed(t){this.speed=t}stride(t){let e=this.info.clips[this.cur]?.step,n=this.act[this.cur];if(!e)return 0;let i=e.length-1,s=n.getClip().duration,o=a=>{let l=as(a/s,0,1)*i,c=Math.min(i-1,Math.floor(l)),h=l-c,u=e[c],d=e[c+1],f=e[Math.max(0,c-1)],g=e[Math.min(i,c+2)];return u+.5*h*(d-f+h*(2*f-5*u+4*d-g+h*(3*(u-d)+g-f)))};return o(n.time+t)-o(n.time)}setFace(t){this.faceId=t,this.tmpFace=null,this.applyGoal()}applyGoal(){let t=Ds.find(e=>e.id===(this.tmpFace||this.faceId))||Ds[0];this.goal={...t.k},this.canBlink=t.blink!==!1}talk(t=3){this.talkT=t}setMorph(t,e){for(let n of this.morphs){let i=n.morphTargetDictionary[t];i!==void 0&&(n.morphTargetInfluences[i]=e)}}updateFace(t){let e={...this.goal};if(this.talkT>0){this.talkT-=t;for(let u of["Smile","Grin","Laugh","O","Frown","Pout"])delete e[u];let o=performance.now()/1e3,a=["A","I","U","E","O","A","E","I","O","U"],l=Math.floor(o*7.5),c=a[(l*7+3*(l>>2))%10],h=Math.sin(Math.PI*(o*7.5%1))*.5+.35;this.talkT>0&&(e[c]=h*(l%6===5?.1:.85),l%6===5&&(e.Close=.8))}this.canBlink&&(this.blinkT-=t,this.blinkT<0&&this.blinkP<0&&(this.blinkP=0,this.blinkT=1.8+Math.random()*3.6,Math.random()<.18&&(this.blinkT=.28)));let n=0;if(this.blinkP>=0){this.blinkP+=t/.25;let o=this.blinkP;n=o<.28?Math.sin(o/.28*Math.PI/2):o<.4?1:Math.max(0,1-(o-.4)/.6),o>.4&&(n=n*n*(3-2*n)),o>=1&&(this.blinkP=-1,this.pop=.16)}this.pop=uh(this.pop,0,10,t);let i=this.face,s=Math.max(0,1-Math.max(i.Blink||0,i.Joy||0,i.Wink_L||0,i.Wink_R||0,.7*(i.HalfLid||0)));for(let o of this.info.expressions){if(o==="Blink_L"||o==="Blink_R")continue;let a="AIUEO".includes(o)||o==="Close"?26:11,l=this.face[o]=uh(this.face[o]||0,e[o]||0,a,t),c=l<.002?0:l;o==="Blink"&&(c=Math.max(c,n*(1-.35*(this.face.HalfLid||0)),this.gaze.lid*s),this.lidNow=c),o==="Wide"&&(c=Math.max(c,Math.max(this.gaze.wide,this.pop)*s*(1-n))),this.setMorph(o,c)}}updateLook(t){let e=0,n=0,i=this.bones.Head;if(this.lookTarget&&!/^(Bow|Dance|Stretch|Cheer|Turn[LR]|BrakeR?|Leap.*|OneTwo|Kick|Spin.*|Palm|Dodge)$/.test(this.cur||"")){let d=this.root.worldToLocal(this.lookTarget.clone()),f=this.root.worldToLocal(i.getWorldPosition(Vn()));d.sub(f),d.y-=.07;let g=Math.atan2(d.x,d.z),x=Math.atan2(d.y,Math.hypot(d.x,d.z)),m=Math.abs(g)>1.9?0:this.cur==="Think"?.25:this.cur==="Coin"?.35:1;e=as(g,-1.05,1.05)*m,n=as(x,-.6,.6)*m}this.lookSnap&&(this.look.set(e,n),this.lookSnap=!1),this.look.x=uh(this.look.x,e,6,t),this.look.y=uh(this.look.y,n,6,t);let{x:s,y:o}=this.look,a=Vn().set(0,1,0),l=Vn().set(1,0,0),c=this.root.getWorldQuaternion(Mr()),h=(d,f,g)=>{let x=d.parent.getWorldQuaternion(Mr()),m=x.clone().invert(),p=Mr().setFromAxisAngle(a.clone().applyQuaternion(c),f).multiply(Mr().setFromAxisAngle(l.clone().applyQuaternion(c),-g));d.quaternion.premultiply(m.multiply(p).multiply(x)),d.updateMatrixWorld(!0)},u=as(s*.72+(this.body.head||0),-.9,.9)-s*.72;h(this.bones.Neck,s*.32+u*.4,o*.25),h(i,s*.4+u*.6,o*.42),this.gaze.update(t)}get skirt(){let t=this.wear;return!!(t?.now&&(t.now.h.kneel||t.id==="pareo"))}update(t,e=!0){let n=this.speed||0,i=this.info.clips;if(this.next){let p=this.next;this.next=null,p===this.cur&&!this.finished?.(p)&&(nd[p]?this.play(nd[p],nd[p]==="Fall"?.28:.16):/Down$/.test(p)&&!this.rising?this.play(this.chair?.loop||this.sitting(),.4):this.stop(.3))}let s=i.Walk.speed,o=i.Run.speed,a=i.Dash.speed,l=as((n-s*1.15)/(o*.82-s*1.15),0,1),c=as((n-o*1.17)/(a*.92-o*1.17),0,1)*(this.skirt?GM:1),h=as(n/(s*.7),0,1)*(1-l),u=1-Math.min(1,h+l),d=this.cur?0:1;this.act.Idle.setEffectiveWeight(u*d+1e-4),this.act.Walk.setEffectiveWeight(h*d),this.act.Run.setEffectiveWeight(l*(1-c)*d),this.act.Dash.setEffectiveWeight(l*c*d),this.go?.moving&&!this.went&&n<.3&&(this.phase=this.go.err>0?.62:.12),this.went=!!this.go?.moving;let f=1/dh(dh(i.Walk.sec,i.Run.sec,l),i.Dash.sec,c)*as(n/Math.max(dh(dh(s,o,l),a,c),.1),.6,1.6)/this.feet.stride;this.phase=((this.phase||0)+f*t)%1,this.pose.restore();let g=this.half,x=this.kick;this.half=0,this.kick=null;let m=p=>{for(let y of["Walk","Run","Dash"])this.act[y].time=((this.phase+p)%1+1)%1*i[y].sec};g&&(m(-f*t),this.mixer.update(0),this.pose.before()),m(0),this.mixer.update(t),this.pose.after(t,g,x),this.root.updateMatrixWorld(!0),this.feet.tame(t,this.skirt&&!(this.wear.stride<1)&&!/^(Sit|Seiza|Chair)/.test(this.cur||"")),this.feet.update(t,{ground:this.ground,lie:this.low(),kneel:this.low()&&/^Seiza/.test(this.cur)}),this.arms.update(t),this.fingers.update(t),this.updateFace(t),this.updateLook(t),this.springs.update(t),this.locks.update(t,this.springs.wind),this.soft.update(t),this.wear&&(this.wear.wind.copy(this.springs.wind),this.wear.update(t))}reset(){this.root.updateMatrixWorld(!0),this.springs.reset(),this.locks.reset(),this.soft.reset(),this.body.reset(),this.fingers.reset(),this.arms.reset(),this.wear?.reset()}},nd={Jump:"Fall",JumpDeep:"Fall",Leap:"LeapFall",LeapR:"LeapFallR"},dh=(r,t,e)=>r+(t-r)*e;function WM(r){let t=r.attributes.color,e=t.count,n=new Float32Array(e*3);for(let i=0;i<e;i++)n[i*3]=t.getX(i),n[i*3+1]=t.getY(i),n[i*3+2]=t.getZ(i);r.setAttribute("color",new Ct(n,3))}var sd=class{constructor(t,e){this.ch=t,this.wind=Vn(),this.list=[];let n=Object.fromEntries(e.bones.map(s=>[s.n,s])),i=s=>Vn().set(s[0],s[2],-s[1]);for(let s of e.bones){let o=/^Hair|^Earring/.exec(s.n);if(!o||!t.bones[s.n])continue;let a=t.bones[s.n],l=i(s.t).distanceTo(i(s.h)),c=/2(_|$)/.test(s.n),h=o[0]==="Hair"?{k:c?90:150,d:7.5,g:c?.9:.35,max:c?.34:.17,w:1}:{k:14,d:1.8,g:6.5,max:.8,w:.6},u=Vn().set(0,1,0);this.list.push({bone:a,axis:u,len:l,rest:a.quaternion.clone(),tip:Vn(),vel:Vn(),...h})}this.reset()}goal(t){return t.bone.localToWorld(t.axis.clone().multiplyScalar(t.len))}reset(){for(let t of this.list)t.bone.quaternion.copy(t.rest),t.bone.updateMatrixWorld(!0),t.tip.copy(this.goal(t)),t.vel.set(0,0,0)}update(t){let e=Math.min(4,Math.max(1,Math.ceil(t/.012))),n=Math.min(t,.05)/e,i=performance.now()/1e3,s=Vn(),o=Vn(),a=Vn(),l=Mr(),c=Mr(),h=Vn();this.list.forEach((u,d)=>{u.bone.quaternion.copy(u.rest),u.bone.updateMatrixWorld(!0),u.bone.getWorldPosition(s),o.copy(this.goal(u)),u.tip.distanceTo(o)>1&&(u.tip.copy(o),u.vel.set(0,0,0));let f=.5+.5*Math.sin(i*1.7+d*.6)*Math.sin(i*.63+d);for(let y=0;y<e;y++)a.copy(o).sub(u.tip).multiplyScalar(u.k),a.addScaledVector(u.vel,-u.d),a.y-=u.g,a.addScaledVector(this.wind,u.w*f),u.vel.addScaledVector(a,n),u.tip.addScaledVector(u.vel,n);let g=h.copy(o).sub(s).normalize().clone(),x=Vn().copy(u.tip).sub(s).normalize(),m=g.angleTo(x);m>u.max&&(x.copy(g).lerp(x,u.max/m).normalize(),u.vel.multiplyScalar(.8)),u.tip.copy(s).addScaledVector(x,u.len),l.setFromUnitVectors(g,x),u.bone.parent.getWorldQuaternion(c);let p=l.multiply(u.bone.getWorldQuaternion(Mr()));u.bone.quaternion.copy(c.invert().multiply(p)),u.bone.updateMatrixWorld(!0)})}};var Jn=(r=0,t=0,e=0)=>new U(r,t,e),Us=14,mh=40,gh=class{constructor(t){this.scene=t,this.pts=[],this.live=null;let e=this.tg=new de;e.setAttribute("position",new Ct(new Float32Array(Us*6),3)),e.setAttribute("uv",new Ct(new Float32Array(Us*4),2)),e.setAttribute("age",new Ct(new Float32Array(Us*2),1));let n=[];for(let s=0;s<Us-1;s++){let o=s*2;n.push(o,o+1,o+2,o+1,o+3,o+2)}e.setIndex(n),this.ribbon=new he(e,new we({transparent:!0,depthWrite:!1,side:Te,uniforms:{c:{value:new rt("#e8506a")}},vertexShader:"attribute float age; varying vec2 u; varying float a; void main(){ u=uv; a=age; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; varying float a; uniform vec3 c; void main(){ float e=1.-a, w=smoothstep(.0,.9,u.y), s=.62+.38*step(.35,fract(u.y*5.+.2)); float k=e*e*w*s; vec3 col=mix(c,vec3(1.),smoothstep(.72,.96,u.y)*e); gl_FragColor=vec4(col,k*.78); }"})),this.ribbon.frustumCulled=!1,this.ribbon.visible=!1,this.ribbon.renderOrder=5,t.add(this.ribbon);let i=this.pg=new de;this.d=Array.from({length:mh},()=>({p:Jn(),v:Jn(),t:9,l:1,s:0,k:0})),i.setAttribute("position",new Ct(new Float32Array(mh*3),3)),i.setAttribute("q",new Ct(new Float32Array(mh*3),3)),this.dots=new Zn(i,new we({transparent:!0,depthWrite:!1,uniforms:{c:{value:new rt("#e9dcc6")},px:{value:1}},vertexShader:"attribute vec3 q; varying vec2 a; uniform float px; void main(){ a=q.yz; vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; gl_PointSize=q.x*px*projectionMatrix[1][1]/-m.z; }",fragmentShader:"varying vec2 a; uniform vec3 c; void main(){ vec2 p=gl_PointCoord*2.-1.; float r=length(p); if(a.y<.5){ float k=smoothstep(1.,.55,r)*a.x; if(k<.01) discard; gl_FragColor=vec4(mix(c,vec3(1.),smoothstep(.5,-.6,p.y)*.35),k*.62); } else { float t=atan(p.y,p.x), st=max(.22,pow(abs(cos(t*3.)),9.)); float k=smoothstep(st,st*.55,r)*a.x; if(k<.01) discard; gl_FragColor=vec4(mix(vec3(1.,.62,.45),vec3(1.),smoothstep(.55,.1,r)),k); } }"})),this.dots.frustumCulled=!1,this.dots.renderOrder=6,t.add(this.dots),this.i=0,this.acc=0}ground(t){this.dots.material.uniforms.c.value.set(t)}put(t,e,n,i,s=0){let o=this.d[this.i=(this.i+1)%mh];o.p.copy(t),o.v.copy(e),o.s=n,o.l=i,o.t=0,o.k=s}dust(t,e,n){for(let i=0;i<n;i++){let s=i*2.4+this.i;this.put(Jn(t.x+Math.cos(s)*.07,t.y+.03,t.z+Math.sin(s)*.07),Jn(Math.cos(s)*.5+e.x*.9,.35+.25*Math.abs(Math.sin(s*3)),Math.sin(s)*.5+e.z*.9),.1+.06*Math.abs(Math.sin(s)),.45+.2*Math.abs(Math.cos(s)))}}skid(t,e,n,i){if(this.acc+=i*42,this.acc<1)return;this.acc%=1;let s=t.bones["Foot_"+e].getWorldPosition(Jn());s.y=t.root.position.y;let o=this.i*2.4;this.put(s,Jn(n.x*.22+Math.cos(o)*.35,.5,n.z*.22+Math.sin(o)*.35),.13+.07*Math.abs(Math.sin(o)),.5)}burst(t,e){this.put(t,Jn(),.34+.16*e,.16,1)}spark(t){this.put(t,Jn(0,.15,0),.12,.26,1)}trail(t){this.live=t}update(t,e){for(let a of this.pts)a.t+=t;for(this.live&&this.pts.unshift({a:this.live[0],b:this.live[1],t:0});this.pts.length>Us||this.pts.length&&this.pts.at(-1).t>.16;)this.pts.pop();let n=this.pts.length;if(this.ribbon.visible=n>1){let a=this.tg.attributes.position,l=this.tg.attributes.uv,c=this.tg.attributes.age;for(let h=0;h<Us;h++){let u=this.pts[Math.min(h,n-1)],d=Math.min(1,u.t/.16);a.setXYZ(h*2,u.a.x,u.a.y,u.a.z),a.setXYZ(h*2+1,u.b.x+(u.a.x-u.b.x)*d*.7,u.b.y+(u.a.y-u.b.y)*d*.7,u.b.z+(u.a.z-u.b.z)*d*.7),l.setXY(h*2,h/Us,1),l.setXY(h*2+1,h/Us,0),c.setX(h*2,d),c.setX(h*2+1,d)}a.needsUpdate=l.needsUpdate=c.needsUpdate=!0}this.dots.material.uniforms.px.value=e;let s=this.pg.attributes.position,o=this.pg.attributes.q;this.d.forEach((a,l)=>{a.t+=t;let c=a.t/a.l;if(c>=1){o.setXYZ(l,0,0,0);return}a.p.addScaledVector(a.v,t),a.v.multiplyScalar(Math.pow(.5,t/.16)),s.setXYZ(l,a.p.x,a.p.y,a.p.z),a.k?o.setXYZ(l,a.s*(.6+.6*c),1-c*c,1):o.setXYZ(l,a.s*(.5+1.3*c),(1-c)*.9,0)}),s.needsUpdate=o.needsUpdate=!0}reset(){this.pts.length=0,this.live=null;for(let t of this.d)t.t=9}},xh=class{constructor(t,e,n,i,{r:s=.34,h:o=1.25}={}){Object.assign(this,{mesh:t,x:e,y:n,z:i,r:s,h:o}),t.position.set(e,n,i),this.a=Jn(),this.w=Jn(),this.t0=null,this.spin=0}test(t,e){let n=Xt.clamp((t.y-this.y)/this.h,0,1),i=this.x+this.a.x*n*this.h,s=this.z+this.a.z*n*this.h;return t.y>this.y-.05&&t.y<this.y+this.h+e&&Math.hypot(t.x-i,t.z-s)<this.r*(1.05-.45*n)+e}knock(t,e){this.w.addScaledVector(t,3.4*e),this.spin+=(e>1.2?5:2)*(t.x>0?1:-1)}tick(t){let e=Math.min(.05,this.t0===null?0:t-this.t0);this.t0=t;let n=4,i=e/n;for(let o=0;o<n;o++)this.w.addScaledVector(this.a,-46*i).multiplyScalar(1-1.5*i),this.a.addScaledVector(this.w,i);let s=this.a.length();s>.75&&(this.a.multiplyScalar(.75/s),this.w.multiplyScalar(.6)),this.spin*=Math.pow(.5,e/.3),this.yaw=(this.yaw||0)+this.spin*e,this.mesh.quaternion.setFromAxisAngle(Jn(this.a.z,0,-this.a.x).normalize(),s).multiply(new Vt().setFromAxisAngle(Jn(0,1,0),this.yaw))}};var qe=Math.PI,qM="const {sin,cos,sqrt,abs,min,max,exp}=Math; const sm=(a,b,v)=>{const t=min(max((v-a)/(b-a),0),1);return t*t*(3-2*t);}; const len=(a,b)=>sqrt(a*a+b*b);",v0=`float sm(float a,float b,float v){float t=clamp((v-a)/(b-a),0.0,1.0);return t*t*(3.0-2.0*t);} float len(float a,float b){return sqrt(a*a+b*b);}
`,rd=r=>({js:new Function("x","z",qM+"return "+r+";"),gl:r}),Ns=1,me=()=>(Ns=Ns*16807%2147483647,Ns/2147483647),Be=(r,t)=>r+(t-r)*me(),en=class{constructor(){this.g=[],this.solid=[]}add(t,e,n=0,i=0,s=0,{rx:o=0,ry:a=0,rz:l=0,sx:c=1,sy:h=1,sz:u=1,top:d=null}={}){let f=t.index?t.toNonIndexed():t;f.deleteAttribute("uv");let g=f.attributes.position.count,x=new rt(e),m=d?new rt(d):null,p=new Float32Array(g*3),y=new rt;f.computeBoundingBox();let{min:_,max:v}=f.boundingBox;for(let b=0;b<g;b++)y.copy(x),m&&y.lerp(m,(f.attributes.position.getY(b)-_.y)/(v.y-_.y||1)),p.set([y.r,y.g,y.b],b*3);return f.setAttribute("color",new Ct(p,3)),f.applyMatrix4(new ht().compose(new U(n,i,s),new Vt().setFromEuler(new wn(o,a,l,"YXZ")),new U(c,h,u))),this.g.push(f),this}box(t,e,n,i,s,o,a,l){return this.add(new vs(e,n,i),t,s,o,a,l)}cyl(t,e,n,i,s,o,a,l,c=12){return this.add(new wi(n,e,i,c),t,s,o,a,l)}ball(t,e,n,i,s,o,a=2){return this.add(new sa(e,a),t,n,i,s,o)}wall(t,e,n){return this.solid.push([t,e,n]),this}mesh(t){let e=new he(Cs(this.g),t);return e.castShadow=e.receiveShadow=!0,e}},Ro;function In(r={}){return Ro||(Ro=new ai(new Uint8Array([120,120,120,255,176,176,176,255,236,236,236,255,255,255,255,255]),4,1),Ro.minFilter=Ro.magFilter=Xe,Ro.needsUpdate=!0),new Ss({vertexColors:!0,gradientMap:Ro,...r})}function M0(r){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d");e.fillStyle="#fff";for(let i=0;i<(r==="petal"?26:34);i++){let s=me()*6.283,o=Math.sqrt(me())*44,a=r==="petal"?9+me()*6:8+me()*8;if(e.save(),e.translate(64+Math.cos(s)*o,64+Math.sin(s)*o),e.rotate(me()*6.283),e.beginPath(),r==="petal")for(let l=0;l<5;l++)e.ellipse(Math.cos(l*1.2566)*a*.55,Math.sin(l*1.2566)*a*.55,a*.5,a*.42,l*1.2566,0,6.283);else e.ellipse(0,0,a,a*.48,0,0,6.283);e.fill(),e.restore()}let n=new nr(t);return n.generateMipmaps=!0,n}function XM(r,t,e,n,i){let s=[],o=[],a=[],l=[],c=new rt(n),h=new rt(i),u=new rt,d=new U,f=new U,g=new U,x=new U,m=Math.min(...r.map(_=>_[1]-_[3])),p=Math.max(...r.map(_=>_[1]+_[3]));for(let[_,v,b,w]of r)for(let T=0;T<t;T++){x.set(me()-.5,me()-.42,me()-.5).normalize();let S=w*(.7+.32*me()),M=e*(.7+.6*me());f.set(me()-.5,me()-.5,me()-.5).cross(x).normalize(),g.crossVectors(x,f).normalize(),f.addScaledVector(x,Be(-.5,.5)).normalize(),d.set(_,v,b).addScaledVector(x,S),u.copy(c).lerp(h,Xt.clamp(.62*(d.y-m)/(p-m)+.3*(x.y*.5+.5)+Be(-.08,.14),0,1));for(let[E,R]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])s.push(d.x+(f.x*E+g.x*R)*M,d.y+(f.y*E+g.y*R)*M,d.z+(f.z*E+g.z*R)*M),o.push(x.x,x.y+.25,x.z),a.push(E*.5+.5,R*.5+.5),l.push(u.r,u.g,u.b)}let y=new de;for(let[_,v,b]of[["position",s,3],["normal",o,3],["uv",a,2],["color",l,3]])y.setAttribute(_,new oe(v,b));return y}function YM(r,t,e,n=5){let i=new en;i.cyl(e,t,t*.55,r,0,r/2,0,{rz:.03},9);for(let s=0;s<n;s++){let o=s/n*6.283+me(),a=r*Be(.45,.7);i.cyl(e,t*.42,t*.16,a,Math.sin(o)*a*.3,r*.82+a*.34,Math.cos(o)*a*.3,{rx:Math.cos(o)*.72,rz:-Math.sin(o)*.72},6)}return Cs(i.g)}function Co(r){let t=[],{h:e,r:n,n:i=9,spread:s=1}=r;for(let o=0;o<i;o++){let a=o*2.4+me(),l=o===0?0:n*s*Be(.55,.95);t.push([Math.cos(a)*l,e+n*(o===0?.75:Be(-.12,.52)),Math.sin(a)*l,n*Be(.52,.74)])}return{t:YM(e,r.tr||.2,r.trunk),l:XM(t,r.cards||70,r.size||.42,r.dark,r.light)}}function b0(r,t,e,n,i="#000000"){let s=In({map:n,alphaTest:.45,side:Te,emissive:i}),o=In();KM(s,r,.05),t.forEach((a,l)=>{let c=e.filter((h,u)=>u%t.length===l);if(c.length)for(let[h,u]of[[a.t,o],[a.l,s]]){let d=new li(h,u,c.length),f=new ht;c.forEach(([g,x,m,p],y)=>d.setMatrixAt(y,f.compose(new U(g,r.height(g,x)-.08,x),new Vt().setFromAxisAngle(new U(0,1,0),p??me()*6.283),new U(m,m,m)))),d.castShadow=!0,d.receiveShadow=!1,d.frustumCulled=!1,r.group.add(d)}});for(let[a,l,c,,h]of e)r.solid.push([a,l,(h??.34)*c])}function KM(r,t,e){r.onBeforeCompile=n=>{n.uniforms.uT=t.uT,n.vertexShader=`uniform float uT;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      transformed.x += sin(uT * 1.3 + position.y * 1.1 + position.z) * ${e.toFixed(3)} * position.y * .3; transformed.z += cos(uT * 1.1 + position.x * 1.2) * ${e.toFixed(3)} * position.y * .2;`)}}var ZM=r=>Math.min(1,Math.max(0,r));function yh(r,{size:t=320,seg:e=190,colors:n,path:i,pathColor:s,mat:o}){let a=new On(t,t,e,e).rotateX(-qe/2),l=a.attributes.position,c=new Float32Array(l.count*3),[h,u,d]=n.map(_=>new rt(_)),f=new rt(s||n[0]),g=new rt;for(let _=0;_<l.count;_++){let v=l.getX(_),b=l.getZ(_),w=t/2;v=Math.sign(v)*w*Math.pow(Math.abs(v)/w,1.6),b=Math.sign(b)*w*Math.pow(Math.abs(b)/w,1.6),l.setXYZ(_,v,r.height(v,b),b);let T=.5+.5*Math.sin(v*.21+1.7*Math.sin(b*.13))*Math.cos(b*.17+1.3*Math.sin(v*.11));g.copy(h).lerp(u,T),d&&g.lerp(d,Xt.smoothstep(Math.hypot(v,b),45,130)),i&&g.lerp(f,i.js(v,b)),r.tint&&r.tint(g,v,b),c.set([g.r,g.g,g.b],_*3)}a.setAttribute("color",new Ct(c,3)),a.computeVertexNormals();let x=t/2,m=_=>{let v=_/e*2-1;return Math.sign(v)*x*Math.pow(Math.abs(v),1.6)},p=_=>ZM((Math.sign(_)*Math.pow(Math.abs(_)/x,1/1.6)+1)/2)*e;r.sole=(_,v)=>{let b=Math.min(p(_)|0,e-1),w=Math.min(p(v)|0,e-1),T=m(b),S=m(b+1),M=m(w),E=m(w+1),R=(_-T)/(S-T),L=(v-M)/(E-M),C=r.height,N=C(T,E),F=C(S,M);if(R+L<=1){let z=C(T,M);return z+R*(F-z)+L*(N-z)}let P=C(S,E);return P+(1-R)*(N-P)+(1-L)*(F-P)};let y=new he(a,o||In());return y.receiveShadow=!0,r.group.add(y),y}function od(r,{count:t,radius:e=22,h:n=.34,w:i=.022,base:s,tip:o,tip2:a,clear:l="0.0",bend:c=1}){let h=new ua;h.setAttribute("position",new oe([-1,0,0,1,0,0,-.72,.45,0,.72,.45,0,0,1,0],3)),h.setIndex([0,1,2,2,1,3,2,3,4]);let u=new Float32Array(t*4);for(let g=0;g<t;g++)u.set([(me()-.5)*2*e,(me()-.5)*2*e,me(),me()],g*4);h.setAttribute("off",new bi(u,4)),h.instanceCount=t;let d=new we({side:Te,fog:!0,uniforms:{...dr.clone(ft.fog),uT:r.uT,uP:r.uP,uSun:r.uSun,uA:{value:new rt(s)},uB:{value:new rt(o)},uC:{value:new rt(a||o)}},vertexShader:`attribute vec4 off; uniform float uT; uniform vec3 uP; varying float vY, vK, vR;
      #include <fog_pars_vertex>
      ${v0} float H(float x, float z) { return ${r.h.gl}; } float CLR(float x, float z) { return ${l}; }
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
      }`}),f=new he(h,d);f.frustumCulled=!1,r.group.add(f),r.grass=f,r.grassMax=t}function jM(r,t,e,n=.055){let i=new en;i.cyl("#6f9a56",.006,.004,.26,0,.13,0,{},4);let s=i.g[0],o=In({side:Te}),a=new en;for(let l=0;l<5;l++){let c=l*1.2566;a.add(new Zi(n*.62,7),"#ffffff",Math.cos(c)*n*.72,.27,Math.sin(c)*n*.72,{rx:-1.25})}a.add(new Zi(n*.34,8),"#ffd76a",0,.278,0,{rx:-1.4});for(let[l,c]of[[s,!1],[Cs(a.g),!0]]){let h=new li(l,o,t.length),u=new ht;t.forEach(([d,f,g],x)=>{u.compose(new U(d,r.height(d,f),f),new Vt().setFromEuler(new wn(Be(-.25,.25),me()*6.28,Be(-.25,.25))),new U(g,g,g)),h.setMatrixAt(x,u),h.setColorAt(x,c?new rt(e[x%e.length]):new rt("#fff"))}),h.frustumCulled=!1,r.group.add(h)}}function Ca(r,t){let e=new we({side:Ve,depthWrite:!1,defines:{[t.kind||"DAY"]:1},uniforms:{uT:r.uT,a:{value:new rt(t.top)},b:{value:new rt(t.mid)},c:{value:new rt(t.low)},cl:{value:new rt(t.cloud||"#fff")},cs:{value:new rt(t.cloudShade||"#dfe3f5")},sd:{value:r.sunDir.clone().normalize()},cov:{value:t.cover??.5}},vertexShader:"varying vec3 d; void main() { d = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = p.xyww; }",fragmentShader:`varying vec3 d; uniform vec3 a, b, c, cl, cs, sd; uniform float uT, cov;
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
      }`}),n=new he(new ws(1,48,32),e);n.frustumCulled=!1,n.renderOrder=-10,r.group.add(n)}function Ra(r,{n:t,size:e,color:n,color2:i,fall:s,box:o=14,shape:a="soft",glow:l=!1,wind:c=.5}){let h=new de,u=new Float32Array(t*3),d=new Float32Array(t*2);for(let x=0;x<t;x++)u.set([me()*o*2,me()*9,me()*o*2],x*3),d.set([me(),me()],x*2);h.setAttribute("position",new Ct(u,3)),h.setAttribute("sd",new Ct(d,2));let f=new we({transparent:!0,depthWrite:!1,blending:l?Es:Yi,defines:{["S_"+a.toUpperCase()]:1},uniforms:{uT:r.uT,uP:r.uP,uPx:r.uPx,a:{value:new rt(n)},b:{value:new rt(i||n)}},vertexShader:`attribute vec2 sd; uniform float uT, uPx; uniform vec3 uP; varying vec2 vS; varying float vA; varying float vR;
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
      }`}),g=new Zn(h,f);g.frustumCulled=!1,g.renderOrder=4,r.group.add(g),r.fx.push(g)}function Ia(r,t,e){let n={id:r,label:t,group:new Fe,solid:[],seats:[],targets:[],fx:[],tick:[],uT:{value:0},uP:{value:new U},uPx:{value:1},uSun:{value:new rt(1,1,1)},bound:88,spawn:[0,0,0],night:0,wind:[.8,0,.25],step:"none",...e};return n.h=rd(e.hexpr),n.height=n.sole=n.h.js,n}var br=(r,t,e,n,i,s,o,a=.19,l=.21)=>{if(s<.5){r.seats.push({x:t,z:e,yaw:n,h:i,w:s,loops:o,d:l,round:!0}),r.solid.push([t,e,a]);return}r.seats.push({x:t,z:e,yaw:n,h:i,w:s,loops:o,d:l});let c=Math.max(1,Math.round(s/.5));for(let h=0;h<c;h++){let u=c>1?(h/(c-1)-.5)*(s-.3):0;r.solid.push([t+Math.cos(n)*u-Math.sin(n)*.05,e-Math.sin(n)*u-Math.cos(n)*.05,a])}},wr=(r,t,e,n,i,[s,o,a],l,c="")=>{let h=r.height(e,n),u=Math.cos(i),d=Math.sin(i),f=(p,y)=>[e+p*u+y*d,n-p*d+y*u];if(t.box(l,s,c?.07:o,a,e,h+(c?o-.035:o/2),n,{ry:i}),c)for(let p of[-1,1]){let[y,_]=f(p*(s/2-.16),0);t.box(c,.16,o-.06,a*.82,y,h+(o-.06)/2,_,{ry:i})}let g=Math.min(s,a)/2-.03,x=s-g*2-.06,m=Math.ceil(x/.3)+1;for(let p=0;p<m;p++){let[y,_]=f(m>1?(p/(m-1)-.5)*x:0,0);r.solid.push([y,_,g])}};function w0(r,t,e,n=0){let i=new en,s=[];for(let u=0;u<=22;u++){let d=u/22,f=Math.PI*d;s.push(new kt(Math.sin(f)*(.34-.1*d-.035*Math.sin(2*Math.PI*Math.min(1,d*1.12))),.585-Math.cos(f)*.585))}s[0].x=s[22].x=1e-4;let o=new ra(s,32);i.add(o,"#e8566c",0,0,0);{let u=i.g[0],d=u.attributes.position,f=u.attributes.color,g=new rt("#fff6ee"),x=new rt("#ffd98a");for(let m=0;m<d.count;m++){let p=d.getX(m),y=d.getY(m),_=d.getZ(m),v=_>0&&Math.hypot(p/.19,(y-.86)/.19)<1,b=_>0&&Math.hypot(p/.2,(y-.36)/.22)<1;v||b?f.setXYZ(m,g.r,g.g,g.b):y>.6&&y<.66&&f.setXYZ(m,x.r,x.g,x.b)}}for(let u of[-1,1])i.add(new ci(.085,.17,4),"#e8566c",u*.13,1.13,0,{rz:-u*.32,ry:.78}).ball("#4a2f3a",.022,u*.075,.895,.222,{sy:1.5,sz:.5},1).ball("#ffb3b8",.03,u*.125,.835,.213,{sy:.6,sz:.4},1);i.ball("#d9707b",.013,0,.862,.243,{sz:.6},1).ball("#ffd98a",.045,0,.63,.272,{},2);let a=i.mesh(In({side:Te})),l=new Fe,c=r.height(t,e);a.rotation.y=n,l.add(a),r.group.add(l);let h=new xh(l,t,c,e,{r:.32,h:1.2});r.targets.push(h),r.solid.push([t,e,.3]),r.tick.push(u=>h.tick(u))}var Pa=(r,t,e,n,i,s)=>{r.light={sunCol:t,sunI:e,skyCol:n,gndCol:i,hemiI:s}};function $M(r){Ns=11;let t=Ia("field","\u6625\u306E\u8349\u539F",{icon:"\u{1F33C}",hint:"\u3069\u3053\u307E\u3067\u3082\u7D9A\u304F\u8349\u539F\u3002\u98A8\u8ECA\u3068\u6C17\u7403\u304C\u898B\u3048\u307E\u3059",sunDir:new U(.45,.62,.64),fog:["#dceafc",42,175],hexpr:"(1.5*sin(x*0.035+1.0)*cos(z*0.031)+0.8*sin(x*0.071+z*0.05)+0.22*sin(x*0.19)*sin(z*0.17))*sm(5.0,34.0,len(x,z))+sm(84.0,150.0,len(x,z))*(15.0+7.0*sin(x*0.045)*cos(z*0.05))",char:{sun:"#fffaf4",amb:"#fdf6ff",rim:.1,rimCol:"#fff2dc"}}),e=rd("(1.0-sm(0.75,1.5,abs(x-7.0*sin(z*0.045)+0.2*sin(z*1.3))))");Pa(t,"#fff1dc",2.5,"#dcebff","#c9dfa8",1.75),Ca(t,{top:"#5da7ee",mid:"#a9d6fb",low:"#eaf5fd",cover:.5,cloudShade:"#ccd8f2"}),yh(t,{colors:["#8fc463","#a9d472","#93c98e"],path:e,pathColor:"#dcc79c"}),od(t,{count:r.grass,base:"#76ad52",tip:"#b9e07c",tip2:"#d8ec94",clear:e.gl});let n=[];for(let h=0;h<900;h++){let u=h%9,d=u*2.1,f=7+u*6.5,g=Math.cos(d)*f+Be(-6,6)*(.5+u*.12),x=Math.sin(d)*f+Be(-6,6)*(.5+u*.12);e.js(g,x)<.2&&n.push([g,x,Be(.75,1.35)])}jM(t,n,["#ffffff","#ffb7cb","#ffe58a","#ff9db2","#d9c4ff"]);let i=M0("leaf"),s={trunk:"#8a6a55",dark:"#5f9b57",light:"#b6df7e"},o=[Co({...s,h:2.1,r:1.7}),Co({...s,h:2.6,r:1.9,dark:"#5a9a68",light:"#a5da88"}),Co({...s,h:1.7,r:1.5,light:"#cbe783"})],a=[[9.5,-9,1.9,0,.5]];for(let h=0;h<64;h++){let u=me()*6.283,d=Be(24,96),f=Math.cos(u)*d,g=Math.sin(u)*d;e.js(f,g)<.01&&Math.hypot(f+34,g+40)>10&&a.push([f,g,Be(.8,1.6)])}b0(t,o,a,i);let l=new en,c=(h,u)=>t.height(h,u);for(let h=0;h<26;h++){let u=-34+h*2.1,d=7*Math.sin(u*.045)-2.4,f=c(d,u);if(!(h>11&&h<17)){if(l.box("#f4ece0",.09,.95,.09,d,f+.42,u),h<25&&h!==11){let g=u+2.1,x=7*Math.sin(g*.045)-2.4,m=Math.atan2(x-d,2.1);for(let p of[.42,.74])l.box("#f4ece0",.05,.08,2.14,(d+x)/2,(f+c(x,g))/2+p,u+1.05,{ry:m,rx:-(c(x,g)-f)/2.1})}t.solid.push([d,u,.25])}}{let d=c(7.4,-5.2);l.box("#c98f63",1.5,.07,.42,7.4,d+.44,-5.2,{ry:.5}).box("#c98f63",1.5,.34,.06,7.4-.1,d+.74,-5.2-.19,{ry:.5,rx:-.15});for(let f of[-.6,.6])l.box("#7d5a48",.08,.44,.36,7.4+f*.88,d+.22,-5.2-f*.48,{ry:.5});br(t,7.4,-5.2,.5,.475,1.5,["Chair","ChairLean"])}{let d=c(-2.1,-1.5);l.cyl("#8a6a55",.3,.235,.43,-2.1,d+.195,-1.5,{},13).cyl("#e6c79a",.225,.225,.012,-2.1,d+.414,-1.5,{},13).cyl("#c79f6e",.15,.15,.004,-2.1,d+.4215,-1.5,{},13).cyl("#e6c79a",.115,.115,.004,-2.1,d+.4235,-1.5,{},13);for(let f=0;f<4;f++)l.ball("#8a6a55",.1,-2.1+Math.cos(f*1.6+.4)*.27,d+.03,-1.5+Math.sin(f*1.6+.4)*.27,{sy:.6},1);br(t,-2.1,-1.5,.7,.425,.42,["Chair"],.2)}wr(t,l,4.6,1.9,-.75,[.92,.43,.56],"#d3a06a"),wr(t,l,6.5,3.6,-.42,[.6,.43,.5],"#c08f60"),w0(t,2.9,-1.9,-.4);{let d=c(-34,-40);l.cyl("#fff6ea",2.5,1.55,8.4,-34,d+4,-40,{},16).cyl("#d9707b",2,.1,2,-34,d+9.1,-40,{},16).box("#a8684d",1.1,2,.2,-33,d+1,-40+2.15,{ry:.43});for(let m of[3.4,5.9])l.box("#8fb8d8",.7,.8,.2,-34+.85,d+m,-40+1.85,{ry:.43,rx:-.1});t.solid.push([-34,-40,2.8]);let f=new en;for(let m=0;m<4;m++){let p=m*qe/2;f.box("#8a6a55",.12,4.6,.1,-Math.sin(p)*2.3,Math.cos(p)*2.3,0,{rz:p}),f.box("#fffaf2",.95,3.5,.04,-Math.sin(p)*2.75+Math.cos(p)*.42,Math.cos(p)*2.75+Math.sin(p)*.42,.03,{rz:p})}f.ball("#d9707b",.28,0,0,.15);let g=f.mesh(In({side:Te})),x=new Fe;x.position.set(-34+.85,d+8.1,-40+1.9),x.rotation.y=.43,x.add(g),t.group.add(x),t.tick.push(m=>{g.rotation.z=-m*.5})}return t.group.add(l.mesh(In())),[["#ff9fb2","#fff4ee",-30,24,-62],["#8fc7f0","#fffbe8",34,31,-74],["#ffd27a","#ff9f9f",62,27,-20]].forEach(([h,u,d,f,g],x)=>{let m=new en;for(let y=0;y<12;y++)m.add(new ws(3.4,4,14,y*qe/6,qe/6),y%2?h:u,0,0,0,{sy:1.12});m.cyl("#b98257",.55,.7,.9,0,-5.6,0);for(let[y,_]of[[.5,.5],[-.5,.5],[.5,-.5],[-.5,-.5]])m.cyl("#8a6a55",.025,.025,2.4,y,-4.1,_,{},4);let p=m.mesh(In());p.castShadow=!1,t.group.add(p),t.tick.push(y=>p.position.set(d+Math.sin(y*.05+x)*6,f+Math.sin(y*.3+x*2)*.8,g))}),Ra(t,{n:r.fx*.5|0,size:.028,color:"#ffffff",color2:"#ffe9f0",fall:.05,wind:.5,box:11}),t}function JM(r){Ns=23;let t=Ia("beach","\u590F\u306E\u6D77\u8FBA",{icon:"\u{1F3D6}\uFE0F",hint:"\u6CE2\u6253\u3061\u304E\u308F\u3092\u6B69\u3051\u307E\u3059\u3002\u7802\u306B\u8DB3\u3042\u3068\u304C\u6B8B\u308A\u307E\u3059",sunDir:new U(-.5,.66,.3),fog:["#d5effa",60,260],bound:70,minZ:-17.5,spawn:[0,4,0],step:"sand",wind:[1.2,0,.8],hexpr:"sm(-34.0,14.0,z+2.5*sin(x*0.05))*4.0-2.55+0.10*sin(x*0.45)*sin(z*0.38)*sm(-6.0,4.0,z)+sm(16.0,46.0,z)*(3.2+0.9*sin(x*0.09))+sm(70.0,120.0,len(x,z-20.0))*sm(0.0,30.0,z)*12.0",char:{sun:"#fffbf2",amb:"#f3f8ff",rim:.13,rimCol:"#fff6e0"}});Pa(t,"#fff4df",2.35,"#d9f1ff","#f0dfc0",1.55),Ca(t,{top:"#2f8fe6",mid:"#86cdf8",low:"#e4f6fd",cover:.42,cloudShade:"#cfe0f5"}),t.tint=(l,c,h)=>{let u=t.height(c,h);l.lerp(new rt("#d2b58c"),(1-Xt.smoothstep(u,.02,.3))*.75),l.lerp(new rt("#9cc878"),Xt.smoothstep(h,26,36)*.9)},yh(t,{colors:["#f6e3bd","#fbedcf"]}),od(t,{count:r.grass*.5|0,h:.5,w:.018,base:"#8fb765",tip:"#d3e39a",clear:"1.0-sm(24.0,33.0,z+3.0*sin(x*0.3))",bend:1.4});let e=new he(new On(700,420,1,1).rotateX(-qe/2).translate(0,0,-190),new we({transparent:!0,fog:!0,uniforms:{...dr.clone(ft.fog),uT:t.uT,sd:{value:t.sunDir.clone().normalize()}},vertexShader:`varying vec3 w; 
      #include <fog_pars_vertex>
      void main() { vec4 p = modelMatrix * vec4(position, 1.0); w = p.xyz; vec4 mvPosition = viewMatrix * p; gl_Position = projectionMatrix * mvPosition;
      #include <fog_vertex>
      }`,fragmentShader:`varying vec3 w; uniform float uT; uniform vec3 sd;
      #include <common>
      #include <fog_pars_fragment>
      ${v0} float H(float x, float z) { return ${t.h.gl}; }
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
      }`}));e.renderOrder=1,t.group.add(e);let n=new en,i=t.height;for(let[l,c,h,u]of[[-8,13,1,.25],[-11.5,16,1.2,-.2],[12,15,1.15,-.3],[24,13,.95,.2],[-26,15,1.1,.3],[-40,17,1.2,.1],[38,18,1.2,-.2],[17,24,1.3,.2]]){let d=l,f=i(l,c)-.1,g=u;for(let x=0;x<9;x++){let m=.62*h;n.cyl(x%2?"#a98662":"#b99872",.17*h*(1-x*.05),.145*h*(1-x*.05),m*1.05,d+Math.sin(g)*m/2,f+Math.cos(g)*m/2,c,{rz:-g},8),d+=Math.sin(g)*m,f+=Math.cos(g)*m,g*=.82}for(let x=0;x<11;x++){let m=x*.5712+l,p=new On(.62*h,2.7*h,2,7).translate(0,1.35*h,0),y=p.attributes.position;for(let _=0;_<y.count;_++){let v=y.getY(_)/(2.7*h),b=y.getX(_)*Math.sin(Math.PI*Math.min(1,v*.86+.12));y.setXYZ(_,b,(.42*Math.sin(v*2.2)-.95*v*v)*h-Math.abs(b)*.5,v*2.45*h)}p.computeVertexNormals(),n.add(p,"#5fa35a",d,f,c,{ry:m,top:"#a9d86a"})}for(let x=0;x<3;x++)n.ball("#8a5f43",.14*h,d+Math.cos(x*2.1)*.2,f-.12,c+Math.sin(x*2.1)*.2,{},1);t.solid.push([l,c,.3])}let s=(l,c,h,u)=>{let d=i(l,c);n.cyl("#fff",.03,.03,2.3,l,d+1.1,c,{rz:.1},6);for(let f=0;f<12;f++)n.add(new ci(1.45,.55,2,1,!0,f*qe/6,qe/6),f%2?h:u,l-.12,d+2.2,c,{rz:.1});t.solid.push([l,c,.15]),n.box(h,.75,.05,1.9,l+.9,d+.06,c+.2,{ry:.15}).box("#ffffff",.75,.052,.24,l+.84,d+.062,c-.3,{ry:.15})};s(-4.6,1.5,"#ff8fa6","#fffaf4"),s(7.5,2.4,"#69bfe8","#fffaf4"),s(15.5,.4,"#ffc861","#fffaf4");{for(let h=0;h<6;h++)n.add(new ws(.24,3,10,h*qe/3,qe/3),["#ff7f93","#fff","#5fb7ec"][h%3],1.9,i(1.9,1.6)+.23,1.6,{rz:.5});t.solid.push([1.9,1.6,.24])}{let h=i(-1.7,2.7),u=qe-.25;n.cyl("#c9ad8a",.19,.165,1.75,-1.7,h+.185,2.7,{rz:qe/2,ry:u,rx:0},10);for(let[d,f,g]of[[-.62,.42,.5],[.55,.34,-.7]])n.cyl("#bda07c",.05,.02,f,-1.7+Math.cos(u)*d,h+.38,2.7-Math.sin(u)*d,{rx:-.5,rz:g},6);br(t,-1.7,2.7,u,.36,1.1,["ChairLean","Chair"],.18,.14)}wr(t,n,4.9,3.4,-.35,[1.5,.41,.8],"#e6d2ae","#c9ad8a");{let h=i(-2.5,-.4);wr(t,n,-2.5,-.4,.45,[.62,.4,.4],"#5fb7ec"),n.box("#fffaf4",.64,.05,.42,-2.5,h+.3,-.4,{ry:.45})}n.ball("#7b9b78",13,-78,-3,-72,{sy:.55,sx:1.5}).ball("#8aa987",8,-62,-3,-76,{sy:.5}).cyl("#fffaf2",1.6,1.05,9,-74,8,-70,{},14).cyl("#e4626d",1.38,1.27,1.9,-74,8.4,-70,{},14).cyl("#6b7690",1.2,1.2,.25,-74,12.6,-70,{},14).cyl("#ffe7a0",.7,.7,1.2,-74,13.3,-70,{},10).cyl("#e4626d",.95,.05,.9,-74,14.3,-70,{},12),n.ball("#93b7a9",30,95,-8,-190,{sy:.5,sx:2}).ball("#a3c3b8",24,150,-8,-175,{sy:.5,sx:2}),t.group.add(n.mesh(In({side:Te})));let o=new en;o.add(new ws(1,12,6,0,6.3,qe/2,qe/2),"#ffffff",0,.35,0,{sx:2.4,sy:.75,sz:.8}).cyl("#c08b62",.05,.04,4.6,.2,2.4,0,{},6).add(new de().setAttribute("position",new oe([0,0,0,2.1,.1,0,0,3.7,0],3)).setAttribute("normal",new oe([0,0,1,0,0,1,0,0,1],3)).setAttribute("uv",new oe([0,0,0,0,0,0],2)),"#ff9fb2",.3,.75,0);let a=o.mesh(In({side:Te}));return t.group.add(a),t.tick.push(l=>{a.position.set(16+Math.sin(l*.04)*9,-.05+.12*Math.sin(l*1.1),-44),a.rotation.set(.04*Math.sin(l*.9),.3,.05*Math.sin(l*1.2))}),Ra(t,{n:r.fx*.25|0,size:.022,color:"#ffffff",fall:-.03,wind:.7,box:11}),t}function QM(r){Ns=37;let t=Ia("night","\u591C\u685C\u306E\u795E\u793E",{icon:"\u{1F338}",hint:"\u6E80\u6708\u3068\u63D0\u706F\u306E\u53C2\u9053\u3002\u82B1\u3073\u3089\u3068\u307B\u305F\u308B\u304C\u821E\u3044\u307E\u3059",sunDir:new U(-.42,.42,-.8),fog:["#3a2c5e",16,95],bound:58,night:1,wind:[.6,0,.3],spawn:[0,12,0],hexpr:"(0.5*sin(x*0.11+1.0)*cos(z*0.09)+0.3*sin(x*0.23+z*0.17))*sm(5.0,16.0,abs(x))+sm(26.0,60.0,abs(x))*5.0+sm(46.0,70.0,len(x,z))*6.0",char:{sun:"#ffe9ea",amb:"#c9b2ea",rim:.45,rimCol:"#bfa8ff"}}),e=rd("(1.0-sm(1.75,1.95,abs(x)))");Pa(t,"#d6c8ff",1.7,"#a99cd6","#8a6488",1.9),t.uSun.value.set("#a99ccb"),Ca(t,{kind:"NIGHT",top:"#141338",mid:"#33265f",low:"#6d4a86"}),t.group.children.at(-1).material.defines.MOON=1,yh(t,{colors:["#5d7362","#6a7a66","#54606c"],path:e,pathColor:"#b5a8b8"}),od(t,{count:r.grass*.6|0,h:.2,base:"#5c7a5a",tip:"#93ab80",tip2:"#c39ab0",clear:e.gl});let n=M0("petal"),i={trunk:"#5c4150",dark:"#e08fb0",light:"#ffe6ee",size:.3,cards:150,glow:"#6b3a58"},s=[Co({...i,h:2.3,r:2.1,spread:1.15}),Co({...i,h:2,r:1.9,light:"#ffeef2"}),Co({...i,h:2.6,r:2.2,dark:"#cf7ba2"})],o=[];for(let m=0;m<9;m++)for(let p of[-1,1])o.push([p*Be(5.2,6.8),18-m*5.4+Be(-.8,.8),Be(1,1.35)]);for(let m=0;m<34;m++){let p=me()<.5?-1:1;o.push([p*Be(11,42),Be(-48,40),Be(.9,1.6)])}b0(t,s,o,n,"#5a3350");let a=new en,l=new en,c=t.height;for(let m=0;m<64;m++)for(let p of[-1.15,0,1.15])a.box(["#c6bac6","#b3a7b8","#bcb0bf"][me()*3|0],1.1,.08,.98,p,-.034+Be(0,.008),28-m*1.04);{let m=t.sole;t.sole=(p,y)=>m(p,y)+(Math.abs(p)<1.72&&y<28.5&&y>-38?.01:0)}let h=(m,p)=>{for(let y of[-1,1])a.cyl("#e0523f",.22*p,.18*p,4.6*p,y*2.35*p,2.3*p,m,{rz:y*.035},12).cyl("#3a3040",.28*p,.26*p,.5*p,y*2.42*p,.2*p,m,{},12),t.solid.push([y*2.4*p,m,.3*p]);a.box("#e0523f",5.6*p,.28*p,.26*p,0,3.72*p,m).box("#e0523f",6.5*p,.3*p,.36*p,0,4.62*p,m).box("#352a3c",7*p,.16*p,.5*p,0,4.85*p,m).box("#352a3c",.5*p,.72*p,.12*p,0,4.17*p,m)};h(6,1),h(-9,1),h(-24,1.05);for(let m=0;m<8;m++)for(let p of[-1,1]){let y=p*2.75,_=14-m*5.4;Math.abs(_+24)<1||(m%2?(a.cyl("#9b90a4",.3,.22,.25,y,.1,_,{},6).cyl("#a89db0",.13,.11,.8,y,.6,_,{},8).cyl("#9b90a4",.16,.3,.14,y,1.05,_,{},6).cyl("#9b90a4",.42,.06,.28,y,1.6,_,{},6).ball("#a89db0",.07,y,1.78,_,{},1),l.box("#ffd28a",.3,.32,.3,y,1.29,_),t.solid.push([y,_,.32])):(a.cyl("#4a3a48",.05,.04,2.6,y,1.3,_,{},6).box("#4a3a48",.7,.05,.05,y-p*.3,2.55,_),l.ball("#ff9a7a",.26,y-p*.55,2.12,_,{sy:1.25},2),a.cyl("#352a3c",.13,.13,.06,y-p*.55,2.45,_,{},10).cyl("#352a3c",.13,.13,.06,y-p*.55,1.79,_,{},10),t.solid.push([y,_,.12])))}{let y=c(2.62,11.3);a.box("#c8374a",.56,.035,1.62,2.62,y+.4125,11.3).box("#8f2438",.57,.06,.1,2.62,y+.385,11.3-.74).box("#8f2438",.57,.06,.1,2.62,y+.385,11.3+.74).box("#6b4a4a",.5,.06,1.5,2.62,y+.365,11.3);for(let _ of[-1,1])for(let v of[-1,1])a.box("#5a3d42",.06,.36,.06,2.62+_*.2,y+.17,11.3+v*.64);br(t,2.62,11.3,-qe/2,.43,1.4,["Chair","ChairLean"],.19,.28)}wr(t,a,-2.72,.5,qe/2,[1.3,.42,.46],"#b8acbd","#9b90a4");{a.box("#a99db0",11,.7,9,0,.3,-36).box("#b8acbd",4,.35,1.2,0,.15,-36+4.9).box("#f4e6da",7.4,3,5.2,0,2.1,-36-.4);for(let p of[-3.6,-1.6,1.6,3.6])a.cyl("#d8503f",.17,.16,3.1,p,2.1,-36+2.9,{},10);a.box("#c9443a",8.2,.3,.3,0,3.6,-36+2.9);for(let p of[-1,1])for(let y=0;y<7;y++)a.box(y%2?"#4b4668":"#534e72",10.6-y*.28,.16,1,0,3.85+y*.36+(y>4?.1*(y-4):0),-36-.2+p*(4-y*.62),{rx:p*(.5+y*.04)});a.box("#3b3558",9,.36,.6,0,6.45,-36-.2),l.box("#ffc986",2.6,1.9,.08,0,1.75,-36+2.24);for(let p of[-.85,0,.85])a.box("#8a4a40",.07,1.95,.1,p,1.75,-36+2.26);for(let p of[-2.5,2.5])l.ball("#ffab7d",.34,p,2.85,-36+3.2,{sy:1.25},2);a.cyl("#d9b26a",.13,.13,1.6,0,2.7,-36+3.1,{},8),t.solid.push([-3.7,-36,5],[3.7,-36,5],[0,-36,5])}t.group.add(a.mesh(In()));let u=new he(Cs(l.g),new Ke({vertexColors:!0}));t.group.add(u);let d=new de,f=[];for(let m=0;m<8;m++)for(let p of[-1,1]){let y=14-m*5.4;Math.abs(y+24)<1||f.push(m%2?p*2.75:p*2.2,m%2?1.3:2.12,y)}d.setAttribute("position",new oe(f,3));let g=document.createElement("canvas");g.width=g.height=64;{let m=g.getContext("2d"),p=m.createRadialGradient(32,32,0,32,32,32);p.addColorStop(0,"rgba(255,190,130,.75)"),p.addColorStop(.35,"rgba(255,150,110,.24)"),p.addColorStop(1,"rgba(255,130,110,0)"),m.fillStyle=p,m.fillRect(0,0,64,64)}let x=new bs({map:new nr(g),size:3.2,transparent:!0,depthWrite:!1,blending:Es,fog:!1});return t.group.add(new Zn(d,x)),t.tick.push(m=>{x.opacity=.85+.1*Math.sin(m*2.3)+.05*Math.sin(m*7.1)}),Ra(t,{n:r.fx,size:.055,color:"#ffc3d6",color2:"#ffeaf1",fall:.42,wind:.35,shape:"petal",box:12}),Ra(t,{n:r.fx*.12|0,size:.085,color:"#d8ff9a",color2:"#fff3a0",fall:0,wind:.08,shape:"fire",glow:!0,box:10}),t}function tb(r){Ns=53;let t=Ia("snow","\u96EA\u539F\u3068\u30AA\u30FC\u30ED\u30E9",{icon:"\u2744\uFE0F",hint:"\u8DB3\u3042\u3068\u3092\u3064\u3051\u3066\u6B69\u3051\u307E\u3059\u3002\u5C0F\u5C4B\u3068\u305F\u304D\u706B\u304C\u3042\u308A\u307E\u3059",sunDir:new U(.35,.6,.55),fog:["#8fa3d6",26,130],bound:74,night:.8,wind:[.9,0,-.3],step:"snow",spawn:[0,6,0],hexpr:"(0.9*sin(x*0.06+0.6)*cos(z*0.052)+0.45*sin(x*0.13+z*0.09)+0.10*sin(x*0.4)*cos(z*0.37))*sm(4.0,24.0,len(x,z))+sm(62.0,120.0,len(x,z))*(16.0+9.0*sin(x*0.07)*cos(z*0.06))",char:{sun:"#f6f3ff",amb:"#c4ccf2",rim:.42,rimCol:"#b9f2e6"}});Pa(t,"#dfe6ff",1.9,"#a9b6ec","#a79fd0",1.7),Ca(t,{kind:"NIGHT",top:"#0f1a45",mid:"#2c3f85",low:"#8ea0d8"}),t.group.children.at(-1).material.defines.AURORA=1,yh(t,{colors:["#eef2ff","#dfe7fb","#cfdaf5"]});let e=a=>{let l=new en;l.cyl("#6b5660",.16,.1,a*.4,0,a*.18,0,{},7);for(let c=0;c<6;c++){let h=a*.3*(1-c*.145),u=a*(.24+c*.125);l.add(new ci(h,a*.25,11,1),"#47698a",0,u,0,{ry:c,top:"#7fa3b4"}).add(new ci(h*.82,a*.17,11,1),"#e3ebff",0,u+a*.052,0,{ry:c,top:"#ffffff"})}return Cs(l.g)},n=[];for(let a=0;a<150;a++){let l=me()*6.283,c=Be(13,90),h=Math.cos(l)*c,u=Math.sin(l)*c;Math.hypot(h+9,u+9)>6&&n.push([h,u,Be(.8,1.7)])}[3.6,4.6].forEach((a,l)=>{let c=n.filter((d,f)=>f%2===l),h=new li(e(a),In(),c.length),u=new ht;c.forEach(([d,f,g],x)=>{h.setMatrixAt(x,u.compose(new U(d,t.height(d,f)-.1,f),new Vt().setFromAxisAngle(new U(0,1,0),me()*6),new U(g,g,g))),t.solid.push([d,f,.55*g])}),h.castShadow=!0,h.frustumCulled=!1,t.group.add(h)});let i=new en,s=new en,o=t.height;{let c=o(-9,-9),h={ry:.5},u=(d,f)=>[-9+d*Math.cos(.5)+f*Math.sin(.5),-9-d*Math.sin(.5)+f*Math.cos(.5)];for(let d=0;d<8;d++)i.box(d%2?"#9c6f58":"#a97a60",5,.33,4,-9,c+.1+d*.31,-9,h);for(let d of[-1,1]){let[f,g]=u(0,d*1.25);i.box("#f8faff",5.9,.34,3.05,f,c+3.12,g,{ry:.5,rx:d*.62})}for(let d of[-1,1]){let[f,g]=u(d*2.45,0);i.add(new wi(1.95,1.95,.1,3),"#a97a60",f,c+2.75,g,{ry:.5,rz:qe/2,sx:.75})}{let[d,f]=u(1.4,-.9);i.box("#8d8aa0",.55,1.6,.55,d,c+3.8,f,h).box("#fff",.66,.16,.66,d,c+4.65,f,h)}{let[d,f]=u(-.9,2.04);i.box("#7a4a42",.95,1.75,.1,d,c+1.05,f,h)}{let[d,f]=u(1.05,2.05);s.box("#ffd58c",1.15,.85,.06,d,c+1.45,f,h),i.box("#7a4a42",.06,.9,.1,d,c+1.45,f,h).box("#7a4a42",1.2,.06,.1,d,c+1.45,f,h)}t.solid.push([-9,-9,2.7]);for(let d of[-1.5,1.5])t.solid.push([...u(d,0),2.2])}{let c=o(3.4,-1.2);i.ball("#ffffff",.52,3.4,c+.42,-1.2).ball("#ffffff",.38,3.4,c+1.12,-1.2).ball("#ffffff",.27,3.4,c+1.62,-1.2).add(new ci(.045,.28,7),"#ff9a4d",3.4,c+1.62,-1.2+.36,{rx:qe/2}).cyl("#d9606c",.3,.3,.13,3.4,c+1.38,-1.2,{},14).box("#d9606c",.13,.42,.07,3.4+.14,c+1.16,-1.2+.33,{rz:.1}).cyl("#3b3450",.3,.3,.04,3.4,c+1.83,-1.2,{},14).cyl("#3b3450",.19,.18,.3,3.4,c+1.98,-1.2,{},14);for(let h of[-.1,.1])i.ball("#3b3450",.035,3.4+h,c+1.7,-1.2+.245,{},1);for(let h of[-1,1])i.cyl("#6b5660",.025,.015,.75,3.4+h*.62,c+1.28,-1.2,{rz:-h*1},5);t.solid.push([3.4,-1.2,.55])}{let c=o(-2.6,-3.6);for(let f=0;f<9;f++)i.ball("#8d8aa0",.15,-2.6+Math.cos(f*.7)*.52,c+.06,-3.6+Math.sin(f*.7)*.52,{},1);for(let f=0;f<4;f++)i.cyl("#7a5546",.07,.07,.85,-2.6,c+.16,-3.6,{ry:f*.8,rx:1.3},6);t.solid.push([-2.6,-3.6,.65]);let h=new en;h.add(new ci(.26,.85,9),"#ff7a45",0,.42,0,{top:"#ffd36b"}).add(new ci(.15,.55,8),"#ffe28a",0,.32,0,{top:"#fffbe0"});let u=new he(Cs(h.g),new Ke({vertexColors:!0}));u.position.set(-2.6,c+.12,-3.6),t.group.add(u);let d=new or("#ff9a5a",14,9,1.8);d.position.set(-2.6,c+.9,-3.6),t.group.add(d),t.tick.push(f=>{u.scale.set(1+.1*Math.sin(f*9),1+.18*Math.sin(f*7.3)+.08*Math.sin(f*17),1+.1*Math.cos(f*8)),u.rotation.y=f*2,d.intensity=14+3*Math.sin(f*9.7)+2*Math.sin(f*23)}),i.cyl("#8a6555",.2,.2,1.5,-2.6-1.4,c+.2,-3.6+.5,{rx:qe/2,ry:.3},9),br(t,-2.6-1.4,-3.6+.5,1.871,.4,1.3,["ChairWarm","Chair"],.18,.15),i.cyl("#8a6555",.2,.2,1.3,-2.6+1.38,o(-2.6+1.38,-3.6+.56)+.2,-3.6+.56,{rx:qe/2,ry:-.387},9),br(t,-2.6+1.38,-3.6+.56,-1.958,.4,1.1,["ChairWarm","Chair"],.18,.15),wr(t,i,1.2,2.6,.5,[.86,.42,.52],"#a97a60")}return t.group.add(i.mesh(In({side:Te}))),t.group.add(new he(Cs(s.g),new Ke({vertexColors:!0}))),Ra(t,{n:r.fx*1.4|0,size:.034,color:"#ffffff",color2:"#e3ecff",fall:.55,wind:.45,box:12}),t}function eb(){Ns=71;let r=Ia("studio","\u30B9\u30BF\u30B8\u30AA",{icon:"\u{1F380}",hint:"\u660E\u308B\u3044\u90E8\u5C4B\u3067\u3058\u3063\u304F\u308A\u898B\u3089\u308C\u307E\u3059",sunDir:new U(.35,.7,.6),fog:["#fdeef2",14,40],bound:9,wind:[0,0,0],hexpr:"0.0*x*z",char:{sun:"#fffdfb",amb:"#fff6fb",rim:0,rimCol:"#fff"}});Pa(r,"#fff8f2",2,"#ffffff","#ffe9ef",2);let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d");e.fillStyle="#fdf1f4",e.fillRect(0,0,512,512),e.fillStyle="#fbe0e8";for(let s=0;s<8;s++)for(let o=0;o<8;o++)(s+o)%2&&e.fillRect(s*64,o*64,64,64);let n=new nr(t);n.colorSpace=Pe,n.wrapS=n.wrapT=vn,n.repeat.set(10,10),n.anisotropy=8;let i=new he(new Zi(20,64).rotateX(-qe/2),new Ss({map:n}));i.receiveShadow=!0,r.group.add(i);{let s=new en,o=1.75,a=-.5;s.cyl("#f5a9ba",.25,.25,.36,o,.22,a,{},28).cyl("#ffd3dd",.235,.225,.05,o,.418,a,{},28).cyl("#fff",.255,.255,.03,o,.385,a,{},28).cyl("#d9808f",.23,.24,.05,o,.025,a,{},28),br(r,o,a,-.35,.44,.44,["Chair"],.2),wr(r,s,-2.7,1.5,1,[1.35,.43,.6],"#ffd9e2","#f5a9ba"),r.group.add(s.mesh(In()))}return w0(r,-1.9,-.7,.5),Ca(r,{kind:"PLAIN",top:"#f9cfdb",mid:"#fde6ec",low:"#fdeef2"}),r}var _h=[{id:"field",label:"\u6625\u306E\u8349\u539F",icon:"\u{1F33C}",make:$M},{id:"beach",label:"\u590F\u306E\u6D77\u8FBA",icon:"\u{1F3D6}\uFE0F",make:JM},{id:"night",label:"\u591C\u685C\u306E\u795E\u793E",icon:"\u{1F338}",make:QM},{id:"snow",label:"\u96EA\u539F\u3068\u30AA\u30FC\u30ED\u30E9",icon:"\u2744\uFE0F",make:tb},{id:"studio",label:"\u30B9\u30BF\u30B8\u30AA",icon:"\u{1F380}",make:eb}];var nb="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",ib=`
varying vec2 vUv; uniform sampler2D tex; uniform vec2 dir; uniform float pick;
void main() {
  vec3 c = vec3(0.0); float s = 0.0;
  for (int i = -4; i <= 4; i++) {
    float w = exp(-float(i * i) / 7.0); vec3 t = min(texture2D(tex, vUv + dir * float(i) * 1.35).rgb, vec3(1.6));
    if (pick > 0.5) t *= mix(0.40, 1.0, smoothstep(0.35, 0.95, max(t.r, max(t.g, t.b))));
    c += t * w; s += w;
  }
  gl_FragColor = vec4(c / s, 1.0);
}`,sb=`
varying vec2 vUv; uniform sampler2D tex, soft; uniform float uShojo, uNight, uTime, uEven; uniform vec2 res;
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
vec3 toS(vec3 c) { return mix(c * 12.92, 1.055 * pow(max(c, 0.0), vec3(0.41666)) - 0.055, step(0.0031308, c)); }
// \u7D30\u3044\u7DDA\u306E\u6BB5\u3092\u306A\u3089\u3059\uFF08FXAA\uFF09\u3002\u7C97\u3044\u753B\u9762\u3067\u306F\u3001\u5E45 1 \u753B\u7D20\u306E\u8F2A\u90ED\u7DDA\u304C\u968E\u6BB5\u306B\u898B\u3048\u308B\u305F\u3081\u3002\u307E\u308F\u308A\u306E\u660E\u308B\u3055\u304B\u3089\u7DDA\u306E\u5411\u304D\u3092\u6C42\u3081\u3001\u7DDA\u306B\u6CBF\u3063\u3066\u5E73\u5747\u3059\u308B
float lum(vec3 c) { return sqrt(min(dot(c, vec3(0.299, 0.587, 0.114)), 1.0)); }
vec3 even(vec3 m) {
  vec2 e = 1.0 / res; float a = lum(texture2D(tex, vUv + vec2(-e.x, e.y)).rgb), b = lum(texture2D(tex, vUv + e).rgb), c = lum(texture2D(tex, vUv - e).rgb), d = lum(texture2D(tex, vUv + vec2(e.x, -e.y)).rgb), o = lum(m);
  float lo = min(o, min(min(a, b), min(c, d))), hi = max(o, max(max(a, b), max(c, d))); if (hi - lo < 0.06) return m;
  vec2 v = vec2(c + d - a - b, a + c - b - d); v = clamp(v / (min(abs(v.x), abs(v.y)) + max((a + b + c + d) * 0.03, 0.008)), -6.0, 6.0) * e;
  vec3 p = 0.5 * (texture2D(tex, vUv - v / 6.0).rgb + texture2D(tex, vUv + v / 6.0).rgb), q = p * 0.5 + 0.25 * (texture2D(tex, vUv - v * 0.5).rgb + texture2D(tex, vUv + v * 0.5).rgb);
  float l = lum(q); return l < lo || l > hi ? p : q;
}
void main() {
  vec3 c = texture2D(tex, vUv).rgb, b = texture2D(soft, vUv).rgb; if (uEven > 0.0) c = mix(c, even(c), uEven);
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
}`,vh=class{constructor(t){this.r=t,this.quad=new he(new On(2,2)),this.quad.frustumCulled=!1,this.scene=new Qs,this.scene.add(this.quad),this.cam=new Js;let e={type:fi,depthBuffer:!1};this.main=new Mn(4,4,{type:fi,samples:4}),this.a=new Mn(4,4,e),this.b=new Mn(4,4,e);let n=(i,s)=>new we({vertexShader:nb,fragmentShader:i,uniforms:s,depthTest:!1,depthWrite:!1});this.blur=n(ib,{tex:{value:null},dir:{value:new kt},pick:{value:1}}),this.final=n(sb,{tex:{value:this.main.texture},soft:{value:this.b.texture},uShojo:{value:1},uNight:{value:0},uTime:{value:0},uEven:{value:0},res:{value:new kt}}),this.enabled=!0}resize(t,e,n=2){this.final.uniforms.uEven.value=Math.min(1,Math.max(0,(2-n)/.5)),this.main.setSize(t,e);let i=Math.max(t,e)>1400?5:4;this.a.setSize(Math.max(4,t/i|0),Math.max(4,e/i|0)),this.b.setSize(this.a.width,this.a.height),this.final.uniforms.res.value.set(t,e)}pass(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}render(t,e,n,i){if(!this.enabled||n<.01){this.r.setRenderTarget(null),this.r.render(t,e);return}this.r.setRenderTarget(this.main),this.r.render(t,e);let s=this.blur.uniforms,o=this.a,a=this.b,l=this.r.shadowMap.autoUpdate;this.r.shadowMap.autoUpdate=!1,s.pick.value=1,s.tex.value=this.main.texture,s.dir.value.set(1/o.width,0),this.pass(this.blur,o),s.pick.value=0,s.tex.value=o.texture,s.dir.value.set(0,1/o.height),this.pass(this.blur,a),s.tex.value=a.texture,s.dir.value.set(1.9/o.width,0),this.pass(this.blur,o),s.tex.value=o.texture,s.dir.value.set(0,1.9/o.height),this.pass(this.blur,a),this.final.uniforms.uShojo.value=n,this.final.uniforms.uNight.value=i,this.pass(this.final,null),this.r.shadowMap.autoUpdate=l}},Mh=class{constructor(t=46){let e=new de,n=new Float32Array(t*3),i=new Float32Array(t*4);for(let s=0;s<t;s++){let o=Math.random()*6.283,a=.55+Math.random()**.7*2.3;n.set([Math.cos(o)*a,.15+Math.random()*2.1,Math.sin(o)*a],s*3),i.set([Math.random(),s%3===0?1:0,.5+Math.random(),Math.random()],s*4)}e.setAttribute("position",new Ct(n,3)),e.setAttribute("seed",new Ct(i,4)),this.mat=new we({transparent:!0,depthWrite:!1,blending:Es,uniforms:{uT:{value:0},uK:{value:1},uPx:{value:1}},vertexShader:`attribute vec4 seed; uniform float uT, uPx; varying vec4 vS; varying float vA;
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
}`)}),this.obj=new Zn(e,this.mat),this.obj.frustumCulled=!1,this.obj.renderOrder=5}update(t,e,n){let i=this.mat.uniforms;i.uT.value=t,i.uK.value=e,i.uPx.value=n,this.obj.visible=e>.02}};var S0=Xt.clamp,ad=Xt.smoothstep,E0=Xt.damp,La=r=>Math.atan2(Math.sin(r),Math.cos(r)),Ui=(r=0,t=0,e=0)=>new U(r,t,e),Gn={run:3.5,dash:{speed:6,wait:.55,half:.28,room:5.5},turn:{min:2.2,angle:1.95,plant:.3,brake:.3,go:.4,sec:.68,pin:[.24,.5]},brake:{min:2.6,sec:.2,per:.026},guard:2.4,face:2.4,cut:{OneTwo:.5,Kick:.62,SpinKick:.86,Palm:.52,SpinHand:.8,Dodge:.44},hit:{OneTwo:[[.12,.19,"L",.7],[.33,.42,"R",1]],Kick:[[.29,.46,"FR",1.5]],SpinKick:[[.47,.64,"FR",1.9]],Palm:[[.28,.42,"R",1.5]],SpinHand:[[.4,.58,"R",1.4]]},trail:{OneTwo:[[.06,.17,"L"],[.26,.39,"R"]],Kick:[[.18,.52,"FR"]],SpinKick:[[.32,.7,"FR"]],Palm:[[.2,.36,"R"]],SpinHand:[[.28,.62,"R"]]},stop:.075},rb={free:["OneTwo","Kick","SpinKick"],calm:["OneTwo","Palm","SpinHand"]},ld=/^(Guard|OneTwo|Kick|SpinKick|SpinHand|Palm|Dodge)$/,bh=class{constructor({ch:t,P:e,D:n,fx:i,world:s}){Object.assign(this,{ch:t,P:e,D:n,fx:i,world:s}),this.reset()}ahead(){let t=this.world(),e=this.P.pos,n=Math.sin(this.P.yaw),i=Math.cos(this.P.yaw),s=e.x*n+e.z*i,o=t.bound,a=-s+Math.sqrt(Math.max(0,s*s+o*o-e.x*e.x-e.z*e.z));t.minZ!==void 0&&i<-.05&&(a=Math.min(a,(e.z-t.minZ)/-i));for(let[l,c,h]of t.solid){let u=l-e.x,d=c-e.z,f=u*n+d*i;f>0&&f<a&&Math.abs(u*i-d*n)<h+.2&&(a=f-h)}return a}reset(){this.state=null,this.fast=0,this.queue=!1,this.t=0,this.hold=0,this.freeze=0,this.shake=0,this.dash=0,this.push=Ui(),this.ch.pin=null,this.done={}}get calm(){let t=this.ch.wear;return!!(t?.now&&(t.now.h.kneel||/^(bikini|pareo)$/.test(t.id)))}get busy(){return this.state!==null}end(t=.2){this.state&&(this.state=null,this.ch.pin=null,this.fx.trail(null),this.ch.cur&&this.ch.stop(t),this.D.reset(this.P.yaw),this.D.sp=Math.max(0,this.P.vel.x*Math.sin(this.P.yaw)+this.P.vel.z*Math.cos(this.P.yaw)))}top(t,e,n){let i=Gn,s=e&&this.ahead()<i.dash.room*(this.dash>.3?.8:1);s&&(this.fast=0);let o=e&&!s&&(this.ch.wear?.stride??1)>.93;return this.fast=o&&Math.abs(n)<.6?this.fast+t:e?Math.max(0,this.fast-t*3):0,this.dash=E0(this.dash,this.fast>i.dash.wait?1:0,Math.LN2/(s?i.dash.half*.5:i.dash.half),t),i.run+(i.dash.speed-i.run)*this.dash}turn(t){let{ch:e,P:n,D:i}=this,s=La(t-n.yaw);this.state="turn",this.t=0,this.from=n.yaw,this.by=s,this.v0=Ui(n.vel.x,0,n.vel.z),this.to=t,e.play(s>0?"TurnL":"TurnR",.18),e.pin=null}brake(){let{ch:t,P:e}=this,n=t.phase||0;this.state="brake",this.t=0,this.v0=Ui(e.vel.x,0,e.vel.z),this.len=Gn.brake.sec+Gn.brake.per*this.v0.length(),t.play(n>.52||n<.06?"Brake":"BrakeR",.24)}attack(t){if(this.state==="combo"){this.ch.act[this.ch.cur].time>.1&&(this.queue=!0);return}(this.state==="turn"||this.state==="brake")&&(this.state=null),this.hit((this.state==="guard",0),t)}hit(t,e){let{ch:n,P:i}=this,s=rb[this.calm?"calm":"free"];this.i=t%3,this.state="combo",this.queue=!1,this.done={},this.v0=Ui(i.vel.x,0,i.vel.z).clampLength(0,3),this.t=0;let o=this.near();this.to=o?Math.atan2(o.x-i.pos.x,o.z-i.pos.z):e??i.yaw,n.emote&&n.stop(.1),n.play(s[this.i],.14),this.name=s[this.i]}near(){let t=this.P.pos,e=null,n=Gn.face;for(let i of this.world().targets||[]){let s=Math.hypot(i.x-t.x,i.z-t.z);s<n&&(n=s,e=i)}return e}dodge(){let{ch:t}=this;this.state!=="dodge"&&(t.emote&&t.stop(.1),this.state="dodge",this.t=0,this.queue=!1,this.v0=Ui(),this.name="Dodge",this.to=this.P.yaw,this.fx.trail(null),t.play("Dodge",.18),this.fx.dust(this.P.pos,Ui(),5))}finished(t){return this.state==="brake"?(this.state=null,this.D.reset(this.P.yaw),!1):t==="Dodge"||this.state==="combo"&&ld.test(t)?(this.state="guard",this.hold=Gn.guard,this.ch.play("Guard",.22),this.fx.trail(null),!0):!1}update(t,{go:e,dir:n}){let{ch:i,P:s,D:o,state:a}=this,l=Gn;if(this.shake=E0(this.shake,0,14,t),this.push.set(0,0,0),!a)return!1;this.t+=t;let c=this.t,h=i.act[i.cur];if(!h||a==="turn"&&!/^Turn/.test(i.cur))return this.state=null,i.pin=null,!1;if(a==="turn"){let f=l.turn;if(e&&c<f.brake){let _=La(n-this.to);this.to+=S0(_,-4*t,4*t),this.by+=S0(_,-4*t,4*t)}let g=Math.sign(this.by),x=Math.min(Math.abs(this.by),1.35);s.yaw=La(this.from+g*(x*ad(c,0,f.plant)+(Math.abs(this.by)-x)*ad(c,f.brake*.72,f.sec*.96)));let m=Math.max(0,1-c/f.brake),p=ad(c,f.brake*.9,f.brake+f.go),y=Ui(Math.sin(this.to),0,Math.cos(this.to));return s.vel.copy(this.v0).multiplyScalar(m*m*(3-2*m)).addScaledVector(y,p*3.3),i.pin=c>f.pin[0]&&c<f.pin[1]?g>0?"R":"L":null,c<f.brake&&this.v0.length()*m>.8&&this.fx.skid(i,g>0?"R":"L",this.v0,t),c>f.pin[1]&&!this.kicked&&(this.kicked=!0,this.fx.dust(s.pos,y.clone().negate(),6)),c>=f.sec&&(this.kicked=!1,this.state=null,i.pin=null,o.reset(s.yaw),o.sp=3.3*p,i.phase=g>0?.06:.56,i.speed=o.sp,i.stop(.2)),!0}if(a==="brake"){if(e)return this.end(.16),!1;let f=Math.max(0,1-c/this.len);return s.vel.copy(this.v0).multiplyScalar(f*(2-f)),f>.15&&this.fx.skid(i,i.cur==="Brake"?"L":"R",this.v0,t),this.go(t),!0}if(a==="guard")return this.hold-=t,s.vel.multiplyScalar(Math.pow(.5,t/.05)),e||this.hold<0?(this.end(e?.18:.34),!e):!0;let u=La(this.to-s.yaw);h.time<.16&&(s.yaw=La(s.yaw+u*(1-Math.exp(-16*t)))),s.vel.copy(this.v0).multiplyScalar(Math.pow(.5,c/.07)),this.go(t);let d=l.cut[i.cur]??9;if(h.time>d){if(this.queue&&a==="combo")return this.hit(this.i+1,e?n:void 0),!0;if(e)return this.end(.2),!1}return!0}go(t){let e=this.ch.stride(t),n=this.P;this.push.set(Math.sin(n.yaw)*e,0,Math.cos(n.yaw)*e)}after(t){let{ch:e,fx:n}=this,i=e.cur,s=e.act[i];if(this.state!=="combo"||!s){n.trail(null);return}let o=s.time,a=(Gn.trail[i]||[]).find(l=>o>=l[0]&&o<=l[1]);n.trail(a?this.limb(a[2]):null);for(let[l,c]of(Gn.hit[i]||[]).entries())if(!this.done[l]&&o>=c[0]&&o<=c[1])for(let h of this.world().targets||[]){let[u,d]=this.limb(c[2]),f=[0,.4,.8].map(g=>u.clone().lerp(d,g)).find(g=>h.test(g,.13));if(f){this.done[l]=!0,h.knock(Ui(h.x-this.P.pos.x,0,h.z-this.P.pos.z).normalize(),c[3]),this.freeze=Gn.stop*Math.min(1.3,.7+c[3]*.35),this.shake=.01*c[3],n.burst(f,c[3]),this.onhit?.(i,c[3]);break}}}limb(t){let e=this.ch.bones,n=t[0]==="F",i=t.at(-1),s=Ui(),o=Ui();return n?(e["Toe_"+i].getWorldPosition(s),e["LowerLeg_"+i].getWorldPosition(o).lerp(s,.55)):(e["Middle2_"+i].getWorldPosition(s),e["LowerArm_"+i].getWorldPosition(o).lerp(s,.5)),[s,o]}};var ob={high:[.3,.52],cell:.05,size:[.34,.24],lean:.52,head:1,clear:.1,far:34},Da=()=>new U;function ab(r,t){let e=ob,n=e.cell,i=new Map,s=new Map,o=(y,_)=>y*100003+_,a=Da(),l=Da(),c=Da(),h=Da(),u=Da(),d=[];t.updateMatrixWorld(!0);let f=y=>t.traverse(_=>{if(!_.isMesh||_.isInstancedMesh||!_.castShadow||_.parent!==t)return;let v=_.geometry.attributes.position,b=_.geometry.index,w=b?b.count:v.count;for(let T=0;T<w;T+=3){let[S,M,E]=b?[b.getX(T),b.getX(T+1),b.getX(T+2)]:[T,T+1,T+2];a.fromBufferAttribute(v,S).applyMatrix4(_.matrixWorld),!(Math.abs(a.x)>e.far||Math.abs(a.z)>e.far)&&(l.fromBufferAttribute(v,M).applyMatrix4(_.matrixWorld),c.fromBufferAttribute(v,E).applyMatrix4(_.matrixWorld),y())}}),g=y=>{let _=Math.floor(Math.min(a.x,l.x,c.x)/n),v=Math.floor(Math.max(a.x,l.x,c.x)/n),b=Math.floor(Math.min(a.z,l.z,c.z)/n),w=Math.floor(Math.max(a.z,l.z,c.z)/n),T=(l.x-a.x)*(c.z-a.z)-(c.x-a.x)*(l.z-a.z),S=Math.min(a.y,l.y,c.y),M=Math.max(a.y,l.y,c.y);if(Math.abs(T)<.25*u.copy(l).sub(a).cross(h.copy(c).sub(a)).length()){for(let[E,R]of[[a,l],[l,c],[c,a]]){let L=Math.ceil(Math.hypot(R.x-E.x,R.z-E.z)/n*2)+1;for(let C=0;C<=L;C++)y(Math.floor((E.x+(R.x-E.x)*C/L)/n),Math.floor((E.z+(R.z-E.z)*C/L)/n),S,M)}return}if(!((v-_)*(w-b)>4e4))for(let E=_;E<=v;E++)for(let R=b;R<=w;R++){let L=(E+.5)*n,C=(R+.5)*n,N=((L-a.x)*(c.z-a.z)-(c.x-a.x)*(C-a.z))/T,F=((l.x-a.x)*(C-a.z)-(L-a.x)*(l.z-a.z))/T;if(N>=-.02&&F>=-.02&&N+F<=1.02){let P=a.y+(l.y-a.y)*N+(c.y-a.y)*F;y(E,R,P,P)}}};if(f(()=>{if(h.crossVectors(l.clone().sub(a),u.copy(c).sub(a)).normalize(),h.y<.995)return;let y=(a.y+l.y+c.y)/3,_=r.height((a.x+l.x+c.x)/3,(a.z+l.z+c.z)/3),v=y-_;v<e.high[0]-.1||v>e.high[1]+.1||g((b,w,T)=>{let S=o(b,w),M=i.get(S);(!M||M.y<T)&&i.set(S,{i:b,j:w,y:T})})}),!i.size)return d;let x=new Set;for(let y of i.values())for(let _=-14;_<=14;_+=2)for(let v=-14;v<=14;v+=2)x.add(o(Math.floor((y.i+_)/4),Math.floor((y.j+v)/4)));f(()=>g((y,_,v,b)=>{if(!x.has(o(Math.floor(y/4),Math.floor(_/4))))return;let w=o(y,_);(s.get(w)||s.set(w,[]).get(w)).push([v,b])}));let m=(y,_,v,b)=>{let w=s.get(o(Math.floor(y/n),Math.floor(_/n)));return!!w&&w.some(([T,S])=>S>v&&T<b)},p=new Set;for(let[y,_]of i){if(p.has(y))continue;let v=[_];p.add(y);for(let R=0;R<v.length;R++)for(let[L,C]of[[1,0],[-1,0],[0,1],[0,-1]]){let N=o(v[R].i+L,v[R].j+C),F=i.get(N);F&&!p.has(N)&&Math.abs(F.y-_.y)<.012&&(p.add(N),v.push(F))}let b=v.filter(R=>!m((R.i+.5)*n,(R.j+.5)*n,_.y+.03,_.y+e.head));if(b.length*n*n<e.size[0]*e.size[1])continue;let w=null;for(let R=0;R<90;R+=2){let L=R*Math.PI/180,C=Math.sin(L),N=Math.cos(L),F=9e9,P=-9e9,z=9e9,O=-9e9;for(let $ of b){let it=($.i+.5)*n,At=($.j+.5)*n,Ht=it*N-At*C,Jt=it*C+At*N;F=Math.min(F,Ht),P=Math.max(P,Ht),z=Math.min(z,Jt),O=Math.max(O,Jt)}let W=(P-F+n)*(O-z+n);(!w||W<w.A-1e-6)&&(w={A:W,t:L,w:P-F+n,d:O-z+n,x:(F+P)/2,z:(z+O)/2})}if(b.length*n*n<w.A*.68)continue;let T=Math.cos(w.t),S=Math.sin(w.t),M=w.x*T+w.z*S,E=-w.x*S+w.z*T;for(let R=0;R<4;R++){let L=w.t+R*Math.PI/2,C=R%2?w.d:w.w,N=R%2?w.w:w.d;if(C<e.size[0]||N<e.size[1])continue;let F=Math.sin(L),P=Math.cos(L),z=Math.min(N/2,.21),O=M+F*(N/2-z),W=E+P*(N/2-z),$=_.y-r.height(O,W);if($<e.high[0]||$>e.high[1])continue;let it=(Ut,q)=>{let J=i.get(o(Math.floor((O+P*Ut+F*q)/n),Math.floor((W-F*Ut+P*q)/n)));return J&&Math.abs(J.y-_.y)<.012&&!m(O+P*Ut+F*q,W-F*Ut+P*q,_.y+.03,_.y+e.head)},At=0;for(let Ut of[-.14,-.07,0,.07,.14])for(let q of[-.1,0,.08])it(Ut,q*z/.21)&&At++;if(At<14)continue;let Ht=0,Jt=0;for(let Ut=-.5;Ut<=.5;Ut+=.25)for(let q of[.3,.42,.55]){let J=O+P*Ut*(C-.3)+F*(z+q-.1),xt=W-F*Ut*(C-.3)+P*(z+q-.1),Ot=r.height(J,xt);Jt++,Math.abs(Ot-(_.y-$))<.12&&!m(J,xt,Ot+e.clear,Ot+1.5)&&Ht++}Ht<Jt*.8||d.push({x:O,z:W,yaw:L,h:$,w:C,d:z,y:_.y,loops:N>=e.lean&&C>=.7?["Chair","ChairLean"]:["Chair"],auto:!0})}}return d}function T0(r){let t=r.seats.slice(),e=ab(r,r.group).filter(n=>!t.some(i=>Math.hypot(i.x-n.x,i.z-n.z)<(i.w+n.w)/2+.1));return r.seats.push(...e),e}var A0={fps:40,max:20},C0=()=>new ht,wh=new U,Ua=new Vt,lb=new U,R0=C0(),cd=C0(),Na=class{constructor(t){this.ch=t,this.on=!1}cloth(){let t=this.ch.wear,e=[],n=new Map,i=[],s=new Set,o=t.now?t.now.G:this.ch.model,a=t.now?t.id+"_":"";return o.traverse(l=>{if(!l.isSkinnedMesh||l.name.startsWith("line_")||s.has(l.geometry)||!t.now&&!t.casual.top.includes(l))return;s.add(l.geometry);let c=y=>y&&this.ch.bones[y.name]===y,h=l.skeleton.bones,u=l.geometry.attributes.skinIndex.array,d=l.geometry.attributes.skinWeight.array,f=!1;for(let y=0;y<u.length&&!f;y++)f=d[y]>0&&!c(h[u[y]]);if(!f)return;let g=h.map((y,_)=>c(y)?y.name:(n.has(y)||(n.set(y,e.length),e.push([y,l.skeleton.boneInverses[_]])),n.get(y))),x=l.geometry,m=x.userData.base||x.attributes.position.count,p=x.attributes.skinWeight.normalized?d instanceof Uint8Array?1/255:1/65535:1;i.push({name:a+(t.now?l.name.replace(/^wear_/,""):"Akane_Shirt"),n:m,joints:g,pos:new Float32Array(x.attributes.position.array.slice(0,m*3)),ji:Uint16Array.from(u.subarray(0,m*4)),jw:Float32Array.from(d.subarray(0,m*4),y=>y*p)})}),{X:e,L:i}}start(t){let{ch:e}=this,{X:n,L:i}=this.cloth();this.X=n,this.L=i,this.map=t,this.id=e.wear.id,this.names=Object.keys(e.bones).filter(s=>e.wear.inv[s]),this.morphs=[...new Set(e.morphs.flatMap(s=>Object.keys(s.morphTargetDictionary)))],this.rows=[],this.t=0,this.last=-1,this.on=!0}sample(t){if(!this.on)return!0;if(this.t+=t,this.ch.wear.id!==this.id||this.t>A0.max)return!1;if(this.last>=0&&this.t-this.last<.98/A0.fps)return!0;this.last=this.t;let{ch:e,names:n,X:i,morphs:s}=this,o=n.length,a=new Float32Array(8+o*7+s.length),l=new Int16Array(i.length*12);e.model.updateMatrixWorld(!0),cd.copy(e.model.matrixWorld).invert();let c=(h,u)=>{h.decompose(wh,Ua,lb),a[u]=wh.x,a[u+1]=wh.y,a[u+2]=wh.z,a[u+3]=Ua.x,a[u+4]=Ua.y,a[u+5]=Ua.z,a[u+6]=Ua.w};return a[0]=this.t,c(e.model.matrixWorld,1),n.forEach((h,u)=>c(R0.multiplyMatrices(cd,e.wear.skin(h)),8+u*7)),s.forEach((h,u)=>{for(let d of e.morphs){let f=d.morphTargetDictionary[h];if(f!==void 0){a[8+o*7+u]=d.morphTargetInfluences[f];break}}}),i.forEach(([h,u],d)=>{let f=R0.multiplyMatrices(h.matrixWorld,u).premultiply(cd).elements;for(let g=0;g<3;g++)for(let x=0;x<4;x++)l[d*12+g*4+x]=Math.max(-32767,Math.min(32767,Math.round(f[x*4+g]/(x===3?4:2)*32767)))}),this.rows.push([a,l]),!0}async stop(){this.on=!1;let{rows:t,names:e,morphs:n,X:i,L:s}=this;if(t.length<2)return null;let o=[],a=[],l=0,c=m=>{a.push([l,m.length]),o.push(m),l+=m.byteLength;let p=-m.byteLength&3;p&&(o.push(new Uint8Array(p)),l+=p)},h=new Float32Array(t.length*t[0][0].length),u=new Int16Array(t.length*i.length*12);t.forEach(([m,p],y)=>{h.set(m,y*m.length),u.set(p,y*p.length)}),c(h),c(u);let d=s.map(m=>{let p=a.length;return c(m.pos),c(m.ji),c(m.jw),{name:m.name,n:m.n,joints:m.joints,pos:a[p],ji:a[p+1],jw:a[p+2]}}),f=JSON.stringify({v:1,outfit:this.id,tint:this.ch.wear.tint,map:this.map,lift:this.ch.wear.lift,frames:t.length,bones:e,morphs:n,extra:i.length,rows:a[0],cloths:a[1],cloth:d}),g=new TextEncoder().encode(f);g.length&3&&(g=new TextEncoder().encode(f+" ".repeat(-g.length&3)));let x=new Blob([new Uint32Array([827607873,g.length]),g,...o]);return this.rows=null,typeof CompressionStream>"u"?x:new Response(x.stream().pipeThrough(new CompressionStream("gzip"))).blob()}};var zt=r=>document.querySelector(r),Ni=(r,t,e)=>{let n=document.createElement(r);return t&&(n.className=t),e!==void 0&&(n.innerHTML=e),n},Rr=Xt.clamp,Io=Xt.damp,gd=Xt.smoothstep,cs=new URLSearchParams(location.search),Va=matchMedia("(pointer: coarse)").matches||cs.has("touch"),Nh=matchMedia("(prefers-reduced-motion: reduce)").matches;Va&&document.body.classList.add("touch");var Ga={low:{grass:7e3,fx:130,dpr:1,shadow:0,label:"\u304B\u308B\u3044"},mid:{grass:2e4,fx:240,dpr:1.6,shadow:1024,range:7,label:"\u3075\u3064\u3046"},high:{grass:62e3,fx:420,dpr:2,min:1.5,shadow:2048,range:13,label:"\u304D\u308C\u3044"}},yn={get(r,t){try{return JSON.parse(localStorage.getItem("akane."+r))??t}catch{return t}},set(r,t){try{localStorage.setItem("akane."+r,JSON.stringify(t))}catch{}}},Ue={tier:cs.get("q")||yn.get("tier",Va?"mid":"high"),shojo:+(cs.get("shojo")??yn.get("shojo",.85)),line:yn.get("line",1),sparkle:yn.get("sparkle",!Nh),look:yn.get("look",!0)};Ga[Ue.tier]||(Ue.tier="mid");var Qe;try{Qe=new Fc({canvas:zt("#view"),antialias:!0,powerPreference:"high-performance"})}catch{Qe=null}if(!Qe)throw document.body.classList.add("nogl"),zt("#boot").remove(),new Error("WebGL \u3092\u4F7F\u3048\u306A\u3044\u74B0\u5883\u306E\u305F\u3081\u3001\u9759\u6B62\u753B\u3092\u8868\u793A\u3057\u3066\u3044\u307E\u3059");Qe.shadowMap.type=Ol;Qe.setClearColor("#fdeef2");var qn=new Qs,_e=new We(42,1,.05,600),xd=new vh(Qe),pd=new Mh(Va?30:46),nn=new lr("#fff",2),Ah=new la("#fff","#fff",1.6);qn.add(nn,nn.target,Ah,pd.obj);var ka=new he(new On(1.15,1.15).rotateX(-Math.PI/2),new we({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,uniforms:{k:{value:1}},vertexShader:"varying vec2 v; void main() { v = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec2 v; uniform float k; void main() { gl_FragColor = vec4(.22, .10, .20, .38 * k * pow(max(0.0, 1.0 - length(v)), 1.4)); }"}));ka.renderOrder=2;qn.add(ka);var Mt=null,Q=null,Rh=!1,Lh=1,re=null,He=null,ls=0,Lo=!1,hd=22,ki=new gh(qn),Z={pos:new U,vel:new U,yaw:0,vy:0,air:!1,landT:0},Qn=new Hc,Sh={rest:new U},Fa={wait:.15,from:.2,off:.66,speed:3.4},jt={yaw:0,pitch:.1,dist:3.4,tDist:3.4,tYaw:0,tPitch:.1,h:1.1,free:!1},yd=90,Ir=new li(new Zi(.06,12).rotateX(-Math.PI/2).scale(.82,1,2),new Ke({transparent:!0,opacity:.26,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),yd);Ir.frustumCulled=!1;qn.add(Ir);var cb=0,ud=0;function hb(){let r=new ht().makeScale(0,0,0);for(let t=0;t<yd;t++)Ir.setMatrixAt(t,r);Ir.instanceMatrix.needsUpdate=!0}function ub(){let r=Math.floor(Q.phase*2);if(r===ud||Z.air||Q.cur||Q.speed<.3){ud=r;return}ud=r;let t=r?1:-1,e=Z.pos.x+Math.cos(Z.yaw)*.075*t,n=Z.pos.z-Math.sin(Z.yaw)*.075*t,i=Mt.height(e,n);if(Mt.id==="beach"&&i<.06)return;if(Mt.step==="none"){re.dash>.45&&ki.dust(an.set(e,i,n),Sr.set(-Math.sin(Z.yaw),0,-Math.cos(Z.yaw)),1);return}let s=.12,o=new U(Mt.height(e-s,n)-Mt.height(e+s,n),2*s,Mt.height(e,n-s)-Mt.height(e,n+s)).normalize(),a=new Vt().setFromUnitVectors(new U(0,1,0),o).multiply(new Vt().setFromAxisAngle(new U(0,1,0),Z.yaw));re.dash>.45&&ki.dust(an.set(e,i,n),Sr.set(-Math.sin(Z.yaw),0,-Math.cos(Z.yaw)),2),Ir.setMatrixAt(cb++%yd,new ht().compose(new U(e,i+.012,n),a,new U(1,1,1))),Ir.instanceMatrix.needsUpdate=!0}function fb(r){qn.remove(r.group),r.group.traverse(t=>{t.geometry?.dispose();for(let e of[].concat(t.material||[]))e.map?.dispose(),e.dispose();t.dispose?.()})}async function Do(r,t){if(Rh)return;Rh=!0;let e=_h.find(i=>i.id===r)||_h[0];t||(zt("#fade").classList.add("on"),await db(380)),Mt&&fb(Mt);let n=Ga[Ue.tier];Mt=e.make({grass:n.grass,fx:Nh?n.fx*.3|0:n.fx}),T0(Mt),qn.add(Mt.group),qn.fog=new ta(Mt.fog[0],Mt.fog[1],Mt.fog[2]),Qe.setClearColor(Mt.fog[0]),nn.color.set(Mt.light.sunCol),nn.intensity=Mt.light.sunI,Ah.color.set(Mt.light.skyCol),Ah.groundColor.set(Mt.light.gndCol),Ah.intensity=Mt.light.hemiI,Hn.uSun.value.set(Mt.char.sun),Hn.uAmb.value.set(Mt.char.amb),Hn.uRimCol.value.set(Mt.char.rimCol),Hn.uRimAdd.value=Mt.char.rim,Ir.material.color.set(Mt.step==="snow"?"#7f92cf":"#a9845a"),hb(),Z.pos.set(Mt.spawn[0],0,Mt.spawn[1]),Z.pos.y=Mt.height(Z.pos.x,Z.pos.z),Z.yaw=Mt.spawn[2],Z.vel.set(0,0,0),Z.vy=0,Z.air=!1,Z.prep=0,jt.yaw=jt.tYaw=Z.yaw+(r==="studio"?0:.32),jt.tPitch=jt.pitch=.08,jt.tDist=jt.dist=innerWidth<innerHeight?3.9:3.3,jt.h=1.05,ki.reset(),ki.ground({field:"#e6dcc0",beach:"#f3e2bd",night:"#cbbccd",snow:"#ffffff",studio:"#ffffff"}[Mt.id]),ls=0,Q&&(re&&(re.reset(),He.busy&&Q.stop(0),He.reset(),ld.test(Q.cur||"")&&Q.stop(0),Qn.reset(Z.yaw)),Q.ground=Mt,Q.lookSnap=!0,Ed(),Q.springs.wind.set(...Mt.wind),Q.reset()),document.body.dataset.map=Mt.id,zt("#mapname").innerHTML=`<b>${e.icon}</b>${e.label}`,document.querySelectorAll(".map").forEach(i=>i.setAttribute("aria-pressed",i.dataset.id===Mt.id)),yn.set("map",Mt.id),gb(),zt("#say").classList.remove("on"),Rh=!1,zt("#fade").classList.remove("on"),Sd(Mt.hint),clearTimeout(Do.t),Do.t=setTimeout(()=>Wa(pb[Mt.id],4.2),3300)}var db=r=>new Promise(t=>setTimeout(t,r)),pb={field:`\u98A8\u3001\u6C17\u6301\u3061\u3044\u3044\u306D\u3002
\u5C11\u3057\u3060\u3051\u3001\u3053\u3053\u306B\u3044\u3088\u3046\u3002`,beach:`\u6D77\u306D\u3002\u305A\u3044\u3076\u3093\u5802\u3005\u3068
\u6C34\u304C\u7F6E\u3044\u3066\u3042\u308B\u3002`,night:`\u685C\u3063\u3066\u3001\u591C\u306E\u307B\u3046\u304C
\u9759\u304B\u306B\u898B\u3048\u308B\u306D\u3002`,snow:`\u7A7A\u304C\u5149\u3063\u3066\u308B\u3002
\u2026\u2026\u5BD2\u3044\u3053\u3068\u4EE5\u5916\u306F\u5B8C\u74A7\u3002`,studio:`\u4F55\u3082\u306A\u3044\u90E8\u5C4B\u3063\u3066\u3001\u597D\u304D\u3002
\u8003\u3048\u4E8B\u304C\u6563\u3089\u304B\u3089\u306A\u3044\u3002`},mb={field:[`\u3042\u306E\u98A8\u8ECA\u3001\u4F11\u61A9\u3068\u304B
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
\u4ECA\u306F\u307E\u3060\u6C7A\u3081\u306A\u304F\u3066\u3044\u3044\u306D\u3002`]};function gb(){let r=Ga[Ue.tier];if(Qe.shadowMap.enabled=!!r.shadow,nn.castShadow=!!r.shadow,r.shadow){let t=r.range,e=nn.shadow.camera;e.left=e.bottom=-t,e.right=e.top=t,e.near=1,e.far=60,e.updateProjectionMatrix(),nn.shadow.mapSize.x!==r.shadow&&(nn.shadow.mapSize.set(r.shadow,r.shadow),nn.shadow.map?.dispose(),nn.shadow.map=null),nn.shadow.bias=-6e-4,nn.shadow.normalBias=.02,nn.shadow.radius=3}qn.traverse(t=>{for(let e of[].concat(t.material||[]))e.needsUpdate=!0}),_d()}function _d(){let r=innerWidth,t=innerHeight,e=Ga[Ue.tier],n=Math.min(Math.max(devicePixelRatio||1,e.min||1),e.dpr)*Lh;Qe.setPixelRatio(n),Qe.setSize(r,t,!1),_e.aspect=r/t,_e.fov=r<t?52:40,_e.updateProjectionMatrix(),xd.resize(Math.floor(r*n),Math.floor(t*n),n),Hn.uDpr.value=n,Hn.uPix.value=2*Math.tan(_e.fov*Math.PI/360)/(t*n)}addEventListener("resize",_d);var Fi={},ti={x:0,y:0,id:null},Ch=!1,Wn=!1,Tr=!1,Ar=!1,Cr=!1,Dh={KeyW:"u",ArrowUp:"u",KeyS:"d",ArrowDown:"d",KeyA:"l",ArrowLeft:"l",KeyD:"r",ArrowRight:"r",ShiftLeft:"run",ShiftRight:"run"};addEventListener("keydown",r=>{if(!(r.target.closest("input, textarea, select")||r.metaKey||r.ctrlKey)){if(Dh[r.code]){Fi[Dh[r.code]]=1,r.code.startsWith("Arrow")&&r.preventDefault();return}r.repeat||(r.code==="Space"&&!r.target.closest("button")?(r.repeat||(Wn=!0),Cr=!0,r.preventDefault()):r.code==="KeyJ"?Tr=!0:r.code==="KeyK"?Ar=!0:r.code==="KeyF"?Fh():r.code==="KeyR"?bd(Ls[yb++%Ls.length].id):/^Digit[1-7]$/.test(r.code)?Md(ph[+r.code[5]-1].id):r.code==="KeyE"?P0(1):r.code==="KeyQ"?P0(-1):r.code==="KeyM"?ks("maps"):r.code==="KeyC"?ks("wear"):r.code==="KeyT"?Ha():r.code==="KeyH"?document.body.classList.toggle("hideui"):r.code==="Escape"&&ks(null))}});addEventListener("keyup",r=>{r.code==="Space"&&(Cr=!1),Dh[r.code]&&(Fi[Dh[r.code]]=0)});addEventListener("blur",()=>{for(let r in Fi)Fi[r]=0});var za=zt("#stick"),O0=zt("#nub");za.addEventListener("pointerdown",r=>{ti.id=r.pointerId,za.setPointerCapture(r.pointerId),z0(r)});za.addEventListener("pointermove",r=>{r.pointerId===ti.id&&z0(r)});for(let r of["pointerup","pointercancel"])za.addEventListener(r,t=>{t.pointerId===ti.id&&(ti.id=null,ti.x=ti.y=0,O0.style.transform="")});function z0(r){let t=za.getBoundingClientRect(),e=t.width/2,n=(r.clientX-t.left-e)/e,i=(r.clientY-t.top-e)/e,s=Math.hypot(n,i);s>1&&(n/=s,i/=s),ti.x=n,ti.y=i,O0.style.transform=`translate(${n*e*.62}px, ${i*e*.62}px)`}var Ba=zt("#view"),hs=new Map,Oa=0,Po=null;Ba.addEventListener("pointerdown",r=>{if(hs.set(r.pointerId,[r.clientX,r.clientY]),Ba.setPointerCapture(r.pointerId),Po={x:r.clientX,y:r.clientY,t:performance.now()},hs.size===2){let[t,e]=[...hs.values()];Oa=Math.hypot(t[0]-e[0],t[1]-e[1]),Po=null}ks(null)});Ba.addEventListener("pointermove",r=>{let t=hs.get(r.pointerId);if(!t)return;let e=r.clientX-t[0],n=r.clientY-t[1];if(hs.set(r.pointerId,[r.clientX,r.clientY]),hs.size===2){let[i,s]=[...hs.values()],o=Math.hypot(i[0]-s[0],i[1]-s[1]);Oa&&(jt.tDist=Rr(jt.tDist*Oa/o,.55,11)),Oa=o;return}jt.tYaw-=e*.0062,jt.tPitch=Rr(jt.tPitch+n*.005,-.42,1.25)});for(let r of["pointerup","pointercancel"])Ba.addEventListener(r,t=>{hs.delete(t.pointerId),Oa=0,r==="pointerup"&&Po&&performance.now()-Po.t<260&&Math.hypot(t.clientX-Po.x,t.clientY-Po.y)<8&&xb(t.clientX,t.clientY)});Ba.addEventListener("wheel",r=>{r.preventDefault(),jt.tDist=Rr(jt.tDist*Math.exp(r.deltaY*.0011),.55,11)},{passive:!1});function xb(r,t){if(!Q)return;let e=Z.pos.clone();e.y+=.85;let n=e.distanceTo(_e.position);e.project(_e);let i=(e.x*.5+.5)*innerWidth,s=(-e.y*.5+.5)*innerHeight,o=innerHeight/(n*Math.tan(_e.fov*Math.PI/360))*.5;Math.abs(r-i)<o*.32&&Math.abs(t-s)<o*.95&&Ha()}var Ih=0,I0=0;function Wa(r,t=3){r&&(zt("#say").textContent=r,Ih=t,zt("#say").classList.add("on"),Q?.talk(Math.min(t-.6,r.length*.13)))}function Ha(){let r=mb[Mt.id];Wa(r[I0++%r.length],3.4),!Q.emote&&Q.faceId==="normal"&&(Q.tmpFace=["smile","joy","surprise","smile"][I0%4],Q.applyGoal(),clearTimeout(Ha.t),Ha.t=setTimeout(()=>{Q.emote||(Q.tmpFace=null,Q.applyGoal())},3400))}var vd=()=>Q&&!Z.air&&!(Z.prep>0)&&!re.busy&&(!He.busy||He.state==="sit");function Md(r){if(vd()&&(Lo=!0,ls=0,!(r==="Sit"&&!Q.emote&&Fh()))){if(He.state==="sit"){Q.rise(1.45),Pn();return}Q.cur==="Shift"&&Q.stop(.2),Q.doEmote(r),Pn()}}var yb=0;function bd(r){if(!vd())return;if(Lo=!0,ls=0,He.state==="sit"){Q.rise(1.45);return}Q.doTrick(r),Pn();let t=_b[r];t&&Q.emote===r&&Wa(t,2.6)}function Fh(){return!vd()||He.busy?!1:(Lo=!0,Q.emote&&(Q.stop(.25),Pn()),He.use())}var _b={peace:`\u30D4\u30FC\u30B9\u3002
\u2026\u2026\u4E8C\u672C\u3067\u8DB3\u308A\u308B\u3093\u3060\u3001\u5E73\u548C\u3002`,fox:`\u3053\u3093\u3002
\u2026\u2026\u4ECA\u306E\u306F\u3001\u304D\u3064\u306D\u304C\u8A00\u3063\u305F\u3002`,ok:`\u3044\u3044\u3088\u3002
\u4F55\u306E\u8A71\u304B\u306F\u3001\u3042\u3068\u3067\u805E\u304F\u3002`,heart:`\u5C0F\u3055\u3044\u3051\u3069\u3001
\u4E2D\u8EAB\u306F\u5165\u3063\u3066\u308B\u3002`,count:`\u3044\u3061\u3001\u306B\u3001\u3055\u3093\u2026\u2026
\u7528\u4E8B\u3001\u4E94\u3064\u3082\u3042\u3063\u305F\u3002`,ripple:`\u6307\u306E\u6E96\u5099\u4F53\u64CD\u3002
\u672C\u756A\u306E\u4E88\u5B9A\u306F\u306A\u3044\u3051\u3069\u3002`,snap:`\u3071\u3061\u3093\u3002
\u2026\u2026\u4F55\u3082\u8D77\u304D\u306A\u3044\u306D\u3002`,coin:`\u3053\u308C\u3060\u3051\u306F\u3001
\u5C11\u3057\u81EA\u4FE1\u304C\u3042\u308B\u3002`},vb={field:[`\u7279\u7B49\u5E2D\u306D\u3002
\u98A8\u306E\u901A\u308A\u9053\u3060\u3057\u3002`,`\u3053\u3053\u306B\u6839\u304C\u751F\u3048\u3066\u3082\u3001
\u8349\u539F\u306A\u3089\u81EA\u7136\u3060\u3068\u601D\u3046\u3002`],beach:[`\u6D41\u6728\u3063\u3066\u3001
\u3053\u3053\u307E\u3067\u65C5\u3057\u3066\u304D\u305F\u306E\u306D\u3002`,`\u6CE2\u306E\u89B3\u5BA2\u5E2D\u3002
\u5165\u5834\u306F\u7121\u6599\u3002`],night:[`\u5EA7\u3063\u3066\u898B\u308B\u685C\u306F\u3001
\u5C11\u3057\u3060\u3051\u5049\u305D\u3046\u3002`,`\u304A\u8336\u304C\u6B32\u3057\u3044\u3002
\u3042\u3068\u306F\u5168\u90E8\u305D\u308D\u3063\u3066\u308B\u3002`],snow:[`\u3042\u3063\u305F\u304B\u3044\u3002
\u624B\u304B\u3089\u5148\u306B\u5E30\u3063\u3066\u304D\u305F\u3002`,`\u706B\u3063\u3066\u3001\u898B\u3066\u308B\u3068
\u8003\u3048\u4E8B\u304C\u6EB6\u3051\u308B\u306D\u3002`],studio:[`\u3053\u306E\u6905\u5B50\u3001
\u7121\u53E3\u3067\u3044\u3044\u611F\u3058\u3002`,`\u5EA7\u3063\u305F\u3060\u3051\u306A\u306E\u306B\u3001
\u8003\u3048\u4E8B\u304C\u9032\u3080\u3002`]};function P0(r){let t=Ds.findIndex(e=>e.id===Q.faceId);wd(Ds[(t+r+Ds.length)%Ds.length].id)}var B0={field:["sundress","sport","hoodie"],beach:["bikini","pareo","sundress"],night:["yukata","dress"],snow:["coat","knit"],studio:["office","cafe"]},Mb={casual:`\u3084\u3063\u3071\u308A\u3053\u308C\u306D\u3002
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
\u4ECA\u3001\u670D\u304C\u305D\u3046\u8A00\u3063\u305F\u3002`},L0=0;async function Uh(r,t,e){if(!Q)return;let n=++L0,i=document.querySelector(`.fit[data-id="${r}"]`);i?.classList.add("busy");try{if(!await Q.wear.set(r,t??yn.get("tint."+r,null)))return;yn.set("wear",Q.wear.id),Q.wear.tint&&yn.set("tint."+Q.wear.id,Q.wear.tint),Ed(),re.state==="combo"&&re.end(.2),/^(Sit|Seiza)$/.test(Q.cur)&&Q.cur!==Q.sitting()&&Q.play(Q.sitting(),.5),e||Wa(Mb[Q.wear.id],3)}catch(s){console.error(s),n===L0&&Sd("\u670D\u3092\u8AAD\u307F\u3053\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u901A\u4FE1\u74B0\u5883\u3092\u78BA\u8A8D\u3057\u3066\u3001\u3082\u3046\u4E00\u5EA6\u9078\u3093\u3067\u304F\u3060\u3055\u3044")}finally{i?.classList.remove("busy"),Pn()}}function wd(r){Q.setFace(r),Pn()}function Pn(){document.querySelectorAll(".emo").forEach(r=>r.setAttribute("aria-pressed",r.dataset.id===Q.emote)),document.querySelectorAll(".fac").forEach(r=>r.setAttribute("aria-pressed",r.dataset.id===Q.faceId)),bb()}function bb(){let r=Q?.wear;if(!r?.list)return;document.querySelectorAll(".fit").forEach(n=>{n.setAttribute("aria-pressed",n.dataset.id===r.id),n.classList.toggle("pick",!!B0[Mt?.id]?.includes(n.dataset.id))});let t=Object.entries(r.list.find(n=>n.id===r.id).tints),e=zt("#tints");e.textContent="",e.hidden=zt("#tinth").hidden=t.length<2;for(let[n]of t){let i=Ni("button","tier",n);i.setAttribute("aria-pressed",n===r.tint),i.onclick=()=>Uh(r.id,n,!0),e.append(i)}}var D0;function Sd(r){let t=zt("#toast");t.textContent=r,t.classList.add("on"),clearTimeout(D0),D0=setTimeout(()=>t.classList.remove("on"),3600)}function ks(r){document.querySelectorAll(".sheet").forEach(t=>t.classList.toggle("on",t.id===r&&!t.classList.contains("on"))),document.querySelectorAll("[data-sheet]").forEach(t=>t.setAttribute("aria-expanded",zt("#"+t.dataset.sheet).classList.contains("on"))),r==="wear"&&H0()}var U0=!1;async function H0(){let r=navigator.connection;if(U0||!Q?.wear.list||r?.saveData||/2g|3g/.test(r?.effectiveType||""))return;U0=!0;let t=B0[Mt?.id]||[],e=Q.wear.list.map(n=>n.id).sort((n,i)=>t.includes(i)-t.includes(n));await Q.wear.file("body.bin").catch(()=>{});for(let n of e)await Q.wear.warm(n).catch(()=>{})}var gi={n:0,t:0,cpu:0,last:0};function wb(r,t){if(gi.n++,gi.t+=r,gi.cpu+=t,gi.t<1e3)return;let e=gi.n/gi.t*1e3,n=gi.cpu/gi.n;if(gi.n=gi.t=gi.cpu=0,!zt("#conf").classList.contains("on"))return;let i=Qe.domElement;zt("#perf").textContent=`1 \u79D2\u306B ${e.toFixed(0)} \u30B3\u30DE \uFF0F 1 \u30B3\u30DE\u306E\u8A08\u7B97 ${n.toFixed(1)} \u30DF\u30EA\u79D2\uFF08\u5E03 ${(Q.wear.cost||0).toFixed(1)}\u30FB\u9AEA ${(Q.locks.cost||0).toFixed(1)}\uFF09\uFF0F ${i.width}\xD7${i.height}`}function Sb(){for(let n of _h){let i=Ni("button","map",`<i>${n.icon}</i><span>${n.label}</span>`);i.dataset.id=n.id,i.onclick=()=>{ks(null),Do(n.id)},zt("#maps .grid").append(i)}for(let n of ph){let i=Ni("button","emo",`<i>${n.icon}</i><span>${n.label}</span>`);i.dataset.id=n.id,i.onclick=()=>Md(n.id),zt("#acts .grid").append(i)}for(let n of Ls){let i=Ni("button","emo",`<i>${n.icon}</i><span>${n.label}</span>`);i.dataset.id=n.id,i.onclick=()=>bd(n.id),zt("#acts .hands").append(i)}for(let n of Ds){let i=Ni("button","fac",`<i>${n.icon}</i><span>${n.label}</span>`);i.dataset.id=n.id,i.onclick=()=>wd(n.id),zt("#acts .faces").append(i)}document.querySelectorAll("[data-sheet]").forEach(n=>{n.onclick=()=>ks(n.dataset.sheet)}),document.querySelectorAll(".sheet .x").forEach(n=>{n.onclick=()=>ks(null)}),zt("#jump").onpointerdown=n=>{n.preventDefault(),Wn=Cr=!0},addEventListener("pointerup",()=>{Cr=!1}),addEventListener("pointercancel",()=>{Cr=!1}),zt("#run").onclick=()=>{Ch=!Ch,zt("#run").setAttribute("aria-pressed",Ch)},zt("#hit").onpointerdown=n=>{n.preventDefault(),Tr=!0},zt("#dodge").onpointerdown=n=>{n.preventDefault(),Ar=!0},zt("#sit").onclick=()=>{He.state==="sit"?Q.rise(1.45):Fh()},zt("#photo").onclick=Eb,zt("#rec").onclick=zt("#recdot").onclick=V0,zt("#talk").onclick=()=>{Lo=!0,Ha()};let r=(n,i,s)=>{let o=zt(n);o.value=Ue[i],o.oninput=()=>{Ue[i]=+o.value,yn.set(i,Ue[i]),s?.()},s?.()};r("#shojo","shojo"),r("#line","line"),zt("#sparkle").checked=Ue.sparkle,zt("#sparkle").onchange=n=>{Ue.sparkle=n.target.checked,yn.set("sparkle",Ue.sparkle)};for(let[n,i]of Object.entries(Ga)){let s=Ni("button","tier",i.label);s.setAttribute("aria-pressed",Ue.tier===n),s.onclick=()=>{Ue.tier=n,yn.set("tier",n),Lh=1,document.querySelectorAll(".tier").forEach(o=>o.setAttribute("aria-pressed",o===s)),Do(Mt.id)},zt("#tiers").append(s)}Q.wear.index().then(n=>{for(let i of n){let s=Ni("button","fit",`<span class="pic"><img alt="" loading="lazy" src="model/wear/${i.id}.webp?v=44477c39"></span><span>${i.label}</span>`);s.dataset.id=i.id,s.onclick=()=>Uh(i.id),zt("#wear .grid").append(s)}Pn()}).catch(n=>{console.error(n),zt("#wear .grid").textContent="\u670D\u306E\u4E00\u89A7\u3092\u8AAD\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u901A\u4FE1\u74B0\u5883\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002"});let t={hair:["\u9AEA",/Hair/],body:["\u4F53\u3068\u670D",/(?!)/],acc:["\u30A4\u30E4\u30EA\u30F3\u30B0",/Earring/],face:["\u982D\u3068\u76EE\u9F3B",/Head|Ears|Eye|Lash|Brow/]};for(let[n,[i,s]]of Object.entries(t))e(i,!0,o=>{if(n==="body")return Q.wear.show(o);Q.model.traverse(a=>{a.isMesh&&s.test(a.name+"|"+(a.parent?.name||""))&&!(n==="body"&&/Hair|Head/.test(a.name))&&(a.visible=o)})});e("\u30AB\u30E1\u30E9\u76EE\u7DDA",Ue.look,n=>{Ue.look=n,yn.set("look",n)}),e("\u8F2A\u90ED\u7DDA",!0,n=>{Q.lineOff=!n,Q.outlines.forEach(i=>{i.layers.set(n?0:5)})}),e("\u9AA8\u683C",!1,n=>{Q.skelHelper.visible=n});function e(n,i,s){let o=Ni("label","chk",`<input type="checkbox" ${i?"checked":""}><span>${n}</span>`);o.firstChild.onchange=a=>s(a.target.checked),zt("#parts").append(o)}for(let[n,i]of[["\u6B63\u9762",0],["\u659C\u3081",45],["\u6A2A",90],["\u659C\u3081\u5F8C\u308D",135],["\u5F8C\u308D",180]]){let s=Ni("button","tier",n);s.onclick=()=>{jt.tYaw=Z.yaw+i*Math.PI/180,jt.tPitch=.02},zt("#angles").append(s)}for(let[n,i]of[["\u9854",.78],["\u4E0A\u534A\u8EAB",1.5],["\u5168\u8EAB",3.2]]){let s=Ni("button","tier",n);s.onclick=()=>{jt.tDist=i,jt.tPitch=.02},zt("#angles").append(s)}}function Eb(){Td(0,!0),Qe.domElement.toBlob(r=>{if(!r)return;let t=document.createElement("a");t.href=URL.createObjectURL(r),t.download=`akane_${Mt.id}.png`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),4e3)},"image/png"),zt("#flash").classList.remove("on"),zt("#flash").offsetWidth,zt("#flash").classList.add("on")}var Fs=null;async function V0(){if(!Fs?.on){Fs=new Na(Q),Fs.start(Mt.id),zt("#recdot").classList.add("on"),ks(null);return}let r=Fs.id;Fs.on=!1,zt("#recdot").classList.remove("on");let t=await Fs.stop();if(!t)return;let e=document.createElement("a");e.href=URL.createObjectURL(t),e.download=`akane_${r}.akt`,e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),4e3),Sd("Blender \u306E\u300C\u3042\u304B\u306D\u300D\u30BF\u30D6\u3067\u8AAD\u307F\u3053\u3081\u307E\u3059")}function Ed(){Q.root.position.copy(Z.pos),Q.root.position.y+=Q.wear.lift,Q.root.rotation.y=Z.yaw,Q.root.updateMatrixWorld(!0)}function Tb(r){let t=(Fi.r||0)-(Fi.l||0)+ti.x,e=(Fi.u||0)-(Fi.d||0)-ti.y,n=Math.min(1,Math.hypot(t,e)),i={go:n>.12,jump:Wn,auto:null};i.go||Wn||Tr||Ar?(Lo=!0,ls=0):ls+=r;let s=He.update(r,i),o=i.auto,a=Q.seated(),l=!Z.air&&!(Z.prep>0);a&&!s&&(i.go||Wn)&&(Q.rise(1.35),Wn=!1);let c=(i.go||!!o)&&!a&&!s,h=!o&&(Fi.run||Ch),u=Math.atan2(t,e),d=o?o.dir:jt.yaw+Math.PI-u;(s||a)&&(Tr=Ar=!1),s&&(Wn=!1),c&&(Q.emote||Q.cur==="Shift")&&(Q.stop(.18),Pn()),Tr&&l&&(re.attack(c?d:void 0),Pn()),Ar&&l&&(re.dodge(),Pn()),Tr=Ar=!1,Wn&&re.busy&&re.state!=="turn"&&re.end(.1);let f=!s&&l&&re.update(r,{go:c,dir:d});(!l||s)&&(re.state=null);let g=Math.hypot(Z.vel.x,Z.vel.z),x=c?Math.atan2(Math.sin(d-Z.yaw),Math.cos(d-Z.yaw)):0,m=re.top(r,c&&h&&!f&&!Z.air,x);if(!f&&!s&&l&&!Q.cur&&(c&&g>Gn.turn.min&&Math.abs(x)>Gn.turn.angle?(re.turn(d),f=re.update(r,{go:c,dir:d})):!c&&g>Gn.brake.min&&(re.brake(),f=re.update(r,{go:c,dir:d}))),f)re.fast*=Math.pow(.5,r/.4),Wn&&(Wn=!1);else if(!s){let M=o?o.top:h?m:1.42,E=c?(Z.prep>0&&!h?.35:1)*M*Q.feet.pace*(ti.id!==null&&!o?gd(n,.1,.85):1):0;Qn.yaw!==Z.yaw&&Qn.reset(Z.yaw),Qn.update(r,c?d:null,E,Z.vel,Z.air),Z.yaw=Qn.yaw}let p=Z.pos.x+Z.vel.x*r+(f?re.push.x:0),y=Z.pos.z+Z.vel.z*r+(f?re.push.z:0);if(!s)for(let[M,E,R]of Mt.solid){let L=p-M,C=y-E,N=R+.2,F=L*L+C*C;if(F<N*N){let P=Math.sqrt(F)||.001;p=M+L/P*N,y=E+C/P*N}}let _=Math.hypot(p,y);_>Mt.bound&&(p*=Mt.bound/_,y*=Mt.bound/_),Mt.minZ!==void 0&&(y=Math.max(y,Mt.minZ));let v=r>0?Math.hypot(p-Z.pos.x,y-Z.pos.z)/r:0;Z.pos.x=p,Z.pos.z=y;let b=Mt.height(p,y);if(Wn&&!Z.air&&!(Z.prep>0)){let M=Math.hypot(Z.vel.x,Z.vel.z),E=M>2.2&&!re.calm,R=Q.phase;Z.prep=M>1.8?.1:.3,Q.emote&&Q.stop(.1),Z.leap=E?R>.35&&R<.86?"Leap":"LeapR":null,E?Q.play(Z.leap,.16):(Q.play("Jump",M>1.8?.2:.15),Q.act.Jump.time=.3-Z.prep),Pn()}if(Wn=!1,Z.prep>0&&!Z.deep&&Cr&&Q.act.JumpDeep&&!Z.leap&&Q.cur==="Jump"&&!re.calm&&.3-Z.prep>=Fa.wait&&Math.hypot(Z.vel.x,Z.vel.z)<1&&(Z.deep=!0,Q.play("JumpDeep",.14),Q.act.JumpDeep.time=Fa.from,Z.prep=Fa.off-Fa.from),Z.prep>0&&(Z.prep-=r,Z.prep<=0&&(Z.air=!0,Z.vy=Z.deep?Fa.speed:2.9,Z.deep=!1,Z.late=-Z.prep,Z.leap&&ki.dust(Z.pos,an.copy(Z.vel).multiplyScalar(-.15),4))),Z.air){let M=Z.late??r;Z.late=null,Z.vy-=9.8*M,Z.pos.y+=(Z.vy+4.9*M)*M,Z.vy<0&&Z.pos.y<=b&&(Q.kick={v:new U(0,Z.vy,0),t:Math.max(0,r-(b-Z.pos.y)/-Z.vy)},Z.pos.y=b,Z.air=!1,Math.hypot(Z.vel.x,Z.vel.z)<1.6?Q.play("Land",.16):(Q.stop(.17),Q.phase=Z.leap==="LeapR"?.5:0,Z.leap&&ki.dust(Z.pos,an.copy(Z.vel).multiplyScalar(.12),4)))}else Z.pos.y=b;!Z.air&&Q.cur==="Land"&&Math.hypot(Z.vel.x,Z.vel.z)>.8&&Q.stop(.24);let w=Math.max(0,Z.pos.y-b),T=!f&&!s;Object.assign(Sh,{moving:c||f&&re.state!=="guard",air:Z.air,fall:Z.air?(Z.vy+Math.sqrt(Z.vy*Z.vy+19.6*w))/9.8:0,vel:Math.hypot(Z.vel.x,Z.vel.z),acc:Z.air||!T?0:Qn.ac,spin:T?Qn.spin:0,err:T?Qn.err:0}),Sh.rest.set(Math.sin(Z.yaw),0,Math.cos(Z.yaw)).multiplyScalar(Z.air||!T?0:Qn.rest||0),He.state==="align"&&Sh.rest.set(He.left.x,0,He.left.z),Q.go=Sh,Q.vigor=re.busy?1:Rr((Math.hypot(Z.vel.x,Z.vel.z)-1.9)/1.2,0,1)*.8;let S=Math.hypot(Z.vel.x,Z.vel.z);s||Q.setSpeed(Io(Q.speed||0,Math.min(v,S),v<S*.6?7:18,r)),(Z.air||c)&&(ls=0),Lo&&ls>hd&&!Q.cur&&(Q.play("Shift",.5),hd=ls+12+12*Math.random()),ls<1&&(hd=20)}var Sr=new U,an=new U;function Ab(r){if(Math.hypot(Z.vel.x,Z.vel.z)>.4&&!hs.size){let o=Z.yaw+Math.PI-jt.tYaw;o=Math.atan2(Math.sin(o),Math.cos(o)),Math.abs(o)<2.2&&(jt.tYaw+=o*Math.min(1,r*.55))}jt.fast=Io(jt.fast||0,re.dash,5,r);let e=(_e.aspect<1?52:40)+7*jt.fast;Math.abs(e-_e.fov)>.01&&(_e.fov=e,_e.updateProjectionMatrix(),Hn.uPix.value=2*Math.tan(_e.fov*Math.PI/360)/Qe.domElement.height),jt.yaw=Io(jt.yaw,jt.tYaw,14,r),jt.pitch=Io(jt.pitch,jt.tPitch,14,r),jt.dist=Io(jt.dist,jt.tDist,9,r);let n=Q.emote==="Sit"?He.state==="sit"?.3:He.busy?0:.52:0;jt.h=Io(jt.h,Xt.lerp(1.49,_e.aspect<1?.92:1,gd(jt.dist,.7,3.2))-n,7,r),Sr.set(Z.pos.x,Z.pos.y+jt.h,Z.pos.z);let i=Math.cos(jt.pitch);_e.position.set(Sr.x+Math.sin(jt.yaw)*i*jt.dist,Sr.y+Math.sin(jt.pitch)*jt.dist,Sr.z+Math.cos(jt.yaw)*i*jt.dist);let s=Mt.height(_e.position.x,_e.position.z)+.22;_e.position.y<s&&(_e.position.y=s),re.shake>1e-4&&!Nh&&(_e.position.x+=Math.sin(Er*91)*re.shake,_e.position.y+=Math.sin(Er*113+1)*re.shake),_e.lookAt(Sr),_e.updateMatrixWorld()}var md=new U,N0=new U,Eh=new U,F0=new U,Er=0;function Td(r,t){re.freeze>0&&!t&&(re.freeze-=r,r*=.06),Er+=r,t||Tb(r),Ed(),Ab(r),Eh.set(Math.sin(jt.yaw),0,Math.cos(jt.yaw)),md.set(Eh.z,0,-Eh.x),N0.set(0,1,0),F0.copy(md).multiplyScalar(.22).addScaledVector(N0,.6).addScaledVector(Eh,.78),Hn.uLight.value.copy(F0).multiplyScalar(Mt.night>.9?.9:.72).addScaledVector(an.copy(Mt.sunDir).normalize(),Mt.night>.9?.1:.28).normalize(),Hn.uShojo.value=Ue.shojo,Hn.uLine.value=Ue.line,Q.lookTarget=Ue.look&&!(Z.air||Q.speed>2.4||re.state==="guard")?_e.position:null,Q.gaze.target=_e.position,Q.gaze.on=Ue.look,Q.gaze.dark=Mt.night?1:0,r>0&&(Q.update(r),re.after(r),Fs?.on&&!Fs.sample(r)&&V0()),ub(),ki.update(r,Qe.domElement.height),Cb(),Mt.uT.value=Er,Mt.uP.value.copy(Z.pos),Mt.uPx.value=Qe.domElement.height/900;for(let n of Mt.tick)n(Er);nn.target.position.copy(Z.pos),nn.position.copy(Z.pos).addScaledVector(an.copy(Mt.sunDir).normalize(),28);let e=Mt.height(Z.pos.x,Z.pos.z);ka.position.set(Z.pos.x,e,Z.pos.z).addScaledVector(Q.feet.n,.02),ka.quaternion.setFromUnitVectors(an.set(0,1,0),Q.feet.n),ka.material.uniforms.k.value=(nn.castShadow?.75:1.25)*(1-gd(Z.pos.y-e,0,.9)*.6),pd.obj.position.copy(Z.pos),pd.update(Nh?Er*.2:Er,Ue.sparkle?Ue.shojo*(Mt.night?1:.8):0,Qe.domElement.height/900),xd.render(qn,_e,Ue.shojo,Mt.night),Ib(r)}var k0,Rb=0;function Cb(){let r=!He.busy&&!Q.emote&&!Z.air&&!re.busy?He.near():null,t=r?"sit":He.state==="sit"&&Q.cur!=="ChairDown"?"up":"";if(t===k0)return;k0=t;let e=zt("#sit");e.classList.toggle("on",!!t),t&&(e.innerHTML=Va?t==="sit"?"\u3053\u3053\u306B\u5EA7\u308B":"\u7ACB\u3064":t==="sit"?"<kbd>F</kbd>\u3053\u3053\u306B\u5EA7\u308B":"\u7ACB\u3064")}function Ib(r){if(Ih>0&&(Ih-=r,Ih<=0&&zt("#say").classList.remove("on")),!zt("#say").classList.contains("on"))return;Q.bones.Head.getWorldPosition(an),an.y+=.1,an.addScaledVector(md,.17),an.project(_e);let t=zt("#say"),e=t.offsetWidth,n=t.offsetHeight,i=(an.x*.5+.5)*innerWidth,s=Rr(i,10,innerWidth-e-10),o=(-an.y*.5+.5)*innerHeight;i>s&&(Q.bones.Head.getWorldPosition(an),an.y+=.27,an.project(_e),o+=Math.min(0,(-an.y*.5+.5)*innerHeight-o)*Rr((i-s)/24,0,1)),o=Rr(o-n,64,innerHeight-n-90),t.style.transform=`translate(${s}px, ${o}px)`}var Ph=0,Th=0,fd=0,dd=0;function G0(r){requestAnimationFrame(G0);let t=Math.min(.05,(r-Ph)/1e3||0),e=r-Ph;if(Ph=r,Rh||document.hidden)return;let n=performance.now();if(Td(t),e<400&&wb(e,performance.now()-n),e<400&&(Th+=e,fd++),Th>2400&&!cs.has("q")){let i=Th/fd;Th=fd=0,i>27&&++dd>=2?(dd=0,Lh>.62?(Lh*=.84,_d()):Mt.grass&&Mt.grass.geometry.instanceCount>4e3?Mt.grass.geometry.instanceCount=Mt.grass.geometry.instanceCount*.6|0:nn.castShadow&&(nn.castShadow=!1,Qe.shadowMap.enabled=!1,qn.traverse(s=>{for(let o of[].concat(s.material||[]))o.needsUpdate=!0}))):i<=27&&(dd=0)}}fetch("version.json",{cache:"no-store"}).then(r=>r.json()).then(({mark:r})=>{if(!r||r==="44477c39"||sessionStorage.getItem("akane.mark")===r)return;sessionStorage.setItem("akane.mark",r);let t=new URL(location.href);t.searchParams.set("v",r),location.replace(t)}).catch(()=>{});zt("#ver").textContent="\u7248 3.5.0\uFF0844477c39\uFF09";(async()=>{try{Q=await _0("model/",t=>{zt("#bar").style.width=Math.min(100,t*100)+"%"}),qn.add(Q.root,Q.skelHelper),Q.onEmoteEnd=Pn,re=new bh({ch:Q,P:Z,D:Qn,fx:ki,world:()=>Mt}),He=new vo({ch:Q,P:Z,D:Qn,world:()=>Mt}),Q.finished=t=>re.finished(t),Q.fingers.onsnap=t=>ki.spark(t),He.onsit=()=>{Pn();let t=vb[Mt.id];setTimeout(()=>{He.state==="sit"&&Wa(t[Rb++%t.length],3.4)},1900)},Sb();let r=cs.get("wear")||yn.get("wear","casual");if(r!=="casual"&&await Uh(r,cs.get("tint")??void 0,!0),await Do(cs.get("map")||yn.get("map","field"),!0),Pn(),Qe.compile(qn,_e),window.__akane={TRICKS:Ls,Recorder:Na,key:Fi,stick:ti,ch:Q,C:jt,P:Z,D:Qn,S:Ue,act:re,seats:He,fx:ki,go:Do,emote:Md,trick:bd,sitHere:Fh,hit:()=>{Tr=!0},dodge:()=>{Ar=!0},jump:(t=!1)=>{Wn=!0,Cr=t},setFace:wd,dress:Uh,frame:Td,scene:qn,cam:_e,renderer:Qe,post:xd,get W(){return Mt}},zt("#boot").classList.add("done"),setTimeout(()=>zt("#boot").remove(),700),document.body.classList.add("ready"),!Va&&!cs.has("manual")&&setTimeout(H0,12e3),cs.has("manual"))return;requestAnimationFrame(t=>{Ph=t,G0(t)})}catch(r){console.error(r),zt("#bootmsg").textContent="\u8AAD\u307F\u8FBC\u307F\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002\u901A\u4FE1\u74B0\u5883\u3092\u78BA\u8A8D\u3057\u3066\u3001\u30DA\u30FC\u30B8\u3092\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044\u3002"}})();
