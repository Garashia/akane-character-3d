var Xf=0,uh=1,qf=2;var fh=1,qa=2,oi=3,vn=0,Ot=1,Ct=2,Ci=0,vi=1,Ji=2,dh=3,ph=4,Yf=5,Xi=100,Kf=101,Zf=102,Jf=103,$f=104,jf=200,Qf=201,ed=202,td=203,Ta=204,Aa=205,nd=206,id=207,sd=208,rd=209,od=210,ad=211,cd=212,ld=213,hd=214,Ya=0,Ka=1,Za=2,gs=3,Ja=4,$a=5,ja=6,Qa=7,mh=0,ud=1,fd=2,Ii=0,dd=1,pd=2,md=3,gd=4,xd=5,_d=6,yd=7,ih="attached",vd="detached",gh=300,Ds=301,Us=302,ec=303,tc=304,Ro=306,ln=1e3,Jn=1001,fr=1002,Gt=1003,nc=1004;var Ns=1005;var Nt=1006,Tr=1007;var Xn=1008;var qn=1009,xh=1010,_h=1011,Ar=1012,ic=1013,$i=1014,Dn=1015,Yn=1016,sc=1017,rc=1018,Rr=1020,yh=35902,vh=35899,Mh=1021,bh=1022,Sn=1023,dr=1026,Cr=1027,Ir=1028,oc=1029,Sh=1030,ac=1031;var cc=1033,Co=33776,Io=33777,Po=33778,Lo=33779,lc=35840,hc=35841,uc=35842,fc=35843,dc=36196,pc=37492,mc=37496,gc=37808,xc=37809,_c=37810,yc=37811,vc=37812,Mc=37813,bc=37814,Sc=37815,Ec=37816,wc=37817,Tc=37818,Ac=37819,Rc=37820,Cc=37821,Ic=36492,Pc=36494,Lc=36495,Dc=36283,Uc=36284,Nc=36285,Fc=36286,Oc=2200,Md=2201,bd=2202,xs=2300,_s=2301,hr=2302,ps=2400,ms=2401,so=2402,Bc=2500,Sd=2501,Eh=0,Do=1,Pr=2,Ed=3200,wd=3201;var zc=0,Td=1,En="",Tt="srgb",Wt="srgb-linear",ro="linear",dt="srgb";var ds=7680;var sh=519,Ad=512,Rd=513,Cd=514,wh=515,Id=516,Pd=517,Ld=518,Dd=519,Ra=35044;var Th="300 es",Vn=2e3,oo=2001;var jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lf=1234567,no=Math.PI/180,ys=180/Math.PI;function Gn(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kt[r&255]+Kt[r>>8&255]+Kt[r>>16&255]+Kt[r>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]).toLowerCase()}function je(r,e,t){return Math.max(e,Math.min(t,r))}function Ah(r,e){return(r%e+e)%e}function im(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function sm(r,e,t){return r!==e?(t-r)/(e-r):0}function io(r,e,t){return(1-t)*r+t*e}function rm(r,e,t,n){return io(r,e,1-Math.exp(-t*n))}function om(r,e=1){return e-Math.abs(Ah(r,e*2)-e)}function am(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function cm(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function lm(r,e){return r+Math.floor(Math.random()*(e-r+1))}function hm(r,e){return r+Math.random()*(e-r)}function um(r){return r*(.5-Math.random())}function fm(r){r!==void 0&&(lf=r);let e=lf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function dm(r){return r*no}function pm(r){return r*ys}function mm(r){return(r&r-1)===0&&r!==0}function gm(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function xm(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function _m(r,e,t,n,i){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),h=o((e+n)/2),u=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":r.set(a*h,c*u,c*f,a*l);break;case"YZY":r.set(c*f,a*h,c*u,a*l);break;case"ZXZ":r.set(c*u,c*f,a*h,a*l);break;case"XZX":r.set(a*h,c*g,c*d,a*l);break;case"YXY":r.set(c*d,a*h,c*g,a*l);break;case"ZYZ":r.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Hn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ft(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var xt={DEG2RAD:no,RAD2DEG:ys,generateUUID:Gn,clamp:je,euclideanModulo:Ah,mapLinear:im,inverseLerp:sm,lerp:io,damp:rm,pingpong:om,smoothstep:am,smootherstep:cm,randInt:lm,randFloat:hm,randFloatSpread:um,seededRandom:fm,degToRad:dm,radToDeg:pm,isPowerOfTwo:mm,ceilPowerOfTwo:gm,floorPowerOfTwo:xm,setQuaternionFromProperEuler:_m,normalize:ft,denormalize:Hn},ze=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},st=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=s[o+0],d=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*x,v=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let M=Math.sqrt(_),b=Math.atan2(M,p*v);m=Math.sin(m*b)/M,a=Math.sin(a*b)/M}let y=a*v;if(c=c*m+f*y,l=l*m+d*y,h=h*m+g*y,u=u*m+x*y,m===1-a){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(s/2),f=c(n/2),d=c(i/2),g=c(s/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(s+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-s*c,this._y=i*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-s*i),u=2*(s*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-s*u,this.z=i+c*u+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-s*a,this.y=s*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Cl.copy(this).projectOnVector(e),this.sub(Cl)}reflect(e){return this.sub(Cl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cl=new D,hf=new st,qe=class r{constructor(e,t,n,i,s,o,a,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,c,l)}set(e,t,n,i,s,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=i[0],m=i[3],p=i[6],v=i[1],_=i[4],y=i[7],M=i[2],b=i[5],T=i[8];return s[0]=o*x+a*v+c*M,s[3]=o*m+a*_+c*b,s[6]=o*p+a*y+c*T,s[1]=l*x+h*v+u*M,s[4]=l*m+h*_+u*b,s[7]=l*p+h*y+u*T,s[2]=f*x+d*v+g*M,s[5]=f*m+d*_+g*b,s[8]=f*p+d*y+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*s*h+n*a*c+i*s*l-i*o*c}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*s,d=l*s-o*c,g=t*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(i*l-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=f*x,e[4]=(h*t-i*c)*x,e[5]=(i*s-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Il.makeScale(e,t)),this}rotate(e){return this.premultiply(Il.makeRotation(-e)),this}translate(e,t){return this.premultiply(Il.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Il=new qe;function Rh(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function pr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Ud(){let r=pr("canvas");return r.style.display="block",r}var uf={};function mr(r){r in uf||(uf[r]=!0,console.warn(r))}function Nd(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var ff=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),df=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ym(){let r={enabled:!0,workingColorSpace:Wt,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===dt&&(i.r=yi(i.r),i.g=yi(i.g),i.b=yi(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dt&&(i.r=ur(i.r),i.g=ur(i.g),i.b=ur(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===En?ro:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return mr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return mr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Wt]:{primaries:e,whitePoint:n,transfer:ro,toXYZ:ff,fromXYZ:df,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:ff,fromXYZ:df,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}}),r}var tt=ym();function yi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ur(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Js,Ca=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Js===void 0&&(Js=pr("canvas")),Js.width=e.width,Js.height=e.height;let i=Js.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Js}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=pr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=yi(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(yi(t[n]/255)*255):t[n]=yi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},vm=0,gr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Gn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Pl(i[o].image)):s.push(Pl(i[o]))}else s=Pl(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Pl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ca.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Mm=0,Ll=new D,Ft=class r extends jn{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=Jn,i=Jn,s=Nt,o=Xn,a=Sn,c=qn,l=r.DEFAULT_ANISOTROPY,h=En){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Gn(),this.name="",this.source=new gr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ll).x}get height(){return this.source.getSize(Ll).y}get depth(){return this.source.getSize(Ll).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ln:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case fr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ln:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case fr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ft.DEFAULT_IMAGE=null;Ft.DEFAULT_MAPPING=gh;Ft.DEFAULT_ANISOTROPY=1;var it=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,y=(d+1)/2,M=(p+1)/2,b=(h+f)/4,T=(u+x)/4,R=(g+m)/4;return _>y&&_>M?_<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(_),i=b/n,s=T/n):y>M?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=b/i,s=R/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=T/s,i=R/s),this.set(n,i,s,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ia=class extends jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new Ft(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Nt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new gr(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends Ia{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ao=class extends Ft{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pa=class extends Ft{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Bn):Bn.fromBufferAttribute(s,o),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ta.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ta.copy(n.boundingBox)),ta.applyMatrix4(e.matrixWorld),this.union(ta)}let i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Kr),na.subVectors(this.max,Kr),$s.subVectors(e.a,Kr),js.subVectors(e.b,Kr),Qs.subVectors(e.c,Kr),Oi.subVectors(js,$s),Bi.subVectors(Qs,js),ls.subVectors($s,Qs);let t=[0,-Oi.z,Oi.y,0,-Bi.z,Bi.y,0,-ls.z,ls.y,Oi.z,0,-Oi.x,Bi.z,0,-Bi.x,ls.z,0,-ls.x,-Oi.y,Oi.x,0,-Bi.y,Bi.x,0,-ls.y,ls.x,0];return!Dl(t,$s,js,Qs,na)||(t=[1,0,0,0,1,0,0,0,1],!Dl(t,$s,js,Qs,na))?!1:(ia.crossVectors(Oi,Bi),t=[ia.x,ia.y,ia.z],Dl(t,$s,js,Qs,na))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fi=[new D,new D,new D,new D,new D,new D,new D,new D],Bn=new D,ta=new Mn,$s=new D,js=new D,Qs=new D,Oi=new D,Bi=new D,ls=new D,Kr=new D,na=new D,ia=new D,hs=new D;function Dl(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){hs.fromArray(r,s);let a=i.x*Math.abs(hs.x)+i.y*Math.abs(hs.y)+i.z*Math.abs(hs.z),c=e.dot(hs),l=t.dot(hs),h=n.dot(hs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var bm=new Mn,Zr=new D,Ul=new D,un=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):bm.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zr.subVectors(e,this.center);let t=Zr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Zr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ul.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zr.copy(e.center).add(Ul)),this.expandByPoint(Zr.copy(e.center).sub(Ul))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},di=new D,Nl=new D,sa=new D,zi=new D,Fl=new D,ra=new D,Ol=new D,vs=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(di.copy(this.origin).addScaledVector(this.direction,t),di.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Nl.copy(e).add(t).multiplyScalar(.5),sa.copy(t).sub(e).normalize(),zi.copy(this.origin).sub(Nl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(sa),a=zi.dot(this.direction),c=-zi.dot(sa),l=zi.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=s*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Nl).addScaledVector(sa,f),d}intersectSphere(e,t){di.subVectors(e.center,this.origin);let n=di.dot(this.direction),i=di.dot(di)-n*n,s=e.radius*e.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),h>=0?(s=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,di)!==null}intersectTriangle(e,t,n,i,s){Fl.subVectors(t,e),ra.subVectors(n,e),Ol.crossVectors(Fl,ra);let o=this.direction.dot(Ol),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;zi.subVectors(this.origin,e);let c=a*this.direction.dot(ra.crossVectors(zi,ra));if(c<0)return null;let l=a*this.direction.dot(Fl.cross(zi));if(l<0||c+l>o)return null;let h=-a*zi.dot(Ol);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ve=class r{constructor(e,t,n,i,s,o,a,c,l,h,u,f,d,g,x,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,c,l,h,u,f,d,g,x,m)}set(e,t,n,i,s,o,a,c,l,h,u,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/er.setFromMatrixColumn(e,0).length(),s=1/er.setFromMatrixColumn(e,1).length(),o=1/er.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sm,e,Em)}lookAt(e,t,n){let i=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),ki.crossVectors(n,_n),ki.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),ki.crossVectors(n,_n)),ki.normalize(),oa.crossVectors(_n,ki),i[0]=ki.x,i[4]=oa.x,i[8]=_n.x,i[1]=ki.y,i[5]=oa.y,i[9]=_n.y,i[2]=ki.z,i[6]=oa.z,i[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],_=n[7],y=n[11],M=n[15],b=i[0],T=i[4],R=i[8],E=i[12],S=i[1],I=i[5],U=i[9],N=i[13],C=i[2],O=i[6],B=i[10],X=i[14],H=i[3],j=i[7],re=i[11],pe=i[15];return s[0]=o*b+a*S+c*C+l*H,s[4]=o*T+a*I+c*O+l*j,s[8]=o*R+a*U+c*B+l*re,s[12]=o*E+a*N+c*X+l*pe,s[1]=h*b+u*S+f*C+d*H,s[5]=h*T+u*I+f*O+d*j,s[9]=h*R+u*U+f*B+d*re,s[13]=h*E+u*N+f*X+d*pe,s[2]=g*b+x*S+m*C+p*H,s[6]=g*T+x*I+m*O+p*j,s[10]=g*R+x*U+m*B+p*re,s[14]=g*E+x*N+m*X+p*pe,s[3]=v*b+_*S+y*C+M*H,s[7]=v*T+_*I+y*O+M*j,s[11]=v*R+_*U+y*B+M*re,s[15]=v*E+_*N+y*X+M*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+s*c*u-i*l*u-s*a*f+n*l*f+i*a*d-n*c*d)+x*(+t*c*d-t*l*f+s*o*f-i*o*d+i*l*h-s*c*h)+m*(+t*l*u-t*a*d-s*o*u+n*o*d+s*a*h-n*l*h)+p*(-i*a*h-t*c*u+t*a*f+i*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],v=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,_=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,y=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,M=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,b=t*v+n*_+i*y+s*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/b;return e[0]=v*T,e[1]=(x*f*s-u*m*s-x*i*d+n*m*d+u*i*p-n*f*p)*T,e[2]=(a*m*s-x*c*s+x*i*l-n*m*l-a*i*p+n*c*p)*T,e[3]=(u*c*s-a*f*s-u*i*l+n*f*l+a*i*d-n*c*d)*T,e[4]=_*T,e[5]=(h*m*s-g*f*s+g*i*d-t*m*d-h*i*p+t*f*p)*T,e[6]=(g*c*s-o*m*s-g*i*l+t*m*l+o*i*p-t*c*p)*T,e[7]=(o*f*s-h*c*s+h*i*l-t*f*l-o*i*d+t*c*d)*T,e[8]=y*T,e[9]=(g*u*s-h*x*s-g*n*d+t*x*d+h*n*p-t*u*p)*T,e[10]=(o*x*s-g*a*s+g*n*l-t*x*l-o*n*p+t*a*p)*T,e[11]=(h*a*s-o*u*s-h*n*l+t*u*l+o*n*d-t*a*d)*T,e[12]=M*T,e[13]=(h*x*i-g*u*i+g*n*f-t*x*f-h*n*m+t*u*m)*T,e[14]=(g*a*i-o*x*i-g*n*c+t*x*c+o*n*m-t*a*m)*T,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*f+t*a*f)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,u=a+a,f=s*l,d=s*h,g=s*u,x=o*h,m=o*u,p=a*u,v=c*l,_=c*h,y=c*u,M=n.x,b=n.y,T=n.z;return i[0]=(1-(x+p))*M,i[1]=(d+y)*M,i[2]=(g-_)*M,i[3]=0,i[4]=(d-y)*b,i[5]=(1-(f+p))*b,i[6]=(m+v)*b,i[7]=0,i[8]=(g+_)*T,i[9]=(m-v)*T,i[10]=(1-(f+x))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=er.set(i[0],i[1],i[2]).length(),o=er.set(i[4],i[5],i[6]).length(),a=er.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],zn.copy(this);let l=1/s,h=1/o,u=1/a;return zn.elements[0]*=l,zn.elements[1]*=l,zn.elements[2]*=l,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=u,zn.elements[9]*=u,zn.elements[10]*=u,t.setFromRotationMatrix(zn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=Vn,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),g,x;if(c)g=s/(o-s),x=o*s/(o-s);else if(a===Vn)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===oo)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=Vn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),g,x;if(c)g=1/(o-s),x=o/(o-s);else if(a===Vn)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===oo)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},er=new D,zn=new ve,Sm=new D(0,0,0),Em=new D(1,1,1),ki=new D,oa=new D,_n=new D,pf=new ve,mf=new st,fn=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mf.setFromEuler(this),this.setFromQuaternion(mf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var co=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wm=0,gf=new D,tr=new st,pi=new ve,aa=new D,Jr=new D,Tm=new D,Am=new st,xf=new D(1,0,0),_f=new D(0,1,0),yf=new D(0,0,1),vf={type:"added"},Rm={type:"removed"},nr={type:"childadded",child:null},Bl={type:"childremoved",child:null},bt=class r extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=Gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new D,t=new fn,n=new st,i=new D(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ve},normalMatrix:{value:new qe}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return tr.setFromAxisAngle(e,t),this.quaternion.multiply(tr),this}rotateOnWorldAxis(e,t){return tr.setFromAxisAngle(e,t),this.quaternion.premultiply(tr),this}rotateX(e){return this.rotateOnAxis(xf,e)}rotateY(e){return this.rotateOnAxis(_f,e)}rotateZ(e){return this.rotateOnAxis(yf,e)}translateOnAxis(e,t){return gf.copy(e).applyQuaternion(this.quaternion),this.position.add(gf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xf,e)}translateY(e){return this.translateOnAxis(_f,e)}translateZ(e){return this.translateOnAxis(yf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?aa.copy(e):aa.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(Jr,aa,this.up):pi.lookAt(aa,Jr,this.up),this.quaternion.setFromRotationMatrix(pi),i&&(pi.extractRotation(i.matrixWorld),tr.setFromRotationMatrix(pi),this.quaternion.premultiply(tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vf),nr.child=e,this.dispatchEvent(nr),nr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rm),Bl.child=e,this.dispatchEvent(Bl),Bl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vf),nr.child=e,this.dispatchEvent(nr),nr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,e,Tm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,Am,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};bt.DEFAULT_UP=new D(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kn=new D,mi=new D,zl=new D,gi=new D,ir=new D,sr=new D,Mf=new D,kl=new D,Hl=new D,Vl=new D,Gl=new it,Wl=new it,Xl=new it,Wi=class r{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),kn.subVectors(e,t),i.cross(kn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){kn.subVectors(i,t),mi.subVectors(n,t),zl.subVectors(e,t);let o=kn.dot(kn),a=kn.dot(mi),c=kn.dot(zl),l=mi.dot(mi),h=mi.dot(zl),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,n,i,s,o,a,c){return this.getBarycoord(e,t,n,i,gi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,gi.x),c.addScaledVector(o,gi.y),c.addScaledVector(a,gi.z),c)}static getInterpolatedAttribute(e,t,n,i,s,o){return Gl.setScalar(0),Wl.setScalar(0),Xl.setScalar(0),Gl.fromBufferAttribute(e,t),Wl.fromBufferAttribute(e,n),Xl.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Gl,s.x),o.addScaledVector(Wl,s.y),o.addScaledVector(Xl,s.z),o}static isFrontFacing(e,t,n,i){return kn.subVectors(n,t),mi.subVectors(e,t),kn.cross(mi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),kn.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,o,a;ir.subVectors(i,n),sr.subVectors(s,n),kl.subVectors(e,n);let c=ir.dot(kl),l=sr.dot(kl);if(c<=0&&l<=0)return t.copy(n);Hl.subVectors(e,i);let h=ir.dot(Hl),u=sr.dot(Hl);if(h>=0&&u<=h)return t.copy(i);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(ir,o);Vl.subVectors(e,s);let d=ir.dot(Vl),g=sr.dot(Vl);if(g>=0&&d<=g)return t.copy(s);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(sr,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Mf.subVectors(s,i),a=(u-h)/(u-h+(d-g)),t.copy(i).addScaledVector(Mf,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(ir,o).addScaledVector(sr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},ca={h:0,s:0,l:0};function ql(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=tt.workingColorSpace){if(e=Ah(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=ql(o,s,e+1/3),this.g=ql(o,s,e),this.b=ql(o,s,e-1/3)}return tt.colorSpaceToWorking(this,i),this}setStyle(e,t=Tt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){let n=Fd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yi(e.r),this.g=yi(e.g),this.b=yi(e.b),this}copyLinearToSRGB(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return tt.workingToColorSpace(Zt.copy(this),e),Math.round(je(Zt.r*255,0,255))*65536+Math.round(je(Zt.g*255,0,255))*256+Math.round(je(Zt.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(Zt.copy(this),t);let n=Zt.r,i=Zt.g,s=Zt.b,o=Math.max(n,i,s),a=Math.min(n,i,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-s)/u+(i<s?6:0);break;case i:c=(s-n)/u+2;break;case s:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=Tt){tt.workingToColorSpace(Zt.copy(this),e);let t=Zt.r,n=Zt.g,i=Zt.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Hi),this.setHSL(Hi.h+e,Hi.s+t,Hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Hi),e.getHSL(ca);let n=io(Hi.h,ca.h,t),i=io(Hi.s,ca.s,t),s=io(Hi.l,ca.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new ce;ce.NAMES=Fd;var Cm=0,rn=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=Gn(),this.name="",this.type="Material",this.blending=vi,this.side=vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ta,this.blendDst=Aa,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ds,this.stencilZFail=ds,this.stencilZPass=ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==vi&&(n.blending=this.blending),this.side!==vn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ta&&(n.blendSrc=this.blendSrc),this.blendDst!==Aa&&(n.blendDst=this.blendDst),this.blendEquation!==Xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==gs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ds&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ds&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ds&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Xt=class extends rn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_i=Im();function Im(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:o,offsetTable:a}}function Pm(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=je(r,-65504,65504),_i.floatView[0]=r;let e=_i.uint32View[0],t=e>>23&511;return _i.baseTable[t]+((e&8388607)>>_i.shiftTable[t])}function Lm(r){let e=r>>10;return _i.uint32View[0]=_i.mantissaTable[_i.offsetTable[e]+(r&1023)]+_i.exponentTable[e],_i.floatView[0]}var lo=class{static toHalfFloat(e){return Pm(e)}static fromHalfFloat(e){return Lm(e)}},Lt=new D,la=new ze,Dm=0,Fe=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ra,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)la.fromBufferAttribute(this,t),la.applyMatrix3(e),this.setXY(t,la.x,la.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array),s=ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ra&&(e.usage=this.usage),e}};var ho=class extends Fe{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var uo=class extends Fe{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ot=class extends Fe{constructor(e,t,n){super(new Float32Array(e),t,n)}},Um=0,Ln=new ve,Yl=new bt,rr=new D,yn=new Mn,$r=new Mn,Ht=new D,pt=class r extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rh(e)?uo:ho)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new qe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,n){return Ln.makeTranslation(e,t,n),this.applyMatrix4(Ln),this}scale(e,t,n){return Ln.makeScale(e,t,n),this.applyMatrix4(Ln),this}lookAt(e){return Yl.lookAt(e),Yl.updateMatrix(),this.applyMatrix4(Yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rr).negate(),this.translate(rr.x,rr.y,rr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ot(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];yn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];$r.setFromBufferAttribute(a),this.morphTargetsRelative?(Ht.addVectors(yn.min,$r.min),yn.expandByPoint(Ht),Ht.addVectors(yn.max,$r.max),yn.expandByPoint(Ht)):(yn.expandByPoint($r.min),yn.expandByPoint($r.max))}yn.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)Ht.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Ht));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ht.fromBufferAttribute(a,l),c&&(rr.fromBufferAttribute(e,l),Ht.add(rr)),i=Math.max(i,n.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new D,c[R]=new D;let l=new D,h=new D,u=new D,f=new ze,d=new ze,g=new ze,x=new D,m=new D;function p(R,E,S){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,S),f.fromBufferAttribute(s,R),d.fromBufferAttribute(s,E),g.fromBufferAttribute(s,S),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(I),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(I),a[R].add(x),a[E].add(x),a[S].add(x),c[R].add(m),c[E].add(m),c[S].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let R=0,E=v.length;R<E;++R){let S=v[R],I=S.start,U=S.count;for(let N=I,C=I+U;N<C;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let _=new D,y=new D,M=new D,b=new D;function T(R){M.fromBufferAttribute(i,R),b.copy(M);let E=a[R];_.copy(E),_.sub(M.multiplyScalar(M.dot(E))).normalize(),y.crossVectors(b,E);let I=y.dot(c[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,I)}for(let R=0,E=v.length;R<E;++R){let S=v[R],I=S.start,U=S.count;for(let N=I,C=I+U;N<C;N+=3)T(e.getX(N+0)),T(e.getX(N+1)),T(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Fe(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new D,s=new D,o=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Fe(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(i[c]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},bf=new ve,us=new vs,ha=new un,Sf=new D,ua=new D,fa=new D,da=new D,Kl=new D,pa=new D,Ef=new D,ma=new D,ht=class extends bt{constructor(e=new pt,t=new Xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){pa.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],u=s[c];h!==0&&(Kl.fromBufferAttribute(u,e),o?pa.addScaledVector(Kl,h):pa.addScaledVector(Kl.sub(t),h))}t.add(pa)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(s),us.copy(e.ray).recast(e.near),!(ha.containsPoint(us.origin)===!1&&(us.intersectSphere(ha,Sf)===null||us.origin.distanceToSquared(Sf)>(e.far-e.near)**2))&&(bf.copy(s).invert(),us.copy(e.ray).applyMatrix4(bf),!(n.boundingBox!==null&&us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,us)))}_computeIntersections(e,t,n){let i,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,M=_;y<M;y+=3){let b=a.getX(y),T=a.getX(y+1),R=a.getX(y+2);i=ga(this,p,e,n,l,h,u,b,T,R),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),_=a.getX(m+1),y=a.getX(m+2);i=ga(this,o,e,n,l,h,u,v,_,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),_=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,M=_;y<M;y+=3){let b=y,T=y+1,R=y+2;i=ga(this,p,e,n,l,h,u,b,T,R),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=m,_=m+1,y=m+2;i=ga(this,o,e,n,l,h,u,v,_,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Nm(r,e,t,n,i,s,o,a){let c;if(e.side===Ot?c=n.intersectTriangle(o,s,i,!0,a):c=n.intersectTriangle(i,s,o,e.side===vn,a),c===null)return null;ma.copy(a),ma.applyMatrix4(r.matrixWorld);let l=t.ray.origin.distanceTo(ma);return l<t.near||l>t.far?null:{distance:l,point:ma.clone(),object:r}}function ga(r,e,t,n,i,s,o,a,c,l){r.getVertexPosition(a,ua),r.getVertexPosition(c,fa),r.getVertexPosition(l,da);let h=Nm(r,e,t,n,ua,fa,da,Ef);if(h){let u=new D;Wi.getBarycoord(Ef,ua,fa,da,u),i&&(h.uv=Wi.getInterpolatedAttribute(i,a,c,l,u,new ze)),s&&(h.uv1=Wi.getInterpolatedAttribute(s,a,c,l,u,new ze)),o&&(h.normal=Wi.getInterpolatedAttribute(o,a,c,l,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new D,materialIndex:0};Wi.getNormal(ua,fa,da,f.normal),h.face=f,h.barycoord=u}return h}var qi=class r extends pt{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(u,2));function g(x,m,p,v,_,y,M,b,T,R,E){let S=y/T,I=M/R,U=y/2,N=M/2,C=b/2,O=T+1,B=R+1,X=0,H=0,j=new D;for(let re=0;re<B;re++){let pe=re*I-N;for(let Le=0;Le<O;Le++){let $e=Le*S-U;j[x]=$e*v,j[m]=pe*_,j[p]=C,l.push(j.x,j.y,j.z),j[x]=0,j[m]=0,j[p]=b>0?1:-1,h.push(j.x,j.y,j.z),u.push(Le/T),u.push(1-re/R),X+=1}}for(let re=0;re<R;re++)for(let pe=0;pe<T;pe++){let Le=f+pe+O*re,$e=f+pe+O*(re+1),nt=f+(pe+1)+O*(re+1),Ye=f+(pe+1)+O*re;c.push(Le,$e,Ye),c.push($e,nt,Ye),H+=6}a.addGroup(d,H,E),d+=H,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Fs(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Jt(r){let e={};for(let t=0;t<r.length;t++){let n=Fs(r[t]);for(let i in n)e[i]=n[i]}return e}function Fm(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Ch(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var Os={clone:Fs,merge:Jt},Om=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,St=class extends rn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Om,this.fragmentShader=Bm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fs(e.uniforms),this.uniformsGroups=Fm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ms=class extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vi=new D,wf=new ze,Tf=new ze,Dt=class extends Ms{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ys*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(no*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ys*2*Math.atan(Math.tan(no*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z)}getViewSize(e,t){return this.getViewBounds(e,wf,Tf),t.subVectors(Tf,wf)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(no*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},or=-90,ar=1,La=class extends bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Dt(or,ar,e,t);i.layers=this.layers,this.add(i);let s=new Dt(or,ar,e,t);s.layers=this.layers,this.add(s);let o=new Dt(or,ar,e,t);o.layers=this.layers,this.add(o);let a=new Dt(or,ar,e,t);a.layers=this.layers,this.add(a);let c=new Dt(or,ar,e,t);c.layers=this.layers,this.add(c);let l=new Dt(or,ar,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===oo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},fo=class extends Ft{constructor(e=[],t=Ds,n,i,s,o,a,c,l,h){super(e,t,n,i,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Da=class extends hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new fo(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new qi(5,5,5),s=new St({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ot,blending:Ci});s.uniforms.tEquirect.value=t;let o=new ht(i,s),a=t.minFilter;return t.minFilter===Xn&&(t.minFilter=Nt),new La(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}},Ut=class extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},zm={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zm)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ut;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var po=class r{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ce(e),this.near=t,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},bs=class extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},_r=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ra,this.updateRanges=[],this.version=0,this.uuid=Gn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},sn=new D,yr=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Hn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Hn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Hn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Hn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array),s=ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Fe(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Af=new D,Rf=new it,Cf=new it,km=new D,If=new ve,xa=new D,Zl=new un,Pf=new ve,Jl=new vs,Mi=class extends ht{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ih,this.bindMatrix=new ve,this.bindMatrixInverse=new ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Mn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,xa),this.boundingBox.expandByPoint(xa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new un),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,xa),this.boundingSphere.expandByPoint(xa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zl.copy(this.boundingSphere),Zl.applyMatrix4(i),e.ray.intersectsSphere(Zl)!==!1&&(Pf.copy(i).invert(),Jl.copy(e.ray).applyMatrix4(Pf),!(this.boundingBox!==null&&Jl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Jl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new it,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ih?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===vd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Rf.fromBufferAttribute(i.attributes.skinIndex,e),Cf.fromBufferAttribute(i.attributes.skinWeight,e),Af.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=Cf.getComponent(s);if(o!==0){let a=Rf.getComponent(s);If.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(km.copy(Af).applyMatrix4(If),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},vr=class extends bt{constructor(){super(),this.isBone=!0,this.type="Bone"}},bi=class extends Ft{constructor(e=null,t=1,n=1,i,s,o,a,c,l=Gt,h=Gt,u,f){super(null,o,a,c,l,h,i,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Lf=new ve,Hm=new ve,Yi=class r{constructor(e=[],t=[]){this.uuid=Gn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ve;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:Hm;Lf.multiplyMatrices(a,t[s]),Lf.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new bi(t,e,e,Sn,Dn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new vr),this.bones.push(o),this.boneInverses.push(new ve().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Qn=class extends Fe{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cr=new ve,Df=new ve,_a=[],Uf=new Mn,Vm=new ve,jr=new ht,Qr=new un,Wn=class extends ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Vm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Mn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cr),Uf.copy(e.boundingBox).applyMatrix4(cr),this.boundingBox.union(Uf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new un),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cr),Qr.copy(e.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(Qr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(jr.geometry=this.geometry,jr.material=this.material,jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qr.copy(this.boundingSphere),Qr.applyMatrix4(n),e.ray.intersectsSphere(Qr)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,cr),Df.multiplyMatrices(n,cr),jr.matrixWorld=Df,jr.raycast(e,_a);for(let o=0,a=_a.length;o<a;o++){let c=_a[o];c.instanceId=s,c.object=this,t.push(c)}_a.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Qn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new bi(new Float32Array(i*this.count),i,this.count,Ir,Dn));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},$l=new D,Gm=new D,Wm=new qe,Zn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=$l.subVectors(n,t).cross(Gm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta($l),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wm.getNormalMatrix(e),i=this.coplanarPoint($l).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},fs=new un,Xm=new ze(.5,.5),ya=new D,Mr=class{constructor(e=new Zn,t=new Zn,n=new Zn,i=new Zn,s=new Zn,o=new Zn){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Vn,n=!1){let i=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],f=s[6],d=s[7],g=s[8],x=s[9],m=s[10],p=s[11],v=s[12],_=s[13],y=s[14],M=s[15];if(i[0].setComponents(l-o,d-h,p-g,M-v).normalize(),i[1].setComponents(l+o,d+h,p+g,M+v).normalize(),i[2].setComponents(l+a,d+u,p+x,M+_).normalize(),i[3].setComponents(l-a,d-u,p-x,M-_).normalize(),n)i[4].setComponents(c,f,m,y).normalize(),i[5].setComponents(l-c,d-f,p-m,M-y).normalize();else if(i[4].setComponents(l-c,d-f,p-m,M-y).normalize(),t===Vn)i[5].setComponents(l+c,d+f,p+m,M+y).normalize();else if(t===oo)i[5].setComponents(c,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(e){fs.center.set(0,0,0);let t=Xm.distanceTo(e.center);return fs.radius=.7071067811865476+t,fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ya.x=i.normal.x>0?e.max.x:e.min.x,ya.y=i.normal.y>0?e.max.y:e.min.y,ya.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ya)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ss=class extends rn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ua=new D,Na=new D,Nf=new ve,eo=new vs,va=new un,jl=new D,Ff=new D,Es=class extends bt{constructor(e=new pt,t=new Ss){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Ua.fromBufferAttribute(t,i-1),Na.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ua.distanceTo(Na);e.setAttribute("lineDistance",new ot(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(i),va.radius+=s,e.ray.intersectsSphere(va)===!1)return;Nf.copy(i).invert(),eo.copy(e.ray).applyMatrix4(Nf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=h.getX(x),v=h.getX(x+1),_=Ma(this,e,eo,c,p,v,x);_&&t.push(_)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(d),p=Ma(this,e,eo,c,x,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=Ma(this,e,eo,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Ma(this,e,eo,c,g-1,d,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ma(r,e,t,n,i,s,o){let a=r.geometry.attributes.position;if(Ua.fromBufferAttribute(a,i),Na.fromBufferAttribute(a,s),t.distanceSqToSegment(Ua,Na,jl,Ff)>n)return;jl.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(jl);if(!(l<e.near||l>e.far))return{distance:l,point:Ff.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var Of=new D,Bf=new D,br=class extends Es{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Of.fromBufferAttribute(t,i),Bf.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Of.distanceTo(Bf);e.setAttribute("lineDistance",new ot(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},mo=class extends Es{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ki=class extends rn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zf=new ve,rh=new vs,ba=new un,Sa=new D,ei=class extends bt{constructor(e=new pt,t=new Ki){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(i),ba.radius+=s,e.ray.intersectsSphere(ba)===!1)return;zf.copy(i).invert(),rh.copy(e.ray).applyMatrix4(zf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=l.getX(g);Sa.fromBufferAttribute(u,m),kf(Sa,m,c,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Sa.fromBufferAttribute(u,g),kf(Sa,g,c,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function kf(r,e,t,n,i,s,o){let a=rh.distanceSqToPoint(r);if(a<t){let c=new D;rh.closestPointToPoint(r,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ws=class extends Ft{constructor(e,t,n,i,s,o,a,c,l){super(e,t,n,i,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},go=class extends Ft{constructor(e,t,n=$i,i,s,o,a=Gt,c=Gt,l,h=dr,u=1){if(h!==dr&&h!==Cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,i,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},xo=class extends Ft{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Si=class r extends pt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new D,h=new ze;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*i;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(a,3)),this.setAttribute("uv",new ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ts=class r extends pt{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;v(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ot(u,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(d,2));function v(){let y=new D,M=new D,b=0,T=(t-e)/n;for(let R=0;R<=s;R++){let E=[],S=R/s,I=S*(t-e)+e;for(let U=0;U<=i;U++){let N=U/i,C=N*c+a,O=Math.sin(C),B=Math.cos(C);M.x=I*O,M.y=-S*n+m,M.z=I*B,u.push(M.x,M.y,M.z),y.set(O,T,B).normalize(),f.push(y.x,y.y,y.z),d.push(N,1-S),E.push(g++)}x.push(E)}for(let R=0;R<i;R++)for(let E=0;E<s;E++){let S=x[E][R],I=x[E+1][R],U=x[E+1][R+1],N=x[E][R+1];(e>0||E!==0)&&(h.push(S,I,N),b+=3),(t>0||E!==s-1)&&(h.push(I,U,N),b+=3)}l.addGroup(p,b,0),p+=b}function _(y){let M=g,b=new ze,T=new D,R=0,E=y===!0?e:t,S=y===!0?1:-1;for(let U=1;U<=i;U++)u.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),g++;let I=g;for(let U=0;U<=i;U++){let C=U/i*c+a,O=Math.cos(C),B=Math.sin(C);T.x=E*B,T.y=m*S,T.z=E*O,u.push(T.x,T.y,T.z),f.push(0,S,0),b.x=O*.5+.5,b.y=B*.5*S+.5,d.push(b.x,b.y),g++}for(let U=0;U<i;U++){let N=M+U,C=I+U;y===!0?h.push(C,C+1,N):h.push(C+1,C,N),R+=3}l.addGroup(p,R,y===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ti=class r extends Ts{constructor(e=1,t=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Fa=class r extends pt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],o=[];a(i),l(n),h(),this.setAttribute("position",new ot(s,3)),this.setAttribute("normal",new ot(s.slice(),3)),this.setAttribute("uv",new ot(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let _=new D,y=new D,M=new D;for(let b=0;b<t.length;b+=3)d(t[b+0],_),d(t[b+1],y),d(t[b+2],M),c(_,y,M,v)}function c(v,_,y,M){let b=M+1,T=[];for(let R=0;R<=b;R++){T[R]=[];let E=v.clone().lerp(y,R/b),S=_.clone().lerp(y,R/b),I=b-R;for(let U=0;U<=I;U++)U===0&&R===b?T[R][U]=E:T[R][U]=E.clone().lerp(S,U/I)}for(let R=0;R<b;R++)for(let E=0;E<2*(b-R)-1;E++){let S=Math.floor(E/2);E%2===0?(f(T[R][S+1]),f(T[R+1][S]),f(T[R][S])):(f(T[R][S+1]),f(T[R+1][S+1]),f(T[R+1][S]))}}function l(v){let _=new D;for(let y=0;y<s.length;y+=3)_.x=s[y+0],_.y=s[y+1],_.z=s[y+2],_.normalize().multiplyScalar(v),s[y+0]=_.x,s[y+1]=_.y,s[y+2]=_.z}function h(){let v=new D;for(let _=0;_<s.length;_+=3){v.x=s[_+0],v.y=s[_+1],v.z=s[_+2];let y=m(v)/2/Math.PI+.5,M=p(v)/Math.PI+.5;o.push(y,1-M)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let _=o[v+0],y=o[v+2],M=o[v+4],b=Math.max(_,y,M),T=Math.min(_,y,M);b>.9&&T<.1&&(_<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),M<.2&&(o[v+4]+=1))}}function f(v){s.push(v.x,v.y,v.z)}function d(v,_){let y=v*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function g(){let v=new D,_=new D,y=new D,M=new D,b=new ze,T=new ze,R=new ze;for(let E=0,S=0;E<s.length;E+=9,S+=6){v.set(s[E+0],s[E+1],s[E+2]),_.set(s[E+3],s[E+4],s[E+5]),y.set(s[E+6],s[E+7],s[E+8]),b.set(o[S+0],o[S+1]),T.set(o[S+2],o[S+3]),R.set(o[S+4],o[S+5]),M.copy(v).add(_).add(y).divideScalar(3);let I=m(M);x(b,S+0,v,I),x(T,S+2,_,I),x(R,S+4,y,I)}}function x(v,_,y,M){M<0&&v.x===1&&(o[_]=v.x-1),y.x===0&&y.z===0&&(o[_]=M/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}};var _o=class r extends Fa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}};var bn=class r extends pt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*f-o;for(let _=0;_<l;_++){let y=_*u-s;g.push(y,-v,0),x.push(0,0,1),m.push(_/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let _=v+l*p,y=v+l*(p+1),M=v+1+l*(p+1),b=v+1+l*p;d.push(_,y,b),d.push(y,M,b)}this.setIndex(d),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(x,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}};var Zi=class r extends pt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new D,f=new D,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],_=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let M=0;M<=t;M++){let b=M/t;u.x=-e*Math.cos(i+b*s)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(i+b*s)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(b+y,1-_),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let _=h[p][v+1],y=h[p][v],M=h[p+1][v],b=h[p+1][v+1];(p!==0||o>0)&&d.push(_,y,b),(p!==n-1||c<Math.PI)&&d.push(y,M,b)}this.setIndex(d),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(x,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var As=class extends rn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zc,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dn=class extends As{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ze(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Sr=class extends rn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new ce(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zc,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Oa=class extends rn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ed,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ba=class extends rn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ea(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function qm(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Ym(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Hf(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let c=0;c!==e;++c)i[o++]=r[a+c]}return i}function Od(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=r[i++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=r[i++];while(s!==void 0)}var Ei=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let o=0;o!==i;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Er=class extends Ei{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ps,endingEnd:ps}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,o=e+1,a=i[s],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ms:s=e,a=2*t-n;break;case so:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ms:o=e,c=2*n-t;break;case so:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-d)*m+(1.5+d)*x+.5*g,y=d*m-d*x;for(let M=0;M!==a;++M)s[M]=p*o[h+M]+v*o[l+M]+_*o[c+M]+y*o[u+M];return s}},yo=class extends Ei{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)s[f]=o[l+f]*u+o[c+f]*h;return s}},za=class extends Ei{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},pn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ea(t,this.TimeBufferType),this.values=Ea(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ea(e.times,Array),values:Ea(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Er(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case xs:t=this.InterpolantFactoryMethodDiscrete;break;case _s:t=this.InterpolantFactoryMethodLinear;break;case hr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xs;case this.InterpolantFactoryMethodLinear:return _s;case this.InterpolantFactoryMethodSmooth:return hr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&qm(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===hr,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};pn.prototype.ValueTypeName="";pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=_s;var wi=class extends pn{constructor(e,t,n){super(e,t,n)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=xs;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var vo=class extends pn{constructor(e,t,n,i){super(e,t,n,i)}};vo.prototype.ValueTypeName="color";var ni=class extends pn{constructor(e,t,n,i){super(e,t,n,i)}};ni.prototype.ValueTypeName="number";var ka=class extends Ei{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t),l=e*a;for(let h=l+a;l!==h;l+=4)st.slerpFlat(s,0,o,l-a,o,l,c);return s}},ii=class extends pn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new ka(this.times,this.values,this.getValueSize(),e)}};ii.prototype.ValueTypeName="quaternion";ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Ti=class extends pn{constructor(e,t,n){super(e,t,n)}};Ti.prototype.ValueTypeName="string";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=xs;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var si=class extends pn{constructor(e,t,n,i){super(e,t,n,i)}};si.prototype.ValueTypeName="vector";var Rs=class{constructor(e="",t=-1,n=[],i=Bc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Gn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Zm(n[o]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=n.length;s!==o;++s)t.push(pn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);let h=Ym(c);c=Hf(c,1,h),l=Hf(l,1,h),!i&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new ni(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(s);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(l)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,x){if(d.length!==0){let m=[],p=[];Od(d,m,p,g),m.length!==0&&x.push(new u(f,m,p))}},i=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let m=[],p=[];for(let v=0;v!==f[g].morphTargets.length;++v){let _=f[g];m.push(_.time),p.push(_.morphTarget===x?1:0)}i.push(new ni(".morphTargetInfluence["+x+"]",m,p))}c=d.length*o}else{let d=".bones["+t[u].name+"]";n(si,d+".position",f,"pos",i),n(ii,d+".quaternion",f,"rot",i),n(si,d+".scale",f,"scl",i)}}return i.length===0?null:new this(s,c,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Km(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ni;case"vector":case"vector2":case"vector3":case"vector4":return si;case"color":return vo;case"quaternion":return ii;case"bool":case"boolean":return wi;case"string":return Ti}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function Zm(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Km(r.type);if(r.times===void 0){let t=[],n=[];Od(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var $n={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},Ha=class{constructor(e,t,n){let i=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Bd=new Ha,ri=class{constructor(e){this.manager=e!==void 0?e:Bd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ri.DEFAULT_MATERIAL_NAME="__DEFAULT";var xi={},oh=class extends Error{constructor(e,t){super(e),this.response=t}},wr=class extends ri{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=$n.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(xi[e]!==void 0){xi[e].push({onLoad:t,onProgress:n,onError:i});return}xi[e]=[],xi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=xi[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,x=0,m=new ReadableStream({start(p){v();function v(){u.read().then(({done:_,value:y})=>{if(_)p.close();else{x+=y.byteLength;let M=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let b=0,T=h.length;b<T;b++){let R=h[b];R.onProgress&&R.onProgress(M)}p.enqueue(y),v()}},_=>{p.error(_)})}}});return new Response(m)}else throw new oh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{$n.add(`file:${e}`,l);let h=xi[e];delete xi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=xi[e];if(h===void 0)throw this.manager.itemError(e),l;delete xi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var lr=new WeakMap,Va=class extends ri{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=$n.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let u=lr.get(o);u===void 0&&(u=[],lr.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=pr("img");function c(){h(),t&&t(this);let u=lr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}lr.delete(this),s.manager.itemEnd(e)}function l(u){h(),i&&i(u),$n.remove(`image:${e}`);let f=lr.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}lr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),$n.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var Ai=class extends ri{constructor(e){super(e)}load(e,t,n,i){let s=new Ft,o=new Va(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},Cs=class extends bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Mo=class extends Cs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ql=new ve,Vf=new D,Gf=new D,bo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mr,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Vf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vf),Gf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gf),t.updateMatrixWorld(),Ql.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ql,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ql)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ah=class extends bo{constructor(){super(new Dt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ys*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},So=class extends Cs{constructor(e,t,n=0,i=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new ah}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Wf=new ve,to=new D,eh=new D,ch=class extends bo{constructor(){super(new Dt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ze(4,2),this._viewportCount=6,this._viewports=[new it(2,1,1,1),new it(0,1,1,1),new it(3,1,1,1),new it(1,1,1,1),new it(3,0,1,1),new it(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),to.setFromMatrixPosition(e.matrixWorld),n.position.copy(to),eh.copy(n.position),eh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(eh),n.updateMatrixWorld(),i.makeTranslation(-to.x,-to.y,-to.z),Wf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wf,n.coordinateSystem,n.reversedDepth)}},Is=class extends Cs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ch}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ps=class extends Ms{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},lh=class extends bo{constructor(){super(new Ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ls=class extends Cs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new lh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ri=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Eo=class extends pt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var th=new WeakMap,wo=class extends ri{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=$n.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(l=>{if(th.has(o)===!0)i&&i(th.get(o)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(l),s.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return $n.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){i&&i(l),th.set(c,l),$n.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});$n.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ga=class extends Dt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Wa=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,o;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,s=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[s+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,s,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-s,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,o=i;s!==o;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let o=0;o!==s;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){st.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){let o=this._workIndex*s;st.multiplyQuaternionsFlat(e,o,e,t,e,n),st.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,s){let o=1-i;for(let a=0;a!==s;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,s){for(let o=0;o!==s;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},Ih="\\[\\]\\.:\\/",Jm=new RegExp("["+Ih+"]","g"),Ph="[^"+Ih+"]",$m="[^"+Ih.replace("\\.","")+"]",jm=/((?:WC+[\/:])*)/.source.replace("WC",Ph),Qm=/(WCOD+)?/.source.replace("WCOD",$m),eg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ph),tg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ph),ng=new RegExp("^"+jm+Qm+eg+tg+"$"),ig=["material","materials","bones","map"],hh=class{constructor(e,t,n){let i=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jm,"")}static parseTrackName(e){let t=ng.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);ig.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[i];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=hh;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xa=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let s=t.tracks,o=s.length,a=new Array(o),c={endingStart:ps,endingEnd:ps};for(let l=0;l!==o;++l){let h=s[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Md,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,s=e._clip.duration,o=s/i,a=i/s;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,s=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=s,c[1]=s+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let c=(e-s)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Sd:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case Bc:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,s=this._loopCount,o=n===bd;if(e===0)return s===-1?i:o&&(s&1)===1?t-i:i;if(n===Oc){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,s+=Math.abs(a);let c=this.repetitions-s;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=ms,i.endingEnd=ms):(e?i.endingStart=this.zeroSlopeAtStart?ms:ps:i.endingStart=so,t?i.endingEnd=this.zeroSlopeAtEnd?ms:ps:i.endingEnd=so)}_scheduleFading(e,t,n){let i=this._mixer,s=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=s,c[0]=t,a[1]=s+e,c[1]=n,this}},sg=new Float32Array(1),To=class extends jn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==s;++u){let f=i[u],d=f.name,g=h[d];if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,d));continue}let x=t&&t._propertyBindings[u].binding.parsedPath;g=new Wa(gt.create(n,d,x),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,d),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,s=this._actionsByClip,o=s[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,o=this._actionsByClip,a=o[s],c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],c.length===0&&delete o[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,s=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[s],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new yo(new Float32Array(2),new Float32Array(2),1,sg),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let i=t||this._root,s=i.uuid,o=typeof e=="string"?Rs.findByName(i,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Bc),c!==void 0){let u=c.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let h=new Xa(this,o,t,n);return this._bindAction(h,l),this._addInactiveAction(h,a,s),h}existingAction(e,t){let n=t||this._root,i=n.uuid,s=typeof e=="string"?Rs.findByName(n,e):e,o=s?s.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,s,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){let o=s.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(let o in s){let a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Gi=new D,wa=new ve,nh=new ve,Ao=class extends br{constructor(e){let t=zd(e),n=new pt,i=[],s=[];for(let l=0;l<t.length;l++){let h=t[l];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),s.push(0,0,0),s.push(0,0,0))}n.setAttribute("position",new ot(i,3)),n.setAttribute("color",new ot(s,3));let o=new Ss({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,o),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let a=new ce(255),c=new ce(65280);this.setColors(a,c)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,i=n.getAttribute("position");nh.copy(this.root.matrixWorld).invert();for(let s=0,o=0;s<t.length;s++){let a=t[s];a.parent&&a.parent.isBone&&(wa.multiplyMatrices(nh,a.matrixWorld),Gi.setFromMatrixPosition(wa),i.setXYZ(o,Gi.x,Gi.y,Gi.z),wa.multiplyMatrices(nh,a.parent.matrixWorld),Gi.setFromMatrixPosition(wa),i.setXYZ(o+1,Gi.x,Gi.y,Gi.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let i=this.geometry.getAttribute("color");for(let s=0;s<i.count;s+=2)i.setXYZ(s,e.r,e.g,e.b),i.setXYZ(s+1,t.r,t.g,t.b);return i.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};function zd(r){let e=[];r.isBone===!0&&e.push(r);for(let t=0;t<r.children.length;t++)e.push(...zd(r.children[t]));return e}function Lh(r,e,t,n){let i=rg(n);switch(t){case Mh:return r*e;case Ir:return r*e/i.components*i.byteLength;case oc:return r*e/i.components*i.byteLength;case Sh:return r*e*2/i.components*i.byteLength;case ac:return r*e*2/i.components*i.byteLength;case bh:return r*e*3/i.components*i.byteLength;case Sn:return r*e*4/i.components*i.byteLength;case cc:return r*e*4/i.components*i.byteLength;case Co:case Io:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Po:case Lo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case hc:case fc:return Math.max(r,16)*Math.max(e,8)/4;case lc:case uc:return Math.max(r,8)*Math.max(e,8)/2;case dc:case pc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case mc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case gc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case xc:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case _c:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case yc:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case vc:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Mc:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case bc:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Sc:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Ec:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case wc:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Ac:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Rc:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Cc:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Ic:case Pc:case Lc:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Dc:case Uc:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Nc:case Fc:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function rg(r){switch(r){case qn:case xh:return{byteLength:1,components:1};case Ar:case _h:case Yn:return{byteLength:2,components:1};case sc:case rc:return{byteLength:2,components:4};case $i:case ic:case Dn:return{byteLength:4,components:1};case yh:case vh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function lp(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function ag(r){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=r.createBuffer();r.bindBuffer(c,f),r.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=r.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=r.SHORT;else if(l instanceof Uint32Array)d=r.UNSIGNED_INT;else if(l instanceof Int32Array)d=r.INT;else if(l instanceof Int8Array)d=r.BYTE;else if(l instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(r.bindBuffer(l,a),u.length===0)r.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];r.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(r.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:s,update:o}}var cg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lg=`#ifdef USE_ALPHAHASH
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
#endif`,hg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ug=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pg=`#ifdef USE_AOMAP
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
#endif`,mg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gg=`#ifdef USE_BATCHING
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
#endif`,xg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_g=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mg=`#ifdef USE_IRIDESCENCE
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
#endif`,bg=`#ifdef USE_BUMPMAP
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
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ag=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ig=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Pg=`#define PI 3.141592653589793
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
} // validated`,Lg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Dg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ug=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ng=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Og=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bg="gl_FragColor = linearToOutputTexel( gl_FragColor );",zg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kg=`#ifdef USE_ENVMAP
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
#endif`,Hg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zg=`#ifdef USE_GRADIENTMAP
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
}`,Jg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$g=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qg=`uniform bool receiveShadow;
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
#endif`,e0=`#ifdef USE_ENVMAP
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
#endif`,t0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,i0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,r0=`PhysicalMaterial material;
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
#endif`,o0=`struct PhysicalMaterial {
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
}`,a0=`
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
#endif`,c0=`#if defined( RE_IndirectDiffuse )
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
#endif`,l0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,p0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,m0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,g0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,x0=`#if defined( USE_POINTS_UV )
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
#endif`,_0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,y0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,M0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,b0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S0=`#ifdef USE_MORPHTARGETS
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
#endif`,E0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,T0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,A0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,I0=`#ifdef USE_NORMALMAP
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
#endif`,P0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,L0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,D0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,U0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,N0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,F0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,O0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,H0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,V0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,q0=`float getShadowMask() {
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
}`,Y0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K0=`#ifdef USE_SKINNING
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
#endif`,Z0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J0=`#ifdef USE_SKINNING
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
#endif`,$0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,j0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Q0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ex=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tx=`#ifdef USE_TRANSMISSION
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
#endif`,nx=`#ifdef USE_TRANSMISSION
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ox=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ax=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cx=`uniform sampler2D t2D;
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
}`,lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dx=`#include <common>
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
}`,px=`#if DEPTH_PACKING == 3200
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
}`,mx=`#define DISTANCE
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
}`,gx=`#define DISTANCE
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
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_x=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yx=`uniform float scale;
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
}`,vx=`uniform vec3 diffuse;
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
}`,Mx=`#include <common>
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
}`,bx=`uniform vec3 diffuse;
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
}`,Sx=`#define LAMBERT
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
}`,Ex=`#define LAMBERT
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
}`,wx=`#define MATCAP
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
}`,Tx=`#define MATCAP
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
}`,Ax=`#define NORMAL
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
}`,Rx=`#define NORMAL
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
}`,Cx=`#define PHONG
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
}`,Ix=`#define PHONG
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
}`,Px=`#define STANDARD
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
}`,Lx=`#define STANDARD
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
}`,Dx=`#define TOON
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
}`,Ux=`#define TOON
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
}`,Nx=`uniform float size;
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
}`,Fx=`uniform vec3 diffuse;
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
}`,Ox=`#include <common>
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
}`,Bx=`uniform vec3 color;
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
}`,zx=`uniform float rotation;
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
}`,kx=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:cg,alphahash_pars_fragment:lg,alphamap_fragment:hg,alphamap_pars_fragment:ug,alphatest_fragment:fg,alphatest_pars_fragment:dg,aomap_fragment:pg,aomap_pars_fragment:mg,batching_pars_vertex:gg,batching_vertex:xg,begin_vertex:_g,beginnormal_vertex:yg,bsdfs:vg,iridescence_fragment:Mg,bumpmap_pars_fragment:bg,clipping_planes_fragment:Sg,clipping_planes_pars_fragment:Eg,clipping_planes_pars_vertex:wg,clipping_planes_vertex:Tg,color_fragment:Ag,color_pars_fragment:Rg,color_pars_vertex:Cg,color_vertex:Ig,common:Pg,cube_uv_reflection_fragment:Lg,defaultnormal_vertex:Dg,displacementmap_pars_vertex:Ug,displacementmap_vertex:Ng,emissivemap_fragment:Fg,emissivemap_pars_fragment:Og,colorspace_fragment:Bg,colorspace_pars_fragment:zg,envmap_fragment:kg,envmap_common_pars_fragment:Hg,envmap_pars_fragment:Vg,envmap_pars_vertex:Gg,envmap_physical_pars_fragment:e0,envmap_vertex:Wg,fog_vertex:Xg,fog_pars_vertex:qg,fog_fragment:Yg,fog_pars_fragment:Kg,gradientmap_pars_fragment:Zg,lightmap_pars_fragment:Jg,lights_lambert_fragment:$g,lights_lambert_pars_fragment:jg,lights_pars_begin:Qg,lights_toon_fragment:t0,lights_toon_pars_fragment:n0,lights_phong_fragment:i0,lights_phong_pars_fragment:s0,lights_physical_fragment:r0,lights_physical_pars_fragment:o0,lights_fragment_begin:a0,lights_fragment_maps:c0,lights_fragment_end:l0,logdepthbuf_fragment:h0,logdepthbuf_pars_fragment:u0,logdepthbuf_pars_vertex:f0,logdepthbuf_vertex:d0,map_fragment:p0,map_pars_fragment:m0,map_particle_fragment:g0,map_particle_pars_fragment:x0,metalnessmap_fragment:_0,metalnessmap_pars_fragment:y0,morphinstance_vertex:v0,morphcolor_vertex:M0,morphnormal_vertex:b0,morphtarget_pars_vertex:S0,morphtarget_vertex:E0,normal_fragment_begin:w0,normal_fragment_maps:T0,normal_pars_fragment:A0,normal_pars_vertex:R0,normal_vertex:C0,normalmap_pars_fragment:I0,clearcoat_normal_fragment_begin:P0,clearcoat_normal_fragment_maps:L0,clearcoat_pars_fragment:D0,iridescence_pars_fragment:U0,opaque_fragment:N0,packing:F0,premultiplied_alpha_fragment:O0,project_vertex:B0,dithering_fragment:z0,dithering_pars_fragment:k0,roughnessmap_fragment:H0,roughnessmap_pars_fragment:V0,shadowmap_pars_fragment:G0,shadowmap_pars_vertex:W0,shadowmap_vertex:X0,shadowmask_pars_fragment:q0,skinbase_vertex:Y0,skinning_pars_vertex:K0,skinning_vertex:Z0,skinnormal_vertex:J0,specularmap_fragment:$0,specularmap_pars_fragment:j0,tonemapping_fragment:Q0,tonemapping_pars_fragment:ex,transmission_fragment:tx,transmission_pars_fragment:nx,uv_pars_fragment:ix,uv_pars_vertex:sx,uv_vertex:rx,worldpos_vertex:ox,background_vert:ax,background_frag:cx,backgroundCube_vert:lx,backgroundCube_frag:hx,cube_vert:ux,cube_frag:fx,depth_vert:dx,depth_frag:px,distanceRGBA_vert:mx,distanceRGBA_frag:gx,equirect_vert:xx,equirect_frag:_x,linedashed_vert:yx,linedashed_frag:vx,meshbasic_vert:Mx,meshbasic_frag:bx,meshlambert_vert:Sx,meshlambert_frag:Ex,meshmatcap_vert:wx,meshmatcap_frag:Tx,meshnormal_vert:Ax,meshnormal_frag:Rx,meshphong_vert:Cx,meshphong_frag:Ix,meshphysical_vert:Px,meshphysical_frag:Lx,meshtoon_vert:Dx,meshtoon_frag:Ux,points_vert:Nx,points_frag:Fx,shadow_vert:Ox,shadow_frag:Bx,sprite_vert:zx,sprite_frag:kx},fe={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},ai={basic:{uniforms:Jt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Jt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new ce(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Jt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Jt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Jt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new ce(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Jt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Jt([fe.points,fe.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Jt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Jt([fe.common,fe.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Jt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Jt([fe.sprite,fe.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:Jt([fe.common,fe.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:Jt([fe.lights,fe.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};ai.physical={uniforms:Jt([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var kc={r:0,b:0,g:0},Bs=new fn,Hx=new ve;function Vx(r,e,t,n,i,s,o){let a=new ce(0),c=s===!0?0:1,l,h,u=null,f=0,d=null;function g(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function x(_){let y=!1,M=g(_);M===null?p(a,c):M&&M.isColor&&(p(M,1),y=!0);let b=r.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(_,y){let M=g(y);M&&(M.isCubeTexture||M.mapping===Ro)?(h===void 0&&(h=new ht(new qi(1,1,1),new St({name:"BackgroundCubeMaterial",uniforms:Fs(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:Ot,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Bs.copy(y.backgroundRotation),Bs.x*=-1,Bs.y*=-1,Bs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Bs.y*=-1,Bs.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Hx.makeRotationFromEuler(Bs)),h.material.toneMapped=tt.getTransfer(M.colorSpace)!==dt,(u!==M||f!==M.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=r.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ht(new bn(2,2),new St({name:"BackgroundMaterial",uniforms:Fs(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=tt.getTransfer(M.colorSpace)!==dt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,d=r.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,y){_.getRGB(kc,Ch(r)),n.buffers.color.setClear(kc.r,kc.g,kc.b,y,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:x,addToRenderList:m,dispose:v}}function Gx(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null),s=i,o=!1;function a(S,I,U,N,C){let O=!1,B=u(N,U,I);s!==B&&(s=B,l(s.object)),O=d(S,N,U,C),O&&g(S,N,U,C),C!==null&&e.update(C,r.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,y(S,I,U,N),C!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function c(){return r.createVertexArray()}function l(S){return r.bindVertexArray(S)}function h(S){return r.deleteVertexArray(S)}function u(S,I,U){let N=U.wireframe===!0,C=n[S.id];C===void 0&&(C={},n[S.id]=C);let O=C[I.id];O===void 0&&(O={},C[I.id]=O);let B=O[N];return B===void 0&&(B=f(c()),O[N]=B),B}function f(S){let I=[],U=[],N=[];for(let C=0;C<t;C++)I[C]=0,U[C]=0,N[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:N,object:S,attributes:{},index:null}}function d(S,I,U,N){let C=s.attributes,O=I.attributes,B=0,X=U.getAttributes();for(let H in X)if(X[H].location>=0){let re=C[H],pe=O[H];if(pe===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(pe=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(pe=S.instanceColor)),re===void 0||re.attribute!==pe||pe&&re.data!==pe.data)return!0;B++}return s.attributesNum!==B||s.index!==N}function g(S,I,U,N){let C={},O=I.attributes,B=0,X=U.getAttributes();for(let H in X)if(X[H].location>=0){let re=O[H];re===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(re=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(re=S.instanceColor));let pe={};pe.attribute=re,re&&re.data&&(pe.data=re.data),C[H]=pe,B++}s.attributes=C,s.attributesNum=B,s.index=N}function x(){let S=s.newAttributes;for(let I=0,U=S.length;I<U;I++)S[I]=0}function m(S){p(S,0)}function p(S,I){let U=s.newAttributes,N=s.enabledAttributes,C=s.attributeDivisors;U[S]=1,N[S]===0&&(r.enableVertexAttribArray(S),N[S]=1),C[S]!==I&&(r.vertexAttribDivisor(S,I),C[S]=I)}function v(){let S=s.newAttributes,I=s.enabledAttributes;for(let U=0,N=I.length;U<N;U++)I[U]!==S[U]&&(r.disableVertexAttribArray(U),I[U]=0)}function _(S,I,U,N,C,O,B){B===!0?r.vertexAttribIPointer(S,I,U,C,O):r.vertexAttribPointer(S,I,U,N,C,O)}function y(S,I,U,N){x();let C=N.attributes,O=U.getAttributes(),B=I.defaultAttributeValues;for(let X in O){let H=O[X];if(H.location>=0){let j=C[X];if(j===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(j=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(j=S.instanceColor)),j!==void 0){let re=j.normalized,pe=j.itemSize,Le=e.get(j);if(Le===void 0)continue;let $e=Le.buffer,nt=Le.type,Ye=Le.bytesPerElement,Z=nt===r.INT||nt===r.UNSIGNED_INT||j.gpuType===ic;if(j.isInterleavedBufferAttribute){let q=j.data,ie=q.stride,be=j.offset;if(q.isInstancedInterleavedBuffer){for(let ue=0;ue<H.locationSize;ue++)p(H.location+ue,q.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ue=0;ue<H.locationSize;ue++)m(H.location+ue);r.bindBuffer(r.ARRAY_BUFFER,$e);for(let ue=0;ue<H.locationSize;ue++)_(H.location+ue,pe/H.locationSize,nt,re,ie*Ye,(be+pe/H.locationSize*ue)*Ye,Z)}else{if(j.isInstancedBufferAttribute){for(let q=0;q<H.locationSize;q++)p(H.location+q,j.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let q=0;q<H.locationSize;q++)m(H.location+q);r.bindBuffer(r.ARRAY_BUFFER,$e);for(let q=0;q<H.locationSize;q++)_(H.location+q,pe/H.locationSize,nt,re,pe*Ye,pe/H.locationSize*q*Ye,Z)}}else if(B!==void 0){let re=B[X];if(re!==void 0)switch(re.length){case 2:r.vertexAttrib2fv(H.location,re);break;case 3:r.vertexAttrib3fv(H.location,re);break;case 4:r.vertexAttrib4fv(H.location,re);break;default:r.vertexAttrib1fv(H.location,re)}}}}v()}function M(){R();for(let S in n){let I=n[S];for(let U in I){let N=I[U];for(let C in N)h(N[C].object),delete N[C];delete I[U]}delete n[S]}}function b(S){if(n[S.id]===void 0)return;let I=n[S.id];for(let U in I){let N=I[U];for(let C in N)h(N[C].object),delete N[C];delete I[U]}delete n[S.id]}function T(S){for(let I in n){let U=n[I];if(U[S.id]===void 0)continue;let N=U[S.id];for(let C in N)h(N[C].object),delete N[C];delete U[S.id]}}function R(){E(),o=!0,s!==i&&(s=i,l(s.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:E,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Wx(r,e,t){let n;function i(l){n=l}function s(l,h){r.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(r.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Xx(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(T){return!(T!==Sn&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let R=T===Yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==qn&&n.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Dn&&!R)}function c(T){if(T==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),_=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,b=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:M,maxSamples:b}}function qx(r){let e=this,t=null,n=0,i=!1,s=!1,o=new Zn,a=new qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):l();else{let v=s?0:n,_=v*4,y=p.clippingState||null;c.value=y,y=h(g,f,_,d);for(let M=0;M!==_;++M)y[M]=t[M];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,y=d;_!==x;++_,y+=4)o.copy(u[_]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Yx(r){let e=new WeakMap;function t(o,a){return a===ec?o.mapping=Ds:a===tc&&(o.mapping=Us),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ec||a===tc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Da(c.height);return l.fromEquirectangularTexture(r,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Dr=4,kd=[.125,.215,.35,.446,.526,.582],Hs=20,Dh=new Ps,Hd=new ce,Uh=null,Nh=0,Fh=0,Oh=!1,ks=(1+Math.sqrt(5))/2,Lr=1/ks,Vd=[new D(-ks,Lr,0),new D(ks,Lr,0),new D(-Lr,0,ks),new D(Lr,0,ks),new D(0,ks,-Lr),new D(0,ks,Lr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Kx=new D,Gc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,s={}){let{size:o=256,position:a=Kx}=s;Uh=this._renderer.getRenderTarget(),Nh=this._renderer.getActiveCubeFace(),Fh=this._renderer.getActiveMipmapLevel(),Oh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Uh,Nh,Fh),this._renderer.xr.enabled=Oh,e.scissorTest=!1,Hc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ds||e.mapping===Us?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Uh=this._renderer.getRenderTarget(),Nh=this._renderer.getActiveCubeFace(),Fh=this._renderer.getActiveMipmapLevel(),Oh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Nt,minFilter:Nt,generateMipmaps:!1,type:Yn,format:Sn,colorSpace:Wt,depthBuffer:!1},i=Gd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gd(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zx(s)),this._blurMaterial=Jx(s,e,t)}return i}_compileMaterial(e){let t=new ht(this._lodPlanes[0],e);this._renderer.compile(t,Dh)}_sceneToCubeUV(e,t,n,i,s){let c=new Dt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Hd),u.toneMapping=Ii,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let x=new Xt({name:"PMREM.Background",side:Ot,depthWrite:!1,depthTest:!1}),m=new ht(new qi,x),p=!1,v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,p=!0):(x.color.copy(Hd),p=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(c.up.set(0,l[_],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[_],s.y,s.z)):y===1?(c.up.set(0,0,l[_]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[_],s.z)):(c.up.set(0,l[_],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[_]));let M=this._cubeSize;Hc(i,y*M,_>2?M:0,M,M),u.setRenderTarget(i),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Ds||e.mapping===Us;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wd());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new ht(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Hc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Dh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Vd[(i-s-1)%Vd.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,i,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ht(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Hs-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):Hs;m>Hs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Hs}`);let p=[],v=0;for(let T=0;T<Hs;++T){let R=T/x,E=Math.exp(-R*R/2);p.push(E),T===0?v+=E:T<m&&(v+=2*E)}for(let T=0;T<p.length;T++)p[T]=p[T]/v;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let y=this._sizeLods[i],M=3*y*(i>_-Dr?i-_+Dr:0),b=4*(this._cubeSize-y);Hc(t,M,b,3*y,2*y),c.setRenderTarget(t),c.render(u,Dh)}};function Zx(r){let e=[],t=[],n=[],i=r,s=r-Dr+1+kd.length;for(let o=0;o<s;o++){let a=Math.pow(2,i);t.push(a);let c=1/a;o>r-Dr?c=kd[o-r+Dr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*d),_=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let b=0;b<d;b++){let T=b%3*2/3-1,R=b>2?0:-1,E=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];v.set(E,x*g*b),_.set(f,m*g*b);let S=[b,b,b,b,b,b];y.set(S,p*g*b)}let M=new pt;M.setAttribute("position",new Fe(v,x)),M.setAttribute("uv",new Fe(_,m)),M.setAttribute("faceIndex",new Fe(y,p)),e.push(M),i>Dr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Gd(r,e,t){let n=new hn(r,e,t);return n.texture.mapping=Ro,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Hc(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Jx(r,e,t){let n=new Float32Array(Hs),i=new D(0,1,0);return new St({name:"SphericalGaussianBlur",defines:{n:Hs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Yh(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Wd(){return new St({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yh(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Xd(){return new St({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Yh(){return`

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
	`}function $x(r){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===ec||c===tc,h=c===Ds||c===Us;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Gc(r)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new Gc(r)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function jx(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&mr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Qx(r,e,t,n){let i={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete i[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],r.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let _=0,y=v.length;_<y;_+=3){let M=v[_+0],b=v[_+1],T=v[_+2];f.push(M,b,b,T,T,M)}}else if(g!==void 0){let v=g.array;x=g.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let M=_+0,b=_+1,T=_+2;f.push(M,b,b,T,T,M)}}else return;let m=new(Rh(f)?uo:ho)(f,1);m.version=x;let p=s.get(u);p&&e.remove(p),s.set(u,m)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function e_(r,e,t){let n;function i(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,d){r.drawElements(n,d,s,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(r.drawElementsInstanced(n,d,s,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*x[v];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function t_(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function n_(r,e,t){let n=new WeakMap,i=new it;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let E=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let y=a.attributes.position.count*_,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*M*4*u),T=new ao(b,y,M,u);T.type=Dn,T.needsUpdate=!0;let R=_*4;for(let S=0;S<u;S++){let I=m[S],U=p[S],N=v[S],C=y*M*4*S;for(let O=0;O<I.count;O++){let B=O*R;d===!0&&(i.fromBufferAttribute(I,O),b[C+B+0]=i.x,b[C+B+1]=i.y,b[C+B+2]=i.z,b[C+B+3]=0),g===!0&&(i.fromBufferAttribute(U,O),b[C+B+4]=i.x,b[C+B+5]=i.y,b[C+B+6]=i.z,b[C+B+7]=0),x===!0&&(i.fromBufferAttribute(N,O),b[C+B+8]=i.x,b[C+B+9]=i.y,b[C+B+10]=i.z,b[C+B+11]=N.itemSize===4?i.w:1)}}f={count:u,texture:T,size:new ze(y,M)},n.set(a,f),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(r,"morphTargetBaseInfluence",g),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function i_(r,e,t,n){let i=new WeakMap;function s(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var hp=new Ft,qd=new go(1,1),up=new ao,fp=new Pa,dp=new fo,Yd=[],Kd=[],Zd=new Float32Array(16),Jd=new Float32Array(9),$d=new Float32Array(4);function Nr(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=Yd[i];if(s===void 0&&(s=new Float32Array(i),Yd[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function Bt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function zt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Xc(r,e){let t=Kd[e];t===void 0&&(t=new Int32Array(e),Kd[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function s_(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function r_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;r.uniform2fv(this.addr,e),zt(t,e)}}function o_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;r.uniform3fv(this.addr,e),zt(t,e)}}function a_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;r.uniform4fv(this.addr,e),zt(t,e)}}function c_(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,n))return;$d.set(n),r.uniformMatrix2fv(this.addr,!1,$d),zt(t,n)}}function l_(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,n))return;Jd.set(n),r.uniformMatrix3fv(this.addr,!1,Jd),zt(t,n)}}function h_(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,n))return;Zd.set(n),r.uniformMatrix4fv(this.addr,!1,Zd),zt(t,n)}}function u_(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function f_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;r.uniform2iv(this.addr,e),zt(t,e)}}function d_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;r.uniform3iv(this.addr,e),zt(t,e)}}function p_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;r.uniform4iv(this.addr,e),zt(t,e)}}function m_(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function g_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;r.uniform2uiv(this.addr,e),zt(t,e)}}function x_(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;r.uniform3uiv(this.addr,e),zt(t,e)}}function __(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;r.uniform4uiv(this.addr,e),zt(t,e)}}function y_(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(qd.compareFunction=wh,s=qd):s=hp,t.setTexture2D(e||s,i)}function v_(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||fp,i)}function M_(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||dp,i)}function b_(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||up,i)}function S_(r){switch(r){case 5126:return s_;case 35664:return r_;case 35665:return o_;case 35666:return a_;case 35674:return c_;case 35675:return l_;case 35676:return h_;case 5124:case 35670:return u_;case 35667:case 35671:return f_;case 35668:case 35672:return d_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return g_;case 36295:return x_;case 36296:return __;case 35678:case 36198:case 36298:case 36306:case 35682:return y_;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return M_;case 36289:case 36303:case 36311:case 36292:return b_}}function E_(r,e){r.uniform1fv(this.addr,e)}function w_(r,e){let t=Nr(e,this.size,2);r.uniform2fv(this.addr,t)}function T_(r,e){let t=Nr(e,this.size,3);r.uniform3fv(this.addr,t)}function A_(r,e){let t=Nr(e,this.size,4);r.uniform4fv(this.addr,t)}function R_(r,e){let t=Nr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function C_(r,e){let t=Nr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function I_(r,e){let t=Nr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function P_(r,e){r.uniform1iv(this.addr,e)}function L_(r,e){r.uniform2iv(this.addr,e)}function D_(r,e){r.uniform3iv(this.addr,e)}function U_(r,e){r.uniform4iv(this.addr,e)}function N_(r,e){r.uniform1uiv(this.addr,e)}function F_(r,e){r.uniform2uiv(this.addr,e)}function O_(r,e){r.uniform3uiv(this.addr,e)}function B_(r,e){r.uniform4uiv(this.addr,e)}function z_(r,e,t){let n=this.cache,i=e.length,s=Xc(t,i);Bt(n,s)||(r.uniform1iv(this.addr,s),zt(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||hp,s[o])}function k_(r,e,t){let n=this.cache,i=e.length,s=Xc(t,i);Bt(n,s)||(r.uniform1iv(this.addr,s),zt(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||fp,s[o])}function H_(r,e,t){let n=this.cache,i=e.length,s=Xc(t,i);Bt(n,s)||(r.uniform1iv(this.addr,s),zt(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||dp,s[o])}function V_(r,e,t){let n=this.cache,i=e.length,s=Xc(t,i);Bt(n,s)||(r.uniform1iv(this.addr,s),zt(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||up,s[o])}function G_(r){switch(r){case 5126:return E_;case 35664:return w_;case 35665:return T_;case 35666:return A_;case 35674:return R_;case 35675:return C_;case 35676:return I_;case 5124:case 35670:return P_;case 35667:case 35671:return L_;case 35668:case 35672:return D_;case 35669:case 35673:return U_;case 5125:return N_;case 36294:return F_;case 36295:return O_;case 36296:return B_;case 35678:case 36198:case 36298:case 36306:case 35682:return z_;case 35679:case 36299:case 36307:return k_;case 35680:case 36300:case 36308:case 36293:return H_;case 36289:case 36303:case 36311:case 36292:return V_}}var zh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=S_(t.type)}},kh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=G_(t.type)}},Hh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(e,t[a.id],n)}}},Bh=/(\w+)(\])?(\[|\.)?/g;function jd(r,e){r.seq.push(e),r.map[e.id]=e}function W_(r,e,t){let n=r.name,i=n.length;for(Bh.lastIndex=0;;){let s=Bh.exec(n),o=Bh.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){jd(t,l===void 0?new zh(a,r,e):new kh(a,r,e));break}else{let u=t.map[a];u===void 0&&(u=new Hh(a),jd(t,u)),t=u}}}var Ur=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);W_(s,o,this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Qd(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var X_=37297,q_=0;function Y_(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var ep=new qe;function K_(r){tt._getMatrix(ep,tt.workingColorSpace,r);let e=`mat3( ${ep.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(r)){case ro:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function tp(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Y_(r.getShaderSource(e),a)}else return s}function Z_(r,e){let t=K_(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function J_(r,e){let t;switch(e){case dd:t="Linear";break;case pd:t="Reinhard";break;case md:t="Cineon";break;case gd:t="ACESFilmic";break;case _d:t="AgX";break;case yd:t="Neutral";break;case xd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vc=new D;function $_(){tt.getLuminanceCoefficients(Vc);let r=Vc.x.toFixed(4),e=Vc.y.toFixed(4),t=Vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function j_(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Uo).join(`
`)}function Q_(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ey(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function Uo(r){return r!==""}function np(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ip(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ty=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vh(r){return r.replace(ty,iy)}var ny=new Map;function iy(r,e){let t=Je[e];if(t===void 0){let n=ny.get(e);if(n!==void 0)t=Je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Vh(t)}var sy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sp(r){return r.replace(sy,ry)}function ry(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function rp(r){let e=`precision ${r.precision} float;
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
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function oy(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===fh?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===qa?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===oi&&(e="SHADOWMAP_TYPE_VSM"),e}function ay(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Ds:case Us:e="ENVMAP_TYPE_CUBE";break;case Ro:e="ENVMAP_TYPE_CUBE_UV";break}return e}function cy(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Us:e="ENVMAP_MODE_REFRACTION";break}return e}function ly(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case mh:e="ENVMAP_BLENDING_MULTIPLY";break;case ud:e="ENVMAP_BLENDING_MIX";break;case fd:e="ENVMAP_BLENDING_ADD";break}return e}function hy(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function uy(r,e,t,n){let i=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=oy(t),l=ay(t),h=cy(t),u=ly(t),f=hy(t),d=j_(t),g=Q_(s),x=i.createProgram(),m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Uo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Uo).join(`
`),p.length>0&&(p+=`
`)):(m=[rp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Uo).join(`
`),p=[rp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ii?"#define TONE_MAPPING":"",t.toneMapping!==Ii?Je.tonemapping_pars_fragment:"",t.toneMapping!==Ii?J_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,Z_("linearToOutputTexel",t.outputColorSpace),$_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Uo).join(`
`)),o=Vh(o),o=np(o,t),o=ip(o,t),a=Vh(a),a=np(a,t),a=ip(a,t),o=sp(o),a=sp(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Th?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=v+m+o,y=v+p+a,M=Qd(i,i.VERTEX_SHADER,_),b=Qd(i,i.FRAGMENT_SHADER,y);i.attachShader(x,M),i.attachShader(x,b),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function T(I){if(r.debug.checkShaderErrors){let U=i.getProgramInfoLog(x)||"",N=i.getShaderInfoLog(M)||"",C=i.getShaderInfoLog(b)||"",O=U.trim(),B=N.trim(),X=C.trim(),H=!0,j=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(H=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,x,M,b);else{let re=tp(i,M,"vertex"),pe=tp(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+O+`
`+re+`
`+pe)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(B===""||X==="")&&(j=!1);j&&(I.diagnostics={runnable:H,programLog:O,vertexShader:{log:B,prefix:m},fragmentShader:{log:X,prefix:p}})}i.deleteShader(M),i.deleteShader(b),R=new Ur(i,x),E=ey(i,x)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(x,X_)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=q_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=b,this}var fy=0,Gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Wh(e),t.set(e,n)),n}},Wh=class{constructor(e){this.id=fy++,this.code=e,this.usedTimes=0}};function dy(r,e,t,n,i,s,o){let a=new co,c=new Gh,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return l.add(E),E===0?"uv":`uv${E}`}function m(E,S,I,U,N){let C=U.fog,O=N.geometry,B=E.isMeshStandardMaterial?U.environment:null,X=(E.isMeshStandardMaterial?t:e).get(E.envMap||B),H=X&&X.mapping===Ro?X.image.height:null,j=g[E.type];E.precision!==null&&(d=i.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));let re=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,pe=re!==void 0?re.length:0,Le=0;O.morphAttributes.position!==void 0&&(Le=1),O.morphAttributes.normal!==void 0&&(Le=2),O.morphAttributes.color!==void 0&&(Le=3);let $e,nt,Ye,Z;if(j){let ut=ai[j];$e=ut.vertexShader,nt=ut.fragmentShader}else $e=E.vertexShader,nt=E.fragmentShader,c.update(E),Ye=c.getVertexShaderID(E),Z=c.getFragmentShaderID(E);let q=r.getRenderTarget(),ie=r.state.buffers.depth.getReversed(),be=N.isInstancedMesh===!0,ue=N.isBatchedMesh===!0,Ie=!!E.map,yt=!!E.matcap,L=!!X,xe=!!E.aoMap,ge=!!E.lightMap,le=!!E.bumpMap,Q=!!E.normalMap,Oe=!!E.displacementMap,te=!!E.emissiveMap,Ce=!!E.metalnessMap,rt=!!E.roughnessMap,Ze=E.anisotropy>0,P=E.clearcoat>0,w=E.dispersion>0,V=E.iridescence>0,K=E.sheen>0,$=E.transmission>0,Y=Ze&&!!E.anisotropyMap,Te=P&&!!E.clearcoatMap,he=P&&!!E.clearcoatNormalMap,Pe=P&&!!E.clearcoatRoughnessMap,De=V&&!!E.iridescenceMap,oe=V&&!!E.iridescenceThicknessMap,Me=K&&!!E.sheenColorMap,He=K&&!!E.sheenRoughnessMap,Ue=!!E.specularMap,_e=!!E.specularColorMap,Ke=!!E.specularIntensityMap,F=$&&!!E.transmissionMap,ae=$&&!!E.thicknessMap,me=!!E.gradientMap,we=!!E.alphaMap,ne=E.alphaTest>0,J=!!E.alphaHash,Re=!!E.extensions,We=Ii;E.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(We=r.toneMapping);let vt={shaderID:j,shaderType:E.type,shaderName:E.name,vertexShader:$e,fragmentShader:nt,defines:E.defines,customVertexShaderID:Ye,customFragmentShaderID:Z,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:ue,batchingColor:ue&&N._colorsTexture!==null,instancing:be,instancingColor:be&&N.instanceColor!==null,instancingMorph:be&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:q===null?r.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Wt,alphaToCoverage:!!E.alphaToCoverage,map:Ie,matcap:yt,envMap:L,envMapMode:L&&X.mapping,envMapCubeUVHeight:H,aoMap:xe,lightMap:ge,bumpMap:le,normalMap:Q,displacementMap:f&&Oe,emissiveMap:te,normalMapObjectSpace:Q&&E.normalMapType===Td,normalMapTangentSpace:Q&&E.normalMapType===zc,metalnessMap:Ce,roughnessMap:rt,anisotropy:Ze,anisotropyMap:Y,clearcoat:P,clearcoatMap:Te,clearcoatNormalMap:he,clearcoatRoughnessMap:Pe,dispersion:w,iridescence:V,iridescenceMap:De,iridescenceThicknessMap:oe,sheen:K,sheenColorMap:Me,sheenRoughnessMap:He,specularMap:Ue,specularColorMap:_e,specularIntensityMap:Ke,transmission:$,transmissionMap:F,thicknessMap:ae,gradientMap:me,opaque:E.transparent===!1&&E.blending===vi&&E.alphaToCoverage===!1,alphaMap:we,alphaTest:ne,alphaHash:J,combine:E.combine,mapUv:Ie&&x(E.map.channel),aoMapUv:xe&&x(E.aoMap.channel),lightMapUv:ge&&x(E.lightMap.channel),bumpMapUv:le&&x(E.bumpMap.channel),normalMapUv:Q&&x(E.normalMap.channel),displacementMapUv:Oe&&x(E.displacementMap.channel),emissiveMapUv:te&&x(E.emissiveMap.channel),metalnessMapUv:Ce&&x(E.metalnessMap.channel),roughnessMapUv:rt&&x(E.roughnessMap.channel),anisotropyMapUv:Y&&x(E.anisotropyMap.channel),clearcoatMapUv:Te&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:he&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:He&&x(E.sheenRoughnessMap.channel),specularMapUv:Ue&&x(E.specularMap.channel),specularColorMapUv:_e&&x(E.specularColorMap.channel),specularIntensityMapUv:Ke&&x(E.specularIntensityMap.channel),transmissionMapUv:F&&x(E.transmissionMap.channel),thicknessMapUv:ae&&x(E.thicknessMap.channel),alphaMapUv:we&&x(E.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Q||Ze),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!O.attributes.uv&&(Ie||we),fog:!!C,useFog:E.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ie,skinning:N.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Le,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:r.shadowMap.enabled&&I.length>0,shadowMapType:r.shadowMap.type,toneMapping:We,decodeVideoTexture:Ie&&E.map.isVideoTexture===!0&&tt.getTransfer(E.map.colorSpace)===dt,decodeVideoTextureEmissive:te&&E.emissiveMap.isVideoTexture===!0&&tt.getTransfer(E.emissiveMap.colorSpace)===dt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Ct,flipSided:E.side===Ot,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Re&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&E.extensions.multiDraw===!0||ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return vt.vertexUv1s=l.has(1),vt.vertexUv2s=l.has(2),vt.vertexUv3s=l.has(3),l.clear(),vt}function p(E){let S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(let I in E.defines)S.push(I),S.push(E.defines[I]);return E.isRawShaderMaterial===!1&&(v(S,E),_(S,E),S.push(r.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function v(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function _(E,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),E.push(a.mask)}function y(E){let S=g[E.type],I;if(S){let U=ai[S];I=Os.clone(U.uniforms)}else I=E.uniforms;return I}function M(E,S){let I;for(let U=0,N=h.length;U<N;U++){let C=h[U];if(C.cacheKey===S){I=C,++I.usedTimes;break}}return I===void 0&&(I=new uy(r,S,E,s),h.push(I)),I}function b(E){if(--E.usedTimes===0){let S=h.indexOf(E);h[S]=h[h.length-1],h.pop(),E.destroy()}}function T(E){c.remove(E)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:M,releaseProgram:b,releaseShaderCache:T,programs:h,dispose:R}}function py(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,c){r.get(o)[a]=c}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function my(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function op(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function ap(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,d,g,x,m){let p=r[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},r[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function c(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||my),n.length>1&&n.sort(f||op),i.length>1&&i.sort(f||op)}function h(){for(let u=e,f=r.length;u<f;u++){let d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:c,finish:h,sort:l}}function gy(){let r=new WeakMap;function e(n,i){let s=r.get(n),o;return s===void 0?(o=new ap,r.set(n,[o])):i>=s.length?(o=new ap,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function xy(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new ce};break;case"SpotLight":t={position:new D,direction:new D,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":t={color:new ce,position:new D,halfWidth:new D,halfHeight:new D};break}return r[e.id]=t,t}}}function _y(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var yy=0;function vy(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function My(r){let e=new xy,t=_y(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let i=new D,s=new ve,o=new ve;function a(l){let h=0,u=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,v=0,_=0,y=0,M=0,b=0,T=0;l.sort(vy);for(let E=0,S=l.length;E<S;E++){let I=l[E],U=I.color,N=I.intensity,C=I.distance,O=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=U.r*N,u+=U.g*N,f+=U.b*N;else if(I.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(I.sh.coefficients[B],N);T++}else if(I.isDirectionalLight){let B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,H=t.get(I);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=I.shadow.matrix,v++}n.directional[d]=B,d++}else if(I.isSpotLight){let B=e.get(I);B.position.setFromMatrixPosition(I.matrixWorld),B.color.copy(U).multiplyScalar(N),B.distance=C,B.coneCos=Math.cos(I.angle),B.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),B.decay=I.decay,n.spot[x]=B;let X=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,X.updateMatrices(I),I.castShadow&&b++),n.spotLightMatrix[x]=X.matrix,I.castShadow){let H=t.get(I);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=O,y++}x++}else if(I.isRectAreaLight){let B=e.get(I);B.color.copy(U).multiplyScalar(N),B.halfWidth.set(I.width*.5,0,0),B.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=B,m++}else if(I.isPointLight){let B=e.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),B.distance=I.distance,B.decay=I.decay,I.castShadow){let X=I.shadow,H=t.get(I);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,H.shadowCameraNear=X.camera.near,H.shadowCameraFar=X.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=I.shadow.matrix,_++}n.point[g]=B,g++}else if(I.isHemisphereLight){let B=e.get(I);B.skyColor.copy(I.color).multiplyScalar(N),B.groundColor.copy(I.groundColor).multiplyScalar(N),n.hemi[p]=B,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==v||R.numPointShadows!==_||R.numSpotShadows!==y||R.numSpotMaps!==M||R.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+M-b,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=T,R.directionalLength=d,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=v,R.numPointShadows=_,R.numSpotShadows=y,R.numSpotMaps=M,R.numLightProbes=T,n.version=yy++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let _=l[p];if(_.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),u++}else if(_.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),o.identity(),s.copy(_.matrixWorld),s.premultiply(m),o.extractRotation(s),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function cp(r){let e=new My(r),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function by(r){let e=new WeakMap;function t(i,s=0){let o=e.get(i),a;return o===void 0?(a=new cp(r),e.set(i,[a])):s>=o.length?(a=new cp(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Sy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ey=`uniform sampler2D shadow_pass;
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
}`;function wy(r,e,t){let n=new Mr,i=new ze,s=new ze,o=new it,a=new Oa({depthPacking:wd}),c=new Ba,l={},h=t.maxTextureSize,u={[vn]:Ot,[Ot]:vn,[Ct]:Ct},f=new St({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:Sy,fragmentShader:Ey}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new pt;g.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ht(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fh;let p=this.type;this.render=function(b,T,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let E=r.getRenderTarget(),S=r.getActiveCubeFace(),I=r.getActiveMipmapLevel(),U=r.state;U.setBlending(Ci),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let N=p!==oi&&this.type===oi,C=p===oi&&this.type!==oi;for(let O=0,B=b.length;O<B;O++){let X=b[O],H=X.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let j=H.getFrameExtents();if(i.multiply(j),s.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/j.x),i.x=s.x*j.x,H.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/j.y),i.y=s.y*j.y,H.mapSize.y=s.y)),H.map===null||N===!0||C===!0){let pe=this.type!==oi?{minFilter:Gt,magFilter:Gt}:{};H.map!==null&&H.map.dispose(),H.map=new hn(i.x,i.y,pe),H.map.texture.name=X.name+".shadowMap",H.camera.updateProjectionMatrix()}r.setRenderTarget(H.map),r.clear();let re=H.getViewportCount();for(let pe=0;pe<re;pe++){let Le=H.getViewport(pe);o.set(s.x*Le.x,s.y*Le.y,s.x*Le.z,s.y*Le.w),U.viewport(o),H.updateMatrices(X,pe),n=H.getFrustum(),y(T,R,H.camera,X,this.type)}H.isPointLightShadow!==!0&&this.type===oi&&v(H,R),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(E,S,I)};function v(b,T){let R=e.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new hn(i.x,i.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(T,null,R,f,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(T,null,R,d,x,null)}function _(b,T,R,E){let S=null,I=R.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)S=I;else if(S=R.isPointLight===!0?c:a,r.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let U=S.uuid,N=T.uuid,C=l[U];C===void 0&&(C={},l[U]=C);let O=C[N];O===void 0&&(O=S.clone(),C[N]=O,T.addEventListener("dispose",M)),S=O}if(S.visible=T.visible,S.wireframe=T.wireframe,E===oi?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:u[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let U=r.properties.get(S);U.light=R}return S}function y(b,T,R,E,S){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===oi)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,b.matrixWorld);let N=e.update(b),C=b.material;if(Array.isArray(C)){let O=N.groups;for(let B=0,X=O.length;B<X;B++){let H=O[B],j=C[H.materialIndex];if(j&&j.visible){let re=_(b,j,E,S);b.onBeforeShadow(r,b,T,R,N,re,H),r.renderBufferDirect(R,null,N,re,b,H),b.onAfterShadow(r,b,T,R,N,re,H)}}}else if(C.visible){let O=_(b,C,E,S);b.onBeforeShadow(r,b,T,R,N,O,null),r.renderBufferDirect(R,null,N,O,b,null),b.onAfterShadow(r,b,T,R,N,O,null)}}let U=b.children;for(let N=0,C=U.length;N<C;N++)y(U[N],T,R,E,S)}function M(b){b.target.removeEventListener("dispose",M);for(let R in l){let E=l[R],S=b.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}var Ty={[Ya]:Ka,[Za]:ja,[Ja]:Qa,[gs]:$a,[Ka]:Ya,[ja]:Za,[Qa]:Ja,[$a]:gs};function Ay(r,e){function t(){let F=!1,ae=new it,me=null,we=new it(0,0,0,0);return{setMask:function(ne){me!==ne&&!F&&(r.colorMask(ne,ne,ne,ne),me=ne)},setLocked:function(ne){F=ne},setClear:function(ne,J,Re,We,vt){vt===!0&&(ne*=We,J*=We,Re*=We),ae.set(ne,J,Re,We),we.equals(ae)===!1&&(r.clearColor(ne,J,Re,We),we.copy(ae))},reset:function(){F=!1,me=null,we.set(-1,0,0,0)}}}function n(){let F=!1,ae=!1,me=null,we=null,ne=null;return{setReversed:function(J){if(ae!==J){let Re=e.get("EXT_clip_control");J?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),ae=J;let We=ne;ne=null,this.setClear(We)}},getReversed:function(){return ae},setTest:function(J){J?q(r.DEPTH_TEST):ie(r.DEPTH_TEST)},setMask:function(J){me!==J&&!F&&(r.depthMask(J),me=J)},setFunc:function(J){if(ae&&(J=Ty[J]),we!==J){switch(J){case Ya:r.depthFunc(r.NEVER);break;case Ka:r.depthFunc(r.ALWAYS);break;case Za:r.depthFunc(r.LESS);break;case gs:r.depthFunc(r.LEQUAL);break;case Ja:r.depthFunc(r.EQUAL);break;case $a:r.depthFunc(r.GEQUAL);break;case ja:r.depthFunc(r.GREATER);break;case Qa:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}we=J}},setLocked:function(J){F=J},setClear:function(J){ne!==J&&(ae&&(J=1-J),r.clearDepth(J),ne=J)},reset:function(){F=!1,me=null,we=null,ne=null,ae=!1}}}function i(){let F=!1,ae=null,me=null,we=null,ne=null,J=null,Re=null,We=null,vt=null;return{setTest:function(ut){F||(ut?q(r.STENCIL_TEST):ie(r.STENCIL_TEST))},setMask:function(ut){ae!==ut&&!F&&(r.stencilMask(ut),ae=ut)},setFunc:function(ut,ui,Kn){(me!==ut||we!==ui||ne!==Kn)&&(r.stencilFunc(ut,ui,Kn),me=ut,we=ui,ne=Kn)},setOp:function(ut,ui,Kn){(J!==ut||Re!==ui||We!==Kn)&&(r.stencilOp(ut,ui,Kn),J=ut,Re=ui,We=Kn)},setLocked:function(ut){F=ut},setClear:function(ut){vt!==ut&&(r.clearStencil(ut),vt=ut)},reset:function(){F=!1,ae=null,me=null,we=null,ne=null,J=null,Re=null,We=null,vt=null}}}let s=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,_=null,y=null,M=null,b=null,T=new ce(0,0,0),R=0,E=!1,S=null,I=null,U=null,N=null,C=null,O=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,X=0,H=r.getParameter(r.VERSION);H.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=X>=1):H.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=X>=2);let j=null,re={},pe=r.getParameter(r.SCISSOR_BOX),Le=r.getParameter(r.VIEWPORT),$e=new it().fromArray(pe),nt=new it().fromArray(Le);function Ye(F,ae,me,we){let ne=new Uint8Array(4),J=r.createTexture();r.bindTexture(F,J),r.texParameteri(F,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(F,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Re=0;Re<me;Re++)F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY?r.texImage3D(ae,0,r.RGBA,1,1,we,0,r.RGBA,r.UNSIGNED_BYTE,ne):r.texImage2D(ae+Re,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ne);return J}let Z={};Z[r.TEXTURE_2D]=Ye(r.TEXTURE_2D,r.TEXTURE_2D,1),Z[r.TEXTURE_CUBE_MAP]=Ye(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[r.TEXTURE_2D_ARRAY]=Ye(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Z[r.TEXTURE_3D]=Ye(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(r.DEPTH_TEST),o.setFunc(gs),le(!1),Q(uh),q(r.CULL_FACE),xe(Ci);function q(F){h[F]!==!0&&(r.enable(F),h[F]=!0)}function ie(F){h[F]!==!1&&(r.disable(F),h[F]=!1)}function be(F,ae){return u[F]!==ae?(r.bindFramebuffer(F,ae),u[F]=ae,F===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ae),F===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ae),!0):!1}function ue(F,ae){let me=d,we=!1;if(F){me=f.get(ae),me===void 0&&(me=[],f.set(ae,me));let ne=F.textures;if(me.length!==ne.length||me[0]!==r.COLOR_ATTACHMENT0){for(let J=0,Re=ne.length;J<Re;J++)me[J]=r.COLOR_ATTACHMENT0+J;me.length=ne.length,we=!0}}else me[0]!==r.BACK&&(me[0]=r.BACK,we=!0);we&&r.drawBuffers(me)}function Ie(F){return g!==F?(r.useProgram(F),g=F,!0):!1}let yt={[Xi]:r.FUNC_ADD,[Kf]:r.FUNC_SUBTRACT,[Zf]:r.FUNC_REVERSE_SUBTRACT};yt[Jf]=r.MIN,yt[$f]=r.MAX;let L={[jf]:r.ZERO,[Qf]:r.ONE,[ed]:r.SRC_COLOR,[Ta]:r.SRC_ALPHA,[od]:r.SRC_ALPHA_SATURATE,[sd]:r.DST_COLOR,[nd]:r.DST_ALPHA,[td]:r.ONE_MINUS_SRC_COLOR,[Aa]:r.ONE_MINUS_SRC_ALPHA,[rd]:r.ONE_MINUS_DST_COLOR,[id]:r.ONE_MINUS_DST_ALPHA,[ad]:r.CONSTANT_COLOR,[cd]:r.ONE_MINUS_CONSTANT_COLOR,[ld]:r.CONSTANT_ALPHA,[hd]:r.ONE_MINUS_CONSTANT_ALPHA};function xe(F,ae,me,we,ne,J,Re,We,vt,ut){if(F===Ci){x===!0&&(ie(r.BLEND),x=!1);return}if(x===!1&&(q(r.BLEND),x=!0),F!==Yf){if(F!==m||ut!==E){if((p!==Xi||y!==Xi)&&(r.blendEquation(r.FUNC_ADD),p=Xi,y=Xi),ut)switch(F){case vi:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ji:r.blendFunc(r.ONE,r.ONE);break;case dh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case ph:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case vi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ji:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case dh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ph:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}v=null,_=null,M=null,b=null,T.set(0,0,0),R=0,m=F,E=ut}return}ne=ne||ae,J=J||me,Re=Re||we,(ae!==p||ne!==y)&&(r.blendEquationSeparate(yt[ae],yt[ne]),p=ae,y=ne),(me!==v||we!==_||J!==M||Re!==b)&&(r.blendFuncSeparate(L[me],L[we],L[J],L[Re]),v=me,_=we,M=J,b=Re),(We.equals(T)===!1||vt!==R)&&(r.blendColor(We.r,We.g,We.b,vt),T.copy(We),R=vt),m=F,E=!1}function ge(F,ae){F.side===Ct?ie(r.CULL_FACE):q(r.CULL_FACE);let me=F.side===Ot;ae&&(me=!me),le(me),F.blending===vi&&F.transparent===!1?xe(Ci):xe(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);let we=F.stencilWrite;a.setTest(we),we&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),te(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?q(r.SAMPLE_ALPHA_TO_COVERAGE):ie(r.SAMPLE_ALPHA_TO_COVERAGE)}function le(F){S!==F&&(F?r.frontFace(r.CW):r.frontFace(r.CCW),S=F)}function Q(F){F!==Xf?(q(r.CULL_FACE),F!==I&&(F===uh?r.cullFace(r.BACK):F===qf?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ie(r.CULL_FACE),I=F}function Oe(F){F!==U&&(B&&r.lineWidth(F),U=F)}function te(F,ae,me){F?(q(r.POLYGON_OFFSET_FILL),(N!==ae||C!==me)&&(r.polygonOffset(ae,me),N=ae,C=me)):ie(r.POLYGON_OFFSET_FILL)}function Ce(F){F?q(r.SCISSOR_TEST):ie(r.SCISSOR_TEST)}function rt(F){F===void 0&&(F=r.TEXTURE0+O-1),j!==F&&(r.activeTexture(F),j=F)}function Ze(F,ae,me){me===void 0&&(j===null?me=r.TEXTURE0+O-1:me=j);let we=re[me];we===void 0&&(we={type:void 0,texture:void 0},re[me]=we),(we.type!==F||we.texture!==ae)&&(j!==me&&(r.activeTexture(me),j=me),r.bindTexture(F,ae||Z[F]),we.type=F,we.texture=ae)}function P(){let F=re[j];F!==void 0&&F.type!==void 0&&(r.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function w(){try{r.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function V(){try{r.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{r.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $(){try{r.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Y(){try{r.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Te(){try{r.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function he(){try{r.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Pe(){try{r.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function De(){try{r.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function oe(){try{r.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Me(F){$e.equals(F)===!1&&(r.scissor(F.x,F.y,F.z,F.w),$e.copy(F))}function He(F){nt.equals(F)===!1&&(r.viewport(F.x,F.y,F.z,F.w),nt.copy(F))}function Ue(F,ae){let me=l.get(ae);me===void 0&&(me=new WeakMap,l.set(ae,me));let we=me.get(F);we===void 0&&(we=r.getUniformBlockIndex(ae,F.name),me.set(F,we))}function _e(F,ae){let we=l.get(ae).get(F);c.get(ae)!==we&&(r.uniformBlockBinding(ae,we,F.__bindingPointIndex),c.set(ae,we))}function Ke(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},j=null,re={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,_=null,y=null,M=null,b=null,T=new ce(0,0,0),R=0,E=!1,S=null,I=null,U=null,N=null,C=null,$e.set(0,0,r.canvas.width,r.canvas.height),nt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:q,disable:ie,bindFramebuffer:be,drawBuffers:ue,useProgram:Ie,setBlending:xe,setMaterial:ge,setFlipSided:le,setCullFace:Q,setLineWidth:Oe,setPolygonOffset:te,setScissorTest:Ce,activeTexture:rt,bindTexture:Ze,unbindTexture:P,compressedTexImage2D:w,compressedTexImage3D:V,texImage2D:De,texImage3D:oe,updateUBOMapping:Ue,uniformBlockBinding:_e,texStorage2D:he,texStorage3D:Pe,texSubImage2D:K,texSubImage3D:$,compressedTexSubImage2D:Y,compressedTexSubImage3D:Te,scissor:Me,viewport:He,reset:Ke}}function Ry(r,e,t,n,i,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ze,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,w){return d?new OffscreenCanvas(P,w):pr("canvas")}function x(P,w,V){let K=1,$=Ze(P);if(($.width>V||$.height>V)&&(K=V/Math.max($.width,$.height)),K<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Y=Math.floor(K*$.width),Te=Math.floor(K*$.height);u===void 0&&(u=g(Y,Te));let he=w?g(Y,Te):u;return he.width=Y,he.height=Te,he.getContext("2d").drawImage(P,0,0,Y,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+Y+"x"+Te+")."),he}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){r.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(P,w,V,K,$=!1){if(P!==null){if(r[P]!==void 0)return r[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Y=w;if(w===r.RED&&(V===r.FLOAT&&(Y=r.R32F),V===r.HALF_FLOAT&&(Y=r.R16F),V===r.UNSIGNED_BYTE&&(Y=r.R8)),w===r.RED_INTEGER&&(V===r.UNSIGNED_BYTE&&(Y=r.R8UI),V===r.UNSIGNED_SHORT&&(Y=r.R16UI),V===r.UNSIGNED_INT&&(Y=r.R32UI),V===r.BYTE&&(Y=r.R8I),V===r.SHORT&&(Y=r.R16I),V===r.INT&&(Y=r.R32I)),w===r.RG&&(V===r.FLOAT&&(Y=r.RG32F),V===r.HALF_FLOAT&&(Y=r.RG16F),V===r.UNSIGNED_BYTE&&(Y=r.RG8)),w===r.RG_INTEGER&&(V===r.UNSIGNED_BYTE&&(Y=r.RG8UI),V===r.UNSIGNED_SHORT&&(Y=r.RG16UI),V===r.UNSIGNED_INT&&(Y=r.RG32UI),V===r.BYTE&&(Y=r.RG8I),V===r.SHORT&&(Y=r.RG16I),V===r.INT&&(Y=r.RG32I)),w===r.RGB_INTEGER&&(V===r.UNSIGNED_BYTE&&(Y=r.RGB8UI),V===r.UNSIGNED_SHORT&&(Y=r.RGB16UI),V===r.UNSIGNED_INT&&(Y=r.RGB32UI),V===r.BYTE&&(Y=r.RGB8I),V===r.SHORT&&(Y=r.RGB16I),V===r.INT&&(Y=r.RGB32I)),w===r.RGBA_INTEGER&&(V===r.UNSIGNED_BYTE&&(Y=r.RGBA8UI),V===r.UNSIGNED_SHORT&&(Y=r.RGBA16UI),V===r.UNSIGNED_INT&&(Y=r.RGBA32UI),V===r.BYTE&&(Y=r.RGBA8I),V===r.SHORT&&(Y=r.RGBA16I),V===r.INT&&(Y=r.RGBA32I)),w===r.RGB&&(V===r.UNSIGNED_INT_5_9_9_9_REV&&(Y=r.RGB9_E5),V===r.UNSIGNED_INT_10F_11F_11F_REV&&(Y=r.R11F_G11F_B10F)),w===r.RGBA){let Te=$?ro:tt.getTransfer(K);V===r.FLOAT&&(Y=r.RGBA32F),V===r.HALF_FLOAT&&(Y=r.RGBA16F),V===r.UNSIGNED_BYTE&&(Y=Te===dt?r.SRGB8_ALPHA8:r.RGBA8),V===r.UNSIGNED_SHORT_4_4_4_4&&(Y=r.RGBA4),V===r.UNSIGNED_SHORT_5_5_5_1&&(Y=r.RGB5_A1)}return(Y===r.R16F||Y===r.R32F||Y===r.RG16F||Y===r.RG32F||Y===r.RGBA16F||Y===r.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function y(P,w){let V;return P?w===null||w===$i||w===Rr?V=r.DEPTH24_STENCIL8:w===Dn?V=r.DEPTH32F_STENCIL8:w===Ar&&(V=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===$i||w===Rr?V=r.DEPTH_COMPONENT24:w===Dn?V=r.DEPTH_COMPONENT32F:w===Ar&&(V=r.DEPTH_COMPONENT16),V}function M(P,w){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Gt&&P.minFilter!==Nt?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function b(P){let w=P.target;w.removeEventListener("dispose",b),R(w),w.isVideoTexture&&h.delete(w)}function T(P){let w=P.target;w.removeEventListener("dispose",T),S(w)}function R(P){let w=n.get(P);if(w.__webglInit===void 0)return;let V=P.source,K=f.get(V);if(K){let $=K[w.__cacheKey];$.usedTimes--,$.usedTimes===0&&E(P),Object.keys(K).length===0&&f.delete(V)}n.remove(P)}function E(P){let w=n.get(P);r.deleteTexture(w.__webglTexture);let V=P.source,K=f.get(V);delete K[w.__cacheKey],o.memory.textures--}function S(P){let w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(w.__webglFramebuffer[K]))for(let $=0;$<w.__webglFramebuffer[K].length;$++)r.deleteFramebuffer(w.__webglFramebuffer[K][$]);else r.deleteFramebuffer(w.__webglFramebuffer[K]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[K])}else{if(Array.isArray(w.__webglFramebuffer))for(let K=0;K<w.__webglFramebuffer.length;K++)r.deleteFramebuffer(w.__webglFramebuffer[K]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let K=0;K<w.__webglColorRenderbuffer.length;K++)w.__webglColorRenderbuffer[K]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[K]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let V=P.textures;for(let K=0,$=V.length;K<$;K++){let Y=n.get(V[K]);Y.__webglTexture&&(r.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(V[K])}n.remove(P)}let I=0;function U(){I=0}function N(){let P=I;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),I+=1,P}function C(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function O(P,w){let V=n.get(P);if(P.isVideoTexture&&Ce(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){let K=P.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(V,P,w);return}}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,V.__webglTexture,r.TEXTURE0+w)}function B(P,w){let V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){Z(V,P,w);return}t.bindTexture(r.TEXTURE_2D_ARRAY,V.__webglTexture,r.TEXTURE0+w)}function X(P,w){let V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){Z(V,P,w);return}t.bindTexture(r.TEXTURE_3D,V.__webglTexture,r.TEXTURE0+w)}function H(P,w){let V=n.get(P);if(P.version>0&&V.__version!==P.version){q(V,P,w);return}t.bindTexture(r.TEXTURE_CUBE_MAP,V.__webglTexture,r.TEXTURE0+w)}let j={[ln]:r.REPEAT,[Jn]:r.CLAMP_TO_EDGE,[fr]:r.MIRRORED_REPEAT},re={[Gt]:r.NEAREST,[nc]:r.NEAREST_MIPMAP_NEAREST,[Ns]:r.NEAREST_MIPMAP_LINEAR,[Nt]:r.LINEAR,[Tr]:r.LINEAR_MIPMAP_NEAREST,[Xn]:r.LINEAR_MIPMAP_LINEAR},pe={[Ad]:r.NEVER,[Dd]:r.ALWAYS,[Rd]:r.LESS,[wh]:r.LEQUAL,[Cd]:r.EQUAL,[Ld]:r.GEQUAL,[Id]:r.GREATER,[Pd]:r.NOTEQUAL};function Le(P,w){if(w.type===Dn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Nt||w.magFilter===Tr||w.magFilter===Ns||w.magFilter===Xn||w.minFilter===Nt||w.minFilter===Tr||w.minFilter===Ns||w.minFilter===Xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,j[w.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,j[w.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,j[w.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,re[w.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,re[w.minFilter]),w.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,pe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Gt||w.minFilter!==Ns&&w.minFilter!==Xn||w.type===Dn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");r.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function $e(P,w){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",b));let K=w.source,$=f.get(K);$===void 0&&($={},f.set(K,$));let Y=C(w);if(Y!==P.__cacheKey){$[Y]===void 0&&($[Y]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,V=!0),$[Y].usedTimes++;let Te=$[P.__cacheKey];Te!==void 0&&($[P.__cacheKey].usedTimes--,Te.usedTimes===0&&E(w)),P.__cacheKey=Y,P.__webglTexture=$[Y].texture}return V}function nt(P,w,V){return Math.floor(Math.floor(P/V)/w)}function Ye(P,w,V,K){let Y=P.updateRanges;if(Y.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,w.width,w.height,V,K,w.data);else{Y.sort((oe,Me)=>oe.start-Me.start);let Te=0;for(let oe=1;oe<Y.length;oe++){let Me=Y[Te],He=Y[oe],Ue=Me.start+Me.count,_e=nt(He.start,w.width,4),Ke=nt(Me.start,w.width,4);He.start<=Ue+1&&_e===Ke&&nt(He.start+He.count-1,w.width,4)===_e?Me.count=Math.max(Me.count,He.start+He.count-Me.start):(++Te,Y[Te]=He)}Y.length=Te+1;let he=r.getParameter(r.UNPACK_ROW_LENGTH),Pe=r.getParameter(r.UNPACK_SKIP_PIXELS),De=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,w.width);for(let oe=0,Me=Y.length;oe<Me;oe++){let He=Y[oe],Ue=Math.floor(He.start/4),_e=Math.ceil(He.count/4),Ke=Ue%w.width,F=Math.floor(Ue/w.width),ae=_e,me=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Ke),r.pixelStorei(r.UNPACK_SKIP_ROWS,F),t.texSubImage2D(r.TEXTURE_2D,0,Ke,F,ae,me,V,K,w.data)}P.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,he),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Pe),r.pixelStorei(r.UNPACK_SKIP_ROWS,De)}}function Z(P,w,V){let K=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(K=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(K=r.TEXTURE_3D);let $=$e(P,w),Y=w.source;t.bindTexture(K,P.__webglTexture,r.TEXTURE0+V);let Te=n.get(Y);if(Y.version!==Te.__version||$===!0){t.activeTexture(r.TEXTURE0+V);let he=tt.getPrimaries(tt.workingColorSpace),Pe=w.colorSpace===En?null:tt.getPrimaries(w.colorSpace),De=w.colorSpace===En||he===Pe?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let oe=x(w.image,!1,i.maxTextureSize);oe=rt(w,oe);let Me=s.convert(w.format,w.colorSpace),He=s.convert(w.type),Ue=_(w.internalFormat,Me,He,w.colorSpace,w.isVideoTexture);Le(K,w);let _e,Ke=w.mipmaps,F=w.isVideoTexture!==!0,ae=Te.__version===void 0||$===!0,me=Y.dataReady,we=M(w,oe);if(w.isDepthTexture)Ue=y(w.format===Cr,w.type),ae&&(F?t.texStorage2D(r.TEXTURE_2D,1,Ue,oe.width,oe.height):t.texImage2D(r.TEXTURE_2D,0,Ue,oe.width,oe.height,0,Me,He,null));else if(w.isDataTexture)if(Ke.length>0){F&&ae&&t.texStorage2D(r.TEXTURE_2D,we,Ue,Ke[0].width,Ke[0].height);for(let ne=0,J=Ke.length;ne<J;ne++)_e=Ke[ne],F?me&&t.texSubImage2D(r.TEXTURE_2D,ne,0,0,_e.width,_e.height,Me,He,_e.data):t.texImage2D(r.TEXTURE_2D,ne,Ue,_e.width,_e.height,0,Me,He,_e.data);w.generateMipmaps=!1}else F?(ae&&t.texStorage2D(r.TEXTURE_2D,we,Ue,oe.width,oe.height),me&&Ye(w,oe,Me,He)):t.texImage2D(r.TEXTURE_2D,0,Ue,oe.width,oe.height,0,Me,He,oe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){F&&ae&&t.texStorage3D(r.TEXTURE_2D_ARRAY,we,Ue,Ke[0].width,Ke[0].height,oe.depth);for(let ne=0,J=Ke.length;ne<J;ne++)if(_e=Ke[ne],w.format!==Sn)if(Me!==null)if(F){if(me)if(w.layerUpdates.size>0){let Re=Lh(_e.width,_e.height,w.format,w.type);for(let We of w.layerUpdates){let vt=_e.data.subarray(We*Re/_e.data.BYTES_PER_ELEMENT,(We+1)*Re/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ne,0,0,We,_e.width,_e.height,1,Me,vt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ne,0,0,0,_e.width,_e.height,oe.depth,Me,_e.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ne,Ue,_e.width,_e.height,oe.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?me&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ne,0,0,0,_e.width,_e.height,oe.depth,Me,He,_e.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ne,Ue,_e.width,_e.height,oe.depth,0,Me,He,_e.data)}else{F&&ae&&t.texStorage2D(r.TEXTURE_2D,we,Ue,Ke[0].width,Ke[0].height);for(let ne=0,J=Ke.length;ne<J;ne++)_e=Ke[ne],w.format!==Sn?Me!==null?F?me&&t.compressedTexSubImage2D(r.TEXTURE_2D,ne,0,0,_e.width,_e.height,Me,_e.data):t.compressedTexImage2D(r.TEXTURE_2D,ne,Ue,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?me&&t.texSubImage2D(r.TEXTURE_2D,ne,0,0,_e.width,_e.height,Me,He,_e.data):t.texImage2D(r.TEXTURE_2D,ne,Ue,_e.width,_e.height,0,Me,He,_e.data)}else if(w.isDataArrayTexture)if(F){if(ae&&t.texStorage3D(r.TEXTURE_2D_ARRAY,we,Ue,oe.width,oe.height,oe.depth),me)if(w.layerUpdates.size>0){let ne=Lh(oe.width,oe.height,w.format,w.type);for(let J of w.layerUpdates){let Re=oe.data.subarray(J*ne/oe.data.BYTES_PER_ELEMENT,(J+1)*ne/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,J,oe.width,oe.height,1,Me,He,Re)}w.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Me,He,oe.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Ue,oe.width,oe.height,oe.depth,0,Me,He,oe.data);else if(w.isData3DTexture)F?(ae&&t.texStorage3D(r.TEXTURE_3D,we,Ue,oe.width,oe.height,oe.depth),me&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Me,He,oe.data)):t.texImage3D(r.TEXTURE_3D,0,Ue,oe.width,oe.height,oe.depth,0,Me,He,oe.data);else if(w.isFramebufferTexture){if(ae)if(F)t.texStorage2D(r.TEXTURE_2D,we,Ue,oe.width,oe.height);else{let ne=oe.width,J=oe.height;for(let Re=0;Re<we;Re++)t.texImage2D(r.TEXTURE_2D,Re,Ue,ne,J,0,Me,He,null),ne>>=1,J>>=1}}else if(Ke.length>0){if(F&&ae){let ne=Ze(Ke[0]);t.texStorage2D(r.TEXTURE_2D,we,Ue,ne.width,ne.height)}for(let ne=0,J=Ke.length;ne<J;ne++)_e=Ke[ne],F?me&&t.texSubImage2D(r.TEXTURE_2D,ne,0,0,Me,He,_e):t.texImage2D(r.TEXTURE_2D,ne,Ue,Me,He,_e);w.generateMipmaps=!1}else if(F){if(ae){let ne=Ze(oe);t.texStorage2D(r.TEXTURE_2D,we,Ue,ne.width,ne.height)}me&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Me,He,oe)}else t.texImage2D(r.TEXTURE_2D,0,Ue,Me,He,oe);m(w)&&p(K),Te.__version=Y.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function q(P,w,V){if(w.image.length!==6)return;let K=$e(P,w),$=w.source;t.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+V);let Y=n.get($);if($.version!==Y.__version||K===!0){t.activeTexture(r.TEXTURE0+V);let Te=tt.getPrimaries(tt.workingColorSpace),he=w.colorSpace===En?null:tt.getPrimaries(w.colorSpace),Pe=w.colorSpace===En||Te===he?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let De=w.isCompressedTexture||w.image[0].isCompressedTexture,oe=w.image[0]&&w.image[0].isDataTexture,Me=[];for(let J=0;J<6;J++)!De&&!oe?Me[J]=x(w.image[J],!0,i.maxCubemapSize):Me[J]=oe?w.image[J].image:w.image[J],Me[J]=rt(w,Me[J]);let He=Me[0],Ue=s.convert(w.format,w.colorSpace),_e=s.convert(w.type),Ke=_(w.internalFormat,Ue,_e,w.colorSpace),F=w.isVideoTexture!==!0,ae=Y.__version===void 0||K===!0,me=$.dataReady,we=M(w,He);Le(r.TEXTURE_CUBE_MAP,w);let ne;if(De){F&&ae&&t.texStorage2D(r.TEXTURE_CUBE_MAP,we,Ke,He.width,He.height);for(let J=0;J<6;J++){ne=Me[J].mipmaps;for(let Re=0;Re<ne.length;Re++){let We=ne[Re];w.format!==Sn?Ue!==null?F?me&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Re,0,0,We.width,We.height,Ue,We.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Re,Ke,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?me&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Re,0,0,We.width,We.height,Ue,_e,We.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Re,Ke,We.width,We.height,0,Ue,_e,We.data)}}}else{if(ne=w.mipmaps,F&&ae){ne.length>0&&we++;let J=Ze(Me[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,we,Ke,J.width,J.height)}for(let J=0;J<6;J++)if(oe){F?me&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Me[J].width,Me[J].height,Ue,_e,Me[J].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ke,Me[J].width,Me[J].height,0,Ue,_e,Me[J].data);for(let Re=0;Re<ne.length;Re++){let vt=ne[Re].image[J].image;F?me&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Re+1,0,0,vt.width,vt.height,Ue,_e,vt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Re+1,Ke,vt.width,vt.height,0,Ue,_e,vt.data)}}else{F?me&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ue,_e,Me[J]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ke,Ue,_e,Me[J]);for(let Re=0;Re<ne.length;Re++){let We=ne[Re];F?me&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Re+1,0,0,Ue,_e,We.image[J]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+J,Re+1,Ke,Ue,_e,We.image[J])}}}m(w)&&p(r.TEXTURE_CUBE_MAP),Y.__version=$.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function ie(P,w,V,K,$,Y){let Te=s.convert(V.format,V.colorSpace),he=s.convert(V.type),Pe=_(V.internalFormat,Te,he,V.colorSpace),De=n.get(w),oe=n.get(V);if(oe.__renderTarget=w,!De.__hasExternalTextures){let Me=Math.max(1,w.width>>Y),He=Math.max(1,w.height>>Y);$===r.TEXTURE_3D||$===r.TEXTURE_2D_ARRAY?t.texImage3D($,Y,Pe,Me,He,w.depth,0,Te,he,null):t.texImage2D($,Y,Pe,Me,He,0,Te,he,null)}t.bindFramebuffer(r.FRAMEBUFFER,P),te(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,K,$,oe.__webglTexture,0,Oe(w)):($===r.TEXTURE_2D||$>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,K,$,oe.__webglTexture,Y),t.bindFramebuffer(r.FRAMEBUFFER,null)}function be(P,w,V){if(r.bindRenderbuffer(r.RENDERBUFFER,P),w.depthBuffer){let K=w.depthTexture,$=K&&K.isDepthTexture?K.type:null,Y=y(w.stencilBuffer,$),Te=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,he=Oe(w);te(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,he,Y,w.width,w.height):V?r.renderbufferStorageMultisample(r.RENDERBUFFER,he,Y,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,Y,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Te,r.RENDERBUFFER,P)}else{let K=w.textures;for(let $=0;$<K.length;$++){let Y=K[$],Te=s.convert(Y.format,Y.colorSpace),he=s.convert(Y.type),Pe=_(Y.internalFormat,Te,he,Y.colorSpace),De=Oe(w);V&&te(w)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,De,Pe,w.width,w.height):te(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,De,Pe,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,Pe,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ue(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(w.depthTexture);K.__renderTarget=w,(!K.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),O(w.depthTexture,0);let $=K.__webglTexture,Y=Oe(w);if(w.depthTexture.format===dr)te(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,$,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,$,0);else if(w.depthTexture.format===Cr)te(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,$,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Ie(P){let w=n.get(P),V=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let K=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),K){let $=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,K.removeEventListener("dispose",$)};K.addEventListener("dispose",$),w.__depthDisposeCallback=$}w.__boundDepthTexture=K}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let K=P.texture.mipmaps;K&&K.length>0?ue(w.__webglFramebuffer[0],P):ue(w.__webglFramebuffer,P)}else if(V){w.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[K]),w.__webglDepthbuffer[K]===void 0)w.__webglDepthbuffer[K]=r.createRenderbuffer(),be(w.__webglDepthbuffer[K],P,!1);else{let $=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Y=w.__webglDepthbuffer[K];r.bindRenderbuffer(r.RENDERBUFFER,Y),r.framebufferRenderbuffer(r.FRAMEBUFFER,$,r.RENDERBUFFER,Y)}}else{let K=P.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),be(w.__webglDepthbuffer,P,!1);else{let $=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Y=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Y),r.framebufferRenderbuffer(r.FRAMEBUFFER,$,r.RENDERBUFFER,Y)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function yt(P,w,V){let K=n.get(P);w!==void 0&&ie(K.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),V!==void 0&&Ie(P)}function L(P){let w=P.texture,V=n.get(P),K=n.get(w);P.addEventListener("dispose",T);let $=P.textures,Y=P.isWebGLCubeRenderTarget===!0,Te=$.length>1;if(Te||(K.__webglTexture===void 0&&(K.__webglTexture=r.createTexture()),K.__version=w.version,o.memory.textures++),Y){V.__webglFramebuffer=[];for(let he=0;he<6;he++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[he]=[];for(let Pe=0;Pe<w.mipmaps.length;Pe++)V.__webglFramebuffer[he][Pe]=r.createFramebuffer()}else V.__webglFramebuffer[he]=r.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let he=0;he<w.mipmaps.length;he++)V.__webglFramebuffer[he]=r.createFramebuffer()}else V.__webglFramebuffer=r.createFramebuffer();if(Te)for(let he=0,Pe=$.length;he<Pe;he++){let De=n.get($[he]);De.__webglTexture===void 0&&(De.__webglTexture=r.createTexture(),o.memory.textures++)}if(P.samples>0&&te(P)===!1){V.__webglMultisampledFramebuffer=r.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let he=0;he<$.length;he++){let Pe=$[he];V.__webglColorRenderbuffer[he]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,V.__webglColorRenderbuffer[he]);let De=s.convert(Pe.format,Pe.colorSpace),oe=s.convert(Pe.type),Me=_(Pe.internalFormat,De,oe,Pe.colorSpace,P.isXRRenderTarget===!0),He=Oe(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,He,Me,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+he,r.RENDERBUFFER,V.__webglColorRenderbuffer[he])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=r.createRenderbuffer(),be(V.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Y){t.bindTexture(r.TEXTURE_CUBE_MAP,K.__webglTexture),Le(r.TEXTURE_CUBE_MAP,w);for(let he=0;he<6;he++)if(w.mipmaps&&w.mipmaps.length>0)for(let Pe=0;Pe<w.mipmaps.length;Pe++)ie(V.__webglFramebuffer[he][Pe],P,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+he,Pe);else ie(V.__webglFramebuffer[he],P,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);m(w)&&p(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let he=0,Pe=$.length;he<Pe;he++){let De=$[he],oe=n.get(De),Me=r.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Me=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Me,oe.__webglTexture),Le(Me,De),ie(V.__webglFramebuffer,P,De,r.COLOR_ATTACHMENT0+he,Me,0),m(De)&&p(Me)}t.unbindTexture()}else{let he=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(he=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(he,K.__webglTexture),Le(he,w),w.mipmaps&&w.mipmaps.length>0)for(let Pe=0;Pe<w.mipmaps.length;Pe++)ie(V.__webglFramebuffer[Pe],P,w,r.COLOR_ATTACHMENT0,he,Pe);else ie(V.__webglFramebuffer,P,w,r.COLOR_ATTACHMENT0,he,0);m(w)&&p(he),t.unbindTexture()}P.depthBuffer&&Ie(P)}function xe(P){let w=P.textures;for(let V=0,K=w.length;V<K;V++){let $=w[V];if(m($)){let Y=v(P),Te=n.get($).__webglTexture;t.bindTexture(Y,Te),p(Y),t.unbindTexture()}}}let ge=[],le=[];function Q(P){if(P.samples>0){if(te(P)===!1){let w=P.textures,V=P.width,K=P.height,$=r.COLOR_BUFFER_BIT,Y=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Te=n.get(P),he=w.length>1;if(he)for(let De=0;De<w.length;De++)t.bindFramebuffer(r.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+De,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Te.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+De,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);let Pe=P.texture.mipmaps;Pe&&Pe.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let De=0;De<w.length;De++){if(P.resolveDepthBuffer&&(P.depthBuffer&&($|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&($|=r.STENCIL_BUFFER_BIT)),he){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Te.__webglColorRenderbuffer[De]);let oe=n.get(w[De]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,oe,0)}r.blitFramebuffer(0,0,V,K,0,0,V,K,$,r.NEAREST),c===!0&&(ge.length=0,le.length=0,ge.push(r.COLOR_ATTACHMENT0+De),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ge.push(Y),le.push(Y),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,le)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),he)for(let De=0;De<w.length;De++){t.bindFramebuffer(r.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+De,r.RENDERBUFFER,Te.__webglColorRenderbuffer[De]);let oe=n.get(w[De]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Te.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+De,r.TEXTURE_2D,oe,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let w=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function Oe(P){return Math.min(i.maxSamples,P.samples)}function te(P){let w=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ce(P){let w=o.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function rt(P,w){let V=P.colorSpace,K=P.format,$=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==Wt&&V!==En&&(tt.getTransfer(V)===dt?(K!==Sn||$!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function Ze(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=U,this.setTexture2D=O,this.setTexture2DArray=B,this.setTexture3D=X,this.setTextureCube=H,this.rebindTextures=yt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=xe,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=te}function Cy(r,e){function t(n,i=En){let s,o=tt.getTransfer(i);if(n===qn)return r.UNSIGNED_BYTE;if(n===sc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===rc)return r.UNSIGNED_SHORT_5_5_5_1;if(n===yh)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===vh)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===xh)return r.BYTE;if(n===_h)return r.SHORT;if(n===Ar)return r.UNSIGNED_SHORT;if(n===ic)return r.INT;if(n===$i)return r.UNSIGNED_INT;if(n===Dn)return r.FLOAT;if(n===Yn)return r.HALF_FLOAT;if(n===Mh)return r.ALPHA;if(n===bh)return r.RGB;if(n===Sn)return r.RGBA;if(n===dr)return r.DEPTH_COMPONENT;if(n===Cr)return r.DEPTH_STENCIL;if(n===Ir)return r.RED;if(n===oc)return r.RED_INTEGER;if(n===Sh)return r.RG;if(n===ac)return r.RG_INTEGER;if(n===cc)return r.RGBA_INTEGER;if(n===Co||n===Io||n===Po||n===Lo)if(o===dt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Co)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Po)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Co)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Io)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Po)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lc||n===hc||n===uc||n===fc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===lc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dc||n===pc||n===mc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===dc||n===pc)return o===dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===mc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===gc||n===xc||n===_c||n===yc||n===vc||n===Mc||n===bc||n===Sc||n===Ec||n===wc||n===Tc||n===Ac||n===Rc||n===Cc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===gc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_c)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ec)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ac)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ic||n===Pc||n===Lc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Ic)return o===dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dc||n===Uc||n===Nc||n===Fc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Dc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Uc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rr?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var Iy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Py=`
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

}`,Xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new St({vertexShader:Iy,fragmentShader:Py,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qh=class extends jn{constructor(e,t){super();let n=this,i=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Xh,p={},v=t.getContextAttributes(),_=null,y=null,M=[],b=[],T=new ze,R=null,E=new Dt;E.viewport=new it;let S=new Dt;S.viewport=new it;let I=[E,S],U=new Ga,N=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let q=M[Z];return q===void 0&&(q=new xr,M[Z]=q),q.getTargetRaySpace()},this.getControllerGrip=function(Z){let q=M[Z];return q===void 0&&(q=new xr,M[Z]=q),q.getGripSpace()},this.getHand=function(Z){let q=M[Z];return q===void 0&&(q=new xr,M[Z]=q),q.getHandSpace()};function O(Z){let q=b.indexOf(Z.inputSource);if(q===-1)return;let ie=M[q];ie!==void 0&&(ie.update(Z.inputSource,Z.frame,l||o),ie.dispatchEvent({type:Z.type,data:Z.inputSource}))}function B(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",X);for(let Z=0;Z<M.length;Z++){let q=b[Z];q!==null&&(b[Z]=null,M[Z].disconnect(q))}N=null,C=null,m.reset();for(let Z in p)delete p[Z];e.setRenderTarget(_),d=null,f=null,u=null,i=null,y=null,Ye.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",B),i.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,be=null,ue=null;v.depth&&(ue=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=v.stencil?Cr:dr,be=v.stencil?Rr:$i);let Ie={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Ie),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new hn(f.textureWidth,f.textureHeight,{format:Sn,type:qn,depthTexture:new go(f.textureWidth,f.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ie={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,ie),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new hn(d.framebufferWidth,d.framebufferHeight,{format:Sn,type:qn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Ye.setContext(i),Ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(Z){for(let q=0;q<Z.removed.length;q++){let ie=Z.removed[q],be=b.indexOf(ie);be>=0&&(b[be]=null,M[be].disconnect(ie))}for(let q=0;q<Z.added.length;q++){let ie=Z.added[q],be=b.indexOf(ie);if(be===-1){for(let Ie=0;Ie<M.length;Ie++)if(Ie>=b.length){b.push(ie),be=Ie;break}else if(b[Ie]===null){b[Ie]=ie,be=Ie;break}if(be===-1)break}let ue=M[be];ue&&ue.connect(ie)}}let H=new D,j=new D;function re(Z,q,ie){H.setFromMatrixPosition(q.matrixWorld),j.setFromMatrixPosition(ie.matrixWorld);let be=H.distanceTo(j),ue=q.projectionMatrix.elements,Ie=ie.projectionMatrix.elements,yt=ue[14]/(ue[10]-1),L=ue[14]/(ue[10]+1),xe=(ue[9]+1)/ue[5],ge=(ue[9]-1)/ue[5],le=(ue[8]-1)/ue[0],Q=(Ie[8]+1)/Ie[0],Oe=yt*le,te=yt*Q,Ce=be/(-le+Q),rt=Ce*-le;if(q.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(rt),Z.translateZ(Ce),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),ue[10]===-1)Z.projectionMatrix.copy(q.projectionMatrix),Z.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let Ze=yt+Ce,P=L+Ce,w=Oe-rt,V=te+(be-rt),K=xe*L/P*Ze,$=ge*L/P*Ze;Z.projectionMatrix.makePerspective(w,V,K,$,Ze,P),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function pe(Z,q){q===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(q.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let q=Z.near,ie=Z.far;m.texture!==null&&(m.depthNear>0&&(q=m.depthNear),m.depthFar>0&&(ie=m.depthFar)),U.near=S.near=E.near=q,U.far=S.far=E.far=ie,(N!==U.near||C!==U.far)&&(i.updateRenderState({depthNear:U.near,depthFar:U.far}),N=U.near,C=U.far),U.layers.mask=Z.layers.mask|6,E.layers.mask=U.layers.mask&3,S.layers.mask=U.layers.mask&5;let be=Z.parent,ue=U.cameras;pe(U,be);for(let Ie=0;Ie<ue.length;Ie++)pe(ue[Ie],be);ue.length===2?re(U,E,S):U.projectionMatrix.copy(E.projectionMatrix),Le(Z,U,be)};function Le(Z,q,ie){ie===null?Z.matrix.copy(q.matrixWorld):(Z.matrix.copy(ie.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(q.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(q.projectionMatrix),Z.projectionMatrixInverse.copy(q.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ys*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(Z){return p[Z]};let $e=null;function nt(Z,q){if(h=q.getViewerPose(l||o),g=q,h!==null){let ie=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let be=!1;ie.length!==U.cameras.length&&(U.cameras.length=0,be=!0);for(let L=0;L<ie.length;L++){let xe=ie[L],ge=null;if(d!==null)ge=d.getViewport(xe);else{let Q=u.getViewSubImage(f,xe);ge=Q.viewport,L===0&&(e.setRenderTargetTextures(y,Q.colorTexture,Q.depthStencilTexture),e.setRenderTarget(y))}let le=I[L];le===void 0&&(le=new Dt,le.layers.enable(L),le.viewport=new it,I[L]=le),le.matrix.fromArray(xe.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(xe.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(ge.x,ge.y,ge.width,ge.height),L===0&&(U.matrix.copy(le.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),be===!0&&U.cameras.push(le)}let ue=i.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let L=u.getDepthInformation(ie[0]);L&&L.isValid&&L.texture&&m.init(L,i.renderState)}if(ue&&ue.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let L=0;L<ie.length;L++){let xe=ie[L].camera;if(xe){let ge=p[xe];ge||(ge=new xo,p[xe]=ge);let le=u.getCameraImage(xe);ge.sourceTexture=le}}}}for(let ie=0;ie<M.length;ie++){let be=b[ie],ue=M[ie];be!==null&&ue!==void 0&&ue.update(be,q,l||o)}$e&&$e(Z,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),g=null}let Ye=new lp;Ye.setAnimationLoop(nt),this.setAnimationLoop=function(Z){$e=Z},this.dispose=function(){}}},zs=new fn,Ly=new ve;function Dy(r,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ch(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,v,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ot&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ot&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),_=v.envMap,y=v.envMapRotation;_&&(m.envMap.value=_,zs.copy(y),zs.x*=-1,zs.y*=-1,zs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(zs.y*=-1,zs.z*=-1),m.envMapRotation.value.setFromMatrix4(Ly.makeRotationFromEuler(zs)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ot&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Uy(r,e,t,n){let i={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,_){let y=_.program;n.uniformBlockBinding(v,y)}function l(v,_){let y=i[v.id];y===void 0&&(g(v),y=h(v),i[v.id]=y,v.addEventListener("dispose",m));let M=_.program;n.updateUBOMapping(v,M);let b=e.render.frame;s[v.id]!==b&&(f(v),s[v.id]=b)}function h(v){let _=u();v.__bindingPointIndex=_;let y=r.createBuffer(),M=v.__size,b=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,M,b),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,_,y),y}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let _=i[v.id],y=v.uniforms,M=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,_);for(let b=0,T=y.length;b<T;b++){let R=Array.isArray(y[b])?y[b]:[y[b]];for(let E=0,S=R.length;E<S;E++){let I=R[E];if(d(I,b,E,M)===!0){let U=I.__offset,N=Array.isArray(I.value)?I.value:[I.value],C=0;for(let O=0;O<N.length;O++){let B=N[O],X=x(B);typeof B=="number"||typeof B=="boolean"?(I.__data[0]=B,r.bufferSubData(r.UNIFORM_BUFFER,U+C,I.__data)):B.isMatrix3?(I.__data[0]=B.elements[0],I.__data[1]=B.elements[1],I.__data[2]=B.elements[2],I.__data[3]=0,I.__data[4]=B.elements[3],I.__data[5]=B.elements[4],I.__data[6]=B.elements[5],I.__data[7]=0,I.__data[8]=B.elements[6],I.__data[9]=B.elements[7],I.__data[10]=B.elements[8],I.__data[11]=0):(B.toArray(I.__data,C),C+=X.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,U,I.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(v,_,y,M){let b=v.value,T=_+"_"+y;if(M[T]===void 0)return typeof b=="number"||typeof b=="boolean"?M[T]=b:M[T]=b.clone(),!0;{let R=M[T];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return M[T]=b,!0}else if(R.equals(b)===!1)return R.copy(b),!0}return!1}function g(v){let _=v.uniforms,y=0,M=16;for(let T=0,R=_.length;T<R;T++){let E=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,I=E.length;S<I;S++){let U=E[S],N=Array.isArray(U.value)?U.value:[U.value];for(let C=0,O=N.length;C<O;C++){let B=N[C],X=x(B),H=y%M,j=H%X.boundary,re=H+j;y+=j,re!==0&&M-re<X.storage&&(y+=M-re),U.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=X.storage}}}let b=y%M;return b>0&&(y+=M-b),v.__size=y,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function m(v){let _=v.target;_.removeEventListener("dispose",m);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),r.deleteBuffer(i[_.id]),delete i[_.id],delete s[_.id]}function p(){for(let v in i)r.deleteBuffer(i[v]);o=[],i={},s={}}return{bind:c,update:l,dispose:p}}var Wc=class{constructor(e={}){let{canvas:t=Ud(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,M=!1;this._outputColorSpace=Tt;let b=0,T=0,R=null,E=-1,S=null,I=new it,U=new it,N=null,C=new ce(0),O=0,B=t.width,X=t.height,H=1,j=null,re=null,pe=new it(0,0,B,X),Le=new it(0,0,B,X),$e=!1,nt=new Mr,Ye=!1,Z=!1,q=new ve,ie=new D,be=new it,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function yt(){return R===null?H:1}let L=n;function xe(A,z){return t.getContext(A,z)}try{let A={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",ne,!1),L===null){let z="webgl2";if(L=xe(z,A),L===null)throw xe(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ge,le,Q,Oe,te,Ce,rt,Ze,P,w,V,K,$,Y,Te,he,Pe,De,oe,Me,He,Ue,_e,Ke;function F(){ge=new jx(L),ge.init(),Ue=new Cy(L,ge),le=new Xx(L,ge,e,Ue),Q=new Ay(L,ge),le.reversedDepthBuffer&&f&&Q.buffers.depth.setReversed(!0),Oe=new t_(L),te=new py,Ce=new Ry(L,ge,Q,te,le,Ue,Oe),rt=new Yx(y),Ze=new $x(y),P=new ag(L),_e=new Gx(L,P),w=new Qx(L,P,Oe,_e),V=new i_(L,w,P,Oe),oe=new n_(L,le,Ce),he=new qx(te),K=new dy(y,rt,Ze,ge,le,_e,he),$=new Dy(y,te),Y=new gy,Te=new by(ge),De=new Vx(y,rt,Ze,Q,V,d,c),Pe=new wy(y,V,le),Ke=new Uy(L,Oe,le,Q),Me=new Wx(L,ge,Oe),He=new e_(L,ge,Oe),Oe.programs=K.programs,y.capabilities=le,y.extensions=ge,y.properties=te,y.renderLists=Y,y.shadowMap=Pe,y.state=Q,y.info=Oe}F();let ae=new qh(y,L);this.xr=ae,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let A=ge.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ge.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(A){A!==void 0&&(H=A,this.setSize(B,X,!1))},this.getSize=function(A){return A.set(B,X)},this.setSize=function(A,z,G=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=A,X=z,t.width=Math.floor(A*H),t.height=Math.floor(z*H),G===!0&&(t.style.width=A+"px",t.style.height=z+"px"),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(B*H,X*H).floor()},this.setDrawingBufferSize=function(A,z,G){B=A,X=z,H=G,t.width=Math.floor(A*G),t.height=Math.floor(z*G),this.setViewport(0,0,A,z)},this.getCurrentViewport=function(A){return A.copy(I)},this.getViewport=function(A){return A.copy(pe)},this.setViewport=function(A,z,G,W){A.isVector4?pe.set(A.x,A.y,A.z,A.w):pe.set(A,z,G,W),Q.viewport(I.copy(pe).multiplyScalar(H).round())},this.getScissor=function(A){return A.copy(Le)},this.setScissor=function(A,z,G,W){A.isVector4?Le.set(A.x,A.y,A.z,A.w):Le.set(A,z,G,W),Q.scissor(U.copy(Le).multiplyScalar(H).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(A){Q.setScissorTest($e=A)},this.setOpaqueSort=function(A){j=A},this.setTransparentSort=function(A){re=A},this.getClearColor=function(A){return A.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,G=!0){let W=0;if(A){let k=!1;if(R!==null){let se=R.texture.format;k=se===cc||se===ac||se===oc}if(k){let se=R.texture.type,ye=se===qn||se===$i||se===Ar||se===Rr||se===sc||se===rc,Ae=De.getClearColor(),Se=De.getClearAlpha(),ke=Ae.r,Ve=Ae.g,Ne=Ae.b;ye?(g[0]=ke,g[1]=Ve,g[2]=Ne,g[3]=Se,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=ke,x[1]=Ve,x[2]=Ne,x[3]=Se,L.clearBufferiv(L.COLOR,0,x))}else W|=L.COLOR_BUFFER_BIT}z&&(W|=L.DEPTH_BUFFER_BIT),G&&(W|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),De.dispose(),Y.dispose(),Te.dispose(),te.dispose(),rt.dispose(),Ze.dispose(),V.dispose(),_e.dispose(),Ke.dispose(),K.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Kn),ae.removeEventListener("sessionend",nf),as.stop()};function me(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let A=Oe.autoReset,z=Pe.enabled,G=Pe.autoUpdate,W=Pe.needsUpdate,k=Pe.type;F(),Oe.autoReset=A,Pe.enabled=z,Pe.autoUpdate=G,Pe.needsUpdate=W,Pe.type=k}function ne(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function J(A){let z=A.target;z.removeEventListener("dispose",J),Re(z)}function Re(A){We(A),te.remove(A)}function We(A){let z=te.get(A).programs;z!==void 0&&(z.forEach(function(G){K.releaseProgram(G)}),A.isShaderMaterial&&K.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,G,W,k,se){z===null&&(z=ue);let ye=k.isMesh&&k.matrixWorld.determinant()<0,Ae=$p(A,z,G,W,k);Q.setMaterial(W,ye);let Se=G.index,ke=1;if(W.wireframe===!0){if(Se=w.getWireframeAttribute(G),Se===void 0)return;ke=2}let Ve=G.drawRange,Ne=G.attributes.position,et=Ve.start*ke,mt=(Ve.start+Ve.count)*ke;se!==null&&(et=Math.max(et,se.start*ke),mt=Math.min(mt,(se.start+se.count)*ke)),Se!==null?(et=Math.max(et,0),mt=Math.min(mt,Se.count)):Ne!=null&&(et=Math.max(et,0),mt=Math.min(mt,Ne.count));let Rt=mt-et;if(Rt<0||Rt===1/0)return;_e.setup(k,W,Ae,G,Se);let Mt,_t=Me;if(Se!==null&&(Mt=P.get(Se),_t=He,_t.setIndex(Mt)),k.isMesh)W.wireframe===!0?(Q.setLineWidth(W.wireframeLinewidth*yt()),_t.setMode(L.LINES)):_t.setMode(L.TRIANGLES);else if(k.isLine){let Be=W.linewidth;Be===void 0&&(Be=1),Q.setLineWidth(Be*yt()),k.isLineSegments?_t.setMode(L.LINES):k.isLineLoop?_t.setMode(L.LINE_LOOP):_t.setMode(L.LINE_STRIP)}else k.isPoints?_t.setMode(L.POINTS):k.isSprite&&_t.setMode(L.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)mr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_t.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(ge.get("WEBGL_multi_draw"))_t.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Be=k._multiDrawStarts,Et=k._multiDrawCounts,ct=k._multiDrawCount,gn=Se?P.get(Se).bytesPerElement:1,Zs=te.get(W).currentProgram.getUniforms();for(let xn=0;xn<ct;xn++)Zs.setValue(L,"_gl_DrawID",xn),_t.render(Be[xn]/gn,Et[xn])}else if(k.isInstancedMesh)_t.renderInstances(et,Rt,k.count);else if(G.isInstancedBufferGeometry){let Be=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Et=Math.min(G.instanceCount,Be);_t.renderInstances(et,Rt,Et)}else _t.render(et,Rt)};function vt(A,z,G){A.transparent===!0&&A.side===Ct&&A.forceSinglePass===!1?(A.side=Ot,A.needsUpdate=!0,ea(A,z,G),A.side=vn,A.needsUpdate=!0,ea(A,z,G),A.side=Ct):ea(A,z,G)}this.compile=function(A,z,G=null){G===null&&(G=A),p=Te.get(G),p.init(z),_.push(p),G.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),A!==G&&A.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let W=new Set;return A.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let se=k.material;if(se)if(Array.isArray(se))for(let ye=0;ye<se.length;ye++){let Ae=se[ye];vt(Ae,G,k),W.add(Ae)}else vt(se,G,k),W.add(se)}),p=_.pop(),W},this.compileAsync=function(A,z,G=null){let W=this.compile(A,z,G);return new Promise(k=>{function se(){if(W.forEach(function(ye){te.get(ye).currentProgram.isReady()&&W.delete(ye)}),W.size===0){k(A);return}setTimeout(se,10)}ge.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let ut=null;function ui(A){ut&&ut(A)}function Kn(){as.stop()}function nf(){as.start()}let as=new lp;as.setAnimationLoop(ui),typeof self<"u"&&as.setContext(self),this.setAnimationLoop=function(A){ut=A,ae.setAnimationLoop(A),A===null?as.stop():as.start()},ae.addEventListener("sessionstart",Kn),ae.addEventListener("sessionend",nf),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(z),z=ae.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,z,R),p=Te.get(A,_.length),p.init(z),_.push(p),q.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),nt.setFromProjectionMatrix(q,Vn,z.reversedDepth),Z=this.localClippingEnabled,Ye=he.init(this.clippingPlanes,Z),m=Y.get(A,v.length),m.init(),v.push(m),ae.enabled===!0&&ae.isPresenting===!0){let se=y.xr.getDepthSensingMesh();se!==null&&Al(se,z,-1/0,y.sortObjects)}Al(A,z,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(j,re),Ie=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Ie&&De.addToRenderList(m,A),this.info.render.frame++,Ye===!0&&he.beginShadows();let G=p.state.shadowsArray;Pe.render(G,A,z),Ye===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,k=m.transmissive;if(p.setupLights(),z.isArrayCamera){let se=z.cameras;if(k.length>0)for(let ye=0,Ae=se.length;ye<Ae;ye++){let Se=se[ye];rf(W,k,A,Se)}Ie&&De.render(A);for(let ye=0,Ae=se.length;ye<Ae;ye++){let Se=se[ye];sf(m,A,Se,Se.viewport)}}else k.length>0&&rf(W,k,A,z),Ie&&De.render(A),sf(m,A,z);R!==null&&T===0&&(Ce.updateMultisampleRenderTarget(R),Ce.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(y,A,z),_e.resetDefaultState(),E=-1,S=null,_.pop(),_.length>0?(p=_[_.length-1],Ye===!0&&he.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Al(A,z,G,W){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)G=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||nt.intersectsSprite(A)){W&&be.setFromMatrixPosition(A.matrixWorld).applyMatrix4(q);let ye=V.update(A),Ae=A.material;Ae.visible&&m.push(A,ye,Ae,G,be.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||nt.intersectsObject(A))){let ye=V.update(A),Ae=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),be.copy(A.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),be.copy(ye.boundingSphere.center)),be.applyMatrix4(A.matrixWorld).applyMatrix4(q)),Array.isArray(Ae)){let Se=ye.groups;for(let ke=0,Ve=Se.length;ke<Ve;ke++){let Ne=Se[ke],et=Ae[Ne.materialIndex];et&&et.visible&&m.push(A,ye,et,G,be.z,Ne)}}else Ae.visible&&m.push(A,ye,Ae,G,be.z,null)}}let se=A.children;for(let ye=0,Ae=se.length;ye<Ae;ye++)Al(se[ye],z,G,W)}function sf(A,z,G,W){let k=A.opaque,se=A.transmissive,ye=A.transparent;p.setupLightsView(G),Ye===!0&&he.setGlobalState(y.clippingPlanes,G),W&&Q.viewport(I.copy(W)),k.length>0&&Qo(k,z,G),se.length>0&&Qo(se,z,G),ye.length>0&&Qo(ye,z,G),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function rf(A,z,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new hn(1,1,{generateMipmaps:!0,type:ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float")?Yn:qn,minFilter:Xn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));let se=p.state.transmissionRenderTarget[W.id],ye=W.viewport||I;se.setSize(ye.z*y.transmissionResolutionScale,ye.w*y.transmissionResolutionScale);let Ae=y.getRenderTarget(),Se=y.getActiveCubeFace(),ke=y.getActiveMipmapLevel();y.setRenderTarget(se),y.getClearColor(C),O=y.getClearAlpha(),O<1&&y.setClearColor(16777215,.5),y.clear(),Ie&&De.render(G);let Ve=y.toneMapping;y.toneMapping=Ii;let Ne=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),Ye===!0&&he.setGlobalState(y.clippingPlanes,W),Qo(A,G,W),Ce.updateMultisampleRenderTarget(se),Ce.updateRenderTargetMipmap(se),ge.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let mt=0,Rt=z.length;mt<Rt;mt++){let Mt=z[mt],_t=Mt.object,Be=Mt.geometry,Et=Mt.material,ct=Mt.group;if(Et.side===Ct&&_t.layers.test(W.layers)){let gn=Et.side;Et.side=Ot,Et.needsUpdate=!0,of(_t,G,W,Be,Et,ct),Et.side=gn,Et.needsUpdate=!0,et=!0}}et===!0&&(Ce.updateMultisampleRenderTarget(se),Ce.updateRenderTargetMipmap(se))}y.setRenderTarget(Ae,Se,ke),y.setClearColor(C,O),Ne!==void 0&&(W.viewport=Ne),y.toneMapping=Ve}function Qo(A,z,G){let W=z.isScene===!0?z.overrideMaterial:null;for(let k=0,se=A.length;k<se;k++){let ye=A[k],Ae=ye.object,Se=ye.geometry,ke=ye.group,Ve=ye.material;Ve.allowOverride===!0&&W!==null&&(Ve=W),Ae.layers.test(G.layers)&&of(Ae,z,G,Se,Ve,ke)}}function of(A,z,G,W,k,se){A.onBeforeRender(y,z,G,W,k,se),A.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),k.onBeforeRender(y,z,G,W,A,se),k.transparent===!0&&k.side===Ct&&k.forceSinglePass===!1?(k.side=Ot,k.needsUpdate=!0,y.renderBufferDirect(G,z,W,k,A,se),k.side=vn,k.needsUpdate=!0,y.renderBufferDirect(G,z,W,k,A,se),k.side=Ct):y.renderBufferDirect(G,z,W,k,A,se),A.onAfterRender(y,z,G,W,k,se)}function ea(A,z,G){z.isScene!==!0&&(z=ue);let W=te.get(A),k=p.state.lights,se=p.state.shadowsArray,ye=k.state.version,Ae=K.getParameters(A,k.state,se,z,G),Se=K.getProgramCacheKey(Ae),ke=W.programs;W.environment=A.isMeshStandardMaterial?z.environment:null,W.fog=z.fog,W.envMap=(A.isMeshStandardMaterial?Ze:rt).get(A.envMap||W.environment),W.envMapRotation=W.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,ke===void 0&&(A.addEventListener("dispose",J),ke=new Map,W.programs=ke);let Ve=ke.get(Se);if(Ve!==void 0){if(W.currentProgram===Ve&&W.lightsStateVersion===ye)return cf(A,Ae),Ve}else Ae.uniforms=K.getUniforms(A),A.onBeforeCompile(Ae,y),Ve=K.acquireProgram(Ae,Se),ke.set(Se,Ve),W.uniforms=Ae.uniforms;let Ne=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ne.clippingPlanes=he.uniform),cf(A,Ae),W.needsLights=Qp(A),W.lightsStateVersion=ye,W.needsLights&&(Ne.ambientLightColor.value=k.state.ambient,Ne.lightProbe.value=k.state.probe,Ne.directionalLights.value=k.state.directional,Ne.directionalLightShadows.value=k.state.directionalShadow,Ne.spotLights.value=k.state.spot,Ne.spotLightShadows.value=k.state.spotShadow,Ne.rectAreaLights.value=k.state.rectArea,Ne.ltc_1.value=k.state.rectAreaLTC1,Ne.ltc_2.value=k.state.rectAreaLTC2,Ne.pointLights.value=k.state.point,Ne.pointLightShadows.value=k.state.pointShadow,Ne.hemisphereLights.value=k.state.hemi,Ne.directionalShadowMap.value=k.state.directionalShadowMap,Ne.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ne.spotShadowMap.value=k.state.spotShadowMap,Ne.spotLightMatrix.value=k.state.spotLightMatrix,Ne.spotLightMap.value=k.state.spotLightMap,Ne.pointShadowMap.value=k.state.pointShadowMap,Ne.pointShadowMatrix.value=k.state.pointShadowMatrix),W.currentProgram=Ve,W.uniformsList=null,Ve}function af(A){if(A.uniformsList===null){let z=A.currentProgram.getUniforms();A.uniformsList=Ur.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function cf(A,z){let G=te.get(A);G.outputColorSpace=z.outputColorSpace,G.batching=z.batching,G.batchingColor=z.batchingColor,G.instancing=z.instancing,G.instancingColor=z.instancingColor,G.instancingMorph=z.instancingMorph,G.skinning=z.skinning,G.morphTargets=z.morphTargets,G.morphNormals=z.morphNormals,G.morphColors=z.morphColors,G.morphTargetsCount=z.morphTargetsCount,G.numClippingPlanes=z.numClippingPlanes,G.numIntersection=z.numClipIntersection,G.vertexAlphas=z.vertexAlphas,G.vertexTangents=z.vertexTangents,G.toneMapping=z.toneMapping}function $p(A,z,G,W,k){z.isScene!==!0&&(z=ue),Ce.resetTextureUnits();let se=z.fog,ye=W.isMeshStandardMaterial?z.environment:null,Ae=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Wt,Se=(W.isMeshStandardMaterial?Ze:rt).get(W.envMap||ye),ke=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ve=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ne=!!G.morphAttributes.position,et=!!G.morphAttributes.normal,mt=!!G.morphAttributes.color,Rt=Ii;W.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Rt=y.toneMapping);let Mt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,_t=Mt!==void 0?Mt.length:0,Be=te.get(W),Et=p.state.lights;if(Ye===!0&&(Z===!0||A!==S)){let nn=A===S&&W.id===E;he.setState(W,A,nn)}let ct=!1;W.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==Et.state.version||Be.outputColorSpace!==Ae||k.isBatchedMesh&&Be.batching===!1||!k.isBatchedMesh&&Be.batching===!0||k.isBatchedMesh&&Be.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Be.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Be.instancing===!1||!k.isInstancedMesh&&Be.instancing===!0||k.isSkinnedMesh&&Be.skinning===!1||!k.isSkinnedMesh&&Be.skinning===!0||k.isInstancedMesh&&Be.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Be.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Be.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Be.instancingMorph===!1&&k.morphTexture!==null||Be.envMap!==Se||W.fog===!0&&Be.fog!==se||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==he.numPlanes||Be.numIntersection!==he.numIntersection)||Be.vertexAlphas!==ke||Be.vertexTangents!==Ve||Be.morphTargets!==Ne||Be.morphNormals!==et||Be.morphColors!==mt||Be.toneMapping!==Rt||Be.morphTargetsCount!==_t)&&(ct=!0):(ct=!0,Be.__version=W.version);let gn=Be.currentProgram;ct===!0&&(gn=ea(W,z,k));let Zs=!1,xn=!1,Yr=!1,wt=gn.getUniforms(),In=Be.uniforms;if(Q.useProgram(gn.program)&&(Zs=!0,xn=!0,Yr=!0),W.id!==E&&(E=W.id,xn=!0),Zs||S!==A){Q.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),wt.setValue(L,"projectionMatrix",A.projectionMatrix),wt.setValue(L,"viewMatrix",A.matrixWorldInverse);let cn=wt.map.cameraPosition;cn!==void 0&&cn.setValue(L,ie.setFromMatrixPosition(A.matrixWorld)),le.logarithmicDepthBuffer&&wt.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&wt.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),S!==A&&(S=A,xn=!0,Yr=!0)}if(k.isSkinnedMesh){wt.setOptional(L,k,"bindMatrix"),wt.setOptional(L,k,"bindMatrixInverse");let nn=k.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),wt.setValue(L,"boneTexture",nn.boneTexture,Ce))}k.isBatchedMesh&&(wt.setOptional(L,k,"batchingTexture"),wt.setValue(L,"batchingTexture",k._matricesTexture,Ce),wt.setOptional(L,k,"batchingIdTexture"),wt.setValue(L,"batchingIdTexture",k._indirectTexture,Ce),wt.setOptional(L,k,"batchingColorTexture"),k._colorsTexture!==null&&wt.setValue(L,"batchingColorTexture",k._colorsTexture,Ce));let Pn=G.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&oe.update(k,G,gn),(xn||Be.receiveShadow!==k.receiveShadow)&&(Be.receiveShadow=k.receiveShadow,wt.setValue(L,"receiveShadow",k.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(In.envMap.value=Se,In.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&z.environment!==null&&(In.envMapIntensity.value=z.environmentIntensity),xn&&(wt.setValue(L,"toneMappingExposure",y.toneMappingExposure),Be.needsLights&&jp(In,Yr),se&&W.fog===!0&&$.refreshFogUniforms(In,se),$.refreshMaterialUniforms(In,W,H,X,p.state.transmissionRenderTarget[A.id]),Ur.upload(L,af(Be),In,Ce)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ur.upload(L,af(Be),In,Ce),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&wt.setValue(L,"center",k.center),wt.setValue(L,"modelViewMatrix",k.modelViewMatrix),wt.setValue(L,"normalMatrix",k.normalMatrix),wt.setValue(L,"modelMatrix",k.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let nn=W.uniformsGroups;for(let cn=0,Rl=nn.length;cn<Rl;cn++){let cs=nn[cn];Ke.update(cs,gn),Ke.bind(cs,gn)}}return gn}function jp(A,z){A.ambientLightColor.needsUpdate=z,A.lightProbe.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function Qp(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,z,G){let W=te.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),te.get(A.texture).__webglTexture=z,te.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){let G=te.get(A);G.__webglFramebuffer=z,G.__useDefaultFramebuffer=z===void 0};let em=L.createFramebuffer();this.setRenderTarget=function(A,z=0,G=0){R=A,b=z,T=G;let W=!0,k=null,se=!1,ye=!1;if(A){let Se=te.get(A);if(Se.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(L.FRAMEBUFFER,null),W=!1;else if(Se.__webglFramebuffer===void 0)Ce.setupRenderTarget(A);else if(Se.__hasExternalTextures)Ce.rebindTextures(A,te.get(A.texture).__webglTexture,te.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ne=A.depthTexture;if(Se.__boundDepthTexture!==Ne){if(Ne!==null&&te.has(Ne)&&(A.width!==Ne.image.width||A.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(A)}}let ke=A.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(ye=!0);let Ve=te.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ve[z])?k=Ve[z][G]:k=Ve[z],se=!0):A.samples>0&&Ce.useMultisampledRTT(A)===!1?k=te.get(A).__webglMultisampledFramebuffer:Array.isArray(Ve)?k=Ve[G]:k=Ve,I.copy(A.viewport),U.copy(A.scissor),N=A.scissorTest}else I.copy(pe).multiplyScalar(H).floor(),U.copy(Le).multiplyScalar(H).floor(),N=$e;if(G!==0&&(k=em),Q.bindFramebuffer(L.FRAMEBUFFER,k)&&W&&Q.drawBuffers(A,k),Q.viewport(I),Q.scissor(U),Q.setScissorTest(N),se){let Se=te.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+z,Se.__webglTexture,G)}else if(ye){let Se=z;for(let ke=0;ke<A.textures.length;ke++){let Ve=te.get(A.textures[ke]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+ke,Ve.__webglTexture,G,Se)}}else if(A!==null&&G!==0){let Se=te.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Se.__webglTexture,G)}E=-1},this.readRenderTargetPixels=function(A,z,G,W,k,se,ye,Ae=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=te.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ye!==void 0&&(Se=Se[ye]),Se){Q.bindFramebuffer(L.FRAMEBUFFER,Se);try{let ke=A.textures[Ae],Ve=ke.format,Ne=ke.type;if(!le.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!le.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-W&&G>=0&&G<=A.height-k&&(A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ae),L.readPixels(z,G,W,k,Ue.convert(Ve),Ue.convert(Ne),se))}finally{let ke=R!==null?te.get(R).__webglFramebuffer:null;Q.bindFramebuffer(L.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(A,z,G,W,k,se,ye,Ae=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=te.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ye!==void 0&&(Se=Se[ye]),Se)if(z>=0&&z<=A.width-W&&G>=0&&G<=A.height-k){Q.bindFramebuffer(L.FRAMEBUFFER,Se);let ke=A.textures[Ae],Ve=ke.format,Ne=ke.type;if(!le.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!le.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let et=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,et),L.bufferData(L.PIXEL_PACK_BUFFER,se.byteLength,L.STREAM_READ),A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ae),L.readPixels(z,G,W,k,Ue.convert(Ve),Ue.convert(Ne),0);let mt=R!==null?te.get(R).__webglFramebuffer:null;Q.bindFramebuffer(L.FRAMEBUFFER,mt);let Rt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Nd(L,Rt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,et),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,se),L.deleteBuffer(et),L.deleteSync(Rt),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,G=0){let W=Math.pow(2,-G),k=Math.floor(A.image.width*W),se=Math.floor(A.image.height*W),ye=z!==null?z.x:0,Ae=z!==null?z.y:0;Ce.setTexture2D(A,0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,ye,Ae,k,se),Q.unbindTexture()};let tm=L.createFramebuffer(),nm=L.createFramebuffer();this.copyTextureToTexture=function(A,z,G=null,W=null,k=0,se=null){se===null&&(k!==0?(mr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),se=k,k=0):se=0);let ye,Ae,Se,ke,Ve,Ne,et,mt,Rt,Mt=A.isCompressedTexture?A.mipmaps[se]:A.image;if(G!==null)ye=G.max.x-G.min.x,Ae=G.max.y-G.min.y,Se=G.isBox3?G.max.z-G.min.z:1,ke=G.min.x,Ve=G.min.y,Ne=G.isBox3?G.min.z:0;else{let Pn=Math.pow(2,-k);ye=Math.floor(Mt.width*Pn),Ae=Math.floor(Mt.height*Pn),A.isDataArrayTexture?Se=Mt.depth:A.isData3DTexture?Se=Math.floor(Mt.depth*Pn):Se=1,ke=0,Ve=0,Ne=0}W!==null?(et=W.x,mt=W.y,Rt=W.z):(et=0,mt=0,Rt=0);let _t=Ue.convert(z.format),Be=Ue.convert(z.type),Et;z.isData3DTexture?(Ce.setTexture3D(z,0),Et=L.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Ce.setTexture2DArray(z,0),Et=L.TEXTURE_2D_ARRAY):(Ce.setTexture2D(z,0),Et=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,z.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,z.unpackAlignment);let ct=L.getParameter(L.UNPACK_ROW_LENGTH),gn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Zs=L.getParameter(L.UNPACK_SKIP_PIXELS),xn=L.getParameter(L.UNPACK_SKIP_ROWS),Yr=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Mt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Mt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ke),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ve),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ne);let wt=A.isDataArrayTexture||A.isData3DTexture,In=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){let Pn=te.get(A),nn=te.get(z),cn=te.get(Pn.__renderTarget),Rl=te.get(nn.__renderTarget);Q.bindFramebuffer(L.READ_FRAMEBUFFER,cn.__webglFramebuffer),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,Rl.__webglFramebuffer);for(let cs=0;cs<Se;cs++)wt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,te.get(A).__webglTexture,k,Ne+cs),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,te.get(z).__webglTexture,se,Rt+cs)),L.blitFramebuffer(ke,Ve,ye,Ae,et,mt,ye,Ae,L.DEPTH_BUFFER_BIT,L.NEAREST);Q.bindFramebuffer(L.READ_FRAMEBUFFER,null),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(k!==0||A.isRenderTargetTexture||te.has(A)){let Pn=te.get(A),nn=te.get(z);Q.bindFramebuffer(L.READ_FRAMEBUFFER,tm),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,nm);for(let cn=0;cn<Se;cn++)wt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pn.__webglTexture,k,Ne+cn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Pn.__webglTexture,k),In?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,nn.__webglTexture,se,Rt+cn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,nn.__webglTexture,se),k!==0?L.blitFramebuffer(ke,Ve,ye,Ae,et,mt,ye,Ae,L.COLOR_BUFFER_BIT,L.NEAREST):In?L.copyTexSubImage3D(Et,se,et,mt,Rt+cn,ke,Ve,ye,Ae):L.copyTexSubImage2D(Et,se,et,mt,ke,Ve,ye,Ae);Q.bindFramebuffer(L.READ_FRAMEBUFFER,null),Q.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else In?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(Et,se,et,mt,Rt,ye,Ae,Se,_t,Be,Mt.data):z.isCompressedArrayTexture?L.compressedTexSubImage3D(Et,se,et,mt,Rt,ye,Ae,Se,_t,Mt.data):L.texSubImage3D(Et,se,et,mt,Rt,ye,Ae,Se,_t,Be,Mt):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,se,et,mt,ye,Ae,_t,Be,Mt.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,se,et,mt,Mt.width,Mt.height,_t,Mt.data):L.texSubImage2D(L.TEXTURE_2D,se,et,mt,ye,Ae,_t,Be,Mt);L.pixelStorei(L.UNPACK_ROW_LENGTH,ct),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,gn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Zs),L.pixelStorei(L.UNPACK_SKIP_ROWS,xn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Yr),se===0&&z.generateMipmaps&&L.generateMipmap(Et),Q.unbindTexture()},this.initRenderTarget=function(A){te.get(A).__webglFramebuffer===void 0&&Ce.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ce.setTextureCube(A,0):A.isData3DTexture?Ce.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ce.setTexture2DArray(A,0):Ce.setTexture2D(A,0),Q.unbindTexture()},this.resetState=function(){b=0,T=0,R=null,Q.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var kt=()=>new D,Tn=()=>new st,Pi=xt.clamp,qc=Math.LN2,Kh=r=>Math.atan2(Math.sin(r),Math.cos(r)),Or={turn:{walk:.115,run:.145,stop:.07,air:.55,max:8.5,acc:75},speed:{start:.1,run:.17,stop:.085,brake:.15},lean:{fwd:.62,side:.6,max:[.15,.19,.17],freq:1.7,zeta:.58},lead:{chest:.34,head:.95,max:.62,freq:3.6,zeta:.85},bounce:{freq:2.1,zeta:.38,arm:1,elbow:1.3,head:.55,spine:.5},land:{half:.16},step:{far:.045,sec:.25,lift:.038}},ji={freq:2.9,zeta:.26,gain:.34,side:1.25,limit:.024,turn:.5},Ny={casual:1,bikini:1.1,pareo:1.1,hoodie:1.1,knit:1.1,cafe:1.2,pajama:1,dress:1.35,sundress:1.15,office:1.35,coat:1.6,yukata:1.8,sport:1.7};function pp(r,e,t,n,i){let s=2*qc/n,o=r-t,a=e+o*s,c=Math.exp(-s*i);return[c*(o+a*i)+t,c*(e-a*s*i)]}var Fr=class{constructor(e,t){this.w=2*Math.PI*e,this.z=t,this.x=this.v=0}to(e,t){let n=Math.max(1,Math.ceil(t/.008)),i=t/n;for(let s=0;s<n;s++)this.v+=(this.w*this.w*(e-this.x)-2*this.z*this.w*this.v)*i,this.x+=this.v*i;return this.x}reset(){this.x=this.v=0}},Fy=(r,e)=>{let t=r.w<0?-1:1,n=Math.hypot(r.x,r.y,r.z);return n<1e-7?e.set(2*t*r.x,2*t*r.y,2*t*r.z):e.set(r.x,r.y,r.z).multiplyScalar(t*2*Math.atan2(n,t*r.w)/n)},Oy=(r,e)=>{let t=r.length();if(t<1e-7)return e.set(r.x/2,r.y/2,r.z/2,1).normalize();let n=Math.sin(t/2)/t;return e.set(r.x*n,r.y*n,r.z*n,Math.cos(t/2))},Zh=(r,e,t)=>Fy(By.copy(e).invert().premultiply(r),t),By=Tn(),zy=Tn(),Qi=kt(),Jh=class extends Er{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i),o=1/Math.hypot(s[0],s[1],s[2],s[3]);for(let a=0;a<4;a++)s[a]*=o;return s}};function mp(r){for(let e of r.tracks)if(e.ValueTypeName==="vector")e.setInterpolation(hr);else if(e.ValueTypeName==="quaternion"){let t=e.values;for(let n=4;n<t.length;n+=4)if(t[n]*t[n-4]+t[n+1]*t[n-3]+t[n+2]*t[n-2]+t[n+3]*t[n-1]<0)for(let i=0;i<4;i++)t[n+i]*=-1;e.createInterpolant=function(n){return new Jh(this.times,this.values,4,n)}}}var Yc=class{constructor(e){this.ch=e,this.half=0,this.live=!1,this.hips=e.bones.Hips,this.dt=1/60,this.list=Object.values(e.bones).filter(n=>!/^(Hair|Earring|Bust)/.test(n.name)).map(n=>({b:n,raw:n.quaternion.clone(),pos:n.position.clone(),o0:n.quaternion.clone(),o1:n.quaternion.clone(),t0:Tn(),x:kt(),v:kt()}));let t=this.hips.position;this.h={o0:t.clone(),o1:t.clone(),t0:kt(),x:kt(),v:kt()}}restore(){for(let e of this.list)e.b.quaternion.copy(e.raw),e.b.position.copy(e.pos)}before(){for(let e of this.list)e.t0.copy(e.b.quaternion);this.h.t0.copy(this.hips.position)}after(e,t,n){for(let a of this.list)a.raw.copy(a.b.quaternion),a.pos.copy(a.b.position);let i=t>0,s=this.h,o=e||1/60;if(i){this.half=t,this.live=!0;for(let a of this.list)Zh(a.o0,a.t0,a.x),Zh(a.o0,a.o1,a.v).divideScalar(this.dt),a.v.sub(Zh(a.raw,a.t0,Qi).divideScalar(o)).clampLength(0,7);s.x.copy(s.o0).sub(s.t0),s.v.copy(s.o0).sub(s.o1).divideScalar(this.dt).sub(Qi.copy(this.hips.position).sub(s.t0).divideScalar(o)).clampLength(0,2.5)}if(i&&(s.half=t),n){this.live=!0,this.half=this.half||.08,s.half=Or.land.half;let a=this.hips.parent.getWorldQuaternion(Tn()).invert();Qi.copy(n.v).applyQuaternion(a),s.v.add(Qi),s.x.addScaledVector(Qi,-(n.t||0))}if(this.live){let a=2*qc/this.half,c=Math.exp(-a*e),l=0,h=(u,f)=>{Qi.copy(f).addScaledVector(u,a),u.addScaledVector(Qi,e).multiplyScalar(c),f.addScaledVector(Qi,-a*e).multiplyScalar(c),l=Math.max(l,u.lengthSq(),f.lengthSq()*.003)};for(let u of this.list)h(u.x,u.v),u.b.quaternion.premultiply(Oy(u.x,zy));if(a=2*qc/s.half,c=Math.exp(-a*e),h(s.x,s.v),this.hips.position.add(s.x),l<1e-8){this.live=!1,this.half=0;for(let u of this.list)u.x.set(0,0,0),u.v.set(0,0,0);s.x.set(0,0,0),s.v.set(0,0,0)}}for(let a of this.list)a.o1.copy(a.o0),a.o0.copy(a.b.quaternion);s.o1.copy(s.o0),s.o0.copy(this.hips.position),this.dt=o}},Kc=class{constructor(e){this.ch=e;let t=Or;this.p=new Fr(t.lean.freq,t.lean.zeta),this.r=new Fr(t.lean.freq,t.lean.zeta),this.l=new Fr(t.lead.freq,t.lead.zeta),this.b=new Fr(t.bounce.freq,t.bounce.zeta),this.on={fwd:0,side:0,lead:0},this.reset()}reset(){for(let e of[this.p,this.r,this.l,this.b])e.reset();this.y=null,this.lag=this.lagV=0}turn(e,t){let n=e.parent.getWorldQuaternion(Tn());e.quaternion.premultiply(n.clone().invert().multiply(t).multiply(n)),e.updateMatrixWorld(!0)}apply(e){let t=this.ch,n=t.bones,i=Or,s=t.go||{},o=i.lean.max,a=t.root.getWorldQuaternion(Tn()),c=t.seated()?0:1,l=this.p.to(Pi((s.acc||0)/9.8*i.lean.fwd,-o[1],o[0])*c,e),h=this.r.to(Pi((s.vel||0)*(s.spin||0)/9.8*i.lean.side,-o[2],o[2])*c,e),u=this.l.to(Pi((s.err||0)*.75,-i.lead.max,i.lead.max)*c,e),f=n.Hips.getWorldPosition(kt()),d=f.y;(this.y===null||Math.abs(d-this.y)>.6)&&(this.y=d,this.lag=0,this.lagV=0,this.vy=0);let g=Math.max(1,Math.ceil(e/.008)),x=e/g,m=this.b.w,p=e>0?(d-this.y)/e:0,v=Pi(p-(this.vy||0),-3.2,3.2)/g;for(let E=0;E<g;E++)this.lagV+=(-m*m*this.lag-2*this.b.z*m*this.lagV)*x-v,this.lag+=this.lagV*x;this.vy=p,this.y=d;let _=.14*Math.tanh(this.lag/.14)*c;this.e=_;let y=kt().set(0,0,1).applyQuaternion(a),M=kt().set(1,0,0).applyQuaternion(a),b=kt().set(0,1,0),T=(E,S,I=0)=>Tn().setFromAxisAngle(b,I).multiply(Tn().setFromAxisAngle(y,-S)).multiply(Tn().setFromAxisAngle(M,E));if(Math.abs(l)+Math.abs(h)+Math.abs(u)+Math.abs(_)<1e-5)return this.now=null,!1;let R=t.root.position;f.sub(R).applyQuaternion(T(l*.55,h*.75)).add(R),n.Hips.position.copy(n.Hips.parent.worldToLocal(f)),this.turn(n.Hips,T(l*.55,h*.75,u*.1)),this.turn(n.Spine,T(l*.25-_*i.bounce.spine*.5,h*.15,u*i.lead.chest*.5)),this.turn(n.Chest,T(l*.2-_*i.bounce.spine*.5,h*.1,u*i.lead.chest*.5)),this.turn(n.Neck,T(-l*.35-_*i.bounce.head*.4,-h*.4)),this.turn(n.Head,T(-l*.35-_*i.bounce.head*.6,-h*.4)),this.head=u*i.lead.head;for(let[E,S]of[["L",1],["R",-1]]){let I=Pi(_*i.bounce.arm+Math.abs(l)*.25,-.05,.22);this.turn(n["UpperArm_"+E],T(l*-.5,-S*I)),this.turn(n["LowerArm_"+E],T(-Math.abs(_)*i.bounce.elbow-Math.abs(l)*.4,0))}return!0}},Zc=class{constructor(){this.reset(0)}reset(e){this.yaw=e,this.spin=0,this.sp=0,this.ac=0,this.err=0}update(e,t,n,i,s){let o=Or,a=Pi(this.sp/3.2,0,1),c=t===null?0:Kh(t-this.yaw);if(t!==null){let x=this.yaw,m=this.spin,p=s?o.turn.air:o.turn.walk+(o.turn.run-o.turn.walk)*a,v=pp(x,m,x+c,p,e)[1];this.spin=Pi(Pi(v,m-o.turn.acc*e,m+o.turn.acc*e),-o.turn.max,o.turn.max),this.yaw=x+(m+this.spin)/2*e,c=Kh(t-this.yaw)}else this.spin*=Math.pow(.5,e/o.turn.stop),this.yaw+=this.spin*e;if(this.yaw=Kh(this.yaw),this.err=c,s){let x=Math.sin(this.yaw)*i.x+Math.cos(this.yaw)*i.z;i.x+=(Math.sin(this.yaw)*Math.max(x,n*.5)-i.x)*(1-Math.exp(-1.6*e))*(t===null?0:1),i.z+=(Math.cos(this.yaw)*Math.max(x,n*.5)-i.z)*(1-Math.exp(-1.6*e))*(t===null?0:1),this.sp=Math.max(0,x),this.ac=0;return}let l=n*Pi((Math.cos(c)+.55)/1.35,.1,1),h=l>this.sp,u=o.speed,f=h?n>1.8?u.run:u.start:u.stop+(u.brake-u.stop)*a;[this.sp,this.ac]=pp(this.sp,this.ac,l,f,e),this.sp=Math.max(0,this.sp);let d=2*qc/u.stop;this.rest=Math.max(0,2*this.sp/d+this.ac/d/d+this.sp/13);let g=1-Math.exp(-13*e);i.x+=(Math.sin(this.yaw)*this.sp-i.x)*g,i.z+=(Math.cos(this.yaw)*this.sp-i.z)*g,t===null&&this.sp<.01&&(i.x*=.7,i.z*=.7)}},Jc=class{constructor(e,t){this.ch=e,this.list=t.bones.filter(n=>/^Bust/.test(n.n)&&e.bones[n.n]).map(n=>{let i=e.bones[n.n];return{bone:i,len:Math.hypot(...n.t.map((s,o)=>s-n.h[o])),rest:i.quaternion.clone(),pos:i.position.clone(),g:kt(),g0:kt(),v0:kt(),x:kt(),v:kt()}})}goal(e,t){return e.bone.quaternion.copy(e.rest),e.bone.position.copy(e.pos),e.bone.updateMatrixWorld(!0),e.bone.localToWorld(t.set(0,e.len,0))}reset(){for(let e of this.list)this.goal(e,e.g),e.g0.copy(e.g),e.v0.set(0,0,0),e.x.set(0,0,0),e.v.set(0,0,0)}update(e){if(e<=0)return;let t=Ny[this.ch.wear?.id]||1,n=2*Math.PI*ji.freq*Math.sqrt(t),i=2*ji.zeta*Math.sqrt(t)*n,s=ji.limit/t,o=Math.max(1,Math.ceil(e/.004)),a=e/o,c=kt(),l=kt(),h=kt(),u=this.ch.root.getWorldQuaternion(Tn()),f=u.clone().invert();for(let d of this.list){this.goal(d,d.g),d.g.distanceTo(d.g0)>.6&&(d.g0.copy(d.g),d.v0.set(0,0,0),d.x.set(0,0,0),d.v.set(0,0,0));let g=l.copy(d.g).sub(d.g0).divideScalar(e),x=c.copy(g).sub(d.v0).clampLength(0,3.2).applyQuaternion(f).multiplyScalar(ji.gain/t/o);d.v0.copy(g),d.g0.copy(d.g),x.x*=.6,x.z*=.45;for(let b=0;b<o;b++){let T=d.x.lengthSq()/(s*s),R=n*n*(1+.6*T);d.v.sub(x),h.set(d.x.x*ji.side,d.x.y,d.x.z*ji.side).multiplyScalar(-R).addScaledVector(d.v,-i*(1+.4*T)),d.v.addScaledVector(h,a),d.x.addScaledVector(d.v,a)}let m=d.x.length(),p=m>1e-7?1.25*s*Math.tanh(m/(1.25*s))/m:1;if(h.copy(d.x).multiplyScalar(p).applyQuaternion(u),d.out=m*p,m<1e-6)continue;let v=d.bone.getWorldPosition(kt()),_=d.g.clone().sub(v).normalize(),y=d.g.clone().addScaledVector(h,ji.turn).sub(v).normalize(),M=Tn().setFromUnitVectors(_,y).multiply(d.bone.getWorldQuaternion(Tn()));d.bone.quaternion.copy(d.bone.parent.getWorldQuaternion(Tn()).invert().multiply(M)),d.bone.position.copy(d.bone.parent.worldToLocal(v.addScaledVector(h,1-ji.turn))),d.bone.updateMatrixWorld(!0)}}};var qt=()=>new D,$t=()=>new st,No=new D(0,1,0),$h=new st,Br=xt.damp,Li=xt.clamp,jc=Math.PI/180,gp=32*jc,ky=36*jc,Hy=115.19*jc,Vy=[.006,-.106],jh=[.092,-.048],Gy=[.03,.062],$c=class{constructor(e){this.ch=e,this.on=this.stand=1,this.tilt=0,this.kn=0,this.drop=0,this.reach=0,this.stride=1,this.pace=1,this.n=qt().set(0,1,0),this.legs=["L","R"].map(t=>({up:e.bones["UpperLeg_"+t],half:e.bones["LegHalf_"+t],low:e.bones["LowerLeg_"+t],foot:e.bones["Foot_"+t],toe:e.bones["Toe_"+t],H:qt(),K:qt(),A:qt(),T:qt(),q:$t()})),this.flat={height:()=>0,sole:()=>0}}normal(e,t,n,i,s=.06){i.set(e.height(t-s,n)-e.height(t+s,n),2*s,e.height(t,n-s)-e.height(t,n+s)).normalize();let o=Math.acos(Li(i.y,-1,1));return o>gp&&i.lerp(No,1-gp/o).normalize(),i}raise(e){let t=this.ch.wear?.lift||0;return t?((this.up?.G!==e||this.up.h!==t)&&(this.up={G:e,h:t,height:(n,i)=>e.height(n,i)+t,sole:(n,i)=>e.sole(n,i)+t}),this.up):e}turn(e,t){let n=e.getWorldQuaternion($t()),i=e.parent.getWorldQuaternion($t()).invert();e.quaternion.copy(i.multiply(t.clone().multiply(n)))}update(e,{ground:t,lie:n,kneel:i}){let s=this.ch,o=this.raise(t||this.flat),a=s.root.position,c=s.wear?.stride??1,l=o.height(a.x,a.z),h=a.y-l;s.air=h,this.stand=Br(this.stand,n?0:1,14,e),this.on=this.stand*(1-xt.smoothstep(h,.06,.42)),this.tilt=Br(this.tilt,n?1:0,8,e);let u=this.normal(o,a.x,a.z,this.n,.3),f=u.clone().applyQuaternion(s.root.quaternion.clone().invert());s.model.quaternion.copy($h).slerp($t().setFromUnitVectors(No,f),this.tilt),s.model.position.y=this.tilt*((o.sole(a.x-.3,a.z)+o.sole(a.x+.3,a.z)+o.sole(a.x,a.z-.3)+o.sole(a.x,a.z+.3))/4-l);let d=this.tilt*(s.wear?.lift||0);if(s.model.position.y-=d,s.root.updateMatrixWorld(!0),this.kn=Br(this.kn,i?1:0,8,e),this.kn>.02){let C=0,O=a.y+s.model.position.y,B=qt();for(let X of this.legs)C=Math.min(C,X.low.getWorldPosition(B).y-O-.055,X.foot.getWorldPosition(B).y-O-.038,X.toe.getWorldPosition(B).y-O-.02);C<0&&(s.model.position.y-=C*this.kn,s.root.updateMatrixWorld(!0))}let g=qt().set(0,0,1).applyQuaternion(s.root.quaternion),x=qt().crossVectors(No,g),m=Math.abs(Math.atan2(-(u.x*g.x+u.z*g.z),u.y))/jc;if(this.stride=Br(this.stride,Li(1-.018*(m-3),.5,1)*c,5,e),this.pace=Li(1-.012*(m-5),.65,1)*c,i||this.on<.002&&!n){this.drop=0,s.body.apply(e);for(let C of this.legs)C.last=null;return}let p=s.go,v=p?.air&&p.fall<.16?1-p.fall/.16:0;this.reach=v>this.reach?v:Br(this.reach,v,s.speed>.5?14:7,e);let _=0,y=1e9,M=s.root.quaternion.clone().multiply(s.model.quaternion).multiply(s.root.quaternion.clone().invert()),b=M.clone().invert(),T=No.clone().applyQuaternion(M),R=C=>a.y+s.model.position.y+d-(T.x*(C.x-a.x)+T.z*(C.z-a.z))/T.y,E=C=>{let O=qt().set(0,1,0).applyQuaternion(b.clone().multiply(C.fw).multiply(this.rest(C)));return Math.atan2(O.dot(g),O.y)};for(let C of this.legs){C.up.getWorldPosition(C.H),C.low.getWorldPosition(C.K),C.foot.getWorldPosition(C.A),C.fw=C.foot.getWorldQuaternion($t());let O=E(C),B=O<0?Vy:Gy,X=jh[0]-B[0],H=jh[1]-B[1],j=C.A.clone().sub(a).dot(g)-(X*Math.sin(O)+H*Math.cos(O))+H,re=C.A.y-R(C.A)-(B[0]+X*Math.cos(O)-H*Math.sin(O));C.lift=h+Math.max(re,0),C.A0=C.A.clone(),C.A.addScaledVector(g,-(j-jh[1])*(1-this.stride)*this.on),C.h0=re}this.footwork(e,n,x);for(let C of this.legs){let O=C.h0,B=qt().set(C.A.x,a.y,C.A.z),X=this.normal(o,C.A.x,C.A.z,qt());C.q.copy($h).slerp($t().setFromUnitVectors(No,X),this.on),C.T.copy(C.A).sub(B).applyQuaternion(C.q).add(B),C.T.y+=(o.sole(C.A.x,C.A.z)-l)*this.on+Math.max(-O,0)-Math.max(O,0)*this.reach,C.a=C.H.distanceTo(C.K),C.b=C.K.distanceTo(C.A0),C.toA=C.toe.getWorldPosition(qt()).sub(C.A0).applyQuaternion(C.q),C.far=Math.max((C.a+C.b)*.9985,C.H.distanceTo(C.A0)),_+=(C.T.y-C.A.y-Math.max(-O,0))/2,y=Math.min(y,C.T.y+Math.sqrt(Math.max(C.far*C.far-(C.T.x-C.H.x)**2-(C.T.z-C.H.z)**2,.01))-C.H.y+C.lift*.7)}let S=Math.min(_,y);this.drop=Math.min(Br(this.drop,S,S<this.drop?16:h>.01?12:s.speed>.3?1.6:6,e),y);let I=s.bones.Hips,U=I.getWorldPosition(qt());U.y+=this.drop,I.position.copy(I.parent.worldToLocal(U)),I.updateMatrixWorld(!0);for(let C of this.legs)C.foot.getWorldPosition(C.A0);s.body.apply(e);let N=qt();for(let C of this.legs){let O=C.up.getWorldPosition(C.H),B=C.low.getWorldPosition(C.K);N.copy(C.A0);let X=C.foot.getWorldPosition(C.A0);C.T.addScaledVector(N.subVectors(X,N),1-this.on),C.heel=0;let H=C.T.clone(),j=C.toA.clone().add(H),re=C.toA.clone().normalize(),pe=this.solve(C,O,B,X);for(let Ye=0;Ye<4;Ye++){let Z=this.dorsi(pe,re.clone().applyAxisAngle(x,C.heel))-ky;if(Z<.004&&C.heel<.004)break;C.heel=Li(C.heel+Z*.75,0,1),C.T.copy(H).sub(j).applyAxisAngle(x,C.heel).add(j),pe=this.solve(C,O,B,X)}C.heel*=this.on;let{qu:Le,ql:$e}=pe,nt=C.low.getWorldQuaternion($t());this.turn(C.half,$h.clone().slerp(Le,.5)),this.turn(C.up,Le),C.up.updateMatrixWorld(!0),C.low.quaternion.copy(C.up.getWorldQuaternion($t()).invert().multiply($e.clone().multiply(nt))),C.low.updateMatrixWorld(!0),C.foot.quaternion.copy(C.low.getWorldQuaternion($t()).invert().multiply($t().setFromAxisAngle(x,C.heel).multiply(C.q).multiply(C.fw))),C.foot.updateMatrixWorld(!0),C.heel>1e-4&&this.turn(C.toe,$t().setFromAxisAngle(x,-C.heel)),C.up.updateMatrixWorld(!0)}}footwork(e,t,n){let i=this.ch,s=Or.step,o=i.go,a=i.cur,c=a==="Land"?i.act.Land.time:9,l=o&&!o.moving&&!o.air&&!t&&i.speed<1.15&&this.on>.97&&(!a||["Wave","Cheer","Bow","Think","Stretch","Land"].includes(a)),h=qt(),u=qt(),f=[0,0];l&&this.legs.forEach((d,g)=>{d.plant||=(d.last||d.A).clone(),f[g]=Math.hypot(d.A.x+o.rest.x-d.plant.x,d.A.z+o.rest.z-d.plant.z)}),this.legs.forEach((d,g)=>{let x=this.legs[1-g];if(d.off||=qt(),d.up2=0,l){let m=d.h0>.03&&i.speed>.25&&!(d.s>=0),p=_=>_*_*_*(_*(6*_-15)+10),v=c<.34?.3:s.far;if(!(d.s>=0)&&f[g]>v&&!(x.s>=0&&x.s<.7)&&(m||f[g]>=f[1-g]||x.s>=.7)&&(d.s=0,d.from=d.plant.clone(),d.high=Li(f[g]/.14,.7,1.25),m)){d.s=.3,d.high=0;let _=p(.3);d.from.sub(h.copy(d.A).add(o.rest).multiplyScalar(_)).divideScalar(1-_)}if(d.s>=0){d.s+=e/s.sec;let _=Li(d.s,0,1),y=p(_);d.plant.lerpVectors(d.from,h.copy(d.A).add(o.rest),y),d.up2=d.high*s.lift*Math.sin(Math.PI*_)**1.2,d.fw.premultiply($t().setFromAxisAngle(n,.55*d.high*Math.sin(Math.PI*_)*(1-_))),_>=1&&(d.s=-1)}d.off.set(d.plant.x-d.A.x,0,d.plant.z-d.A.z)}else d.plant=null,d.s=-1,d.off.multiplyScalar(Math.pow(.5,e/.05));d.A.x+=d.off.x,d.A.z+=d.off.z,d.A.y+=d.up2,d.last=u.copy(d.A).clone()})}dorsi({shin:e},t){return Hy-Math.acos(Li(-e.dot(t),-1,1))}rest(e){return e.r0||=$t().setFromRotationMatrix(new ve().extractRotation(this.inv(e.foot)))}inv(e){let t=this.ch.skins[0].skeleton;return t.boneInverses[t.bones.indexOf(e)]}solve(e,t,n,i){let s=Li(t.distanceTo(e.T),Math.abs(e.a-e.b)+.02,e.a+e.b-1e-5),o=e.T.clone().sub(t).normalize(),a=$t().setFromUnitVectors(i.clone().sub(t).normalize(),o),c=n.clone().sub(t).applyQuaternion(a),l=c.clone().addScaledVector(o,-c.dot(o));l.lengthSq()<1e-7&&l.set(0,0,1).applyQuaternion(this.ch.root.quaternion),l.normalize();let h=Li((e.a*e.a+s*s-e.b*e.b)/(2*e.a*s),-1,1),u=o.clone().multiplyScalar(e.a*h).addScaledVector(l,e.a*Math.sqrt(1-h*h)),f=$t().setFromUnitVectors(c.normalize(),u.clone().normalize()).multiply(a),d=i.clone().sub(n).applyQuaternion(f).normalize(),g=e.T.clone().sub(t).sub(u).normalize();return{qu:f,ql:$t().setFromUnitVectors(d,g).multiply(f),shin:g}}};function es(r,e=!1){let t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,c=new pt,l=0;for(let h=0;h<r.length;++h){let u=r[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<r.length;++f){let d=r[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=r[f].attributes.position.count}c.setIndex(u)}for(let h in s){let u=xp(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=xp(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function xp(r){let e,t,n,i=-1,s=0;for(let l=0;l<r.length;++l){let h=r[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new Fe(o,t,n),c=0;for(let l=0;l<r.length;++l){let h=r[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,c);c+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function Qh(r,e){if(e===Eh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Pr||e===Do){let t=r.getIndex();if(t===null){let o=[],a=r.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);r.setIndex(o),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let n=t.count-2,i=[];if(e===Pr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var Qc=class extends ri{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ou(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new vu(t)})}load(e,t,n,i){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Ri.extractUrlBase(e);o=Ri.resolveURL(l,this.path)}else o=Ri.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){i?i(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new wr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,o,function(h){t(h),s.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let s,o={},a={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===bp){try{o[Qe.KHR_BINARY_GLTF]=new Mu(e)}catch(u){i&&i(u);return}s=JSON.parse(o[Qe.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Ru(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(u){case Qe.KHR_MATERIALS_UNLIT:o[u]=new su;break;case Qe.KHR_DRACO_MESH_COMPRESSION:o[u]=new bu(s,this.dracoLoader);break;case Qe.KHR_TEXTURE_TRANSFORM:o[u]=new Su;break;case Qe.KHR_MESH_QUANTIZATION:o[u]=new Eu;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}};function Wy(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var Qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},iu=class{constructor(e){this.parser=e,this.name=Qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,h=new ce(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Wt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ls(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Is(h),l.distance=u;break;case"spot":l=new So(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),ci(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},su=class{constructor(){this.name=Qe.KHR_MATERIALS_UNLIT}getMaterialType(){return Xt}extendParams(e,t,n){let i=[];e.color=new ce(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Wt),e.opacity=o[3]}s.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",s.baseColorTexture,Tt))}return Promise.all(i)}},ru=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},ou=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ze(a,a)}return Promise.all(s)}},au=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},cu=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},lu=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new ce(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Wt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Tt)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},hu=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},uu=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ce().setRGB(a[0],a[1],a[2],Wt),Promise.all(s)}},fu=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=i.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},du=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ce().setRGB(a[0],a[1],a[2],Wt),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Tt)),Promise.all(s)}},pu=class{constructor(e){this.parser=e,this.name=Qe.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},mu=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let s=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},gu=class{constructor(e){this.parser=e,this.name=Qe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},xu=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},_u=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=i.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},yu=class{constructor(e){this.name=Qe.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},vu=class{constructor(e){this.name=Qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==Un.TRIANGLES&&l.mode!==Un.TRIANGLE_STRIP&&l.mode!==Un.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let g of u){let x=new ve,m=new D,p=new st,v=new D(1,1,1),_=new Wn(g.geometry,g.material,f);for(let y=0;y<f;y++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&v.fromBufferAttribute(c.SCALE,y),_.setMatrixAt(y,x.compose(m,p,v));for(let y in c)if(y==="_COLOR_0"){let M=c[y];_.instanceColor=new Qn(M.array,M.itemSize,M.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,c[y]);bt.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},bp="glTF",Fo=12,_p={JSON:1313821514,BIN:5130562},Mu=class{constructor(e){this.name=Qe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Fo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==bp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Fo,s=new DataView(e,Fo),o=0;for(;o<i;){let a=s.getUint32(o,!0);o+=4;let c=s.getUint32(o,!0);if(o+=4,c===_p.JSON){let l=new Uint8Array(e,Fo+o,a);this.content=n.decode(l)}else if(c===_p.BIN){let l=Fo+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},bu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Tu[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Tu[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=zr[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let g in d.attributes){let x=d.attributes[g],m=c[g];m!==void 0&&(x.normalized=m)}u(d)},a,l,Wt,f)})})}},Su=class{constructor(){this.name=Qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Eu=class{constructor(){this.name=Qe.KHR_MESH_QUANTIZATION}},el=class extends Ei{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,g=e*l,x=g-l,m=-2*d+3*f,p=d-f,v=1-m,_=p-f+u;for(let y=0;y!==a;y++){let M=o[x+y+a],b=o[x+y+c]*h,T=o[g+y+a],R=o[g+y]*h;s[y]=v*M+_*b+m*T+p*R}return s}},Xy=new st,wu=class extends el{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return Xy.fromArray(s).normalize().toArray(s),s}},Un={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},zr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},yp={9728:Gt,9729:Nt,9984:nc,9985:Tr,9986:Ns,9987:Xn},vp={33071:Jn,33648:fr,10497:ln},eu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Tu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ts={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},qy={CUBICSPLINE:void 0,LINEAR:_s,STEP:xs},tu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Yy(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new As({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:vn})),r.DefaultMaterial}function Vs(r,e,t){for(let n in t.extensions)r[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ci(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ky(r,e,t){let n=!1,i=!1,s=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(s=!0),n&&i&&s)break}if(!n&&!i&&!s)return Promise.resolve(r);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;a.push(f)}if(s){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(r.morphAttributes.position=h),i&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=f),r.morphTargetsRelative=!0,r})}function Zy(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)r.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Jy(r){let e,t=r.extensions&&r.extensions[Qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+nu(t.attributes):e=r.indices+":"+nu(r.attributes)+":"+r.mode,r.targets!==void 0)for(let n=0,i=r.targets.length;n<i;n++)e+=":"+nu(r.targets[n]);return e}function nu(r){let e="",t=Object.keys(r).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+r[t[n]]+";";return e}function Au(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function $y(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var jy=new ve,Ru=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Wy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||s&&o<98?this.textureLoader=new Ai(this.options.manager):this.textureLoader=new wo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new wr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Vs(s,a,i),ci(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())s(h,a.children[l])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Qe.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,o){n.load(Ri.resolveURL(t.uri,i.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=eu[i.type],a=zr[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Fe(l,o,c))}let s=[];return i.bufferView!==void 0?s.push(this.getDependency("bufferView",i.bufferView)):s.push(null),i.sparse!==void 0&&(s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],c=eu[i.type],l=zr[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,m;if(d&&d!==u){let p=Math.floor(f/d),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,_=t.cache.get(v);_||(x=new l(a,p*d,i.count*d/h),_=new _r(x,d/h),t.cache.add(v,_)),m=new yr(_,c,f%d/h,g)}else a===null?x=new l(i.count*c):x=new l(a,f,i.count*c),m=new Fe(x,c,g);if(i.sparse!==void 0){let p=eu.SCALAR,v=zr[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,M=new v(o[1],_,i.sparse.count*p),b=new l(o[2],y,i.sparse.count*c);a!==null&&(m=new Fe(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,R=M.length;T<R;T++){let E=M[T];if(m.setX(E,b[T*c]),c>=2&&m.setY(E,b[T*c+1]),c>=3&&m.setZ(E,b[T*c+2]),c>=4&&m.setW(E,b[T*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let i=this,s=this.json,o=s.textures[e],a=s.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(s.samplers||{})[o.sampler]||{};return h.magFilter=yp[f.magFilter]||Nt,h.minFilter=yp[f.minFilter]||Xn,h.wrapS=vp[f.wrapS]||ln,h.wrapT=vp[f.wrapT]||ln,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Gt&&h.minFilter!==Nt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){let m=new Ft(x);m.needsUpdate=!0,f(m)}),t.load(Ri.resolveURL(u,s.path),g,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),ci(u,o),u.userData.mimeType=o.mimeType||$y(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[Qe.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Qe.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=s.associations.get(o);o=s.extensions[Qe.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Ki,rn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Ss,rn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||s||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return As}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],o,a={},c=s.extensions||{},l=[];if(c[Qe.KHR_MATERIALS_UNLIT]){let u=i[Qe.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,s,t))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new ce(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Wt),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,Tt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Ct);let h=s.alphaMode||tu.OPAQUE;if(h===tu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===tu.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Xt&&(l.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new ze(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==Xt&&(l.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Xt){let u=s.emissiveFactor;a.emissive=new ce().setRGB(u[0],u[1],u[2],Wt)}return s.emissiveTexture!==void 0&&o!==Xt&&l.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Tt)),Promise.all(l).then(function(){let u=new o(a);return s.name&&(u.name=s.name),ci(u,s),t.associations.set(u,{materials:e}),s.extensions&&Vs(i,u,s),u})}createUniqueName(e){let t=gt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[Qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Mp(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=Jy(l),u=i[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[Qe.KHR_DRACO_MESH_COMPRESSION]?f=s(l):f=Mp(new pt,l,t),i[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?Yy(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let x=h[d],m=o[d],p,v=l[d];if(m.mode===Un.TRIANGLES||m.mode===Un.TRIANGLE_STRIP||m.mode===Un.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new Mi(x,v):new ht(x,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Un.TRIANGLE_STRIP?p.geometry=Qh(p.geometry,Do):m.mode===Un.TRIANGLE_FAN&&(p.geometry=Qh(p.geometry,Pr));else if(m.mode===Un.LINES)p=new br(x,v);else if(m.mode===Un.LINE_STRIP)p=new Es(x,v);else if(m.mode===Un.LINE_LOOP)p=new mo(x,v);else if(m.mode===Un.POINTS)p=new ei(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Zy(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),ci(p,s),m.extensions&&Vs(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return s.extensions&&Vs(i,u[0],s),u[0];let f=new Ut;s.extensions&&Vs(i,f,s),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Dt(xt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ps(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ci(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let s=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new ve;s!==null&&f.fromArray(s.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Yi(a,c)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],g=i.samplers[d.sampler],x=d.target,m=x.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,v=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),l.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let _=0,y=f.length;_<y;_++){let M=f[_],b=d[_],T=g[_],R=x[_],E=m[_];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let S=n._createAnimationTracks(M,b,T,R,E);if(S)for(let I=0;I<S.length;I++)p.push(S[I])}let v=new Rs(s,void 0,p);return ci(v,i),v})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,i.mesh,s);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,jy)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?i.createUniqueName(s.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),s.camera!==void 0&&a.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(s.isBone===!0?h=new vr:l.length>1?h=new Ut:l.length===1?h=l[0]:h=new bt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(s.name&&(h.userData.name=s.name,h.name=o),ci(h,s),s.extensions&&Vs(n,h,s),s.matrix!==void 0){let u=new ve;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new Ut;n.name&&(s.name=i.createUniqueName(n.name)),ci(s,n),n.extensions&&Vs(t,s,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)s.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof rn||f instanceof Ft)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=l(s),s})}_createAnimationTracks(e,t,n,i,s){let o=[],a=e.name?e.name:e.uuid,c=[];ts[s.path]===ts.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(ts[s.path]){case ts.weights:l=ni;break;case ts.rotation:l=ii;break;case ts.translation:case ts.scale:l=si;break;default:switch(n.itemSize){case 1:l=ni;break;case 2:case 3:default:l=si;break}break}let h=i.interpolation!==void 0?qy[i.interpolation]:_s,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let g=new l(c[f]+"."+ts[s.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Au(t.constructor),i=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ii?wu:el;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Qy(r,e,t){let n=e.attributes,i=new Mn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new D(c[0],c[1],c[2]),new D(l[0],l[1],l[2])),a.normalized){let h=Au(zr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new D,c=new D;for(let l=0,h=s.length;l<h;l++){let u=s[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=Au(zr[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}r.boundingBox=i;let o=new un;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,r.boundingSphere=o}function Mp(r,e,t){let n=e.attributes,i=[];function s(o,a){return t.getDependency("accessor",o).then(function(c){r.setAttribute(a,c)})}for(let o in n){let a=Tu[o]||o.toLowerCase();a in r.attributes||i.push(s(n[o],a))}if(e.indices!==void 0&&!r.index){let o=t.getDependency("accessor",e.indices).then(function(a){r.setIndex(a)});i.push(o)}return tt.workingColorSpace!==Wt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${tt.workingColorSpace}" not supported.`),ci(r,e),Qy(r,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Ky(r,e.targets,t):r})}var ev={cols:44,row:.046,rate:480,least:240,budget:4,gravity:9.8,shear:2e-5,bend:6e-4,press:2e-4,shape:14,damp:1.1,air:5,skim:.5,follow:.45,skin:.007,rub:.05,pinch:.9,shin:.004,palm:.02,floor:.01,grip:.2,self:.012,sit:.7,step:.85,cone:.62,pop:.0025,still:[.1,.002,.01],rest:14,taut:1.12,stretch:1.015,speed:9},Qt=(r,e,t)=>Math.min(t,Math.max(e,r)),jt=Math.PI*2,Iu=-.01,mn=(r,e,t)=>{let n=Qt((t-r)/(e-r),0,1);return n*n*(3-2*n)},Di=(r,e)=>{let t=Math.atan2(r,e-Iu);return t<0?t+jt:t},Sp=["UpperLeg_L","UpperLeg_R","LowerLeg_L","LowerLeg_R","Hips","Foot_L","Foot_R"],tv=[[.086,.046,-.078],[.082,.036,.105],.046];function tl(r,e){let t=s=>({y0:s.z[0]/1e3,y1:s.z[1]/1e3,n:s.t.length-1,t:Float64Array.from(s.t.flatMap(([o,a,c,l])=>[o/1e3,-a/1e3,c/1e3,l/1e3]))}),n=t(r.UpperLeg),i=t(r.LowerLeg);return[n,n,i,i,e]}function nl(r,e){let t=r.attributes.position.array,n=r.attributes.skinIndex.array,i=r.attributes.skinWeight.array,s=.84,o=1.02,a=9,c=new Float64Array((a+1)*4),l=e.map(f=>/^(Hips|Spine|UpperLeg)/.test(f)),h=Array.from({length:a+1},()=>[0,9,-9]),u=Pu(i);for(let f=0;f<t.length/3;f++){let d=t[f*3+1];if(d<s-.02||d>o+.02)continue;let g=0;for(let m=0;m<4;m++)l[n[f*4+m]]&&(g+=i[f*4+m]*u);if(g<.5)continue;let x=h[Qt(Math.round((d-s)/(o-s)*a),0,a)];x[0]=Math.max(x[0],Math.abs(t[f*3])),x[1]=Math.min(x[1],t[f*3+2]),x[2]=Math.max(x[2],t[f*3+2])}return h.forEach((f,d)=>{f[1]>f[2]&&d&&(h[d]=h[d-1].slice())}),h.forEach((f,d)=>c.set([0,(f[1]+f[2])/2,f[0],(f[2]-f[1])/2],d*4)),{y0:s,y1:o,n:a,t:c}}var Pu=r=>r instanceof Uint8Array?1/255:r instanceof Uint16Array?1/65535:1,Gs=class{constructor(e,t,n,i,s={}){this.o={...ev,...s},this.sec=n,this.get=i,this.floor=new D(0,-9,0),this.up=new D(0,1,0),this.wind=new D,this.ready=!1,this.ms=0,this.names=t,this.sk=t.map(o=>o.startsWith("Skirt")),this.grid(e),this.build(),this.threads(),this.margins(),this.base=t.length,this.attach(e,t)}pick(e){let t=e.attributes.skinIndex.array,n=e.attributes.skinWeight.array,i=Pu(n),s=new Float32Array(t.length/4);for(let o=0;o<t.length;o++)this.sk[t[o]]&&(s[o>>2]+=n[o]*i);return s}topOf(e){return Math.min(.985,Math.max(...e.map(t=>t[1])))}grid(e){let t=this.o,n=[];for(let m of e){let p=m.attributes.position.array,v=this.pick(m),_=[];for(let y=0;y<v.length;y++)v[y]>.5&&_.push([Di(p[y*3],p[y*3+2]),p[y*3+1],Math.hypot(p[y*3],p[y*3+2]-Iu)]);_.length>n.length&&(n.length=0,n.push(..._))}let i=this.top=this.topOf(n),s=n.filter(m=>m[1]<i-.06).map(m=>m[0]).sort((m,p)=>m-p),o=0,a=0;for(let m=0;m<s.length;m++){let p=m?s[m]-s[m-1]:s[0]+jt-s[s.length-1];p>o&&(o=p,a=s[m])}let c=this.open=o>.062,l=this.C=c?Math.max(12,Math.round(t.cols*(jt-o)/jt)):t.cols;this.a0=c?a:0,this.da=c?(jt-o)/(l-1):jt/l;let h=120,u=new Float64Array(h).fill(9);for(let[m,p]of n){let v=Math.floor(m/jt*h)%h;u[v]=Math.min(u[v],p)}for(let m=0;m<h;m++)for(let p=0;p<h;p++)u[p]===9&&(u[p]=Math.min(u[(p+1)%h],u[(p+h-1)%h]));this.hem=Float64Array.from(u,(m,p)=>{let v=0;for(let _=-2;_<=2;_++)v+=u[(p+_+h)%h];return v/5}),this.low=Math.min(...this.hem);let f=this.R=Qt(Math.round((i-this.low)/t.row),6,22)+1,d=this.N=l*f;this.rest=new Float64Array(d*3),this.inner=new Float64Array(d);let g=90,x=Array.from({length:g},()=>[]);for(let m of n)x[Math.floor(m[0]/jt*g)%g].push(m);for(let m=0;m<l;m++){let p=(this.a0+m*this.da)%jt,v=this.hemAt(p);for(let _=0;_<f;_++){let y=i+(v-i)*_/(f-1),M=0,b=0,T=9,R=9,E=.2,S=this.da*.55,I=t.row*.5,U=Math.ceil(S*2.5/jt*g),N=Math.floor(p/jt*g);for(let B=-U;B<=U;B++)for(let X of x[(N+B+g)%g]){let H=X[0]-p;H-=jt*Math.round(H/jt);let j=(X[1]-y)/I;if(Math.abs(j)>2.5)continue;let re=Math.exp(-.5*((H/S)**2+j*j));M+=re,b+=re*X[2],re>.3&&(T=Math.min(T,X[2]));let pe=Math.abs(H)+Math.abs(j);pe<R&&(R=pe,E=X[2])}let C=M>1e-4?b/M:E,O=(m+_*l)*3;this.rest[O]=C*Math.sin(p),this.rest[O+1]=y,this.rest[O+2]=Iu+C*Math.cos(p),this.inner[m+_*l]=T<9?Math.max(0,C-T):0}}for(let m of["p","q","v","g","g0","n"])this[m]=new Float64Array(d*3);this.touch=new Uint8Array(d),this.hold=new Float64Array(d).fill(1),this.calm=this.wide=this.loose=0,this.bent=[0,0],this.ease=[1,1],this.fold=[!1,!1],this.drag=[0,0,0],this.F=new Float64Array(d*9),this.F0=new Float64Array(d*9),this.frames(this.rest,this.F0)}build(){let{N:e}=this;this.bones=[],this.inverse=[];let t=this.F0,n=this.rest;for(let i=0;i<e;i++){let s=i*9,o=i*3,a=new ve().set(t[s],t[s+1],t[s+2],0,t[s+3],t[s+4],t[s+5],0,t[s+6],t[s+7],t[s+8],0,0,0,0,1);a.multiply(new ve().makeTranslation(-n[o],-n[o+1],-n[o+2])),this.inverse.push(a),this.bones.push({matrixWorld:new ve})}}hemAt(e){let t=this.hem.length,n=e/jt*t-.5,i=Math.floor(n),s=n-i;return this.hem[(i+t)%t]*(1-s)+this.hem[(i+1+t)%t]*s}threads(){let{C:e,R:t,rest:n,open:i,o:s}=this,o=[],a=(u,f,d)=>o.push([u,f,Math.hypot(n[u*3]-n[f*3],n[u*3+1]-n[f*3+1],n[u*3+2]-n[f*3+2]),d]),c=(u,f)=>(i?u:(u+e)%e)+f*e,l=i?e-1:e;for(let u=1;u<t;u++){for(let f=0;f<l;f++)a(c(f,u),c(f+1,u),0);for(let f=0;f<e;f++)a(c(f,u-1),c(f,u),0)}for(let u=1;u<t;u++)for(let f=0;f<l;f++)a(c(f,u-1),c(f+1,u),s.shear),a(c(f+1,u-1),c(f,u),s.shear);for(let u=1;u<t;u++)for(let f=0;f<l-(i?1:0);f++)a(c(f,u),c(f+2,u),s.bend);for(let u=2;u<t;u++)for(let f=0;f<e;f++)a(c(f,u-2),c(f,u),s.bend);this.M=o.length,this.ea=Int32Array.from(o,u=>u[0]),this.eb=Int32Array.from(o,u=>u[1]),this.el=Float64Array.from(o,u=>u[2]),this.ec=Float64Array.from(o,u=>u[3]),this.ew=Float64Array.from(o,u=>{let f=Math.abs(u[0]%e-u[1]%e);return Math.floor(u[0]/e)===Math.floor(u[1]/e)?1:f?.5:0}),this.mids=l*(t-1)+e*(t-1),this.lowr=Float64Array.from({length:this.N},(u,f)=>mn(.75,.35,n[f*3+1]));let h=0;for(let u=0;u<l;u++){let f=(u+(t-1)*e)*3,d=c(u+1,t-1)*3;h+=Math.hypot(n[f]-n[d],n[f+2]-n[d+2])}this.girth=h,this.high=new Uint8Array(this.N+this.mids);for(let u=0;u<this.N;u++)this.high[u]=n[u*3+1]>.46?1:0;for(let u=0;u<this.mids;u++)this.high[this.N+u]=this.high[this.ea[u]]|this.high[this.eb[u]];this.side=new Float64Array((this.N+this.mids)*10),this.reach=new Float64Array(this.N);for(let u=e;u<this.N;u++){let f=u-e;this.reach[u]=this.reach[f]+Math.hypot(n[u*3]-n[f*3],n[u*3+1]-n[f*3+1],n[u*3+2]-n[f*3+2])}}margins(){let e=this.m=new Float64Array(this.N),t=this.gap0=new Float64Array(this.N),n=[0,0,0],i=Array(7).fill(new ve().elements);for(let o=0;o<this.N;o++){let a=0,c=.04;for(let l=0;l<9;l++){let h=(a+c)/2;n[0]=this.rest[o*3],n[1]=this.rest[o*3+1],n[2]=this.rest[o*3+2],this.body(n,0,h,i)?c=h:a=h}t[o]=a,e[o]=Qt(Math.min(this.o.skin+this.inner[o],a-.001),.003,.03)}this.side.fill(0);let s=this.rest;for(let o=0;o<this.N+this.mids;o++){let a=o<this.N?o:this.ea[o-this.N],c=o<this.N?o:this.eb[o-this.N];for(let l=0;l<3;l++)n[l]=(s[a*3+l]+s[c*3+l])/2;this.body(n,0,0,i,o,31,!0)}this.side0=this.side.slice(),this.snag=new Uint8Array(this.C)}attach(e,t){let{C:n,R:i,open:s}=this;for(let o of e){let a=o.attributes.position.array,c=o.attributes.skinIndex.array,l=o.attributes.skinWeight.array,h=Pu(l),u=this.pick(o),f=a.length/3,d=new Uint16Array(f*4),g=new Float32Array(f*4);for(let x=0;x<f;x++){let m=u[x],p=[];for(let _=0;_<4;_++){let y=l[x*4+_]*h;y&&!this.sk[c[x*4+_]]&&!(this.whole&&m>.5)&&p.push([c[x*4+_],y])}if(m>.002){let _=Di(a[x*3],a[x*3+2]),y=a[x*3+1],M=this.hemAt(_),b=_-this.a0;b<0&&(b+=jt),b/=this.da,s&&b>n-1&&(b=b>(n-1+jt/this.da)/2?0:n-1);let T=Qt((this.top-y)/Math.max(this.top-M,.02)*(i-1),0,i-1),R=Math.min(Math.floor(b),s?n-2:n-1),E=Math.min(Math.floor(T),i-2),S=b-R,I=T-E,U=s?R+1:(R+1)%n;for(let[N,C]of[[R+E*n,(1-S)*(1-I)],[U+E*n,S*(1-I)],[R+(E+1)*n,(1-S)*I],[U+(E+1)*n,S*I]])C>1e-4&&p.push([this.base+N,C*m])}p.sort((_,y)=>y[1]-_[1]),p.length>4&&(p.length=4);let v=p.reduce((_,y)=>_+y[1],0);p.forEach(([_,y],M)=>{d[x*4+M]=_,g[x*4+M]=y/v})}o.setAttribute("skinIndex",new Fe(d,4)),o.setAttribute("skinWeight",new Fe(g,4))}}frames(e,t){let{C:n,R:i,open:s}=this;for(let o=0;o<i;o++)for(let a=0;a<n;a++){let c=a+o*n,l=(s?Math.max(a-1,0):(a+n-1)%n)+o*n,h=(s?Math.min(a+1,n-1):(a+1)%n)+o*n,u=c-(o?n:0),f=c+(o<i-1?n:0),d=e[h*3]-e[l*3],g=e[h*3+1]-e[l*3+1],x=e[h*3+2]-e[l*3+2],m=e[f*3]-e[u*3],p=e[f*3+1]-e[u*3+1],v=e[f*3+2]-e[u*3+2],_=1/(Math.sqrt(m*m+p*p+v*v)||1);m*=_,p*=_,v*=_;let y=d*m+g*p+x*v;d-=m*y,g-=p*y,x-=v*y,_=1/(Math.sqrt(d*d+g*g+x*x)||1),d*=_,g*=_,x*=_;let M=c*9;t[M]=d,t[M+1]=g,t[M+2]=x,t[M+3]=m,t[M+4]=p,t[M+5]=v,t[M+6]=g*v-x*p,t[M+7]=x*m-d*v,t[M+8]=d*p-g*m}}body(e,t,n,i,s=-1,o=31,a=!1){let c=0,l=0,h=0,u=0,f=!1,d=this.sec,g=this.side,x=e[t],m=e[t+1],p=e[t+2],v=s>=0&&s<this.N;for(let _=0;_<5;_++){if(!(o&1<<_)||(_===2||_===3)&&s>=0&&this.fold[_-2]&&this.high[s]&&g[(s*5+_-2)*2+1]<-.1)continue;let y=d[_],M=_===1||_===3?-1:1,b=i[_],T=e[t]-b[12],R=e[t+1]-b[13],E=e[t+2]-b[14],S=T*b[4]+R*b[5]+E*b[6],I=_<2?y.y1-this.bent[_]*.085:y.y1,U=(s*5+_)*2;if(S<y.y0-.06||S>I+.06){s>=0&&(g[U]=g[U+1]=0);continue}let N=S<y.y0?y.y0:S>I?I:S,C=(S-N)/.06,O=1-C*C;if(O<.01)continue;let B=(T*b[0]+R*b[1]+E*b[2])*M,X=T*b[8]+R*b[9]+E*b[10],H=(N-y.y0)/(y.y1-y.y0)*y.n,j=H>=y.n?y.n-1:H|0,re=H-j,pe=j*4,Le=y.t,$e=Math.sqrt(O),nt=Le[pe]+(Le[pe+4]-Le[pe])*re,Ye=Le[pe+1]+(Le[pe+5]-Le[pe+1])*re,Z=(_===2||_===3)&&s>=0&&this.fold[_-2]?n+this.o.shin:n,q=(Le[pe+2]+(Le[pe+6]-Le[pe+2])*re+Z)*$e,ie=(Le[pe+3]+(Le[pe+7]-Le[pe+3])*re+Z)*$e,be=(B-nt)/q,ue=(X-Ye)/ie,Ie=be*be+ue*ue,yt=C&&(C<0?_<2||_===4:_===2||_===3);if(Ie>=1){if(s>=0&&Ie<9&&!(yt&&Ie*O<.4)){let te=1/Math.sqrt(Ie);g[U]=be*te,g[U+1]=ue*te}continue}if(a)continue;c++;let L,xe=0,ge;if(yt){let te=1/Math.sqrt(Math.max(Ie*O+C*C,1e-4))-1;L=(B-nt)*te*M,xe=(S-N)*te,ge=(X-Ye)*te}else{let te=be/q,Ce=ue/ie,rt=Math.sqrt(te*te+Ce*Ce);if(rt<1e-6&&(te=0,Ce=1,rt=1),te/=rt,Ce/=rt,s>=0&&(g[U]||g[U+1])){let $=g[U],Y=g[U+1];(be*$+ue*Y<.5*Math.sqrt(Ie)||Ie<.16)&&(te=$,Ce=Y)}let Ze=te/q,P=Ce/ie,w=Ze*Ze+P*P,V=be*Ze+ue*P,K=(Math.sqrt(V*V-w*(Ie-1))-V)/w;L=te*K*M,ge=Ce*K}_<2&&this.ease[_]<1&&(L*=this.ease[_],xe*=this.ease[_],ge*=this.ease[_]);let le=b[0]*L+b[4]*xe+b[8]*ge,Q=b[1]*L+b[5]*xe+b[9]*ge,Oe=b[2]*L+b[6]*xe+b[10]*ge;if(l*le+h*Q+u*Oe<-1e-6&&(f=!0),l+=le,h+=Q,u+=Oe,e[t]+=le,e[t+1]+=Q,e[t+2]+=Oe,v){let te=this.Mp[_],Ce=B*M+L,rt=S+xe,Ze=X+ge,P=this.q,w=te[0]*Ce+te[4]*rt+te[8]*Ze+te[12]-P[t],V=te[1]*Ce+te[5]*rt+te[9]*Ze+te[13]-P[t+1],K=te[2]*Ce+te[6]*rt+te[10]*Ze+te[14]-P[t+2],$=Math.sqrt(le*le+Q*Q+Oe*Oe)||1,Y=(w*le+V*Q+K*Oe)/($*$),Te=this.o.rub;w-=le*Y,V-=Q*Y,K-=Oe*Y,Cu[0]=w,Cu[1]=V,Cu[2]=K,e[t]+=w*Te,e[t+1]+=V*Te,e[t+2]+=K*Te}}if(f){let _=this.o.pinch,y=this.q;e[t]=x+(e[t]-x)*.5,e[t+1]=m+(e[t+1]-m)*.5,e[t+2]=p+(e[t+2]-p)*.5,v&&(e[t]+=(y[t]+this.drag[0]-e[t])*_,e[t+1]+=(y[t+1]+this.drag[1]-e[t+1])*_,e[t+2]+=(y[t+2]+this.drag[2]-e[t+2])*_)}return c>0}foot(e,t,n,i){let s=!1;for(let o=0;o<2;o++){let a=o?-1:1,c=i[5+o],[l,h,u]=tv,f=e[t]-c[12],d=e[t+1]-c[13],g=e[t+2]-c[14];if(f*f+d*d+g*g>1.2)continue;let x=(f*c[0]+d*c[1]+g*c[2])*a,m=f*c[4]+d*c[5]+g*c[6],p=f*c[8]+d*c[9]+g*c[10],v=u+n;if(m>.16||p<-.18||p>.22||Math.abs(x-.085)>.1)continue;let _=h[0]-l[0],y=h[1]-l[1],M=h[2]-l[2],b=Qt(((x-l[0])*_+(m-l[1])*y+(p-l[2])*M)/(_*_+y*y+M*M),0,1),T=x-l[0]-_*b,R=m-l[1]-y*b,E=p-l[2]-M*b,S=Math.sqrt(T*T+R*R+E*E);if(S>=v||S<1e-6)continue;s=!0;let I=(v-S)/S;T*=I*a,R*=I,E*=I,e[t]+=c[0]*T+c[4]*R+c[8]*E,e[t+1]+=c[1]*T+c[5]*R+c[9]*E,e[t+2]+=c[2]*T+c[6]*R+c[10]*E}return s}reset(){this.ready=this.shown_=!1,this.calm=0}goals(e,t){let n=t[4],i=this.rest;for(let s=0;s<this.N*3;s+=3){let o=i[s],a=i[s+1],c=i[s+2];e[s]=n[0]*o+n[4]*a+n[8]*c+n[12],e[s+1]=n[1]*o+n[5]*a+n[9]*c+n[13],e[s+2]=n[2]*o+n[6]*a+n[10]*c+n[14]}}turn(){return this.M1[4]}update(e){let t=performance.now(),n=this.o,{p:i,q:s,v:o,g:a,g0:c,n:l,N:h,C:u,hold:f}=this,d=()=>Sp.map(()=>new Float64Array(16)),g=this.Mt||=d(),x=this.Mp||=d(),m=this.M1||=d(),p=this.M0||=d();Sp.forEach((M,b)=>{m[b].set(this.get(M).elements),this.ready||p[b].set(m[b])});let v=m[4],_=p[4];this.g0.set(a),this.goals(a,m);let y=Math.hypot(v[12]+v[4]-_[12]-_[4],v[13]+v[5]-_[13]-_[5],v[14]+v[6]-_[14]-_[6]);if((!this.ready||y>.6)&&(i.set(a),s.set(a),this.g0.set(a),o.fill(0),this.side.set(this.side0),m.forEach((M,b)=>p[b].set(M)),this.ready=!0,!this.warm)){this.warm=!0;for(let M=0;M<40;M++)this.update(1/60);this.warm=!1}if(e>0){let M=Qt(Math.min(Math.ceil(e*n.rate),Math.max(Math.ceil(e*n.least),Math.floor(n.budget/(this.cost||.1)))),2,26),b=performance.now(),T=e/M,R=1/(T*T),E=this.up,S=this.floor,I=this.wind,U=this.fz||(this.fz=S.clone()),N=[S.x-U.x,S.y-U.y,S.z-U.z];Math.sqrt(N[0]**2+N[1]**2+N[2]**2)>.6&&(U.copy(S),N.fill(0));let C=N[0]*n.follow,O=N[2]*n.follow;for(let q=u;q<h;q++)this.touch[q]&2||(i[q*3]+=C,i[q*3+2]+=O);let B=(N[0]-C)/e,X=0,H=(N[2]-O)/e;{let q=(xe,ge)=>{let le=m[xe],Q=Math.max(ge,.12);return[le[12]+le[4]*Q,le[14]+le[6]*Q]},ie=this.low,[be,ue]=q(2,ie),[Ie,yt]=q(3,ie),L=2*Math.hypot(be-Ie,ue-yt)+.42;this.wide=Qt(L/this.girth-1,0,n.step)}if(this.whole)for(let q of[0,1])this.ease[q]=1-mn(.45,.95,this.bent[q]);let j=q=>{let ie=m[q];return mn(.35,.8,v[4]*ie[4]+v[5]*ie[5]+v[6]*ie[6])},re=this.loose=0,pe=this.bent.forEach((q,ie,be)=>{let ue=m[ie];be[ie]=mn(.92,.3,v[4]*ue[4]+v[5]*ue[5]+v[6]*ue[6]);let Ie=m[ie+2],yt=ue[4]*Ie[4]+ue[5]*Ie[5]+ue[6]*Ie[6];this.fold[ie]=yt<.1,this.loose+=mn(.35,-.5,yt)/2}),Le=n.shape*(this.whole?1:Math.min(j(0),j(1))*mn(.5,.9,v[5]));this.frames(i,this.F);for(let q=0;q<h;q++)l[q*3]=this.F[q*9+6],l[q*3+1]=this.F[q*9+7],l[q*3+2]=this.F[q*9+8];{let q=0;for(let ie=0;ie<5;ie++){let be=p[ie],ue=m[ie];for(let Ie of[0,.4])q=Math.max(q,Math.hypot(ue[12]+ue[4]*Ie-be[12]-be[4]*Ie,ue[13]+ue[5]*Ie-be[13]-be[5]*Ie,ue[14]+ue[6]*Ie-be[14]-be[6]*Ie))}this.calm+=(mn(.25,.06,q/e)*mn(.2,.8,this.loose)-this.calm)*(1-Math.exp(-6*e))}this.palms(m),this.broad();let $e=this.near(),nt=Math.exp(-(n.damp+n.rest*this.calm)*T),Ye=1-Math.exp(-n.air*T),Z=1-Math.exp(-n.skim*T);for(let q=1;q<=M;q++){let ie=q/M,be=(q-1)/M;for(let L=0;L<7;L++){let xe=p[L],ge=m[L],le=g[L],Q=x[L];for(let Oe=0;Oe<15;Oe++)le[Oe]=xe[Oe]+(ge[Oe]-xe[Oe])*ie,Q[Oe]=xe[Oe]+(ge[Oe]-xe[Oe])*be}{let L=g[2],xe=x[2],ge=g[3],le=x[3];for(let Q=0;Q<3;Q++)this.drag[Q]=(L[12+Q]-xe[12+Q]+(L[4+Q]-xe[4+Q])*.3+(ge[12+Q]-le[12+Q]+(ge[4+Q]-le[4+Q])*.3))/2}let ue=U.x+N[0]*ie,Ie=U.y+N[1]*ie,yt=U.z+N[2]*ie;for(let L=u;L<h;L++){let xe=L*3,ge=o[xe],le=o[xe+1]-n.gravity*T,Q=o[xe+2],Oe=I.x-ge-C/e,te=I.y-le,Ce=I.z-Q-O/e,rt=(Oe*l[xe]+te*l[xe+1]+Ce*l[xe+2])*Ye;ge+=l[xe]*rt+Oe*Z,le+=l[xe+1]*rt+te*Z,Q+=l[xe+2]*rt+Ce*Z;let Ze=Le*f[L]*T;ge+=(a[xe]-i[xe])*Ze,le+=(a[xe+1]-i[xe+1])*Ze,Q+=(a[xe+2]-i[xe+2])*Ze,ge=B+(ge-B)*nt,le=X+(le-X)*nt,Q=H+(Q-H)*nt;let P=Math.sqrt((ge-B)*(ge-B)+(le-X)*(le-X)+(Q-H)*(Q-H));if(P>n.speed){let w=n.speed/P;ge=B+(ge-B)*w,le=X+(le-X)*w,Q=H+(Q-H)*w}o[xe]=ge,o[xe+1]=le,o[xe+2]=Q,s[xe]=i[xe],s[xe+1]=i[xe+1],s[xe+2]=i[xe+2],i[xe]+=ge*T,i[xe+1]+=le*T,i[xe+2]+=Q*T}for(let L=0;L<u*3;L++)i[L]=c[L]+(a[L]-c[L])*ie;this.solve(R),this.touch.fill(0);for(let L=0;L<$e.length;L+=2){let xe=$e[L]*3,ge=$e[L+1]*3,le=i[xe]-i[ge],Q=i[xe+1]-i[ge+1],Oe=i[xe+2]-i[ge+2],te=le*le+Q*Q+Oe*Oe,Ce=n.self;if(te>=Ce*Ce||te<1e-12)continue;let rt=Math.sqrt(te),Ze=(Ce-rt)/rt*.5;i[xe]+=le*Ze,i[xe+1]+=Q*Ze,i[xe+2]+=Oe*Ze,i[ge]-=le*Ze,i[ge+1]-=Q*Ze,i[ge+2]-=Oe*Ze}this.tame(),this.contact(g,E,ue,Ie,yt,q);for(let L=u*3;L<h*3;L++)o[L]=(i[L]-s[L])/T}this.cost=(this.cost||0)*.95+(performance.now()-b)/M*.05,this.free(),this.fz.copy(S),m.forEach((q,ie)=>p[ie].set(q))}this.still(e,v,y),this.write(),this.ms=this.ms*.95+(performance.now()-t)*.05}tame(){let{C:e,R:t,p:n,q:i,el:s,o}=this,a=this.open?e-1:e,c=o.taut;for(let l=1;l<t;l++){let h=(l-1)*(a+e)+a;for(let u=0;u<e;u++){let f=(u+l*e)*3,d=f-e*3,g=s[h+u]*c,x=n[f]-n[d],m=n[f+1]-n[d+1],p=n[f+2]-n[d+2],v=x*x+m*m+p*p;if(v<=g*g)continue;let _=1-g/Math.sqrt(v),y=l>1?_*.45:0,M=_*(l>1?.45:.9);n[d]+=x*y,n[d+1]+=m*y,n[d+2]+=p*y,i[d]+=x*y,i[d+1]+=m*y,i[d+2]+=p*y,n[f]-=x*M,n[f+1]-=m*M,n[f+2]-=p*M,i[f]-=x*M,i[f+1]-=m*M,i[f+2]-=p*M}}}free(){let{C:e,R:t,p:n,q:i,v:s,g:o,el:a,snag:c}=this;if(this.loose>.1||this.whole)return;let l=this.open?e-1:e,h=[];for(let u=0;u<e;u++){let f=!1;for(let d=1;d<t&&!f;d++){let g=u+(d-1)*e,x=g+e,m=(d-1)*(l+e)+l+u,p=n[g*3]-n[x*3],v=n[g*3+1]-n[x*3+1],_=n[g*3+2]-n[x*3+2];f=p*p+v*v+_*_>(a[m]*1.7)**2}c[u]=f?Math.min(250,c[u]+1):Math.max(0,c[u]-1),c[u]>24&&h.push(u)}for(let u of h)for(let f=-2;f<=2;f++){let d=this.open?Qt(u+f,0,e-1):(u+f+e)%e;c[d]=0;for(let g=1;g<t;g++){let x=d+g*e,m=x*3;for(let p=0;p<3;p++)n[m+p]=i[m+p]=o[m+p],s[m+p]=0;for(let p=0;p<10;p++)this.side[x*10+p]=this.side0[x*10+p]}}if(h.length)for(let u=this.N*10;u<this.side.length;u++)this.side[u]=this.side0[u]}solve(e){let{p:t,ea:n,eb:i,el:s,ec:o,ew:a,M:c,C:l,N:h,reach:u,o:f}=this,d=f.press,g=this.loose*f.sit,x=this.wide,m=this.M1[4],p=this.floor,v=this.up,_=(m[12]+m[4]-p.x)*v.x+(m[13]+m[5]-p.y)*v.y+(m[14]+m[6]-p.z)*v.z,y=this.whole?0:f.cone*(1-mn(.35,.9,Math.max(this.bent[0],this.bent[1])))*mn(.78,.9,_);for(let M=0;M<c;M++){let b=n[M],T=i[M],R=b*3,E=T*3,S=b<l?0:1,I=T<l?0:1,U=t[R]-t[E],N=t[R+1]-t[E+1],C=t[R+2]-t[E+2],O=Math.sqrt(U*U+N*N+C*C);if(O<1e-9||!(S+I))continue;let B=s[M],X;if(O<B)X=(B-O)/O/(S+I+(o[M]<d?d:o[M])*e);else{let H=B*(1+Math.max(g,x*this.lowr[T])*a[M]);if(O<H)continue;X=(H-O)/O/(S+I+o[M]*e)}S&&(t[R]+=U*X,t[R+1]+=N*X,t[R+2]+=C*X),I&&(t[E]-=U*X,t[E+1]-=N*X,t[E+2]-=C*X)}for(let M=l;M<h;M++){let b=M*3,T=M%l*3,R=t[b]-t[T],E=t[b+1]-t[T+1],S=t[b+2]-t[T+2],I=u[M]*f.stretch,U=R*R+E*E+S*S;if(U>I*I){let N=I/Math.sqrt(U);t[b]=t[T]+R*N,t[b+1]=t[T+1]+E*N,t[b+2]=t[T+2]+S*N}if(y){let N=(t[b]-t[T])*m[4]+(t[b+1]-t[T+1])*m[5]+(t[b+2]-t[T+2])*m[6]+u[M]*y;if(N>0){let C=N*.25;t[b]-=m[4]*C,t[b+1]-=m[5]*C,t[b+2]-=m[6]*C}}}}contact(e,t,n,i,s,o){let{p:a,q:c,m:l,C:h,N:u,ea:f,eb:d,touch:g,o:x,mask:m}=this,p=nv;if(o&1)for(let v=0;v<this.mids;v++){let _=f[v],y=d[v],M=_*3,b=y*3;if(_<h||!m[u+v])continue;p[0]=(a[M]+a[b])/2,p[1]=(a[M+1]+a[b+1])/2,p[2]=(a[M+2]+a[b+2])/2;let T=p[0],R=p[1],E=p[2];if(!this.body(p,0,(l[_]+l[y])/2,e,u+v,m[u+v]))continue;let S=p[0]-T,I=p[1]-R,U=p[2]-E,N=Math.sqrt(S*S+I*I+U*U),C=N>x.pop?1-x.pop/N:0;for(let O of[M,b])a[O]+=S,a[O+1]+=I,a[O+2]+=U,c[O]+=S*C,c[O+1]+=I*C,c[O+2]+=U*C}for(let v=h;v<u;v++){let _=v*3,y=(a[_]-n)*t.x+(a[_+1]-i)*t.y+(a[_+2]-s)*t.z-x.floor;y<0&&(a[_]-=t.x*y,a[_+1]-=t.y*y,a[_+2]-=t.z*y,a[_]+=(c[_]-a[_])*x.grip,a[_+2]+=(c[_+2]-a[_+2])*x.grip,g[v]|=2),m[v]&32&&this.foot(a,_,l[v],e)&&(g[v]|=1);let M=a[_],b=a[_+1],T=a[_+2];if(m[v]&31&&this.body(a,_,l[v],e,v,m[v])){g[v]|=1;let R=a[_]-M,E=a[_+1]-b,S=a[_+2]-T,I=Math.sqrt(R*R+E*E+S*S);if(I>x.pop){let U=1-x.pop/I;c[_]+=R*U,c[_+1]+=E*U,c[_+2]+=S*U}}if(m[v]&64)for(let R of this.press){let E=R[3]-R[0],S=R[4]-R[1],I=R[5]-R[2],U=Qt(((a[_]-R[0])*E+(a[_+1]-R[1])*S+(a[_+2]-R[2])*I)/(E*E+S*S+I*I),-.1,1.7),N=a[_]-R[0]-E*U,C=a[_+1]-R[1]-S*U,O=a[_+2]-R[2]-I*U,B=N*R[6]+C*R[7]+O*R[8];if(B>x.palm||B<-.09)continue;let X=N*N+C*C+O*O-B*B,H=X<.0025?1:X<.0064?(.0064-X)/.0039:0;if(!H)continue;let j=(x.palm-B)*H;a[_]+=R[6]*j,a[_+1]+=R[7]*j,a[_+2]+=R[8]*j,c[_]+=(a[_]-c[_])*.5,c[_+1]+=(a[_+1]-c[_+1])*.5,c[_+2]+=(a[_+2]-c[_+2])*.5}}}broad(){let{p:e,N:t,C:n,M0:i,M1:s,side:o,o:a}=this,c=this.sec,l=this.floor,h=this.up,u=0;this.box||=c.map(d=>{let g=0;for(let m=0;m<=d.n;m++)g=Math.max(g,Math.hypot(Math.abs(d.t[m*4])*.15+d.t[m*4+2],Math.abs(d.t[m*4+1])+d.t[m*4+3]));let x=0;for(let m=0;m<=d.n;m++)x+=d.t[m*4]/(d.n+1);return[x,d.y0,d.y1,g+.1]}),this.mask||=new Uint8Array(t+this.mids);let f=this.ends||=new Float64Array(40);for(let d=0;d<5;d++){let[g,x,m,p]=this.box[d],v=d===1||d===3?-g:g,_=s[d],y=i[d],M=d*8;for(let b=0;b<3;b++){let T=(_[b]*v+_[4+b]*x+_[12+b]+y[b]*v+y[4+b]*x+y[12+b])/2,R=(_[b]*v+_[4+b]*m+_[12+b]+y[b]*v+y[4+b]*m+y[12+b])/2;f[M+b]=T,f[M+3+b]=R-T}f[M+6]=1/(f[M+3]**2+f[M+4]**2+f[M+5]**2),f[M+7]=(p+.05)**2}for(let d=n;d<t;d++){let g=d*3,x=e[g],m=e[g+1],p=e[g+2],v=0;for(let y=0;y<5;y++){let M=y*8,b=x-f[M],T=m-f[M+1],R=p-f[M+2],E=f[M+3],S=f[M+4],I=f[M+5],U=(b*E+T*S+R*I)*f[M+6];U=U<0?0:U>1?1:U;let N=b-E*U,C=T-S*U,O=R-I*U;N*N+C*C+O*O<f[M+7]?v|=1<<y:o[(d*5+y)*2]=o[(d*5+y)*2+1]=0}(x-l.x)*h.x+(m-l.y)*h.y+(p-l.z)*h.z<.3&&(v|=32);for(let y of this.press)(x-(y[0]+y[3])/2)**2+(m-(y[1]+y[4])/2)**2+(p-(y[2]+y[5])/2)**2<.04&&(v|=64);this.mask[d]=this.whole?this.only(d,v):v}for(u=0;u<this.mids;u++){let d=this.ea[u],g=this.eb[u],x=(d<n?31:this.mask[d])|this.mask[g];this.mask[t+u]=x&31;for(let m=0;m<5;m++)x&1<<m||(o[((t+u)*5+m)*2]=o[((t+u)*5+m)*2+1]=0)}}near(){let{p:e,rest:t,N:n,C:i,o:s}=this,o=s.self*1.6,a=sv,c=this.pairs||(this.pairs=[]);if(a.clear(),c.length=0,!s.self)return c;let l=(h,u,f)=>h*73856093^u*19349663^f*83492791;for(let h=i;h<n;h++){let u=h*3,f=Math.floor(e[u]/o),d=Math.floor(e[u+1]/o),g=Math.floor(e[u+2]/o);for(let p=-1;p<=1;p++)for(let v=-1;v<=1;v++)for(let _=-1;_<=1;_++){let y=a.get(l(f+p,d+v,g+_));if(y)for(let M of y){let b=M*3;(e[u]-e[b])**2+(e[u+1]-e[b+1])**2+(e[u+2]-e[b+2])**2<o*o&&(t[u]-t[b])**2+(t[u+1]-t[b+1])**2+(t[u+2]-t[b+2])**2>o*o*2.5&&c.push(h,M)}}let x=l(f,d,g),m=a.get(x);m?m.push(h):a.set(x,[h])}return c}palms(e){let t=this.press||=[];if(t.length=0,!(!this.hands||this.loose<.15))for(let{bone:n,a:i,b:s}of this.hands){let o=this.get(n).elements,a=f=>[0,1,2].map(d=>o[d]*f[0]+o[4+d]*f[1]+o[8+d]*f[2]+o[12+d]),c=a(i),l=a(s),h=c.map((f,d)=>(f+l[d])/2),u=null;for(let f of[0,1]){let d=e[f],g=this.sec[f],x=f?-.08:.08,m=[0,1,2].map(M=>d[M]*x+d[4+M]*g.y1+d[12+M]),p=[0,1,2].map(M=>d[4+M]*(g.y0-g.y1)),v=Qt(((h[0]-m[0])*p[0]+(h[1]-m[1])*p[1]+(h[2]-m[2])*p[2])/(p[0]**2+p[1]**2+p[2]**2),0,1),_=m.map((M,b)=>M+p[b]*v-h[b]),y=Math.hypot(..._);(!u||y<u.l)&&(u={l:y,d:_.map(M=>M/y)})}u.l<.17&&t.push([...c,...l,...u.d])}}still(e,t,n){let{p:i,N:s}=this,[o,a,c]=this.o.still,l=this.shown||=new Float64Array(s*3),h=this.seen||=[0,0,0];if(n>.6||!this.shown_){l.set(i),this.shown_=!0,h[0]=t[12],h[1]=t[13],h[2]=t[14];return}let u=t[12]-h[0],f=t[13]-h[1],d=t[14]-h[2];if(h[0]=t[12],h[1]=t[13],h[2]=t[14],e>0)for(let g=0;g<s*3;g+=3){let x=l[g]+u,m=l[g+1]+f,p=l[g+2]+d,v=i[g]-x,_=i[g+1]-m,y=i[g+2]-p,M=1-Math.pow(1-Math.min(.999,o+(1-o)*mn(a,c,Math.sqrt(v*v+_*_+y*y))),e*60);l[g]=x+v*M,l[g+1]=m+_*M,l[g+2]=p+y*M}}write(){let{F:e,N:t,C:n,shown:i}=this;this.frames(i,e),this.frames0||=this.F0;for(let s=0;s<t;s++){let o=this.bones[s].matrixWorld.elements,a=s*9,c=s*3,l=e,h=a;if(s<n){let u=this.F0,f=this.turn(s);l=iv,h=0;for(let d=0;d<3;d++){let g=u[a+d*3],x=u[a+d*3+1],m=u[a+d*3+2];l[d*3]=f[0]*g+f[4]*x+f[8]*m,l[d*3+1]=f[1]*g+f[5]*x+f[9]*m,l[d*3+2]=f[2]*g+f[6]*x+f[10]*m}}o[0]=l[h],o[1]=l[h+1],o[2]=l[h+2],o[3]=0,o[4]=l[h+3],o[5]=l[h+4],o[6]=l[h+5],o[7]=0,o[8]=l[h+6],o[9]=l[h+7],o[10]=l[h+8],o[11]=0,o[12]=i[c],o[13]=i[c+1],o[14]=i[c+2],o[15]=1}}},nv=new Float64Array(3),Cu=new Float64Array(3),iv=new Float64Array(9),sv=new Map;var rv={from:1.05,row:.022,cols:36,rate:240,least:180,flare:.01,wave:.35,blouse:0,shape:90,hold:5,bend:3e-4,damp:5,air:2.5,skim:.3,follow:.85,skin:.012,rub:.02,self:0,slack:.045,over:.005},Ui=Math.PI*2,li=-.01,Lu=32,Oo=class extends Gs{constructor(e,t,n,i,s={},o=null){super(e,t,n,i,{...rv,...s}),this.under=o}get whole(){return!0}pick(e){let t=e.attributes.position.array,n=e.attributes.skinIndex.array,i=e.attributes.skinWeight.array,s=n.length/4,o=new Float32Array(s),a=this.arm||=this.names.map(c=>/Arm|Hand|Fore|Sleeve|Shoulder|Thumb|Index|Middle|Ring|Little/.test(c));for(let c=0;c<s;c++){if(t[c*3+1]>this.o.from)continue;let l=0;for(let h=0;h<4;h++)i[c*4+h]&&a[n[c*4+h]]&&(l=1);o[c]=l?0:1}return o}topOf(){return this.o.from}build(){let{N:e,C:t,R:n,rest:i,o:s}=this;super.build();for(let o=0;o<e;o++){let a=Math.floor(o/t)/(n-1),c=Di(i[o*3],i[o*3+2]),l=(Math.sin(3*c+.7)*.5+Math.sin(5*c+2.1)*.3+Math.sin(8*c+4)*.2)*s.wave,h=s.flare*Math.pow(a,1.5)*(1+l)+s.blouse*Math.pow(Math.sin(Math.PI*Qt(a/.85,0,1)),2),u=Math.hypot(i[o*3],i[o*3+2]-li),f=(u+h)/u;i[o*3]*=f,i[o*3+2]=li+(i[o*3+2]-li)*f,this.hold[o]=1+s.hold*(1-a)**2}this.GM=new Float64Array(e*12)}margins(){super.margins();let{C:e,N:t,R:n,o:i,rest:s,m:o,gap0:a}=this,c=[];for(let l of i.inner||[]){let h=l.attributes.position.array;for(let u=0;u<h.length;u+=3)h[u+1]>this.low-.03&&h[u+1]<i.from&&c.push([Di(h[u],h[u+2]),h[u+1],Math.hypot(h[u],h[u+2]-li)])}if(c.length)for(let l=0;l<t;l++){let h=Di(s[l*3],s[l*3+2]),u=s[l*3+1],f=0;for(let[d,g,x]of c){if(Math.abs(g-u)>.014)continue;let m=d-h;m-=Ui*Math.round(m/Ui),Math.abs(m)<.12&&x>f&&(f=x)}f&&(o[l]=Qt(a[l]-(Math.hypot(s[l*3],s[l*3+2]-li)-f)+i.over,o[l],Math.max(o[l],a[l]-5e-4)))}this.lim=Float64Array.from({length:t},(l,h)=>.004+i.slack*Math.pow(Math.floor(h/e)/(n-1),1.2))}attach(e,t){let{N:n,rest:i}=this,s=[];for(let a of e){let c=a.attributes.position.array,l=this.pick(a),h=a.attributes.skinIndex,u=a.attributes.skinWeight;for(let f=0;f<l.length;f++)l[f]&&s.push([Di(c[f*3],c[f*3+2]),c[f*3+1],h,u,f])}let o=new Map;this.nw=[];for(let a=0;a<n;a++){let c=Di(i[a*3],i[a*3+2]),l=i[a*3+1],h=new Map,u=0;for(let[g,x,m,p,v]of s){let _=g-c;_-=Ui*Math.round(_/Ui);let y=(_*.13/.02)**2+((x-l)/.015)**2;if(y>9)continue;let M=Math.exp(-y/2);u+=M;for(let b=0;b<4;b++){let T=p.getComponent(v,b);T>0&&h.set(m.array[v*4+b],(h.get(m.array[v*4+b])||0)+T*M)}}let f=[...h].sort((g,x)=>x[1]-g[1]).slice(0,5),d=f.reduce((g,x)=>g+x[1],0)||1;this.nw.push(f.map(([g,x])=>{let m=t[g].startsWith("Skirt")?"Hips":t[g];return o.has(m)||o.set(m,o.size),[o.get(m),x/d]}))}this.follows=[...o.keys()],super.attach(e,t)}goals(e){let{N:t,GM:n,rest:i}=this,s=this.follows.map(o=>this.get(o).elements.slice());for(let o=0;o<t;o++){let a=o*12;for(let u=0;u<12;u++)n[a+u]=0;for(let[u,f]of this.nw[o]){let d=s[u];for(let g=0;g<4;g++)for(let x=0;x<3;x++)n[a+g*3+x]+=d[g*4+x]*f}let c=i[o*3],l=i[o*3+1],h=i[o*3+2];for(let u=0;u<3;u++)e[o*3+u]=n[a+u]*c+n[a+3+u]*l+n[a+6+u]*h+n[a+9+u]}}turn(e){let t=this.GM,n=e*12,i=this.te||=new Float64Array(16);for(let s=0;s<3;s++)for(let o=0;o<3;o++)i[s*4+o]=t[n+s*3+o];return i}update(e){this.under&&this.inside(),super.update(e)}inside(){let e=this.under,t=this.get("Hips").elements,n=this.tab||={n:e.C,y:new Float64Array(e.C*4),r:new Float64Array(e.C*4)};if(e.shown)for(let i=0;i<e.C;i++)for(let s=0;s<4;s++){let o=(i+s*e.C)*3,a=e.shown[o]-t[12],c=e.shown[o+1]-t[13],l=e.shown[o+2]-t[14],h=a*t[0]+c*t[1]+l*t[2],u=a*t[8]+c*t[9]+l*t[10];n.y[i*4+s]=a*t[4]+c*t[5]+l*t[6],n.r[i*4+s]=Math.hypot(h,u-li)}}only(e,t){return(this.bent[0]>.3||this.bent[1]>.3)&&Math.cos(Di(this.rest[e*3],this.rest[e*3+2]))<.25?t&-16:t}contact(e,t,n,i,s,o){let{p:a,g:c,N:l,C:h,lim:u,tab:f,under:d,o:g}=this;for(let x=h;x<l;x++){let m=x*3,p=a[m]-c[m],v=a[m+1]-c[m+1],_=a[m+2]-c[m+2],y=Math.sqrt(p*p+v*v+_*_),M=u[x];if(y>M){let b=M/y;a[m]=c[m]+p*b,a[m+1]=c[m+1]+v*b,a[m+2]=c[m+2]+_*b}}if(super.contact(e,t,n,i,s,o),f&&d.shown){let x=e[4];for(let m=h;m<l;m++){let p=m*3,v=a[p]-x[12],_=a[p+1]-x[13],y=a[p+2]-x[14],M=v*x[0]+_*x[1]+y*x[2],b=v*x[4]+_*x[5]+y*x[6],T=v*x[8]+_*x[9]+y*x[10]-li,R=Math.sqrt(M*M+T*T),E=Math.atan2(M,T)-d.a0;E-=Ui*Math.floor(E/Ui);let S=E/d.da,I=Math.floor(S)%f.n,U=S-Math.floor(S),N=0;for(let[C,O]of[[I,1-U],[(I+1)%f.n,U]]){let B=C*4,X=0;for(let H=0;H<3;H++){let j=f.y[B+H],re=f.y[B+H+1];if(b<=j+1e-6&&b>re){let pe=(j-b)/(j-re||1);X=f.r[B+H]+(f.r[B+H+1]-f.r[B+H])*pe;break}}N+=X*O,X||(N=-9)}if(N>0&&R<N+g.over){let C=Math.min(N+g.over-R,.03)/R,O=M*C,B=T*C;a[p]+=x[0]*O+x[8]*B,a[p+1]+=x[1]*O+x[9]*B,a[p+2]+=x[2]*O+x[10]*B}}}}};function Ep(r,e){let t=r.M1?.[4];if(!t||!r.shown)return;let n=e.uHemInv.value.elements,i=e.uHem.value;for(let g=0;g<3;g++){for(let x=0;x<3;x++)n[x*4+g]=t[g*4+x];n[12+g]=-(t[g*4]*t[12]+t[g*4+1]*t[13]+t[g*4+2]*t[14]),n[g*4+3]=0}n[15]=1;let{C:s,R:o,da:a,a0:c,open:l,shown:h}=r,u=(o-1)*s,f=r.line||=Array.from({length:s},()=>[0,0,0]),d=r.r0||=Float64Array.from({length:s},(g,x)=>Math.hypot(r.rest[(u+x)*3],r.rest[(u+x)*3+2]-li));for(let g=0;g<s;g++){let x=(u+g)*3,m=h[x],p=h[x+1],v=h[x+2],_=n[0]*m+n[4]*p+n[8]*v+n[12],y=n[1]*m+n[5]*p+n[9]*v+n[13],M=n[2]*m+n[6]*p+n[10]*v+n[14]-li;f[g][0]=y;let b=Math.hypot(_,M);f[g][1]=r.whole?Qt(b-d[g]+r.o.flare+.003,.003,.03):.034,f[g][2]=b}for(let g=0;g<Lu;g++){let x=g/Lu*Ui-c;x-=Ui*Math.floor(x/Ui);let m=x/a,p=Math.floor(m),v=m-p;if(l&&p>=s-1){i.set([9,0,0],g*3);continue}let _=f[p%s],y=f[(p+1)%s];for(let M=0;M<3;M++)i[g*3+M]=_[M]*(1-v)+y[M]*v}e.uHemT.value.set(r.top,r.rt||=Math.hypot(r.rest[0],r.rest[2]-li)+.012),e.uHemK.value=r.whole?1:Qt(1-r.loose*1.6-Math.max(...r.bent)*.9,0,1)}var il=()=>({uHemInv:{value:new ve},uHem:{value:new Float32Array(Lu*3).fill(9)},uHemK:{value:0},uHemT:{value:new ze(1,.15)}}),ov=[[/Inner/,0],[/Tights|Leggings|Socks/,1],[/Pants|Slacks|Shorts|Pleats|Jeans/,2],[/Blouse|CafeShirt/,3],[/Boots|Shoes|Pumps|Loafers|Slippers/,3],[/Apron|Coat|Jacket/,5],[/Scarf|Obi/,6]],wp=r=>(ov.find(([e])=>e.test(r))||[0,4])[1];function sl(r,e,t){let n=e.attributes.position.array,i=e.index.array,s=new Map,o=new Int32Array(n.length/3),a=new Map,c=[];for(let l=0;l<o.length;l++){let h=((Math.round(n[l*3]*1e4)+16384)*32768+Math.round(n[l*3+1]*1e4))*32768+Math.round(n[l*3+2]*1e4)+16384,u=s.get(h);u===void 0&&s.set(h,l),o[l]=u??l}for(let l=0;l<i.length;l+=3)for(let h=0;h<3;h++){let u=o[i[l+h]],f=o[i[l+(h+1)%3]],d=Math.min(u,f)*1e6+Math.max(u,f);u!==f&&a.set(d,(a.get(d)||0)+1)}for(let[l,h]of a)if(h===1){let u=Math.floor(l/1e6),f=l%1e6;if(t&&(t[u]>.4||t[f]>.4))continue;let d=Math.hypot(n[u*3]-n[f*3],n[u*3+1]-n[f*3+1],n[u*3+2]-n[f*3+2]),g=Math.max(1,Math.ceil(d/.005));for(let x=0;x<g;x++)c.push([0,1,2].map(m=>n[u*3+m]+(n[f*3+m]-n[u*3+m])*x/g))}return{rank:wp(r),pts:c}}function rl(r,e,t,n=.02){let i=e.attributes.position.array,s=i.length/3,o=new Uint8Array(s),a=r.startsWith("Akane_")&&!/Jeans|Shirt/.test(r)?-1:wp(r),c=new Map,l=(h,u,f)=>h*73856093^u*19349663^f*83492791;for(let h of t)if(h.rank>a)for(let u of h.pts){let f=l(...u.map(g=>Math.floor(g/n))),d=c.get(f);d?d.push(u):c.set(f,[u])}if(!c.size)return o;for(let h=0;h<s;h++){let u=i[h*3],f=i[h*3+1],d=i[h*3+2],g=Math.floor(u/n),x=Math.floor(f/n),m=Math.floor(d/n),p=n*n;for(let v=-1;v<=1;v++)for(let _=-1;_<=1;_++)for(let y=-1;y<=1;y++){let M=c.get(l(g+v,x+_,m+y));if(M)for(let b of M)p=Math.min(p,(b[0]-u)**2+(b[1]-f)**2+(b[2]-d)**2)}o[h]=Math.round(255*(1-Math.sqrt(p)/n))}return o}var Nn={uLight:{value:new D(.22,.6,.78)},uSun:{value:new ce(1,1,1)},uAmb:{value:new ce(1,1,1)},uRimCol:{value:new ce(1,.93,.92)},uRimAdd:{value:0},uLine:{value:1},uShojo:{value:1},uPix:{value:.001},uDpr:{value:1}},Tp=`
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
#endif`,av=`
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
${Tp}
varying vec2 vUv0; varying vec2 vHair; varying vec3 vN; varying vec3 vP;
#ifdef IS_HAIR
attribute vec2 uv1;
#endif
#ifdef IS_EYE                                                // \u76EE\u306E\u90E8\u54C1\u3054\u3068\u306E\u52D5\u304D\u3002uEyeC: \u8679\u5F69\u306E\u4E2D\u5FC3\u3068\u5DE6\u53F3\u3001uEyeM: \u305A\u3089\u3059\u91CF\u3068\u5927\u304D\u3055
uniform vec3 uEyeC, uBall2; uniform vec4 uEyeM, uBall; varying vec2 vEye;
float eyeBall(vec2 p) { vec2 q = p - uBall.xy, k = q / uBall2.xy; return uBall.z - uBall.w * q.x - uBall2.z * (1.0 - sqrt(clamp(1.0 - dot(k, k), 0.06, 1.0))); }
#endif
#ifdef LAYER
attribute float aOver; varying float vOver;                  // \u5916\u5074\u306E\u670D\u306E\u7AEF\u304C\u8FD1\u3044\u307B\u3069 1\uFF08hem.js \u306E overlap\uFF09
#endif
#ifdef TUCK
attribute float aTuck;                                       // \u670D\u306E\u4E0B\u306E\u4F53\u3092\u3001\u5C11\u3057\u5185\u5074\u3078\u5F15\u3063\u8FBC\u3081\u308B\u91CF
#endif
void main() {
  vUv0 = uv;
  #ifdef LAYER
  vOver = aOver;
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
  #include <fog_vertex>
}`,cv=`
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
varying float vOver; uniform vec3 uHem[32]; uniform mat4 uHemInv; uniform float uHemK; uniform vec2 uHemT;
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
  float add = t * uRim + uSpec * sm(0.90, 0.985, dot(normalize(V + uLight), N));
  col = mix(col, 1.0 - (1.0 - min(col, 1.0)) * (1.0 - vec3(1.0, 0.86, 0.84) * uSun), clamp(add, 0.0, 1.0));
  col += uRimCol * uRimAdd * t * (1.0 - uFlat) * (0.35 + 0.65 * r);
  col += vec3(1.0, 0.84, 0.88) * uSun * uShojo * t * (1.0 - uFlat) * r * 0.16;                  // \u9006\u5149\u306E\u6DE1\u3044\u7E01
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
  #include <fog_fragment>
}`,lv=`
#include <common>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
${Tp}
attribute float _ow;
#ifdef TUCK
attribute float aTuck;
#endif
uniform float uWidth, uLine, uShojo, uPix;
uniform vec3 uLight;
varying float vLit, vFar;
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
  // \u9060\u304F\u3067\u3082\u7DDA\u304C\u6D88\u3048\u305A\u3001\u8FD1\u304F\u3067\u306F\u592A\u308A\u3059\u304E\u306A\u3044\u3088\u3046\u306B\u3059\u308B
  float px = -c.z * uPix, rel = uWidth / 0.0008;
  float hair = step(uWidth, 0.00038);                        // \u9AEA\u306F\u6BDB\u675F\u304C\u7D30\u304B\u3044\u306E\u3067\u592A\u3089\u305B\u305A\u3001\u9060\u304F\u3067\u306F\u7DDA\u306E\u8272\u3092\u9AEA\u3078\u306A\u3058\u307E\u305B\u308B
  vFar = hair * smoothstep(0.5, 2.2, px / uWidth * 0.5);
  float w = max(uWidth * clamp(-c.z * 0.55, 0.35, 1.5), min(px * 1.05, 0.006) * rel * (1.0 - hair)) * uLine * _ow;
  // \u5149\u306E\u5074\u306F\u7D30\u304F\u3001\u5F71\u306E\u5074\u306F\u592A\u3044\u3001\u30DA\u30F3\u306E\u5165\u308A\u629C\u304D
  float nl = dot(normalize(mat3(modelMatrix) * objectNormal), uLight); vLit = clamp(nl * 0.5 + 0.5, 0.0, 1.0);
  w *= mix(1.0, mix(1.25, 0.45, vLit), uShojo);
  transformed += normalize(objectNormal) * w;
  #include <project_vertex>
  gl_Position.z += 0.00002 * gl_Position.w;
  #include <fog_vertex>
}`,hv=`
#include <common>
#include <fog_pars_fragment>
uniform vec3 uColor, uAmb;
uniform float uShojo;
varying float vLit, vFar;
void main() {
  vec3 c = mix(uColor, uColor * 1.5 + vec3(0.075, 0.010, 0.022), uShojo * (0.35 + 0.65 * vLit));   // \u8272\u30C8\u30EC\u30B9
  c = mix(c, vec3(0.26, 0.030, 0.045), vFar * 0.85);
  gl_FragColor = vec4(c * uAmb, 1.0);
  #include <colorspace_fragment>
  #include <fog_fragment>
}`,ns={uHeadR:{value:null},uHeadC:{value:new D},uHead:{value:new ve},uHeadInv:{value:new ve}};function Ap(r){let e=Uint8Array.from(atob(r.r),s=>s.charCodeAt(0)),t=new Uint16Array(e.buffer),n=new Uint16Array(t.length);for(let s=0;s<t.length;s++)n[s]=lo.toHalfFloat(t[s]/4e4);let i=new bi(n,r.n[0],r.n[1],Ir,Yn);i.magFilter=i.minFilter=Nt,i.wrapS=ln,i.needsUpdate=!0,ns.uHeadR.value=i,ns.uHeadC.value.fromArray(r.c)}var Rp=()=>Os.clone(fe.fog);function Bo(r,e,t,n,i={}){let s={...i},o=e.kind==="hair";e.map&&(s.HAS_MAP=1),e.normalMap&&(s.HAS_NORMAL=1),e.liftMap&&(s.HAS_LIFT=1),o&&(s.IS_HAIR=1);let a=e.shade.every(l=>l===1);return new St({name:r,defines:s,vertexShader:av,fragmentShader:cv,fog:!0,vertexColors:n,side:e.double?Ct:vn,uniforms:{...Rp(),...Nn,...o?ns:{},uColor:{value:new ce(e.color)},uShade:{value:new D(...e.shade)},uThr:{value:e.thr},uSoft:{value:e.soft},uRim:{value:e.rim},uSpec:{value:e.spec},uNstr:{value:e.nstr??1},uHl:{value:new ce(e.hl||"#ffffff")},uFlat:{value:a?1:0},uSkin:{value:/Skin|Ear$|LidWall|Nail/.test(r)?1:0},...i.IS_EYE?{uEyeC:{value:new D},uEyeM:{value:new it(0,0,1,1)},uBall:{value:new it},uBall2:{value:new D(1,1,0)},uEyeLo:{value:new Array(8).fill(0)}}:{},uMap:{value:e.map?t[e.map]:null},uNormal:{value:e.normalMap?t[e.normalMap]:null},uLift:{value:e.liftMap?t[e.liftMap]:null},uLiftK:{value:e.lift??0},uTint:{value:new ce(1,1,1)},uK:{value:1},...i.LAYER?il():{}}})}function ol(r,e,t){return new St({name:r.mat,defines:{...e?{TUCK:1}:{},...t?{IS_HAIR:1}:{}},vertexShader:lv,fragmentShader:hv,fog:!0,side:Ot,uniforms:{...Rp(),...Nn,...t?ns:{},uWidth:{value:r.w},uColor:{value:new ce().setRGB(...r.color)}}})}var uv=new D,fv=new D,Du=new st,dv=new st,pv=new D(1,1,1),mv=new D(0,-1,0),al=class{constructor(e,t){this.h=new D(...e.h);let n=new D(...e.t);this.len=n.distanceTo(this.h),this.axis=n.sub(this.h).normalize(),this.parent=e.p,this.get=t,this.matrixWorld=new ve,this.rest=new ve().makeTranslation(-this.h.x,-this.h.y,-this.h.z),this.tip=new D,this.vel=new D,this.ready=!1}reset(){this.ready=!1}update(e,t){let n=this.get(this.parent),i=fv.copy(this.h).applyMatrix4(n);Du.setFromRotationMatrix(n);let s=uv.copy(this.axis).applyQuaternion(Du),o=gv.copy(s).multiplyScalar(.45).add(mv).normalize().multiplyScalar(this.len).add(i);(!this.ready||this.tip.distanceTo(o)>1)&&(this.tip.copy(o),this.vel.set(0,0,0),this.ready=!0);let a=Math.max(1,Math.ceil(e/.0125)),c=e/a;for(let h=0;h<a;h++)this.vel.addScaledVector(Cp.copy(o).sub(this.tip).multiplyScalar(90).addScaledVector(this.vel,-9).addScaledVector(t,.5),c),this.tip.addScaledVector(this.vel,c);let l=Cp.copy(this.tip).sub(i).normalize();this.tip.copy(i).addScaledVector(l,this.len),this.matrixWorld.compose(i,dv.setFromUnitVectors(s,l).multiply(Du),pv)}},gv=new D,Cp=new D;function cl(r,{angle:e=6,min:t=.0065,pass:n=2}={}){let i=r.attributes.position.count,s=[];for(let o=0;o<n&&xv(r,Math.cos(e*Math.PI/180),t*t,s);o++);return r.userData.base=i,r.userData.from=s,r}function xv(r,e,t,n){let i=r.attributes.position.array,s=r.attributes.normal.array,o=r.index.array,a=r.attributes.position.count,c=new Map,l=[],h=[],u=[],f=(p,v)=>{let _=i[p*3]-i[v*3],y=i[p*3+1]-i[v*3+1],M=i[p*3+2]-i[v*3+2];if(_*_+y*y+M*M<t||s[p*3]*s[v*3]+s[p*3+1]*s[v*3+1]+s[p*3+2]*s[v*3+2]>e)return-1;let b=p<v?p*1e6+v:v*1e6+p,T=c.get(b);return T===void 0&&(T=a+l.length,c.set(b,T),l.push(p),h.push(v)),T};for(let p=0;p<o.length;p+=3){let v=[o[p],o[p+1],o[p+2]],_=[f(v[0],v[1]),f(v[1],v[2]),f(v[2],v[0])],y=_.filter(M=>M>=0).length;if(!y)u.push(...v);else if(y===3)u.push(v[0],_[0],_[2],_[0],v[1],_[1],_[2],_[1],v[2],_[0],_[1],_[2]);else if(y===1){let M=_.findIndex(E=>E>=0),b=v[M],T=v[(M+1)%3],R=v[(M+2)%3];u.push(b,_[M],R,_[M],T,R)}else{let M=_.findIndex(I=>I<0),b=v[M],T=v[(M+1)%3],R=v[(M+2)%3],E=_[(M+1)%3],S=_[(M+2)%3];u.push(E,R,S,b,T,E,b,E,S)}}let d=l.length;if(!d)return!1;for(let[p,v]of Object.entries(r.attributes)){let _=v.itemSize,y=new v.array.constructor((a+d)*_);if(y.set(v.array),p!=="skinIndex"&&p!=="skinWeight")for(let M=0;M<d;M++)for(let b=0;b<_;b++)y[(a+M)*_+b]=(v.array[l[M]*_+b]+v.array[h[M]*_+b])/2;if(p==="normal")for(let M=a;M<a+d;M++){let b=1/(Math.hypot(y[M*3],y[M*3+1],y[M*3+2])||1);for(let T=0;T<3;T++)y[M*3+T]*=b}if(p==="position")for(let M=0;M<d;M++){let b=(a+M)*3,T=[y[b],y[b+1],y[b+2]];for(let R of[l[M]*3,h[M]*3]){let E=(T[0]-i[R])*s[R]+(T[1]-i[R+1])*s[R+1]+(T[2]-i[R+2])*s[R+2];for(let S=0;S<3;S++)y[b+S]-=E*s[R+S]*.25}}r.setAttribute(p,new Fe(y,_,v.normalized))}let g=r.attributes.skinIndex.array,x=r.attributes.skinWeight.array,m=r.attributes.skinWeight.normalized?255:1;for(let p=0;p<d;p++){let v=new Map;for(let b of[l[p],h[p]])for(let T=0;T<4;T++)x[b*4+T]>0&&v.set(g[b*4+T],(v.get(g[b*4+T])||0)+x[b*4+T]);let _=[...v].sort((b,T)=>T[1]-b[1]).slice(0,4),y=_.reduce((b,T)=>b+T[1],0)||1,M=m;for(let b=_.length-1;b>=0;b--){let T=b?m===255?Math.round(_[b][1]/y*255):_[b][1]/y:M;g[(a+p)*4+b]=_[b][0],x[(a+p)*4+b]=T,M-=T}}r.setIndex(new Fe(a+d<65536?new Uint16Array(u):new Uint32Array(u),1));for(let p=0;p<d;p++)n.push([l[p],h[p]]);return!0}var _v={casual:"\u{1F455}",bikini:"\u{1F459}",pareo:"\u{1F33A}",sport:"\u{1F3C3}",hoodie:"\u{1F9E2}",sundress:"\u{1F452}",knit:"\u{1F9F6}",coat:"\u{1F9E3}",office:"\u{1F4BC}",cafe:"\u2615",yukata:"\u{1F386}",dress:"\u2728",pajama:"\u{1F319}"},yv={id:"casual",label:"T\u30B7\u30E3\u30C4\u3068\u30B8\u30FC\u30F3\u30BA",tints:{}};function Ip(r){let e=new DataView(r);if(e.getUint32(0,!0)!==827804481)throw new Error("\u670D\u306E\u30D5\u30A1\u30A4\u30EB\u304C\u8AAD\u3081\u307E\u305B\u3093");let t=e.getUint32(4,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(r,8,t))),i=8+t;return{h:n,at:(s,[o,a])=>new s(r,i+o,a)}}function Pp(r,e){let t=new pt,n=r.n,i=e(Uint16Array,r.pos),s=new Float32Array(n*3),[o,a]=r.box;for(let d=0;d<n*3;d++)s[d]=o[d%3]+i[d]/65535*(a[d%3]-o[d%3]);let c=e(Uint8Array,r.col),l=new Float32Array(n*3),h=new Float32Array(n);for(let d=0;d<n;d++){for(let g=0;g<3;g++)l[d*3+g]=c[d*4+g]/255*1.27;h[d]=c[d*4+3]/255}let u=e(Int8Array,r.nrm),f=new Float32Array(n*3);for(let d=0;d<n;d++)for(let g=0;g<3;g++)f[d*3+g]=u[d*4+g]/127;return t.setAttribute("position",new Fe(s,3)),t.setAttribute("normal",new Fe(f,3)),t.setAttribute("color",new Fe(l,3)),t.setAttribute("_ow",new Fe(h,1)),t.setAttribute("uv",r.uv?new Fe(e(Uint16Array,r.uv),2,!0):new Fe(new Float32Array(n*2),2)),t.setAttribute("skinIndex",new Fe(e(Uint8Array,r.ji),4)),t.setAttribute("skinWeight",new Fe(e(Uint8Array,r.jw),4,!0)),t.setIndex(new Fe(n<65536?e(Uint16Array,r.idx):e(Uint32Array,r.idx),1)),cl(t)}var vv={sundress:{shape:12},knit:{shape:26,bend:2e-4},coat:{shape:34,bend:6e-5,air:3},cafe:{shape:16},yukata:{shape:20,bend:3e-4,air:3,sit:1.2,pinch:.4},dress:{shape:7,air:5},pareo:{shape:8}},Lp={casual:{of:/Shirt/,from:1.07,flare:.01},hoodie:{of:/Hoodie/,flare:.004,wave:.2,blouse:.009,shape:130},knit:{of:/Sweater/,flare:.005,wave:.3,blouse:.008,shape:110},office:{of:/Jacket/,flare:.013,wave:.25,shape:150,bend:6e-5},pajama:{of:/PajamaTop/,flare:.013,wave:.5,shape:60}},Mv=(r,e)=>{let t=r.attributes.skinIndex.array,n=r.attributes.skinWeight.array,i=e.map(s=>s.startsWith("Skirt"));if(!i.includes(!0))return!1;for(let s=0;s<t.length;s++)if(i[t[s]]&&n[s]>3)return!0;return!1},ll=class{constructor(e,t,n){this.ch=e,this.base=t+"wear/",this.ver=n,this.id="casual",this.tint=null,this.shown=!0,this.cache=new Map,this.dynamic=[],this.wind=new D,this.lift=0,this.want=0,this.casual={top:[],shoes:[]},e.model.traverse(i=>{if(!i.isSkinnedMesh)return;let s=i.name+"|"+(i.parent?.name||"");/Akane_Shoes/.test(s)?this.casual.shoes.push(i):/Akane_(Shirt|Jeans|Arms|Ankles|Neck)/.test(s)&&this.casual.top.push(i)}),this.inv={};for(let i of e.skins)i.skeleton.bones.forEach((s,o)=>{this.inv[s.name]||=i.skeleton.boneInverses[o]});this.tmp={}}async index(){return this.idx||=(async()=>{let e=await(await fetch(this.base+"wear.json"+this.ver)).json();return this.info=e,this.list=[yv,...e.list].map(t=>({...t,icon:_v[t.id]||"\u{1F457}"})),this.legs=e.legs,this.sleeves=Object.fromEntries(e.bones.map(t=>[t.n,new al(t,n=>this.skin(n))])),this.plain(),this.list})()}plain(){let e=g=>this.casual.top.filter(x=>g.test(x.name+"|"+(x.parent?.name||""))&&x.material.uniforms?.uShade),[t]=e(/Akane_Shirt/),[n]=e(/Akane_Jeans/);if(!t||!n)return;let i=t.skeleton.bones.map(g=>g.name),s=Lp.casual,o=t.geometry,a=this.casual.top.filter(g=>g.geometry===o),c=e(/Akane_(Arms|Neck|Ankles)/),l=new Float32Array(o.attributes.position.count);for(let g=0;g<l.length;g++)o.attributes.position.array[g*3+1]<1.02&&(l[g]=1);let h=[sl("Tee",o,l),sl("Jeans",n.geometry)],u=tl(this.legs,nl(n.geometry,n.skeleton.bones.map(g=>g.name)));for(let g of[n,...c])g.geometry.setAttribute("aOver",new Fe(g===n?new Uint8Array(g.geometry.attributes.position.count):rl(g.name.startsWith("Akane_")?g.name:"Akane_Skin",g.geometry,h),1,!0)),g.material.defines.LAYER||(g.material.defines.LAYER=1,Object.assign(g.material.uniforms,il()),g.material.needsUpdate=!0);let f=new Oo([o],i,u,g=>this.skin(g),{...s,inner:[n.geometry]}),d=new Yi([...t.skeleton.bones,...f.bones],[...t.skeleton.boneInverses,...f.inverse]);for(let g of a)g.bind(d,g.bindMatrix);this.tee={hem:f,lit:[n.material],low:[]},this.id==="casual"&&!this.now&&(this.dynamic=[f])}skin(e){return(this.tmp[e]||=new ve).multiplyMatrices(this.ch.bones[e].matrixWorld,this.inv[e])}joint(e){return new D().setFromMatrixPosition(this.inv[e].clone().invert()).toArray()}async file(e){let t=await fetch(this.base+e+this.ver);if(!t.ok)throw new Error(e+" "+t.status);return t.arrayBuffer()}skeleton(e,t){let n=[],i=[];for(let s of e){let o=this.sleeves[s],a=s.startsWith("Skirt")?"Hips":s;n.push(o||this.ch.bones[a]),i.push(o?o.rest:this.inv[a])}return t&&(n.push(...t.bones),i.push(...t.inverse)),new Yi(n,i)}mesh(e,t,n,i,s){let o=(c,l)=>{let h=new Mi(t,c);return h.bind(n,bv),h.frustumCulled=!1,h.name=(l?"line_":"wear_")+e.name,l?(this.ch.outlines.push(h),this.ch.lineOff&&h.layers.set(5)):h.castShadow=!0,s.add(h),h},a=o(i);return e.line&&o(ol({w:e.line.w,mat:"line_"+e.name,color:new ce(e.line.color).toArray()},i.defines.TUCK),!0),a}async body(){return this.bd||=(async()=>{let{h:e,at:t}=Ip(await this.file("body.bin"));this.bodyJoints=e.joints;let n=new Ut,i={},s=this.skeleton(e.joints);n.visible=!1;for(let o of e.meshes){let a=Pp(o,t),c=a.index.array;a.setAttribute("aOver",new Fe(new Uint8Array(a.attributes.position.count),1,!0)),a.setAttribute("aTuck",new Fe(new Uint8Array(a.attributes.position.count),1,!0));let l=Bo(o.mat.name,o.mat,{},!0,{TUCK:1,LAYER:1});this.mesh(o,a,s,l,n),i[o.name]={g:a,full:c,mat:l}}return this.parts=i,this.ch.model.add(n),{G:n,parts:i}})()}async load(e){return this.cache.has(e)||this.cache.set(e,(async()=>{let{h:t,at:n}=Ip(await this.file(e+".bin")),i=new Ai,s={},o=new Ut,a=t.meshes.map(y=>Pp(y,n));o.visible=!1;let c=null,l=a.filter(y=>Mv(y,t.joints));l.length&&(this.sec||=tl(this.legs,nl((await this.body()).parts.Akane_Body.g,this.bodyJoints)),c=new Gs(l,t.joints,this.sec,y=>this.skin(y),t.cloth||vv[e]),c.hands=["L","R"].map(y=>({bone:"Hand_"+y,a:this.joint("Hand_"+y),b:this.joint("Middle1_"+y)})));let h=Lp[e],u=h?t.meshes.flatMap((y,M)=>h.of.test(y.name)?[a[M]]:[]):[],f=this.layers(t.meshes.map(y=>y.name),a,t.joints,h);c&&a.forEach((y,M)=>{t.meshes[M].name==="Inner"&&this.slim(y)});let d=null,g=null;u.length&&(this.sec||=tl(this.legs,nl((await this.body()).parts.Akane_Body.g,this.bodyJoints)),d=new Oo(u,t.joints,this.sec,y=>this.skin(y),{...h,inner:a.filter((y,M)=>/Pants|Slacks|Shorts|Pleats/.test(t.meshes[M].name))},c),g=this.skeleton(t.joints,d));let x=this.skeleton(t.joints,c);await Promise.all([...new Set(t.meshes.flatMap(y=>[y.tex,y.ntex]).filter(Boolean))].map(async y=>{let M=await i.loadAsync(this.base+y+".webp"+this.ver);M.flipY=!1,M.colorSpace=En,M.anisotropy=4,s[y]=M}));let m={},p=[],v=[];for(let[y,M]of t.meshes.entries()){let b=Bo(M.mat.name,{...M.mat,map:M.tex,normalMap:M.ntex},s,!0,{TINT:1,LAYER:1});b.uniforms.uK.value=t.k,m[M.g]=[b,M.mat.color],this.mesh(M,a[y],u.includes(a[y])?g:x,b,o),(d&&!u.includes(a[y])?p:l.includes(a[y])||u.includes(a[y])?[]:v).push(b)}let _=Object.fromEntries(Object.entries(t.tuck).map(([y,M])=>[y,n(Uint8Array,M).slice()]));if(c&&!c.open){let y=(await this.body()).parts;for(let[M,b]of Object.entries(_)){let T=y[M].g.attributes.position.array;for(let R=0;R<b.length;R++){let E=T[R*3+1];b[R]<220&&E<.84&&Math.abs(T[R*3])<.24&&(b[R]=c.low<.3&&E>c.low+.2?255:Math.max(b[R],220*mn(c.low+.1,c.low+.25,E)))}}}return this.ch.model.add(o),{h:t,G:o,mats:m,sk:x,hsk:g,drape:c,hem:d,over:f,lit:p,low:v,tuck:_,last:performance.now()}})().catch(t=>{throw this.cache.delete(e),t})),this.cache.get(e)}async skinOver(e){let t=await this.body();for(let[n,{g:i}]of Object.entries(t.parts))e.skin||={},i.setAttribute("aOver",new Fe(e.skin[n]||=rl(n,i,e.over),1,!0))}layers(e,t,n,i){let s=t.map((o,a)=>{let c=o.attributes.skinIndex.array,l=o.attributes.skinWeight.array,h=o.attributes.position.array,u=new Float32Array(h.length/3),f=n.map(x=>x.startsWith("Skirt")),d=n.map(x=>/Arm|Hand|Fore|Sleeve/.test(x)),g=i?.of.test(e[a]);for(let x=0;x<u.length;x++){let m=0;for(let p=0;p<4;p++)f[c[x*4+p]]&&(u[x]+=l[x*4+p]/255),d[c[x*4+p]]&&l[x*4+p]&&(m=1);g&&!m&&h[x*3+1]<1&&(u[x]=1)}return sl(e[a],o,u)});return t.forEach((o,a)=>{let c=rl(e[a],o,s);/Hoodie|Sweater|Jacket|PajamaTop|Coat|Blouse|CafeShirt/.test(e[a])&&this.pit(o,c),o.setAttribute("aOver",new Fe(c,1,!0))}),s}slim(e){let t=e.attributes.position.array,n=t.length/3,i=[[0,0,0],[0,0,0]],[s,o]=[.88,1.02];for(let a=0;a<n;a++)if(t[a*3+1]<s){let c=i[t[a*3]<0?1:0];c[0]+=t[a*3],c[1]+=t[a*3+2],c[2]++}if(!(!i[0][2]||!i[1][2]))for(let a=0;a<n;a++){let c=t[a*3+1],l=i[t[a*3]<0?1:0],h=mn(s,o,c),u=l[0]/l[2]*(1-h)-t[a*3],f=l[1]/l[2]-t[a*3+2],d=.014*(1-h)/(Math.hypot(u,f)||1);t[a*3]+=u*d,t[a*3+2]+=f*d}}pit(e,t){let n=e.attributes.position.array;for(let i of["UpperArm_L","UpperArm_R"]){let[s,o,a]=this.joint(i);for(let c=0;c<t.length;c++){let l=Math.hypot((n[c*3]-s*.93)/.05,(n[c*3+1]-o+.075)/.05,(n[c*3+2]-a)/.06);l<1.6&&(t[c]=Math.max(t[c],Math.min(255,Math.round((1.6-l)*255))))}}return t}color(e,t){let n=e.h.tints[t]||{};for(let[i,[s,o]]of Object.entries(e.mats))s.uniforms.uTint.value.set(n[i]||o).convertLinearToSRGB()}async set(e,t=null){await this.index();let n=++this.want,i=this.list.find(l=>l.id===e)||this.list[0];e=i.id;let s=Object.keys(i.tints);t=s.includes(t)?t:s[0]??null;let o=e==="casual"?null:await this.load(e),a=o?await this.body():null;if(n!==this.want)return!1;if(o&&(this.color(o,t),o.last=performance.now(),this.id!==e))for(let[l,{g:h,full:u}]of Object.entries(a.parts)){let f=o.tuck[l],d=h.attributes.aTuck;d.array.set(f),h.userData.from.forEach(([x,m],p)=>{d.array[h.userData.base+p]=(d.array[x]+d.array[m])/2}),d.needsUpdate=!0;let g=[];for(let x=0;x<u.length;x+=3)(d.array[u[x]]<255||d.array[u[x+1]]<255||f[u[x+2]]<255)&&g.push(u[x],u[x+1],u[x+2]);h.setIndex(new Fe(new u.constructor(g),1))}if(o&&await this.skinOver(o),n!==this.want)return!1;let c=this.id!==e;if(this.id=e,this.tint=t,this.now=o,this.lift=o?o.h.lift/1e3:0,this.stride=o?o.h.stride:1,this.dynamic=[],o){o.drape&&(c&&o.drape.reset(),this.dynamic.push(o.drape)),o.hem&&(c&&o.hem.reset(),this.dynamic.push(o.hem));for(let l of Object.keys(this.sleeves))o.h.joints.includes(l)&&(c&&this.sleeves[l].reset(),this.dynamic.push(this.sleeves[l]))}else this.tee&&(this.dynamic=[this.tee.hem],c&&this.tee.hem.reset());return this.show(this.shown),this.trim(),!0}show(e){this.shown=e;let t=this.now;for(let n of this.casual.top)n.visible=e&&!t;for(let n of this.casual.shoes)n.visible=e&&(!t||t.h.base.includes("Akane_Shoes"));this.bd?.then(n=>{n.G.visible=e&&!!this.now});for(let n of this.cache.values())n.then(i=>{i.G.visible=e&&i===this.now}).catch(()=>{})}async trim(){let e=[];for(let[t,n]of this.cache){let i=await n.catch(()=>null);i&&e.push([t,i])}e.sort((t,n)=>n[1].last-t[1].last);for(let[t,n]of e.slice(4))n!==this.now&&(this.cache.delete(t),n.G.removeFromParent(),n.G.traverse(i=>{if(!i.isMesh)return;i.geometry.dispose(),i.material.uniforms.uMap?.value?.dispose(),i.material.uniforms.uNormal?.value?.dispose(),i.material.dispose();let s=this.ch.outlines.indexOf(i);s>=0&&this.ch.outlines.splice(s,1)}),n.sk.dispose(),n.hsk?.dispose())}update(e){for(let t of this.dynamic)t instanceof Gs?(t.wind.copy(this.wind).multiplyScalar(this.gust()),t.floor.copy(this.ch.root.position),t.floor.y-=this.lift+(this.ch.air||0),t.up.copy(this.ch.feet.n),t.update(e)):t.update(e,this.wind);this.shade()}shade(){let e=this.now||this.tee;if(!e)return;let t=e.hem||e.drape,n=(i,s)=>{if(!i||!s.length)return;let o=s[0].uniforms;Ep(i,o);for(let a of s)a.uniforms.uHem=o.uHem,a.uniforms.uHemInv=o.uHemInv,a.uniforms.uHemK=o.uHemK,a.uniforms.uHemT=o.uHemT};if(n(t,e.hem?e.lit:e.low),e.drape){let i=this.skins||=[];this.parts&&!i.length&&i.push(...Object.entries(this.parts).filter(([s])=>/Body|Leg/.test(s)).map(([,s])=>s.mat)),n(e.drape,i)}}gust(){let e=performance.now()/1e3;return .35+.65*(.5+.5*Math.sin(e*1.3)*Math.sin(e*.47+1))}get drape(){return this.now?.drape||null}get hem(){return(this.now||this.tee)?.hem||null}reset(){this.drape?.reset(),this.hem?.reset();for(let e of Object.values(this.sleeves||{}))e.reset()}},bv=new ve;var at={radius:.0185,max:[.0085,.0032,.005],rest:0,spread:0,near:0,side:[.95,1.35],tall:[.7,1.1],speed:24,bounce:.86,pupil:.07,light:-.2,sway:.001,swaySpeed:15,swayBounce:.26,tiny:[.01,.006],lid:.62},Dp={Wide:[.9,.84,.92,0],EyeSad:[1.03,1.08,1.2,1],Smile:[1,1.05,1.08,.15],EyeAngry:[.97,.9,.86,0],HalfLid:[1,1.04,.95,0]},Sv=new Set(["Bow","Stretch"]),Yt=xt.clamp,Uu=()=>new D,Nu=xt.smoothstep,Up=(r,e)=>r/Math.pow(1+Math.pow(Math.abs(r)/e,4),.25),kr=class{constructor(e=0){this.x=e,this.v=0}to(e,t,n,i){for(let s=Math.max(1,Math.ceil(i*240)),o=i/s;s--;)this.v+=(t*t*(e-this.x)-2*n*t*this.v)*o,this.x+=this.v*o;return this.x}set(e){this.x=e,this.v=0}},hl=class{hit(e,t,n){let[i,s,o,a]=this.ball,[c,l,h]=this.ball2,u=e.c.z-at.radius,f=Math.tan(t)*e.s,d=Math.tan(n)/Math.cos(t),g=e.c.x*e.s,x=0,m=0;for(let p=0;p<6;p++){let v=g+x-i,_=e.c.y+m-s,y=o-a*v-h*(1-Math.sqrt(Yt(1-(v/c)**2-(_/l)**2,.06,1))),M=Yt(y-u,.006,.03);x=.5*x+.5*Yt(f*M,-.014,.014),m=.5*m+.5*Yt(d*M,-.012,.012)}return[x*e.s,m]}constructor(e,t){this.ch=e,this.on=!0,this.target=null,this.dark=0,this.snap=!0,this.t=0,this.next=1,this.off=[0,0],this.lid=0,this.wide=0,this.weight=0,this.fear=[1,1,1,0];let n=t.eye;this.ball=n.ball,this.ball2=n.ball2,this.eyes=[1,-1].map(s=>({s,c:Uu().set(n.c[0]*s,n.c[1],n.front),x:new kr,y:new kr(at.rest),lx:new kr,ly:new kr,out:{x:0,y:0},parts:{}})),e.model.traverse(s=>{let o=/Akane_Eye_([LR])_(Iris|Pupil|Ring|Light)/.exec(s.name);o&&s.material.uniforms?.uEyeM&&(this.eyes[o[1]==="L"?0:1].parts[o[2]]=s.material.uniforms)});for(let s of this.eyes)for(let o of Object.values(s.parts))o.uEyeC.value.set(n.c[0],n.c[1],s.s),o.uBall.value.fromArray(n.ball),o.uBall2.value.fromArray(n.ball2),o.uEyeLo.value=n.lo;let i=e.skins[0].skeleton;this.bone=i.bones.findIndex(s=>s.name==="Head"),this.sk=i,this.M=new ve,this.I=new ve,this.hq=null,this.hy=null,this.p=Uu(),this.w=Uu()}update(e){let{ch:t,M:n,I:i}=this;n.multiplyMatrices(this.sk.bones[this.bone].matrixWorld,this.sk.boneInverses[this.bone]),i.copy(n).invert(),this.t+=e;let s=this.on&&this.target&&!Sv.has(t.cur)?1:0,o=[[0,0],[0,0]];if(this.target){let m=this.p.copy(this.target).applyMatrix4(i),p=Math.atan2(m.x,m.z-this.eyes[0].c.z),v=Math.atan2(m.y-this.eyes[0].c.y,Math.hypot(m.x,m.z-this.eyes[0].c.z));s*=(1-Nu(Math.abs(p),...at.side))*(1-Nu(Math.abs(v),...at.tall)),this.eyes.forEach((_,y)=>{let M=m.x-_.c.x,b=m.y-_.c.y,T=m.z-_.c.z;o[y]=[xt.lerp(p,Math.atan2(M,T),at.near),Math.atan2(b,Math.hypot(M,T))]})}this.weight=this.snap?s:xt.damp(this.weight,s,9,e),this.slow=this.snap?o[0][0]*s:xt.damp(this.slow,o[0][0]*s,2.5,e),Math.abs(o[0][0]*s-this.slow)>.3&&this.t-(this.shut||-9)>1.6&&(this.shut=this.t,t.canBlink&&t.blinkP<0&&Math.random()<.6&&(t.blinkT=0)),(this.next-=e)<0&&(this.next=.5+Math.random()*1.9,this.off=[(Math.random()*2-1)*at.tiny[0],(Math.random()*2-1)*at.tiny[1]]);let a=new st().setFromRotationMatrix(n),c=this.w.setFromMatrixPosition(n).y,l=0,h=0;if(this.hq&&e>0&&!this.snap){let m=this.hq.clone().invert().multiply(a),p=m.w<0?-2:2;l=Yt(-m.y*p/e*35e-5,-1,1)*1,h=Yt(m.x*p/e*35e-5-(c-this.hy)/e*.0016,-1,1)}this.hq=a,this.hy=c;let u=[1,1,1,0];for(let m in Dp){let p=Yt(t.face[m]||0,0,1);for(let v=0;v<4;v++)u[v]+=(Dp[m][v]-(v<3?1:0))*p}this.target&&(u[1]*=1+.07*(1-Nu(this.p.distanceTo(this.eyes[0].c),.45,1.3))),u[1]*=1+.08*this.dark;let f=Yt(t.lidNow||0,0,1),d=Yt(t.face.Wide||0,0,1),g=.003*Yt(t.face.HalfLid||0,0,1)+.0026*Yt(t.face.EyeAngry||0,0,1)+.004*this.lid;for(let[m,p]of this.eyes.entries()){let v=this.weight,[_,y]=this.hit(p,Yt(o[m][0]*v,-.9,.9)+this.off[0],Yt(o[m][1]*v,-.8,.8)+this.off[1]),M=Up(_,at.max[0])+at.spread*p.s,b=Up(y,y>0?at.max[1]:at.max[2])+at.rest-.001*d;this.snap&&(p.x.set(M),p.y.set(b));let T=p.x.to(M,at.speed,at.bounce,e),R=p.y.to(b,at.speed,at.bounce,e);p.out.x=T,p.out.y=R;let E=re=>at.sway*Math.tanh(re/at.sway),S=E(p.lx.to(Yt(l-p.x.v*.02,-.004,.004),at.swaySpeed,at.swayBounce,e)),I=E(p.ly.to(Yt(h-p.y.v*.02,-.004,.004),at.swaySpeed,at.swayBounce,e)),U=u[3],N=this.t,C=U*22e-5*Math.sin(N*5.3+m),O=U*18e-5*Math.sin(N*7.1+m*2),B=1-.07*(T/at.max[0])**2,X=1-.07*f,H=-7e-4*f,j=(re,pe,Le,$e,nt=$e)=>{let Ye=p.parts[re];Ye&&Ye.uEyeM.value.set(pe,Le,$e*B,nt*X)};j("Iris",T,R+H,u[0]),j("Ring",T,R+H,u[0]),j("Pupil",T*(1+at.pupil)-S*.18,(R-at.rest)*(1+at.pupil)+at.rest+H-I*.18,u[0]*u[1]),j("Light",T*(1+at.light)+S+C,(R-at.rest)*(1+at.light)+at.rest+H-g+I+O,u[0]*u[2]*(1+.05*U*Math.sin(N*6.1)))}let x=(this.eyes[0].out.y+this.eyes[1].out.y)/2-at.rest+.001*d;this.lid=Yt(-x*at.lid/.0148,0,.3),this.wide=Yt(x*at.lid/.0045,0,.45),this.snap=!1}};var An=()=>new D,Xs=()=>new st,ul=xt.damp,Ws=xt.clamp,is=[{id:"normal",label:"\u3075\u3064\u3046",icon:"\u{1F642}",k:{}},{id:"smile",label:"\u307B\u307B\u3048\u307F",icon:"\u{1F60A}",k:{Smile:1,BrowUp:.25,HalfLid:.12}},{id:"joy",label:"\u306B\u3063\u3053\u308A",icon:"\u{1F604}",k:{Joy:1,Grin:1,BrowUp:.35},blink:!1},{id:"laugh",label:"\u5927\u7B11\u3044",icon:"\u{1F606}",k:{Joy:1,Laugh:1,BrowUp:.5},blink:!1},{id:"wink",label:"\u30A6\u30A4\u30F3\u30AF",icon:"\u{1F609}",k:{Wink_L:1,Smile:1,BrowUp:.3},blink:!1},{id:"surprise",label:"\u3073\u3063\u304F\u308A",icon:"\u{1F632}",k:{Wide:1,BrowUp:1,O:1}},{id:"angry",label:"\u304A\u3053",icon:"\u{1F620}",k:{EyeAngry:1,BrowAngry:1,Frown:1}},{id:"sad",label:"\u3057\u3087\u3093\u307C\u308A",icon:"\u{1F97A}",k:{EyeSad:1,BrowSad:1,Frown:.8}},{id:"sleepy",label:"\u306D\u3080\u3044",icon:"\u{1F62A}",k:{HalfLid:1,Pout:1,BrowSad:.3}}],dl=[{id:"Wave",label:"\u624B\u3092\u3075\u308B",icon:"\u{1F44B}",face:"smile"},{id:"Cheer",label:"\u3084\u3063\u305F\u30FC",icon:"\u{1F64C}",face:"laugh"},{id:"Dance",label:"\u304A\u3069\u308B",icon:"\u{1F483}",face:"joy"},{id:"Sit",label:"\u3059\u308F\u308B",icon:"\u{1F9CE}",face:"smile"},{id:"Bow",label:"\u304A\u3058\u304E",icon:"\u{1F647}",face:"smile"},{id:"Think",label:"\u304B\u3093\u304C\u3048\u308B",icon:"\u{1F914}",face:"normal"},{id:"Stretch",label:"\u306E\u3073\u30FC",icon:"\u{1F971}",face:"sleepy"}],fl="?v=d4b66c03";async function Fp(r,e){let t=await(await fetch(r+"akane.json"+fl)).json(),n=new Ai,i={},s=new Set;for(let c of Object.values(t.materials))c.map&&s.add([c.map,!0]),c.normalMap&&s.add([c.normalMap,!1]),c.liftMap&&s.add([c.liftMap,!1]);await Promise.all([...s].map(async([c,l])=>{let h=await n.loadAsync(r+"tex/"+c.replace(".png",".webp")+fl);h.flipY=!1,h.colorSpace=l?Tt:En,h.wrapS=h.wrapT=ln,h.anisotropy=4,i[c]=h}));let o=await new Promise((c,l)=>new Qc().load(r+"akane.glb"+fl,c,h=>e?.(h.loaded/(h.total||102e5)),l)),a=new Fu(o,t,i);return a.wear=new ll(a,r,fl),a}var Fu=class{constructor(e,t,n){this.info=t,this.root=new Ut,this.model=e.scene,this.root.add(this.model),this.bones={},this.morphs=[],this.outlines=[],this.skins=[];let i={},s={},o=[];this.model.traverse(h=>{h.isBone&&(this.bones[h.name]=h),h.isSkinnedMesh&&o.push(h)});for(let h of o){let u=h.material.name,f=t.materials[u];h.geometry.attributes.color&&h.geometry.attributes.color.itemSize===4&&Ev(h.geometry),/Akane_(Shirt|Jeans|Arms_1|Neck|Ankles)/.test(h.name)&&cl(h.geometry);let d=/_Eye_[LR]_(Iris|Pupil|Ring|Light)/.test(h.name)?h.name:"";h.material=i[u+d]||=Bo(u,f,n,f.vcol&&!!h.geometry.attributes.color,d?{IS_EYE:1}:{}),h.frustumCulled=!1,h.castShadow=!/Eye|Lash|Brow|Mouth|Fly/.test(h.name+(h.parent?.name||""));let g=t.outlines[h.name]?h.name:h.parent?.name;this.skins.push(h),h.morphTargetDictionary&&this.morphs.push(h);let x=t.outlines[g];if(x&&u!=="AK_LidWall"&&u!=="AK_Mouth"){let m=new Mi(h.geometry,s[g]||=ol(x,!1,/Hair/.test(g)));m.bind(h.skeleton,h.bindMatrix),m.frustumCulled=!1,m.name="line_"+g,h.morphTargetInfluences&&(m.morphTargetInfluences=h.morphTargetInfluences,m.morphTargetDictionary=h.morphTargetDictionary),h.parent.add(m),m.position.copy(h.position),m.quaternion.copy(h.quaternion),m.scale.copy(h.scale),this.outlines.push(m)}}Ap(t.head);let a=o[0].skeleton,c=a.bones.findIndex(h=>h.name==="Head"),l=()=>{ns.uHead.value.multiplyMatrices(a.bones[c].matrixWorld,a.boneInverses[c]),ns.uHeadInv.value.copy(ns.uHead.value).invert()};for(let h of[...o,...this.outlines])h.material.defines.IS_HAIR&&(h.onBeforeRender=l);this.mixer=new To(this.model),this.act={};for(let h of e.animations){let u=t.clips[h.name];if(!u)continue;/Walk|Run/.test(h.name)||mp(h);let f=this.act[h.name]=this.mixer.clipAction(h);u.loop||(f.setLoop(Oc),f.clampWhenFinished=!0)}for(let h of["Idle","Walk","Run"])this.act[h].play(),this.act[h].setEffectiveWeight(h==="Idle"?1:0),h!=="Idle"&&this.act[h].setEffectiveTimeScale(0);this.cur=null,this.emote=null,this.next=null,this.half=0,this.kick=null,this.go=null,this.mixer.addEventListener("finished",h=>{let u=h.action.getClip().name;u===this.cur&&u!=="Fall"&&(this.next=u)}),this.face={},this.goal={},this.tmpFace=null,this.blinkT=2,this.blinkP=-1,this.talkT=0,this.pop=0,this.lidNow=0,this.setFace("normal"),this.look=new ze,this.lookTarget=null,this.lookSnap=!0,this.feet=new $c(this),this.ground=null,this.gaze=new hl(this,t),this.mixer.update(0),this.model.updateMatrixWorld(!0),this.pose=new Yc(this),this.body=new Kc(this),this.springs=new Ou(this,t),this.soft=new Jc(this,t),this.skelHelper=new Ao(this.model),this.skelHelper.visible=!1,this.skelHelper.material.depthTest=!1,this.skelHelper.material.linewidth=2,this.skelHelper.renderOrder=10}play(e,t=.18){let n=this.act[e];n&&(this.cur&&this.cur!==e&&this.act[this.cur].stop(),n.reset().setEffectiveWeight(1).play(),this.cur=e,this.join(t))}stop(e=.2){this.cur&&(this.act[this.cur].stop(),this.cur=null,this.rising=!1,this.join(e),this.emote&&(this.emote=null,this.tmpFace=null,this.applyGoal(),this.onEmoteEnd?.()))}join(e){this.half=e>0?Ws(e*.5,.045,.22):1e-4}doEmote(e){let t=dl.find(n=>n.id===e);if(t){if(this.emote===e&&!(e==="Sit"&&this.rising)){e==="Sit"?this.rise():this.stop(.3);return}if(e==="Sit")this.sit();else{if(this.emote==="Sit"){this.rise();return}this.play(e,.25)}this.emote=e,this.faceId==="normal"&&(this.tmpFace=t.face,this.applyGoal())}}sitting(){return this.wear?.now?.h.kneel?"Seiza":"Sit"}sit(){let e=this.act[this.sitting()+"Down"],t=this.rising?e.time:0;this.rising=!1,this.play(this.sitting()+"Down",.2),e.setEffectiveTimeScale(1),e.time=t}rise(e=1.15){if(this.rising||!this.seated())return;let t=this.cur.replace("Down","")+"Down",n=this.act[t],i=this.cur===t?n.time:n.getClip().duration;this.rising=!0,this.play(t,.2),n.time=i,n.setEffectiveTimeScale(-e)}seated(){return/^(Sit|Seiza)/.test(this.cur||"")}low(){let e=this.act[this.cur];return this.cur==="Sit"||this.cur==="Seiza"||this.seated()&&e.time/e.getClip().duration>.55}setSpeed(e){this.speed=e}setFace(e){this.faceId=e,this.tmpFace=null,this.applyGoal()}applyGoal(){let e=is.find(t=>t.id===(this.tmpFace||this.faceId))||is[0];this.goal={...e.k},this.canBlink=e.blink!==!1}talk(e=3){this.talkT=e}setMorph(e,t){for(let n of this.morphs){let i=n.morphTargetDictionary[e];i!==void 0&&(n.morphTargetInfluences[i]=t)}}updateFace(e){let t={...this.goal};if(this.talkT>0){this.talkT-=e;for(let u of["Smile","Grin","Laugh","O","Frown","Pout"])delete t[u];let o=performance.now()/1e3,a=["A","I","U","E","O","A","E","I","O","U"],c=Math.floor(o*7.5),l=a[(c*7+3*(c>>2))%10],h=Math.sin(Math.PI*(o*7.5%1))*.5+.35;this.talkT>0&&(t[l]=h*(c%6===5?.1:.85),c%6===5&&(t.Close=.8))}this.canBlink&&(this.blinkT-=e,this.blinkT<0&&this.blinkP<0&&(this.blinkP=0,this.blinkT=1.8+Math.random()*3.6,Math.random()<.18&&(this.blinkT=.28)));let n=0;if(this.blinkP>=0){this.blinkP+=e/.25;let o=this.blinkP;n=o<.28?Math.sin(o/.28*Math.PI/2):o<.4?1:Math.max(0,1-(o-.4)/.6),o>.4&&(n=n*n*(3-2*n)),o>=1&&(this.blinkP=-1,this.pop=.16)}this.pop=ul(this.pop,0,10,e);let i=this.face,s=Math.max(0,1-Math.max(i.Blink||0,i.Joy||0,i.Wink_L||0,i.Wink_R||0,.7*(i.HalfLid||0)));for(let o of this.info.expressions){if(o==="Blink_L"||o==="Blink_R")continue;let a="AIUEO".includes(o)||o==="Close"?26:11,c=this.face[o]=ul(this.face[o]||0,t[o]||0,a,e),l=c<.002?0:c;o==="Blink"&&(l=Math.max(l,n*(1-.35*(this.face.HalfLid||0)),this.gaze.lid*s),this.lidNow=l),o==="Wide"&&(l=Math.max(l,Math.max(this.gaze.wide,this.pop)*s*(1-n))),this.setMorph(o,l)}}updateLook(e){let t=0,n=0,i=this.bones.Head;if(this.lookTarget&&!["Bow","Dance","Stretch","Cheer"].includes(this.cur)){let f=this.root.worldToLocal(this.lookTarget.clone()),d=this.root.worldToLocal(i.getWorldPosition(An()));f.sub(d),f.y-=.07;let g=Math.atan2(f.x,f.z),x=Math.atan2(f.y,Math.hypot(f.x,f.z)),m=Math.abs(g)>1.9?0:this.cur==="Think"?.25:1;t=Ws(g,-1.05,1.05)*m,n=Ws(x,-.6,.6)*m}this.lookSnap&&(this.look.set(t,n),this.lookSnap=!1),this.look.x=ul(this.look.x,t,6,e),this.look.y=ul(this.look.y,n,6,e);let{x:s,y:o}=this.look,a=An().set(0,1,0),c=An().set(1,0,0),l=this.root.getWorldQuaternion(Xs()),h=(f,d,g)=>{let x=f.parent.getWorldQuaternion(Xs()),m=x.clone().invert(),p=Xs().setFromAxisAngle(a.clone().applyQuaternion(l),d).multiply(Xs().setFromAxisAngle(c.clone().applyQuaternion(l),-g));f.quaternion.premultiply(m.multiply(p).multiply(x)),f.updateMatrixWorld(!0)},u=Ws(s*.72+(this.body.head||0),-.9,.9)-s*.72;h(this.bones.Neck,s*.32+u*.4,o*.25),h(i,s*.4+u*.6,o*.42),this.gaze.update(e)}update(e,t=!0){let n=this.speed||0,i=this.info.clips;if(this.next){let x=this.next;this.next=null,x===this.cur&&(x==="Jump"?this.play("Fall",.16):/Down$/.test(x)&&!this.rising?this.play(this.sitting(),.4):this.stop(.3))}let s=i.Walk.speed,o=i.Run.speed,a=Ws((n-s*1.15)/(o*.82-s*1.15),0,1),c=Ws(n/(s*.7),0,1)*(1-a),l=1-Math.min(1,c+a),h=this.cur?0:1;this.act.Idle.setEffectiveWeight(l*h+1e-4),this.act.Walk.setEffectiveWeight(c*h),this.act.Run.setEffectiveWeight(a*h),this.go?.moving&&!this.went&&n<.3&&(this.phase=this.go.err>0?.62:.12),this.went=!!this.go?.moving;let u=1/Np(i.Walk.sec,i.Run.sec,a)*Ws(n/Math.max(Np(s,o,a),.1),.6,1.6)/this.feet.stride;this.phase=((this.phase||0)+u*e)%1,this.pose.restore();let f=this.half,d=this.kick;this.half=0,this.kick=null;let g=x=>{for(let m of["Walk","Run"])this.act[m].time=((this.phase+x)%1+1)%1*i[m].sec};f&&(g(-u*e),this.mixer.update(0),this.pose.before()),g(0),this.mixer.update(e),this.pose.after(e,f,d),this.root.updateMatrixWorld(!0),this.feet.update(e,{ground:this.ground,lie:this.low(),kneel:this.low()&&/^Seiza/.test(this.cur)}),this.updateFace(e),this.updateLook(e),this.springs.update(e),this.soft.update(e),this.wear&&(this.wear.wind.copy(this.springs.wind),this.wear.update(e))}reset(){this.root.updateMatrixWorld(!0),this.springs.reset(),this.soft.reset(),this.body.reset(),this.wear?.reset()}},Np=(r,e,t)=>r+(e-r)*t;function Ev(r){let e=r.attributes.color,t=e.count,n=new Float32Array(t*3);for(let i=0;i<t;i++)n[i*3]=e.getX(i),n[i*3+1]=e.getY(i),n[i*3+2]=e.getZ(i);r.setAttribute("color",new Fe(n,3))}var Ou=class{constructor(e,t){this.ch=e,this.wind=An(),this.list=[];let n=Object.fromEntries(t.bones.map(s=>[s.n,s])),i=s=>An().set(s[0],s[2],-s[1]);for(let s of t.bones){let o=/^Hair|^Earring/.exec(s.n);if(!o||!e.bones[s.n])continue;let a=e.bones[s.n],c=i(s.t).distanceTo(i(s.h)),l=/2(_|$)/.test(s.n),h=o[0]==="Hair"?{k:l?90:150,d:7.5,g:l?.9:.35,max:l?.34:.17,w:1}:{k:14,d:1.8,g:6.5,max:.8,w:.6},u=An().set(0,1,0);this.list.push({bone:a,axis:u,len:c,rest:a.quaternion.clone(),tip:An(),vel:An(),...h})}this.reset()}goal(e){return e.bone.localToWorld(e.axis.clone().multiplyScalar(e.len))}reset(){for(let e of this.list)e.bone.quaternion.copy(e.rest),e.bone.updateMatrixWorld(!0),e.tip.copy(this.goal(e)),e.vel.set(0,0,0)}update(e){let t=Math.min(4,Math.max(1,Math.ceil(e/.012))),n=Math.min(e,.05)/t,i=performance.now()/1e3,s=An(),o=An(),a=An(),c=Xs(),l=Xs(),h=An();this.list.forEach((u,f)=>{u.bone.quaternion.copy(u.rest),u.bone.updateMatrixWorld(!0),u.bone.getWorldPosition(s),o.copy(this.goal(u)),u.tip.distanceTo(o)>1&&(u.tip.copy(o),u.vel.set(0,0,0));let d=.5+.5*Math.sin(i*1.7+f*.6)*Math.sin(i*.63+f);for(let v=0;v<t;v++)a.copy(o).sub(u.tip).multiplyScalar(u.k),a.addScaledVector(u.vel,-u.d),a.y-=u.g,a.addScaledVector(this.wind,u.w*d),u.vel.addScaledVector(a,n),u.tip.addScaledVector(u.vel,n);let g=h.copy(o).sub(s).normalize().clone(),x=An().copy(u.tip).sub(s).normalize(),m=g.angleTo(x);m>u.max&&(x.copy(g).lerp(x,u.max/m).normalize(),u.vel.multiplyScalar(.8)),u.tip.copy(s).addScaledVector(x,u.len),c.setFromUnitVectors(g,x),u.bone.parent.getWorldQuaternion(l);let p=c.multiply(u.bone.getWorldQuaternion(Xs()));u.bone.quaternion.copy(l.invert().multiply(p)),u.bone.updateMatrixWorld(!0)})}};var on=Math.PI,wv="const {sin,cos,sqrt,abs,min,max,exp}=Math; const sm=(a,b,v)=>{const t=min(max((v-a)/(b-a),0),1);return t*t*(3-2*t);}; const len=(a,b)=>sqrt(a*a+b*b);",Op=`float sm(float a,float b,float v){float t=clamp((v-a)/(b-a),0.0,1.0);return t*t*(3.0-2.0*t);} float len(float a,float b){return sqrt(a*a+b*b);}
`,Bu=r=>({js:new Function("x","z",wv+"return "+r+";"),gl:r}),ss=1,lt=()=>(ss=ss*16807%2147483647,ss/2147483647),It=(r,e)=>r+(e-r)*lt(),en=class{constructor(){this.g=[],this.solid=[]}add(e,t,n=0,i=0,s=0,{rx:o=0,ry:a=0,rz:c=0,sx:l=1,sy:h=1,sz:u=1,top:f=null}={}){let d=e.index?e.toNonIndexed():e;d.deleteAttribute("uv");let g=d.attributes.position.count,x=new ce(t),m=f?new ce(f):null,p=new Float32Array(g*3),v=new ce;d.computeBoundingBox();let{min:_,max:y}=d.boundingBox;for(let M=0;M<g;M++)v.copy(x),m&&v.lerp(m,(d.attributes.position.getY(M)-_.y)/(y.y-_.y||1)),p.set([v.r,v.g,v.b],M*3);return d.setAttribute("color",new Fe(p,3)),d.applyMatrix4(new ve().compose(new D(n,i,s),new st().setFromEuler(new fn(o,a,c,"YXZ")),new D(l,h,u))),this.g.push(d),this}box(e,t,n,i,s,o,a,c){return this.add(new qi(t,n,i),e,s,o,a,c)}cyl(e,t,n,i,s,o,a,c,l=12){return this.add(new Ts(n,t,i,l),e,s,o,a,c)}ball(e,t,n,i,s,o,a=2){return this.add(new _o(t,a),e,n,i,s,o)}wall(e,t,n){return this.solid.push([e,t,n]),this}mesh(e){let t=new ht(es(this.g),e);return t.castShadow=t.receiveShadow=!0,t}},Hr;function Fn(r={}){return Hr||(Hr=new bi(new Uint8Array([120,120,120,255,176,176,176,255,236,236,236,255,255,255,255,255]),4,1),Hr.minFilter=Hr.magFilter=Nt,Hr.needsUpdate=!0),new Sr({vertexColors:!0,gradientMap:Hr,...r})}function Bp(r){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");t.fillStyle="#fff";for(let i=0;i<(r==="petal"?26:34);i++){let s=lt()*6.283,o=Math.sqrt(lt())*44,a=r==="petal"?9+lt()*6:8+lt()*8;if(t.save(),t.translate(64+Math.cos(s)*o,64+Math.sin(s)*o),t.rotate(lt()*6.283),t.beginPath(),r==="petal")for(let c=0;c<5;c++)t.ellipse(Math.cos(c*1.2566)*a*.55,Math.sin(c*1.2566)*a*.55,a*.5,a*.42,c*1.2566,0,6.283);else t.ellipse(0,0,a,a*.48,0,0,6.283);t.fill(),t.restore()}let n=new ws(e);return n.generateMipmaps=!0,n}function Tv(r,e,t,n,i){let s=[],o=[],a=[],c=[],l=new ce(n),h=new ce(i),u=new ce,f=new D,d=new D,g=new D,x=new D,m=Math.min(...r.map(_=>_[1]-_[3])),p=Math.max(...r.map(_=>_[1]+_[3]));for(let[_,y,M,b]of r)for(let T=0;T<e;T++){x.set(lt()-.5,lt()-.42,lt()-.5).normalize();let R=b*(.7+.32*lt()),E=t*(.7+.6*lt());d.set(lt()-.5,lt()-.5,lt()-.5).cross(x).normalize(),g.crossVectors(x,d).normalize(),d.addScaledVector(x,It(-.5,.5)).normalize(),f.set(_,y,M).addScaledVector(x,R),u.copy(l).lerp(h,xt.clamp(.62*(f.y-m)/(p-m)+.3*(x.y*.5+.5)+It(-.08,.14),0,1));for(let[S,I]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])s.push(f.x+(d.x*S+g.x*I)*E,f.y+(d.y*S+g.y*I)*E,f.z+(d.z*S+g.z*I)*E),o.push(x.x,x.y+.25,x.z),a.push(S*.5+.5,I*.5+.5),c.push(u.r,u.g,u.b)}let v=new pt;for(let[_,y,M]of[["position",s,3],["normal",o,3],["uv",a,2],["color",c,3]])v.setAttribute(_,new ot(y,M));return v}function Av(r,e,t,n=5){let i=new en;i.cyl(t,e,e*.55,r,0,r/2,0,{rz:.03},9);for(let s=0;s<n;s++){let o=s/n*6.283+lt(),a=r*It(.45,.7);i.cyl(t,e*.42,e*.16,a,Math.sin(o)*a*.3,r*.82+a*.34,Math.cos(o)*a*.3,{rx:Math.cos(o)*.72,rz:-Math.sin(o)*.72},6)}return es(i.g)}function Vr(r){let e=[],{h:t,r:n,n:i=9,spread:s=1}=r;for(let o=0;o<i;o++){let a=o*2.4+lt(),c=o===0?0:n*s*It(.55,.95);e.push([Math.cos(a)*c,t+n*(o===0?.75:It(-.12,.52)),Math.sin(a)*c,n*It(.52,.74)])}return{t:Av(t,r.tr||.2,r.trunk),l:Tv(e,r.cards||70,r.size||.42,r.dark,r.light)}}function zp(r,e,t,n,i="#000000"){let s=Fn({map:n,alphaTest:.45,side:Ct,emissive:i}),o=Fn();Rv(s,r,.05),e.forEach((a,c)=>{let l=t.filter((h,u)=>u%e.length===c);if(l.length)for(let[h,u]of[[a.t,o],[a.l,s]]){let f=new Wn(h,u,l.length),d=new ve;l.forEach(([g,x,m,p],v)=>f.setMatrixAt(v,d.compose(new D(g,r.height(g,x)-.08,x),new st().setFromAxisAngle(new D(0,1,0),p??lt()*6.283),new D(m,m,m)))),f.castShadow=!0,f.receiveShadow=!1,f.frustumCulled=!1,r.group.add(f)}});for(let[a,c,l,,h]of t)r.solid.push([a,c,(h??.34)*l])}function Rv(r,e,t){r.onBeforeCompile=n=>{n.uniforms.uT=e.uT,n.vertexShader=`uniform float uT;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      transformed.x += sin(uT * 1.3 + position.y * 1.1 + position.z) * ${t.toFixed(3)} * position.y * .3; transformed.z += cos(uT * 1.1 + position.x * 1.2) * ${t.toFixed(3)} * position.y * .2;`)}}var Cv=r=>Math.min(1,Math.max(0,r));function pl(r,{size:e=320,seg:t=190,colors:n,path:i,pathColor:s,mat:o}){let a=new bn(e,e,t,t).rotateX(-on/2),c=a.attributes.position,l=new Float32Array(c.count*3),[h,u,f]=n.map(_=>new ce(_)),d=new ce(s||n[0]),g=new ce;for(let _=0;_<c.count;_++){let y=c.getX(_),M=c.getZ(_),b=e/2;y=Math.sign(y)*b*Math.pow(Math.abs(y)/b,1.6),M=Math.sign(M)*b*Math.pow(Math.abs(M)/b,1.6),c.setXYZ(_,y,r.height(y,M),M);let T=.5+.5*Math.sin(y*.21+1.7*Math.sin(M*.13))*Math.cos(M*.17+1.3*Math.sin(y*.11));g.copy(h).lerp(u,T),f&&g.lerp(f,xt.smoothstep(Math.hypot(y,M),45,130)),i&&g.lerp(d,i.js(y,M)),r.tint&&r.tint(g,y,M),l.set([g.r,g.g,g.b],_*3)}a.setAttribute("color",new Fe(l,3)),a.computeVertexNormals();let x=e/2,m=_=>{let y=_/t*2-1;return Math.sign(y)*x*Math.pow(Math.abs(y),1.6)},p=_=>Cv((Math.sign(_)*Math.pow(Math.abs(_)/x,1/1.6)+1)/2)*t;r.sole=(_,y)=>{let M=Math.min(p(_)|0,t-1),b=Math.min(p(y)|0,t-1),T=m(M),R=m(M+1),E=m(b),S=m(b+1),I=(_-T)/(R-T),U=(y-E)/(S-E),N=r.height,C=N(T,S),O=N(R,E);if(I+U<=1){let X=N(T,E);return X+I*(O-X)+U*(C-X)}let B=N(R,S);return B+(1-I)*(C-B)+(1-U)*(O-B)};let v=new ht(a,o||Fn());return v.receiveShadow=!0,r.group.add(v),v}function zu(r,{count:e,radius:t=22,h:n=.34,w:i=.022,base:s,tip:o,tip2:a,clear:c="0.0",bend:l=1}){let h=new Eo;h.setAttribute("position",new ot([-1,0,0,1,0,0,-.72,.45,0,.72,.45,0,0,1,0],3)),h.setIndex([0,1,2,2,1,3,2,3,4]);let u=new Float32Array(e*4);for(let g=0;g<e;g++)u.set([(lt()-.5)*2*t,(lt()-.5)*2*t,lt(),lt()],g*4);h.setAttribute("off",new Qn(u,4)),h.instanceCount=e;let f=new St({side:Ct,fog:!0,uniforms:{...Os.clone(fe.fog),uT:r.uT,uP:r.uP,uSun:r.uSun,uA:{value:new ce(s)},uB:{value:new ce(o)},uC:{value:new ce(a||o)}},vertexShader:`attribute vec4 off; uniform float uT; uniform vec3 uP; varying float vY, vK, vR;
      #include <fog_pars_vertex>
      ${Op} float H(float x, float z) { return ${r.h.gl}; } float CLR(float x, float z) { return ${c}; }
      void main() { vec2 q = mod(off.xy - uP.xz + ${t.toFixed(1)}, ${(t*2).toFixed(1)}) - ${t.toFixed(1)}; float r = length(q); vec2 p = q + uP.xz;
        float a = off.z * 6.283, big = .55 + .75 * off.w; big *= 1.0 - smoothstep(${(t*.72).toFixed(1)}, ${t.toFixed(1)}, r); big *= 1.0 - sm(.10, .45, CLR(p.x, p.y));
        float tall = ${n.toFixed(3)} * big * (.75 + .5 * sin(p.x * .31 + p.y * .23) * sin(p.y * .19));
        float t = position.y, gust = sin(uT * 1.7 + p.x * .35 + p.y * .28) * .5 + sin(uT * 3.1 + p.x * 1.1) * .16 + .35;
        vec2 dir = vec2(cos(a), sin(a)); vec3 v = vec3(p.x, 0.0, p.y);
        v.xz += dir * position.x * ${i.toFixed(4)} * (.7 + .6 * off.z) * (1.0 + r * .055) * step(.02, big); v.y = t * tall;
        vec2 lean = (vec2(.9, .35) * gust * .42 + vec2(-dir.y, dir.x) * (off.w - .4) * .55) * ${l.toFixed(2)}; float push = 1.0 - smoothstep(.12, .48, r);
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
      }`}),d=new ht(h,f);d.frustumCulled=!1,r.group.add(d),r.grass=d,r.grassMax=e}function Iv(r,e,t,n=.055){let i=new en;i.cyl("#6f9a56",.006,.004,.26,0,.13,0,{},4);let s=i.g[0],o=Fn({side:Ct}),a=new en;for(let c=0;c<5;c++){let l=c*1.2566;a.add(new Si(n*.62,7),"#ffffff",Math.cos(l)*n*.72,.27,Math.sin(l)*n*.72,{rx:-1.25})}a.add(new Si(n*.34,8),"#ffd76a",0,.278,0,{rx:-1.4});for(let[c,l]of[[s,!1],[es(a.g),!0]]){let h=new Wn(c,o,e.length),u=new ve;e.forEach(([f,d,g],x)=>{u.compose(new D(f,r.height(f,d),d),new st().setFromEuler(new fn(It(-.25,.25),lt()*6.28,It(-.25,.25))),new D(g,g,g)),h.setMatrixAt(x,u),h.setColorAt(x,l?new ce(t[x%t.length]):new ce("#fff"))}),h.frustumCulled=!1,r.group.add(h)}}function ko(r,e){let t=new St({side:Ot,depthWrite:!1,defines:{[e.kind||"DAY"]:1},uniforms:{uT:r.uT,a:{value:new ce(e.top)},b:{value:new ce(e.mid)},c:{value:new ce(e.low)},cl:{value:new ce(e.cloud||"#fff")},cs:{value:new ce(e.cloudShade||"#dfe3f5")},sd:{value:r.sunDir.clone().normalize()},cov:{value:e.cover??.5}},vertexShader:"varying vec3 d; void main() { d = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = p.xyww; }",fragmentShader:`varying vec3 d; uniform vec3 a, b, c, cl, cs, sd; uniform float uT, cov;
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
      }`}),n=new ht(new Zi(1,48,32),t);n.frustumCulled=!1,n.renderOrder=-10,r.group.add(n)}function zo(r,{n:e,size:t,color:n,color2:i,fall:s,box:o=14,shape:a="soft",glow:c=!1,wind:l=.5}){let h=new pt,u=new Float32Array(e*3),f=new Float32Array(e*2);for(let x=0;x<e;x++)u.set([lt()*o*2,lt()*9,lt()*o*2],x*3),f.set([lt(),lt()],x*2);h.setAttribute("position",new Fe(u,3)),h.setAttribute("sd",new Fe(f,2));let d=new St({transparent:!0,depthWrite:!1,blending:c?Ji:vi,defines:{["S_"+a.toUpperCase()]:1},uniforms:{uT:r.uT,uP:r.uP,uPx:r.uPx,a:{value:new ce(n)},b:{value:new ce(i||n)}},vertexShader:`attribute vec2 sd; uniform float uT, uPx; uniform vec3 uP; varying vec2 vS; varying float vA; varying float vR;
      void main() { vec3 q = position; q.y -= uT * ${s.toFixed(3)} * (.7 + .6 * sd.x); q.x += uT * ${l.toFixed(2)} * (.6 + .8 * sd.y) + sin(uT * (.8 + sd.x) + sd.y * 20.0) * .35; q.z += cos(uT * (.7 + sd.y) + sd.x * 17.0) * .35;
        q.xz = mod(q.xz - uP.xz, ${(o*2).toFixed(1)}) - ${o.toFixed(1)} + uP.xz; q.y = mod(q.y, 9.0) - .6 + uP.y; vec4 v = viewMatrix * vec4(q, 1.0); vS = sd; vR = uT * (1.0 + 2.0 * sd.x) + sd.y * 6.0;
        vA = smoothstep(.25, 1.0, -v.z) * (1.0 - smoothstep(${(o*.7).toFixed(1)}, ${o.toFixed(1)}, -v.z)); gl_Position = projectionMatrix * v; gl_PointSize = uPx * ${(t*1e3).toFixed(1)} * (.6 + .8 * sd.y) / max(-v.z, .4); }`,fragmentShader:`uniform vec3 a, b; uniform float uT; varying vec2 vS; varying float vA, vR;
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
      }`}),g=new ei(h,d);g.frustumCulled=!1,g.renderOrder=4,r.group.add(g),r.fx.push(g)}function Ho(r,e,t){let n={id:r,label:e,group:new Ut,solid:[],fx:[],tick:[],uT:{value:0},uP:{value:new D},uPx:{value:1},uSun:{value:new ce(1,1,1)},bound:88,spawn:[0,0,0],night:0,wind:[.8,0,.25],step:"none",...t};return n.h=Bu(t.hexpr),n.height=n.sole=n.h.js,n}var Vo=(r,e,t,n,i,s)=>{r.light={sunCol:e,sunI:t,skyCol:n,gndCol:i,hemiI:s}};function Pv(r){ss=11;let e=Ho("field","\u6625\u306E\u8349\u539F",{icon:"\u{1F33C}",hint:"\u3069\u3053\u307E\u3067\u3082\u7D9A\u304F\u8349\u539F\u3002\u98A8\u8ECA\u3068\u6C17\u7403\u304C\u898B\u3048\u307E\u3059",sunDir:new D(.45,.62,.64),fog:["#dceafc",42,175],hexpr:"(1.5*sin(x*0.035+1.0)*cos(z*0.031)+0.8*sin(x*0.071+z*0.05)+0.22*sin(x*0.19)*sin(z*0.17))*sm(5.0,34.0,len(x,z))+sm(84.0,150.0,len(x,z))*(15.0+7.0*sin(x*0.045)*cos(z*0.05))",char:{sun:"#fffaf4",amb:"#fdf6ff",rim:.1,rimCol:"#fff2dc"}}),t=Bu("(1.0-sm(0.75,1.5,abs(x-7.0*sin(z*0.045)+0.2*sin(z*1.3))))");Vo(e,"#fff1dc",2.5,"#dcebff","#c9dfa8",1.75),ko(e,{top:"#5da7ee",mid:"#a9d6fb",low:"#eaf5fd",cover:.5,cloudShade:"#ccd8f2"}),pl(e,{colors:["#8fc463","#a9d472","#93c98e"],path:t,pathColor:"#dcc79c"}),zu(e,{count:r.grass,base:"#76ad52",tip:"#b9e07c",tip2:"#d8ec94",clear:t.gl});let n=[];for(let h=0;h<900;h++){let u=h%9,f=u*2.1,d=7+u*6.5,g=Math.cos(f)*d+It(-6,6)*(.5+u*.12),x=Math.sin(f)*d+It(-6,6)*(.5+u*.12);t.js(g,x)<.2&&n.push([g,x,It(.75,1.35)])}Iv(e,n,["#ffffff","#ffb7cb","#ffe58a","#ff9db2","#d9c4ff"]);let i=Bp("leaf"),s={trunk:"#8a6a55",dark:"#5f9b57",light:"#b6df7e"},o=[Vr({...s,h:2.1,r:1.7}),Vr({...s,h:2.6,r:1.9,dark:"#5a9a68",light:"#a5da88"}),Vr({...s,h:1.7,r:1.5,light:"#cbe783"})],a=[[9.5,-9,1.9,0,.5]];for(let h=0;h<64;h++){let u=lt()*6.283,f=It(24,96),d=Math.cos(u)*f,g=Math.sin(u)*f;t.js(d,g)<.01&&Math.hypot(d+34,g+40)>10&&a.push([d,g,It(.8,1.6)])}zp(e,o,a,i);let c=new en,l=(h,u)=>e.height(h,u);for(let h=0;h<26;h++){let u=-34+h*2.1,f=7*Math.sin(u*.045)-2.4,d=l(f,u);if(!(h>11&&h<17)){if(c.box("#f4ece0",.09,.95,.09,f,d+.42,u),h<25&&h!==11){let g=u+2.1,x=7*Math.sin(g*.045)-2.4,m=Math.atan2(x-f,2.1);for(let p of[.42,.74])c.box("#f4ece0",.05,.08,2.14,(f+x)/2,(d+l(x,g))/2+p,u+1.05,{ry:m,rx:-(l(x,g)-d)/2.1})}e.solid.push([f,u,.25])}}{let f=l(7.4,-5.2);c.box("#c98f63",1.5,.07,.42,7.4,f+.44,-5.2,{ry:.5}).box("#c98f63",1.5,.34,.06,7.4-.1,f+.74,-5.2-.19,{ry:.5,rx:-.15});for(let d of[-.6,.6])c.box("#7d5a48",.08,.44,.36,7.4+d*.88,f+.22,-5.2-d*.48,{ry:.5});e.solid.push([7.4,-5.2,.7])}{let f=l(-34,-40);c.cyl("#fff6ea",2.5,1.55,8.4,-34,f+4,-40,{},16).cyl("#d9707b",2,.1,2,-34,f+9.1,-40,{},16).box("#a8684d",1.1,2,.2,-33,f+1,-40+2.15,{ry:.43});for(let m of[3.4,5.9])c.box("#8fb8d8",.7,.8,.2,-34+.85,f+m,-40+1.85,{ry:.43,rx:-.1});e.solid.push([-34,-40,2.8]);let d=new en;for(let m=0;m<4;m++){let p=m*on/2;d.box("#8a6a55",.12,4.6,.1,-Math.sin(p)*2.3,Math.cos(p)*2.3,0,{rz:p}),d.box("#fffaf2",.95,3.5,.04,-Math.sin(p)*2.75+Math.cos(p)*.42,Math.cos(p)*2.75+Math.sin(p)*.42,.03,{rz:p})}d.ball("#d9707b",.28,0,0,.15);let g=d.mesh(Fn({side:Ct})),x=new Ut;x.position.set(-34+.85,f+8.1,-40+1.9),x.rotation.y=.43,x.add(g),e.group.add(x),e.tick.push(m=>{g.rotation.z=-m*.5})}return e.group.add(c.mesh(Fn())),[["#ff9fb2","#fff4ee",-30,24,-62],["#8fc7f0","#fffbe8",34,31,-74],["#ffd27a","#ff9f9f",62,27,-20]].forEach(([h,u,f,d,g],x)=>{let m=new en;for(let v=0;v<12;v++)m.add(new Zi(3.4,4,14,v*on/6,on/6),v%2?h:u,0,0,0,{sy:1.12});m.cyl("#b98257",.55,.7,.9,0,-5.6,0);for(let[v,_]of[[.5,.5],[-.5,.5],[.5,-.5],[-.5,-.5]])m.cyl("#8a6a55",.025,.025,2.4,v,-4.1,_,{},4);let p=m.mesh(Fn());p.castShadow=!1,e.group.add(p),e.tick.push(v=>p.position.set(f+Math.sin(v*.05+x)*6,d+Math.sin(v*.3+x*2)*.8,g))}),zo(e,{n:r.fx*.5|0,size:.028,color:"#ffffff",color2:"#ffe9f0",fall:.05,wind:.5,box:11}),e}function Lv(r){ss=23;let e=Ho("beach","\u590F\u306E\u6D77\u8FBA",{icon:"\u{1F3D6}\uFE0F",hint:"\u6CE2\u6253\u3061\u304E\u308F\u3092\u6B69\u3051\u307E\u3059\u3002\u7802\u306B\u8DB3\u3042\u3068\u304C\u6B8B\u308A\u307E\u3059",sunDir:new D(-.5,.66,.3),fog:["#d5effa",60,260],bound:70,minZ:-17.5,spawn:[0,4,0],step:"sand",wind:[1.2,0,.8],hexpr:"sm(-34.0,14.0,z+2.5*sin(x*0.05))*4.0-2.55+0.10*sin(x*0.45)*sin(z*0.38)*sm(-6.0,4.0,z)+sm(16.0,46.0,z)*(3.2+0.9*sin(x*0.09))+sm(70.0,120.0,len(x,z-20.0))*sm(0.0,30.0,z)*12.0",char:{sun:"#fffbf2",amb:"#f3f8ff",rim:.13,rimCol:"#fff6e0"}});Vo(e,"#fff4df",2.35,"#d9f1ff","#f0dfc0",1.55),ko(e,{top:"#2f8fe6",mid:"#86cdf8",low:"#e4f6fd",cover:.42,cloudShade:"#cfe0f5"}),e.tint=(c,l,h)=>{let u=e.height(l,h);c.lerp(new ce("#d2b58c"),(1-xt.smoothstep(u,.02,.3))*.75),c.lerp(new ce("#9cc878"),xt.smoothstep(h,26,36)*.9)},pl(e,{colors:["#f6e3bd","#fbedcf"]}),zu(e,{count:r.grass*.5|0,h:.5,w:.018,base:"#8fb765",tip:"#d3e39a",clear:"1.0-sm(24.0,33.0,z+3.0*sin(x*0.3))",bend:1.4});let t=new ht(new bn(700,420,1,1).rotateX(-on/2).translate(0,0,-190),new St({transparent:!0,fog:!0,uniforms:{...Os.clone(fe.fog),uT:e.uT,sd:{value:e.sunDir.clone().normalize()}},vertexShader:`varying vec3 w; 
      #include <fog_pars_vertex>
      void main() { vec4 p = modelMatrix * vec4(position, 1.0); w = p.xyz; vec4 mvPosition = viewMatrix * p; gl_Position = projectionMatrix * mvPosition;
      #include <fog_vertex>
      }`,fragmentShader:`varying vec3 w; uniform float uT; uniform vec3 sd;
      #include <common>
      #include <fog_pars_fragment>
      ${Op} float H(float x, float z) { return ${e.h.gl}; }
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
      }`}));t.renderOrder=1,e.group.add(t);let n=new en,i=e.height;for(let[c,l,h,u]of[[-8,13,1,.25],[-11.5,16,1.2,-.2],[12,15,1.15,-.3],[24,13,.95,.2],[-26,15,1.1,.3],[-40,17,1.2,.1],[38,18,1.2,-.2],[17,24,1.3,.2]]){let f=c,d=i(c,l)-.1,g=u;for(let x=0;x<9;x++){let m=.62*h;n.cyl(x%2?"#a98662":"#b99872",.17*h*(1-x*.05),.145*h*(1-x*.05),m*1.05,f+Math.sin(g)*m/2,d+Math.cos(g)*m/2,l,{rz:-g},8),f+=Math.sin(g)*m,d+=Math.cos(g)*m,g*=.82}for(let x=0;x<11;x++){let m=x*.5712+c,p=new bn(.62*h,2.7*h,2,7).translate(0,1.35*h,0),v=p.attributes.position;for(let _=0;_<v.count;_++){let y=v.getY(_)/(2.7*h),M=v.getX(_)*Math.sin(Math.PI*Math.min(1,y*.86+.12));v.setXYZ(_,M,(.42*Math.sin(y*2.2)-.95*y*y)*h-Math.abs(M)*.5,y*2.45*h)}p.computeVertexNormals(),n.add(p,"#5fa35a",f,d,l,{ry:m,top:"#a9d86a"})}for(let x=0;x<3;x++)n.ball("#8a5f43",.14*h,f+Math.cos(x*2.1)*.2,d-.12,l+Math.sin(x*2.1)*.2,{},1);e.solid.push([c,l,.3])}let s=(c,l,h,u)=>{let f=i(c,l);n.cyl("#fff",.03,.03,2.3,c,f+1.1,l,{rz:.1},6);for(let d=0;d<12;d++)n.add(new ti(1.45,.55,2,1,!0,d*on/6,on/6),d%2?h:u,c-.12,f+2.2,l,{rz:.1});e.solid.push([c,l,.15]),n.box(h,.75,.05,1.9,c+.9,f+.06,l+.2,{ry:.15}).box("#ffffff",.75,.052,.24,c+.84,f+.062,l-.3,{ry:.15})};s(-4.6,1.5,"#ff8fa6","#fffaf4"),s(7.5,2.4,"#69bfe8","#fffaf4"),s(15.5,.4,"#ffc861","#fffaf4");{for(let h=0;h<6;h++)n.add(new Zi(.24,3,10,h*on/3,on/3),["#ff7f93","#fff","#5fb7ec"][h%3],1.9,i(1.9,1.6)+.23,1.6,{rz:.5});e.solid.push([1.9,1.6,.24])}n.ball("#7b9b78",13,-78,-3,-72,{sy:.55,sx:1.5}).ball("#8aa987",8,-62,-3,-76,{sy:.5}).cyl("#fffaf2",1.6,1.05,9,-74,8,-70,{},14).cyl("#e4626d",1.38,1.27,1.9,-74,8.4,-70,{},14).cyl("#6b7690",1.2,1.2,.25,-74,12.6,-70,{},14).cyl("#ffe7a0",.7,.7,1.2,-74,13.3,-70,{},10).cyl("#e4626d",.95,.05,.9,-74,14.3,-70,{},12),n.ball("#93b7a9",30,95,-8,-190,{sy:.5,sx:2}).ball("#a3c3b8",24,150,-8,-175,{sy:.5,sx:2}),e.group.add(n.mesh(Fn({side:Ct})));let o=new en;o.add(new Zi(1,12,6,0,6.3,on/2,on/2),"#ffffff",0,.35,0,{sx:2.4,sy:.75,sz:.8}).cyl("#c08b62",.05,.04,4.6,.2,2.4,0,{},6).add(new pt().setAttribute("position",new ot([0,0,0,2.1,.1,0,0,3.7,0],3)).setAttribute("normal",new ot([0,0,1,0,0,1,0,0,1],3)).setAttribute("uv",new ot([0,0,0,0,0,0],2)),"#ff9fb2",.3,.75,0);let a=o.mesh(Fn({side:Ct}));return e.group.add(a),e.tick.push(c=>{a.position.set(16+Math.sin(c*.04)*9,-.05+.12*Math.sin(c*1.1),-44),a.rotation.set(.04*Math.sin(c*.9),.3,.05*Math.sin(c*1.2))}),zo(e,{n:r.fx*.25|0,size:.022,color:"#ffffff",fall:-.03,wind:.7,box:11}),e}function Dv(r){ss=37;let e=Ho("night","\u591C\u685C\u306E\u795E\u793E",{icon:"\u{1F338}",hint:"\u6E80\u6708\u3068\u63D0\u706F\u306E\u53C2\u9053\u3002\u82B1\u3073\u3089\u3068\u307B\u305F\u308B\u304C\u821E\u3044\u307E\u3059",sunDir:new D(-.42,.42,-.8),fog:["#3a2c5e",16,95],bound:58,night:1,wind:[.6,0,.3],spawn:[0,12,0],hexpr:"(0.5*sin(x*0.11+1.0)*cos(z*0.09)+0.3*sin(x*0.23+z*0.17))*sm(5.0,16.0,abs(x))+sm(26.0,60.0,abs(x))*5.0+sm(46.0,70.0,len(x,z))*6.0",char:{sun:"#ffe9ea",amb:"#c9b2ea",rim:.45,rimCol:"#bfa8ff"}}),t=Bu("(1.0-sm(1.75,1.95,abs(x)))");Vo(e,"#d6c8ff",1.7,"#a99cd6","#8a6488",1.9),e.uSun.value.set("#a99ccb"),ko(e,{kind:"NIGHT",top:"#141338",mid:"#33265f",low:"#6d4a86"}),e.group.children.at(-1).material.defines.MOON=1,pl(e,{colors:["#5d7362","#6a7a66","#54606c"],path:t,pathColor:"#b5a8b8"}),zu(e,{count:r.grass*.6|0,h:.2,base:"#5c7a5a",tip:"#93ab80",tip2:"#c39ab0",clear:t.gl});let n=Bp("petal"),i={trunk:"#5c4150",dark:"#e08fb0",light:"#ffe6ee",size:.3,cards:150,glow:"#6b3a58"},s=[Vr({...i,h:2.3,r:2.1,spread:1.15}),Vr({...i,h:2,r:1.9,light:"#ffeef2"}),Vr({...i,h:2.6,r:2.2,dark:"#cf7ba2"})],o=[];for(let m=0;m<9;m++)for(let p of[-1,1])o.push([p*It(5.2,6.8),18-m*5.4+It(-.8,.8),It(1,1.35)]);for(let m=0;m<34;m++){let p=lt()<.5?-1:1;o.push([p*It(11,42),It(-48,40),It(.9,1.6)])}zp(e,s,o,n,"#5a3350");let a=new en,c=new en,l=e.height;for(let m=0;m<64;m++)for(let p of[-1.15,0,1.15])a.box(["#c6bac6","#b3a7b8","#bcb0bf"][lt()*3|0],1.1,.08,.98,p,-.034+It(0,.008),28-m*1.04);{let m=e.sole;e.sole=(p,v)=>m(p,v)+(Math.abs(p)<1.72&&v<28.5&&v>-38?.01:0)}let h=(m,p)=>{for(let v of[-1,1])a.cyl("#e0523f",.22*p,.18*p,4.6*p,v*2.35*p,2.3*p,m,{rz:v*.035},12).cyl("#3a3040",.28*p,.26*p,.5*p,v*2.42*p,.2*p,m,{},12),e.solid.push([v*2.4*p,m,.3*p]);a.box("#e0523f",5.6*p,.28*p,.26*p,0,3.72*p,m).box("#e0523f",6.5*p,.3*p,.36*p,0,4.62*p,m).box("#352a3c",7*p,.16*p,.5*p,0,4.85*p,m).box("#352a3c",.5*p,.72*p,.12*p,0,4.17*p,m)};h(6,1),h(-9,1),h(-24,1.05);for(let m=0;m<8;m++)for(let p of[-1,1]){let v=p*2.75,_=14-m*5.4;Math.abs(_+24)<1||(m%2?(a.cyl("#9b90a4",.3,.22,.25,v,.1,_,{},6).cyl("#a89db0",.13,.11,.8,v,.6,_,{},8).cyl("#9b90a4",.16,.3,.14,v,1.05,_,{},6).cyl("#9b90a4",.42,.06,.28,v,1.6,_,{},6).ball("#a89db0",.07,v,1.78,_,{},1),c.box("#ffd28a",.3,.32,.3,v,1.29,_),e.solid.push([v,_,.32])):(a.cyl("#4a3a48",.05,.04,2.6,v,1.3,_,{},6).box("#4a3a48",.7,.05,.05,v-p*.3,2.55,_),c.ball("#ff9a7a",.26,v-p*.55,2.12,_,{sy:1.25},2),a.cyl("#352a3c",.13,.13,.06,v-p*.55,2.45,_,{},10).cyl("#352a3c",.13,.13,.06,v-p*.55,1.79,_,{},10),e.solid.push([v,_,.12])))}{a.box("#a99db0",11,.7,9,0,.3,-36).box("#b8acbd",4,.35,1.2,0,.15,-36+4.9).box("#f4e6da",7.4,3,5.2,0,2.1,-36-.4);for(let p of[-3.6,-1.6,1.6,3.6])a.cyl("#d8503f",.17,.16,3.1,p,2.1,-36+2.9,{},10);a.box("#c9443a",8.2,.3,.3,0,3.6,-36+2.9);for(let p of[-1,1])for(let v=0;v<7;v++)a.box(v%2?"#4b4668":"#534e72",10.6-v*.28,.16,1,0,3.85+v*.36+(v>4?.1*(v-4):0),-36-.2+p*(4-v*.62),{rx:p*(.5+v*.04)});a.box("#3b3558",9,.36,.6,0,6.45,-36-.2),c.box("#ffc986",2.6,1.9,.08,0,1.75,-36+2.24);for(let p of[-.85,0,.85])a.box("#8a4a40",.07,1.95,.1,p,1.75,-36+2.26);for(let p of[-2.5,2.5])c.ball("#ffab7d",.34,p,2.85,-36+3.2,{sy:1.25},2);a.cyl("#d9b26a",.13,.13,1.6,0,2.7,-36+3.1,{},8),e.solid.push([-3.7,-36,5],[3.7,-36,5],[0,-36,5])}e.group.add(a.mesh(Fn()));let u=new ht(es(c.g),new Xt({vertexColors:!0}));e.group.add(u);let f=new pt,d=[];for(let m=0;m<8;m++)for(let p of[-1,1]){let v=14-m*5.4;Math.abs(v+24)<1||d.push(m%2?p*2.75:p*2.2,m%2?1.3:2.12,v)}f.setAttribute("position",new ot(d,3));let g=document.createElement("canvas");g.width=g.height=64;{let m=g.getContext("2d"),p=m.createRadialGradient(32,32,0,32,32,32);p.addColorStop(0,"rgba(255,190,130,.75)"),p.addColorStop(.35,"rgba(255,150,110,.24)"),p.addColorStop(1,"rgba(255,130,110,0)"),m.fillStyle=p,m.fillRect(0,0,64,64)}let x=new Ki({map:new ws(g),size:3.2,transparent:!0,depthWrite:!1,blending:Ji,fog:!1});return e.group.add(new ei(f,x)),e.tick.push(m=>{x.opacity=.85+.1*Math.sin(m*2.3)+.05*Math.sin(m*7.1)}),zo(e,{n:r.fx,size:.055,color:"#ffc3d6",color2:"#ffeaf1",fall:.42,wind:.35,shape:"petal",box:12}),zo(e,{n:r.fx*.12|0,size:.085,color:"#d8ff9a",color2:"#fff3a0",fall:0,wind:.08,shape:"fire",glow:!0,box:10}),e}function Uv(r){ss=53;let e=Ho("snow","\u96EA\u539F\u3068\u30AA\u30FC\u30ED\u30E9",{icon:"\u2744\uFE0F",hint:"\u8DB3\u3042\u3068\u3092\u3064\u3051\u3066\u6B69\u3051\u307E\u3059\u3002\u5C0F\u5C4B\u3068\u305F\u304D\u706B\u304C\u3042\u308A\u307E\u3059",sunDir:new D(.35,.6,.55),fog:["#8fa3d6",26,130],bound:74,night:.8,wind:[.9,0,-.3],step:"snow",spawn:[0,6,0],hexpr:"(0.9*sin(x*0.06+0.6)*cos(z*0.052)+0.45*sin(x*0.13+z*0.09)+0.10*sin(x*0.4)*cos(z*0.37))*sm(4.0,24.0,len(x,z))+sm(62.0,120.0,len(x,z))*(16.0+9.0*sin(x*0.07)*cos(z*0.06))",char:{sun:"#f6f3ff",amb:"#c4ccf2",rim:.42,rimCol:"#b9f2e6"}});Vo(e,"#dfe6ff",1.9,"#a9b6ec","#a79fd0",1.7),ko(e,{kind:"NIGHT",top:"#0f1a45",mid:"#2c3f85",low:"#8ea0d8"}),e.group.children.at(-1).material.defines.AURORA=1,pl(e,{colors:["#eef2ff","#dfe7fb","#cfdaf5"]});let t=a=>{let c=new en;c.cyl("#6b5660",.16,.1,a*.4,0,a*.18,0,{},7);for(let l=0;l<6;l++){let h=a*.3*(1-l*.145),u=a*(.24+l*.125);c.add(new ti(h,a*.25,11,1),"#47698a",0,u,0,{ry:l,top:"#7fa3b4"}).add(new ti(h*.82,a*.17,11,1),"#e3ebff",0,u+a*.052,0,{ry:l,top:"#ffffff"})}return es(c.g)},n=[];for(let a=0;a<150;a++){let c=lt()*6.283,l=It(13,90),h=Math.cos(c)*l,u=Math.sin(c)*l;Math.hypot(h+9,u+9)>6&&n.push([h,u,It(.8,1.7)])}[3.6,4.6].forEach((a,c)=>{let l=n.filter((f,d)=>d%2===c),h=new Wn(t(a),Fn(),l.length),u=new ve;l.forEach(([f,d,g],x)=>{h.setMatrixAt(x,u.compose(new D(f,e.height(f,d)-.1,d),new st().setFromAxisAngle(new D(0,1,0),lt()*6),new D(g,g,g))),e.solid.push([f,d,.55*g])}),h.castShadow=!0,h.frustumCulled=!1,e.group.add(h)});let i=new en,s=new en,o=e.height;{let l=o(-9,-9),h={ry:.5},u=(f,d)=>[-9+f*Math.cos(.5)+d*Math.sin(.5),-9-f*Math.sin(.5)+d*Math.cos(.5)];for(let f=0;f<8;f++)i.box(f%2?"#9c6f58":"#a97a60",5,.33,4,-9,l+.1+f*.31,-9,h);for(let f of[-1,1]){let[d,g]=u(0,f*1.25);i.box("#f8faff",5.9,.34,3.05,d,l+3.12,g,{ry:.5,rx:f*.62})}for(let f of[-1,1]){let[d,g]=u(f*2.45,0);i.add(new Ts(1.95,1.95,.1,3),"#a97a60",d,l+2.75,g,{ry:.5,rz:on/2,sx:.75})}{let[f,d]=u(1.4,-.9);i.box("#8d8aa0",.55,1.6,.55,f,l+3.8,d,h).box("#fff",.66,.16,.66,f,l+4.65,d,h)}{let[f,d]=u(-.9,2.04);i.box("#7a4a42",.95,1.75,.1,f,l+1.05,d,h)}{let[f,d]=u(1.05,2.05);s.box("#ffd58c",1.15,.85,.06,f,l+1.45,d,h),i.box("#7a4a42",.06,.9,.1,f,l+1.45,d,h).box("#7a4a42",1.2,.06,.1,f,l+1.45,d,h)}e.solid.push([-9,-9,2.7]);for(let f of[-1.5,1.5])e.solid.push([...u(f,0),2.2])}{let l=o(3.4,-1.2);i.ball("#ffffff",.52,3.4,l+.42,-1.2).ball("#ffffff",.38,3.4,l+1.12,-1.2).ball("#ffffff",.27,3.4,l+1.62,-1.2).add(new ti(.045,.28,7),"#ff9a4d",3.4,l+1.62,-1.2+.36,{rx:on/2}).cyl("#d9606c",.3,.3,.13,3.4,l+1.38,-1.2,{},14).box("#d9606c",.13,.42,.07,3.4+.14,l+1.16,-1.2+.33,{rz:.1}).cyl("#3b3450",.3,.3,.04,3.4,l+1.83,-1.2,{},14).cyl("#3b3450",.19,.18,.3,3.4,l+1.98,-1.2,{},14);for(let h of[-.1,.1])i.ball("#3b3450",.035,3.4+h,l+1.7,-1.2+.245,{},1);for(let h of[-1,1])i.cyl("#6b5660",.025,.015,.75,3.4+h*.62,l+1.28,-1.2,{rz:-h*1},5);e.solid.push([3.4,-1.2,.55])}{let l=o(-2.6,-3.6);for(let d=0;d<9;d++)i.ball("#8d8aa0",.15,-2.6+Math.cos(d*.7)*.52,l+.06,-3.6+Math.sin(d*.7)*.52,{},1);for(let d=0;d<4;d++)i.cyl("#7a5546",.07,.07,.85,-2.6,l+.16,-3.6,{ry:d*.8,rx:1.3},6);e.solid.push([-2.6,-3.6,.65]);let h=new en;h.add(new ti(.26,.85,9),"#ff7a45",0,.42,0,{top:"#ffd36b"}).add(new ti(.15,.55,8),"#ffe28a",0,.32,0,{top:"#fffbe0"});let u=new ht(es(h.g),new Xt({vertexColors:!0}));u.position.set(-2.6,l+.12,-3.6),e.group.add(u);let f=new Is("#ff9a5a",14,9,1.8);f.position.set(-2.6,l+.9,-3.6),e.group.add(f),e.tick.push(d=>{u.scale.set(1+.1*Math.sin(d*9),1+.18*Math.sin(d*7.3)+.08*Math.sin(d*17),1+.1*Math.cos(d*8)),u.rotation.y=d*2,f.intensity=14+3*Math.sin(d*9.7)+2*Math.sin(d*23)}),i.cyl("#8a6555",.2,.2,1.5,-2.6-1.4,l+.2,-3.6+.5,{rx:on/2,ry:.3},9),e.solid.push([-2.6-1.4,-3.6+.5,.5])}return e.group.add(i.mesh(Fn({side:Ct}))),e.group.add(new ht(es(s.g),new Xt({vertexColors:!0}))),zo(e,{n:r.fx*1.4|0,size:.034,color:"#ffffff",color2:"#e3ecff",fall:.55,wind:.45,box:12}),e}function Nv(){ss=71;let r=Ho("studio","\u30B9\u30BF\u30B8\u30AA",{icon:"\u{1F380}",hint:"\u660E\u308B\u3044\u90E8\u5C4B\u3067\u3058\u3063\u304F\u308A\u898B\u3089\u308C\u307E\u3059",sunDir:new D(.35,.7,.6),fog:["#fdeef2",14,40],bound:9,wind:[0,0,0],hexpr:"0.0*x*z",char:{sun:"#fffdfb",amb:"#fff6fb",rim:0,rimCol:"#fff"}});Vo(r,"#fff8f2",2,"#ffffff","#ffe9ef",2);let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d");t.fillStyle="#fdf1f4",t.fillRect(0,0,512,512),t.fillStyle="#fbe0e8";for(let s=0;s<8;s++)for(let o=0;o<8;o++)(s+o)%2&&t.fillRect(s*64,o*64,64,64);let n=new ws(e);n.colorSpace=Tt,n.wrapS=n.wrapT=ln,n.repeat.set(10,10),n.anisotropy=8;let i=new ht(new Si(20,64).rotateX(-on/2),new Sr({map:n}));return i.receiveShadow=!0,r.group.add(i),ko(r,{kind:"PLAIN",top:"#f9cfdb",mid:"#fde6ec",low:"#fdeef2"}),r}var ml=[{id:"field",label:"\u6625\u306E\u8349\u539F",icon:"\u{1F33C}",make:Pv},{id:"beach",label:"\u590F\u306E\u6D77\u8FBA",icon:"\u{1F3D6}\uFE0F",make:Lv},{id:"night",label:"\u591C\u685C\u306E\u795E\u793E",icon:"\u{1F338}",make:Dv},{id:"snow",label:"\u96EA\u539F\u3068\u30AA\u30FC\u30ED\u30E9",icon:"\u2744\uFE0F",make:Uv},{id:"studio",label:"\u30B9\u30BF\u30B8\u30AA",icon:"\u{1F380}",make:Nv}];var Fv="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Ov=`
varying vec2 vUv; uniform sampler2D tex; uniform vec2 dir; uniform float pick;
void main() {
  vec3 c = vec3(0.0); float s = 0.0;
  for (int i = -4; i <= 4; i++) {
    float w = exp(-float(i * i) / 7.0); vec3 t = min(texture2D(tex, vUv + dir * float(i) * 1.35).rgb, vec3(1.6));
    if (pick > 0.5) t *= mix(0.40, 1.0, smoothstep(0.35, 0.95, max(t.r, max(t.g, t.b))));
    c += t * w; s += w;
  }
  gl_FragColor = vec4(c / s, 1.0);
}`,Bv=`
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
}`,gl=class{constructor(e){this.r=e,this.quad=new ht(new bn(2,2)),this.quad.frustumCulled=!1,this.scene=new bs,this.scene.add(this.quad),this.cam=new Ms;let t={type:Yn,depthBuffer:!1};this.main=new hn(4,4,{type:Yn,samples:4}),this.a=new hn(4,4,t),this.b=new hn(4,4,t);let n=(i,s)=>new St({vertexShader:Fv,fragmentShader:i,uniforms:s,depthTest:!1,depthWrite:!1});this.blur=n(Ov,{tex:{value:null},dir:{value:new ze},pick:{value:1}}),this.final=n(Bv,{tex:{value:this.main.texture},soft:{value:this.b.texture},uShojo:{value:1},uNight:{value:0},uTime:{value:0},res:{value:new ze}}),this.enabled=!0}resize(e,t){this.main.setSize(e,t);let n=Math.max(e,t)>1400?5:4;this.a.setSize(Math.max(4,e/n|0),Math.max(4,t/n|0)),this.b.setSize(this.a.width,this.a.height),this.final.uniforms.res.value.set(e,t)}pass(e,t){this.quad.material=e,this.r.setRenderTarget(t),this.r.render(this.scene,this.cam)}render(e,t,n,i){if(!this.enabled||n<.01){this.r.setRenderTarget(null),this.r.render(e,t);return}this.r.setRenderTarget(this.main),this.r.render(e,t);let s=this.blur.uniforms,o=this.a,a=this.b,c=this.r.shadowMap.autoUpdate;this.r.shadowMap.autoUpdate=!1,s.pick.value=1,s.tex.value=this.main.texture,s.dir.value.set(1/o.width,0),this.pass(this.blur,o),s.pick.value=0,s.tex.value=o.texture,s.dir.value.set(0,1/o.height),this.pass(this.blur,a),s.tex.value=a.texture,s.dir.value.set(1.9/o.width,0),this.pass(this.blur,o),s.tex.value=o.texture,s.dir.value.set(0,1.9/o.height),this.pass(this.blur,a),this.final.uniforms.uShojo.value=n,this.final.uniforms.uNight.value=i,this.pass(this.final,null),this.r.shadowMap.autoUpdate=c}},xl=class{constructor(e=46){let t=new pt,n=new Float32Array(e*3),i=new Float32Array(e*4);for(let s=0;s<e;s++){let o=Math.random()*6.283,a=.55+Math.random()**.7*2.3;n.set([Math.cos(o)*a,.15+Math.random()*2.1,Math.sin(o)*a],s*3),i.set([Math.random(),s%3===0?1:0,.5+Math.random(),Math.random()],s*4)}t.setAttribute("position",new Fe(n,3)),t.setAttribute("seed",new Fe(i,4)),this.mat=new St({transparent:!0,depthWrite:!1,blending:Ji,uniforms:{uT:{value:0},uK:{value:1},uPx:{value:1}},vertexShader:`attribute vec4 seed; uniform float uT, uPx; varying vec4 vS; varying float vA;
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
}`)}),this.obj=new ei(t,this.mat),this.obj.frustumCulled=!1,this.obj.renderOrder=5}update(e,t,n){let i=this.mat.uniforms;i.uT.value=e,i.uK.value=t,i.uPx.value=n,this.obj.visible=t>.02}};var Xe=r=>document.querySelector(r),Ni=(r,e,t)=>{let n=document.createElement(r);return e&&(n.className=e),t!==void 0&&(n.innerHTML=t),n},Xr=xt.clamp,Xo=xt.damp,qu=xt.smoothstep,os=new URLSearchParams(location.search),Yu=matchMedia("(pointer: coarse)").matches||os.has("touch"),Ku=matchMedia("(prefers-reduced-motion: reduce)").matches;Yu&&document.body.classList.add("touch");var jo={low:{grass:7e3,fx:130,dpr:1,shadow:0,label:"\u304B\u308B\u3044"},mid:{grass:2e4,fx:240,dpr:1.6,shadow:1024,range:7,label:"\u3075\u3064\u3046"},high:{grass:62e3,fx:420,dpr:2,min:1.5,shadow:2048,range:13,label:"\u304D\u308C\u3044"}},an={get(r,e){try{return JSON.parse(localStorage.getItem("akane."+r))??e}catch{return e}},set(r,e){try{localStorage.setItem("akane."+r,JSON.stringify(e))}catch{}}},At={tier:os.get("q")||an.get("tier",Yu?"mid":"high"),shojo:+(os.get("shojo")??an.get("shojo",.85)),line:an.get("line",1),sparkle:an.get("sparkle",!Ku),look:an.get("look",!0)};jo[At.tier]||(At.tier="mid");var tn;try{tn=new Wc({canvas:Xe("#view"),antialias:!0,powerPreference:"high-performance"})}catch{tn=null}if(!tn)throw document.body.classList.add("nogl"),Xe("#boot").remove(),new Error("WebGL \u3092\u4F7F\u3048\u306A\u3044\u74B0\u5883\u306E\u305F\u3081\u3001\u9759\u6B62\u753B\u3092\u8868\u793A\u3057\u3066\u3044\u307E\u3059");tn.shadowMap.type=qa;tn.setClearColor("#fdeef2");var On=new bs,Pt=new Dt(42,1,.05,600),qp=new gl(tn),Wu=new xl(Yu?30:46),Vt=new Ls("#fff",2),vl=new Mo("#fff","#fff",1.6);On.add(Vt,Vt.target,vl,Wu.obj);var qo=new ht(new bn(1.15,1.15).rotateX(-Math.PI/2),new St({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,uniforms:{k:{value:1}},vertexShader:"varying vec2 v; void main() { v = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec2 v; uniform float k; void main() { gl_FragColor = vec4(.22, .10, .20, .38 * k * pow(max(0.0, 1.0 - length(v)), 1.4)); }"}));qo.renderOrder=2;On.add(qo);var Ee=null,de=null,Ml=!1,El=1,ee={pos:new D,vel:new D,yaw:0,vy:0,air:!1,landT:0},rs=new Zc,ku={rest:new D},Ge={yaw:0,pitch:.1,dist:3.4,tDist:3.4,tYaw:0,tPitch:.1,h:1.1,free:!1},Zu=90,Ys=new Wn(new Si(.06,12).rotateX(-Math.PI/2).scale(.82,1,2),new Xt({transparent:!0,opacity:.26,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),Zu);Ys.frustumCulled=!1;On.add(Ys);var zv=0,Hu=0;function kv(){let r=new ve().makeScale(0,0,0);for(let e=0;e<Zu;e++)Ys.setMatrixAt(e,r);Ys.instanceMatrix.needsUpdate=!0}function Hv(){let r=Math.floor(de.phase*2);if(r===Hu||Ee.step==="none"||ee.air||de.speed<.3){Hu=r;return}Hu=r;let e=r?1:-1,t=ee.pos.x+Math.cos(ee.yaw)*.075*e,n=ee.pos.z-Math.sin(ee.yaw)*.075*e,i=Ee.height(t,n);if(Ee.id==="beach"&&i<.06)return;let s=.12,o=new D(Ee.height(t-s,n)-Ee.height(t+s,n),2*s,Ee.height(t,n-s)-Ee.height(t,n+s)).normalize(),a=new st().setFromUnitVectors(new D(0,1,0),o).multiply(new st().setFromAxisAngle(new D(0,1,0),ee.yaw));Ys.setMatrixAt(zv++%Zu,new ve().compose(new D(t,i+.012,n),a,new D(1,1,1))),Ys.instanceMatrix.needsUpdate=!0}function Vv(r){On.remove(r.group),r.group.traverse(e=>{e.geometry?.dispose();for(let t of[].concat(e.material||[]))t.map?.dispose(),t.dispose();e.dispose?.()})}async function qr(r,e){if(Ml)return;Ml=!0;let t=ml.find(i=>i.id===r)||ml[0];e||(Xe("#fade").classList.add("on"),await Gv(380)),Ee&&Vv(Ee);let n=jo[At.tier];Ee=t.make({grass:n.grass,fx:Ku?n.fx*.3|0:n.fx}),On.add(Ee.group),On.fog=new po(Ee.fog[0],Ee.fog[1],Ee.fog[2]),tn.setClearColor(Ee.fog[0]),Vt.color.set(Ee.light.sunCol),Vt.intensity=Ee.light.sunI,vl.color.set(Ee.light.skyCol),vl.groundColor.set(Ee.light.gndCol),vl.intensity=Ee.light.hemiI,Nn.uSun.value.set(Ee.char.sun),Nn.uAmb.value.set(Ee.char.amb),Nn.uRimCol.value.set(Ee.char.rimCol),Nn.uRimAdd.value=Ee.char.rim,Ys.material.color.set(Ee.step==="snow"?"#7f92cf":"#a9845a"),kv(),ee.pos.set(Ee.spawn[0],0,Ee.spawn[1]),ee.pos.y=Ee.height(ee.pos.x,ee.pos.z),ee.yaw=Ee.spawn[2],ee.vel.set(0,0,0),ee.vy=0,ee.air=!1,ee.prep=0,Ge.yaw=Ge.tYaw=ee.yaw+(r==="studio"?0:.32),Ge.tPitch=Ge.pitch=.08,Ge.tDist=Ge.dist=innerWidth<innerHeight?3.9:3.3,Ge.h=1.05,de&&(de.ground=Ee,de.lookSnap=!0,ef(),de.springs.wind.set(...Ee.wind),de.reset()),document.body.dataset.map=Ee.id,Xe("#mapname").innerHTML=`<b>${t.icon}</b>${t.label}`,document.querySelectorAll(".map").forEach(i=>i.setAttribute("aria-pressed",i.dataset.id===Ee.id)),an.set("map",Ee.id),qv(),Xe("#say").classList.remove("on"),Ml=!1,Xe("#fade").classList.remove("on"),Zp(Ee.hint),clearTimeout(qr.t),qr.t=setTimeout(()=>$u(Wv[Ee.id],4.2),3300)}var Gv=r=>new Promise(e=>setTimeout(e,r)),Wv={field:"\u98A8\u3001\u6C17\u6301\u3061\u3044\u3044\u306D\u3002\n\u5C11\u3057\u3060\u3051\u3001\u3053\u3053\u306B\u3044\u3088\u3046\u3002",beach:"\u6D77\u306D\u3002\u305A\u3044\u3076\u3093\u5802\u3005\u3068\n\u6C34\u304C\u7F6E\u3044\u3066\u3042\u308B\u3002",night:"\u685C\u3063\u3066\u3001\u591C\u306E\u307B\u3046\u304C\n\u9759\u304B\u306B\u898B\u3048\u308B\u306D\u3002",snow:"\u7A7A\u304C\u5149\u3063\u3066\u308B\u3002\n\u2026\u2026\u5BD2\u3044\u3053\u3068\u4EE5\u5916\u306F\u5B8C\u74A7\u3002",studio:"\u4F55\u3082\u306A\u3044\u90E8\u5C4B\u3063\u3066\u3001\u597D\u304D\u3002\n\u8003\u3048\u4E8B\u304C\u6563\u3089\u304B\u3089\u306A\u3044\u3002"},Xv={field:["\u3042\u306E\u98A8\u8ECA\u3001\u4F11\u61A9\u3068\u304B\n\u53D6\u308B\u306E\u304B\u306A\u3002","\u96F2\u3092\u898B\u3066\u305F\u3002\n\u7279\u306B\u7528\u4E8B\u306F\u306A\u3044\u3051\u3069\u3002","\u8349\u306E\u5302\u3044\u3001\u5ACC\u3044\u3058\u3083\u306A\u3044\u3002","\u6C17\u7403\u306B\u4E57\u308B\u306A\u3089\u3001\n\u304A\u306B\u304E\u308A\u306F\u4E8C\u3064\u6301\u3063\u3066\u3044\u304F\u3002","\u4ECA\u3001\u98A8\u3068\u540C\u3058\u65B9\u5411\u3092\n\u5411\u3044\u3066\u308B\u3002\u305F\u3076\u3093\u3002","\u5C11\u3057\u6B69\u3053\u3046\u304B\u3002\n\u76EE\u7684\u5730\u306F\u6B69\u304D\u306A\u304C\u3089\u6C7A\u3081\u308B\u3002","\u8349\u306E\u4E0A\u3067\u5BDD\u305F\u3089\u3001\n\u8349\u304B\u3089\u3069\u3046\u601D\u308F\u308C\u308B\u304B\u306A\u3002","\u2026\u2026\u9759\u304B\u3060\u306D\u3002\n\u3053\u3046\u3044\u3046\u6642\u9593\u3001\u597D\u304D\u3002"],beach:["\u6CE2\u3063\u3066\u3001\u5F8B\u5100\u306D\u3002\n\u4F55\u5EA6\u3067\u3082\u6765\u308B\u3002","\u8C9D\u6BBB\u3092\u62FE\u304A\u3046\u304B\u306A\u3002\n\u4F7F\u3044\u9053\u306F\u5F8C\u3067\u8003\u3048\u308B\u3002","\u6F6E\u98A8\u3067\u9AEA\u304C\u5909\u306A\u65B9\u5411\u306B\u2026\u2026\n\u307E\u3042\u3001\u3044\u3044\u304B\u3002","\u3042\u306E\u706F\u53F0\u3001\u591C\u52E4\u304C\n\u591A\u305D\u3046\u3060\u306D\u3002","\u7802\u306B\u8DB3\u3092\u57CB\u3081\u308B\u3068\u3001\n\u5730\u9762\u306B\u63A1\u7528\u3055\u308C\u305F\u6C17\u304C\u3059\u308B\u3002","\u6D77\u306E\u5411\u3053\u3046\u3001\n\u3061\u3087\u3063\u3068\u6C17\u306B\u306A\u308B\u306D\u3002","\u6CE2\u306E\u97F3\u3001\u305A\u3063\u3068\u805E\u3044\u3066\u3082\n\u98FD\u304D\u306A\u3044\u304B\u3082\u3002","\u6CF3\u3050\u306E\u306F\u5F8C\u3067\u3002\n\u4ECA\u306F\u6D77\u3092\u773A\u3081\u308B\u4FC2\u3002"],night:["\u685C\u306E\u82B1\u3073\u3089\u3001\n\u4E00\u679A\u3060\u3051\u6301\u3063\u3066\u5E30\u308D\u3046\u304B\u306A\u3002","\u304A\u53C2\u308A\u3057\u305F\u3089\u3001\n\u795E\u69D8\u306B\u3082\u4F11\u3093\u3067\u307B\u3057\u3044\u3002","\u3042\u306E\u5149\u3001\u307B\u305F\u308B\u304B\u306A\u3002\n\u79C1\u3088\u308A\u5149\u308A\u65B9\u304C\u4E0A\u624B\u306D\u3002","\u4F55\u304B\u8A00\u304A\u3046\u3068\u3057\u305F\u3051\u3069\u3001\n\u591C\u306B\u4F3C\u5408\u308F\u306A\u3044\u304B\u3089\u3084\u3081\u305F\u3002","\u591C\u685C\u306B\u6328\u62F6\u3057\u3066\u304A\u3044\u305F\u3002\n\u8FD4\u4E8B\u306F\u306A\u304B\u3063\u305F\u3002","\u5C11\u3057\u3086\u3063\u304F\u308A\u6B69\u3053\u3046\u3002\n\u6025\u3050\u306B\u306F\u3001\u60DC\u3057\u3044\u591C\u3060\u3057\u3002","\u9858\u3044\u4E8B\u306F\u5185\u7DD2\u3002\n\u307E\u3060\u6587\u7AE0\u306B\u3057\u3066\u306A\u3044\u304B\u3089\u3002","\u82B1\u3073\u3089\u3001\u9AEA\u306B\u3064\u3044\u3066\u308B\uFF1F\n\u2026\u2026\u4E00\u679A\u306A\u3089\u8A31\u3059\u3002"],snow:["\u5BD2\u3044\u3002\u4EE5\u4E0A\u3002\n\u2026\u2026\u305F\u304D\u706B\u3001\u884C\u3053\u3046\u304B\u3002","\u96EA\u3060\u308B\u307E\u3001\u7121\u53E3\u3060\u306D\u3002\n\u8A71\u304C\u5408\u3044\u305D\u3046\u3002","\u8DB3\u3042\u3068\u304C\u5897\u3048\u3066\u308B\u3002\n\u79C1\u306E\u5206\u8EAB\u3001\u5E73\u305F\u3044\u306A\u3002","\u96EA\u306E\u97F3\u3063\u3066\u3001\n\u6B69\u3044\u3066\u308B\u6642\u3060\u3051\u805E\u3053\u3048\u308B\u306D\u3002","\u3042\u3063\u305F\u304B\u3044\u98F2\u307F\u7269\u304C\u6B32\u3057\u3044\u3002\n\u6E6F\u6C17\u3082\u8FBC\u307F\u3067\u3002","\u30AA\u30FC\u30ED\u30E9\u3001\u7DBA\u9E97\u3060\u306D\u3002\n\u3061\u3087\u3063\u3068\u53CD\u5247\u3002","\u96EA\u306B\u540D\u524D\u3092\u66F8\u304F\u306E\u3001\n\u306A\u3093\u3068\u306A\u304F\u6C17\u304C\u5F15\u3051\u308B\u3002","\u3082\u3046\u5C11\u3057\u898B\u3066\u3044\u305F\u3044\u3002\n\u9F3B\u304C\u51B7\u305F\u3044\u3051\u3069\u3002"],studio:["\u7279\u306B\u4F55\u3082\u3057\u3066\u306A\u3044\u3088\u3002\n\u4F55\u3082\u3057\u306A\u3044\u306E\u306B\u96C6\u4E2D\u3057\u3066\u308B\u3002","\u3053\u306E\u30A4\u30E4\u30EA\u30F3\u30B0\u3001\u597D\u304D\u3002\n\u5C0F\u3055\u3044\u306E\u306B\u5B58\u5728\u611F\u304C\u3042\u308B\u3002","\u4F55\u304B\u7528\uFF1F\n\u2026\u2026\u7528\u304C\u306A\u304F\u3066\u3082\u3044\u3044\u3051\u3069\u3002","\u3044\u3044\u89D2\u5EA6\u3092\u63A2\u3057\u3066\u308B\u306E\uFF1F\n\u79C1\u3082\u63A2\u3057\u3066\u308B\u3002","\u4ECA\u65E5\u306F\u96C6\u4E2D\u529B\u304C\n\u56DB\u89D2\u3044\u3002\u4E38\u304F\u306A\u3044\u3002","\u5E8A\u306B\u70B9\u304C\u3042\u3063\u305F\u3089\u3001\n\u305F\u3076\u3093\u8E0F\u307F\u306B\u884C\u304F\u3002","\u3058\u3063\u3068\u3057\u3066\u308B\u3068\u3001\n\u305F\u307E\u306B\u81EA\u5206\u304C\u5BB6\u5177\u306B\u601D\u3048\u308B\u3002","\u6B21\u306F\u3069\u3053\u3078\u884C\u3053\u3046\u304B\u3002\n\u4ECA\u306F\u307E\u3060\u6C7A\u3081\u306A\u304F\u3066\u3044\u3044\u306D\u3002"]};function qv(){let r=jo[At.tier];if(tn.shadowMap.enabled=!!r.shadow,Vt.castShadow=!!r.shadow,r.shadow){let e=r.range,t=Vt.shadow.camera;t.left=t.bottom=-e,t.right=t.top=e,t.near=1,t.far=60,t.updateProjectionMatrix(),Vt.shadow.mapSize.x!==r.shadow&&(Vt.shadow.mapSize.set(r.shadow,r.shadow),Vt.shadow.map?.dispose(),Vt.shadow.map=null),Vt.shadow.bias=-6e-4,Vt.shadow.normalBias=.02,Vt.shadow.radius=3}On.traverse(e=>{for(let t of[].concat(e.material||[]))t.needsUpdate=!0}),Ju()}function Ju(){let r=innerWidth,e=innerHeight,t=jo[At.tier],n=Math.min(Math.max(devicePixelRatio||1,t.min||1),t.dpr)*El;tn.setPixelRatio(n),tn.setSize(r,e,!1),Pt.aspect=r/e,Pt.fov=r<e?52:40,Pt.updateProjectionMatrix(),qp.resize(Math.floor(r*n),Math.floor(e*n)),Nn.uDpr.value=n,Nn.uPix.value=2*Math.tan(Pt.fov*Math.PI/360)/(e*n)}addEventListener("resize",Ju);var hi={},Cn={x:0,y:0,id:null},Yo=!1,Gr=!1,wl={KeyW:"u",ArrowUp:"u",KeyS:"d",ArrowDown:"d",KeyA:"l",ArrowLeft:"l",KeyD:"r",ArrowRight:"r",ShiftLeft:"run",ShiftRight:"run"};addEventListener("keydown",r=>{if(!(r.target.closest("input, textarea, select")||r.metaKey||r.ctrlKey)){if(wl[r.code]){hi[wl[r.code]]=1,r.code.startsWith("Arrow")&&r.preventDefault();return}r.repeat||(r.code==="Space"&&!r.target.closest("button")?(Gr=!0,r.preventDefault()):/^Digit[1-7]$/.test(r.code)?ju(dl[+r.code[5]-1].id):r.code==="KeyE"?Hp(1):r.code==="KeyQ"?Hp(-1):r.code==="KeyM"?qs("maps"):r.code==="KeyC"?qs("wear"):r.code==="KeyT"?$o():r.code==="KeyH"?document.body.classList.toggle("hideui"):r.code==="Escape"&&qs(null))}});addEventListener("keyup",r=>{wl[r.code]&&(hi[wl[r.code]]=0)});addEventListener("blur",()=>{for(let r in hi)hi[r]=0});var Zo=Xe("#stick"),Yp=Xe("#nub");Zo.addEventListener("pointerdown",r=>{Cn.id=r.pointerId,Zo.setPointerCapture(r.pointerId),Kp(r)});Zo.addEventListener("pointermove",r=>{r.pointerId===Cn.id&&Kp(r)});for(let r of["pointerup","pointercancel"])Zo.addEventListener(r,e=>{e.pointerId===Cn.id&&(Cn.id=null,Cn.x=Cn.y=0,Yp.style.transform="")});function Kp(r){let e=Zo.getBoundingClientRect(),t=e.width/2,n=(r.clientX-e.left-t)/t,i=(r.clientY-e.top-t)/t,s=Math.hypot(n,i);s>1&&(n/=s,i/=s),Cn.x=n,Cn.y=i,Yp.style.transform=`translate(${n*t*.62}px, ${i*t*.62}px)`}var Jo=Xe("#view"),Fi=new Map,Ko=0,Wr=null;Jo.addEventListener("pointerdown",r=>{if(Fi.set(r.pointerId,[r.clientX,r.clientY]),Jo.setPointerCapture(r.pointerId),Wr={x:r.clientX,y:r.clientY,t:performance.now()},Fi.size===2){let[e,t]=[...Fi.values()];Ko=Math.hypot(e[0]-t[0],e[1]-t[1]),Wr=null}qs(null)});Jo.addEventListener("pointermove",r=>{let e=Fi.get(r.pointerId);if(!e)return;let t=r.clientX-e[0],n=r.clientY-e[1];if(Fi.set(r.pointerId,[r.clientX,r.clientY]),Fi.size===2){let[i,s]=[...Fi.values()],o=Math.hypot(i[0]-s[0],i[1]-s[1]);Ko&&(Ge.tDist=Xr(Ge.tDist*Ko/o,.55,11)),Ko=o;return}Ge.tYaw-=t*.0062,Ge.tPitch=Xr(Ge.tPitch+n*.005,-.42,1.25)});for(let r of["pointerup","pointercancel"])Jo.addEventListener(r,e=>{Fi.delete(e.pointerId),Ko=0,r==="pointerup"&&Wr&&performance.now()-Wr.t<260&&Math.hypot(e.clientX-Wr.x,e.clientY-Wr.y)<8&&Yv(e.clientX,e.clientY)});Jo.addEventListener("wheel",r=>{r.preventDefault(),Ge.tDist=Xr(Ge.tDist*Math.exp(r.deltaY*.0011),.55,11)},{passive:!1});function Yv(r,e){if(!de)return;let t=ee.pos.clone();t.y+=.85;let n=t.distanceTo(Pt.position);t.project(Pt);let i=(t.x*.5+.5)*innerWidth,s=(-t.y*.5+.5)*innerHeight,o=innerHeight/(n*Math.tan(Pt.fov*Math.PI/360))*.5;Math.abs(r-i)<o*.32&&Math.abs(e-s)<o*.95&&$o()}var bl=0,kp=0;function $u(r,e=3){r&&(Xe("#say").textContent=r,bl=e,Xe("#say").classList.add("on"),de?.talk(Math.min(e-.6,r.length*.13)))}function $o(){let r=Xv[Ee.id];$u(r[kp++%r.length],3.4),!de.emote&&de.faceId==="normal"&&(de.tmpFace=["smile","joy","surprise","smile"][kp%4],de.applyGoal(),clearTimeout($o.t),$o.t=setTimeout(()=>{de.emote||(de.tmpFace=null,de.applyGoal())},3400))}function ju(r){!de||ee.air||ee.prep>0||(de.doEmote(r),Ks())}function Hp(r){let e=is.findIndex(t=>t.id===de.faceId);Qu(is[(e+r+is.length)%is.length].id)}var Kv={field:["sundress","sport","hoodie"],beach:["bikini","pareo","sundress"],night:["yukata","dress"],snow:["coat","knit"],studio:["office","cafe"]},Zv={casual:"\u3084\u3063\u3071\u308A\u3053\u308C\u306D\u3002\n\u8133\u304C\u7740\u66FF\u3048\u3092\u8A8D\u8B58\u3057\u306A\u3044\u3002",bikini:"\u968F\u5206\u3068\u8EAB\u8EFD\u306D\u3002\n\u30DD\u30B1\u30C3\u30C8\u304C\u604B\u3057\u3044\u3002",pareo:"\u98A8\u304C\u5439\u304F\u3068\u3001\u5E03\u304C\u5148\u306B\n\u51FA\u304B\u3051\u305D\u3046\u306B\u306A\u308B\u3002",sport:"\u8D70\u308C\u305D\u3046\u3002\n\u8D70\u308B\u304B\u306F\u5225\u306E\u8A71\u3002",hoodie:"\u3053\u306E\u8896\u3001\u843D\u3061\u7740\u304F\u3002\n\u624B\u306E\u500B\u5BA4\u307F\u305F\u3044\u3002",sundress:"\u3044\u3044\u306D\u3002\u56DE\u308A\u305F\u304F\u306A\u308B\u3002\n\u4E00\u5468\u3067\u5341\u5206\u3060\u3051\u3069\u3002",knit:"\u3042\u3063\u305F\u304B\u3044\u3002\n\u3057\u3070\u3089\u304F\u3053\u3053\u306B\u4F4F\u3080\u3002",coat:"\u9632\u5BD2\u3001\u5B8C\u4E86\u3002\n\u9F3B\u3060\u3051\u306F\u7BA1\u8F44\u5916\u3002",office:"\u4ED5\u4E8B\u304C\u3067\u304D\u305D\u3046\u306A\u670D\u306D\u3002\n\u670D\u3060\u3051\u5148\u306B\u51FA\u4E16\u3057\u305F\u3002",cafe:"\u3054\u6CE8\u6587\u306F\uFF1F\n\u2026\u2026\u30E1\u30CB\u30E5\u30FC\u3001\u6C7A\u3081\u3066\u306A\u3044\u3002",yukata:"\u6B69\u5E45\u304C\u5C0F\u3055\u304F\u306A\u308B\u306D\u3002\n\u6642\u9593\u3082\u3086\u3063\u304F\u308A\u3067\u3044\u3044\u3002",dress:"\u5C11\u3057\u7279\u5225\u306A\u611F\u3058\u3002\n\u4E88\u5B9A\u306F\u7279\u306B\u306A\u3044\u3051\u3069\u3002",pajama:"\u3082\u3046\u4ECA\u65E5\u306E\u7528\u4E8B\u306F\u7D42\u4E86\u3002\n\u4ECA\u3001\u670D\u304C\u305D\u3046\u8A00\u3063\u305F\u3002"},Vp=0;async function Tl(r,e,t){if(!de)return;let n=++Vp,i=document.querySelector(`.fit[data-id="${r}"]`);i?.classList.add("busy");try{if(!await de.wear.set(r,e??an.get("tint."+r,null)))return;an.set("wear",de.wear.id),de.wear.tint&&an.set("tint."+de.wear.id,de.wear.tint),ef(),/^(Sit|Seiza)$/.test(de.cur)&&de.cur!==de.sitting()&&de.play(de.sitting(),.5),t||$u(Zv[de.wear.id],3)}catch(s){console.error(s),n===Vp&&Zp("\u670D\u3092\u8AAD\u307F\u3053\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u901A\u4FE1\u74B0\u5883\u3092\u78BA\u8A8D\u3057\u3066\u3001\u3082\u3046\u4E00\u5EA6\u9078\u3093\u3067\u304F\u3060\u3055\u3044")}finally{i?.classList.remove("busy"),Ks()}}function Qu(r){de.setFace(r),Ks()}function Ks(){document.querySelectorAll(".emo").forEach(r=>r.setAttribute("aria-pressed",r.dataset.id===de.emote)),document.querySelectorAll(".fac").forEach(r=>r.setAttribute("aria-pressed",r.dataset.id===de.faceId)),Jv()}function Jv(){let r=de?.wear;if(!r?.list)return;document.querySelectorAll(".fit").forEach(n=>{n.setAttribute("aria-pressed",n.dataset.id===r.id),n.classList.toggle("pick",!!Kv[Ee?.id]?.includes(n.dataset.id))});let e=Object.entries(r.list.find(n=>n.id===r.id).tints),t=Xe("#tints");t.textContent="",t.hidden=Xe("#tinth").hidden=e.length<2;for(let[n]of e){let i=Ni("button","tier",n);i.setAttribute("aria-pressed",n===r.tint),i.onclick=()=>Tl(r.id,n,!0),t.append(i)}}var Gp;function Zp(r){let e=Xe("#toast");e.textContent=r,e.classList.add("on"),clearTimeout(Gp),Gp=setTimeout(()=>e.classList.remove("on"),3600)}function qs(r){document.querySelectorAll(".sheet").forEach(e=>e.classList.toggle("on",e.id===r&&!e.classList.contains("on"))),document.querySelectorAll("[data-sheet]").forEach(e=>e.setAttribute("aria-expanded",Xe("#"+e.dataset.sheet).classList.contains("on")))}function $v(){for(let n of ml){let i=Ni("button","map",`<i>${n.icon}</i><span>${n.label}</span>`);i.dataset.id=n.id,i.onclick=()=>{qs(null),qr(n.id)},Xe("#maps .grid").append(i)}for(let n of dl){let i=Ni("button","emo",`<i>${n.icon}</i><span>${n.label}</span>`);i.dataset.id=n.id,i.onclick=()=>ju(n.id),Xe("#acts .grid").append(i)}for(let n of is){let i=Ni("button","fac",`<i>${n.icon}</i><span>${n.label}</span>`);i.dataset.id=n.id,i.onclick=()=>Qu(n.id),Xe("#acts .faces").append(i)}document.querySelectorAll("[data-sheet]").forEach(n=>{n.onclick=()=>qs(n.dataset.sheet)}),document.querySelectorAll(".sheet .x").forEach(n=>{n.onclick=()=>qs(null)}),Xe("#jump").onpointerdown=n=>{n.preventDefault(),Gr=!0},Xe("#run").onclick=()=>{Yo=!Yo,Xe("#run").setAttribute("aria-pressed",Yo)},Xe("#photo").onclick=jv,Xe("#talk").onclick=$o;let r=(n,i,s)=>{let o=Xe(n);o.value=At[i],o.oninput=()=>{At[i]=+o.value,an.set(i,At[i]),s?.()},s?.()};r("#shojo","shojo"),r("#line","line"),Xe("#sparkle").checked=At.sparkle,Xe("#sparkle").onchange=n=>{At.sparkle=n.target.checked,an.set("sparkle",At.sparkle)};for(let[n,i]of Object.entries(jo)){let s=Ni("button","tier",i.label);s.setAttribute("aria-pressed",At.tier===n),s.onclick=()=>{At.tier=n,an.set("tier",n),El=1,document.querySelectorAll(".tier").forEach(o=>o.setAttribute("aria-pressed",o===s)),qr(Ee.id)},Xe("#tiers").append(s)}de.wear.index().then(n=>{for(let i of n){let s=Ni("button","fit",`<span class="pic"><img alt="" loading="lazy" src="model/wear/${i.id}.webp?v=d4b66c03"></span><span>${i.label}</span>`);s.dataset.id=i.id,s.onclick=()=>Tl(i.id),Xe("#wear .grid").append(s)}Ks()}).catch(n=>{console.error(n),Xe("#wear .grid").textContent="\u670D\u306E\u4E00\u89A7\u3092\u8AAD\u3081\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u901A\u4FE1\u74B0\u5883\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002"});let e={hair:["\u9AEA",/Hair/],body:["\u4F53\u3068\u670D",/(?!)/],acc:["\u30A4\u30E4\u30EA\u30F3\u30B0",/Earring/],face:["\u982D\u3068\u76EE\u9F3B",/Head|Ears|Eye|Lash|Brow/]};for(let[n,[i,s]]of Object.entries(e))t(i,!0,o=>{if(n==="body")return de.wear.show(o);de.model.traverse(a=>{a.isMesh&&s.test(a.name+"|"+(a.parent?.name||""))&&!(n==="body"&&/Hair|Head/.test(a.name))&&(a.visible=o)})});t("\u30AB\u30E1\u30E9\u76EE\u7DDA",At.look,n=>{At.look=n,an.set("look",n)}),t("\u8F2A\u90ED\u7DDA",!0,n=>{de.lineOff=!n,de.outlines.forEach(i=>{i.layers.set(n?0:5)})}),t("\u9AA8\u683C",!1,n=>{de.skelHelper.visible=n});function t(n,i,s){let o=Ni("label","chk",`<input type="checkbox" ${i?"checked":""}><span>${n}</span>`);o.firstChild.onchange=a=>s(a.target.checked),Xe("#parts").append(o)}for(let[n,i]of[["\u6B63\u9762",0],["\u659C\u3081",45],["\u6A2A",90],["\u659C\u3081\u5F8C\u308D",135],["\u5F8C\u308D",180]]){let s=Ni("button","tier",n);s.onclick=()=>{Ge.tYaw=ee.yaw+i*Math.PI/180,Ge.tPitch=.02},Xe("#angles").append(s)}for(let[n,i]of[["\u9854",.78],["\u4E0A\u534A\u8EAB",1.5],["\u5168\u8EAB",3.2]]){let s=Ni("button","tier",n);s.onclick=()=>{Ge.tDist=i,Ge.tPitch=.02},Xe("#angles").append(s)}}function jv(){tf(0,!0),tn.domElement.toBlob(r=>{if(!r)return;let e=document.createElement("a");e.href=URL.createObjectURL(r),e.download=`akane_${Ee.id}.png`,e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),4e3)},"image/png"),Xe("#flash").classList.remove("on"),Xe("#flash").offsetWidth,Xe("#flash").classList.add("on")}function ef(){de.root.position.copy(ee.pos),de.root.position.y+=de.wear.lift,de.root.rotation.y=ee.yaw,de.root.updateMatrixWorld(!0)}function Qv(r){let e=(hi.r||0)-(hi.l||0)+Cn.x,t=(hi.u||0)-(hi.d||0)-Cn.y,n=Math.min(1,Math.hypot(e,t)),i=de.seated(),s=n>.12&&!i,o=hi.run||Yo||Cn.id!==null&&n>.96&&Yo,a=o?3.5:1.42,c=s?(ee.prep>0&&!o?.35:1)*a*de.feet.pace*(Cn.id!==null?qu(n,.1,.85):1):0;i&&(n>.12||Gr)&&(de.rise(1.35),Gr=!1),s&&de.emote&&(de.stop(.18),Ks());let l=Math.atan2(e,t),h=Ge.yaw+Math.PI-l;rs.yaw!==ee.yaw&&rs.reset(ee.yaw),rs.update(r,s?h:null,c,ee.vel,ee.air),ee.yaw=rs.yaw;let u=ee.pos.x+ee.vel.x*r,f=ee.pos.z+ee.vel.z*r;for(let[v,_,y]of Ee.solid){let M=u-v,b=f-_,T=y+.2,R=M*M+b*b;if(R<T*T){let E=Math.sqrt(R)||.001;u=v+M/E*T,f=_+b/E*T}}let d=Math.hypot(u,f);d>Ee.bound&&(u*=Ee.bound/d,f*=Ee.bound/d),Ee.minZ!==void 0&&(f=Math.max(f,Ee.minZ));let g=r>0?Math.hypot(u-ee.pos.x,f-ee.pos.z)/r:0;ee.pos.x=u,ee.pos.z=f;let x=Ee.height(u,f);if(Gr&&!ee.air&&!(ee.prep>0)){let v=Math.hypot(ee.vel.x,ee.vel.z);ee.prep=v>1.8?.1:.3,de.emote&&de.stop(.1),de.play("Jump",v>1.8?.2:.08),de.act.Jump.time=.3-ee.prep}if(Gr=!1,ee.prep>0&&(ee.prep-=r,ee.prep<=0&&(ee.air=!0,ee.vy=2.9,ee.late=-ee.prep)),ee.air){let v=ee.late??r;ee.late=null,ee.vy-=9.8*v,ee.pos.y+=(ee.vy+4.9*v)*v,ee.vy<0&&ee.pos.y<=x&&(de.kick={v:new D(0,ee.vy,0),t:Math.max(0,r-(x-ee.pos.y)/-ee.vy)},ee.pos.y=x,ee.air=!1,Math.hypot(ee.vel.x,ee.vel.z)<1.6?de.play("Land",.16):(de.stop(.17),de.phase=0))}else ee.pos.y=x;!ee.air&&de.cur==="Land"&&Math.hypot(ee.vel.x,ee.vel.z)>.8&&de.stop(.24);let m=Math.max(0,ee.pos.y-x);Object.assign(ku,{moving:s,air:ee.air,fall:ee.air?(ee.vy+Math.sqrt(ee.vy*ee.vy+19.6*m))/9.8:0,vel:Math.hypot(ee.vel.x,ee.vel.z),acc:ee.air?0:rs.ac,spin:rs.spin,err:rs.err}),ku.rest.set(Math.sin(ee.yaw),0,Math.cos(ee.yaw)).multiplyScalar(ee.air?0:rs.rest||0),de.go=ku;let p=Math.hypot(ee.vel.x,ee.vel.z);de.setSpeed(Xo(de.speed||0,Math.min(g,p),g<p*.6?7:18,r))}var Go=new D,Rn=new D;function eM(r){if(Math.hypot(ee.vel.x,ee.vel.z)>.4&&!Fi.size){let s=ee.yaw+Math.PI-Ge.tYaw;s=Math.atan2(Math.sin(s),Math.cos(s)),Math.abs(s)<2.2&&(Ge.tYaw+=s*Math.min(1,r*.55))}Ge.yaw=Xo(Ge.yaw,Ge.tYaw,14,r),Ge.pitch=Xo(Ge.pitch,Ge.tPitch,14,r),Ge.dist=Xo(Ge.dist,Ge.tDist,9,r);let t=de.emote==="Sit"?.52:0;Ge.h=Xo(Ge.h,xt.lerp(1.49,Pt.aspect<1?.92:1,qu(Ge.dist,.7,3.2))-t,7,r),Go.set(ee.pos.x,ee.pos.y+Ge.h,ee.pos.z);let n=Math.cos(Ge.pitch);Pt.position.set(Go.x+Math.sin(Ge.yaw)*n*Ge.dist,Go.y+Math.sin(Ge.pitch)*Ge.dist,Go.z+Math.cos(Ge.yaw)*n*Ge.dist);let i=Ee.height(Pt.position.x,Pt.position.z)+.22;Pt.position.y<i&&(Pt.position.y=i),Pt.lookAt(Go),Pt.updateMatrixWorld()}var Xu=new D,Wp=new D,_l=new D,Xp=new D,Wo=0;function tf(r,e){Wo+=r,e||Qv(r),ef(),eM(r),_l.set(Math.sin(Ge.yaw),0,Math.cos(Ge.yaw)),Xu.set(_l.z,0,-_l.x),Wp.set(0,1,0),Xp.copy(Xu).multiplyScalar(.22).addScaledVector(Wp,.6).addScaledVector(_l,.78),Nn.uLight.value.copy(Xp).multiplyScalar(Ee.night>.9?.9:.72).addScaledVector(Rn.copy(Ee.sunDir).normalize(),Ee.night>.9?.1:.28).normalize(),Nn.uShojo.value=At.shojo,Nn.uLine.value=At.line,de.lookTarget=At.look&&!(ee.air||de.speed>2.4)?Pt.position:null,de.gaze.target=Pt.position,de.gaze.on=At.look,de.gaze.dark=Ee.night?1:0,r>0&&de.update(r),Hv(),Ee.uT.value=Wo,Ee.uP.value.copy(ee.pos),Ee.uPx.value=tn.domElement.height/900;for(let n of Ee.tick)n(Wo);Vt.target.position.copy(ee.pos),Vt.position.copy(ee.pos).addScaledVector(Rn.copy(Ee.sunDir).normalize(),28);let t=Ee.height(ee.pos.x,ee.pos.z);qo.position.set(ee.pos.x,t,ee.pos.z).addScaledVector(de.feet.n,.02),qo.quaternion.setFromUnitVectors(Rn.set(0,1,0),de.feet.n),qo.material.uniforms.k.value=(Vt.castShadow?.75:1.25)*(1-qu(ee.pos.y-t,0,.9)*.6),Wu.obj.position.copy(ee.pos),Wu.update(Ku?Wo*.2:Wo,At.sparkle?At.shojo*(Ee.night?1:.8):0,tn.domElement.height/900),qp.render(On,Pt,At.shojo,Ee.night),tM(r)}function tM(r){if(bl>0&&(bl-=r,bl<=0&&Xe("#say").classList.remove("on")),!Xe("#say").classList.contains("on"))return;de.bones.Head.getWorldPosition(Rn),Rn.y+=.1,Rn.addScaledVector(Xu,.17),Rn.project(Pt);let e=Xe("#say"),t=e.offsetWidth,n=e.offsetHeight,i=(Rn.x*.5+.5)*innerWidth,s=Xr(i,10,innerWidth-t-10),o=(-Rn.y*.5+.5)*innerHeight;i>s&&(de.bones.Head.getWorldPosition(Rn),Rn.y+=.27,Rn.project(Pt),o+=Math.min(0,(-Rn.y*.5+.5)*innerHeight-o)*Xr((i-s)/24,0,1)),o=Xr(o-n,64,innerHeight-n-90),e.style.transform=`translate(${s}px, ${o}px)`}var Sl=0,yl=0,Vu=0,Gu=0;function Jp(r){requestAnimationFrame(Jp);let e=Math.min(.05,(r-Sl)/1e3||0),t=r-Sl;if(Sl=r,!(Ml||document.hidden)&&(tf(e),t<400&&(yl+=t,Vu++),yl>2400&&!os.has("q"))){let n=yl/Vu;yl=Vu=0,n>27&&++Gu>=2?(Gu=0,El>.62?(El*=.84,Ju()):Ee.grass&&Ee.grass.geometry.instanceCount>4e3?Ee.grass.geometry.instanceCount=Ee.grass.geometry.instanceCount*.6|0:Vt.castShadow&&(Vt.castShadow=!1,tn.shadowMap.enabled=!1,On.traverse(i=>{for(let s of[].concat(i.material||[]))s.needsUpdate=!0}))):n<=27&&(Gu=0)}}fetch("version.json",{cache:"no-store"}).then(r=>r.json()).then(({mark:r})=>{if(!r||r==="d4b66c03"||sessionStorage.getItem("akane.mark")===r)return;sessionStorage.setItem("akane.mark",r);let e=new URL(location.href);e.searchParams.set("v",r),location.replace(e)}).catch(()=>{});Xe("#ver").textContent="\u7248 3.3.0\uFF08d4b66c03\uFF09";(async()=>{try{de=await Fp("model/",e=>{Xe("#bar").style.width=Math.min(100,e*100)+"%"}),On.add(de.root,de.skelHelper),de.onEmoteEnd=Ks,$v();let r=os.get("wear")||an.get("wear","casual");if(r!=="casual"&&await Tl(r,os.get("tint")??void 0,!0),await qr(os.get("map")||an.get("map","field"),!0),Ks(),tn.compile(On,Pt),window.__akane={key:hi,stick:Cn,ch:de,C:Ge,P:ee,S:At,go:qr,emote:ju,setFace:Qu,dress:Tl,frame:tf,scene:On,cam:Pt,renderer:tn,get W(){return Ee}},Xe("#boot").classList.add("done"),setTimeout(()=>Xe("#boot").remove(),700),document.body.classList.add("ready"),os.has("manual"))return;requestAnimationFrame(e=>{Sl=e,Jp(e)})}catch(r){console.error(r),Xe("#bootmsg").textContent="\u8AAD\u307F\u8FBC\u307F\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u3002\u901A\u4FE1\u74B0\u5883\u3092\u78BA\u8A8D\u3057\u3066\u3001\u30DA\u30FC\u30B8\u3092\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044\u3002"}})();
