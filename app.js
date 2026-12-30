(()=>{var im=0,Cf=1,sm=2;var qa=1,rm=2,Gi=3,gi=0,ln=1,Zt=2,xs=0,cr=1,Ya=2,Rf=3,If=4,om=5,Os=100,am=101,cm=102,lm=103,um=104,hm=200,fm=201,dm=202,pm=203,ul=204,hl=205,mm=206,gm=207,xm=208,_m=209,ym=210,vm=211,Mm=212,bm=213,Sm=214,Ul=0,Fl=1,Ol=2,lr=3,Bl=4,kl=5,zl=6,Vl=7,Hl=0,Tm=1,wm=2,_s=0,Em=1,Am=2,Cm=3,Gl=4,Rm=5,Im=6,Pm=7,df="attached",Lm="detached",Pf=300,br=301,Sr=302,wo=303,Wl=304,Ka=306,Fi=1e3,Ni=1001,oo=1002,jt=1003,Xl=1004;var Tr=1005;var an=1006,Eo=1007;var xi=1008;var _i=1009,Lf=1010,Df=1011,Ao=1012,ql=1013,Hs=1014,Qn=1015,Gs=1016,Yl=1017,Kl=1018,Co=1020,Nf=35902,Uf=35899,Ff=1021,Of=1022,Sn=1023,ao=1026,Ro=1027,Zl=1028,Jl=1029,Bf=1030,jl=1031;var $l=1033,Za=33776,Ja=33777,ja=33778,$a=33779,Ql=35840,eu=35841,tu=35842,nu=35843,iu=36196,su=37492,ru=37496,ou=37808,au=37809,cu=37810,lu=37811,uu=37812,hu=37813,fu=37814,du=37815,pu=37816,mu=37817,gu=37818,xu=37819,_u=37820,yu=37821,vu=36492,Mu=36494,bu=36495,Su=36283,Tu=36284,wu=36285,Eu=36286;var ur=2300,hr=2301,ll=2302,pf=2400,mf=2401,gf=2402,Dm=2500;var kf=0,Qa=1,Io=2,Nm=3200,Um=3201;var Au=0,Fm=1,ys="",Pt="srgb",cn="srgb-linear",ha="linear",gt="srgb";var or=7680;var xf=519,Om=512,Bm=513,km=514,zf=515,zm=516,Vm=517,Hm=518,Gm=519,fl=35044,Vf=35048;var Hf="300 es",mi=2e3,fa=2001;var hs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],x0=1234567,so=Math.PI/180,fr=180/Math.PI;function $n(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function Gf(n,e){return(n%e+e)%e}function a_(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function c_(n,e,t){return n!==e?(t-n)/(e-n):0}function ca(n,e,t){return(1-t)*n+t*e}function l_(n,e,t,i){return ca(n,e,1-Math.exp(-t*i))}function u_(n,e=1){return e-Math.abs(Gf(n,e*2)-e)}function h_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function f_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function d_(n,e){return n+Math.floor(Math.random()*(e-n+1))}function p_(n,e){return n+Math.random()*(e-n)}function m_(n){return n*(.5-Math.random())}function g_(n){n!==void 0&&(x0=n);let e=x0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function x_(n){return n*so}function __(n){return n*fr}function y_(n){return(n&n-1)===0&&n!==0}function v_(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function M_(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function b_(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*u,c*h,c*f,a*l);break;case"YZY":n.set(c*f,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*f,a*u,a*l);break;case"XZX":n.set(a*u,c*m,c*d,a*l);break;case"YXY":n.set(c*d,a*u,c*m,a*l);break;case"ZYZ":n.set(c*m,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function mt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var kt={DEG2RAD:so,RAD2DEG:fr,generateUUID:$n,clamp:et,euclideanModulo:Gf,mapLinear:a_,inverseLerp:c_,lerp:ca,damp:l_,pingpong:u_,smoothstep:h_,smootherstep:f_,randInt:d_,randFloat:p_,randFloatSpread:m_,seededRandom:g_,degToRad:x_,radToDeg:__,isPowerOfTwo:y_,ceilPowerOfTwo:v_,floorPowerOfTwo:M_,setQuaternionFromProperEuler:b_,normalize:mt,denormalize:pi},he=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],d=r[o+1],m=r[o+2],g=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=g;return}if(h!==g||c!==f||l!==d||u!==m){let x=1-a,p=c*f+l*d+u*m+h*g,S=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let E=Math.sqrt(b),R=Math.atan2(E,p*S);x=Math.sin(x*R)/E,a=Math.sin(a*R)/E}let y=a*S;if(c=c*x+f*y,l=l*x+d*y,u=u*x+m*y,h=h*x+g*y,x===1-a){let E=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=E,l*=E,u*=E,h*=E}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+u*h+c*d-l*f,e[t+1]=c*m+u*f+l*h-a*d,e[t+2]=l*m+u*d+a*f-c*h,e[t+3]=u*m-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),h=a(r/2),f=c(i/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"YZX":this._x=f*u*h+l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h-f*d*m;break;case"XZY":this._x=f*u*h-l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Uh.copy(this).projectOnVector(e),this.sub(Uh)}reflect(e){return this.sub(Uh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Uh=new P,_0=new vt,$e=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],d=i[5],m=i[8],g=s[0],x=s[3],p=s[6],S=s[1],b=s[4],y=s[7],E=s[2],R=s[5],A=s[8];return r[0]=o*g+a*S+c*E,r[3]=o*x+a*b+c*R,r[6]=o*p+a*y+c*A,r[1]=l*g+u*S+h*E,r[4]=l*x+u*b+h*R,r[7]=l*p+u*y+h*A,r[2]=f*g+d*S+m*E,r[5]=f*x+d*b+m*R,r[8]=f*p+d*y+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,m=t*h+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=h*g,e[1]=(s*l-u*i)*g,e[2]=(a*i-s*o)*g,e[3]=f*g,e[4]=(u*t-s*c)*g,e[5]=(s*r-a*t)*g,e[6]=d*g,e[7]=(i*c-l*t)*g,e[8]=(o*t-i*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Fh.makeScale(e,t)),this}rotate(e){return this.premultiply(Fh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Fh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fh=new $e;function Wf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function co(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Wm(){let n=co("canvas");return n.style.display="block",n}var y0={};function lo(n){n in y0||(y0[n]=!0,console.warn(n))}function Xm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var v0=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),M0=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function S_(){let n={enabled:!0,workingColorSpace:cn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===gt&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gt&&(s.r=ro(s.r),s.g=ro(s.g),s.b=ro(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ys?ha:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return lo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return lo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[cn]:{primaries:e,whitePoint:i,transfer:ha,toXYZ:v0,fromXYZ:M0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:e,whitePoint:i,transfer:gt,toXYZ:v0,fromXYZ:M0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}}),n}var at=S_();function us(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ro(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Wr,dl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Wr===void 0&&(Wr=co("canvas")),Wr.width=e.width,Wr.height=e.height;let s=Wr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Wr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=co("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=us(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(us(t[i]/255)*255):t[i]=us(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},T_=0,uo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:T_++}),this.uuid=$n(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Oh(s[o].image)):r.push(Oh(s[o]))}else r=Oh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Oh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?dl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var w_=0,Bh=new P,qt=class n extends hs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ni,s=Ni,r=an,o=xi,a=Sn,c=_i,l=n.DEFAULT_ANISOTROPY,u=ys){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:w_++}),this.uuid=$n(),this.name="",this.source=new uo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Bh).x}get height(){return this.source.getSize(Bh).y}get depth(){return this.source.getSize(Bh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fi:e.x=e.x-Math.floor(e.x);break;case Ni:e.x=e.x<0?0:1;break;case oo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fi:e.y=e.y-Math.floor(e.y);break;case Ni:e.y=e.y<0?0:1;break;case oo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=Pf;qt.DEFAULT_ANISOTROPY=1;var lt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],m=c[9],g=c[2],x=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+g)<.1&&Math.abs(m+x)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,y=(d+1)/2,E=(p+1)/2,R=(u+f)/4,A=(h+g)/4,I=(m+x)/4;return b>y&&b>E?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=R/i,r=A/i):y>E?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=R/s,r=I/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=A/r,s=I/r),this.set(i,s,r,t),this}let S=Math.sqrt((x-m)*(x-m)+(h-g)*(h-g)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(x-m)/S,this.y=(h-g)/S,this.z=(f-u)/S,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pl=class extends hs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new qt(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new uo(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oi=class extends pl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},da=class extends qt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ml=class extends qt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,hi):hi.fromBufferAttribute(r,o),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Dc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Dc.copy(i.boundingBox)),Dc.applyMatrix4(e.matrixWorld),this.union(Dc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qo),Nc.subVectors(this.max,Qo),Xr.subVectors(e.a,Qo),qr.subVectors(e.b,Qo),Yr.subVectors(e.c,Qo),Ps.subVectors(qr,Xr),Ls.subVectors(Yr,qr),nr.subVectors(Xr,Yr);let t=[0,-Ps.z,Ps.y,0,-Ls.z,Ls.y,0,-nr.z,nr.y,Ps.z,0,-Ps.x,Ls.z,0,-Ls.x,nr.z,0,-nr.x,-Ps.y,Ps.x,0,-Ls.y,Ls.x,0,-nr.y,nr.x,0];return!kh(t,Xr,qr,Yr,Nc)||(t=[1,0,0,0,1,0,0,0,1],!kh(t,Xr,qr,Yr,Nc))?!1:(Uc.crossVectors(Ps,Ls),t=[Uc.x,Uc.y,Uc.z],kh(t,Xr,qr,Yr,Nc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ns),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ns=[new P,new P,new P,new P,new P,new P,new P,new P],hi=new P,Dc=new zn,Xr=new P,qr=new P,Yr=new P,Ps=new P,Ls=new P,nr=new P,Qo=new P,Nc=new P,Uc=new P,ir=new P;function kh(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ir.fromArray(n,r);let a=s.x*Math.abs(ir.x)+s.y*Math.abs(ir.y)+s.z*Math.abs(ir.z),c=e.dot(ir),l=t.dot(ir),u=i.dot(ir);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var E_=new zn,ea=new P,zh=new P,Rn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):E_.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ea.subVectors(e,this.center);let t=ea.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ea,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ea.copy(e.center).add(zh)),this.expandByPoint(ea.copy(e.center).sub(zh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},is=new P,Vh=new P,Fc=new P,Ds=new P,Hh=new P,Oc=new P,Gh=new P,dr=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,is)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=is.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(is.copy(this.origin).addScaledVector(this.direction,t),is.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Vh.copy(e).add(t).multiplyScalar(.5),Fc.copy(t).sub(e).normalize(),Ds.copy(this.origin).sub(Vh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Fc),a=Ds.dot(this.direction),c=-Ds.dot(Fc),l=Ds.lengthSq(),u=Math.abs(1-o*o),h,f,d,m;if(u>0)if(h=o*c-a,f=o*a-c,m=r*u,h>=0)if(f>=-m)if(f<=m){let g=1/u;h*=g,f*=g,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=m?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Vh).addScaledVector(Fc,f),d}intersectSphere(e,t){is.subVectors(e.center,this.origin);let i=is.dot(this.direction),s=is.dot(is)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,is)!==null}intersectTriangle(e,t,i,s,r){Hh.subVectors(t,e),Oc.subVectors(i,e),Gh.crossVectors(Hh,Oc);let o=this.direction.dot(Gh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ds.subVectors(this.origin,e);let c=a*this.direction.dot(Oc.crossVectors(Ds,Oc));if(c<0)return null;let l=a*this.direction.dot(Hh.cross(Ds));if(l<0||c+l>o)return null;let u=-a*Ds.dot(Gh);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ke=class n{constructor(e,t,i,s,r,o,a,c,l,u,h,f,d,m,g,x){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,h,f,d,m,g,x)}set(e,t,i,s,r,o,a,c,l,u,h,f,d,m,g,x){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=g,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Kr.setFromMatrixColumn(e,0).length(),r=1/Kr.setFromMatrixColumn(e,1).length(),o=1/Kr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,m=a*u,g=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+m*l,t[5]=f-g*l,t[9]=-a*c,t[2]=g-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,m=l*u,g=l*h;t[0]=f+g*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=g+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,m=l*u,g=l*h;t[0]=f-g*a,t[4]=-o*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=g-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,m=a*u,g=a*h;t[0]=c*u,t[4]=m*l-d,t[8]=f*l+g,t[1]=c*h,t[5]=g*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,m=a*c,g=a*l;t[0]=c*u,t[4]=g-f*h,t[8]=m*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+m,t[10]=f-g*h}else if(e.order==="XZY"){let f=o*c,d=o*l,m=a*c,g=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+g,t[5]=o*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*u,t[10]=g*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(A_,e,C_)}lookAt(e,t,i){let s=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),Ns.crossVectors(i,Bn),Ns.lengthSq()===0&&(Math.abs(i.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),Ns.crossVectors(i,Bn)),Ns.normalize(),Bc.crossVectors(Bn,Ns),s[0]=Ns.x,s[4]=Bc.x,s[8]=Bn.x,s[1]=Ns.y,s[5]=Bc.y,s[9]=Bn.y,s[2]=Ns.z,s[6]=Bc.z,s[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],d=i[13],m=i[2],g=i[6],x=i[10],p=i[14],S=i[3],b=i[7],y=i[11],E=i[15],R=s[0],A=s[4],I=s[8],M=s[12],_=s[1],w=s[5],N=s[9],V=s[13],G=s[2],W=s[6],B=s[10],Q=s[14],X=s[3],ne=s[7],_e=s[11],U=s[15];return r[0]=o*R+a*_+c*G+l*X,r[4]=o*A+a*w+c*W+l*ne,r[8]=o*I+a*N+c*B+l*_e,r[12]=o*M+a*V+c*Q+l*U,r[1]=u*R+h*_+f*G+d*X,r[5]=u*A+h*w+f*W+d*ne,r[9]=u*I+h*N+f*B+d*_e,r[13]=u*M+h*V+f*Q+d*U,r[2]=m*R+g*_+x*G+p*X,r[6]=m*A+g*w+x*W+p*ne,r[10]=m*I+g*N+x*B+p*_e,r[14]=m*M+g*V+x*Q+p*U,r[3]=S*R+b*_+y*G+E*X,r[7]=S*A+b*w+y*W+E*ne,r[11]=S*I+b*N+y*B+E*_e,r[15]=S*M+b*V+y*Q+E*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],g=e[7],x=e[11],p=e[15];return m*(+r*c*h-s*l*h-r*a*f+i*l*f+s*a*d-i*c*d)+g*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+x*(+t*l*h-t*a*d-r*o*h+i*o*d+r*a*u-i*l*u)+p*(-s*a*u-t*c*h+t*a*f+s*o*h-i*o*f+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],g=e[13],x=e[14],p=e[15],S=h*x*l-g*f*l+g*c*d-a*x*d-h*c*p+a*f*p,b=m*f*l-u*x*l-m*c*d+o*x*d+u*c*p-o*f*p,y=u*g*l-m*h*l+m*a*d-o*g*d-u*a*p+o*h*p,E=m*h*c-u*g*c-m*a*f+o*g*f+u*a*x-o*h*x,R=t*S+i*b+s*y+r*E;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/R;return e[0]=S*A,e[1]=(g*f*r-h*x*r-g*s*d+i*x*d+h*s*p-i*f*p)*A,e[2]=(a*x*r-g*c*r+g*s*l-i*x*l-a*s*p+i*c*p)*A,e[3]=(h*c*r-a*f*r-h*s*l+i*f*l+a*s*d-i*c*d)*A,e[4]=b*A,e[5]=(u*x*r-m*f*r+m*s*d-t*x*d-u*s*p+t*f*p)*A,e[6]=(m*c*r-o*x*r-m*s*l+t*x*l+o*s*p-t*c*p)*A,e[7]=(o*f*r-u*c*r+u*s*l-t*f*l-o*s*d+t*c*d)*A,e[8]=y*A,e[9]=(m*h*r-u*g*r-m*i*d+t*g*d+u*i*p-t*h*p)*A,e[10]=(o*g*r-m*a*r+m*i*l-t*g*l-o*i*p+t*a*p)*A,e[11]=(u*a*r-o*h*r-u*i*l+t*h*l+o*i*d-t*a*d)*A,e[12]=E*A,e[13]=(u*g*s-m*h*s+m*i*f-t*g*f-u*i*x+t*h*x)*A,e[14]=(m*a*s-o*g*s-m*i*c+t*g*c+o*i*x-t*a*x)*A,e[15]=(o*h*s-u*a*s+u*i*c-t*h*c-o*i*f+t*a*f)*A,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,m=r*h,g=o*u,x=o*h,p=a*h,S=c*l,b=c*u,y=c*h,E=i.x,R=i.y,A=i.z;return s[0]=(1-(g+p))*E,s[1]=(d+y)*E,s[2]=(m-b)*E,s[3]=0,s[4]=(d-y)*R,s[5]=(1-(f+p))*R,s[6]=(x+S)*R,s[7]=0,s[8]=(m+b)*A,s[9]=(x-S)*A,s[10]=(1-(f+g))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Kr.set(s[0],s[1],s[2]).length(),o=Kr.set(s[4],s[5],s[6]).length(),a=Kr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],fi.copy(this);let l=1/r,u=1/o,h=1/a;return fi.elements[0]*=l,fi.elements[1]*=l,fi.elements[2]*=l,fi.elements[4]*=u,fi.elements[5]*=u,fi.elements[6]*=u,fi.elements[8]*=h,fi.elements[9]*=h,fi.elements[10]*=h,t.setFromRotationMatrix(fi),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=mi,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),m,g;if(c)m=r/(o-r),g=o*r/(o-r);else if(a===mi)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===fa)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=mi,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),m,g;if(c)m=1/(o-r),g=o/(o-r);else if(a===mi)m=-2/(o-r),g=-(o+r)/(o-r);else if(a===fa)m=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Kr=new P,fi=new Ke,A_=new P(0,0,0),C_=new P(1,1,1),Ns=new P,Bc=new P,Bn=new P,b0=new Ke,S0=new vt,sn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return b0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(b0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return S0.setFromEuler(this),this.setFromQuaternion(S0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";var pa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},R_=0,T0=new P,Zr=new vt,ss=new Ke,kc=new P,ta=new P,I_=new P,P_=new vt,w0=new P(1,0,0),E0=new P(0,1,0),A0=new P(0,0,1),C0={type:"added"},L_={type:"removed"},Jr={type:"childadded",child:null},Wh={type:"childremoved",child:null},wt=class n extends hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:R_++}),this.uuid=$n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new P,t=new sn,i=new vt,s=new P(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ke},normalMatrix:{value:new $e}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zr.setFromAxisAngle(e,t),this.quaternion.multiply(Zr),this}rotateOnWorldAxis(e,t){return Zr.setFromAxisAngle(e,t),this.quaternion.premultiply(Zr),this}rotateX(e){return this.rotateOnAxis(w0,e)}rotateY(e){return this.rotateOnAxis(E0,e)}rotateZ(e){return this.rotateOnAxis(A0,e)}translateOnAxis(e,t){return T0.copy(e).applyQuaternion(this.quaternion),this.position.add(T0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(w0,e)}translateY(e){return this.translateOnAxis(E0,e)}translateZ(e){return this.translateOnAxis(A0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ss.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?kc.copy(e):kc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ss.lookAt(ta,kc,this.up):ss.lookAt(kc,ta,this.up),this.quaternion.setFromRotationMatrix(ss),s&&(ss.extractRotation(s.matrixWorld),Zr.setFromRotationMatrix(ss),this.quaternion.premultiply(Zr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(C0),Jr.child=e,this.dispatchEvent(Jr),Jr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(L_),Wh.child=e,this.dispatchEvent(Wh),Wh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ss.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ss.multiply(e.parent.matrixWorld)),e.applyMatrix4(ss),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(C0),Jr.child=e,this.dispatchEvent(Jr),Jr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,e,I_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,P_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};wt.DEFAULT_UP=new P(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var di=new P,rs=new P,Xh=new P,os=new P,jr=new P,$r=new P,R0=new P,qh=new P,Yh=new P,Kh=new P,Zh=new lt,Jh=new lt,jh=new lt,cs=class n{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),di.subVectors(e,t),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){di.subVectors(s,t),rs.subVectors(i,t),Xh.subVectors(e,t);let o=di.dot(di),a=di.dot(rs),c=di.dot(Xh),l=rs.dot(rs),u=rs.dot(Xh),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,m=(o*u-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,os)===null?!1:os.x>=0&&os.y>=0&&os.x+os.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,os)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,os.x),c.addScaledVector(o,os.y),c.addScaledVector(a,os.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Zh.setScalar(0),Jh.setScalar(0),jh.setScalar(0),Zh.fromBufferAttribute(e,t),Jh.fromBufferAttribute(e,i),jh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Zh,r.x),o.addScaledVector(Jh,r.y),o.addScaledVector(jh,r.z),o}static isFrontFacing(e,t,i,s){return di.subVectors(i,t),rs.subVectors(e,t),di.cross(rs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),rs.subVectors(this.a,this.b),di.cross(rs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;jr.subVectors(s,i),$r.subVectors(r,i),qh.subVectors(e,i);let c=jr.dot(qh),l=$r.dot(qh);if(c<=0&&l<=0)return t.copy(i);Yh.subVectors(e,s);let u=jr.dot(Yh),h=$r.dot(Yh);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(jr,o);Kh.subVectors(e,r);let d=jr.dot(Kh),m=$r.dot(Kh);if(m>=0&&d<=m)return t.copy(r);let g=d*l-c*m;if(g<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(i).addScaledVector($r,a);let x=u*m-d*h;if(x<=0&&h-u>=0&&d-m>=0)return R0.subVectors(r,s),a=(h-u)/(h-u+(d-m)),t.copy(s).addScaledVector(R0,a);let p=1/(x+g+f);return o=g*p,a=f*p,t.copy(i).addScaledVector(jr,o).addScaledVector($r,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Us={h:0,s:0,l:0},zc={h:0,s:0,l:0};function $h(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Be=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=i,at.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=at.workingColorSpace){if(e=Gf(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=$h(o,r,e+1/3),this.g=$h(o,r,e),this.b=$h(o,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=Pt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){let i=qm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=us(e.r),this.g=us(e.g),this.b=us(e.b),this}copyLinearToSRGB(e){return this.r=ro(e.r),this.g=ro(e.g),this.b=ro(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return at.workingToColorSpace(fn.copy(this),e),Math.round(et(fn.r*255,0,255))*65536+Math.round(et(fn.g*255,0,255))*256+Math.round(et(fn.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(fn.copy(this),t);let i=fn.r,s=fn.g,r=fn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=Pt){at.workingToColorSpace(fn.copy(this),e);let t=fn.r,i=fn.g,s=fn.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Us),this.setHSL(Us.h+e,Us.s+t,Us.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Us),e.getHSL(zc);let i=ca(Us.h,zc.h,t),s=ca(Us.s,zc.s,t),r=ca(Us.l,zc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new Be;Be.NAMES=qm;var D_=0,bn=class extends hs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:D_++}),this.uuid=$n(),this.name="",this.type="Material",this.blending=cr,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ul,this.blendDst=hl,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=or,this.stencilZFail=or,this.stencilZPass=or,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==cr&&(i.blending=this.blending),this.side!==gi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ul&&(i.blendSrc=this.blendSrc),this.blendDst!==hl&&(i.blendDst=this.blendDst),this.blendEquation!==Os&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==lr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==or&&(i.stencilFail=this.stencilFail),this.stencilZFail!==or&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==or&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Yt=class extends bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=Hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ls=N_();function N_(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function U_(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=et(n,-65504,65504),ls.floatView[0]=n;let e=ls.uint32View[0],t=e>>23&511;return ls.baseTable[t]+((e&8388607)>>ls.shiftTable[t])}function F_(n){let e=n>>10;return ls.uint32View[0]=ls.mantissaTable[ls.offsetTable[e]+(n&1023)]+ls.exponentTable[e],ls.floatView[0]}var ma=class{static toHalfFloat(e){return U_(e)}static fromHalfFloat(e){return F_(e)}},Wt=new P,Vc=new he,O_=0,it=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:O_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=fl,this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Vc.fromBufferAttribute(this,t),Vc.applyMatrix3(e),this.setXY(t,Vc.x,Vc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=pi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=mt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=pi(t,this.array)),t}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=pi(t,this.array)),t}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=pi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=pi(t,this.array)),t}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array),r=mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==fl&&(e.usage=this.usage),e}};var ga=class extends it{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var xa=class extends it{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var pt=class extends it{constructor(e,t,i){super(new Float32Array(e),t,i)}},B_=0,jn=new Ke,Qh=new wt,Qr=new P,kn=new zn,na=new zn,nn=new P,Ct=class n extends hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:B_++}),this.uuid=$n(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wf(e)?xa:ga)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new $e().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,t,i){return jn.makeTranslation(e,t,i),this.applyMatrix4(jn),this}scale(e,t,i){return jn.makeScale(e,t,i),this.applyMatrix4(jn),this}lookAt(e){return Qh.lookAt(e),Qh.updateMatrix(),this.applyMatrix4(Qh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qr).negate(),this.translate(Qr.x,Qr.y,Qr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let i=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];na.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(kn.min,na.min),kn.expandByPoint(nn),nn.addVectors(kn.max,na.max),kn.expandByPoint(nn)):(kn.expandByPoint(na.min),kn.expandByPoint(na.max))}kn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)nn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(nn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)nn.fromBufferAttribute(a,l),c&&(Qr.fromBufferAttribute(e,l),nn.add(Qr)),s=Math.max(s,i.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new it(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<i.count;I++)a[I]=new P,c[I]=new P;let l=new P,u=new P,h=new P,f=new he,d=new he,m=new he,g=new P,x=new P;function p(I,M,_){l.fromBufferAttribute(i,I),u.fromBufferAttribute(i,M),h.fromBufferAttribute(i,_),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,M),m.fromBufferAttribute(r,_),u.sub(l),h.sub(l),d.sub(f),m.sub(f);let w=1/(d.x*m.y-m.x*d.y);isFinite(w)&&(g.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(w),x.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(w),a[I].add(g),a[M].add(g),a[_].add(g),c[I].add(x),c[M].add(x),c[_].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let I=0,M=S.length;I<M;++I){let _=S[I],w=_.start,N=_.count;for(let V=w,G=w+N;V<G;V+=3)p(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let b=new P,y=new P,E=new P,R=new P;function A(I){E.fromBufferAttribute(s,I),R.copy(E);let M=a[I];b.copy(M),b.sub(E.multiplyScalar(E.dot(M))).normalize(),y.crossVectors(R,M);let w=y.dot(c[I])<0?-1:1;o.setXYZW(I,b.x,b.y,b.z,w)}for(let I=0,M=S.length;I<M;++I){let _=S[I],w=_.start,N=_.count;for(let V=w,G=w+N;V<G;V+=3)A(e.getX(V+0)),A(e.getX(V+1)),A(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new it(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new P,r=new P,o=new P,a=new P,c=new P,l=new P,u=new P,h=new P;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),g=e.getX(f+1),x=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,x),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),a.add(u),c.add(u),l.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(x,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)nn.fromBufferAttribute(e,t),nn.normalize(),e.setXYZ(t,nn.x,nn.y,nn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,m=0;for(let g=0,x=c.length;g<x;g++){a.isInterleavedBufferAttribute?d=c[g]*a.data.stride+a.offset:d=c[g]*u;for(let p=0;p<u;p++)f[m++]=l[d++]}return new it(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},I0=new Ke,sr=new dr,Hc=new Rn,P0=new P,Gc=new P,Wc=new P,Xc=new P,ef=new P,qc=new P,L0=new P,Yc=new P,ut=class extends wt{constructor(e=new Ct,t=new Yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){qc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(ef.fromBufferAttribute(h,e),o?qc.addScaledVector(ef,u):qc.addScaledVector(ef.sub(t),u))}t.add(qc)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Hc.copy(i.boundingSphere),Hc.applyMatrix4(r),sr.copy(e.ray).recast(e.near),!(Hc.containsPoint(sr.origin)===!1&&(sr.intersectSphere(Hc,P0)===null||sr.origin.distanceToSquared(P0)>(e.far-e.near)**2))&&(I0.copy(r).invert(),sr.copy(e.ray).applyMatrix4(I0),!(i.boundingBox!==null&&sr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,sr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,g=f.length;m<g;m++){let x=f[m],p=o[x.materialIndex],S=Math.max(x.start,d.start),b=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let y=S,E=b;y<E;y+=3){let R=a.getX(y),A=a.getX(y+1),I=a.getX(y+2);s=Kc(this,p,e,i,l,u,h,R,A,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){let S=a.getX(x),b=a.getX(x+1),y=a.getX(x+2);s=Kc(this,o,e,i,l,u,h,S,b,y),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,g=f.length;m<g;m++){let x=f[m],p=o[x.materialIndex],S=Math.max(x.start,d.start),b=Math.min(c.count,Math.min(x.start+x.count,d.start+d.count));for(let y=S,E=b;y<E;y+=3){let R=y,A=y+1,I=y+2;s=Kc(this,p,e,i,l,u,h,R,A,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){let S=x,b=x+1,y=x+2;s=Kc(this,o,e,i,l,u,h,S,b,y),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function k_(n,e,t,i,s,r,o,a){let c;if(e.side===ln?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===gi,a),c===null)return null;Yc.copy(a),Yc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Yc);return l<t.near||l>t.far?null:{distance:l,point:Yc.clone(),object:n}}function Kc(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,Gc),n.getVertexPosition(c,Wc),n.getVertexPosition(l,Xc);let u=k_(n,e,t,i,Gc,Wc,Xc,L0);if(u){let h=new P;cs.getBarycoord(L0,Gc,Wc,Xc,h),s&&(u.uv=cs.getInterpolatedAttribute(s,a,c,l,h,new he)),r&&(u.uv1=cs.getInterpolatedAttribute(r,a,c,l,h,new he)),o&&(u.normal=cs.getInterpolatedAttribute(o,a,c,l,h,new P),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new P,materialIndex:0};cs.getNormal(Gc,Wc,Xc,f.normal),u.face=f,u.barycoord=h}return u}var Kt=class n extends Ct{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(h,2));function m(g,x,p,S,b,y,E,R,A,I,M){let _=y/A,w=E/I,N=y/2,V=E/2,G=R/2,W=A+1,B=I+1,Q=0,X=0,ne=new P;for(let _e=0;_e<B;_e++){let U=_e*w-V;for(let ce=0;ce<W;ce++){let xe=ce*_-N;ne[g]=xe*S,ne[x]=U*b,ne[p]=G,l.push(ne.x,ne.y,ne.z),ne[g]=0,ne[x]=0,ne[p]=R>0?1:-1,u.push(ne.x,ne.y,ne.z),h.push(ce/A),h.push(1-_e/I),Q+=1}}for(let _e=0;_e<I;_e++)for(let U=0;U<A;U++){let ce=f+U+W*_e,xe=f+U+W*(_e+1),ie=f+(U+1)+W*(_e+1),Ee=f+(U+1)+W*_e;c.push(ce,xe,Ee),c.push(xe,ie,Ee),X+=6}a.addGroup(d,X,M),d+=X,f+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function wr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function pn(n){let e={};for(let t=0;t<n.length;t++){let i=wr(n[t]);for(let s in i)e[s]=i[s]}return e}function z_(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Xf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var Ym={clone:wr,merge:pn},V_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,H_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=V_,this.fragmentShader=H_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wr(e.uniforms),this.uniformsGroups=z_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},_a=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fs=new P,D0=new he,N0=new he,Xt=class extends _a{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(so*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(so*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fs.x,Fs.y).multiplyScalar(-e/Fs.z),Fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fs.x,Fs.y).multiplyScalar(-e/Fs.z)}getViewSize(e,t){return this.getViewBounds(e,D0,N0),t.subVectors(N0,D0)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(so*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},eo=-90,to=1,gl=class extends wt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xt(eo,to,e,t);s.layers=this.layers,this.add(s);let r=new Xt(eo,to,e,t);r.layers=this.layers,this.add(r);let o=new Xt(eo,to,e,t);o.layers=this.layers,this.add(o);let a=new Xt(eo,to,e,t);a.layers=this.layers,this.add(a);let c=new Xt(eo,to,e,t);c.layers=this.layers,this.add(c);let l=new Xt(eo,to,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===fa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ya=class extends qt{constructor(e=[],t=br,i,s,r,o,a,c,l,u){super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xl=class extends Oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ya(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Kt(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:wr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:xs});r.uniforms.tEquirect.value=t;let o=new ut(s,r),a=t.minFilter;return t.minFilter===xi&&(t.minFilter=an),new gl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Tt=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},G_={type:"move"},ho=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let g of e.hand.values()){let x=t.getJointPose(g,i),p=this._getHandJoint(l,g);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(G_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Tt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},va=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Be(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var fo=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},po=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=fl,this.updateRanges=[],this.version=0,this.uuid=$n()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Mn=new P,mo=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=pi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=mt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=pi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=pi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=pi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=pi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=mt(t,this.array),i=mt(i,this.array),s=mt(s,this.array),r=mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new it(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var U0=new P,F0=new lt,O0=new lt,W_=new P,B0=new Ke,Zc=new P,tf=new Rn,k0=new Ke,nf=new dr,Ma=class extends ut{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=df,this.bindMatrix=new Ke,this.bindMatrixInverse=new Ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new zn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Zc),this.boundingBox.expandByPoint(Zc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Rn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Zc),this.boundingSphere.expandByPoint(Zc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tf.copy(this.boundingSphere),tf.applyMatrix4(s),e.ray.intersectsSphere(tf)!==!1&&(k0.copy(s).invert(),nf.copy(e.ray).applyMatrix4(k0),!(this.boundingBox!==null&&nf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,nf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===df?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Lm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;F0.fromBufferAttribute(s.attributes.skinIndex,e),O0.fromBufferAttribute(s.attributes.skinWeight,e),U0.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=O0.getComponent(r);if(o!==0){let a=F0.getComponent(r);B0.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(W_.copy(U0).applyMatrix4(B0),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},go=class extends wt{constructor(){super(),this.isBone=!0,this.type="Bone"}},pr=class extends qt{constructor(e=null,t=1,i=1,s,r,o,a,c,l=jt,u=jt,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},z0=new Ke,X_=new Ke,ba=class n{constructor(e=[],t=[]){this.uuid=$n(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ke;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:X_;z0.multiplyMatrices(a,t[r]),z0.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new pr(t,e,e,Sn,Qn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new go),this.bones.push(o),this.boneInverses.push(new Ke().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},Bs=class extends it{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},no=new Ke,V0=new Ke,Jc=[],H0=new zn,q_=new Ke,ia=new ut,sa=new Rn,mr=class extends ut{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Bs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,q_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,no),H0.copy(e.boundingBox).applyMatrix4(no),this.boundingBox.union(H0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,no),sa.copy(e.boundingSphere).applyMatrix4(no),this.boundingSphere.union(sa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ia.geometry=this.geometry,ia.material=this.material,ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sa.copy(this.boundingSphere),sa.applyMatrix4(i),e.ray.intersectsSphere(sa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,no),V0.multiplyMatrices(i,no),ia.matrixWorld=V0,ia.raycast(e,Jc);for(let o=0,a=Jc.length;o<a;o++){let c=Jc[o];c.instanceId=r,c.object=this,t.push(c)}Jc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Bs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new pr(new Float32Array(s*this.count),s,this.count,Zl,Qn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},sf=new P,Y_=new P,K_=new $e,Di=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=sf.subVectors(i,t).cross(Y_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(sf),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||K_.getNormalMatrix(e),s=this.coplanarPoint(sf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},rr=new Rn,Z_=new he(.5,.5),jc=new P,xo=class{constructor(e=new Di,t=new Di,i=new Di,s=new Di,r=new Di,o=new Di){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=mi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],g=r[9],x=r[10],p=r[11],S=r[12],b=r[13],y=r[14],E=r[15];if(s[0].setComponents(l-o,d-u,p-m,E-S).normalize(),s[1].setComponents(l+o,d+u,p+m,E+S).normalize(),s[2].setComponents(l+a,d+h,p+g,E+b).normalize(),s[3].setComponents(l-a,d-h,p-g,E-b).normalize(),i)s[4].setComponents(c,f,x,y).normalize(),s[5].setComponents(l-c,d-f,p-x,E-y).normalize();else if(s[4].setComponents(l-c,d-f,p-x,E-y).normalize(),t===mi)s[5].setComponents(l+c,d+f,p+x,E+y).normalize();else if(t===fa)s[5].setComponents(c,f,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rr)}intersectsSprite(e){rr.center.set(0,0,0);let t=Z_.distanceTo(e.center);return rr.radius=.7071067811865476+t,rr.applyMatrix4(e.matrixWorld),this.intersectsSphere(rr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(jc.x=s.normal.x>0?e.max.x:e.min.x,jc.y=s.normal.y>0?e.max.y:e.min.y,jc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(jc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ks=class extends bn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},_l=new P,yl=new P,G0=new Ke,ra=new dr,$c=new Rn,rf=new P,W0=new P,gr=class extends wt{constructor(e=new Ct,t=new ks){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)_l.fromBufferAttribute(t,s-1),yl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=_l.distanceTo(yl);e.setAttribute("lineDistance",new pt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$c.copy(i.boundingSphere),$c.applyMatrix4(s),$c.radius+=r,e.ray.intersectsSphere($c)===!1)return;G0.copy(s).invert(),ra.copy(e.ray).applyMatrix4(G0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let g=d,x=m-1;g<x;g+=l){let p=u.getX(g),S=u.getX(g+1),b=Qc(this,e,ra,c,p,S,g);b&&t.push(b)}if(this.isLineLoop){let g=u.getX(m-1),x=u.getX(d),p=Qc(this,e,ra,c,g,x,m-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let g=d,x=m-1;g<x;g+=l){let p=Qc(this,e,ra,c,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){let g=Qc(this,e,ra,c,m-1,d,m-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qc(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(_l.fromBufferAttribute(a,s),yl.fromBufferAttribute(a,r),t.distanceSqToSegment(_l,yl,rf,W0)>i)return;rf.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(rf);if(!(l<e.near||l>e.far))return{distance:l,point:W0.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var X0=new P,q0=new P,xr=class extends gr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)X0.fromBufferAttribute(t,s),q0.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+X0.distanceTo(q0);e.setAttribute("lineDistance",new pt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Sa=class extends gr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},_o=class extends bn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Y0=new Ke,_f=new dr,el=new Rn,tl=new P,Ta=class extends wt{constructor(e=new Ct,t=new _o){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),el.copy(i.boundingSphere),el.applyMatrix4(s),el.radius+=r,e.ray.intersectsSphere(el)===!1)return;Y0.copy(s).invert(),_f.copy(e.ray).applyMatrix4(Y0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,h=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,g=d;m<g;m++){let x=l.getX(m);tl.fromBufferAttribute(h,x),K0(tl,x,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=f,g=d;m<g;m++)tl.fromBufferAttribute(h,m),K0(tl,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function K0(n,e,t,i,s,r,o){let a=_f.distanceSqToPoint(n);if(a<t){let c=new P;_f.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var wa=class extends qt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=jt,this.minFilter=jt,this.generateMipmaps=!1,this.needsUpdate=!0}};var Ea=class extends qt{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Aa=class extends qt{constructor(e,t,i=Hs,s,r,o,a=jt,c=jt,l,u=ao,h=1){if(u!==ao&&u!==Ro)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new uo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ca=class extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Bi=class n extends Ct{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],m=0,g=[],x=i/2,p=0;S(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new pt(h,3)),this.setAttribute("normal",new pt(f,3)),this.setAttribute("uv",new pt(d,2));function S(){let y=new P,E=new P,R=0,A=(t-e)/i;for(let I=0;I<=r;I++){let M=[],_=I/r,w=_*(t-e)+e;for(let N=0;N<=s;N++){let V=N/s,G=V*c+a,W=Math.sin(G),B=Math.cos(G);E.x=w*W,E.y=-_*i+x,E.z=w*B,h.push(E.x,E.y,E.z),y.set(W,A,B).normalize(),f.push(y.x,y.y,y.z),d.push(V,1-_),M.push(m++)}g.push(M)}for(let I=0;I<s;I++)for(let M=0;M<r;M++){let _=g[M][I],w=g[M+1][I],N=g[M+1][I+1],V=g[M][I+1];(e>0||M!==0)&&(u.push(_,w,V),R+=3),(t>0||M!==r-1)&&(u.push(w,N,V),R+=3)}l.addGroup(p,R,0),p+=R}function b(y){let E=m,R=new he,A=new P,I=0,M=y===!0?e:t,_=y===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,x*_,0),f.push(0,_,0),d.push(.5,.5),m++;let w=m;for(let N=0;N<=s;N++){let G=N/s*c+a,W=Math.cos(G),B=Math.sin(G);A.x=M*B,A.y=x*_,A.z=M*W,h.push(A.x,A.y,A.z),f.push(0,_,0),R.x=W*.5+.5,R.y=B*.5*_+.5,d.push(R.x,R.y),m++}for(let N=0;N<s;N++){let V=E+N,G=w+N;y===!0?u.push(G,G+1,V):u.push(G+1,G,V),I+=3}l.addGroup(p,I,y===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var nl=new P,il=new P,of=new P,sl=new cs,Ra=class extends Ct{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(so*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],u=["a","b","c"],h=new Array(3),f={},d=[];for(let m=0;m<c;m+=3){o?(l[0]=o.getX(m),l[1]=o.getX(m+1),l[2]=o.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:g,b:x,c:p}=sl;if(g.fromBufferAttribute(a,l[0]),x.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),sl.getNormal(of),h[0]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,h[1]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,h[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let S=0;S<3;S++){let b=(S+1)%3,y=h[S],E=h[b],R=sl[u[S]],A=sl[u[b]],I=`${y}_${E}`,M=`${E}_${y}`;M in f&&f[M]?(of.dot(f[M].normal)<=r&&(d.push(R.x,R.y,R.z),d.push(A.x,A.y,A.z)),f[M]=null):I in f||(f[I]={index0:l[S],index1:l[b],normal:of.clone()})}}for(let m in f)if(f[m]){let{index0:g,index1:x}=f[m];nl.fromBufferAttribute(a,g),il.fromBufferAttribute(a,x),d.push(nl.x,nl.y,nl.z),d.push(il.x,il.y,il.z)}this.setAttribute("position",new pt(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],f=i[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new he:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new P,s=[],r=[],o=[],a=new P,c=new Ke;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(et(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(et(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},yo=class extends Vn{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new he){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},vl=class extends yo{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function qf(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var rl=new P,af=new qf,cf=new qf,lf=new qf,Ml=class extends Vn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new P){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(rl.subVectors(s[0],s[1]).add(s[0]),l=rl);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(rl.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=rl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d);g<1e-4&&(g=1),m<1e-4&&(m=g),x<1e-4&&(x=g),af.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,m,g,x),cf.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,m,g,x),lf.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,m,g,x)}else this.curveType==="catmullrom"&&(af.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),cf.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),lf.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return i.set(af.calc(c),cf.calc(c),lf.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Z0(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function J_(n,e){let t=1-n;return t*t*e}function j_(n,e){return 2*(1-n)*n*e}function $_(n,e){return n*n*e}function la(n,e,t,i){return J_(n,e)+j_(n,t)+$_(n,i)}function Q_(n,e){let t=1-n;return t*t*t*e}function ey(n,e){let t=1-n;return 3*t*t*n*e}function ty(n,e){return 3*(1-n)*n*n*e}function ny(n,e){return n*n*n*e}function ua(n,e,t,i,s){return Q_(n,e)+ey(n,t)+ty(n,i)+ny(n,s)}var Ia=class extends Vn{constructor(e=new he,t=new he,i=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new he){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ua(e,s.x,r.x,o.x,a.x),ua(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bl=class extends Vn{constructor(e=new P,t=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new P){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ua(e,s.x,r.x,o.x,a.x),ua(e,s.y,r.y,o.y,a.y),ua(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pa=class extends Vn{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sl=class extends Vn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},La=class extends Vn{constructor(e=new he,t=new he,i=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new he){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(la(e,s.x,r.x,o.x),la(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tl=class extends Vn{constructor(e=new P,t=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new P){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(la(e,s.x,r.x,o.x),la(e,s.y,r.y,o.y),la(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Da=class extends Vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Z0(a,c.x,l.x,u.x,h.x),Z0(a,c.y,l.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new he().fromArray(s))}return this}},yf=Object.freeze({__proto__:null,ArcCurve:vl,CatmullRomCurve3:Ml,CubicBezierCurve:Ia,CubicBezierCurve3:bl,EllipseCurve:yo,LineCurve:Pa,LineCurve3:Sl,QuadraticBezierCurve:La,QuadraticBezierCurve3:Tl,SplineCurve:Da}),wl=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yf[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new yf[s.type]().fromJSON(s))}return this}},Na=class extends wl{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Pa(this.currentPoint.clone(),new he(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new La(this.currentPoint.clone(),new he(e,t),new he(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Ia(this.currentPoint.clone(),new he(e,t),new he(i,s),new he(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Da(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let l=new yo(e,t,i,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},_r=class extends Na{constructor(e){super(e),this.uuid=$n(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Na().fromJSON(s))}return this}};function iy(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Km(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=cy(n,e,r,t)),n.length>80*t){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=t;f<s;f+=t){let d=n[f],m=n[f+1];d<a&&(a=d),m<c&&(c=m),d>u&&(u=d),m>h&&(h=m)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Ua(r,o,t,a,c,l,0),o}function Km(n,e,t,i,s){let r;if(s===yy(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=J0(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=J0(o/i|0,n[o],n[o+1],r);return r&&vo(r,r.next)&&(Oa(r),r=r.next),r}function yr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(vo(t,t.next)||Ut(t.prev,t,t.next)===0)){if(Oa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ua(n,e,t,i,s,r,o){if(!n)return;!o&&r&&dy(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?ry(n,i,s,r):sy(n)){e.push(c.i,n.i,l.i),Oa(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=oy(yr(n),e),Ua(n,e,t,i,s,r,2)):o===2&&ay(n,e,t,i,s,r):Ua(yr(n),e,t,i,s,r,1);break}}}function sy(n){let e=n.prev,t=n,i=n.next;if(Ut(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(s,r,o),h=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&aa(s,a,r,c,o,l,m.x,m.y)&&Ut(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function ry(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Ut(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,c,l),m=Math.min(u,h,f),g=Math.max(a,c,l),x=Math.max(u,h,f),p=vf(d,m,e,t,i),S=vf(g,x,e,t,i),b=n.prevZ,y=n.nextZ;for(;b&&b.z>=p&&y&&y.z<=S;){if(b.x>=d&&b.x<=g&&b.y>=m&&b.y<=x&&b!==s&&b!==o&&aa(a,u,c,h,l,f,b.x,b.y)&&Ut(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=d&&y.x<=g&&y.y>=m&&y.y<=x&&y!==s&&y!==o&&aa(a,u,c,h,l,f,y.x,y.y)&&Ut(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=g&&b.y>=m&&b.y<=x&&b!==s&&b!==o&&aa(a,u,c,h,l,f,b.x,b.y)&&Ut(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=S;){if(y.x>=d&&y.x<=g&&y.y>=m&&y.y<=x&&y!==s&&y!==o&&aa(a,u,c,h,l,f,y.x,y.y)&&Ut(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function oy(n,e){let t=n;do{let i=t.prev,s=t.next.next;!vo(i,s)&&Jm(i,t,t.next,s)&&Fa(i,s)&&Fa(s,i)&&(e.push(i.i,t.i,s.i),Oa(t),Oa(t.next),t=n=s),t=t.next}while(t!==n);return yr(t)}function ay(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&gy(o,a)){let c=jm(o,a);o=yr(o,o.next),c=yr(c,c.next),Ua(o,e,t,i,s,r,0),Ua(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function cy(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=Km(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(my(l))}s.sort(ly);for(let r=0;r<s.length;r++)t=uy(s[r],t);return t}function ly(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function uy(n,e){let t=hy(n,e);if(!t)return e;let i=jm(t,n);return yr(i,i.next),yr(t,t.next)}function hy(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(vo(n,t))return t;do{if(vo(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&Zm(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let h=Math.abs(s-t.y)/(i-t.x);Fa(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&fy(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function fy(n,e){return Ut(n.prev,n,e.prev)<0&&Ut(e.next,n,n.next)<0}function dy(n,e,t,i){let s=n;do s.z===0&&(s.z=vf(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,py(s)}function py(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function vf(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function my(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Zm(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function aa(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&Zm(n,e,t,i,s,r,o,a)}function gy(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!xy(n,e)&&(Fa(n,e)&&Fa(e,n)&&_y(n,e)&&(Ut(n.prev,n,e.prev)||Ut(n,e.prev,e))||vo(n,e)&&Ut(n.prev,n,n.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function vo(n,e){return n.x===e.x&&n.y===e.y}function Jm(n,e,t,i){let s=al(Ut(n,e,t)),r=al(Ut(n,e,i)),o=al(Ut(t,i,n)),a=al(Ut(t,i,e));return!!(s!==r&&o!==a||s===0&&ol(n,t,e)||r===0&&ol(n,i,e)||o===0&&ol(t,n,i)||a===0&&ol(t,e,i))}function ol(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function al(n){return n>0?1:n<0?-1:0}function xy(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Jm(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Fa(n,e){return Ut(n.prev,n,n.next)<0?Ut(n,e,n.next)>=0&&Ut(n,n.prev,e)>=0:Ut(n,e,n.prev)<0||Ut(n,n.next,e)<0}function _y(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function jm(n,e){let t=Mf(n.i,n.x,n.y),i=Mf(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function J0(n,e,t,i){let s=Mf(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Oa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Mf(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function yy(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var bf=class{static triangulate(e,t,i=2){return iy(e,t,i)}},ar=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];j0(e),$0(i,e);let o=e.length;t.forEach(j0);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,$0(i,t[c]);let a=bf.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function j0(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function $0(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Mo=class n extends Ct{constructor(e=new _r([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new pt(s,3)),this.setAttribute("uv",new pt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:vy,b,y=!1,E,R,A,I;p&&(b=p.getSpacedPoints(u),y=!0,f=!1,E=p.computeFrenetFrames(u,!1),R=new P,A=new P,I=new P),f||(x=0,d=0,m=0,g=0);let M=a.extractPoints(l),_=M.shape,w=M.holes;if(!ar.isClockWise(_)){_=_.reverse();for(let te=0,O=w.length;te<O;te++){let K=w[te];ar.isClockWise(K)&&(w[te]=K.reverse())}}function V(te){let K=10000000000000001e-36,ee=te[0];for(let de=1;de<=te.length;de++){let oe=de%te.length,me=te[oe],ze=me.x-ee.x,qe=me.y-ee.y,C=ze*ze+qe*qe,v=Math.max(Math.abs(me.x),Math.abs(me.y),Math.abs(ee.x),Math.abs(ee.y)),H=K*v*v;if(C<=H){te.splice(oe,1),de--;continue}ee=me}}V(_),w.forEach(V);let G=w.length,W=_;for(let te=0;te<G;te++){let O=w[te];_=_.concat(O)}function B(te,O,K){return O||console.error("THREE.ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(O,K)}let Q=_.length;function X(te,O,K){let ee,de,oe,me=te.x-O.x,ze=te.y-O.y,qe=K.x-te.x,C=K.y-te.y,v=me*me+ze*ze,H=me*C-ze*qe;if(Math.abs(H)>Number.EPSILON){let J=Math.sqrt(v),re=Math.sqrt(qe*qe+C*C),$=O.x-ze/J,Ue=O.y+me/J,ye=K.x-C/re,Le=K.y+qe/re,De=((ye-$)*C-(Le-Ue)*qe)/(me*C-ze*qe);ee=$+me*De-te.x,de=Ue+ze*De-te.y;let le=ee*ee+de*de;if(le<=2)return new he(ee,de);oe=Math.sqrt(le/2)}else{let J=!1;me>Number.EPSILON?qe>Number.EPSILON&&(J=!0):me<-Number.EPSILON?qe<-Number.EPSILON&&(J=!0):Math.sign(ze)===Math.sign(C)&&(J=!0),J?(ee=-ze,de=me,oe=Math.sqrt(v)):(ee=me,de=ze,oe=Math.sqrt(v/2))}return new he(ee/oe,de/oe)}let ne=[];for(let te=0,O=W.length,K=O-1,ee=te+1;te<O;te++,K++,ee++)K===O&&(K=0),ee===O&&(ee=0),ne[te]=X(W[te],W[K],W[ee]);let _e=[],U,ce=ne.concat();for(let te=0,O=G;te<O;te++){let K=w[te];U=[];for(let ee=0,de=K.length,oe=de-1,me=ee+1;ee<de;ee++,oe++,me++)oe===de&&(oe=0),me===de&&(me=0),U[ee]=X(K[ee],K[oe],K[me]);_e.push(U),ce=ce.concat(U)}let xe;if(x===0)xe=ar.triangulateShape(W,w);else{let te=[],O=[];for(let K=0;K<x;K++){let ee=K/x,de=d*Math.cos(ee*Math.PI/2),oe=m*Math.sin(ee*Math.PI/2)+g;for(let me=0,ze=W.length;me<ze;me++){let qe=B(W[me],ne[me],oe);Me(qe.x,qe.y,-de),ee===0&&te.push(qe)}for(let me=0,ze=G;me<ze;me++){let qe=w[me];U=_e[me];let C=[];for(let v=0,H=qe.length;v<H;v++){let J=B(qe[v],U[v],oe);Me(J.x,J.y,-de),ee===0&&C.push(J)}ee===0&&O.push(C)}}xe=ar.triangulateShape(te,O)}let ie=xe.length,Ee=m+g;for(let te=0;te<Q;te++){let O=f?B(_[te],ce[te],Ee):_[te];y?(A.copy(E.normals[0]).multiplyScalar(O.x),R.copy(E.binormals[0]).multiplyScalar(O.y),I.copy(b[0]).add(A).add(R),Me(I.x,I.y,I.z)):Me(O.x,O.y,0)}for(let te=1;te<=u;te++)for(let O=0;O<Q;O++){let K=f?B(_[O],ce[O],Ee):_[O];y?(A.copy(E.normals[te]).multiplyScalar(K.x),R.copy(E.binormals[te]).multiplyScalar(K.y),I.copy(b[te]).add(A).add(R),Me(I.x,I.y,I.z)):Me(K.x,K.y,h/u*te)}for(let te=x-1;te>=0;te--){let O=te/x,K=d*Math.cos(O*Math.PI/2),ee=m*Math.sin(O*Math.PI/2)+g;for(let de=0,oe=W.length;de<oe;de++){let me=B(W[de],ne[de],ee);Me(me.x,me.y,h+K)}for(let de=0,oe=w.length;de<oe;de++){let me=w[de];U=_e[de];for(let ze=0,qe=me.length;ze<qe;ze++){let C=B(me[ze],U[ze],ee);y?Me(C.x,C.y+b[u-1].y,b[u-1].x+K):Me(C.x,C.y,h+K)}}}q(),j();function q(){let te=s.length/3;if(f){let O=0,K=Q*O;for(let ee=0;ee<ie;ee++){let de=xe[ee];fe(de[2]+K,de[1]+K,de[0]+K)}O=u+x*2,K=Q*O;for(let ee=0;ee<ie;ee++){let de=xe[ee];fe(de[0]+K,de[1]+K,de[2]+K)}}else{for(let O=0;O<ie;O++){let K=xe[O];fe(K[2],K[1],K[0])}for(let O=0;O<ie;O++){let K=xe[O];fe(K[0]+Q*u,K[1]+Q*u,K[2]+Q*u)}}i.addGroup(te,s.length/3-te,0)}function j(){let te=s.length/3,O=0;ae(W,O),O+=W.length;for(let K=0,ee=w.length;K<ee;K++){let de=w[K];ae(de,O),O+=de.length}i.addGroup(te,s.length/3-te,1)}function ae(te,O){let K=te.length;for(;--K>=0;){let ee=K,de=K-1;de<0&&(de=te.length-1);for(let oe=0,me=u+x*2;oe<me;oe++){let ze=Q*oe,qe=Q*(oe+1),C=O+ee+ze,v=O+de+ze,H=O+de+qe,J=O+ee+qe;Ce(C,v,H,J)}}}function Me(te,O,K){c.push(te),c.push(O),c.push(K)}function fe(te,O,K){Fe(te),Fe(O),Fe(K);let ee=s.length/3,de=S.generateTopUV(i,s,ee-3,ee-2,ee-1);L(de[0]),L(de[1]),L(de[2])}function Ce(te,O,K,ee){Fe(te),Fe(O),Fe(ee),Fe(O),Fe(K),Fe(ee);let de=s.length/3,oe=S.generateSideWallUV(i,s,de-6,de-3,de-2,de-1);L(oe[0]),L(oe[1]),L(oe[3]),L(oe[1]),L(oe[2]),L(oe[3])}function Fe(te){s.push(c[te*3+0]),s.push(c[te*3+1]),s.push(c[te*3+2])}function L(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return My(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new yf[s.type]().fromJSON(s)),new n(i,e.options)}},vy={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],u=e[s*3+1];return[new he(r,o),new he(a,c),new he(l,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],g=e[r*3],x=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new he(o,1-c),new he(l,1-h),new he(f,1-m),new he(g,1-p)]:[new he(a,1-c),new he(u,1-h),new he(d,1-m),new he(x,1-p)]}};function My(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var bo=class n extends Ct{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=et(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,h=new P,f=new he,d=new P,m=new P,g=new P,x=0,p=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:x=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,d.x=p*1,d.y=-x,d.z=p*0,g.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(g.x,g.y,g.z);break;default:x=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,d.x=p*1,d.y=-x,d.z=p*0,m.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),c.push(d.x,d.y,d.z),g.copy(m)}for(let S=0;S<=t;S++){let b=i+S*u*s,y=Math.sin(b),E=Math.cos(b);for(let R=0;R<=e.length-1;R++){h.x=e[R].x*y,h.y=e[R].y,h.z=e[R].x*E,o.push(h.x,h.y,h.z),f.x=S/t,f.y=R/(e.length-1),a.push(f.x,f.y);let A=c[3*R+0]*y,I=c[3*R+1],M=c[3*R+0]*E;l.push(A,I,M)}}for(let S=0;S<t;S++)for(let b=0;b<e.length-1;b++){let y=b+S*e.length,E=y,R=y+e.length,A=y+e.length+1,I=y+1;r.push(E,R,I),r.push(A,I,R)}this.setIndex(r),this.setAttribute("position",new pt(o,3)),this.setAttribute("uv",new pt(a,2)),this.setAttribute("normal",new pt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Hn=class n extends Ct{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,d=[],m=[],g=[],x=[];for(let p=0;p<u;p++){let S=p*f-o;for(let b=0;b<l;b++){let y=b*h-r;m.push(y,-S,0),g.push(0,0,1),x.push(b/a),x.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<a;S++){let b=S+l*p,y=S+l*(p+1),E=S+1+l*(p+1),R=S+1+l*p;d.push(b,y,R),d.push(y,E,R)}this.setIndex(d),this.setAttribute("position",new pt(m,3)),this.setAttribute("normal",new pt(g,3)),this.setAttribute("uv",new pt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var zs=class n extends Ct{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new P,f=new P,d=[],m=[],g=[],x=[];for(let p=0;p<=i;p++){let S=[],b=p/i,y=0;p===0&&o===0?y=.5/t:p===i&&c===Math.PI&&(y=-.5/t);for(let E=0;E<=t;E++){let R=E/t;h.x=-e*Math.cos(s+R*r)*Math.sin(o+b*a),h.y=e*Math.cos(o+b*a),h.z=e*Math.sin(s+R*r)*Math.sin(o+b*a),m.push(h.x,h.y,h.z),f.copy(h).normalize(),g.push(f.x,f.y,f.z),x.push(R+y,1-b),S.push(l++)}u.push(S)}for(let p=0;p<i;p++)for(let S=0;S<t;S++){let b=u[p][S+1],y=u[p][S],E=u[p+1][S],R=u[p+1][S+1];(p!==0||o>0)&&d.push(b,y,R),(p!==i-1||c<Math.PI)&&d.push(y,E,R)}this.setIndex(d),this.setAttribute("position",new pt(m,3)),this.setAttribute("normal",new pt(g,3)),this.setAttribute("uv",new pt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ba=class n extends Ct{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new P,h=new P,f=new P;for(let d=0;d<=i;d++)for(let m=0;m<=s;m++){let g=m/s*r,x=d/i*Math.PI*2;h.x=(e+t*Math.cos(x))*Math.cos(g),h.y=(e+t*Math.cos(x))*Math.sin(g),h.z=t*Math.sin(x),a.push(h.x,h.y,h.z),u.x=e*Math.cos(g),u.y=e*Math.sin(g),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(m/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=s;m++){let g=(s+1)*d+m-1,x=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,S=(s+1)*d+m;o.push(g,x,S),o.push(x,p,S)}this.setIndex(o),this.setAttribute("position",new pt(a,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var $t=class extends bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Au,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},In=class extends $t{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var So=class extends bn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Au,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=Hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},El=class extends bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Al=class extends bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function cl(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function by(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Sy(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Q0(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=n[a+c]}return s}function $m(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var fs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Cl=class extends fs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pf,endingEnd:pf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case mf:r=e,a=2*t-i;break;case gf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case mf:o=e,c=2*i-t;break;case gf:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),g=m*m,x=g*m,p=-f*x+2*f*g-f*m,S=(1+f)*x+(-1.5-2*f)*g+(-.5+f)*m+1,b=(-1-d)*x+(1.5+d)*g+.5*m,y=d*x-d*g;for(let E=0;E!==a;++E)r[E]=p*o[u+E]+S*o[l+E]+b*o[c+E]+y*o[h+E];return r}},Rl=class extends fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},Il=class extends fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Pn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cl(t,this.TimeBufferType),this.values=cl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:cl(e.times,Array),values:cl(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ur:t=this.InterpolantFactoryMethodDiscrete;break;case hr:t=this.InterpolantFactoryMethodLinear;break;case ll:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ur;case this.InterpolantFactoryMethodLinear:return hr;case this.InterpolantFactoryMethodSmooth:return ll}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&by(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ll,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*i,f=h-i,d=h+i;for(let m=0;m!==i;++m){let g=t[h+m];if(g!==t[f+m]||g!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=hr;var ds=class extends Pn{constructor(e,t,i){super(e,t,i)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=ur;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends Pn{constructor(e,t,i,s){super(e,t,i,s)}};ka.prototype.ValueTypeName="color";var ki=class extends Pn{constructor(e,t,i,s){super(e,t,i,s)}};ki.prototype.ValueTypeName="number";var Pl=class extends fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)vt.slerpFlat(r,0,o,l-a,o,l,c);return r}},zi=class extends Pn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Pl(this.times,this.values,this.getValueSize(),e)}};zi.prototype.ValueTypeName="quaternion";zi.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Pn{constructor(e,t,i){super(e,t,i)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=ur;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends Pn{constructor(e,t,i,s){super(e,t,i,s)}};Vi.prototype.ValueTypeName="vector";var za=class{constructor(e="",t=-1,i=[],s=Dm){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=$n(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(wy(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(Pn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=Sy(c);c=Q0(c,1,u),l=Q0(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new ki(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(h,f,d,m,g){if(d.length!==0){let x=[],p=[];$m(d,x,p,m),x.length!==0&&g.push(new h(f,x,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let g=0;g<f[m].morphTargets.length;g++)d[f[m].morphTargets[g]]=-1;for(let g in d){let x=[],p=[];for(let S=0;S!==f[m].morphTargets.length;++S){let b=f[m];x.push(b.time),p.push(b.morphTarget===g?1:0)}s.push(new ki(".morphTargetInfluence["+g+"]",x,p))}c=d.length*o}else{let d=".bones["+t[h].name+"]";i(Vi,d+".position",f,"pos",s),i(zi,d+".quaternion",f,"rot",s),i(Vi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Ty(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ki;case"vector":case"vector2":case"vector3":case"vector4":return Vi;case"color":return ka;case"quaternion":return zi;case"bool":case"boolean":return ds;case"string":return ps}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function wy(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Ty(n.type);if(n.times===void 0){let t=[],i=[];$m(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var Ui={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Ll=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],m=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Qm=new Ll,Hi=class{constructor(e){this.manager=e!==void 0?e:Qm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Hi.DEFAULT_MATERIAL_NAME="__DEFAULT";var as={},Sf=class extends Error{constructor(e,t){super(e),this.response=t}},To=class extends Hi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ui.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(as[e]!==void 0){as[e].push({onLoad:t,onProgress:i,onError:s});return}as[e]=[],as[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=as[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,g=0,x=new ReadableStream({start(p){S();function S(){h.read().then(({done:b,value:y})=>{if(b)p.close();else{g+=y.byteLength;let E=new ProgressEvent("progress",{lengthComputable:m,loaded:g,total:d});for(let R=0,A=u.length;R<A;R++){let I=u[R];I.onProgress&&I.onProgress(E)}p.enqueue(y),S()}},b=>{p.error(b)})}}});return new Response(x)}else throw new Sf(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{Ui.add(`file:${e}`,l);let u=as[e];delete as[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=as[e];if(u===void 0)throw this.manager.itemError(e),l;delete as[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var io=new WeakMap,Dl=class extends Hi{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ui.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=io.get(o);h===void 0&&(h=[],io.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=co("img");function c(){u(),t&&t(this);let h=io.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}io.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),Ui.remove(`image:${e}`);let f=io.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(h)}io.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ui.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var vr=class extends Hi{constructor(e){super(e)}load(e,t,i,s){let r=new qt,o=new Dl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Mr=class extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Va=class extends Mr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},uf=new Ke,em=new P,tm=new P,Ha=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=_i,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xo,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;em.setFromMatrixPosition(e.matrixWorld),t.position.copy(em),tm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tm),t.updateMatrixWorld(),uf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(uf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Tf=class extends Ha{constructor(){super(new Xt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=fr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ga=class extends Mr{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Tf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},nm=new Ke,oa=new P,hf=new P,wf=class extends Ha{constructor(){super(new Xt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new he(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),oa.setFromMatrixPosition(e.matrixWorld),i.position.copy(oa),hf.copy(i.position),hf.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(hf),i.updateMatrixWorld(),s.makeTranslation(-oa.x,-oa.y,-oa.z),nm.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nm,i.coordinateSystem,i.reversedDepth)}},Wa=class extends Mr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new wf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ms=class extends _a{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ef=class extends Ha{constructor(){super(new ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vs=class extends Mr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new Ef}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var gs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var ff=new WeakMap,Xa=class extends Hi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ui.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(ff.has(o)===!0)s&&s(ff.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ui.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),ff.set(c,l),Ui.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ui.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Nl=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Yf="\\[\\]\\.:\\/",Ey=new RegExp("["+Yf+"]","g"),Kf="[^"+Yf+"]",Ay="[^"+Yf.replace("\\.","")+"]",Cy=/((?:WC+[\/:])*)/.source.replace("WC",Kf),Ry=/(WCOD+)?/.source.replace("WCOD",Ay),Iy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kf),Py=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kf),Ly=new RegExp("^"+Cy+Ry+Iy+Py+"$"),Dy=["material","materials","bones","map"],Af=class{constructor(e,t,i){let s=i||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},St=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ey,"")}static parseTrackName(e){let t=Ly.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Dy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=Af;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var H2=new Float32Array(1);function Zf(n,e,t,i){let s=Ny(i);switch(t){case Ff:return n*e;case Zl:return n*e/s.components*s.byteLength;case Jl:return n*e/s.components*s.byteLength;case Bf:return n*e*2/s.components*s.byteLength;case jl:return n*e*2/s.components*s.byteLength;case Of:return n*e*3/s.components*s.byteLength;case Sn:return n*e*4/s.components*s.byteLength;case $l:return n*e*4/s.components*s.byteLength;case Za:case Ja:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ja:case $a:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case eu:case nu:return Math.max(n,16)*Math.max(e,8)/4;case Ql:case tu:return Math.max(n,8)*Math.max(e,8)/2;case iu:case su:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ru:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ou:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case au:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case cu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case lu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case uu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case hu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case fu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case du:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case pu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case mu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case gu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case xu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case _u:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case yu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case vu:case Mu:case bu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Su:case Tu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case wu:case Eu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ny(n){switch(n){case _i:case Lf:return{byteLength:1,components:1};case Ao:case Df:case Gs:return{byteLength:2,components:1};case Yl:case Kl:return{byteLength:2,components:4};case Hs:case ql:case Qn:return{byteLength:4,components:1};case Nf:case Uf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Sg(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Fy(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){let m=h[f],g=h[d];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++f,h[f]=g)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){let g=h[d];n.bufferSubData(l,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Oy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,By=`#ifdef USE_ALPHAHASH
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
#endif`,ky=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gy=`#ifdef USE_AOMAP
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
#endif`,Wy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xy=`#ifdef USE_BATCHING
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
#endif`,qy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ky=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jy=`#ifdef USE_IRIDESCENCE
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
#endif`,jy=`#ifdef USE_BUMPMAP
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
#endif`,$y=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ev=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,iv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ov=`#define PI 3.141592653589793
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
} // validated`,av=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cv=`vec3 transformedNormal = objectNormal;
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
#endif`,lv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dv="gl_FragColor = linearToOutputTexel( gl_FragColor );",pv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mv=`#ifdef USE_ENVMAP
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
#endif`,gv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xv=`#ifdef USE_ENVMAP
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
#endif`,_v=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yv=`#ifdef USE_ENVMAP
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
#endif`,vv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tv=`#ifdef USE_GRADIENTMAP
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
}`,wv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ev=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cv=`uniform bool receiveShadow;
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
#endif`,Rv=`#ifdef USE_ENVMAP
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
#endif`,Iv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nv=`PhysicalMaterial material;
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
#endif`,Uv=`struct PhysicalMaterial {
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
}`,Fv=`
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
#endif`,Ov=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qv=`#if defined( USE_POINTS_UV )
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
#endif`,Yv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$v=`#ifdef USE_MORPHTARGETS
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
#endif`,Qv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rM=`#ifdef USE_NORMALMAP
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
#endif`,oM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,aM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,uM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_M=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,MM=`float getShadowMask() {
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
}`,bM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,SM=`#ifdef USE_SKINNING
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
#endif`,TM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wM=`#ifdef USE_SKINNING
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
#endif`,EM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,AM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,CM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,RM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,IM=`#ifdef USE_TRANSMISSION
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
#endif`,PM=`#ifdef USE_TRANSMISSION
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
#endif`,LM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,DM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,NM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,UM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,FM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,OM=`uniform sampler2D t2D;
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
}`,BM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,VM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HM=`#include <common>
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
}`,GM=`#if DEPTH_PACKING == 3200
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
}`,WM=`#define DISTANCE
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
}`,XM=`#define DISTANCE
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
}`,qM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,YM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,KM=`uniform float scale;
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
}`,ZM=`uniform vec3 diffuse;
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
}`,JM=`#include <common>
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
}`,jM=`uniform vec3 diffuse;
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
}`,$M=`#define LAMBERT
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
}`,QM=`#define LAMBERT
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
}`,eb=`#define MATCAP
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
}`,tb=`#define MATCAP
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
}`,nb=`#define NORMAL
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
}`,ib=`#define NORMAL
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
}`,sb=`#define PHONG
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
}`,rb=`#define PHONG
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
}`,ob=`#define STANDARD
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
}`,ab=`#define STANDARD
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
}`,cb=`#define TOON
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
}`,lb=`#define TOON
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
}`,ub=`uniform float size;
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
}`,hb=`uniform vec3 diffuse;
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
}`,fb=`#include <common>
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
}`,db=`uniform vec3 color;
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
}`,pb=`uniform float rotation;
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
}`,mb=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Oy,alphahash_pars_fragment:By,alphamap_fragment:ky,alphamap_pars_fragment:zy,alphatest_fragment:Vy,alphatest_pars_fragment:Hy,aomap_fragment:Gy,aomap_pars_fragment:Wy,batching_pars_vertex:Xy,batching_vertex:qy,begin_vertex:Yy,beginnormal_vertex:Ky,bsdfs:Zy,iridescence_fragment:Jy,bumpmap_pars_fragment:jy,clipping_planes_fragment:$y,clipping_planes_pars_fragment:Qy,clipping_planes_pars_vertex:ev,clipping_planes_vertex:tv,color_fragment:nv,color_pars_fragment:iv,color_pars_vertex:sv,color_vertex:rv,common:ov,cube_uv_reflection_fragment:av,defaultnormal_vertex:cv,displacementmap_pars_vertex:lv,displacementmap_vertex:uv,emissivemap_fragment:hv,emissivemap_pars_fragment:fv,colorspace_fragment:dv,colorspace_pars_fragment:pv,envmap_fragment:mv,envmap_common_pars_fragment:gv,envmap_pars_fragment:xv,envmap_pars_vertex:_v,envmap_physical_pars_fragment:Rv,envmap_vertex:yv,fog_vertex:vv,fog_pars_vertex:Mv,fog_fragment:bv,fog_pars_fragment:Sv,gradientmap_pars_fragment:Tv,lightmap_pars_fragment:wv,lights_lambert_fragment:Ev,lights_lambert_pars_fragment:Av,lights_pars_begin:Cv,lights_toon_fragment:Iv,lights_toon_pars_fragment:Pv,lights_phong_fragment:Lv,lights_phong_pars_fragment:Dv,lights_physical_fragment:Nv,lights_physical_pars_fragment:Uv,lights_fragment_begin:Fv,lights_fragment_maps:Ov,lights_fragment_end:Bv,logdepthbuf_fragment:kv,logdepthbuf_pars_fragment:zv,logdepthbuf_pars_vertex:Vv,logdepthbuf_vertex:Hv,map_fragment:Gv,map_pars_fragment:Wv,map_particle_fragment:Xv,map_particle_pars_fragment:qv,metalnessmap_fragment:Yv,metalnessmap_pars_fragment:Kv,morphinstance_vertex:Zv,morphcolor_vertex:Jv,morphnormal_vertex:jv,morphtarget_pars_vertex:$v,morphtarget_vertex:Qv,normal_fragment_begin:eM,normal_fragment_maps:tM,normal_pars_fragment:nM,normal_pars_vertex:iM,normal_vertex:sM,normalmap_pars_fragment:rM,clearcoat_normal_fragment_begin:oM,clearcoat_normal_fragment_maps:aM,clearcoat_pars_fragment:cM,iridescence_pars_fragment:lM,opaque_fragment:uM,packing:hM,premultiplied_alpha_fragment:fM,project_vertex:dM,dithering_fragment:pM,dithering_pars_fragment:mM,roughnessmap_fragment:gM,roughnessmap_pars_fragment:xM,shadowmap_pars_fragment:_M,shadowmap_pars_vertex:yM,shadowmap_vertex:vM,shadowmask_pars_fragment:MM,skinbase_vertex:bM,skinning_pars_vertex:SM,skinning_vertex:TM,skinnormal_vertex:wM,specularmap_fragment:EM,specularmap_pars_fragment:AM,tonemapping_fragment:CM,tonemapping_pars_fragment:RM,transmission_fragment:IM,transmission_pars_fragment:PM,uv_pars_fragment:LM,uv_pars_vertex:DM,uv_vertex:NM,worldpos_vertex:UM,background_vert:FM,background_frag:OM,backgroundCube_vert:BM,backgroundCube_frag:kM,cube_vert:zM,cube_frag:VM,depth_vert:HM,depth_frag:GM,distanceRGBA_vert:WM,distanceRGBA_frag:XM,equirect_vert:qM,equirect_frag:YM,linedashed_vert:KM,linedashed_frag:ZM,meshbasic_vert:JM,meshbasic_frag:jM,meshlambert_vert:$M,meshlambert_frag:QM,meshmatcap_vert:eb,meshmatcap_frag:tb,meshnormal_vert:nb,meshnormal_frag:ib,meshphong_vert:sb,meshphong_frag:rb,meshphysical_vert:ob,meshphysical_frag:ab,meshtoon_vert:cb,meshtoon_frag:lb,points_vert:ub,points_frag:hb,shadow_vert:fb,shadow_frag:db,sprite_vert:pb,sprite_frag:mb},Se={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Wi={basic:{uniforms:pn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:pn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Be(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:pn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:pn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:pn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Be(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:pn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:pn([Se.points,Se.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:pn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:pn([Se.common,Se.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:pn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:pn([Se.sprite,Se.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:pn([Se.common,Se.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:pn([Se.lights,Se.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Wi.physical={uniforms:pn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var Cu={r:0,b:0,g:0},Er=new sn,gb=new Ke;function xb(n,e,t,i,s,r,o){let a=new Be(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function m(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function g(b){let y=!1,E=m(b);E===null?p(a,c):E&&E.isColor&&(p(E,1),y=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(b,y){let E=m(y);E&&(E.isCubeTexture||E.mapping===Ka)?(u===void 0&&(u=new ut(new Kt(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:wr(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Er.copy(y.backgroundRotation),Er.x*=-1,Er.y*=-1,Er.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Er.y*=-1,Er.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(gb.makeRotationFromEuler(Er)),u.material.toneMapped=at.getTransfer(E.colorSpace)!==gt,(h!==E||f!==E.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=E,f=E.version,d=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new ut(new Hn(2,2),new dn({name:"BackgroundMaterial",uniforms:wr(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=at.getTransfer(E.colorSpace)!==gt,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||f!==E.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=E,f=E.version,d=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,y){b.getRGB(Cu,Xf(n)),i.buffers.color.setClear(Cu.r,Cu.g,Cu.b,y,o)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(a,c)},render:g,addToRenderList:x,dispose:S}}function _b(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(_,w,N,V,G){let W=!1,B=h(V,N,w);r!==B&&(r=B,l(r.object)),W=d(_,V,N,G),W&&m(_,V,N,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,y(_,w,N,V),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return n.createVertexArray()}function l(_){return n.bindVertexArray(_)}function u(_){return n.deleteVertexArray(_)}function h(_,w,N){let V=N.wireframe===!0,G=i[_.id];G===void 0&&(G={},i[_.id]=G);let W=G[w.id];W===void 0&&(W={},G[w.id]=W);let B=W[V];return B===void 0&&(B=f(c()),W[V]=B),B}function f(_){let w=[],N=[],V=[];for(let G=0;G<t;G++)w[G]=0,N[G]=0,V[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:N,attributeDivisors:V,object:_,attributes:{},index:null}}function d(_,w,N,V){let G=r.attributes,W=w.attributes,B=0,Q=N.getAttributes();for(let X in Q)if(Q[X].location>=0){let _e=G[X],U=W[X];if(U===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(U=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(U=_.instanceColor)),_e===void 0||_e.attribute!==U||U&&_e.data!==U.data)return!0;B++}return r.attributesNum!==B||r.index!==V}function m(_,w,N,V){let G={},W=w.attributes,B=0,Q=N.getAttributes();for(let X in Q)if(Q[X].location>=0){let _e=W[X];_e===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(_e=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(_e=_.instanceColor));let U={};U.attribute=_e,_e&&_e.data&&(U.data=_e.data),G[X]=U,B++}r.attributes=G,r.attributesNum=B,r.index=V}function g(){let _=r.newAttributes;for(let w=0,N=_.length;w<N;w++)_[w]=0}function x(_){p(_,0)}function p(_,w){let N=r.newAttributes,V=r.enabledAttributes,G=r.attributeDivisors;N[_]=1,V[_]===0&&(n.enableVertexAttribArray(_),V[_]=1),G[_]!==w&&(n.vertexAttribDivisor(_,w),G[_]=w)}function S(){let _=r.newAttributes,w=r.enabledAttributes;for(let N=0,V=w.length;N<V;N++)w[N]!==_[N]&&(n.disableVertexAttribArray(N),w[N]=0)}function b(_,w,N,V,G,W,B){B===!0?n.vertexAttribIPointer(_,w,N,G,W):n.vertexAttribPointer(_,w,N,V,G,W)}function y(_,w,N,V){g();let G=V.attributes,W=N.getAttributes(),B=w.defaultAttributeValues;for(let Q in W){let X=W[Q];if(X.location>=0){let ne=G[Q];if(ne===void 0&&(Q==="instanceMatrix"&&_.instanceMatrix&&(ne=_.instanceMatrix),Q==="instanceColor"&&_.instanceColor&&(ne=_.instanceColor)),ne!==void 0){let _e=ne.normalized,U=ne.itemSize,ce=e.get(ne);if(ce===void 0)continue;let xe=ce.buffer,ie=ce.type,Ee=ce.bytesPerElement,q=ie===n.INT||ie===n.UNSIGNED_INT||ne.gpuType===ql;if(ne.isInterleavedBufferAttribute){let j=ne.data,ae=j.stride,Me=ne.offset;if(j.isInstancedInterleavedBuffer){for(let fe=0;fe<X.locationSize;fe++)p(X.location+fe,j.meshPerAttribute);_.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let fe=0;fe<X.locationSize;fe++)x(X.location+fe);n.bindBuffer(n.ARRAY_BUFFER,xe);for(let fe=0;fe<X.locationSize;fe++)b(X.location+fe,U/X.locationSize,ie,_e,ae*Ee,(Me+U/X.locationSize*fe)*Ee,q)}else{if(ne.isInstancedBufferAttribute){for(let j=0;j<X.locationSize;j++)p(X.location+j,ne.meshPerAttribute);_.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let j=0;j<X.locationSize;j++)x(X.location+j);n.bindBuffer(n.ARRAY_BUFFER,xe);for(let j=0;j<X.locationSize;j++)b(X.location+j,U/X.locationSize,ie,_e,U*Ee,U/X.locationSize*j*Ee,q)}}else if(B!==void 0){let _e=B[Q];if(_e!==void 0)switch(_e.length){case 2:n.vertexAttrib2fv(X.location,_e);break;case 3:n.vertexAttrib3fv(X.location,_e);break;case 4:n.vertexAttrib4fv(X.location,_e);break;default:n.vertexAttrib1fv(X.location,_e)}}}}S()}function E(){I();for(let _ in i){let w=i[_];for(let N in w){let V=w[N];for(let G in V)u(V[G].object),delete V[G];delete w[N]}delete i[_]}}function R(_){if(i[_.id]===void 0)return;let w=i[_.id];for(let N in w){let V=w[N];for(let G in V)u(V[G].object),delete V[G];delete w[N]}delete i[_.id]}function A(_){for(let w in i){let N=i[w];if(N[_.id]===void 0)continue;let V=N[_.id];for(let G in V)u(V[G].object),delete V[G];delete N[_.id]}}function I(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:R,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:x,disableUnusedAttributes:S}}function yb(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];t.update(d,i,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,u,0,f,0,h);let m=0;for(let g=0;g<h;g++)m+=u[g]*f[g];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function vb(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Sn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let I=A===Gs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==_i&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Qn&&!I)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:E,maxSamples:R}}function Mb(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Di,a=new $e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let m=h.clippingPlanes,g=h.clipIntersection,x=h.clipShadows,p=n.get(h);if(!s||m===null||m.length===0||r&&!x)r?u(null):l();else{let S=r?0:i,b=S*4,y=p.clippingState||null;c.value=y,y=u(m,f,b,d);for(let E=0;E!==b;++E)y[E]=t[E];p.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,m){let g=h!==null?h.length:0,x=null;if(g!==0){if(x=c.value,m!==!0||x===null){let p=d+g*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(x===null||x.length<p)&&(x=new Float32Array(p));for(let b=0,y=d;b!==g;++b,y+=4)o.copy(h[b]).applyMatrix4(S,a),o.normal.toArray(x,y),x[y+3]=o.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,x}}function bb(n){let e=new WeakMap;function t(o,a){return a===wo?o.mapping=br:a===Wl&&(o.mapping=Sr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===wo||a===Wl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new xl(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Lo=4,eg=[.125,.215,.35,.446,.526,.582],Rr=20,Jf=new ms,tg=new Be,jf=null,$f=0,Qf=0,ed=!1,Cr=(1+Math.sqrt(5))/2,Po=1/Cr,ng=[new P(-Cr,Po,0),new P(Cr,Po,0),new P(-Po,0,Cr),new P(Po,0,Cr),new P(0,Cr,-Po),new P(0,Cr,Po),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Sb=new P,Pu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Sb}=r;jf=this._renderer.getRenderTarget(),$f=this._renderer.getActiveCubeFace(),Qf=this._renderer.getActiveMipmapLevel(),ed=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(jf,$f,Qf),this._renderer.xr.enabled=ed,e.scissorTest=!1,Ru(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===br||e.mapping===Sr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),jf=this._renderer.getRenderTarget(),$f=this._renderer.getActiveCubeFace(),Qf=this._renderer.getActiveMipmapLevel(),ed=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:an,minFilter:an,generateMipmaps:!1,type:Gs,format:Sn,colorSpace:cn,depthBuffer:!1},s=ig(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ig(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Tb(r)),this._blurMaterial=wb(r,e,t)}return s}_compileMaterial(e){let t=new ut(this._lodPlanes[0],e);this._renderer.compile(t,Jf)}_sceneToCubeUV(e,t,i,s,r){let c=new Xt(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(tg),h.toneMapping=_s,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let g=new Yt({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),x=new ut(new Kt,g),p=!1,S=e.background;S?S.isColor&&(g.color.copy(S),e.background=null,p=!0):(g.color.copy(tg),p=!0);for(let b=0;b<6;b++){let y=b%3;y===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[b],r.y,r.z)):y===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[b]));let E=this._cubeSize;Ru(s,y*E,b>2?E:0,E,E),h.setRenderTarget(s),p&&h.render(x,c),h.render(e,c)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=S}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===br||e.mapping===Sr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=rg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sg());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ut(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Ru(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Jf)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ng[(s-r-1)%ng.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new ut(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Rr-1),g=r/m,x=isFinite(r)?1+Math.floor(u*g):Rr;x>Rr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Rr}`);let p=[],S=0;for(let A=0;A<Rr;++A){let I=A/g,M=Math.exp(-I*I/2);p.push(M),A===0?S+=M:A<x&&(S+=2*M)}for(let A=0;A<p.length;A++)p[A]=p[A]/S;f.envMap.value=e.texture,f.samples.value=x,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=m,f.mipInt.value=b-i;let y=this._sizeLods[s],E=3*y*(s>b-Lo?s-b+Lo:0),R=4*(this._cubeSize-y);Ru(t,E,R,3*y,2*y),c.setRenderTarget(t),c.render(h,Jf)}};function Tb(n){let e=[],t=[],i=[],s=n,r=n-Lo+1+eg.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-Lo?c=eg[o-n+Lo-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,g=3,x=2,p=1,S=new Float32Array(g*m*d),b=new Float32Array(x*m*d),y=new Float32Array(p*m*d);for(let R=0;R<d;R++){let A=R%3*2/3-1,I=R>2?0:-1,M=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];S.set(M,g*m*R),b.set(f,x*m*R);let _=[R,R,R,R,R,R];y.set(_,p*m*R)}let E=new Ct;E.setAttribute("position",new it(S,g)),E.setAttribute("uv",new it(b,x)),E.setAttribute("faceIndex",new it(y,p)),e.push(E),s>Lo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function ig(n,e,t){let i=new Oi(n,e,t);return i.texture.mapping=Ka,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ru(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function wb(n,e,t){let i=new Float32Array(Rr),s=new P(0,1,0);return new dn({name:"SphericalGaussianBlur",defines:{n:Rr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ud(),fragmentShader:`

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
		`,blending:xs,depthTest:!1,depthWrite:!1})}function sg(){return new dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ud(),fragmentShader:`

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
		`,blending:xs,depthTest:!1,depthWrite:!1})}function rg(){return new dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ud(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xs,depthTest:!1,depthWrite:!1})}function ud(){return`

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
	`}function Eb(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===wo||c===Wl,u=c===br||c===Sr;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Pu(n)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new Pu(n)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Ab(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&lo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Cb(n,e,t,i){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,m=h.attributes.position,g=0;if(d!==null){let S=d.array;g=d.version;for(let b=0,y=S.length;b<y;b+=3){let E=S[b+0],R=S[b+1],A=S[b+2];f.push(E,R,R,A,A,E)}}else if(m!==void 0){let S=m.array;g=m.version;for(let b=0,y=S.length/3-1;b<y;b+=3){let E=b+0,R=b+1,A=b+2;f.push(E,R,R,A,A,E)}}else return;let x=new(Wf(f)?xa:ga)(f,1);x.version=g;let p=r.get(h);p&&e.remove(p),r.set(h,x)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Rb(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function l(f,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,f*o,m),t.update(d,i,m))}function u(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,m);let x=0;for(let p=0;p<m;p++)x+=d[p];t.update(x,i,1)}function h(f,d,m,g){if(m===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],g[p]);else{x.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,g,0,m);let p=0;for(let S=0;S<m;S++)p+=d[S]*g[S];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Ib(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Pb(n,e,t){let i=new WeakMap,s=new lt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let M=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],b=0;d===!0&&(b=1),m===!0&&(b=2),g===!0&&(b=3);let y=a.attributes.position.count*b,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let R=new Float32Array(y*E*4*h),A=new da(R,y,E,h);A.type=Qn,A.needsUpdate=!0;let I=b*4;for(let _=0;_<h;_++){let w=x[_],N=p[_],V=S[_],G=y*E*4*_;for(let W=0;W<w.count;W++){let B=W*I;d===!0&&(s.fromBufferAttribute(w,W),R[G+B+0]=s.x,R[G+B+1]=s.y,R[G+B+2]=s.z,R[G+B+3]=0),m===!0&&(s.fromBufferAttribute(N,W),R[G+B+4]=s.x,R[G+B+5]=s.y,R[G+B+6]=s.z,R[G+B+7]=0),g===!0&&(s.fromBufferAttribute(V,W),R[G+B+8]=s.x,R[G+B+9]=s.y,R[G+B+10]=s.z,R[G+B+11]=V.itemSize===4?s.w:1)}}f={count:h,texture:A,size:new he(y,E)},i.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Lb(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Tg=new qt,og=new Aa(1,1),wg=new da,Eg=new ml,Ag=new ya,ag=[],cg=[],lg=new Float32Array(16),ug=new Float32Array(9),hg=new Float32Array(4);function No(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=ag[s];if(r===void 0&&(r=new Float32Array(s),ag[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function en(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Du(n,e){let t=cg[e];t===void 0&&(t=new Int32Array(e),cg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Db(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Nb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2fv(this.addr,e),en(t,e)}}function Ub(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;n.uniform3fv(this.addr,e),en(t,e)}}function Fb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4fv(this.addr,e),en(t,e)}}function Ob(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;hg.set(i),n.uniformMatrix2fv(this.addr,!1,hg),en(t,i)}}function Bb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;ug.set(i),n.uniformMatrix3fv(this.addr,!1,ug),en(t,i)}}function kb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;lg.set(i),n.uniformMatrix4fv(this.addr,!1,lg),en(t,i)}}function zb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Vb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2iv(this.addr,e),en(t,e)}}function Hb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3iv(this.addr,e),en(t,e)}}function Gb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4iv(this.addr,e),en(t,e)}}function Wb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Xb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2uiv(this.addr,e),en(t,e)}}function qb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3uiv(this.addr,e),en(t,e)}}function Yb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4uiv(this.addr,e),en(t,e)}}function Kb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(og.compareFunction=zf,r=og):r=Tg,t.setTexture2D(e||r,s)}function Zb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Eg,s)}function Jb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Ag,s)}function jb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||wg,s)}function $b(n){switch(n){case 5126:return Db;case 35664:return Nb;case 35665:return Ub;case 35666:return Fb;case 35674:return Ob;case 35675:return Bb;case 35676:return kb;case 5124:case 35670:return zb;case 35667:case 35671:return Vb;case 35668:case 35672:return Hb;case 35669:case 35673:return Gb;case 5125:return Wb;case 36294:return Xb;case 36295:return qb;case 36296:return Yb;case 35678:case 36198:case 36298:case 36306:case 35682:return Kb;case 35679:case 36299:case 36307:return Zb;case 35680:case 36300:case 36308:case 36293:return Jb;case 36289:case 36303:case 36311:case 36292:return jb}}function Qb(n,e){n.uniform1fv(this.addr,e)}function eS(n,e){let t=No(e,this.size,2);n.uniform2fv(this.addr,t)}function tS(n,e){let t=No(e,this.size,3);n.uniform3fv(this.addr,t)}function nS(n,e){let t=No(e,this.size,4);n.uniform4fv(this.addr,t)}function iS(n,e){let t=No(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function sS(n,e){let t=No(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function rS(n,e){let t=No(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function oS(n,e){n.uniform1iv(this.addr,e)}function aS(n,e){n.uniform2iv(this.addr,e)}function cS(n,e){n.uniform3iv(this.addr,e)}function lS(n,e){n.uniform4iv(this.addr,e)}function uS(n,e){n.uniform1uiv(this.addr,e)}function hS(n,e){n.uniform2uiv(this.addr,e)}function fS(n,e){n.uniform3uiv(this.addr,e)}function dS(n,e){n.uniform4uiv(this.addr,e)}function pS(n,e,t){let i=this.cache,s=e.length,r=Du(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Tg,r[o])}function mS(n,e,t){let i=this.cache,s=e.length,r=Du(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Eg,r[o])}function gS(n,e,t){let i=this.cache,s=e.length,r=Du(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Ag,r[o])}function xS(n,e,t){let i=this.cache,s=e.length,r=Du(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||wg,r[o])}function _S(n){switch(n){case 5126:return Qb;case 35664:return eS;case 35665:return tS;case 35666:return nS;case 35674:return iS;case 35675:return sS;case 35676:return rS;case 5124:case 35670:return oS;case 35667:case 35671:return aS;case 35668:case 35672:return cS;case 35669:case 35673:return lS;case 5125:return uS;case 36294:return hS;case 36295:return fS;case 36296:return dS;case 35678:case 36198:case 36298:case 36306:case 35682:return pS;case 35679:case 36299:case 36307:return mS;case 35680:case 36300:case 36308:case 36293:return gS;case 36289:case 36303:case 36311:case 36292:return xS}}var nd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=$b(t.type)}},id=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_S(t.type)}},sd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},td=/(\w+)(\])?(\[|\.)?/g;function fg(n,e){n.seq.push(e),n.map[e.id]=e}function yS(n,e,t){let i=n.name,s=i.length;for(td.lastIndex=0;;){let r=td.exec(i),o=td.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){fg(t,l===void 0?new nd(a,n,e):new id(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new sd(a),fg(t,h)),t=h}}}var Do=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);yS(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function dg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var vS=37297,MS=0;function bS(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var pg=new $e;function SS(n){at._getMatrix(pg,at.workingColorSpace,n);let e=`mat3( ${pg.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(n)){case ha:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function mg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+bS(n.getShaderSource(e),a)}else return r}function TS(n,e){let t=SS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function wS(n,e){let t;switch(e){case Em:t="Linear";break;case Am:t="Reinhard";break;case Cm:t="Cineon";break;case Gl:t="ACESFilmic";break;case Im:t="AgX";break;case Pm:t="Neutral";break;case Rm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Iu=new P;function ES(){at.getLuminanceCoefficients(Iu);let n=Iu.x.toFixed(4),e=Iu.y.toFixed(4),t=Iu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function AS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ec).join(`
`)}function CS(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function RS(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ec(n){return n!==""}function gg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var IS=/^[ \t]*#include +<([\w\d./]+)>/gm;function rd(n){return n.replace(IS,LS)}var PS=new Map;function LS(n,e){let t=tt[e];if(t===void 0){let i=PS.get(e);if(i!==void 0)t=tt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return rd(t)}var DS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _g(n){return n.replace(DS,NS)}function NS(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function US(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===qa?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===rm?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Gi&&(e="SHADOWMAP_TYPE_VSM"),e}function FS(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case br:case Sr:e="ENVMAP_TYPE_CUBE";break;case Ka:e="ENVMAP_TYPE_CUBE_UV";break}return e}function OS(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Sr:e="ENVMAP_MODE_REFRACTION";break}return e}function BS(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Hl:e="ENVMAP_BLENDING_MULTIPLY";break;case Tm:e="ENVMAP_BLENDING_MIX";break;case wm:e="ENVMAP_BLENDING_ADD";break}return e}function kS(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function zS(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=US(t),l=FS(t),u=OS(t),h=BS(t),f=kS(t),d=AS(t),m=CS(r),g=s.createProgram(),x,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ec).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ec).join(`
`),p.length>0&&(p+=`
`)):(x=[yg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ec).join(`
`),p=[yg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_s?"#define TONE_MAPPING":"",t.toneMapping!==_s?tt.tonemapping_pars_fragment:"",t.toneMapping!==_s?wS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,TS("linearToOutputTexel",t.outputColorSpace),ES(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ec).join(`
`)),o=rd(o),o=gg(o,t),o=xg(o,t),a=rd(a),a=gg(a,t),a=xg(a,t),o=_g(o),a=_g(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Hf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=S+x+o,y=S+p+a,E=dg(s,s.VERTEX_SHADER,b),R=dg(s,s.FRAGMENT_SHADER,y);s.attachShader(g,E),s.attachShader(g,R),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(w){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(g)||"",V=s.getShaderInfoLog(E)||"",G=s.getShaderInfoLog(R)||"",W=N.trim(),B=V.trim(),Q=G.trim(),X=!0,ne=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,E,R);else{let _e=mg(s,E,"vertex"),U=mg(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+W+`
`+_e+`
`+U)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(B===""||Q==="")&&(ne=!1);ne&&(w.diagnostics={runnable:X,programLog:W,vertexShader:{log:B,prefix:x},fragmentShader:{log:Q,prefix:p}})}s.deleteShader(E),s.deleteShader(R),I=new Do(s,g),M=RS(s,g)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(g,vS)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=MS++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=R,this}var VS=0,od=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ad(e),t.set(e,i)),i}},ad=class{constructor(e){this.id=VS++,this.code=e,this.usedTimes=0}};function HS(n,e,t,i,s,r,o){let a=new pa,c=new od,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return l.add(M),M===0?"uv":`uv${M}`}function x(M,_,w,N,V){let G=N.fog,W=V.geometry,B=M.isMeshStandardMaterial?N.environment:null,Q=(M.isMeshStandardMaterial?t:e).get(M.envMap||B),X=Q&&Q.mapping===Ka?Q.image.height:null,ne=m[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let _e=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,U=_e!==void 0?_e.length:0,ce=0;W.morphAttributes.position!==void 0&&(ce=1),W.morphAttributes.normal!==void 0&&(ce=2),W.morphAttributes.color!==void 0&&(ce=3);let xe,ie,Ee,q;if(ne){let dt=Wi[ne];xe=dt.vertexShader,ie=dt.fragmentShader}else xe=M.vertexShader,ie=M.fragmentShader,c.update(M),Ee=c.getVertexShaderID(M),q=c.getFragmentShaderID(M);let j=n.getRenderTarget(),ae=n.state.buffers.depth.getReversed(),Me=V.isInstancedMesh===!0,fe=V.isBatchedMesh===!0,Ce=!!M.map,Fe=!!M.matcap,L=!!Q,te=!!M.aoMap,O=!!M.lightMap,K=!!M.bumpMap,ee=!!M.normalMap,de=!!M.displacementMap,oe=!!M.emissiveMap,me=!!M.metalnessMap,ze=!!M.roughnessMap,qe=M.anisotropy>0,C=M.clearcoat>0,v=M.dispersion>0,H=M.iridescence>0,J=M.sheen>0,re=M.transmission>0,$=qe&&!!M.anisotropyMap,Ue=C&&!!M.clearcoatMap,ye=C&&!!M.clearcoatNormalMap,Le=C&&!!M.clearcoatRoughnessMap,De=H&&!!M.iridescenceMap,le=H&&!!M.iridescenceThicknessMap,Ae=J&&!!M.sheenColorMap,We=J&&!!M.sheenRoughnessMap,Oe=!!M.specularMap,Te=!!M.specularColorMap,Qe=!!M.specularIntensityMap,F=re&&!!M.transmissionMap,ge=re&&!!M.thicknessMap,ve=!!M.gradientMap,Ie=!!M.alphaMap,ue=M.alphaTest>0,se=!!M.alphaHash,Ne=!!M.extensions,je=_s;M.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(je=n.toneMapping);let At={shaderID:ne,shaderType:M.type,shaderName:M.name,vertexShader:xe,fragmentShader:ie,defines:M.defines,customVertexShaderID:Ee,customFragmentShaderID:q,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:fe,batchingColor:fe&&V._colorsTexture!==null,instancing:Me,instancingColor:Me&&V.instanceColor!==null,instancingMorph:Me&&V.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:cn,alphaToCoverage:!!M.alphaToCoverage,map:Ce,matcap:Fe,envMap:L,envMapMode:L&&Q.mapping,envMapCubeUVHeight:X,aoMap:te,lightMap:O,bumpMap:K,normalMap:ee,displacementMap:f&&de,emissiveMap:oe,normalMapObjectSpace:ee&&M.normalMapType===Fm,normalMapTangentSpace:ee&&M.normalMapType===Au,metalnessMap:me,roughnessMap:ze,anisotropy:qe,anisotropyMap:$,clearcoat:C,clearcoatMap:Ue,clearcoatNormalMap:ye,clearcoatRoughnessMap:Le,dispersion:v,iridescence:H,iridescenceMap:De,iridescenceThicknessMap:le,sheen:J,sheenColorMap:Ae,sheenRoughnessMap:We,specularMap:Oe,specularColorMap:Te,specularIntensityMap:Qe,transmission:re,transmissionMap:F,thicknessMap:ge,gradientMap:ve,opaque:M.transparent===!1&&M.blending===cr&&M.alphaToCoverage===!1,alphaMap:Ie,alphaTest:ue,alphaHash:se,combine:M.combine,mapUv:Ce&&g(M.map.channel),aoMapUv:te&&g(M.aoMap.channel),lightMapUv:O&&g(M.lightMap.channel),bumpMapUv:K&&g(M.bumpMap.channel),normalMapUv:ee&&g(M.normalMap.channel),displacementMapUv:de&&g(M.displacementMap.channel),emissiveMapUv:oe&&g(M.emissiveMap.channel),metalnessMapUv:me&&g(M.metalnessMap.channel),roughnessMapUv:ze&&g(M.roughnessMap.channel),anisotropyMapUv:$&&g(M.anisotropyMap.channel),clearcoatMapUv:Ue&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:ye&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Le&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:le&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:We&&g(M.sheenRoughnessMap.channel),specularMapUv:Oe&&g(M.specularMap.channel),specularColorMapUv:Te&&g(M.specularColorMap.channel),specularIntensityMapUv:Qe&&g(M.specularIntensityMap.channel),transmissionMapUv:F&&g(M.transmissionMap.channel),thicknessMapUv:ge&&g(M.thicknessMap.channel),alphaMapUv:Ie&&g(M.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(ee||qe),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!W.attributes.uv&&(Ce||Ie),fog:!!G,useFog:M.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ae,skinning:V.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:ce,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:je,decodeVideoTexture:Ce&&M.map.isVideoTexture===!0&&at.getTransfer(M.map.colorSpace)===gt,decodeVideoTextureEmissive:oe&&M.emissiveMap.isVideoTexture===!0&&at.getTransfer(M.emissiveMap.colorSpace)===gt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Zt,flipSided:M.side===ln,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ne&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&M.extensions.multiDraw===!0||fe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return At.vertexUv1s=l.has(1),At.vertexUv2s=l.has(2),At.vertexUv3s=l.has(3),l.clear(),At}function p(M){let _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(let w in M.defines)_.push(w),_.push(M.defines[w]);return M.isRawShaderMaterial===!1&&(S(_,M),b(_,M),_.push(n.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function S(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function b(M,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){let _=m[M.type],w;if(_){let N=Wi[_];w=Ym.clone(N.uniforms)}else w=M.uniforms;return w}function E(M,_){let w;for(let N=0,V=u.length;N<V;N++){let G=u[N];if(G.cacheKey===_){w=G,++w.usedTimes;break}}return w===void 0&&(w=new zS(n,_,M,r),u.push(w)),w}function R(M){if(--M.usedTimes===0){let _=u.indexOf(M);u[_]=u[u.length-1],u.pop(),M.destroy()}}function A(M){c.remove(M)}function I(){c.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:y,acquireProgram:E,releaseProgram:R,releaseShaderCache:A,programs:u,dispose:I}}function GS(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function WS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function vg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Mg(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,f,d,m,g,x){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:g,group:x},n[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=g,p.group=x),e++,p}function a(h,f,d,m,g,x){let p=o(h,f,d,m,g,x);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(h,f,d,m,g,x){let p=o(h,f,d,m,g,x);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||WS),i.length>1&&i.sort(f||vg),s.length>1&&s.sort(f||vg)}function u(){for(let h=e,f=n.length;h<f;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function XS(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Mg,n.set(i,[o])):s>=r.length?(o=new Mg,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function qS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Be};break;case"SpotLight":t={position:new P,direction:new P,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new P,halfWidth:new P,halfHeight:new P};break}return n[e.id]=t,t}}}function YS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var KS=0;function ZS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function JS(n){let e=new qS,t=YS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new P);let s=new P,r=new Ke,o=new Ke;function a(l){let u=0,h=0,f=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let d=0,m=0,g=0,x=0,p=0,S=0,b=0,y=0,E=0,R=0,A=0;l.sort(ZS);for(let M=0,_=l.length;M<_;M++){let w=l[M],N=w.color,V=w.intensity,G=w.distance,W=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)u+=N.r*V,h+=N.g*V,f+=N.b*V;else if(w.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(w.sh.coefficients[B],V);A++}else if(w.isDirectionalLight){let B=e.get(w);if(B.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let Q=w.shadow,X=t.get(w);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,i.directionalShadow[d]=X,i.directionalShadowMap[d]=W,i.directionalShadowMatrix[d]=w.shadow.matrix,S++}i.directional[d]=B,d++}else if(w.isSpotLight){let B=e.get(w);B.position.setFromMatrixPosition(w.matrixWorld),B.color.copy(N).multiplyScalar(V),B.distance=G,B.coneCos=Math.cos(w.angle),B.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),B.decay=w.decay,i.spot[g]=B;let Q=w.shadow;if(w.map&&(i.spotLightMap[E]=w.map,E++,Q.updateMatrices(w),w.castShadow&&R++),i.spotLightMatrix[g]=Q.matrix,w.castShadow){let X=t.get(w);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,i.spotShadow[g]=X,i.spotShadowMap[g]=W,y++}g++}else if(w.isRectAreaLight){let B=e.get(w);B.color.copy(N).multiplyScalar(V),B.halfWidth.set(w.width*.5,0,0),B.halfHeight.set(0,w.height*.5,0),i.rectArea[x]=B,x++}else if(w.isPointLight){let B=e.get(w);if(B.color.copy(w.color).multiplyScalar(w.intensity),B.distance=w.distance,B.decay=w.decay,w.castShadow){let Q=w.shadow,X=t.get(w);X.shadowIntensity=Q.intensity,X.shadowBias=Q.bias,X.shadowNormalBias=Q.normalBias,X.shadowRadius=Q.radius,X.shadowMapSize=Q.mapSize,X.shadowCameraNear=Q.camera.near,X.shadowCameraFar=Q.camera.far,i.pointShadow[m]=X,i.pointShadowMap[m]=W,i.pointShadowMatrix[m]=w.shadow.matrix,b++}i.point[m]=B,m++}else if(w.isHemisphereLight){let B=e.get(w);B.skyColor.copy(w.color).multiplyScalar(V),B.groundColor.copy(w.groundColor).multiplyScalar(V),i.hemi[p]=B,p++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let I=i.hash;(I.directionalLength!==d||I.pointLength!==m||I.spotLength!==g||I.rectAreaLength!==x||I.hemiLength!==p||I.numDirectionalShadows!==S||I.numPointShadows!==b||I.numSpotShadows!==y||I.numSpotMaps!==E||I.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=g,i.rectArea.length=x,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=y+E-R,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=A,I.directionalLength=d,I.pointLength=m,I.spotLength=g,I.rectAreaLength=x,I.hemiLength=p,I.numDirectionalShadows=S,I.numPointShadows=b,I.numSpotShadows=y,I.numSpotMaps=E,I.numLightProbes=A,i.version=KS++)}function c(l,u){let h=0,f=0,d=0,m=0,g=0,x=u.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){let b=l[p];if(b.isDirectionalLight){let y=i.directional[h];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),h++}else if(b.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(x),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),d++}else if(b.isRectAreaLight){let y=i.rectArea[m];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(x),o.identity(),r.copy(b.matrixWorld),r.premultiply(x),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(b.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(x),f++}else if(b.isHemisphereLight){let y=i.hemi[g];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(x),g++}}}return{setup:a,setupView:c,state:i}}function bg(n){let e=new JS(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function jS(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new bg(n),e.set(s,[a])):r>=o.length?(a=new bg(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var $S=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,QS=`uniform sampler2D shadow_pass;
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
}`;function eT(n,e,t){let i=new xo,s=new he,r=new he,o=new lt,a=new El({depthPacking:Um}),c=new Al,l={},u=t.maxTextureSize,h={[gi]:ln,[ln]:gi,[Zt]:Zt},f=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:$S,fragmentShader:QS}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ct;m.setAttribute("position",new it(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ut(m,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qa;let p=this.type;this.render=function(R,A,I){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||R.length===0)return;let M=n.getRenderTarget(),_=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),N=n.state;N.setBlending(xs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let V=p!==Gi&&this.type===Gi,G=p===Gi&&this.type!==Gi;for(let W=0,B=R.length;W<B;W++){let Q=R[W],X=Q.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ne=X.getFrameExtents();if(s.multiply(ne),r.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ne.x),s.x=r.x*ne.x,X.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ne.y),s.y=r.y*ne.y,X.mapSize.y=r.y)),X.map===null||V===!0||G===!0){let U=this.type!==Gi?{minFilter:jt,magFilter:jt}:{};X.map!==null&&X.map.dispose(),X.map=new Oi(s.x,s.y,U),X.map.texture.name=Q.name+".shadowMap",X.camera.updateProjectionMatrix()}n.setRenderTarget(X.map),n.clear();let _e=X.getViewportCount();for(let U=0;U<_e;U++){let ce=X.getViewport(U);o.set(r.x*ce.x,r.y*ce.y,r.x*ce.z,r.y*ce.w),N.viewport(o),X.updateMatrices(Q,U),i=X.getFrustum(),y(A,I,X.camera,Q,this.type)}X.isPointLightShadow!==!0&&this.type===Gi&&S(X,I),X.needsUpdate=!1}p=this.type,x.needsUpdate=!1,n.setRenderTarget(M,_,w)};function S(R,A){let I=e.update(g);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Oi(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(A,null,I,f,g,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(A,null,I,d,g,null)}function b(R,A,I,M){let _=null,w=I.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(w!==void 0)_=w;else if(_=I.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let N=_.uuid,V=A.uuid,G=l[N];G===void 0&&(G={},l[N]=G);let W=G[V];W===void 0&&(W=_.clone(),G[V]=W,A.addEventListener("dispose",E)),_=W}if(_.visible=A.visible,_.wireframe=A.wireframe,M===Gi?_.side=A.shadowSide!==null?A.shadowSide:A.side:_.side=A.shadowSide!==null?A.shadowSide:h[A.side],_.alphaMap=A.alphaMap,_.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,_.map=A.map,_.clipShadows=A.clipShadows,_.clippingPlanes=A.clippingPlanes,_.clipIntersection=A.clipIntersection,_.displacementMap=A.displacementMap,_.displacementScale=A.displacementScale,_.displacementBias=A.displacementBias,_.wireframeLinewidth=A.wireframeLinewidth,_.linewidth=A.linewidth,I.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let N=n.properties.get(_);N.light=I}return _}function y(R,A,I,M,_){if(R.visible===!1)return;if(R.layers.test(A.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&_===Gi)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,R.matrixWorld);let V=e.update(R),G=R.material;if(Array.isArray(G)){let W=V.groups;for(let B=0,Q=W.length;B<Q;B++){let X=W[B],ne=G[X.materialIndex];if(ne&&ne.visible){let _e=b(R,ne,M,_);R.onBeforeShadow(n,R,A,I,V,_e,X),n.renderBufferDirect(I,null,V,_e,R,X),R.onAfterShadow(n,R,A,I,V,_e,X)}}}else if(G.visible){let W=b(R,G,M,_);R.onBeforeShadow(n,R,A,I,V,W,null),n.renderBufferDirect(I,null,V,W,R,null),R.onAfterShadow(n,R,A,I,V,W,null)}}let N=R.children;for(let V=0,G=N.length;V<G;V++)y(N[V],A,I,M,_)}function E(R){R.target.removeEventListener("dispose",E);for(let I in l){let M=l[I],_=R.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}var tT={[Ul]:Fl,[Ol]:zl,[Bl]:Vl,[lr]:kl,[Fl]:Ul,[zl]:Ol,[Vl]:Bl,[kl]:lr};function nT(n,e){function t(){let F=!1,ge=new lt,ve=null,Ie=new lt(0,0,0,0);return{setMask:function(ue){ve!==ue&&!F&&(n.colorMask(ue,ue,ue,ue),ve=ue)},setLocked:function(ue){F=ue},setClear:function(ue,se,Ne,je,At){At===!0&&(ue*=je,se*=je,Ne*=je),ge.set(ue,se,Ne,je),Ie.equals(ge)===!1&&(n.clearColor(ue,se,Ne,je),Ie.copy(ge))},reset:function(){F=!1,ve=null,Ie.set(-1,0,0,0)}}}function i(){let F=!1,ge=!1,ve=null,Ie=null,ue=null;return{setReversed:function(se){if(ge!==se){let Ne=e.get("EXT_clip_control");se?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),ge=se;let je=ue;ue=null,this.setClear(je)}},getReversed:function(){return ge},setTest:function(se){se?j(n.DEPTH_TEST):ae(n.DEPTH_TEST)},setMask:function(se){ve!==se&&!F&&(n.depthMask(se),ve=se)},setFunc:function(se){if(ge&&(se=tT[se]),Ie!==se){switch(se){case Ul:n.depthFunc(n.NEVER);break;case Fl:n.depthFunc(n.ALWAYS);break;case Ol:n.depthFunc(n.LESS);break;case lr:n.depthFunc(n.LEQUAL);break;case Bl:n.depthFunc(n.EQUAL);break;case kl:n.depthFunc(n.GEQUAL);break;case zl:n.depthFunc(n.GREATER);break;case Vl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ie=se}},setLocked:function(se){F=se},setClear:function(se){ue!==se&&(ge&&(se=1-se),n.clearDepth(se),ue=se)},reset:function(){F=!1,ve=null,Ie=null,ue=null,ge=!1}}}function s(){let F=!1,ge=null,ve=null,Ie=null,ue=null,se=null,Ne=null,je=null,At=null;return{setTest:function(dt){F||(dt?j(n.STENCIL_TEST):ae(n.STENCIL_TEST))},setMask:function(dt){ge!==dt&&!F&&(n.stencilMask(dt),ge=dt)},setFunc:function(dt,ts,Li){(ve!==dt||Ie!==ts||ue!==Li)&&(n.stencilFunc(dt,ts,Li),ve=dt,Ie=ts,ue=Li)},setOp:function(dt,ts,Li){(se!==dt||Ne!==ts||je!==Li)&&(n.stencilOp(dt,ts,Li),se=dt,Ne=ts,je=Li)},setLocked:function(dt){F=dt},setClear:function(dt){At!==dt&&(n.clearStencil(dt),At=dt)},reset:function(){F=!1,ge=null,ve=null,Ie=null,ue=null,se=null,Ne=null,je=null,At=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],m=null,g=!1,x=null,p=null,S=null,b=null,y=null,E=null,R=null,A=new Be(0,0,0),I=0,M=!1,_=null,w=null,N=null,V=null,G=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Q=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=Q>=1):X.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=Q>=2);let ne=null,_e={},U=n.getParameter(n.SCISSOR_BOX),ce=n.getParameter(n.VIEWPORT),xe=new lt().fromArray(U),ie=new lt().fromArray(ce);function Ee(F,ge,ve,Ie){let ue=new Uint8Array(4),se=n.createTexture();n.bindTexture(F,se),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ne=0;Ne<ve;Ne++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(ge,0,n.RGBA,1,1,Ie,0,n.RGBA,n.UNSIGNED_BYTE,ue):n.texImage2D(ge+Ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ue);return se}let q={};q[n.TEXTURE_2D]=Ee(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=Ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=Ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=Ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(n.DEPTH_TEST),o.setFunc(lr),K(!1),ee(Cf),j(n.CULL_FACE),te(xs);function j(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function ae(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function Me(F,ge){return h[F]!==ge?(n.bindFramebuffer(F,ge),h[F]=ge,F===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ge),F===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ge),!0):!1}function fe(F,ge){let ve=d,Ie=!1;if(F){ve=f.get(ge),ve===void 0&&(ve=[],f.set(ge,ve));let ue=F.textures;if(ve.length!==ue.length||ve[0]!==n.COLOR_ATTACHMENT0){for(let se=0,Ne=ue.length;se<Ne;se++)ve[se]=n.COLOR_ATTACHMENT0+se;ve.length=ue.length,Ie=!0}}else ve[0]!==n.BACK&&(ve[0]=n.BACK,Ie=!0);Ie&&n.drawBuffers(ve)}function Ce(F){return m!==F?(n.useProgram(F),m=F,!0):!1}let Fe={[Os]:n.FUNC_ADD,[am]:n.FUNC_SUBTRACT,[cm]:n.FUNC_REVERSE_SUBTRACT};Fe[lm]=n.MIN,Fe[um]=n.MAX;let L={[hm]:n.ZERO,[fm]:n.ONE,[dm]:n.SRC_COLOR,[ul]:n.SRC_ALPHA,[ym]:n.SRC_ALPHA_SATURATE,[xm]:n.DST_COLOR,[mm]:n.DST_ALPHA,[pm]:n.ONE_MINUS_SRC_COLOR,[hl]:n.ONE_MINUS_SRC_ALPHA,[_m]:n.ONE_MINUS_DST_COLOR,[gm]:n.ONE_MINUS_DST_ALPHA,[vm]:n.CONSTANT_COLOR,[Mm]:n.ONE_MINUS_CONSTANT_COLOR,[bm]:n.CONSTANT_ALPHA,[Sm]:n.ONE_MINUS_CONSTANT_ALPHA};function te(F,ge,ve,Ie,ue,se,Ne,je,At,dt){if(F===xs){g===!0&&(ae(n.BLEND),g=!1);return}if(g===!1&&(j(n.BLEND),g=!0),F!==om){if(F!==x||dt!==M){if((p!==Os||y!==Os)&&(n.blendEquation(n.FUNC_ADD),p=Os,y=Os),dt)switch(F){case cr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ya:n.blendFunc(n.ONE,n.ONE);break;case Rf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case If:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case cr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ya:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Rf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case If:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}S=null,b=null,E=null,R=null,A.set(0,0,0),I=0,x=F,M=dt}return}ue=ue||ge,se=se||ve,Ne=Ne||Ie,(ge!==p||ue!==y)&&(n.blendEquationSeparate(Fe[ge],Fe[ue]),p=ge,y=ue),(ve!==S||Ie!==b||se!==E||Ne!==R)&&(n.blendFuncSeparate(L[ve],L[Ie],L[se],L[Ne]),S=ve,b=Ie,E=se,R=Ne),(je.equals(A)===!1||At!==I)&&(n.blendColor(je.r,je.g,je.b,At),A.copy(je),I=At),x=F,M=!1}function O(F,ge){F.side===Zt?ae(n.CULL_FACE):j(n.CULL_FACE);let ve=F.side===ln;ge&&(ve=!ve),K(ve),F.blending===cr&&F.transparent===!1?te(xs):te(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let Ie=F.stencilWrite;a.setTest(Ie),Ie&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),oe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):ae(n.SAMPLE_ALPHA_TO_COVERAGE)}function K(F){_!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),_=F)}function ee(F){F!==im?(j(n.CULL_FACE),F!==w&&(F===Cf?n.cullFace(n.BACK):F===sm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ae(n.CULL_FACE),w=F}function de(F){F!==N&&(B&&n.lineWidth(F),N=F)}function oe(F,ge,ve){F?(j(n.POLYGON_OFFSET_FILL),(V!==ge||G!==ve)&&(n.polygonOffset(ge,ve),V=ge,G=ve)):ae(n.POLYGON_OFFSET_FILL)}function me(F){F?j(n.SCISSOR_TEST):ae(n.SCISSOR_TEST)}function ze(F){F===void 0&&(F=n.TEXTURE0+W-1),ne!==F&&(n.activeTexture(F),ne=F)}function qe(F,ge,ve){ve===void 0&&(ne===null?ve=n.TEXTURE0+W-1:ve=ne);let Ie=_e[ve];Ie===void 0&&(Ie={type:void 0,texture:void 0},_e[ve]=Ie),(Ie.type!==F||Ie.texture!==ge)&&(ne!==ve&&(n.activeTexture(ve),ne=ve),n.bindTexture(F,ge||q[F]),Ie.type=F,Ie.texture=ge)}function C(){let F=_e[ne];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function v(){try{n.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{n.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function re(){try{n.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ue(){try{n.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ye(){try{n.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Le(){try{n.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function De(){try{n.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function le(){try{n.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ae(F){xe.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),xe.copy(F))}function We(F){ie.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),ie.copy(F))}function Oe(F,ge){let ve=l.get(ge);ve===void 0&&(ve=new WeakMap,l.set(ge,ve));let Ie=ve.get(F);Ie===void 0&&(Ie=n.getUniformBlockIndex(ge,F.name),ve.set(F,Ie))}function Te(F,ge){let Ie=l.get(ge).get(F);c.get(ge)!==Ie&&(n.uniformBlockBinding(ge,Ie,F.__bindingPointIndex),c.set(ge,Ie))}function Qe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ne=null,_e={},h={},f=new WeakMap,d=[],m=null,g=!1,x=null,p=null,S=null,b=null,y=null,E=null,R=null,A=new Be(0,0,0),I=0,M=!1,_=null,w=null,N=null,V=null,G=null,xe.set(0,0,n.canvas.width,n.canvas.height),ie.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:ae,bindFramebuffer:Me,drawBuffers:fe,useProgram:Ce,setBlending:te,setMaterial:O,setFlipSided:K,setCullFace:ee,setLineWidth:de,setPolygonOffset:oe,setScissorTest:me,activeTexture:ze,bindTexture:qe,unbindTexture:C,compressedTexImage2D:v,compressedTexImage3D:H,texImage2D:De,texImage3D:le,updateUBOMapping:Oe,uniformBlockBinding:Te,texStorage2D:ye,texStorage3D:Le,texSubImage2D:J,texSubImage3D:re,compressedTexSubImage2D:$,compressedTexSubImage3D:Ue,scissor:Ae,viewport:We,reset:Qe}}function iT(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new he,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,v){return d?new OffscreenCanvas(C,v):co("canvas")}function g(C,v,H){let J=1,re=qe(C);if((re.width>H||re.height>H)&&(J=H/Math.max(re.width,re.height)),J<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let $=Math.floor(J*re.width),Ue=Math.floor(J*re.height);h===void 0&&(h=m($,Ue));let ye=v?m($,Ue):h;return ye.width=$,ye.height=Ue,ye.getContext("2d").drawImage(C,0,0,$,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+$+"x"+Ue+")."),ye}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),C;return C}function x(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(C,v,H,J,re=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let $=v;if(v===n.RED&&(H===n.FLOAT&&($=n.R32F),H===n.HALF_FLOAT&&($=n.R16F),H===n.UNSIGNED_BYTE&&($=n.R8)),v===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.R8UI),H===n.UNSIGNED_SHORT&&($=n.R16UI),H===n.UNSIGNED_INT&&($=n.R32UI),H===n.BYTE&&($=n.R8I),H===n.SHORT&&($=n.R16I),H===n.INT&&($=n.R32I)),v===n.RG&&(H===n.FLOAT&&($=n.RG32F),H===n.HALF_FLOAT&&($=n.RG16F),H===n.UNSIGNED_BYTE&&($=n.RG8)),v===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RG8UI),H===n.UNSIGNED_SHORT&&($=n.RG16UI),H===n.UNSIGNED_INT&&($=n.RG32UI),H===n.BYTE&&($=n.RG8I),H===n.SHORT&&($=n.RG16I),H===n.INT&&($=n.RG32I)),v===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RGB8UI),H===n.UNSIGNED_SHORT&&($=n.RGB16UI),H===n.UNSIGNED_INT&&($=n.RGB32UI),H===n.BYTE&&($=n.RGB8I),H===n.SHORT&&($=n.RGB16I),H===n.INT&&($=n.RGB32I)),v===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RGBA8UI),H===n.UNSIGNED_SHORT&&($=n.RGBA16UI),H===n.UNSIGNED_INT&&($=n.RGBA32UI),H===n.BYTE&&($=n.RGBA8I),H===n.SHORT&&($=n.RGBA16I),H===n.INT&&($=n.RGBA32I)),v===n.RGB&&(H===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),v===n.RGBA){let Ue=re?ha:at.getTransfer(J);H===n.FLOAT&&($=n.RGBA32F),H===n.HALF_FLOAT&&($=n.RGBA16F),H===n.UNSIGNED_BYTE&&($=Ue===gt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function y(C,v){let H;return C?v===null||v===Hs||v===Co?H=n.DEPTH24_STENCIL8:v===Qn?H=n.DEPTH32F_STENCIL8:v===Ao&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Hs||v===Co?H=n.DEPTH_COMPONENT24:v===Qn?H=n.DEPTH_COMPONENT32F:v===Ao&&(H=n.DEPTH_COMPONENT16),H}function E(C,v){return x(C)===!0||C.isFramebufferTexture&&C.minFilter!==jt&&C.minFilter!==an?Math.log2(Math.max(v.width,v.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?v.mipmaps.length:1}function R(C){let v=C.target;v.removeEventListener("dispose",R),I(v),v.isVideoTexture&&u.delete(v)}function A(C){let v=C.target;v.removeEventListener("dispose",A),_(v)}function I(C){let v=i.get(C);if(v.__webglInit===void 0)return;let H=C.source,J=f.get(H);if(J){let re=J[v.__cacheKey];re.usedTimes--,re.usedTimes===0&&M(C),Object.keys(J).length===0&&f.delete(H)}i.remove(C)}function M(C){let v=i.get(C);n.deleteTexture(v.__webglTexture);let H=C.source,J=f.get(H);delete J[v.__cacheKey],o.memory.textures--}function _(C){let v=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(v.__webglFramebuffer[J]))for(let re=0;re<v.__webglFramebuffer[J].length;re++)n.deleteFramebuffer(v.__webglFramebuffer[J][re]);else n.deleteFramebuffer(v.__webglFramebuffer[J]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[J])}else{if(Array.isArray(v.__webglFramebuffer))for(let J=0;J<v.__webglFramebuffer.length;J++)n.deleteFramebuffer(v.__webglFramebuffer[J]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let J=0;J<v.__webglColorRenderbuffer.length;J++)v.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[J]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let H=C.textures;for(let J=0,re=H.length;J<re;J++){let $=i.get(H[J]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(H[J])}i.remove(C)}let w=0;function N(){w=0}function V(){let C=w;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),w+=1,C}function G(C){let v=[];return v.push(C.wrapS),v.push(C.wrapT),v.push(C.wrapR||0),v.push(C.magFilter),v.push(C.minFilter),v.push(C.anisotropy),v.push(C.internalFormat),v.push(C.format),v.push(C.type),v.push(C.generateMipmaps),v.push(C.premultiplyAlpha),v.push(C.flipY),v.push(C.unpackAlignment),v.push(C.colorSpace),v.join()}function W(C,v){let H=i.get(C);if(C.isVideoTexture&&me(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let J=C.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(H,C,v);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+v)}function B(C,v){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){q(H,C,v);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+v)}function Q(C,v){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){q(H,C,v);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+v)}function X(C,v){let H=i.get(C);if(C.version>0&&H.__version!==C.version){j(H,C,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+v)}let ne={[Fi]:n.REPEAT,[Ni]:n.CLAMP_TO_EDGE,[oo]:n.MIRRORED_REPEAT},_e={[jt]:n.NEAREST,[Xl]:n.NEAREST_MIPMAP_NEAREST,[Tr]:n.NEAREST_MIPMAP_LINEAR,[an]:n.LINEAR,[Eo]:n.LINEAR_MIPMAP_NEAREST,[xi]:n.LINEAR_MIPMAP_LINEAR},U={[Om]:n.NEVER,[Gm]:n.ALWAYS,[Bm]:n.LESS,[zf]:n.LEQUAL,[km]:n.EQUAL,[Hm]:n.GEQUAL,[zm]:n.GREATER,[Vm]:n.NOTEQUAL};function ce(C,v){if(v.type===Qn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===an||v.magFilter===Eo||v.magFilter===Tr||v.magFilter===xi||v.minFilter===an||v.minFilter===Eo||v.minFilter===Tr||v.minFilter===xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,ne[v.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,ne[v.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,ne[v.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,_e[v.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,_e[v.minFilter]),v.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,U[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===jt||v.minFilter!==Tr&&v.minFilter!==xi||v.type===Qn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function xe(C,v){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,v.addEventListener("dispose",R));let J=v.source,re=f.get(J);re===void 0&&(re={},f.set(J,re));let $=G(v);if($!==C.__cacheKey){re[$]===void 0&&(re[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),re[$].usedTimes++;let Ue=re[C.__cacheKey];Ue!==void 0&&(re[C.__cacheKey].usedTimes--,Ue.usedTimes===0&&M(v)),C.__cacheKey=$,C.__webglTexture=re[$].texture}return H}function ie(C,v,H){return Math.floor(Math.floor(C/H)/v)}function Ee(C,v,H,J){let $=C.updateRanges;if($.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,H,J,v.data);else{$.sort((le,Ae)=>le.start-Ae.start);let Ue=0;for(let le=1;le<$.length;le++){let Ae=$[Ue],We=$[le],Oe=Ae.start+Ae.count,Te=ie(We.start,v.width,4),Qe=ie(Ae.start,v.width,4);We.start<=Oe+1&&Te===Qe&&ie(We.start+We.count-1,v.width,4)===Te?Ae.count=Math.max(Ae.count,We.start+We.count-Ae.start):(++Ue,$[Ue]=We)}$.length=Ue+1;let ye=n.getParameter(n.UNPACK_ROW_LENGTH),Le=n.getParameter(n.UNPACK_SKIP_PIXELS),De=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let le=0,Ae=$.length;le<Ae;le++){let We=$[le],Oe=Math.floor(We.start/4),Te=Math.ceil(We.count/4),Qe=Oe%v.width,F=Math.floor(Oe/v.width),ge=Te,ve=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Qe),n.pixelStorei(n.UNPACK_SKIP_ROWS,F),t.texSubImage2D(n.TEXTURE_2D,0,Qe,F,ge,ve,H,J,v.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ye),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Le),n.pixelStorei(n.UNPACK_SKIP_ROWS,De)}}function q(C,v,H){let J=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(J=n.TEXTURE_3D);let re=xe(C,v),$=v.source;t.bindTexture(J,C.__webglTexture,n.TEXTURE0+H);let Ue=i.get($);if($.version!==Ue.__version||re===!0){t.activeTexture(n.TEXTURE0+H);let ye=at.getPrimaries(at.workingColorSpace),Le=v.colorSpace===ys?null:at.getPrimaries(v.colorSpace),De=v.colorSpace===ys||ye===Le?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let le=g(v.image,!1,s.maxTextureSize);le=ze(v,le);let Ae=r.convert(v.format,v.colorSpace),We=r.convert(v.type),Oe=b(v.internalFormat,Ae,We,v.colorSpace,v.isVideoTexture);ce(J,v);let Te,Qe=v.mipmaps,F=v.isVideoTexture!==!0,ge=Ue.__version===void 0||re===!0,ve=$.dataReady,Ie=E(v,le);if(v.isDepthTexture)Oe=y(v.format===Ro,v.type),ge&&(F?t.texStorage2D(n.TEXTURE_2D,1,Oe,le.width,le.height):t.texImage2D(n.TEXTURE_2D,0,Oe,le.width,le.height,0,Ae,We,null));else if(v.isDataTexture)if(Qe.length>0){F&&ge&&t.texStorage2D(n.TEXTURE_2D,Ie,Oe,Qe[0].width,Qe[0].height);for(let ue=0,se=Qe.length;ue<se;ue++)Te=Qe[ue],F?ve&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Te.width,Te.height,Ae,We,Te.data):t.texImage2D(n.TEXTURE_2D,ue,Oe,Te.width,Te.height,0,Ae,We,Te.data);v.generateMipmaps=!1}else F?(ge&&t.texStorage2D(n.TEXTURE_2D,Ie,Oe,le.width,le.height),ve&&Ee(v,le,Ae,We)):t.texImage2D(n.TEXTURE_2D,0,Oe,le.width,le.height,0,Ae,We,le.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){F&&ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,Oe,Qe[0].width,Qe[0].height,le.depth);for(let ue=0,se=Qe.length;ue<se;ue++)if(Te=Qe[ue],v.format!==Sn)if(Ae!==null)if(F){if(ve)if(v.layerUpdates.size>0){let Ne=Zf(Te.width,Te.height,v.format,v.type);for(let je of v.layerUpdates){let At=Te.data.subarray(je*Ne/Te.data.BYTES_PER_ELEMENT,(je+1)*Ne/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,je,Te.width,Te.height,1,Ae,At)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,Te.width,Te.height,le.depth,Ae,Te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,Oe,Te.width,Te.height,le.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?ve&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,Te.width,Te.height,le.depth,Ae,We,Te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,Oe,Te.width,Te.height,le.depth,0,Ae,We,Te.data)}else{F&&ge&&t.texStorage2D(n.TEXTURE_2D,Ie,Oe,Qe[0].width,Qe[0].height);for(let ue=0,se=Qe.length;ue<se;ue++)Te=Qe[ue],v.format!==Sn?Ae!==null?F?ve&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,Te.width,Te.height,Ae,Te.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,Oe,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?ve&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Te.width,Te.height,Ae,We,Te.data):t.texImage2D(n.TEXTURE_2D,ue,Oe,Te.width,Te.height,0,Ae,We,Te.data)}else if(v.isDataArrayTexture)if(F){if(ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,Oe,le.width,le.height,le.depth),ve)if(v.layerUpdates.size>0){let ue=Zf(le.width,le.height,v.format,v.type);for(let se of v.layerUpdates){let Ne=le.data.subarray(se*ue/le.data.BYTES_PER_ELEMENT,(se+1)*ue/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,se,le.width,le.height,1,Ae,We,Ne)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Ae,We,le.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Oe,le.width,le.height,le.depth,0,Ae,We,le.data);else if(v.isData3DTexture)F?(ge&&t.texStorage3D(n.TEXTURE_3D,Ie,Oe,le.width,le.height,le.depth),ve&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Ae,We,le.data)):t.texImage3D(n.TEXTURE_3D,0,Oe,le.width,le.height,le.depth,0,Ae,We,le.data);else if(v.isFramebufferTexture){if(ge)if(F)t.texStorage2D(n.TEXTURE_2D,Ie,Oe,le.width,le.height);else{let ue=le.width,se=le.height;for(let Ne=0;Ne<Ie;Ne++)t.texImage2D(n.TEXTURE_2D,Ne,Oe,ue,se,0,Ae,We,null),ue>>=1,se>>=1}}else if(Qe.length>0){if(F&&ge){let ue=qe(Qe[0]);t.texStorage2D(n.TEXTURE_2D,Ie,Oe,ue.width,ue.height)}for(let ue=0,se=Qe.length;ue<se;ue++)Te=Qe[ue],F?ve&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Ae,We,Te):t.texImage2D(n.TEXTURE_2D,ue,Oe,Ae,We,Te);v.generateMipmaps=!1}else if(F){if(ge){let ue=qe(le);t.texStorage2D(n.TEXTURE_2D,Ie,Oe,ue.width,ue.height)}ve&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ae,We,le)}else t.texImage2D(n.TEXTURE_2D,0,Oe,Ae,We,le);x(v)&&p(J),Ue.__version=$.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function j(C,v,H){if(v.image.length!==6)return;let J=xe(C,v),re=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+H);let $=i.get(re);if(re.version!==$.__version||J===!0){t.activeTexture(n.TEXTURE0+H);let Ue=at.getPrimaries(at.workingColorSpace),ye=v.colorSpace===ys?null:at.getPrimaries(v.colorSpace),Le=v.colorSpace===ys||Ue===ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let De=v.isCompressedTexture||v.image[0].isCompressedTexture,le=v.image[0]&&v.image[0].isDataTexture,Ae=[];for(let se=0;se<6;se++)!De&&!le?Ae[se]=g(v.image[se],!0,s.maxCubemapSize):Ae[se]=le?v.image[se].image:v.image[se],Ae[se]=ze(v,Ae[se]);let We=Ae[0],Oe=r.convert(v.format,v.colorSpace),Te=r.convert(v.type),Qe=b(v.internalFormat,Oe,Te,v.colorSpace),F=v.isVideoTexture!==!0,ge=$.__version===void 0||J===!0,ve=re.dataReady,Ie=E(v,We);ce(n.TEXTURE_CUBE_MAP,v);let ue;if(De){F&&ge&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,Qe,We.width,We.height);for(let se=0;se<6;se++){ue=Ae[se].mipmaps;for(let Ne=0;Ne<ue.length;Ne++){let je=ue[Ne];v.format!==Sn?Oe!==null?F?ve&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ne,0,0,je.width,je.height,Oe,je.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ne,Qe,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ne,0,0,je.width,je.height,Oe,Te,je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ne,Qe,je.width,je.height,0,Oe,Te,je.data)}}}else{if(ue=v.mipmaps,F&&ge){ue.length>0&&Ie++;let se=qe(Ae[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,Qe,se.width,se.height)}for(let se=0;se<6;se++)if(le){F?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Ae[se].width,Ae[se].height,Oe,Te,Ae[se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Qe,Ae[se].width,Ae[se].height,0,Oe,Te,Ae[se].data);for(let Ne=0;Ne<ue.length;Ne++){let At=ue[Ne].image[se].image;F?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ne+1,0,0,At.width,At.height,Oe,Te,At.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ne+1,Qe,At.width,At.height,0,Oe,Te,At.data)}}else{F?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Oe,Te,Ae[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Qe,Oe,Te,Ae[se]);for(let Ne=0;Ne<ue.length;Ne++){let je=ue[Ne];F?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ne+1,0,0,Oe,Te,je.image[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ne+1,Qe,Oe,Te,je.image[se])}}}x(v)&&p(n.TEXTURE_CUBE_MAP),$.__version=re.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function ae(C,v,H,J,re,$){let Ue=r.convert(H.format,H.colorSpace),ye=r.convert(H.type),Le=b(H.internalFormat,Ue,ye,H.colorSpace),De=i.get(v),le=i.get(H);if(le.__renderTarget=v,!De.__hasExternalTextures){let Ae=Math.max(1,v.width>>$),We=Math.max(1,v.height>>$);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,$,Le,Ae,We,v.depth,0,Ue,ye,null):t.texImage2D(re,$,Le,Ae,We,0,Ue,ye,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),oe(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,re,le.__webglTexture,0,de(v)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,re,le.__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Me(C,v,H){if(n.bindRenderbuffer(n.RENDERBUFFER,C),v.depthBuffer){let J=v.depthTexture,re=J&&J.isDepthTexture?J.type:null,$=y(v.stencilBuffer,re),Ue=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=de(v);oe(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ye,$,v.width,v.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ye,$,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,$,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ue,n.RENDERBUFFER,C)}else{let J=v.textures;for(let re=0;re<J.length;re++){let $=J[re],Ue=r.convert($.format,$.colorSpace),ye=r.convert($.type),Le=b($.internalFormat,Ue,ye,$.colorSpace),De=de(v);H&&oe(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,De,Le,v.width,v.height):oe(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,De,Le,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Le,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function fe(C,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(v.depthTexture);J.__renderTarget=v,(!J.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),W(v.depthTexture,0);let re=J.__webglTexture,$=de(v);if(v.depthTexture.format===ao)oe(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0);else if(v.depthTexture.format===Ro)oe(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function Ce(C){let v=i.get(C),H=C.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==C.depthTexture){let J=C.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),J){let re=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,J.removeEventListener("dispose",re)};J.addEventListener("dispose",re),v.__depthDisposeCallback=re}v.__boundDepthTexture=J}if(C.depthTexture&&!v.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let J=C.texture.mipmaps;J&&J.length>0?fe(v.__webglFramebuffer[0],C):fe(v.__webglFramebuffer,C)}else if(H){v.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[J]),v.__webglDepthbuffer[J]===void 0)v.__webglDepthbuffer[J]=n.createRenderbuffer(),Me(v.__webglDepthbuffer[J],C,!1);else{let re=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=v.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,$)}}else{let J=C.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),Me(v.__webglDepthbuffer,C,!1);else{let re=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,$)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Fe(C,v,H){let J=i.get(C);v!==void 0&&ae(J.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Ce(C)}function L(C){let v=C.texture,H=i.get(C),J=i.get(v);C.addEventListener("dispose",A);let re=C.textures,$=C.isWebGLCubeRenderTarget===!0,Ue=re.length>1;if(Ue||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=v.version,o.memory.textures++),$){H.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(v.mipmaps&&v.mipmaps.length>0){H.__webglFramebuffer[ye]=[];for(let Le=0;Le<v.mipmaps.length;Le++)H.__webglFramebuffer[ye][Le]=n.createFramebuffer()}else H.__webglFramebuffer[ye]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){H.__webglFramebuffer=[];for(let ye=0;ye<v.mipmaps.length;ye++)H.__webglFramebuffer[ye]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Ue)for(let ye=0,Le=re.length;ye<Le;ye++){let De=i.get(re[ye]);De.__webglTexture===void 0&&(De.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&oe(C)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ye=0;ye<re.length;ye++){let Le=re[ye];H.__webglColorRenderbuffer[ye]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[ye]);let De=r.convert(Le.format,Le.colorSpace),le=r.convert(Le.type),Ae=b(Le.internalFormat,De,le,Le.colorSpace,C.isXRRenderTarget===!0),We=de(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,We,Ae,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,H.__webglColorRenderbuffer[ye])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Me(H.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),ce(n.TEXTURE_CUBE_MAP,v);for(let ye=0;ye<6;ye++)if(v.mipmaps&&v.mipmaps.length>0)for(let Le=0;Le<v.mipmaps.length;Le++)ae(H.__webglFramebuffer[ye][Le],C,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Le);else ae(H.__webglFramebuffer[ye],C,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);x(v)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let ye=0,Le=re.length;ye<Le;ye++){let De=re[ye],le=i.get(De),Ae=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Ae=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ae,le.__webglTexture),ce(Ae,De),ae(H.__webglFramebuffer,C,De,n.COLOR_ATTACHMENT0+ye,Ae,0),x(De)&&p(Ae)}t.unbindTexture()}else{let ye=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ye=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ye,J.__webglTexture),ce(ye,v),v.mipmaps&&v.mipmaps.length>0)for(let Le=0;Le<v.mipmaps.length;Le++)ae(H.__webglFramebuffer[Le],C,v,n.COLOR_ATTACHMENT0,ye,Le);else ae(H.__webglFramebuffer,C,v,n.COLOR_ATTACHMENT0,ye,0);x(v)&&p(ye),t.unbindTexture()}C.depthBuffer&&Ce(C)}function te(C){let v=C.textures;for(let H=0,J=v.length;H<J;H++){let re=v[H];if(x(re)){let $=S(C),Ue=i.get(re).__webglTexture;t.bindTexture($,Ue),p($),t.unbindTexture()}}}let O=[],K=[];function ee(C){if(C.samples>0){if(oe(C)===!1){let v=C.textures,H=C.width,J=C.height,re=n.COLOR_BUFFER_BIT,$=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=i.get(C),ye=v.length>1;if(ye)for(let De=0;De<v.length;De++)t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);let Le=C.texture.mipmaps;Le&&Le.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let De=0;De<v.length;De++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),ye){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[De]);let le=i.get(v[De]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,le,0)}n.blitFramebuffer(0,0,H,J,0,0,H,J,re,n.NEAREST),c===!0&&(O.length=0,K.length=0,O.push(n.COLOR_ATTACHMENT0+De),C.depthBuffer&&C.resolveDepthBuffer===!1&&(O.push($),K.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,K)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,O))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ye)for(let De=0;De<v.length;De++){t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[De]);let le=i.get(v[De]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,le,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let v=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function de(C){return Math.min(s.maxSamples,C.samples)}function oe(C){let v=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function me(C){let v=o.render.frame;u.get(C)!==v&&(u.set(C,v),C.update())}function ze(C,v){let H=C.colorSpace,J=C.format,re=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==cn&&H!==ys&&(at.getTransfer(H)===gt?(J!==Sn||re!==_i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),v}function qe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=N,this.setTexture2D=W,this.setTexture2DArray=B,this.setTexture3D=Q,this.setTextureCube=X,this.rebindTextures=Fe,this.setupRenderTarget=L,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=oe}function sT(n,e){function t(i,s=ys){let r,o=at.getTransfer(s);if(i===_i)return n.UNSIGNED_BYTE;if(i===Yl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Kl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Nf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Uf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Lf)return n.BYTE;if(i===Df)return n.SHORT;if(i===Ao)return n.UNSIGNED_SHORT;if(i===ql)return n.INT;if(i===Hs)return n.UNSIGNED_INT;if(i===Qn)return n.FLOAT;if(i===Gs)return n.HALF_FLOAT;if(i===Ff)return n.ALPHA;if(i===Of)return n.RGB;if(i===Sn)return n.RGBA;if(i===ao)return n.DEPTH_COMPONENT;if(i===Ro)return n.DEPTH_STENCIL;if(i===Zl)return n.RED;if(i===Jl)return n.RED_INTEGER;if(i===Bf)return n.RG;if(i===jl)return n.RG_INTEGER;if(i===$l)return n.RGBA_INTEGER;if(i===Za||i===Ja||i===ja||i===$a)if(o===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ql||i===eu||i===tu||i===nu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ql)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===eu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===tu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===iu||i===su||i===ru)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===iu||i===su)return o===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ru)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ou||i===au||i===cu||i===lu||i===uu||i===hu||i===fu||i===du||i===pu||i===mu||i===gu||i===xu||i===_u||i===yu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ou)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===au)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===cu)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===lu)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===uu)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===hu)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fu)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===du)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===pu)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===mu)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===gu)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xu)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_u)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yu)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===vu||i===Mu||i===bu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===vu)return o===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Mu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===bu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Su||i===Tu||i===wu||i===Eu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Su)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Tu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Eu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Co?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var rT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oT=`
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

}`,cd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ca(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new dn({vertexShader:rT,fragmentShader:oT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new Hn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ld=class extends hs{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,m=null,g=typeof XRWebGLBinding<"u",x=new cd,p={},S=t.getContextAttributes(),b=null,y=null,E=[],R=[],A=new he,I=null,M=new Xt;M.viewport=new lt;let _=new Xt;_.viewport=new lt;let w=[M,_],N=new Nl,V=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let j=E[q];return j===void 0&&(j=new ho,E[q]=j),j.getTargetRaySpace()},this.getControllerGrip=function(q){let j=E[q];return j===void 0&&(j=new ho,E[q]=j),j.getGripSpace()},this.getHand=function(q){let j=E[q];return j===void 0&&(j=new ho,E[q]=j),j.getHandSpace()};function W(q){let j=R.indexOf(q.inputSource);if(j===-1)return;let ae=E[j];ae!==void 0&&(ae.update(q.inputSource,q.frame,l||o),ae.dispatchEvent({type:q.type,data:q.inputSource}))}function B(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Q);for(let q=0;q<E.length;q++){let j=R[q];j!==null&&(R[q]=null,E[q].disconnect(j))}V=null,G=null,x.reset();for(let q in p)delete p[q];e.setRenderTarget(b),d=null,f=null,h=null,s=null,y=null,Ee.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Q),S.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(A),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,Me=null,fe=null;S.depth&&(fe=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=S.stencil?Ro:ao,Me=S.stencil?Co:Hs);let Ce={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Ce),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Oi(f.textureWidth,f.textureHeight,{format:Sn,type:_i,depthTexture:new Aa(f.textureWidth,f.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ae={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Oi(d.framebufferWidth,d.framebufferHeight,{format:Sn,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ee.setContext(s),Ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Q(q){for(let j=0;j<q.removed.length;j++){let ae=q.removed[j],Me=R.indexOf(ae);Me>=0&&(R[Me]=null,E[Me].disconnect(ae))}for(let j=0;j<q.added.length;j++){let ae=q.added[j],Me=R.indexOf(ae);if(Me===-1){for(let Ce=0;Ce<E.length;Ce++)if(Ce>=R.length){R.push(ae),Me=Ce;break}else if(R[Ce]===null){R[Ce]=ae,Me=Ce;break}if(Me===-1)break}let fe=E[Me];fe&&fe.connect(ae)}}let X=new P,ne=new P;function _e(q,j,ae){X.setFromMatrixPosition(j.matrixWorld),ne.setFromMatrixPosition(ae.matrixWorld);let Me=X.distanceTo(ne),fe=j.projectionMatrix.elements,Ce=ae.projectionMatrix.elements,Fe=fe[14]/(fe[10]-1),L=fe[14]/(fe[10]+1),te=(fe[9]+1)/fe[5],O=(fe[9]-1)/fe[5],K=(fe[8]-1)/fe[0],ee=(Ce[8]+1)/Ce[0],de=Fe*K,oe=Fe*ee,me=Me/(-K+ee),ze=me*-K;if(j.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ze),q.translateZ(me),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),fe[10]===-1)q.projectionMatrix.copy(j.projectionMatrix),q.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let qe=Fe+me,C=L+me,v=de-ze,H=oe+(Me-ze),J=te*L/C*qe,re=O*L/C*qe;q.projectionMatrix.makePerspective(v,H,J,re,qe,C),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function U(q,j){j===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(j.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let j=q.near,ae=q.far;x.texture!==null&&(x.depthNear>0&&(j=x.depthNear),x.depthFar>0&&(ae=x.depthFar)),N.near=_.near=M.near=j,N.far=_.far=M.far=ae,(V!==N.near||G!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),V=N.near,G=N.far),N.layers.mask=q.layers.mask|6,M.layers.mask=N.layers.mask&3,_.layers.mask=N.layers.mask&5;let Me=q.parent,fe=N.cameras;U(N,Me);for(let Ce=0;Ce<fe.length;Ce++)U(fe[Ce],Me);fe.length===2?_e(N,M,_):N.projectionMatrix.copy(M.projectionMatrix),ce(q,N,Me)};function ce(q,j,ae){ae===null?q.matrix.copy(j.matrixWorld):(q.matrix.copy(ae.matrixWorld),q.matrix.invert(),q.matrix.multiply(j.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(j.projectionMatrix),q.projectionMatrixInverse.copy(j.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=fr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(q){c=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(N)},this.getCameraTexture=function(q){return p[q]};let xe=null;function ie(q,j){if(u=j.getViewerPose(l||o),m=j,u!==null){let ae=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Me=!1;ae.length!==N.cameras.length&&(N.cameras.length=0,Me=!0);for(let L=0;L<ae.length;L++){let te=ae[L],O=null;if(d!==null)O=d.getViewport(te);else{let ee=h.getViewSubImage(f,te);O=ee.viewport,L===0&&(e.setRenderTargetTextures(y,ee.colorTexture,ee.depthStencilTexture),e.setRenderTarget(y))}let K=w[L];K===void 0&&(K=new Xt,K.layers.enable(L),K.viewport=new lt,w[L]=K),K.matrix.fromArray(te.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(te.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(O.x,O.y,O.width,O.height),L===0&&(N.matrix.copy(K.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Me===!0&&N.cameras.push(K)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){h=i.getBinding();let L=h.getDepthInformation(ae[0]);L&&L.isValid&&L.texture&&x.init(L,s.renderState)}if(fe&&fe.includes("camera-access")&&g){e.state.unbindTexture(),h=i.getBinding();for(let L=0;L<ae.length;L++){let te=ae[L].camera;if(te){let O=p[te];O||(O=new Ca,p[te]=O);let K=h.getCameraImage(te);O.sourceTexture=K}}}}for(let ae=0;ae<E.length;ae++){let Me=R[ae],fe=E[ae];Me!==null&&fe!==void 0&&fe.update(Me,j,l||o)}xe&&xe(q,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),m=null}let Ee=new Sg;Ee.setAnimationLoop(ie),this.setAnimationLoop=function(q){xe=q},this.dispose=function(){}}},Ar=new sn,aT=new Ke;function cT(n,e){function t(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function i(x,p){p.color.getRGB(x.fogColor.value,Xf(n)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,S,b,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),h(x,p)):p.isMeshPhongMaterial?(r(x,p),u(x,p)):p.isMeshStandardMaterial?(r(x,p),f(x,p),p.isMeshPhysicalMaterial&&d(x,p,y)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),g(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?c(x,p,S,b):p.isSpriteMaterial?l(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,t(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===ln&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,t(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===ln&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,t(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,t(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let S=e.get(p),b=S.envMap,y=S.envMapRotation;b&&(x.envMap.value=b,Ar.copy(y),Ar.x*=-1,Ar.y*=-1,Ar.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ar.y*=-1,Ar.z*=-1),x.envMapRotation.value.setFromMatrix4(aT.makeRotationFromEuler(Ar)),x.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function c(x,p,S,b){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*S,x.scale.value=b*.5,p.map&&(x.map.value=p.map,t(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function l(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function u(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function h(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function f(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function d(x,p,S){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ln&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function g(x,p){let S=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function lT(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,b){let y=b.program;i.uniformBlockBinding(S,y)}function l(S,b){let y=s[S.id];y===void 0&&(m(S),y=u(S),s[S.id]=y,S.addEventListener("dispose",x));let E=b.program;i.updateUBOMapping(S,E);let R=e.render.frame;r[S.id]!==R&&(f(S),r[S.id]=R)}function u(S){let b=h();S.__bindingPointIndex=b;let y=n.createBuffer(),E=S.__size,R=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,E,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,y),y}function h(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let b=s[S.id],y=S.uniforms,E=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let R=0,A=y.length;R<A;R++){let I=Array.isArray(y[R])?y[R]:[y[R]];for(let M=0,_=I.length;M<_;M++){let w=I[M];if(d(w,R,M,E)===!0){let N=w.__offset,V=Array.isArray(w.value)?w.value:[w.value],G=0;for(let W=0;W<V.length;W++){let B=V[W],Q=g(B);typeof B=="number"||typeof B=="boolean"?(w.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,N+G,w.__data)):B.isMatrix3?(w.__data[0]=B.elements[0],w.__data[1]=B.elements[1],w.__data[2]=B.elements[2],w.__data[3]=0,w.__data[4]=B.elements[3],w.__data[5]=B.elements[4],w.__data[6]=B.elements[5],w.__data[7]=0,w.__data[8]=B.elements[6],w.__data[9]=B.elements[7],w.__data[10]=B.elements[8],w.__data[11]=0):(B.toArray(w.__data,G),G+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(S,b,y,E){let R=S.value,A=b+"_"+y;if(E[A]===void 0)return typeof R=="number"||typeof R=="boolean"?E[A]=R:E[A]=R.clone(),!0;{let I=E[A];if(typeof R=="number"||typeof R=="boolean"){if(I!==R)return E[A]=R,!0}else if(I.equals(R)===!1)return I.copy(R),!0}return!1}function m(S){let b=S.uniforms,y=0,E=16;for(let A=0,I=b.length;A<I;A++){let M=Array.isArray(b[A])?b[A]:[b[A]];for(let _=0,w=M.length;_<w;_++){let N=M[_],V=Array.isArray(N.value)?N.value:[N.value];for(let G=0,W=V.length;G<W;G++){let B=V[G],Q=g(B),X=y%E,ne=X%Q.boundary,_e=X+ne;y+=ne,_e!==0&&E-_e<Q.storage&&(y+=E-_e),N.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=Q.storage}}}let R=y%E;return R>0&&(y+=E-R),S.__size=y,S.__cache={},this}function g(S){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=48,b.storage=48):S.isMatrix4?(b.boundary=64,b.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),b}function x(S){let b=S.target;b.removeEventListener("dispose",x);let y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let S in s)n.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Lu=class{constructor(e={}){let{canvas:t=Wm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,S=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_s,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,E=!1;this._outputColorSpace=Pt;let R=0,A=0,I=null,M=-1,_=null,w=new lt,N=new lt,V=null,G=new Be(0),W=0,B=t.width,Q=t.height,X=1,ne=null,_e=null,U=new lt(0,0,B,Q),ce=new lt(0,0,B,Q),xe=!1,ie=new xo,Ee=!1,q=!1,j=new Ke,ae=new P,Me=new lt,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function Fe(){return I===null?X:1}let L=i;function te(T,k){return t.getContext(T,k)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",ue,!1),L===null){let k="webgl2";if(L=te(k,T),L===null)throw te(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let O,K,ee,de,oe,me,ze,qe,C,v,H,J,re,$,Ue,ye,Le,De,le,Ae,We,Oe,Te,Qe;function F(){O=new Ab(L),O.init(),Oe=new sT(L,O),K=new vb(L,O,e,Oe),ee=new nT(L,O),K.reversedDepthBuffer&&f&&ee.buffers.depth.setReversed(!0),de=new Ib(L),oe=new GS,me=new iT(L,O,ee,oe,K,Oe,de),ze=new bb(y),qe=new Eb(y),C=new Fy(L),Te=new _b(L,C),v=new Cb(L,C,de,Te),H=new Lb(L,v,C,de),le=new Pb(L,K,me),ye=new Mb(oe),J=new HS(y,ze,qe,O,K,Te,ye),re=new cT(y,oe),$=new XS,Ue=new jS(O),De=new xb(y,ze,qe,ee,H,d,c),Le=new eT(y,H,K),Qe=new lT(L,de,K,ee),Ae=new yb(L,O,de),We=new Rb(L,O,de),de.programs=J.programs,y.capabilities=K,y.extensions=O,y.properties=oe,y.renderLists=$,y.shadowMap=Le,y.state=ee,y.info=de}F();let ge=new ld(y,L);this.xr=ge,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=O.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=O.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(T){T!==void 0&&(X=T,this.setSize(B,Q,!1))},this.getSize=function(T){return T.set(B,Q)},this.setSize=function(T,k,Y=!0){if(ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=T,Q=k,t.width=Math.floor(T*X),t.height=Math.floor(k*X),Y===!0&&(t.style.width=T+"px",t.style.height=k+"px"),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(B*X,Q*X).floor()},this.setDrawingBufferSize=function(T,k,Y){B=T,Q=k,X=Y,t.width=Math.floor(T*Y),t.height=Math.floor(k*Y),this.setViewport(0,0,T,k)},this.getCurrentViewport=function(T){return T.copy(w)},this.getViewport=function(T){return T.copy(U)},this.setViewport=function(T,k,Y,Z){T.isVector4?U.set(T.x,T.y,T.z,T.w):U.set(T,k,Y,Z),ee.viewport(w.copy(U).multiplyScalar(X).round())},this.getScissor=function(T){return T.copy(ce)},this.setScissor=function(T,k,Y,Z){T.isVector4?ce.set(T.x,T.y,T.z,T.w):ce.set(T,k,Y,Z),ee.scissor(N.copy(ce).multiplyScalar(X).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(T){ee.setScissorTest(xe=T)},this.setOpaqueSort=function(T){ne=T},this.setTransparentSort=function(T){_e=T},this.getClearColor=function(T){return T.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,Y=!0){let Z=0;if(T){let z=!1;if(I!==null){let pe=I.texture.format;z=pe===$l||pe===jl||pe===Jl}if(z){let pe=I.texture.type,we=pe===_i||pe===Hs||pe===Ao||pe===Co||pe===Yl||pe===Kl,Pe=De.getClearColor(),Re=De.getClearAlpha(),He=Pe.r,Ye=Pe.g,ke=Pe.b;we?(m[0]=He,m[1]=Ye,m[2]=ke,m[3]=Re,L.clearBufferuiv(L.COLOR,0,m)):(g[0]=He,g[1]=Ye,g[2]=ke,g[3]=Re,L.clearBufferiv(L.COLOR,0,g))}else Z|=L.COLOR_BUFFER_BIT}k&&(Z|=L.DEPTH_BUFFER_BIT),Y&&(Z|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),De.dispose(),$.dispose(),Ue.dispose(),oe.dispose(),ze.dispose(),qe.dispose(),H.dispose(),Te.dispose(),Qe.dispose(),J.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",Li),ge.removeEventListener("sessionend",h0),er.stop()};function ve(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let T=de.autoReset,k=Le.enabled,Y=Le.autoUpdate,Z=Le.needsUpdate,z=Le.type;F(),de.autoReset=T,Le.enabled=k,Le.autoUpdate=Y,Le.needsUpdate=Z,Le.type=z}function ue(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function se(T){let k=T.target;k.removeEventListener("dispose",se),Ne(k)}function Ne(T){je(T),oe.remove(T)}function je(T){let k=oe.get(T).programs;k!==void 0&&(k.forEach(function(Y){J.releaseProgram(Y)}),T.isShaderMaterial&&J.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,Y,Z,z,pe){k===null&&(k=fe);let we=z.isMesh&&z.matrixWorld.determinant()<0,Pe=t_(T,k,Y,Z,z);ee.setMaterial(Z,we);let Re=Y.index,He=1;if(Z.wireframe===!0){if(Re=v.getWireframeAttribute(Y),Re===void 0)return;He=2}let Ye=Y.drawRange,ke=Y.attributes.position,ot=Ye.start*He,yt=(Ye.start+Ye.count)*He;pe!==null&&(ot=Math.max(ot,pe.start*He),yt=Math.min(yt,(pe.start+pe.count)*He)),Re!==null?(ot=Math.max(ot,0),yt=Math.min(yt,Re.count)):ke!=null&&(ot=Math.max(ot,0),yt=Math.min(yt,ke.count));let Bt=yt-ot;if(Bt<0||Bt===1/0)return;Te.setup(z,Z,Pe,Y,Re);let It,bt=Ae;if(Re!==null&&(It=C.get(Re),bt=We,bt.setIndex(It)),z.isMesh)Z.wireframe===!0?(ee.setLineWidth(Z.wireframeLinewidth*Fe()),bt.setMode(L.LINES)):bt.setMode(L.TRIANGLES);else if(z.isLine){let Ve=Z.linewidth;Ve===void 0&&(Ve=1),ee.setLineWidth(Ve*Fe()),z.isLineSegments?bt.setMode(L.LINES):z.isLineLoop?bt.setMode(L.LINE_LOOP):bt.setMode(L.LINE_STRIP)}else z.isPoints?bt.setMode(L.POINTS):z.isSprite&&bt.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)lo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),bt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(O.get("WEBGL_multi_draw"))bt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ve=z._multiDrawStarts,Dt=z._multiDrawCounts,ct=z._multiDrawCount,Fn=Re?C.get(Re).bytesPerElement:1,Gr=oe.get(Z).currentProgram.getUniforms();for(let On=0;On<ct;On++)Gr.setValue(L,"_gl_DrawID",On),bt.render(Ve[On]/Fn,Dt[On])}else if(z.isInstancedMesh)bt.renderInstances(ot,Bt,z.count);else if(Y.isInstancedBufferGeometry){let Ve=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Dt=Math.min(Y.instanceCount,Ve);bt.renderInstances(ot,Bt,Dt)}else bt.render(ot,Bt)};function At(T,k,Y){T.transparent===!0&&T.side===Zt&&T.forceSinglePass===!1?(T.side=ln,T.needsUpdate=!0,Lc(T,k,Y),T.side=gi,T.needsUpdate=!0,Lc(T,k,Y),T.side=Zt):Lc(T,k,Y)}this.compile=function(T,k,Y=null){Y===null&&(Y=T),p=Ue.get(Y),p.init(k),b.push(p),Y.traverseVisible(function(z){z.isLight&&z.layers.test(k.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),T!==Y&&T.traverseVisible(function(z){z.isLight&&z.layers.test(k.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let Z=new Set;return T.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let pe=z.material;if(pe)if(Array.isArray(pe))for(let we=0;we<pe.length;we++){let Pe=pe[we];At(Pe,Y,z),Z.add(Pe)}else At(pe,Y,z),Z.add(pe)}),p=b.pop(),Z},this.compileAsync=function(T,k,Y=null){let Z=this.compile(T,k,Y);return new Promise(z=>{function pe(){if(Z.forEach(function(we){oe.get(we).currentProgram.isReady()&&Z.delete(we)}),Z.size===0){z(T);return}setTimeout(pe,10)}O.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let dt=null;function ts(T){dt&&dt(T)}function Li(){er.stop()}function h0(){er.start()}let er=new Sg;er.setAnimationLoop(ts),typeof self<"u"&&er.setContext(self),this.setAnimationLoop=function(T){dt=T,ge.setAnimationLoop(T),T===null?er.stop():er.start()},ge.addEventListener("sessionstart",Li),ge.addEventListener("sessionend",h0),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(k),k=ge.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,k,I),p=Ue.get(T,b.length),p.init(k),b.push(p),j.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),ie.setFromProjectionMatrix(j,mi,k.reversedDepth),q=this.localClippingEnabled,Ee=ye.init(this.clippingPlanes,q),x=$.get(T,S.length),x.init(),S.push(x),ge.enabled===!0&&ge.isPresenting===!0){let pe=y.xr.getDepthSensingMesh();pe!==null&&Dh(pe,k,-1/0,y.sortObjects)}Dh(T,k,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(ne,_e),Ce=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,Ce&&De.addToRenderList(x,T),this.info.render.frame++,Ee===!0&&ye.beginShadows();let Y=p.state.shadowsArray;Le.render(Y,T,k),Ee===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=x.opaque,z=x.transmissive;if(p.setupLights(),k.isArrayCamera){let pe=k.cameras;if(z.length>0)for(let we=0,Pe=pe.length;we<Pe;we++){let Re=pe[we];d0(Z,z,T,Re)}Ce&&De.render(T);for(let we=0,Pe=pe.length;we<Pe;we++){let Re=pe[we];f0(x,T,Re,Re.viewport)}}else z.length>0&&d0(Z,z,T,k),Ce&&De.render(T),f0(x,T,k);I!==null&&A===0&&(me.updateMultisampleRenderTarget(I),me.updateRenderTargetMipmap(I)),T.isScene===!0&&T.onAfterRender(y,T,k),Te.resetDefaultState(),M=-1,_=null,b.pop(),b.length>0?(p=b[b.length-1],Ee===!0&&ye.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?x=S[S.length-1]:x=null};function Dh(T,k,Y,Z){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||ie.intersectsSprite(T)){Z&&Me.setFromMatrixPosition(T.matrixWorld).applyMatrix4(j);let we=H.update(T),Pe=T.material;Pe.visible&&x.push(T,we,Pe,Y,Me.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||ie.intersectsObject(T))){let we=H.update(T),Pe=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Me.copy(T.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Me.copy(we.boundingSphere.center)),Me.applyMatrix4(T.matrixWorld).applyMatrix4(j)),Array.isArray(Pe)){let Re=we.groups;for(let He=0,Ye=Re.length;He<Ye;He++){let ke=Re[He],ot=Pe[ke.materialIndex];ot&&ot.visible&&x.push(T,we,ot,Y,Me.z,ke)}}else Pe.visible&&x.push(T,we,Pe,Y,Me.z,null)}}let pe=T.children;for(let we=0,Pe=pe.length;we<Pe;we++)Dh(pe[we],k,Y,Z)}function f0(T,k,Y,Z){let z=T.opaque,pe=T.transmissive,we=T.transparent;p.setupLightsView(Y),Ee===!0&&ye.setGlobalState(y.clippingPlanes,Y),Z&&ee.viewport(w.copy(Z)),z.length>0&&Pc(z,k,Y),pe.length>0&&Pc(pe,k,Y),we.length>0&&Pc(we,k,Y),ee.buffers.depth.setTest(!0),ee.buffers.depth.setMask(!0),ee.buffers.color.setMask(!0),ee.setPolygonOffset(!1)}function d0(T,k,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new Oi(1,1,{generateMipmaps:!0,type:O.has("EXT_color_buffer_half_float")||O.has("EXT_color_buffer_float")?Gs:_i,minFilter:xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));let pe=p.state.transmissionRenderTarget[Z.id],we=Z.viewport||w;pe.setSize(we.z*y.transmissionResolutionScale,we.w*y.transmissionResolutionScale);let Pe=y.getRenderTarget(),Re=y.getActiveCubeFace(),He=y.getActiveMipmapLevel();y.setRenderTarget(pe),y.getClearColor(G),W=y.getClearAlpha(),W<1&&y.setClearColor(16777215,.5),y.clear(),Ce&&De.render(Y);let Ye=y.toneMapping;y.toneMapping=_s;let ke=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),Ee===!0&&ye.setGlobalState(y.clippingPlanes,Z),Pc(T,Y,Z),me.updateMultisampleRenderTarget(pe),me.updateRenderTargetMipmap(pe),O.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let yt=0,Bt=k.length;yt<Bt;yt++){let It=k[yt],bt=It.object,Ve=It.geometry,Dt=It.material,ct=It.group;if(Dt.side===Zt&&bt.layers.test(Z.layers)){let Fn=Dt.side;Dt.side=ln,Dt.needsUpdate=!0,p0(bt,Y,Z,Ve,Dt,ct),Dt.side=Fn,Dt.needsUpdate=!0,ot=!0}}ot===!0&&(me.updateMultisampleRenderTarget(pe),me.updateRenderTargetMipmap(pe))}y.setRenderTarget(Pe,Re,He),y.setClearColor(G,W),ke!==void 0&&(Z.viewport=ke),y.toneMapping=Ye}function Pc(T,k,Y){let Z=k.isScene===!0?k.overrideMaterial:null;for(let z=0,pe=T.length;z<pe;z++){let we=T[z],Pe=we.object,Re=we.geometry,He=we.group,Ye=we.material;Ye.allowOverride===!0&&Z!==null&&(Ye=Z),Pe.layers.test(Y.layers)&&p0(Pe,k,Y,Re,Ye,He)}}function p0(T,k,Y,Z,z,pe){T.onBeforeRender(y,k,Y,Z,z,pe),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),z.onBeforeRender(y,k,Y,Z,T,pe),z.transparent===!0&&z.side===Zt&&z.forceSinglePass===!1?(z.side=ln,z.needsUpdate=!0,y.renderBufferDirect(Y,k,Z,z,T,pe),z.side=gi,z.needsUpdate=!0,y.renderBufferDirect(Y,k,Z,z,T,pe),z.side=Zt):y.renderBufferDirect(Y,k,Z,z,T,pe),T.onAfterRender(y,k,Y,Z,z,pe)}function Lc(T,k,Y){k.isScene!==!0&&(k=fe);let Z=oe.get(T),z=p.state.lights,pe=p.state.shadowsArray,we=z.state.version,Pe=J.getParameters(T,z.state,pe,k,Y),Re=J.getProgramCacheKey(Pe),He=Z.programs;Z.environment=T.isMeshStandardMaterial?k.environment:null,Z.fog=k.fog,Z.envMap=(T.isMeshStandardMaterial?qe:ze).get(T.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,He===void 0&&(T.addEventListener("dispose",se),He=new Map,Z.programs=He);let Ye=He.get(Re);if(Ye!==void 0){if(Z.currentProgram===Ye&&Z.lightsStateVersion===we)return g0(T,Pe),Ye}else Pe.uniforms=J.getUniforms(T),T.onBeforeCompile(Pe,y),Ye=J.acquireProgram(Pe,Re),He.set(Re,Ye),Z.uniforms=Pe.uniforms;let ke=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ke.clippingPlanes=ye.uniform),g0(T,Pe),Z.needsLights=i_(T),Z.lightsStateVersion=we,Z.needsLights&&(ke.ambientLightColor.value=z.state.ambient,ke.lightProbe.value=z.state.probe,ke.directionalLights.value=z.state.directional,ke.directionalLightShadows.value=z.state.directionalShadow,ke.spotLights.value=z.state.spot,ke.spotLightShadows.value=z.state.spotShadow,ke.rectAreaLights.value=z.state.rectArea,ke.ltc_1.value=z.state.rectAreaLTC1,ke.ltc_2.value=z.state.rectAreaLTC2,ke.pointLights.value=z.state.point,ke.pointLightShadows.value=z.state.pointShadow,ke.hemisphereLights.value=z.state.hemi,ke.directionalShadowMap.value=z.state.directionalShadowMap,ke.directionalShadowMatrix.value=z.state.directionalShadowMatrix,ke.spotShadowMap.value=z.state.spotShadowMap,ke.spotLightMatrix.value=z.state.spotLightMatrix,ke.spotLightMap.value=z.state.spotLightMap,ke.pointShadowMap.value=z.state.pointShadowMap,ke.pointShadowMatrix.value=z.state.pointShadowMatrix),Z.currentProgram=Ye,Z.uniformsList=null,Ye}function m0(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=Do.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function g0(T,k){let Y=oe.get(T);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function t_(T,k,Y,Z,z){k.isScene!==!0&&(k=fe),me.resetTextureUnits();let pe=k.fog,we=Z.isMeshStandardMaterial?k.environment:null,Pe=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:cn,Re=(Z.isMeshStandardMaterial?qe:ze).get(Z.envMap||we),He=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Ye=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),ke=!!Y.morphAttributes.position,ot=!!Y.morphAttributes.normal,yt=!!Y.morphAttributes.color,Bt=_s;Z.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Bt=y.toneMapping);let It=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,bt=It!==void 0?It.length:0,Ve=oe.get(Z),Dt=p.state.lights;if(Ee===!0&&(q===!0||T!==_)){let vn=T===_&&Z.id===M;ye.setState(Z,T,vn)}let ct=!1;Z.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==Dt.state.version||Ve.outputColorSpace!==Pe||z.isBatchedMesh&&Ve.batching===!1||!z.isBatchedMesh&&Ve.batching===!0||z.isBatchedMesh&&Ve.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ve.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ve.instancing===!1||!z.isInstancedMesh&&Ve.instancing===!0||z.isSkinnedMesh&&Ve.skinning===!1||!z.isSkinnedMesh&&Ve.skinning===!0||z.isInstancedMesh&&Ve.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ve.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ve.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ve.instancingMorph===!1&&z.morphTexture!==null||Ve.envMap!==Re||Z.fog===!0&&Ve.fog!==pe||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==ye.numPlanes||Ve.numIntersection!==ye.numIntersection)||Ve.vertexAlphas!==He||Ve.vertexTangents!==Ye||Ve.morphTargets!==ke||Ve.morphNormals!==ot||Ve.morphColors!==yt||Ve.toneMapping!==Bt||Ve.morphTargetsCount!==bt)&&(ct=!0):(ct=!0,Ve.__version=Z.version);let Fn=Ve.currentProgram;ct===!0&&(Fn=Lc(Z,k,z));let Gr=!1,On=!1,$o=!1,Nt=Fn.getUniforms(),Zn=Ve.uniforms;if(ee.useProgram(Fn.program)&&(Gr=!0,On=!0,$o=!0),Z.id!==M&&(M=Z.id,On=!0),Gr||_!==T){ee.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Nt.setValue(L,"projectionMatrix",T.projectionMatrix),Nt.setValue(L,"viewMatrix",T.matrixWorldInverse);let Cn=Nt.map.cameraPosition;Cn!==void 0&&Cn.setValue(L,ae.setFromMatrixPosition(T.matrixWorld)),K.logarithmicDepthBuffer&&Nt.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Nt.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),_!==T&&(_=T,On=!0,$o=!0)}if(z.isSkinnedMesh){Nt.setOptional(L,z,"bindMatrix"),Nt.setOptional(L,z,"bindMatrixInverse");let vn=z.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),Nt.setValue(L,"boneTexture",vn.boneTexture,me))}z.isBatchedMesh&&(Nt.setOptional(L,z,"batchingTexture"),Nt.setValue(L,"batchingTexture",z._matricesTexture,me),Nt.setOptional(L,z,"batchingIdTexture"),Nt.setValue(L,"batchingIdTexture",z._indirectTexture,me),Nt.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&Nt.setValue(L,"batchingColorTexture",z._colorsTexture,me));let Jn=Y.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&le.update(z,Y,Fn),(On||Ve.receiveShadow!==z.receiveShadow)&&(Ve.receiveShadow=z.receiveShadow,Nt.setValue(L,"receiveShadow",z.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Zn.envMap.value=Re,Zn.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&k.environment!==null&&(Zn.envMapIntensity.value=k.environmentIntensity),On&&(Nt.setValue(L,"toneMappingExposure",y.toneMappingExposure),Ve.needsLights&&n_(Zn,$o),pe&&Z.fog===!0&&re.refreshFogUniforms(Zn,pe),re.refreshMaterialUniforms(Zn,Z,X,Q,p.state.transmissionRenderTarget[T.id]),Do.upload(L,m0(Ve),Zn,me)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Do.upload(L,m0(Ve),Zn,me),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Nt.setValue(L,"center",z.center),Nt.setValue(L,"modelViewMatrix",z.modelViewMatrix),Nt.setValue(L,"normalMatrix",z.normalMatrix),Nt.setValue(L,"modelMatrix",z.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let vn=Z.uniformsGroups;for(let Cn=0,Nh=vn.length;Cn<Nh;Cn++){let tr=vn[Cn];Qe.update(tr,Fn),Qe.bind(tr,Fn)}}return Fn}function n_(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function i_(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(T,k,Y){let Z=oe.get(T);Z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),oe.get(T.texture).__webglTexture=k,oe.get(T.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Y,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){let Y=oe.get(T);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0};let s_=L.createFramebuffer();this.setRenderTarget=function(T,k=0,Y=0){I=T,R=k,A=Y;let Z=!0,z=null,pe=!1,we=!1;if(T){let Re=oe.get(T);if(Re.__useDefaultFramebuffer!==void 0)ee.bindFramebuffer(L.FRAMEBUFFER,null),Z=!1;else if(Re.__webglFramebuffer===void 0)me.setupRenderTarget(T);else if(Re.__hasExternalTextures)me.rebindTextures(T,oe.get(T.texture).__webglTexture,oe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ke=T.depthTexture;if(Re.__boundDepthTexture!==ke){if(ke!==null&&oe.has(ke)&&(T.width!==ke.image.width||T.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(T)}}let He=T.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(we=!0);let Ye=oe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ye[k])?z=Ye[k][Y]:z=Ye[k],pe=!0):T.samples>0&&me.useMultisampledRTT(T)===!1?z=oe.get(T).__webglMultisampledFramebuffer:Array.isArray(Ye)?z=Ye[Y]:z=Ye,w.copy(T.viewport),N.copy(T.scissor),V=T.scissorTest}else w.copy(U).multiplyScalar(X).floor(),N.copy(ce).multiplyScalar(X).floor(),V=xe;if(Y!==0&&(z=s_),ee.bindFramebuffer(L.FRAMEBUFFER,z)&&Z&&ee.drawBuffers(T,z),ee.viewport(w),ee.scissor(N),ee.setScissorTest(V),pe){let Re=oe.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+k,Re.__webglTexture,Y)}else if(we){let Re=k;for(let He=0;He<T.textures.length;He++){let Ye=oe.get(T.textures[He]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+He,Ye.__webglTexture,Y,Re)}}else if(T!==null&&Y!==0){let Re=oe.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Re.__webglTexture,Y)}M=-1},this.readRenderTargetPixels=function(T,k,Y,Z,z,pe,we,Pe=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=oe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&we!==void 0&&(Re=Re[we]),Re){ee.bindFramebuffer(L.FRAMEBUFFER,Re);try{let He=T.textures[Pe],Ye=He.format,ke=He.type;if(!K.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-Z&&Y>=0&&Y<=T.height-z&&(T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Pe),L.readPixels(k,Y,Z,z,Oe.convert(Ye),Oe.convert(ke),pe))}finally{let He=I!==null?oe.get(I).__webglFramebuffer:null;ee.bindFramebuffer(L.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(T,k,Y,Z,z,pe,we,Pe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=oe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&we!==void 0&&(Re=Re[we]),Re)if(k>=0&&k<=T.width-Z&&Y>=0&&Y<=T.height-z){ee.bindFramebuffer(L.FRAMEBUFFER,Re);let He=T.textures[Pe],Ye=He.format,ke=He.type;if(!K.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ot),L.bufferData(L.PIXEL_PACK_BUFFER,pe.byteLength,L.STREAM_READ),T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Pe),L.readPixels(k,Y,Z,z,Oe.convert(Ye),Oe.convert(ke),0);let yt=I!==null?oe.get(I).__webglFramebuffer:null;ee.bindFramebuffer(L.FRAMEBUFFER,yt);let Bt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Xm(L,Bt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ot),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,pe),L.deleteBuffer(ot),L.deleteSync(Bt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,Y=0){let Z=Math.pow(2,-Y),z=Math.floor(T.image.width*Z),pe=Math.floor(T.image.height*Z),we=k!==null?k.x:0,Pe=k!==null?k.y:0;me.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,Y,0,0,we,Pe,z,pe),ee.unbindTexture()};let r_=L.createFramebuffer(),o_=L.createFramebuffer();this.copyTextureToTexture=function(T,k,Y=null,Z=null,z=0,pe=null){pe===null&&(z!==0?(lo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=z,z=0):pe=0);let we,Pe,Re,He,Ye,ke,ot,yt,Bt,It=T.isCompressedTexture?T.mipmaps[pe]:T.image;if(Y!==null)we=Y.max.x-Y.min.x,Pe=Y.max.y-Y.min.y,Re=Y.isBox3?Y.max.z-Y.min.z:1,He=Y.min.x,Ye=Y.min.y,ke=Y.isBox3?Y.min.z:0;else{let Jn=Math.pow(2,-z);we=Math.floor(It.width*Jn),Pe=Math.floor(It.height*Jn),T.isDataArrayTexture?Re=It.depth:T.isData3DTexture?Re=Math.floor(It.depth*Jn):Re=1,He=0,Ye=0,ke=0}Z!==null?(ot=Z.x,yt=Z.y,Bt=Z.z):(ot=0,yt=0,Bt=0);let bt=Oe.convert(k.format),Ve=Oe.convert(k.type),Dt;k.isData3DTexture?(me.setTexture3D(k,0),Dt=L.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(me.setTexture2DArray(k,0),Dt=L.TEXTURE_2D_ARRAY):(me.setTexture2D(k,0),Dt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,k.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,k.unpackAlignment);let ct=L.getParameter(L.UNPACK_ROW_LENGTH),Fn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Gr=L.getParameter(L.UNPACK_SKIP_PIXELS),On=L.getParameter(L.UNPACK_SKIP_ROWS),$o=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,It.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,It.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,He),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ye),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ke);let Nt=T.isDataArrayTexture||T.isData3DTexture,Zn=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){let Jn=oe.get(T),vn=oe.get(k),Cn=oe.get(Jn.__renderTarget),Nh=oe.get(vn.__renderTarget);ee.bindFramebuffer(L.READ_FRAMEBUFFER,Cn.__webglFramebuffer),ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,Nh.__webglFramebuffer);for(let tr=0;tr<Re;tr++)Nt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,oe.get(T).__webglTexture,z,ke+tr),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,oe.get(k).__webglTexture,pe,Bt+tr)),L.blitFramebuffer(He,Ye,we,Pe,ot,yt,we,Pe,L.DEPTH_BUFFER_BIT,L.NEAREST);ee.bindFramebuffer(L.READ_FRAMEBUFFER,null),ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(z!==0||T.isRenderTargetTexture||oe.has(T)){let Jn=oe.get(T),vn=oe.get(k);ee.bindFramebuffer(L.READ_FRAMEBUFFER,r_),ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,o_);for(let Cn=0;Cn<Re;Cn++)Nt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Jn.__webglTexture,z,ke+Cn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Jn.__webglTexture,z),Zn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,vn.__webglTexture,pe,Bt+Cn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,vn.__webglTexture,pe),z!==0?L.blitFramebuffer(He,Ye,we,Pe,ot,yt,we,Pe,L.COLOR_BUFFER_BIT,L.NEAREST):Zn?L.copyTexSubImage3D(Dt,pe,ot,yt,Bt+Cn,He,Ye,we,Pe):L.copyTexSubImage2D(Dt,pe,ot,yt,He,Ye,we,Pe);ee.bindFramebuffer(L.READ_FRAMEBUFFER,null),ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Zn?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(Dt,pe,ot,yt,Bt,we,Pe,Re,bt,Ve,It.data):k.isCompressedArrayTexture?L.compressedTexSubImage3D(Dt,pe,ot,yt,Bt,we,Pe,Re,bt,It.data):L.texSubImage3D(Dt,pe,ot,yt,Bt,we,Pe,Re,bt,Ve,It):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,pe,ot,yt,we,Pe,bt,Ve,It.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,pe,ot,yt,It.width,It.height,bt,It.data):L.texSubImage2D(L.TEXTURE_2D,pe,ot,yt,we,Pe,bt,Ve,It);L.pixelStorei(L.UNPACK_ROW_LENGTH,ct),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Fn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Gr),L.pixelStorei(L.UNPACK_SKIP_ROWS,On),L.pixelStorei(L.UNPACK_SKIP_IMAGES,$o),pe===0&&k.generateMipmaps&&L.generateMipmap(Dt),ee.unbindTexture()},this.initRenderTarget=function(T){oe.get(T).__webglFramebuffer===void 0&&me.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?me.setTextureCube(T,0):T.isData3DTexture?me.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?me.setTexture2DArray(T,0):me.setTexture2D(T,0),ee.unbindTexture()},this.resetState=function(){R=0,A=0,I=null,ee.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};function Nu(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Ct,l=0;for(let u=0;u<n.length;++u){let h=n[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0,h=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=n[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=Cg(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let g=0;g<o[u].length;++g)d.push(o[u][g][f]);let m=Cg(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}return c}function Cg(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new it(o,t,i),c=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<t;m++){let g=u.getComponent(f,m);a.setComponent(f+h,m,g)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function hd(n,e){if(e===kf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Io||e===Qa){let t=n.getIndex();if(t===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===Io)for(let o=1;o<=i;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var{PI:st,sin:uT,cos:hT}=Math,D={white:15921903,steel:12830926,grey:8225675,iron:3883080,dark:1447964,glass:1054752,red:14883115,blue:1851270,cell:2377342,gold:16761402,bronze:9067066,amber:16758062,cyan:3725055,green:6160288,hot:16722458,violet:12946431},Uu=new $t({vertexColors:!0,roughness:.42,metalness:.28});Uu.onBeforeCompile=n=>{n.vertexShader=`attribute float lit;varying float vLit;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vLit=lit;`),n.fragmentShader=`varying float vLit;
`+n.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vColor.rgb*vLit;`)};var tc=new wt,Rg=new Be,fT={T:"04 24|14 10",E:"24 04 00 20|02 12",S:"24 04 02 22 20 00",L:"04 00 20",A:"00 03 14 23 20|02 22",P:"00 04 24 22 02",C:"24 04 00 20",X:"04 20|24 00",2:"04 24 22 02 00 20"},fd=class{constructor(){this.parts=[],this.base=new Ke}add(e,t,i=0,s=0,r=0,o=1,a=1,c=1,l=0,u=0,h=0,f=0){tc.position.set(i,s,r),tc.rotation.set(l,u,h),tc.scale.set(o,a,c),tc.updateMatrix();let d=e.index?e.toNonIndexed():e;d.deleteAttribute("uv"),d.clearGroups(),d.applyMatrix4(tc.matrix).applyMatrix4(this.base);let m=d.attributes.position.count,g=new Float32Array(m*3);Rg.setHex(t);for(let x=0;x<m;x++)Rg.toArray(g,x*3);return d.setAttribute("color",new it(g,3)),d.setAttribute("lit",new it(new Float32Array(m).fill(f),1)),this.parts.push(d),this}box(e,t,i,s,r,o,a,c=0,l=0,u=0){return this.add(new Kt,e,t,i,s,r,o,a,c,l,u)}glow(e,t,i,s,r,o,a,c=0,l=0,u=0,h=1.1){return this.add(new Kt,e,t,i,s,r,o,a,c,l,u,h)}cyl(e,t,i,s,r,o,a,c=14,l=0,u=0,h=0){return this.add(new Bi(r,o,a,c),e,t,i,s,1,1,1,l,0,u,h)}ball(e,t,i,s,r,o=r,a=r,c=0,l=12){return this.add(new zs(1,l,Math.max(6,l-4)),e,t,i,s,r,o,a,0,0,0,c)}ring(e,t,i,s,r,o,a=2*st,c=0,l=0,u=0,h=0){return this.add(new Ba(r,o,6,24,a),e,t,i,s,1,1,1,c,l,u,h)}lathe(e,t,i=0,s=0,r=0,o=16,a=0){return this.add(new bo(t.map(c=>new he(...c)),o),e,i,s,r,1,1,1,0,0,0,a)}slab(e,t,i,s,r,o,a=0){let c=new Mo(new _r(t.map(l=>new he(...l))),{depth:o,bevelEnabled:!1});return c.translate(0,0,-o/2),this.add(c,e,i,s,r,1,1,1,0,0,0,a)}side(e,t,i,s,r=0){let o=new Mo(new _r(t.map(([a,c])=>new he(-a,c))),{depth:s,bevelEnabled:!1});return o.translate(0,0,-s/2),o.rotateY(st/2),this.add(o,e,i,0,0,1,1,1,0,0,0,r)}bar(e,t,i,s,r,o,a,c=a,l=0){return this.add(new Kt,e,(t+s)/2,(i+r)/2,o,Math.hypot(s-t,r-i)+a*.6,a,c,0,0,Math.atan2(r-i,s-t),l)}rod(e,t,i,s,r=0){let o=new P(...t),a=new P(...i),c=a.clone().sub(o),l=o.add(a).multiplyScalar(.5),u=new Kt(s,c.length(),s).applyQuaternion(new vt().setFromUnitVectors(new P(0,1,0),c.normalize()));return this.add(u,e,l.x,l.y,l.z,1,1,1,0,0,0,r)}text(e,t,i,s,r,o,a=0){let c=o/4,l=c*3.6,u=i-(t.length*l-c*1.6)/2;return[...t].forEach((h,f)=>{for(let d of fT[h].split("|")){let m=d.split(" ").map(g=>[u+f*l+g[0]*c,s-o/2+g[1]*c]);for(let g=1;g<m.length;g++)this.bar(e,...m[g-1],...m[g],r,c*.62,c*.3,a)}}),this}emblem(e,t,i,s,r,o=0){let a=c=>c.map(([l,u])=>[l*r,u*r]);return this.slab(e,a([[0,-.5],[.13,.22],[.3,.2],[.42,.3],[.14,.3],[0,.2],[-.14,.3],[-.42,.3],[-.3,.2],[-.13,.22]]),t,i,s,r*.08,o),this.slab(e,a([[-.5,.36],[0,.42],[.5,.36],[.46,.44],[0,.5],[-.46,.44]]),t,i,s,r*.08,o)}chev(e,t,i,s,r,o=.2){for(let a of[-1,1])this.glow(e,t+a*o*.42,i,s,o,o*.3,.03,0,0,-a*r*.6);return this}within(e,t,i,s,r,o,a,c){let l=this.base,u=new wt;return u.position.set(e,t,i),u.rotation.set(s,r,o),u.scale.setScalar(a),u.updateMatrix(),this.base=l.clone().multiply(u.matrix),c(this),this.base=l,this}done(){let e=Nu(this.parts);return this.parts.forEach(t=>t.dispose()),e.computeBoundingSphere(),e}},xt=n=>{let e=new fd;return n(e),e.done()},ei=n=>new ut(n,Uu);function Pg(n,e,t,i=!0,s=14){let r=t*.74;n.cyl(D.white,0,r*.5+.04*t,0,e,e,r-.04*t,s),n.cyl(D.dark,0,t*.47,0,e*1.02,e*1.02,t*.09,s),n.cyl(D.grey,0,t*.12,0,e*1.01,e*1.01,t*.1,s),n.cyl(D.dark,0,t*.03,0,e*.8,e*.95,t*.06,s),n.lathe(D.white,[[e,r],[e*1.3,r+t*.04],[e*1.3,t*.86],[e*1.12,t*.92],[e*.7,t*.97],[0,t]],0,0,0,s);for(let o=0;o<4;o++){let a=o*st/2+st/4,c=hT(a),l=uT(a);n.box(D.iron,c*e*1.35,t*.49,l*e*1.35,e*.8,t*.012,e*.7,0,-a,0),i&&n.rod(D.dark,[c*e*.9,t*.17,l*e*.9],[c*e*1.75,0,l*e*1.75],e*.28)}return n}function dT(n,e,t,i=16){n.lathe(D.steel,[[0,0],[e,0],[e,t*.72],[e*.86,t*.84],[e*.5,t*.94],[0,t]],0,0,0,i),n.add(new bo([[e*1.02,t*.02],[e*1.02,t*.72],[e*.88,t*.84],[e*.52,t*.94],[0,t*1.002]].map(s=>new he(...s)),i/2,st*.6,st*.8),D.dark);for(let s of[-1,1])n.slab(D.dark,[[s*e*.9,t*.02],[s*e*1.9,t*.02],[s*e*1.8,t*.2],[s*e*.9,t*.3]],0,0,0,e*.14),n.slab(D.dark,[[s*e*.8,t*.74],[s*e*1.5,t*.76],[s*e*1.3,t*.84],[s*e*.6,t*.9]],0,0,0,e*.12);for(let s=1;s<8;s++)n.cyl(D.grey,0,t*s*.09,0,e*1.008,e*1.008,t*.004,i);return n}function Lg(n,e,t,i=!0){let s=i?t*.42:0;if(i){n.cyl(D.white,0,s/2,0,e,e,s,16),n.add(new Bi(e*1.02,e*1.02,s*.86,10,1,!0,st*.7,st*.8),D.cell,0,s/2,0);for(let o of[-1,1])n.slab(D.dark,[[o*e*.95,0],[o*e*1.35,0],[o*e*.95,s*.7]],0,0,0,e*.1)}let r=t-s;n.cyl(D.dark,0,s+r*.05,0,e*1.02,e*.95,r*.1,16),n.lathe(D.white,[[e,s+r*.1],[e*.98,s+r*.25],[e*.55,s+r*.82],[e*.42,s+r*.95],[0,s+r]],0,0,0,16),n.ball(D.glass,0,s+r*.5,e*.74,e*.2,e*.2,e*.1);for(let o of[-1,1])n.box(D.iron,o*e*.62,s+r*.3,e*.62,e*.22,r*.25,e*.22,0,o*.8,0);return n}function Ig(n){n.side(D.steel,[[2.8,.45],[2.85,1.05],[.5,1.9],[-2.8,1.35],[-2.8,.45]],0,2.05),n.side(D.glass,[[1.75,1.4],[.5,1.86],[-1.1,1.6],[-1.1,1.3]],0,2.09),n.side(D.glass,[[1.95,1.39],[.62,1.88],[.62,1.8],[1.9,1.33]],0,1.8),n.glow(15268095,0,1.04,2.86,2,.06,.05),n.glow(D.hot,0,1.33,-2.81,2,.06,.05),n.box(D.dark,0,.55,2.75,1.9,.3,.2);for(let e of[1.8,-1.8])for(let t of[-1,1])n.cyl(D.dark,t*.95,.45,e,.45,.45,.36,12,0,st/2),n.cyl(D.grey,t*1.14,.45,e,.26,.26,.02,6,0,st/2);return n}function pT(n,e,t,i){n.box(D.white,0,t/2,0,e,t,i),n.box(D.grey,0,t*.04,0,e*1.01,t*.08,i*1.01);let s=Math.max(2,Math.round(e/(t*.45)));for(let r=0;r<s;r++){let o=(r-(s-1)/2)*e/s;n.box(D.steel,o,t*.52,i/2,e/s*.86,t*.78,.02*t),n.box(D.iron,o,t*.75,i/2+.01*t,e/s*.6,t*.16,.02*t)}return n.box(D.red,0,t*.95,i/2+.01*t,e*.5,t*.04,.02*t),n}function mT(n,e=1){return n.within(0,0,0,0,0,0,e,t=>{t.slab(D.white,[[-.35,0],[.35,0],[.38,1.6],[.2,1.9],[-.2,1.9],[-.38,1.6]],0,0,0,.3),t.slab(D.red,[[-.2,.25],[.2,.25],[.24,1.5],[.12,1.68],[-.12,1.68],[-.24,1.5]],0,0,.16,.03),t.box(D.dark,0,.95,.18,.26,1.1,.03),t.box(D.dark,.42,.8,0,.06,1.2,.06)}),n}function gT(n,e,t){let i=e/2;for(let o of[-1,1])for(let a of[-1,1])n.box(D.iron,o*i,t/2,a*i,e*.14,t,e*.14);let s=Math.round(t/e),r=t/s;for(let o=0;o<s;o++){let a=o*r;for(let c of[-1,1])n.box(D.grey,0,a+r,c*i,e,e*.08,e*.08),n.box(D.grey,c*i,a+r,0,e*.08,e*.08,e),n.rod(D.grey,[-i,a,c*i],[i,a+r,c*i],e*.06),n.rod(D.grey,[c*i,a,-i],[c*i,a+r,i],e*.06)}n.box(D.dark,i,t*.74,0,e*.5,e*.9,e*1.2);for(let o of[-1,1])n.box(D.dark,i+e*1.1,t*.74,o*e*.55,e*2.2,e*.28,e*.22);return n.glow(D.hot,0,t+e*.2,0,e*.2,e*.3,e*.2),n}function Fu(n=.5,e=1.2){return xt(t=>{let i=-n/2;t.box(D.iron,0,.08,i,e,.16,n),t.box(D.steel,0,.27,i,e*.96,.26,n*.92);for(let s=0;s<6;s++)t.cyl(s%2?D.grey:D.steel,(s-2.5)*e*.15,.41,i,.07,.07,n*.8,8,st/2);t.box(D.dark,0,.24,0,e*.8,.26,.03),t.emblem(D.red,0,.24,.02,.24,.8);for(let s of[-1,1])t.chev(D.amber,s*e*.3,.24,.03,1,.13),t.glow(D.amber,s*e*.49,.3,i,.03,.06,n)})}function Ou(n=1.25,e=2.7,t=.4){return xt(i=>{let s=-t/2,r=e-n,o=.78,a=[[-o,n],[o,n],[o,e-r*.3],[o*.6,e],[-o*.6,e],[-o,e-r*.3]];i.slab(D.white,a,0,0,s,t);let c=[[-o*.72,n+r*.1],[o*.72,n+r*.1],[o*.72,e-r*.36],[o*.48,e-r*.14],[-o*.48,e-r*.14],[-o*.72,e-r*.36]];i.slab(D.red,c,0,0,.01,.03,.35),i.slab(D.dark,c.map(([l,u])=>[l*.8,n+r*.5+(u-n-r*.5)*.72]),0,0,.03,.03),i.chev(D.cyan,0,n+r*.56,.06,-1,.26),i.chev(D.cyan,0,n+r*.56-Math.min(.3,r*.25),.06,-1,.26),i.glow(D.cyan,0,n+.03,s,o*2,.06,t+.04);for(let l of[-1,1])i.box(D.white,l*.73,n/2,s,.1,n,.16),i.box(D.red,l*.675,n/2,s,.02,n,.17)})}function Bu(n=4.2,e=.4){return xt(t=>{let i=-e/2,s=Math.min(.34,n*.1);t.box(D.iron,0,.1,i,1.4,.2,e+.3),t.glow(D.hot,0,.2,i,1.42,.04,e+.32),t.within(0,.15,i,0,0,0,1,a=>Pg(a,s,n-.15));let r=n*.72,o=i-s-.08;for(let a of[-1,1])t.box(D.iron,a*.62,r/2,o,.1,r,.12);for(let a=.3;a<r-.5;a+=.8)t.box(D.grey,0,a,o,1.24,.07,.08),t.bar(D.grey,-.6,a,.6,a+.8,o,.06);t.glow(D.hot,0,r,o,1.34,.07,.14),t.box(D.dark,0,n*.3,i+s*.98,.4,.4,.04),t.bar(D.hot,-.13,n*.3-.13,.13,n*.3+.13,i+s+.03,.07,.03,1),t.bar(D.hot,-.13,n*.3+.13,.13,n*.3-.13,i+s+.03,.07,.03,1)})}function Dg(n=D.white){return xt(e=>{e.side(n,[[0,.3],[0,1.15],[-.12,1.45],[-.5,1.95],[-.95,2.22],[-1.4,2.3],[-2.4,2.3],[-2.4,.3]],0,1.5),e.side(D.glass,[[-.1,1.42],[-.5,1.96],[-.62,2.02],[-.62,1.36],[-.16,1.36]],0,1.3),e.side(D.glass,[[-.3,1.4],[-.62,1.85],[-1.5,1.9],[-1.5,1.4]],0,1.53),e.box(D.dark,0,.42,-.05,1.4,.26,.14);for(let t of[-1,1])e.glow(15398655,t*.5,.82,.01,.36,.07,.04,0,0,t*.18),e.cyl(D.dark,t*.66,.38,-1.3,.38,.38,.24,12,0,st/2);e.emblem(D.red,0,1.08,.02,.3,.6),e.box(D.iron,0,.2,-1.3,1.2,.3,2.2)})}function ku(n=D.white,e=D.red){return xt(t=>{t.box(n,0,1.42,-.5,1.5,1.68,1),t.box(D.iron,0,2.27,-.5,1.54,.06,1),t.box(D.dark,0,.4,-.5,1.2,.4,1);for(let i of[-1,1])t.box(e,i*.755,1,-.5,.02,.22,1),t.glow(D.amber,i*.775,2.26,-.5,.04,.05,1)})}function Ng(){return xt(n=>{for(let e of[-1,1])n.cyl(D.dark,e*.64,.38,0,.38,.38,.26,12,0,st/2),n.cyl(D.steel,e*.78,.38,0,.18,.18,.02,8,0,st/2)})}function Ug(){return xt(n=>{n.box(D.white,0,1.42,-.05,1.5,1.68,.1),n.box(D.grey,0,1.42,.005,.03,1.6,.02);for(let e of[-1,1])n.box(D.grey,e*.35,1.42,.01,.04,1.5,.02),n.glow(D.hot,e*.55,.75,.02,.25,.12,.03)})}function Fg(){return xt(n=>{n.side(D.dark,[[1.3,-.3],[1.3,0],[.2,.4],[-1.3,.12],[-1.3,-.3]],0,1.56),n.side(D.steel,[[1.2,-.22],[1.2,-.04],[.2,.32],[-1.2,.07],[-1.2,-.22]],0,1.58)})}function Og(){return xt(n=>{n.side(D.steel,[[0,.45],[0,1.15],[-2.1,2.3],[-4.6,1.85],[-4.6,.45]],0,1.56),n.side(D.glass,[[-.45,1.41],[-1.95,2.23],[-2,2.15],[-.55,1.36]],0,1.38),n.side(D.glass,[[-.8,1.4],[-2.1,2.12],[-3.3,1.92],[-3.3,1.4]],0,1.59),n.glow(15793407,0,1.13,.02,1.56,.09,.05,0,0,0,2),n.box(D.dark,0,.6,-.02,1.56,.36,.12),n.box(D.iron,0,.28,-2.3,1.2,.3,4.3);for(let e of[-1,-3.7])for(let t of[-1,1])n.cyl(D.dark,t*.7,.45,e,.45,.45,.22,12,0,st/2),n.cyl(D.grey,t*.82,.45,e,.26,.26,.02,6,0,st/2)})}function zu(){return xt(n=>{n.box(D.white,0,.2,0,.34,.4,.26),n.box(D.iron,0,.24,.135,.22,.14,.02),n.glow(D.hot,0,.42,0,.3,.04,.2)})}function dd(n){return xt(e=>{e.box(D.iron,0,0,0,.9,.24,.3),e.glow(n,0,.14,0,.9,.05,.12);for(let t of[-1,1])e.box(D.steel,t*.4,.2,0,.08,.3,.3)})}function Bg(n=.8){return xt(e=>{let t=-n/2;e.box(D.dark,0,2.1,t,.9,4.2,n*.6);for(let i of[-1,1])e.box(D.grey,i*.6,2.1,t,.16,4.2,n);for(let i=0;i<5;i++){let s=i*.84;e.box(D.steel,0,s+.05,-.05,1.3,.1,.1),e.bar(D.steel,-.6,s+.05,.6,s+.89,-.05,.08)}e.box(D.iron,0,2.3,t,1.5,.9,n+.1);for(let i of[-1,1])e.box(D.dark,i*.55,2.3,.25,.3,.5,.6);e.glow(D.amber,0,2.3,.06,.7,.16,.04),e.glow(D.hot,0,4.3,t,.4,.2,.4),e.box(D.iron,0,.12,t,1.5,.24,n)})}function kg(n=.6){return xt(e=>{e.within(0,0,-n/2,0,0,0,1,t=>Lg(t,.7,4.2)),e.glow(D.hot,0,1.78,-n/2+.72,.8,.06,.04)})}function zg(){return xt(n=>{n.box(D.iron,0,2.1,0,.14,4.2,.14),n.box(D.steel,0,2.3,0,1.6,3.7,.06);for(let e=0;e<6;e++)for(let t of[-1,1])n.box(D.cell,t*.39,.78+e*.61,.04,.72,.55,.03);n.glow(D.hot,0,.45,.05,1.6,.06,.04),n.glow(D.hot,0,4.15,.05,1.6,.06,.04)})}function Vg(n=.9){return xt(e=>{let t=-n/2;e.box(D.iron,0,.4,t,1.5,.8,n),e.box(D.red,0,3.7,t,1.5,1,n),e.text(D.white,"TESLA",0,3.7,.02,.26,.5);for(let i of[-1,1])e.cyl(D.steel,i*.55,2,t,.14,.14,2.6,10);e.box(D.grey,0,2.5,t,1.4,.6,n*.9),e.box(D.dark,0,1.5,t,1.1,1.4,n*.6);for(let i of[-1,1])e.glow(D.hot,0,1.5,t+n*.31,1.1,.1,.03,0,0,i*.8);e.cyl(D.steel,0,3,t,.3,.3,.5,12)})}function Hg(n=.4){return xt(e=>{let t=-n/2;e.box(D.iron,0,1.275,t,1.6,.16,n);for(let i=-2;i<=2;i++)e.glow(D.violet,i*.32,1.275,.01,.16,.1,.03,0,0,.5);for(let i of[-1,1])e.box(D.grey,i*.75,.6,t,.07,1.2,.1);e.chev(D.violet,0,1.62,0,1,.16),e.chev(D.violet,0,.8,0,-1,.16)})}function Gg(n=.5){return xt(e=>{let t=-n/2;e.box(D.iron,0,.05,t,1,.1,n);for(let i=0;i<3;i++)e.ring(D.dark,0,.13+i*.08,t,.2,.05,2*st,st/2);e.box(D.white,.38,.24,t,.2,.3,.2),e.box(D.red,.38,.26,t+.105,.1,.16,.02),e.box(D.dark,-.3,.16,t,.4,.08,.08)})}function Wg(){return xt(n=>{n.within(0,1.97,-1.6,st/2,0,0,1,e=>e.lathe(D.white,[[.72,0],[.72,.5],[.6,1],[.35,1.4],[0,1.62]],0,0,0,16)),n.cyl(D.dark,0,1.97,-1.75,.73,.73,.3,16,st/2),n.cyl(D.dark,0,1.97,-.02,.3,.3,.04,16,st/2),n.chev(D.cyan,0,1.97,.03,-1,.22)})}function Xg(){return xt(n=>{n.cyl(D.white,0,1.97,-.5,.72,.72,1,16,st/2),n.glow(D.cyan,0,1.27,-.5,.5,.05,1)})}function qg(){return xt(n=>{n.cyl(D.dark,0,1.97,0,.74,.74,.25,16,st/2);for(let e of[-1,1])n.box(D.iron,e*.76,.8,0,.07,1.6,.12)})}function Vu(){return xt(n=>{n.cyl(D.gold,0,0,0,.2,.2,.05,18,st/2,0,.35),n.ring(16769162,0,0,0,.19,.022,2*st,0,0,0,.5);for(let e of[1,-1])n.within(0,0,e*.03,0,e>0?0:st,0,1,t=>t.emblem(13111326,0,-.005,0,.24,.7))})}var pd=[0,4245759,8257386,16743136,16747050];function Yg(n){return xt(e=>e.ring(n,0,0,0,.5,.035,2*st,0,0,0,1.2))}function Hu(n){return xt(e=>{let t=pd[n];if(n===1)e.cyl(D.iron,0,-.22,0,.18,.2,.08,12),e.ring(t,0,.02,0,.2,.055,st,0,0,st/2,.35),e.box(16726832,.2,-.02,0,.08,.22,.08,0,0,0,.4),e.box(3900159,-.2,-.02,0,.08,.22,.08,0,0,0,.4);else if(n===2){e.box(D.steel,0,-.12,0,.3,.12,.2,0,0,0,.3);for(let i of[-1,1])e.box(D.cell,i*.27,-.12,0,.22,.03,.2,0,0,0,.6);e.box(D.dark,0,.13,-.03,.5,.32,.02),e.text(t,"2X",0,.13,0,.22,1.2)}else if(n===3)for(let i of[-1,1])e.cyl(D.white,i*.14,.14,0,.1,.1,.2,10,0,0,.3),e.cyl(D.iron,i*.14,-.04,0,.05,.12,.18,10),e.cyl(t,i*.14,-.24,0,.09,0,.22,8,0,0,1.4);else e.cyl(D.steel,0,.08,0,.07,.09,.42,12,0,0,.25),e.cyl(D.white,0,.32,0,.02,.07,.12,10),e.box(D.dark,.1,-.02,0,.04,.16,.18),e.box(D.dark,-.1,-.02,0,.04,.16,.18),e.cyl(t,0,-.28,0,.12,0,.18,10,0,0,1.5)})}function Kg(){return xt(n=>{n.cyl(D.green,0,0,0,.17,.17,.04,6,st/2,0,.9),n.cyl(D.dark,0,0,0,.12,.12,.06,6,st/2),n.emblem(D.green,0,0,.035,.14,1),n.within(0,0,-.035,0,st,0,1,e=>e.emblem(D.green,0,0,0,.14,1))})}function Zg(){return xt(n=>{n.side(D.steel,[[-.8,-.04],[-.75,.02],[-.3,.06],[.7,.04],[.75,-.05]],0,.66),n.glow(D.cyan,0,-.07,0,.7,.04,1.45),n.glow(D.hot,0,0,.76,.6,.04,.03)})}function Jg(){return xt(n=>{for(let e of[-1,1])n.cyl(D.steel,e*.17,1.3,.3,.09,.09,.45,10),n.cyl(D.dark,e*.17,1.02,.3,.05,.11,.14,10),n.cyl(D.red,e*.17,1.56,.3,0,.09,.1,10)})}function md(){return xt(n=>{n.ball(D.iron,0,1.32,0,.2,.2,.13),n.cyl(D.dark,0,1.12,0,.13,.11,.3,10),n.ball(D.dark,0,.96,0,.16,.1,.11),n.glow(D.hot,0,1.33,.13,.16,.03,.02,0,0,0,1.5),n.glow(D.hot,0,1.33,-.13,.16,.03,.02,0,0,0,1.5),n.cyl(D.dark,0,1.53,0,.04,.05,.1,8),n.ball(789776,0,1.67,0,.1,.13,.12),n.glow(D.hot,0,1.69,-.11,.13,.03,.03,0,0,0,1.5);for(let e of[-1,1])n.ball(D.red,e*.23,1.44,0,.06,.06,.06,.3)})}function gd(n){return xt(e=>{n?(e.cyl(D.iron,0,-.22,0,.075,.055,.44,8),e.cyl(D.dark,0,-.65,.04,.05,.04,.44,8,.12),e.box(D.dark,0,-.9,-.02,.1,.07,.22)):(e.cyl(D.iron,0,-.14,0,.05,.04,.28,8),e.cyl(D.dark,0,-.28,-.12,.04,.035,.26,8,st/2),e.ball(D.dark,0,-.28,-.27,.045))})}function xT(n,e,t=8){let i=document.createElement("canvas");i.width=512,i.height=96;let s=i.getContext("2d");s.fillStyle="#0c0e12",s.fillRect(0,0,512,96),s.fillStyle=e,s.font="bold 58px Arial, sans-serif",s.textAlign="center",s.textBaseline="middle","letterSpacing"in s&&(s.letterSpacing="14px"),s.fillText(n,263,51,470);let r=new Ea(i);return r.colorSpace=Pt,new ut(new Hn(t,t*96/512),new Yt({map:r,color:14540253}))}function jg(n){let e=new Tt,t=xt(s=>{s.box(D.iron,0,-3.3,0,9,.6,20),s.glow(n%2?D.cyan:D.red,4.5,-3.2,0,.08,.12,20);for(let r of[-8,8])for(let o of[-3.5,3.5])s.box(D.iron,o,-14,r,.6,21,.6);if(n===0)s.within(-2,-3,-3,0,0,0,1,r=>gT(r,3.4,24)),s.cyl(D.grey,2.2,-2.3,-3,2.2,2.4,1.4,16),s.within(2.2,-1.6,-3,0,0,0,1,r=>{r.cyl(D.steel,0,5,0,1.5,1.5,10,16),r.cyl(D.dark,0,10.2,0,1.52,1.52,.5,16),r.within(0,10.4,0,0,0,0,1,o=>dT(o,1.5,11))}),s.within(0,-3,6,0,0,0,1,r=>Pg(r,.8,13));else if(n===1){s.box(D.white,-1,1,0,6,8,18),s.box(D.red,2.02,3.6,0,.06,.5,18),s.box(D.glass,2.02,-.2,0,.06,1.4,16),s.box(D.cell,-1,5.05,0,5,.1,16);for(let r of[-6,0,6])s.within(3.3,-3,r,0,st/2,0,.6,Ig)}else if(n===2){for(let r=0;r<5;r++)s.within(-1,-3,-7+r*3.5,0,st/2,0,1.5,o=>mT(o));for(let r of[-5.2,1.8])s.within(1.6,-3,r,0,st,0,.75,Ig);for(let r of[-8,8])s.box(D.white,0,.5,r,.3,7,.3);s.box(D.cell,0,4.1,0,7,.2,18,0,0,.08)}else{for(let r=0;r<4;r++)for(let o of[-2.2,1.6])s.within(o,-3,-7+r*4.6,0,st/2,0,1,a=>pT(a,4,2.4,1.6));s.within(-2,-.6,0,0,0,0,1,r=>Lg(r,1.4,4.5))}n===1?s.box(D.dark,2.05,2.1,0,.1,2.1,11.4):s.box(D.dark,4.55,-4.6,0,.2,2.1,11.4)});e.add(ei(t));let i=xT(["SPACEX","TESLA","TESLA","SPACEX"][n],n===1||n===2?"#ff3344":"#ffffff",11);return n===1?i.position.set(2.12,2.1,0):i.position.set(4.67,-4.6,0),i.rotation.y=st/2,e.add(i),e}var{sin:nc,PI:rc,max:_d,min:$g}=Math,yi=kt.smoothstep,ti=new Tt,gn,Xi,Sd,yd,Qg,mn=0,vd=!1,Md,e1=new P,t1=new P,Ws=new P,ic=new P,n1=new P,i1=new vt,s1=new vt,sc=new vt,bd=new sn,r1={},o1=[];async function _T(n){let e=await fetch(n+".mesh");if(!e.ok)throw Error("Missing "+n);let t=await e.arrayBuffer(),[i,s]=new Uint32Array(t,0,2);if(i>=65536||s>3e5||t.byteLength!==8+20*i+2*s)throw Error("Invalid model");let r=new Float32Array(t,8,i*5),o=new Int8Array(t,8,i*20),a=new Uint8Array(t,8,i*20),c=new Float32Array(i*3),l=new Int8Array(i*3),u=new Uint8Array(i*3);for(let f=0;f<i;f++)for(let d=0;d<3;d++)c[f*3+d]=r[f*5+d],l[f*3+d]=o[f*20+12+d],u[f*3+d]=a[f*20+16+d];let h=new Ct;return h.setIndex(new it(new Uint16Array(t,8+i*20,s),1)),h.setAttribute("position",new it(c,3)),h.setAttribute("normal",new it(l,3,!0)),h.setAttribute("color",new it(u,3,!0)),new ut(h,new $t({vertexColors:!0,metalness:.47,roughness:.34,side:Zt}))}var yT=new Kt;function Tn(n,e,t,i,s,r,o,a,c=!1){let l=c?new Yt({color:e}):new $t({color:e,roughness:.4,metalness:.52}),u=new ut(yT,l);u.position.set(t,i,s),u.scale.set(r,o,a),n.add(u)}async function a1(n,e,t,i){Xi=e,Sd=t,[gn,Qg,yd]=await Promise.all(["Starship","Cybertruck","Rover"].map(_T)),n.add(gn,ti),ti.add(yd),yd.position.set(-5.3,.3,-4.6),Tn(ti,4670530,-5.43,.02,0,2.58,.56,18.2);for(let r of[-1,1]){Tn(ti,14163500,-5.43+1.19*r,.3,0,.1,.05,18.2),Tn(ti,5855318,0,-5.25,3.72*r,8.2,10.4,1.74),Tn(ti,3288619,0,-.35,3.72*r,8.5,.56,1.98);for(let o of[-1,1])Tn(ti,5394509,-5.43+.95*r,-5.5,7.9*o,.55,11,.69)}gn.visible=ti.visible=!1,Tn(gn,2566450,-4.62,20.5,0,.62,3,2.28),Tn(gn,527117,-4.97,20.5,0,.12,2.47,1.82),Tn(gn,4342600,-5.58,19.36,0,2.22,.21,2.38);for(let r of[-1,1]){Tn(gn,12450559,-5.03,20.5,.99*r,.06,2.6,.09,!0),Tn(gn,16736273,-5.63,19.51,1.11*r,2.05,.08,.12);let o=new Tt;o.position.set(0,-1.65,1.7*r),o1.push(o),gn.add(o);for(let[a,c,l,u]of[[1.8,23,.2,6393343],[1.18,19,.54,9823999],[.79,12,1,16777215]]){let h=new ut(new Bi(a,.01,c,20),new Yt({color:u,transparent:!0,opacity:l,blending:Ya,depthWrite:!1}));h.position.y=-c*.5,o.add(h)}}let s=zu();for(let r of i){let o=r.deck=new Tt,a=r.pulse=new Tt;r.g.add(o,a),Tn(o,3356736,0,-.23,-3,2.3,.34,6.5);for(let l of[-1,1])Tn(o,14163500,l*1.11,-.04,-2.96,.06,.08,6.56);let c=Qg.clone();c.rotation.y=-rc/2,c.position.z=-2.87,o.add(c),Tn(o,13761535,0,.91,-.04,1.76,.07,.05,!0),Tn(a,16720654,0,.33,0,7.19,.06,.08,!0),Tn(a,16757319,0,.18,0,7.19,.03,.06,!0);for(let l of[-1,1]){let u=ei(s);u.position.x=l*3.7,a.add(u)}}}function c1({remaining:n,elapsed:e,clock:t,body:i,camera:s,lane:r,x:o}){if(!Number.isFinite(n)||n>92){gn.visible=ti.visible=!1,mn=0,vd=!1;return}mn||(mn=r<2?-1:1);let a=_d(0,e-1.58),c=yi(a,0,.25),l=4.7*a*a,u=-3.5-_d(0,n-7);if(gn.visible=ti.visible=!0,gn.position.set(mn*12.5,-19.5+l,u),gn.rotation.y=mn>0?0:rc,ti.position.set(mn*12.5,-19.5,u),ti.rotation.y=gn.rotation.y,o1.forEach((y,E)=>{y.visible=c>0,y.scale.y=.02+c*(1+.07*nc(43*e+E))}),t1.set(mn*6.9,.79,u),e<0){let y=1-yi(n,7,24);if(!i&&y>0){let E=1-yi(s.aspect,.54,1.45);s.position.z+=y*(2.7+5.16*E),s.position.y+=y*1.5,s.position.x+=y*mn*1.6,s.getWorldDirection(ic).multiplyScalar(9).add(s.position),s.lookAt(ic.lerp(Ws.set((mn*6.9+o)*.5,1.06,-1.8),y))}return}if(!vd){vd=!0,Md=s.fov,n1.copy(s.position),s1.copy(s.quaternion),e1.copy(Xi.position),i1.copy(Xi.quaternion);for(let[y,E]of Object.entries(Sd))r1[y]=E.quaternion.clone()}let h=yi(e,0,.15),f=$g(1,_d(0,(e-.13)/1.25)),d=nc(f*rc),m=nc(rc*$g(e/.13,1)),g=yi(e,1.38,1.85),x=yi(e,1.28,1.46)*(1-yi(e,1.46,1.8));Xi.position.lerpVectors(e1,t1,f),Xi.position.y+=5.7*f*(1-f)+l-.2*m-.18*x,Xi.position.x+=mn*1.3*g,Xi.visible=g<.94,Xi.quaternion.slerpQuaternions(i1,sc.setFromEuler(bd.set(0,mn>0?0:rc,0)),yi(f,0,1));function p(y,E,R,A){Sd[y].quaternion.slerpQuaternions(r1[y],sc.setFromEuler(bd.set(E,R,A)),h)}p("Chest",.21*mn*d,0,-.14-.38*x-.3*m),p("Skull",0,-mn*.4*d,.13);for(let y=0;y<2;y++){let E=2*y-1,R=.28+d*(.74+E*.29)+x*.4+m*.46;p("Thigh"+y,.09*E,0,R+E*d*.25),p("Shin"+y,0,0,-2*R),p("Shoe"+y,0,0,R),p("Upper"+y,-E*(.58+.58*d-.38*g),0,.35+.7*d+.5*g-.93*m),p("Lower"+y,0,0,.5)}let S=yi(e,0,.64),b=yi(e,1.12,4.1);if(i)Ws.copy(Xi.position),Ws.x+=mn*(.18-2.15*g),Ws.y+=.42+.01*nc(e*42)*c,sc.setFromEuler(bd.set(-.28-1.12*b,mn*(-.96*f+2.44*g),.04*nc(12*e)*c,"YXZ"));else{ic.copy(Xi.position).lerp(Ws.copy(gn.position).setY(gn.position.y+17.7),b);let y=1+.3*(1-yi(s.aspect,.55,1.45));Ws.set(-mn*(5.6+2.5*b),2.15-18.9*b,(7.7+45*b)*y).add(ic),s.position.copy(Ws),s.lookAt(ic),sc.copy(s.quaternion)}s.position.lerpVectors(n1,Ws,S),s.quaternion.slerpQuaternions(s1,sc,S),s.fov=Md+(i?0:61-Md)*S,s.updateProjectionMatrix()}var Gu=class extends Hi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Id(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new Hd(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new Wd(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=gs.extractUrlBase(e);o=gs.resolveURL(l,this.path)}else o=gs.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new To(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===d1){try{o[rt.KHR_BINARY_GLTF]=new Xd(e)}catch(h){s&&s(h);return}r=JSON.parse(o[rt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new $d(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case rt.KHR_MATERIALS_UNLIT:o[h]=new Cd;break;case rt.KHR_DRACO_MESH_COMPRESSION:o[h]=new qd(r,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:o[h]=new Yd;break;case rt.KHR_MESH_QUANTIZATION:o[h]=new Kd;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function vT(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ad=class{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Be(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],cn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Vs(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Wa(u),l.distance=h;break;case"spot":l=new Ga(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),qi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return i._getNodeRef(t.cache,a,c)})}},Cd=class{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return Yt}extendParams(e,t,i){let s=[];e.color=new Be(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],cn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Pt))}return Promise.all(s)}},Rd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Id=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:In}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new he(a,a)}return Promise.all(r)}},Pd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:In}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Ld=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:In}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Dd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:In}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Be(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],cn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Pt)),o.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Nd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:In}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Ud=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:In}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Be().setRGB(a[0],a[1],a[2],cn),Promise.all(r)}},Fd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:In}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Od=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:In}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Be().setRGB(a[0],a[1],a[2],cn),o.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,Pt)),Promise.all(r)}},Bd=class{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:In}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},kd=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:In}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},zd=class{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Vd=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}},Hd=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}},Gd=class{constructor(e){this.name=rt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},Wd=class{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let l of s.primitives)if(l.mode!==ni.TRIANGLES&&l.mode!==ni.TRIANGLE_STRIP&&l.mode!==ni.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let m of h){let g=new Ke,x=new P,p=new vt,S=new P(1,1,1),b=new mr(m.geometry,m.material,f);for(let y=0;y<f;y++)c.TRANSLATION&&x.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&S.fromBufferAttribute(c.SCALE,y),b.setMatrixAt(y,g.compose(x,p,S));for(let y in c)if(y==="_COLOR_0"){let E=c[y];b.instanceColor=new Bs(E.array,E.itemSize,E.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&m.geometry.setAttribute(y,c[y]);wt.prototype.copy.call(b,m),this.parser.assignFinalMaterial(b),d.push(b)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},d1="glTF",oc=12,l1={JSON:1313821514,BIN:5130562},Xd=class{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,oc),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==d1)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-oc,r=new DataView(e,oc),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===l1.JSON){let l=new Uint8Array(e,oc+o,a);this.content=i.decode(l)}else if(c===l1.BIN){let l=oc+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},qd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=Jd[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Jd[u]||u.toLowerCase();if(o[u]!==void 0){let f=i.accessors[e.attributes[u]],d=Fo[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let m in d.attributes){let g=d.attributes[m],x=c[m];x!==void 0&&(g.normalized=x)}h(d)},a,l,cn,f)})})}},Yd=class{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Kd=class{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}},Wu=class extends fs{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(i-t)/u,f=h*h,d=f*h,m=e*l,g=m-l,x=-2*d+3*f,p=d-f,S=1-x,b=p-f+h;for(let y=0;y!==a;y++){let E=o[g+y+a],R=o[g+y+c]*u,A=o[m+y+a],I=o[m+y]*u;r[y]=S*E+b*R+x*A+p*I}return r}},MT=new vt,Zd=class extends Wu{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return MT.fromArray(r).normalize().toArray(r),r}},ni={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Fo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},u1={9728:jt,9729:an,9984:Xl,9985:Eo,9986:Tr,9987:xi},h1={33071:Ni,33648:oo,10497:Fi},Td={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Jd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Xs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},bT={CUBICSPLINE:void 0,LINEAR:hr,STEP:ur},wd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ST(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new $t({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:gi})),n.DefaultMaterial}function Ir(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function qi(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function TT(n,e,t){let i=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(i){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;o.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=h),r&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function wT(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ET(n){let e,t=n.extensions&&n.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ed(t.attributes):e=n.indices+":"+Ed(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Ed(n.targets[i]);return e}function Ed(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function jd(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function AT(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var CT=new Ke,$d=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new vT,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=i&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?this.textureLoader=new vr(this.options.manager):this.textureLoader=new Xa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new To(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return Ir(r,a,s),qi(a,s),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(gs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Td[s.type],a=Fo[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new it(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Td[s.type],l=Fo[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=s.byteOffset||0,d=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,g,x;if(d&&d!==h){let p=Math.floor(f/d),S="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,b=t.cache.get(S);b||(g=new l(a,p*d,s.count*d/u),b=new po(g,d/u),t.cache.add(S,b)),x=new mo(b,c,f%d/u,m)}else a===null?g=new l(s.count*c):g=new l(a,f,s.count*c),x=new it(g,c,m);if(s.sparse!==void 0){let p=Td.SCALAR,S=Fo[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,E=new S(o[1],b,s.sparse.count*p),R=new l(o[2],y,s.sparse.count*c);a!==null&&(x=new it(x.array.slice(),x.itemSize,x.normalized)),x.normalized=!1;for(let A=0,I=E.length;A<I;A++){let M=E[A];if(x.setX(M,R[A*c]),c>=2&&x.setY(M,R[A*c+1]),c>=3&&x.setZ(M,R[A*c+2]),c>=4&&x.setW(M,R[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}x.normalized=m}return x})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=i.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=u1[f.magFilter]||an,u.minFilter=u1[f.minFilter]||xi,u.wrapS=h1[f.wrapS]||Fi,u.wrapT=h1[f.wrapT]||Fi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==jt&&u.minFilter!==an,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=i.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(g){let x=new qt(g);x.needsUpdate=!0,f(x)}),t.load(gs.resolveURL(h,r.path),m,void 0,d)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),qi(h,o),h.userData.mimeType=o.mimeType||AT(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[rt.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new _o,bn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(a,c)),i=c}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new ks,bn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(a,c)),i=c}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=i.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return $t}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},c=r.extensions||{},l=[];if(c[rt.KHR_MATERIALS_UNLIT]){let h=s[rt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Be(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],cn),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,Pt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Zt);let u=r.alphaMode||wd.OPAQUE;if(u===wd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===wd.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Yt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new he(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Yt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Yt){let h=r.emissiveFactor;a.emissive=new Be().setRGB(h[0],h[1],h[2],cn)}return r.emissiveTexture!==void 0&&o!==Yt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Pt)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),qi(h,r),t.associations.set(h,{materials:e}),r.extensions&&Ir(s,h,r),h})}createUniqueName(e){let t=St.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return f1(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=ET(l),h=s[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=f1(new Ct,l,t),s[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?ST(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,m=u.length;d<m;d++){let g=u[d],x=o[d],p,S=l[d];if(x.mode===ni.TRIANGLES||x.mode===ni.TRIANGLE_STRIP||x.mode===ni.TRIANGLE_FAN||x.mode===void 0)p=r.isSkinnedMesh===!0?new Ma(g,S):new ut(g,S),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),x.mode===ni.TRIANGLE_STRIP?p.geometry=hd(p.geometry,Qa):x.mode===ni.TRIANGLE_FAN&&(p.geometry=hd(p.geometry,Io));else if(x.mode===ni.LINES)p=new xr(g,S);else if(x.mode===ni.LINE_STRIP)p=new gr(g,S);else if(x.mode===ni.LINE_LOOP)p=new Sa(g,S);else if(x.mode===ni.POINTS)p=new Ta(g,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+x.mode);Object.keys(p.geometry.morphAttributes).length>0&&wT(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),qi(p,r),x.extensions&&Ir(s,p,x),t.assignFinalMaterial(p),h.push(p)}for(let d=0,m=h.length;d<m;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Ir(s,h[0],r),h[0];let f=new Tt;r.extensions&&Ir(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=h.length;d<m;d++)f.add(h[d]);return f})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Xt(kt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new ms(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),qi(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let f=new Ke;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ba(a,c)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],m=s.samplers[d.sampler],g=d.target,x=g.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,S=s.parameters!==void 0?s.parameters[m.output]:m.output;g.node!==void 0&&(o.push(this.getDependency("node",x)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",S)),l.push(m),u.push(g))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],m=h[2],g=h[3],x=h[4],p=[];for(let b=0,y=f.length;b<y;b++){let E=f[b],R=d[b],A=m[b],I=g[b],M=x[b];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let _=i._createAnimationTracks(E,R,A,I,M);if(_)for(let w=0;w<_.length;w++)p.push(_[w])}let S=new za(r,void 0,p);return qi(S,s),S})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(i.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,CT)});for(let d=0,m=h.length;d<m;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new go:l.length>1?u=new Tt:l.length===1?u=l[0]:u=new wt,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),qi(u,r),r.extensions&&Ir(i,u,r),r.matrix!==void 0){let h=new Ke;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new Tt;i.name&&(r.name=s.createUniqueName(i.name)),qi(r,i),i.extensions&&Ir(t,r,i);let o=i.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof bn||f instanceof qt)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];Xs[r.path]===Xs.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(Xs[r.path]){case Xs.weights:l=ki;break;case Xs.rotation:l=zi;break;case Xs.translation:case Xs.scale:l=Vi;break;default:switch(i.itemSize){case 1:l=ki;break;case 2:case 3:default:l=Vi;break}break}let u=s.interpolation!==void 0?bT[s.interpolation]:hr,h=this._getArrayFromAccessor(i);for(let f=0,d=c.length;f<d;f++){let m=new l(c[f]+"."+Xs[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=jd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof zi?Zd:Wu;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function RT(n,e,t){let i=e.attributes,s=new zn;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new P(c[0],c[1],c[2]),new P(l[0],l[1],l[2])),a.normalized){let u=jd(Fo[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new P,c=new P;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let g=jd(Fo[f.componentType]);c.multiplyScalar(g)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new Rn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function f1(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){n.setAttribute(a,c)})}for(let o in i){let a=Jd[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return at.workingColorSpace!==cn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${at.workingColorSpace}" not supported.`),qi(n,e),RT(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?TT(n,e.targets,t):n})}var{sin:Xe,cos:Jt,pow:EA,PI:Ln,exp:Qd,abs:Pr,max:ii,min:Zu}=Math,Ys=2*Ln,Ft=new fo,Ge=new Xt(54,1,.038,205),si=new Lu({antialias:!0,powerPreference:"high-performance"});si.toneMapping=Gl;si.toneMappingExposure=.98;document.body.prepend(si.domElement);var ep=1,Zi=1,IT=[74e4,128e4,196e4];function uc(n=ep){ep=n,Ge.aspect=innerWidth/innerHeight,Ge.updateProjectionMatrix(),si.setPixelRatio(Math.min(Zi===2?2.6:2,devicePixelRatio,Math.sqrt(IT[Zi]/(innerWidth*innerHeight)))*ep),si.setSize(innerWidth,innerHeight)}uc();window.onresize=()=>uc();Ft.fog=new va(15381911,.0168);Ft.add(new Va(15331327,12350291,1.08));var vi=new Vs(16771278,3.02);vi.position.set(-7,7,-5);Ft.add(vi);var v1=new Vs(16773085,.76);v1.position.set(2,4,6);Ft.add(v1);vi.shadow.mapSize.set(1024,1024);Object.assign(vi.shadow.camera,{left:-4.15,right:4.15,top:4.15,bottom:-4.15,near:.2,far:23});vi.shadow.camera.updateProjectionMatrix();vi.shadow.normalBias=.007;vi.shadow.bias=-16e-5;si.shadowMap.type=qa;var p1=null;function op(n){Zi=Math.max(0,Math.min(2,n|0)),si.shadowMap.enabled=vi.castShadow=Zi===2;let e=Math.min(si.capabilities.getMaxAnisotropy(),[1,2,4][Zi]);for(let t of[lc.map,lc.normalMap,cp.map])t.anisotropy!==e&&(t.anisotropy=e,t.needsUpdate=!0);Zi||b1(),uc()}var Yi=null,Xu=-1,m1=!1,g1=new vt,Oo=new vt,M1=new fo,PT=new ms(-1,1,1,-1,0,1),qs={frame:{value:null},shape:{value:new he},readout:{value:new P},barrel:{value:0},tick:{value:0},fringe:{value:0}},LT=new dn({uniforms:qs,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:`varying vec2 field;
 void main(){field=position.xy;gl_Position=vec4(field,0.,1.);}`,fragmentShader:`varying vec2 field;
 uniform sampler2D frame;
 uniform vec2 shape;
 uniform vec3 readout;
 uniform float barrel,tick,fringe;
 void main(){
   vec2 p=field;
   float rr=dot(p*p,shape);
   // Low-order inverse lens distortion, fitted to the corner of this sensor.
   vec2 st=.5+.5*p*(.996-barrel*(1.-rr)*(.34+.14*rr));
   st+=(readout.xy+readout.z*vec2(-p.y,p.x))*p.y*(1.-rr);
   vec3 rgb=texture2D(frame,st).rgb;
   if(fringe>.0){
     vec2 lateral=fringe*p*rr;
     rgb.r=texture2D(frame,st+lateral).r;
     rgb.b=texture2D(frame,st-lateral).b;
   }
   float y=dot(rgb,vec3(.213,.715,.072));
   float noise=fract(52.982*fract(dot(floor(gl_FragCoord.xy)+tick*vec2(11.,29.),vec2(.06711056,.00583715))))-.5;
   rgb=mix(rgb,vec3(y),.047+.11*smoothstep(.72,1.,y));
   rgb*=vec3(.993,1.,1.014)*(1.007-(.067+barrel*.086)*rr*rr);
   rgb+=.003+noise*(.006+.017*y*(1.-y));
   gl_FragColor=vec4(rgb,1.);
 }`});M1.add(new ut(new Hn(2,2),LT));function b1(){Yi?.dispose(),Yi=qs.frame.value=null}function S1(n,e=!1,t=n-Xu){if(Zi===2&&ht.children.length&&p1!==ht.children[0]){p1=ht.children[0],ht.traverse(o=>{o.isMesh&&(o.castShadow=o.receiveShadow=!0)});for(let o of up)o.receiveShadow=!0}if(si.render(Ft,Ge),!Zi||Zi===1&&!e){Xu=-1;return}let{width:i,height:s}=si.domElement;(!Yi||Yi.image.width!==i||Yi.image.height!==s)&&(b1(),Yi=new wa(i,s),Yi.minFilter=Yi.magFilter=an,qs.frame.value=Yi,qs.shape.value.set(i*i,s*s).divideScalar(i*i+s*s)),si.copyFramebufferToTexture(Yi);let r=qs.readout.value;if(Oo.copy(g1).invert().multiply(Ge.quaternion),m1===e&&Xu>=0&&t>0&&t<.1&&Math.abs(Oo.w)>.997){let o=(e?.004:.0015)*Math.sign(Oo.w)/t;r.set(Oo.y*o/Ge.aspect,-Oo.x*o,Oo.z*o).clampScalar(-.009,.009)}else r.setScalar(0);g1.copy(Ge.quaternion),Xu=n,m1=e,qs.tick.value=Math.floor(n*60)%512,qs.barrel.value=e?.77:.035,qs.fringe.value=Zi===2?e?78e-5:34e-5:0,si.render(M1,PT)}function ju(n=Ft){let e=new Tt;return n.add(e),e}function Ms(n,e,t,i=0,s=0,r=0){let o=new ut(e,t);return n.add(o),o.position.set(i,s,r),o}var Lr=(n,e=.22,t=.46)=>new $t({color:n,roughness:t,metalness:e}),DT=new Kt,x1=new zs(1,28,16);function Ki(n,e,t,i,s,r,o,a){let c=Ms(n,DT,e,t,i,s);return c.scale.set(r,o,a),c}var cc=Lr(5328457),NT=Lr(15781789,.56,.29),np=Lr(1579549,.43,.31),T1=Lr(14163500),UT=Lr(11315620,.69,.29),FT=new Yt({color:15135999}),ip=new vr;function sp(n,e=!0){let t=ip.load(n+".jpg");return e&&(t.colorSpace=Pt),t.wrapS=t.wrapT=Fi,t}var w1=Lr(16777215,.38,.55);w1.vertexColors=!0;function OT(n){let e=[];for(let t of n.children){t.updateMatrix();let i=t.geometry.clone().applyMatrix4(t.matrix),s=new it(new Float32Array(i.attributes.position.count*3),3);for(let r=0;r<s.count;r++)t.material.color.toArray(s.array,r*3);i.setAttribute("color",s),e.push(i)}return n.clear(),Ms(n,Nu(e),w1),e.forEach(t=>t.dispose()),n}var Ku=vi.position.clone().normalize(),E1=new Float32Array(256*128*4);for(let n=0;n<128;n++)for(let e=0;e<256;e++){let t=Ys*((e+.5)/256-.5),i=Ln*((n+.5)/128-.5),s=Xe(i),r=Jt(i),o=ii(0,1-r*Jt(t)*Ku.x-s*Ku.y-r*Xe(t)*Ku.z),a=s>.16+.105*Xe(6*t)+.045*Xe(17*t)+.012*Xe(65*t),c=a?.34+1.18*Qd(-2.3*s):.19+.07*Xe(24*t+3*Xe(s*13))+.042*Jt(155*s),l=a?.64*Qd(-17*o)+32*Qd(-1350*o):0;E1.set([c+l,c*(a?.75:.51)+l,c*(a?.61:.32)+l,1],4*(n*256+e))}var ap=new pr(Uint16Array.from(E1,ma.toHalfFloat),256,128,Sn,Gs);ap.mapping=wo;ap.needsUpdate=!0;Ft.environment=ap;Ft.environmentIntensity=.73;var A1=Ms(Ft,new zs(169,36,22),new dn({side:ln,depthWrite:!1,uniforms:{key:{value:Ku},sector:{value:0}},vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;
 uniform vec3 key;uniform float sector;
 void main(){
 vec3 d=normalize(dir);
 float a=length(d-key);
 float extinction=1.-exp(-.23/max(.118,d.y+.063));
 vec3 col=mix(vec3(.17,.089,.073),vec3(1.47,.708,.41),extinction);
 if(sector>1.5)col=vec3(.001,.001,.003);
 else if(sector>.5)col*=vec3(.41,.50,.71);
 float veil=sin(d.x*13.+d.y*110.+d.z*7.)+.48*sin(d.y*59.+d.x*18.);
 col*=1.+.019*veil*extinction;
 float edge=max(.0005,.52*fwidth(a));
 col+=vec3(.67,.76,.98)*(exp(-a*4.)+2./(1.+a*a*278.))+vec3(14.)*(1.-smoothstep(.0034-edge,.0034+edge,a));
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`})),lc=new $t({map:sp("rock"),normalMap:sp("cliffs",!1),vertexColors:!0,roughness:.96});lc.normalScale.set(.77,-.77);var cp=new So({map:sp("sand"),vertexColors:!0}),Ju=[],vs=168;function C1(n,e){let t=kt.smoothstep(Pr(n),17,26);return-18.8-4.65*kt.smoothstep(Pr(n),3,7)+t*(3.3+.92*Xe(7*e+n*.3)+.71*Jt(13*e-.24*n)+.28*Xe(49*e+n))+.063*Xe(2.2*n+14*e+1.4*Xe(e*7))+.035*Jt(4*n-26*e)}for(let n=0;n<8;n++){let e=ju();Ju.push(e);let t=new Hn(52,21,48,24),i=t.attributes,s=new it(new Float32Array(i.position.count*3),3);for(let u=0;u<i.position.count;u++){let h=i.position.getX(u),f=(n*21+10.5-i.position.getY(u))/vs,d=Ys*f,g=(.76+.13*Xe(h*.52+5*d)+.081*Jt(h*.91-13*d))*(1-.61*kt.smoothstep(Pr(h),3,12));i.position.setZ(u,C1(h,d)),i.uv.setXY(u,h*.091+.08*Xe(d*5),f*15+.11*Xe(h*.47)),s.setXYZ(u,.6*g,.253*g,.13*g)}t.setAttribute("color",s),t.computeVertexNormals(),Ms(e,t,cp).rotation.x=-Ln/2;let r=[],o=[],a=[],c=[];for(let u of[-1,1])for(let h=0;h<=46;h++)for(let f=0;f<=42;f++){let d=(n*21+f*.5)/vs,m=Ys*d+1.7*u,g=h*1.06-24,x=Xe(4*m+g*.03)+.45*Xe(9*m+.4)+.27*Xe(19*m-g*.084)+.083*Jt(55*m+.27*g),p=g+Zu(1,h*.13)*(4.3*Jt(6*m)+2.4*Xe(11*m)+.73*Xe(42*m)+.27*Xe(97*m)),S=p+.6*Xe(m*5)+.43*Jt(8*m+.4*p),b=.48*Xe(S*1.76)+.16*Xe(S*4.27)+.095*Jt(S*9.2),y=13.2+5*x+2.8*Xe(3*m)+b+g*.16+ii(0,g-4)*.45,E=Pr(Xe(37*m+.055*p+.28*Xe(9*m)))**.32,R=ii(18.7,y+11.6)+.18*Jt(131*m+p*.35)+.93*(1-E),A=r.length/3;r.push(u*R,p,f*.5-10.5);let I=ii(.13,(.94+.13*Xe(3*S)+.071*Xe(9*S)+.2*Jt(7*m)-.25*ii(0,x))*(.39+.61*Zu(1,h*.062))*(.65+.35*E)),M=.5+.5*Xe(S*.7+.95*Xe(m*9));o.push((1.01-.34*M)*I,(.436-.084*M)*I,.242*I),a.push(15*d+.114*Xe(m*6)+.019*p,S*.089+.05*Xe(m*4)),h&&f&&(u<0?c.push(A-44,A-1,A,A-44,A,A-43):c.push(A-44,A,A-1,A-44,A-43,A))}let l=new Ct;for(let[u,h,f]of[["position",r,3],["color",o,3],["uv",a,2]])l.setAttribute(u,new pt(h,f));l.setIndex(c),l.computeVertexNormals(),Ms(e,l,lc)}var qu=new P,BT=new P;Ju.forEach((n,e)=>{let t=n.children[1].geometry.attributes.normal,i=Ju[(e+1)%8].children[1].geometry.attributes.normal;for(let s=0;s<94;s++){let r=43*s;qu.fromBufferAttribute(t,r+42).add(BT.fromBufferAttribute(i,r)).normalize();for(let[o,a]of[[t,r+42],[i,r]])o.setXYZ(a,qu.x,qu.y,qu.z)}});var lp=new Hn(1,1,320,12),kT=lp.attributes.position;for(let n=0;n<=12;n++)for(let e=0;e<=320;e++){let t=Ys*e/320,i=n/12,s=65+59*i+4*Xe(7*t+.8*i),r=-22+i*(39+8*Xe(t*5)+6*Xe(13*t+i)+3*Xe(39*t)+.82*Jt(113*t))+3*Xe(i*13+3*t);kT.setXYZ(n*321+e,s*Jt(t),r,s*Xe(t))}lp.computeVertexNormals();Ms(Ft,lp,new So({color:9589816,side:Zt}));var Dn=n=>(n-1.5)*1.76,R1=[],Bo=23.5,Gn=ju();for(let n of[-.47,-.25,-.12])Ki(Gn,cc,0,n,0,8.35,n===-.25?.38:.055,.49);for(let n=0;n<4;n++){let e=Dn(n);Ki(Gn,np,e,-.083,0,.45,.09,.52);for(let t of[-1,1])Ki(Gn,UT,e+t*.136,-.039,0,.06,.14,.21),Ki(Gn,T1,e+t*.14,-.3,.255,.065,.27,.017).rotation.z=.43}for(let n of[-1,1]){Ki(Gn,cc,1.9*n,-10,0,.21,20,.31),Ki(Gn,cc,2.87*n,-1.52,0,.15,3.01,.21).rotation.z=-n*.73,Ki(Gn,T1,4*n,-.3,0,.41,.45,.54),Ki(Gn,cc,4*n,.14,0,.05,.52,.05),Ki(Gn,FT,4*n,.42,0,.082,.12,.082);for(let e=0;e<4;e++)Ki(Gn,cc,0,-2.34-4*e,0,.109,5.48,.12).rotation.z=n*.75}OT(Gn);for(let n=0;n<6;n++){let e=Gn.clone();Ft.add(e),R1.push(e)}Gn.removeFromParent();var zT=[0,1,2,3,1,0].map((n,e)=>{let t=jg(n),i=e%2===0;return t.position.x=i?-13.5:13.5,t.rotation.y=i?0:Ln,Ft.add(t),t}),up=[],I1=Lr(8947587,.73,.29),P1={value:0};I1.onBeforeCompile=n=>{n.uniforms.lay=P1,n.vertexShader=`varying vec2 cableUV;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   cableUV=uv;`),n.fragmentShader=`uniform float lay;varying vec2 cableUV;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   float a=6.2831853*(cableUV.x*8.+cableUV.y*1560.+lay);
   float strand=(1.-smoothstep(.44,3.3,fwidth(a)))*(.55*cos(a)+.15*sin(2.*a));
   diffuseColor.rgb*=.88+strand;`)};for(let n=0;n<4;n++){let e=new Bi(.032,.032,117,10,234,!0);e.rotateX(-Ln/2),e.translate(0,0,-49.5);let t=Ms(Ft,e,I1,Dn(n),0,0);up.push(t)}var L1=1,D1=!0,N1=n=>{L1=n?0:1},U1=n=>{D1=n},rn=n=>L1*-.39*Jt(Ln*n/Bo)**2;function F1(n,e,t,i){P1.value=n/.075%1,Ju.forEach((s,r)=>s.position.z=((r*21+n+147)%vs+vs)%vs-147),R1.forEach((s,r)=>s.position.z=((n+Bo/2+r*Bo+110)%(6*Bo)+6*Bo)%(6*Bo)-110),zT.forEach((s,r)=>{s.visible=D1,s.position.z=((n+r*28+150)%vs+vs)%vs-150});for(let s of up){let r=s.geometry.attributes.position;for(let o=0;o<=234;o++){let a=r.getZ(o*11),c=rn(n-a)-t*ii(0,1-Pr(s.position.x-e))*ii(0,1-Pr(a)/8);for(let l=0;l<11;l++)r.setY(o*11+l,c+.032*Jt(Ys*l/10))}r.needsUpdate=!0}A1.position.copy(Ge.position)}var ht=ju(),Ht={},VT=[14604490,13780772,3437995,14002791,4277578],rp;function $u(n){if(!rp)return;let e=rp.color.setHex(VT[n]);ht.traverse(t=>{if(!t.isSkinnedMesh)return;let{color:i,uv1:s}=t.geometry.attributes;for(let r=0;r<i.count;r++){let o=kt.smoothstep(s.getX(r),.39,.58);i.setXYZ(r,e.r*(1-o)+.055*o,e.g*(1-o)+.06*o,e.b*(1-o)+.068*o)}i.needsUpdate=!0})}async function O1(){let[n,e,t]=await Promise.all([new Gu().loadAsync("Automaton.gltf"),ip.loadAsync("shell.jpg"),ip.loadAsync("normal.jpg")]),i=n.scene;ht.add(i),e.flipY=t.flipY=!1,e.colorSpace=Pt,i.traverse(o=>{if(o.isBone&&(Ht[o.name]=o),o.isSkinnedMesh){o.frustumCulled=!1;let a=o.geometry,c=a.attributes.uv1,l=new it(new Float32Array(c.count*3),3);for(let u=0;u<c.count;u++){let h=kt.smoothstep(c.getX(u),.39,.58);l.setXYZ(u,1-.94*h,.77-.704*h,.51-.43*h)}a.setAttribute("color",l),o.material=new $t({map:e,normalMap:t,vertexColors:!0,metalness:.39,roughness:.36})}});let{Chest:s,Skull:r}=Ht;s.attach(r);for(let o=0;o<2;o++){s.attach(Ht["Upper"+o]);for(let a of[["Thigh","Shin","Shoe"],["Upper","Lower","Wrist","Grip"]])for(let c=1;c<a.length;c++)Ht[a[c-1]+o].attach(Ht[a[c]+o])}for(let o=0;o<2;o++)Ms(Ht["Upper"+o],x1,np,0,-.01,0).scale.set(.057,.058,.053),Ms(s,x1,np,-.01,.4,(o*2-1)*.13).scale.set(.068,.082,.04);rp=NT.clone(),await a1(Ft,ht,Ht,ko)}var HT=kt.clamp,_1=new P(0,-1,0),Yu=new P,y1=new P,ac=new P,GT=new P,tp=new vt;function B1({x:n,travel:e,down:t,h:i,lift:s,lean:r,clock:o,load:a,menu:c,impact:l,compress:u,drive:h,tilt:f,direction:d,stride:m,phase:g}){ht.visible=!0;let x=rn(e)-a,p=Ln*g,S=c?0:1,b=.032*Xe(p)+.068*r+.04*f,y=(.21*u+.15*l)*(1-.85*t),E=S*(1-t)*(1-s)*(1-u),R=.85-.37*t-.06*s-y-(.018*Jt(Ys*g)*(1-E)+.035*Jt(Ys*(g-.36))*E)+.03*h-.02*E,A=[];for(let M=0;M<2;M++){let _=M*2-1,w=((g+M)%2+2)%2,N=ii(0,w-1),V=Xe(Ln*N)**2*(1-.78*u),G=m*(.5-w+2*kt.smoothstep(N,0,1)),W=.159*V,B=-.28*V;if(E>0){let xe=ii(0,(w-.72)/1.28),ie=kt.lerp,Ee=xe>0?-.42+.72*kt.smoothstep(xe,.12,.95):.3-.72*w/.72,q=.36*Xe(Ln*xe**.62)**1.6,j=xe>0?-.5*(1-kt.smoothstep(xe,.3,.8))-.4*Xe(Ln*Zu(1,xe*1.6))+.25*Xe(Ln*ii(0,xe*2-1)):-.5*kt.smoothstep(w,.72*.6,.72);G=ie(G,Ee,E),W=ie(W,q,E),B=ie(B,j,E),V=ie(V,.35*Xe(Ln*xe),E)}let Q=kt.lerp(G,_*(d?d*.19:.22),s),X=e+(c?-Q:Q),_e=.092+(rn(X)-rn(e)+a*Pr(Q)/8)*(1-s)+W*(1-s)+s*(d?.14+_*d*.07:.21+_*.08),U=_*(.1*V*(1-s)+.11*s-.1032)-b;R=Zu(R,_e+Math.sqrt(ii(.01,.829**2-Q**2-U**2))),A.push({forward:Q,z:_e,s:_,swing:V,across:U,station:X,pitch:B})}ht.position.set(n+(c?-b:b),x+R+i,0),ht.rotation.set(0,c?-Ln/2:Ln/2,0,"YXZ");let I=-.068-.085*S-.06*E-.5*t-.9*y+.11*h+.02*Xe(2*p-.5);Ht.Chest.rotation.set(r,(.08+.08*E)*Jt(p-.25),I),Ht.Skull.rotation.set(-r*.86,.08*Xe(o*1.1)+.22*f,-I*.83-.09),A.forEach(({forward:M,z:_,s:w,swing:N,across:V,station:G,pitch:W},B)=>{Yu.set(M,_-R,V);let Q=HT(Yu.length(),.04,.8299),X=(Q*Q+.42**2-.41**2)/(2*Q);ac.copy(Yu).normalize(),y1.set(1,0,.22*w).projectOnPlane(ac).normalize(),ac.multiplyScalar(X).addScaledVector(y1,Math.sqrt(ii(0,.42**2-X**2)));let ne=Ht["Thigh"+B].quaternion.setFromUnitVectors(_1,GT.copy(ac).normalize());tp.setFromUnitVectors(_1,Yu.sub(ac).normalize()),Ht["Shin"+B].quaternion.copy(ne).invert().multiply(tp);let _e=Ht["Shoe"+B];_e.quaternion.copy(tp).invert(),_e.rotateZ((c?-1:1)*Math.atan2(rn(G+.08)-rn(G-.08),.16)+W-.32*s);let U=(.88-.3*S-.4*E-.31*t+.09*(1-E)*Xe(o*2.6+B)+.38*s+.49*l)*(1-.55*u-.64*h)-w*.23*f,ce=w*Jt(p-.2*E-.38*(1-E)),ie=(.14-.2*E+(.23+.36*S+.08*E)*ce)*(1-s)*(1-h)*(1-u)-.925*u+h*(d?1.33-.45*w*d:1.76)+.19*t+.14*s;Ht["Upper"+B].rotation.set(-w*U-r,-w*(.14+.12*E),ie,"ZYX"),Ht["Lower"+B].rotation.set(-w*.17*(1-E),0,.46+.22*S+.8*E+.18*ce-.3*h-.31*u+.32*t),Ht["Wrist"+B].rotation.set(w*(.13+.17*s+.19*l)+r,0,.08*w*Xe(p-.65)+.14*l),Ht["Grip"+B].rotation.x=w*(.12+.24*t+.16*s+.19*u-.1*h)})}var WT=[Fu(.45,1),Ou(1.34,2.1,.3),Bu(2.6,.4)].map(n=>(n.translate(0,0,.2),ei(n))),XT=ei(Vu().scale(.68,.68,.68)),qT=[Hu(1).scale(.55,.55,.55),Kg()],ko=Array.from({length:9},()=>{let n=ju(),e=[],t=[];for(let s=0;s<3;s++){let r=XT.clone();n.add(r),e.push(r)}for(let s=0;s<2;s++){let r=WT.map(o=>o.clone());n.add(...r),t.push(r)}let i=qT.map(s=>{let r=ei(s);return n.add(r),r.visible=!1,r});return{g:n,items:e,models:t,specials:i}});function hp(n){A1.material.uniforms.sector.value=n,Ft.fog.color.setHex([15381911,12428970,3749174][n]),Ft.fog.density=[.0168,.024,.005][n],vi.color.setHex([16771278,16761488,16382719][n]),vi.intensity=[3.02,2.26,4.26][n],Ft.environmentIntensity=[.73,.59,.36][n];for(let e of[lc,cp])e.color.setRGB(...[[1,1,1],[.85,.91,1.05],[.57,1.18,2.02]][n])}function k1(n,e){return C1(n,Ys*(10.5-e)/vs)}var Et={schema:2,rulesVersion:8,devSwitchDefault:!1,webDefault:!0,devSeed:62,tickHz:120,leadInMs:2e3,readMs:[1100,900,750],minWindowMs:[300,230,180],kinds:["jump","duck","either","block","deck","gap","trip"],motions:["static","oncoming","slide","fold","piston"],powers:["coin","magnet","amplifier","servos","thruster","sky"],hazards:[{id:"crate",kind:0,motion:0,lengthCm:50,lowCm:0,highCm:45,name:"Tesla battery pack",tip:"Jump the Tesla battery pack"},{id:"scanner",kind:1,motion:0,lengthCm:40,lowCm:125,highCm:270,name:"Supercharger arch",tip:"Duck under the Supercharger arch"},{id:"array",kind:3,motion:0,lengthCm:40,lowCm:0,highCm:420,name:"Falcon 9",tip:"Dodge the Falcon 9"},{id:"hauler",kind:4,motion:0,lengthCm:0,lowCm:0,highCm:230,name:"Tesla Semi",tip:"Dodge the Tesla Semi or find a ramp"},{id:"ramp",kind:4,motion:0,lengthCm:0,lowCm:0,highCm:230,name:"Tesla transporter",tip:"Run up the transporter ramp"},{id:"shuttle",kind:4,motion:1,lengthCm:0,lowCm:0,highCm:230,name:"Oncoming Cybertruck",tip:"Leave the red wire before the Cybertruck arrives"},{id:"pulse",kind:0,motion:0,lengthCm:20,lowCm:0,highCm:45,name:"Megapack surge",tip:"Jump the Megapack surge"},{id:"split",kind:5,motion:0,lengthCm:260,lowCm:0,highCm:0,name:"Starbase trench",tip:"Jump the Starbase trench"},{id:"clamp",kind:3,motion:2,lengthCm:80,lowCm:0,highCm:420,name:"Mechazilla carriage",tip:"Leave the wire Mechazilla marks"},{id:"duct",kind:1,motion:0,lengthCm:0,lowCm:125,highCm:270,name:"Falcon transporter",tip:"Stay low under the horizontal Falcon"},{id:"wings",kind:3,motion:3,lengthCm:60,lowCm:0,highCm:420,name:"Dragon solar wings",tip:"Avoid the unfolded Dragon wings"},{id:"piston",kind:3,motion:4,lengthCm:90,lowCm:0,highCm:420,name:"Giga Press",tip:"Dodge the Giga Press"},{id:"broken",kind:5,motion:0,lengthCm:0,lowCm:0,highCm:0,name:"Deluge trench",tip:"Leave the deluge trench"},{id:"beam",kind:2,motion:0,lengthCm:40,lowCm:120,highCm:135,name:"Chopstick arm",tip:"Jump or duck the chopstick arm"},{id:"sensor",kind:6,motion:0,lengthCm:50,lowCm:0,highCm:40,name:"Charging cable",tip:"Jump the charging cable"}],bands:[[[0,0,850,1500],[2e4,18100,960,1337],[45e3,44225,1130,1162],[75e3,80930,1317,1025],[12e4,144605,1513,975],[18e4,241505,1717,931],[3e5,461825,1955,900]],[[0,0,1e3,1200],[2e4,21300,1130,1070],[45e3,52050,1330,930],[75e3,95250,1550,820],[12e4,170175,1780,780],[18e4,284175,2020,745],[3e5,543375,2300,720]],[[0,0,1200,1050],[2e4,25500,1350,930],[45e3,61750,1550,840],[75e3,111700,1780,780],[12e4,196750,2e3,750],[18e4,322750,2200,730],[3e5,598750,2400,715]]],mix:[[[0,10,0,0,0,0],[25e3,8,3,0,0,0],[5e4,3,6,2,0,0],[9e4,1,4,5,1,0],[15e4,0,2,5,3,0],[24e4,0,1,4,5,1]],[[0,10,0,0,0,0],[12e3,8,4,0,0,0],[28e3,2,6,4,0,0],[45e3,0,2,6,3,0],[75e3,0,0,5,6,0],[13e4,0,0,3,7,4],[2e5,0,0,2,7,10],[3e5,0,0,1,6,14]],[[0,6,4,0,0,0],[12e3,2,5,4,0,0],[3e4,0,2,6,3,0],[6e4,0,0,5,6,1],[12e4,0,0,2,7,10],[24e4,0,0,1,6,14]]],chunks:[{id:"yard_gate",tier:0,weight:3,beats:[[100,0,-1],[80,0,-1],[110,0,-1],[110,0,-1],[100,1,-1],[100,1,-1],[100,2,-1]],objects:[[3,1,1,0,1,0,0],[3,2,2,0,1,0,0],[0,0,0,2,2,0,0],[0,1,1,2,2,0,0],[1,2,2,2,2,0,0],[0,3,3,2,2,0,0],[1,0,0,3,3,0,0],[0,1,1,3,3,0,0],[0,2,2,3,3,0,0],[1,3,3,3,3,0,0],[3,0,0,4,5,0,0],[0,2,2,4,4,0,0],[3,3,3,4,5,0,0],[1,2,2,5,5,0,0],[3,0,0,6,6,0,0],[3,1,1,6,6,0,0],[0,3,3,6,6,0,0]]},{id:"first_climb",tier:0,weight:3,beats:[[100,1,-1],[90,1,-1],[100,1,-1],[70,1,-1],[120,1,-1]],objects:[[3,0,0,0,3,0,0],[4,1,1,0,3,0,0],[3,2,2,0,3,0,0],[3,3,3,0,3,0,0],[0,1,1,2,2,1,0],[1,0,0,4,4,0,0],[0,1,1,4,4,0,0],[1,2,2,4,4,0,0],[0,3,3,4,4,0,0]]},{id:"slalom_start",tier:0,weight:3,beats:[[100,0,-1],[100,1,-1],[100,2,-1],[100,2,-1]],objects:[[2,1,1,0,0,0,0],[11,2,2,0,0,0,0],[2,3,3,0,0,0,0],[2,0,0,1,1,0,0],[0,2,2,1,1,0,0],[2,3,3,1,1,0,0],[2,0,0,2,2,0,0],[2,1,1,2,2,0,0],[1,3,3,2,2,0,0],[0,0,0,3,3,0,0],[1,1,1,3,3,0,0],[2,3,3,3,3,0,0]]},{id:"split_yard",tier:0,weight:3,beats:[[100,1,3],[90,1,3],[100,1,3],[70,1,3],[120,1,-1]],objects:[[3,0,0,0,3,0,0],[4,1,1,0,3,0,0],[3,2,2,0,3,0,0],[0,3,3,2,2,0,0],[0,1,1,2,2,1,0],[0,0,0,4,4,0,0],[1,1,1,4,4,0,0],[1,2,2,4,4,0,0],[0,3,3,4,4,0,0]]},{id:"shuttle_warning",tier:1,weight:3,beats:[[100,2,-1],[100,2,-1],[100,1,-1],[100,0,-1],[80,0,-1],[110,0,-1]],objects:[[3,0,0,0,1,0,0],[5,1,1,0,1,0,0],[0,2,2,0,0,0,0],[3,3,3,0,1,0,0],[1,2,2,1,1,0,0],[0,0,0,2,2,0,0],[0,2,2,2,2,0,0],[0,3,3,2,2,0,0],[5,1,1,3,4,0,0],[5,2,2,3,4,0,0],[0,0,0,4,4,0,0],[1,0,0,5,5,0,0],[1,1,1,5,5,0,0],[0,2,2,5,5,0,0],[1,3,3,5,5,0,0]]},{id:"roof_hop",tier:1,weight:3,beats:[[100,0,-1],[100,0,-1],[100,0,-1],[90,1,-1],[90,1,-1],[80,1,-1],[120,1,-1],[105,1,-1]],objects:[[4,0,0,0,5,0,0],[3,1,1,0,4,0,0],[0,2,2,0,0,0,0],[3,3,3,0,5,0,0],[1,2,2,1,1,0,0],[3,2,2,2,5,0,0],[0,1,1,2,2,1,0],[0,2,2,4,4,1,0],[0,0,0,6,6,0,0],[0,1,1,6,6,0,0],[0,2,2,6,6,0,0],[0,3,3,6,6,0,0],[1,0,0,7,7,0,0],[1,1,1,7,7,0,0],[1,2,2,7,7,0,0],[1,3,3,7,7,0,0]]},{id:"zigzag_yard",tier:1,weight:3,beats:[[100,2,-1],[100,2,-1],[100,1,-1],[80,1,-1],[100,0,-1],[80,0,-1]],objects:[[3,0,0,0,1,0,0],[3,1,1,0,1,0,0],[0,3,3,0,0,0,0],[1,2,2,1,1,0,0],[3,0,0,2,3,0,0],[3,2,2,2,3,0,0],[3,3,3,2,3,0,0],[3,1,1,4,5,0,0],[3,2,2,4,5,0,0],[3,3,3,4,5,0,0],[0,0,0,5,5,0,0]]},{id:"rhythm",tier:1,weight:3,beats:[[100,1,-1],[105,1,-1],[100,1,-1],[100,1,-1],[100,1,-1]],objects:[[0,0,0,0,0,0,0],[0,1,1,0,0,0,0],[0,2,2,0,0,0,0],[0,3,3,0,0,0,0],[1,0,0,1,1,0,0],[1,1,1,1,1,0,0],[1,2,2,1,1,0,0],[1,3,3,1,1,0,0],[13,0,0,2,2,0,0],[13,1,1,2,2,0,0],[13,2,2,2,2,0,0],[13,3,3,2,2,0,0],[3,0,0,3,4,0,0],[0,1,1,3,3,0,0],[3,2,2,3,4,0,0],[0,3,3,3,3,0,0],[1,1,1,4,4,0,0],[1,3,3,4,4,0,0]]},{id:"oncoming_pair",tier:1,weight:3,beats:[[100,1,-1],[100,1,-1],[100,2,-1],[100,2,-1],[110,2,-1]],objects:[[5,0,0,0,1,0,0],[0,2,2,0,0,0,0],[5,3,3,0,1,0,0],[1,2,2,1,1,0,0],[0,0,0,2,2,0,0],[5,1,1,2,3,0,0],[5,3,3,2,3,0,0],[1,0,0,3,3,0,0],[6,0,0,4,4,0,0],[6,1,1,4,4,0,0],[6,2,2,4,4,0,0],[6,3,3,4,4,0,0]]},{id:"coolant_run",tier:1,weight:3,beats:[[100,0,1],[100,0,1],[100,0,1],[90,0,1],[120,0,-1]],objects:[[4,0,0,0,3,0,0],[9,1,1,0,1,0,0],[3,3,3,0,3,0,0],[0,2,2,1,1,0,0],[1,2,2,2,2,0,0],[0,0,0,2,2,1,0],[0,1,1,3,3,0,0],[0,2,2,3,3,0,0],[1,0,0,4,4,0,0],[0,1,1,4,4,0,0],[0,2,2,4,4,0,0],[1,3,3,4,4,0,0]]},{id:"clamp_works",tier:1,weight:3,beats:[[100,0,-1],[100,1,-1],[100,2,-1],[100,2,-1],[100,2,-1]],objects:[[8,1,0,0,0,0,0],[2,3,3,0,0,0,0],[2,0,0,1,1,0,0],[0,1,1,1,1,0,0],[8,2,3,1,1,0,0],[10,0,0,2,2,0,0],[10,1,0,2,2,0,0],[0,3,3,2,2,0,0],[11,0,0,3,3,0,0],[2,1,1,3,3,0,0],[8,3,2,3,3,0,0],[0,0,0,4,4,0,0],[0,1,1,4,4,0,0],[1,2,2,4,4,0,0],[1,3,3,4,4,0,0]]},{id:"sensor_field",tier:1,weight:3,beats:[[100,1,-1],[100,2,-1],[100,2,-1],[100,1,-1],[110,1,-1]],objects:[[14,0,0,0,0,0,0],[0,1,1,0,0,0,0],[14,2,2,0,0,0,0],[0,3,3,0,0,0,0],[3,0,0,1,2,0,0],[14,1,1,1,1,0,0],[3,3,3,1,2,0,0],[14,2,2,2,2,0,0],[11,0,0,3,3,0,0],[1,2,2,3,3,0,0],[11,3,3,3,3,0,0],[7,0,0,4,4,0,0],[7,1,1,4,4,0,0],[7,2,2,4,4,0,0],[7,3,3,4,4,0,0]]},{id:"bridge_gap",tier:1,weight:3,beats:[[100,2,-1],[90,2,-1],[100,2,-1],[60,2,-1],[80,2,-1],[120,2,-1]],objects:[[3,0,0,0,2,0,1],[3,1,1,0,2,0,0],[4,2,2,0,2,0,1],[3,3,3,0,2,0,0],[0,2,2,2,2,1,0],[3,0,0,3,4,0,0],[3,2,2,3,4,0,0],[1,0,0,5,5,0,0],[0,1,1,5,5,0,0],[1,2,2,5,5,0,0],[0,3,3,5,5,0,0]]},{id:"broken_line",tier:1,weight:3,beats:[[100,2,-1],[100,2,-1],[100,1,-1],[100,1,-1]],objects:[[12,0,0,0,1,0,0],[12,1,1,0,1,0,0],[3,3,3,0,1,0,0],[1,2,2,1,1,0,0],[0,0,0,2,2,0,0],[12,2,2,2,3,0,0],[12,3,3,2,3,0,0],[1,0,0,3,3,0,0],[0,1,1,3,3,0,0]]},{id:"piston_stairs",tier:1,weight:3,beats:[[100,3,-1],[90,2,-1],[90,1,-1],[90,0,-1],[110,0,-1]],objects:[[11,0,0,0,0,0,0],[11,1,1,0,0,0,0],[11,2,2,0,0,0,0],[11,0,0,1,1,0,0],[11,1,1,1,1,0,0],[11,3,3,1,1,0,0],[11,0,0,2,2,0,0],[11,2,2,2,2,0,0],[11,3,3,2,2,0,0],[11,1,1,3,3,0,0],[11,2,2,3,3,0,0],[11,3,3,3,3,0,0],[0,0,0,4,4,0,0],[0,1,1,4,4,0,0],[0,2,2,4,4,0,0],[0,3,3,4,4,0,0]]},{id:"roof_fork",tier:1,weight:3,beats:[[100,1,0],[100,1,0],[100,1,0],[100,1,0],[60,1,0],[120,1,-1]],objects:[[4,1,1,0,4,0,0],[3,2,2,0,4,0,0],[3,3,3,0,4,0,0],[0,0,0,1,1,0,0],[1,0,0,2,2,0,0],[1,2,2,2,2,1,0],[0,0,0,3,3,0,0],[13,0,0,5,5,0,0],[13,1,1,5,5,0,0],[13,2,2,5,5,0,0],[13,3,3,5,5,0,0]]},{id:"weave_shuttles",tier:1,weight:3,beats:[[100,0,-1],[100,0,-1],[100,1,-1],[100,1,-1],[110,1,-1]],objects:[[5,1,1,0,1,0,0],[3,3,3,0,1,0,0],[0,0,0,1,1,0,0],[5,0,0,2,3,0,0],[3,2,2,2,3,0,0],[0,1,1,3,3,0,0],[1,0,0,4,4,0,0],[1,1,1,4,4,0,0],[1,2,2,4,4,0,0],[1,3,3,4,4,0,0]]},{id:"skyline",tier:2,weight:3,beats:[[100,1,-1],[90,1,-1],[100,1,-1],[100,0,-1],[60,0,-1],[80,0,-1],[120,0,-1]],objects:[[3,0,0,0,3,0,1],[4,1,1,0,3,0,0],[3,2,2,0,2,0,0],[3,3,3,0,3,0,0],[1,1,1,2,2,1,0],[0,0,0,3,3,1,0],[3,0,0,4,5,0,0],[3,2,2,4,5,0,0],[0,0,0,5,5,1,0],[0,0,0,6,6,0,0],[0,1,1,6,6,0,0],[0,2,2,6,6,0,0],[0,3,3,6,6,0,0]]},{id:"gauntlet",tier:2,weight:3,beats:[[100,1,-1],[90,1,-1],[100,1,-1],[100,2,-1],[90,2,-1],[100,2,-1]],objects:[[3,0,0,0,2,0,0],[3,2,2,0,2,0,0],[3,3,3,0,2,0,0],[0,1,1,1,1,0,0],[1,1,1,2,2,0,0],[3,0,0,3,5,0,0],[3,1,1,3,5,0,0],[3,3,3,3,5,0,0],[0,2,2,4,4,0,0],[1,2,2,5,5,0,0]]},{id:"rush_hour",tier:2,weight:3,beats:[[100,2,-1],[100,2,-1],[110,0,-1],[100,0,-1],[110,1,-1],[90,1,-1],[110,1,-1]],objects:[[5,0,0,0,1,0,0],[5,1,1,0,1,0,0],[5,3,3,0,1,0,0],[0,2,2,1,1,0,0],[5,1,1,2,3,0,0],[5,2,2,2,3,0,0],[5,3,3,2,3,0,0],[1,0,0,3,3,0,0],[5,0,0,4,5,0,0],[5,2,2,4,5,0,0],[5,3,3,4,5,0,0],[13,1,1,5,5,0,0],[6,0,0,6,6,0,0],[6,1,1,6,6,0,0],[6,2,2,6,6,0,0],[6,3,3,6,6,0,0]]},{id:"dive_drill",tier:2,weight:3,beats:[[100,1,-1],[95,1,-1],[95,1,-1],[95,1,-1],[50,1,-1],[100,1,-1]],objects:[[0,0,0,0,0,0,0],[0,1,1,0,0,0,0],[0,2,2,0,0,0,0],[0,3,3,0,0,0,0],[1,0,0,1,1,0,0],[1,1,1,1,1,0,0],[1,2,2,1,1,0,0],[1,3,3,1,1,0,0],[0,0,0,2,2,0,0],[0,1,1,2,2,0,0],[0,2,2,2,2,0,0],[0,3,3,2,2,0,0],[9,0,0,3,4,0,0],[9,1,1,3,4,0,0],[9,2,2,3,4,0,0],[9,3,3,3,4,0,0],[13,0,0,5,5,0,0],[13,1,1,5,5,0,0],[13,2,2,5,5,0,0],[13,3,3,5,5,0,0]]},{id:"machine_shop",tier:2,weight:3,beats:[[100,1,-1],[110,3,-1],[130,0,-1],[100,1,-1],[110,1,-1]],objects:[[8,0,1,0,0,0,0],[10,2,2,0,0,0,0],[10,3,2,0,0,0,0],[10,0,0,1,1,0,0],[10,1,0,1,1,0,0],[8,2,3,1,1,0,0],[8,1,0,2,2,0,0],[10,2,2,2,2,0,0],[10,3,2,2,2,0,0],[11,0,0,3,3,0,0],[11,2,2,3,3,0,0],[8,3,2,3,3,0,0],[7,0,0,4,4,0,0],[7,1,1,4,4,0,0],[7,2,2,4,4,0,0],[7,3,3,4,4,0,0]]},{id:"fracture",tier:2,weight:3,beats:[[100,1,-1],[100,1,-1],[100,2,-1],[100,2,-1],[100,1,-1],[80,1,-1]],objects:[[12,0,0,0,1,0,0],[12,2,2,0,1,0,0],[12,3,3,0,1,0,0],[0,1,1,1,1,0,0],[12,0,0,2,3,0,0],[12,1,1,2,3,0,0],[12,3,3,2,3,0,0],[1,2,2,3,3,0,0],[12,0,0,4,5,0,0],[12,2,2,4,5,0,0],[12,3,3,4,5,0,0],[0,1,1,5,5,0,0]]},{id:"high_road",tier:2,weight:3,beats:[[100,0,1],[100,0,1],[100,0,1],[100,0,1],[60,0,1],[90,0,1],[120,0,-1]],objects:[[4,0,0,0,3,0,1],[3,2,2,0,3,0,0],[3,3,3,0,3,0,0],[0,1,1,1,1,0,0],[1,1,1,2,2,0,0],[0,0,0,2,2,1,0],[0,1,1,3,3,0,0],[3,0,0,4,5,0,0],[3,2,2,4,5,0,0],[3,3,3,4,5,0,0],[1,1,1,5,5,0,0],[1,0,0,6,6,0,0],[1,1,1,6,6,0,0],[1,2,2,6,6,0,0],[1,3,3,6,6,0,0]]},{id:"crossfire",tier:2,weight:3,beats:[[100,2,-1],[100,2,-1],[100,0,-1],[90,0,-1],[100,1,-1],[100,1,-1]],objects:[[3,0,0,0,1,0,0],[5,1,1,0,1,0,0],[3,3,3,0,1,0,0],[0,2,2,1,1,0,0],[3,1,1,2,3,0,0],[5,2,2,2,3,0,0],[3,3,3,2,3,0,0],[0,0,0,3,3,0,0],[3,0,0,4,5,0,0],[5,2,2,4,5,0,0],[5,3,3,4,5,0,0],[1,1,1,5,5,0,0]]},{id:"stepping",tier:2,weight:3,beats:[[100,0,-1],[100,0,-1],[80,1,-1],[90,1,-1],[80,2,-1],[80,2,-1],[120,2,-1]],objects:[[4,0,0,0,1,0,0],[3,1,1,0,3,0,0],[3,2,2,0,5,0,0],[3,3,3,0,5,0,0],[0,1,1,3,3,1,0],[3,0,0,4,5,0,0],[0,0,0,6,6,0,0],[0,1,1,6,6,0,0],[0,2,2,6,6,0,0],[0,3,3,6,6,0,0]]},{id:"needle",tier:2,weight:3,beats:[[100,2,-1],[85,1,-1],[85,0,-1],[85,1,-1],[85,2,-1],[85,3,-1],[100,3,-1]],objects:[[2,0,0,0,0,0,0],[2,1,1,0,0,0,0],[2,3,3,0,0,0,0],[2,0,0,1,1,0,0],[2,2,2,1,1,0,0],[2,3,3,1,1,0,0],[2,1,1,2,2,0,0],[2,2,2,2,2,0,0],[2,3,3,2,2,0,0],[2,0,0,3,3,0,0],[2,2,2,3,3,0,0],[2,3,3,3,3,0,0],[2,0,0,4,4,0,0],[2,1,1,4,4,0,0],[2,3,3,4,4,0,0],[2,0,0,5,5,0,0],[2,1,1,5,5,0,0],[2,2,2,5,5,0,0],[1,0,0,6,6,0,0],[1,1,1,6,6,0,0],[1,2,2,6,6,0,0],[1,3,3,6,6,0,0]]},{id:"duct_maze",tier:2,weight:3,beats:[[100,1,-1],[70,1,-1],[100,2,-1],[90,2,-1],[100,2,-1]],objects:[[3,0,0,0,1,0,0],[9,1,1,0,1,0,0],[9,2,2,0,1,0,0],[3,3,3,0,1,0,0],[9,0,0,2,3,0,0],[3,1,1,2,3,0,0],[3,3,3,2,3,0,0],[0,2,2,3,3,0,0],[14,0,0,4,4,0,0],[14,1,1,4,4,0,0],[14,2,2,4,4,0,0],[14,3,3,4,4,0,0]]},{id:"switchback",tier:2,weight:3,beats:[[100,1,-1],[100,1,-1],[100,1,-1],[100,2,-1],[100,2,-1],[100,3,-1]],objects:[[2,0,0,0,0,0,0],[0,1,1,0,0,0,0],[0,2,2,0,0,0,0],[2,3,3,0,0,0,0],[3,0,0,1,2,0,0],[3,2,2,1,2,0,0],[2,3,3,1,1,0,0],[1,1,1,2,2,0,0],[3,0,0,3,4,0,0],[3,1,1,3,4,0,0],[2,3,3,3,3,0,0],[0,2,2,4,4,0,0],[2,0,0,5,5,0,0],[2,1,1,5,5,0,0],[2,2,2,5,5,0,0],[1,3,3,5,5,0,0]]},{id:"rooftop_run",tier:2,weight:3,beats:[[100,2,-1],[90,2,-1],[100,2,-1],[110,1,-1],[100,0,-1],[60,0,-1],[80,0,-1],[120,0,-1]],objects:[[3,0,0,0,4,0,1],[3,1,1,0,4,0,0],[4,2,2,0,4,0,1],[3,3,3,0,4,0,1],[0,2,2,2,2,1,0],[1,1,1,3,3,1,0],[0,0,0,4,4,1,0],[3,0,0,5,6,0,0],[3,2,2,5,6,0,0],[3,3,3,5,6,0,0],[0,0,0,7,7,0,0],[0,1,1,7,7,0,0],[0,2,2,7,7,0,0],[0,3,3,7,7,0,0]]},{id:"split_convoy",tier:1,weight:3,beats:[[100,2,1],[100,2,1],[100,2,1],[100,2,1],[100,2,1],[120,2,-1]],objects:[[5,0,0,0,1,0,0],[4,2,2,0,4,0,0],[5,3,3,0,1,0,0],[0,1,1,1,1,0,0],[1,1,1,2,2,0,0],[3,3,3,2,4,0,0],[3,0,0,3,4,0,0],[0,1,1,3,3,0,0],[1,1,1,4,4,0,0],[0,0,0,5,5,0,0],[0,1,1,5,5,0,0],[0,2,2,5,5,0,0],[0,3,3,5,5,0,0]]},{id:"breather",tier:9,weight:1,beats:[[100,1,-1],[90,2,-1],[90,2,-1],[90,1,-1]],objects:[[0,0,0,2,2,0,0],[0,3,3,2,2,0,0]]},{id:"warm_hops",tier:3,weight:3,beats:[[100,1,-1],[100,1,-1],[100,1,-1],[100,1,-1]],objects:[[0,1,1,0,0,0,0],[0,2,2,0,0,0,0],[1,1,1,2,2,0,0],[1,2,2,2,2,0,0],[0,1,1,3,3,0,0],[0,2,2,3,3,0,0]]},{id:"warm_side",tier:3,weight:3,beats:[[100,0,-1],[100,0,-1],[100,0,-1],[100,0,-1]],objects:[[2,1,1,0,0,0,0],[2,2,2,0,0,0,0],[0,0,0,1,1,0,0],[0,3,3,1,1,0,0],[1,0,0,3,3,0,0],[1,3,3,3,3,0,0]]},{id:"warm_semi",tier:3,weight:3,beats:[[100,0,-1],[100,0,-1],[110,0,-1],[100,0,-1]],objects:[[3,1,1,0,1,0,0],[3,2,2,0,1,0,0],[0,0,0,1,1,0,0],[0,3,3,1,1,0,0],[1,0,0,3,3,0,0],[1,3,3,3,3,0,0]]},{id:"warm_ramp",tier:3,weight:3,beats:[[100,1,-1],[100,1,-1],[120,1,-1],[100,1,-1]],objects:[[4,1,1,0,1,0,0],[4,2,2,0,1,0,0],[0,1,1,1,1,1,0],[0,2,2,1,1,1,0]]},{id:"warm_weave",tier:3,weight:3,beats:[[100,0,-1],[100,0,-1],[100,1,-1],[100,1,-1]],objects:[[2,1,1,0,0,0,0],[2,2,2,0,0,0,0],[2,0,0,2,2,0,0],[2,3,3,2,2,0,0]]},{id:"warm_duck",tier:3,weight:3,beats:[[100,1,-1],[100,1,-1],[100,1,-1],[100,1,-1]],objects:[[1,1,1,0,0,0,0],[1,2,2,0,0,0,0],[0,1,1,2,2,0,0],[0,2,2,2,2,0,0]]},{id:"warm_convoy",tier:3,weight:3,beats:[[100,0,-1],[100,0,-1],[110,0,-1],[100,0,-1]],objects:[[3,1,1,0,1,0,0],[3,2,2,0,1,0,0],[1,0,0,1,1,0,0],[1,3,3,1,1,0,0],[0,0,0,3,3,0,0],[0,3,3,3,3,0,0]]},{id:"warm_steps",tier:3,weight:3,beats:[[100,1,-1],[100,1,-1],[100,1,-1],[110,1,-1]],objects:[[1,1,1,0,0,0,0],[1,2,2,0,0,0,0],[3,0,0,1,2,0,0],[3,3,3,1,2,0,0],[0,1,1,2,2,0,0],[0,2,2,2,2,0,0]]},{id:"starbase_rush",tier:4,weight:3,beats:[[100,2,-1],[95,2,-1],[100,2,-1],[110,0,-1],[95,0,-1],[110,1,-1],[95,1,-1]],objects:[[5,0,0,0,2,0,0],[5,1,1,0,2,0,0],[5,3,3,0,2,0,0],[0,2,2,1,1,0,0],[1,2,2,2,2,0,0],[5,1,1,3,4,0,0],[5,2,2,3,4,0,0],[5,3,3,3,4,0,0],[0,0,0,4,4,0,0],[5,0,0,5,6,0,0],[5,2,2,5,6,0,0],[5,3,3,5,6,0,0],[1,1,1,6,6,0,0]]},{id:"giga_drill",tier:4,weight:3,beats:[[100,1,-1],[100,1,-1],[100,1,-1],[100,1,-1],[95,1,-1],[100,2,-1],[95,2,-1]],objects:[[0,0,0,0,0,0,0],[0,1,1,0,0,0,0],[0,2,2,0,0,0,0],[0,3,3,0,0,0,0],[1,0,0,1,1,0,0],[1,1,1,1,1,0,0],[1,2,2,1,1,0,0],[1,3,3,1,1,0,0],[0,0,0,2,2,0,0],[0,1,1,2,2,0,0],[0,2,2,2,2,0,0],[0,3,3,2,2,0,0],[3,0,0,3,4,0,0],[3,2,2,3,4,0,0],[3,3,3,3,4,0,0],[1,1,1,4,4,0,0],[3,0,0,5,6,0,0],[3,1,1,5,6,0,0],[3,3,3,5,6,0,0],[0,2,2,6,6,0,0]]},{id:"needle_run",tier:4,weight:3,beats:[[100,1,-1],[85,0,-1],[85,1,-1],[85,2,-1],[90,3,-1],[105,2,-1],[90,1,-1]],objects:[[2,0,0,0,0,0,0],[2,2,2,0,0,0,0],[2,3,3,0,0,0,0],[2,1,1,1,1,0,0],[2,2,2,1,1,0,0],[2,3,3,1,1,0,0],[2,0,0,2,2,0,0],[2,2,2,2,2,0,0],[2,3,3,2,2,0,0],[2,0,0,3,3,0,0],[2,1,1,3,3,0,0],[2,3,3,3,3,0,0],[2,0,0,4,4,0,0],[2,1,1,4,4,0,0],[2,2,2,4,4,0,0],[0,3,3,4,4,0,0],[2,0,0,5,5,0,0],[2,1,1,5,5,0,0],[1,2,2,5,5,0,0],[2,0,0,6,6,0,0],[2,2,2,6,6,0,0],[2,3,3,6,6,0,0]]},{id:"tower_lock",tier:4,weight:3,beats:[[100,1,-1],[100,2,-1],[100,3,-1],[120,1,-1],[110,1,-1],[100,0,-1]],objects:[[8,0,1,0,0,0,0],[10,2,2,0,0,0,0],[10,3,2,0,0,0,0],[10,0,0,1,1,0,0],[10,1,0,1,1,0,0],[8,3,2,1,1,0,0],[10,0,0,2,2,0,0],[10,1,0,2,2,0,0],[8,2,3,2,2,0,0],[11,0,0,3,3,0,0],[11,2,2,3,3,0,0],[11,3,3,3,3,0,0],[7,0,0,4,4,0,0],[7,1,1,4,4,0,0],[7,2,2,4,4,0,0],[7,3,3,4,4,0,0],[11,1,1,5,5,0,0],[11,2,2,5,5,0,0],[11,3,3,5,5,0,0]]},{id:"semi_slalom",tier:4,weight:3,beats:[[100,0,-1],[90,0,-1],[100,0,-1],[90,1,-1],[100,1,-1],[90,2,-1],[90,2,-1],[120,2,-1]],objects:[[4,0,0,0,2,0,0],[3,1,1,0,4,0,0],[3,2,2,0,6,0,0],[3,3,3,0,6,0,0],[0,0,0,2,2,1,0],[1,1,1,4,4,1,0],[0,2,2,6,6,1,0],[0,0,0,7,7,0,0],[0,1,1,7,7,0,0],[0,2,2,7,7,0,0],[0,3,3,7,7,0,0]]},{id:"trench_dash",tier:4,weight:3,beats:[[100,1,-1],[95,1,-1],[100,2,-1],[95,2,-1],[100,1,-1],[90,1,-1],[105,1,-1]],objects:[[12,0,0,0,1,0,0],[12,2,2,0,1,0,0],[12,3,3,0,1,0,0],[1,1,1,1,1,0,0],[12,0,0,2,3,0,0],[12,1,1,2,3,0,0],[12,3,3,2,3,0,0],[0,2,2,3,3,0,0],[12,0,0,4,5,0,0],[12,2,2,4,5,0,0],[12,3,3,4,5,0,0],[0,1,1,5,5,0,0],[1,0,0,6,6,0,0],[1,1,1,6,6,0,0],[1,2,2,6,6,0,0],[1,3,3,6,6,0,0]]}],curatedSeed:62,curated:[[32,33,35,37,2,0,1,6,8,15,10,7,12,11,13],[32,33,35,37,2,0,1,6,8,15,10,7,18,12,17,11,19,13,20,23,24,28],[32,35,37,2,1,6,8,15,10,7,18,12,17,11,19,13,20,23,24,28]]};var IA=Et.devSwitchDefault,G1=Et.webDefault,YT=3,KT=[1,2,3,0,4],th=0,hc=1,dp=2,pp=3,Nn=4,Ji=5,fc=6;var mp=1,W1=2,X1=3;var zo=0,eh=1,gp=2,xp=3,_p=4,q1=5,Vo=230,Y1=180,z1=4,tn=(n,e)=>Math.trunc(n/e);function ZT(n){let e=n.seed>>>0;return e=(e^Math.imul(2654435769,n.rules))>>>0,e=(e^Math.imul(2246822507,n.difficulty+1))>>>0,e=(e^Math.imul(3266489909,n.sector+1))>>>0,e=(e^n.openingId>>>0)>>>0,e=(e^Math.imul(n.mode,668265261))>>>0,e||2738958700}function JT(n){return n=Math.imul(n^n>>>16,2146121005),n=Math.imul(n^n>>>15,2221713035),(n^n>>>16)>>>0}function jT(n,e,t){let i=e[0]-n[0];return tn(2*n[2]*t*i+(e[2]-n[2])*t*t,2e3*i)}function K1(n,e){let t=Et.bands[n];if(e<=0)return 0;for(let s=0;s+1<t.length;s++)if(e<t[s+1][1]){let r=0,o=t[s+1][0]-t[s][0],a=e-t[s][1];for(;r<o;){let c=r+o+1>>1;jT(t[s],t[s+1],c)<=a?r=c:o=c-1}return t[s][0]+r}let i=t[t.length-1];return i[0]+tn((e-i[1])*1e3,i[2])}function Z1(n,e,t){let i=Et.bands[n];for(let s=0;s+1<i.length;s++)if(e<i[s+1][0])return i[s][t]+tn((i[s+1][t]-i[s][t])*(e-i[s][0]),i[s+1][0]-i[s][0]);return i[i.length-1][t]}var Ho=(n,e)=>Z1(n,e,2),$T=(n,e)=>Z1(n,e,3),J1=(n,e)=>Ho(n,K1(n,e));function nh(n,e){return n.ramp>0&&e<n.start+n.ramp?e<=n.start?0:tn(n.high*(e-n.start),n.ramp):n.high}function j1(n,e){return e>=n.lock?1e3:e<=n.wake?0:tn((e-n.wake)*1e3,n.lock-n.wake)}function $1(n,e){return n.motion===mp?n.start+tn(n.start-e,2):n.start}function Q1(n){let e=n.difficulty;return{d:e,bits:ZT(n),curated:n.seed>>>0===Et.curatedSeed&&!n.openingId,count:0,cursor:tn(Ho(e,0)*Et.leadInMs,1e3),recent:[-1,-1,-1,-1,-1,-1],nextEvent:1,nextPick:1,nextGroup:1,exitLane:1,exitHigh:0,force:-1,forceMirror:0,events:[],picks:[],guides:[]}}function fp(n){return n.bits=JT(n.bits),n.bits}function QT(n,e,t){let i=Et.mix[n],s=1+KT[t];for(let r=0;r+1<i.length;r++)if(e<i[r+1][0])return i[r][s]*100+tn((i[r+1][s]-i[r][s])*100*(e-i[r][0]),i[r+1][0]-i[r][0]);return i[i.length-1][s]*100}function e2(n,e){if(n.force>=0)return n.force;let t=Et.curated[n.d];if(n.curated&&n.count<t.length)return t[n.count];if(n.count>0&&n.count%5===4){for(let a=0;a<Et.chunks.length;a++)if(Et.chunks[a].tier===9)return a}let i=[0,1,2,3,4].map(a=>QT(n.d,e,a)),s=a=>{let c=Et.chunks[a];return n.count===0?c.tier===YT?c.weight:0:c.tier===9||n.recent.includes(a)?0:c.weight*i[c.tier]},r=0;for(let a=0;a<Et.chunks.length;a++)r+=s(a);let o=fp(n)%r;for(let a=0;a<Et.chunks.length;a++){let c=s(a);if(o<c)return a;o-=c}return 0}function V1(n,e,t,i,s,r,o){n.picks.push({id:n.nextPick++,at:e,lane:t,z:i,kind:s,group:r,branch:o,taken:0})}function yp(n){let e=n.d,t=K1(e,n.cursor),i=Ho(e,t),s=$T(e,t),r=I=>tn(i*I,1e3),o=e2(n,t),a=Et.chunks[o],c=n.curated&&n.count<Et.curated[e].length,l=fp(n),u=n.force>=0?n.forceMirror:c?0:l&1,h=I=>I<0?-1:u?3-I:I,f=h(a.beats[0][1]),d=n.cursor,m=n.force<0&&n.count%3===2;if(n.count>0){let I=Math.abs(f-n.exitLane);d+=r(Math.max(s-200,600+I*150)+(n.exitHigh?350:0)+(m?300:0))}if(m){let I=c?[eh,xp,_p,gp,eh][tn(n.count,3)%5]:1+fp(n)%4,M=f===0?1:f===3?2:l&2?f+1:f-1;V1(n,d-r(400),M,90,I,0,0)}let g=[d],x=a.beats.length;for(let I=1;I<x;I++){let M=tn(s*a.beats[I][0],100);for(let w of a.objects){let N=Et.hazards[w[0]];w[3]===I-1&&w[0]===z1&&(M=Math.max(M,750)),w[4]===I-1&&w[6]&&(M=Math.max(M,1050)),w[4]===I-1&&!w[6]&&N.lengthCm===0&&(M=Math.max(M,N.kind===Nn?1050:750))}let _=Math.abs(a.beats[I][1]-a.beats[I-1][1]);_>1&&(M=Math.max(M,700+_*200)),g.push(g[I-1]+r(M))}let p=n.events.length,S=g[x-1],b=r(Et.readMs[e]+250);for(let I of a.objects){let[M,_,w,N,V,G,W]=I,B=Et.hazards[M],Q=g[N],X=B.lengthCm?Q+B.lengthCm:W?g[V+1]-r(Y1):g[V]+r(220);B.kind===Ji&&B.lengthCm&&(X=Q+Math.min(B.lengthCm+tn(i,10),r(260)));let ne=G?Vo:0,_e=Q-b;n.events.push({id:n.nextEvent++,chunk:o,hazard:M,kind:B.kind,motion:B.motion,lane:h(_),src:h(w),start:Q,end:X,low:ne+B.lowCm,high:ne+B.highCm,base:ne,ramp:M===z1?r(420):0,lock:_e,wake:_e-r(600),gone:0}),X>S&&(S=X)}let y=0,E=n.picks.length,R=r(190);for(let I=0;I<x;I++){let M=h(a.beats[I][1]),_=h(a.beats[I][2]),w=I?H1(n,p,g[I-1],h(a.beats[I-1][1]),M,g[I]):d-r(500);_>=0&&!y&&(y=n.nextGroup++);let N=I?H1(n,p,g[I-1],h(a.beats[I-1][2]>=0?a.beats[I-1][2]:a.beats[I-1][1]),_>=0?_:M,g[I]):w,V=I&&M!==h(a.beats[I-1][1])&&Qu(n,p,h(a.beats[I-1][1]),g[I-1])&&Qu(n,p,M,g[I])?1:0;n.guides.push({at:g[I],from:w,altFrom:N,hop:V,lane:M,alt:_,group:_>=0?y:0,chunk:n.count});let G=I+1<x?g[I+1]-r(260):g[I]+r(200);for(let W=0;W<2;W++){let B=W?_:M;if(!(B<0)&&!(I+1<x&&W===0&&_<0&&a.tier!==9&&(n.count+I)%4===3))for(let Q=g[I]-r(200);Q<=G;Q+=R){if(W&&tn(Q-g[I]+r(200),R)&1)continue;let X=t2(n,p,Q,B,i);X>=0&&V1(n,Q,B,X,zo,_>=0?y:0,_>=0?W+1:0)}}}let A=n.picks.splice(E).sort((I,M)=>I.at-M.at||I.id-M.id);for(let I of A)I.id=n.nextPick-A.length+(n.picks.length-E),n.picks.push(I);n.recent[n.count%6]=o,n.exitLane=h(a.beats[x-1][1]),n.exitHigh=Qu(n,p,n.exitLane,g[x-1])?1:0,n.cursor=S,n.count++}function H1(n,e,t,i,s,r){let o=t;if(i===s)return o;for(let l=e;l<n.events.length;l++){let u=n.events[l];u.kind===Nn&&u.ramp&&u.lane===i&&u.start<=t&&u.end>=t&&(o=Math.max(o,u.start+u.ramp))}let a=Math.min(i,s),c=Math.max(i,s);for(let l=e;l<n.events.length;l++){let u=n.events[l];u.lane<a||u.lane>c||u.start>=r||u.end<t||u.kind===Nn&&u.lane===i||u.kind===Nn&&Qu(n,e,i,t)||u.end>o&&(o=u.end)}return o}function Qu(n,e,t,i){for(let s=e;s<n.events.length;s++){let r=n.events[s];if(r.kind===Nn&&r.lane===t&&r.start<=i&&r.end>=i)return!0}return!1}function t2(n,e,t,i,s){let r=0,o=85,a=tn(s*330,1e3);for(let c=e;c<n.events.length;c++){let l=n.events[c];if(l.lane!==i)continue;if(l.kind===Nn){if(t>=l.start&&t<=l.end)r=nh(l,t);else{if(t>l.end&&t<l.end+tn(s*400,1e3))return-1;if(t<l.start&&t>l.start-tn(s*Y1,1e3)-10&&!l.ramp)return-1}continue}let u=l.start+l.end>>1,h=Math.abs(t-u);l.kind===hc?t>=l.start-tn(s,5)&&t<=l.end+tn(s,10)&&(o=50):h<a&&(o=Math.max(o,85+tn(130*(a*a-h*h),a*a)))}return r+o}var nt=(n,e)=>Math.trunc(n/e),Wo=1,dc=2,oh=3,pc=4,Sp=5,Xn=20,Go=60,ah=60,n2=170,i2=100,s2=18,r2=735,o2=1400,a2=30,ex=1500,tx=11,rx=78,c2=24,l2=12,Tp=600,Mp=1200,u2=2400,ih=360,wp=30,sh=650,h2=42,f2=36,Ep=10,d2=160,p2=480,Ap=1,rh=2,Cp=4,m2=8,Rp=16,ch=32,lh=64,uh=128,hh=256,g2=512,fh=1024,Ip=2048,Pp=4096,Lp=8192,Dp=16384,Np=32768,Wn=n=>(n*2-3)*88;function ox(n,e={}){let t={key:n,course:Q1(n),tick:0,x:0,frac:0,speed:Ho(n.difficulty,0),nominal:Ho(n.difficulty,0),lane:1,y:Wn(1),z:0,vz:0,high:0,air:0,coyote:0,duck:0,hold:0,dive:0,buffer:0,chase:0,grace:0,magnet:0,amp:0,servo:0,sled:0,sleds:1,drive:0,charge:0,fly:0,flyFrom:0,flyTo:0,sky:[],coins:0,score:0,scoreCm:0,base:e.base||1,noPick:e.noPick?1:0,boost:e.boost||0,group:0,branch:0,dead:0,cause:-1,caught:0,flags:0,lastPower:0,jumps:0,ducks:0,moves:0,roofCm:0,powers:0,stumbles:0,ei:0,pi:0,gi:0,slow:0,near:0,rivalX:1800,rivalLane:3,rivalPass:0,dareGot:0,dareDone:0,dareFail:0,lateId:0,forkKick:0};return e.force!==void 0&&(t.course.force=e.force,t.course.forceMirror=e.mirror||0),ax(t),t}function ax(n){let e=n.course;for(;e.cursor<n.x+16e3;)yp(e);n.ei>200&&(e.events.splice(0,n.ei),n.ei=0,e.picks.splice(0,n.pi),n.pi=0,e.guides.splice(0,n.gi),n.gi=0)}var Ks=n=>n.base*(n.amp>0||n.drive>0?2:1);function bp(n,e){if(!(n.grace>0)){if(n.sled>0){lx(n);return}if(n.stumbles++,n.charge=0,n.dareFail=1,n.lateId=0,n.chase>0){cx(n,e,1);return}n.chase=Tp,n.grace=30,n.flags|=lh}}function cx(n,e,t=0){n.dead=1,n.cause=e,n.caught=t,n.buffer=0,n.lateId=0,n.flags|=g2}function lx(n){n.sled=0,n.grace=150,n.dareFail=1,n.lateId=0,n.flags|=uh;let e=n.course.events,t=n.x+nt(n.speed*12,10);for(let i=n.ei;i<e.length&&e[i].start<t;i++)e[i].end>=n.x-Xn&&(e[i].gone=1)}function ux(n){n.high=n.servo>0?1:0,n.vz=n.high?o2:r2,n.air=1,n.coyote=0,n.duck=0,n.dive=0,n.buffer=0,n.jumps++,n.flags|=Ap}function dh(n,e){if(!n.dead){if(e===Wo||e===dc){let t=n.lane+(e===Wo?-1:1);if(t<0||t>3){n.fly||bp(n,-2);return}let i=n.lane;n.lane=t,n.moves++,n.flags|=Cp,y2(n,i);return}n.fly||(e===oh?!n.air||n.coyote>0?ux(n):n.buffer=c2:e===pc?(n.buffer=0,n.ducks++,n.flags|=m2,n.air?(n.dive=1,n.coyote=0,n.vz>-ex&&(n.vz=-ex)):n.duck=rx):e===Sp&&n.sleds>0&&!n.sled&&(n.sleds--,n.sled=u2,n.flags|=fh))}}function hx(n){n.buffer=0,n.hold=0}function x2(n,e,t,i,s,r,o,a){let c=Wn(n.lane),l=n.kind===Ji,u=l?n.start+15:n.start-Xn,h=l?n.end-15:n.end+Xn;if(t<u||e>h)return 0;let f=t-e,d=e<u?u:e,m=t>h?h:t,g=(I,M,_)=>f>0?I+nt((M-I)*(_-e),f):M,x=g(i,s,d),p=g(i,s,m);if(Math.max(x,p)<=c-Go||Math.min(x,p)>=c+Go)return 0;let S=g(r,o,d),b=g(r,o,m),y=Math.min(S,b),E=Math.max(S,b),R=E+(a?i2:n2),A;switch(n.kind){case th:case fc:A=y<n.high;break;case Ji:A=y<=0;break;case hc:A=R>n.low&&y<n.high;break;case dp:A=R>n.low&&y<n.base+70;break;case Nn:A=E<nh(n,m)-ah;break;default:A=y<n.high}return A?e>=u&&Math.abs(i-c)>=Go?2:1:0}function nx(n,e,t){let i=n.course.events,s=0;for(let r=n.ei;r<i.length&&i[r].start<=e;r++){let o=i[r];if(o.kind!==Nn||o.gone||e>o.end||Math.abs(n.y-Wn(o.lane))>=Go+28)continue;let a=nh(o,e);a>s&&t>=a-ah&&(s=a)}return s}function _2(n,e){let t=n.course.events,i=e+nt(n.speed*13,10);for(let s=n.ei;s<t.length&&t[s].start<i;s++)if(t[s].end>=e-100&&!t[s].gone)return!1;return!0}function Up(n){return!n.fly||n.speed<=0?0:Math.max(0,(n.flyTo-n.x)/n.speed)}function fx(n){if(n.dead||n.fly||n.tick%960>132)return 0;let t=n.course.events,i=Math.max(1,n.speed);for(let s=n.ei;s<t.length&&t[s].start<n.x+nt(i*13,10);s++){let r=t[s];if(!(r.lane!==n.lane||r.gone||r.start<n.x-Xn)&&nt((r.start-n.x)*1e3,i)<700)return 0}return 1}function y2(n,e){n.lateId=0;let t=n.course.events,i=Math.max(1,n.speed);for(let s=n.ei;s<t.length&&t[s].start<n.x+i;s++){let r=t[s];if(r.gone||r.end<n.x||r.lane!==e||r.lane===n.lane)continue;let o=nt((r.start-n.x)*1e3,i);if(o>=d2&&o<=p2){n.lateId=r.id;return}}}function v2(n,e,t){let i=n.course;for(let s=0;s<5;s++)i.picks.push({id:i.nextPick++,at:t+40+s*36,lane:e,z:90,kind:zo,group:0,branch:0,taken:0});for(i.picks.sort((s,r)=>s.at-r.at||s.id-r.id),n.pi=0;n.pi<i.picks.length&&i.picks[n.pi].at<n.x-60;)n.pi++}function M2(n,e,t){if(e.seen)return;e.seen=1,!n.dareFail&&!n.dareDone&&(n.dareGot++,n.dareGot>=Ep&&(n.dareDone=1,n.coins+=30,n.score+=80*Ks(n),n.flags|=Pp)),e.hazard===0&&e.hopped&&(e.gone=1,v2(n,e.lane,e.end+80),n.flags|=Np);let i=e.minZ??t;(e.kind===th||e.kind===fc||e.kind===Ji)&&i>=e.high&&i<e.high+42&&(n.near=f2,n.slow=h2,n.flags|=Ip)}function ix(n){n.coins++,n.score+=2*Ks(n),n.flags|=Rp,n.drive===0&&++n.charge>=wp&&(n.charge=0,n.drive=ih,n.magnet<ih&&(n.magnet=ih),n.flags|=hh)}function b2(n,e){if(n.powers++,n.lastPower=e,n.flags|=ch,n.score+=30*Ks(n),e===eh)n.magnet=Mp;else if(e===gp)n.amp=Mp;else if(e===xp)n.servo=Mp,n.chase=0;else if(e===_p){let t=n.speed,i=n.x+t*6;for(;n.course.cursor<i+t*4;)yp(n.course);for(;!_2(n,i);)i+=100;n.fly=1,n.flyFrom=n.x,n.flyTo=i,n.air=1,n.duck=n.dive=n.buffer=n.coyote=n.high=0,n.chase=0,n.vz=0,n.sky=[];let s=nt(t,8),r=n.lane,o=0;for(let a=n.x+nt(t*7,10);a<i-nt(t*8,10);a+=s,o++){if(o&&o%12===0){r+=r===0?1:r===3?-1:n.course.bits>>>o%24&1?1:-1,a+=nt(t,4);continue}n.sky.push({at:a,lane:r,z:sh+85,kind:q1,taken:0,id:o})}}}function dx(n){if(n.flags=0,n.dead)return;let e=n.course,t=e.events;n.tick++,(n.tick===1||n.tick%30===0)&&(n.nominal=J1(e.d,n.x));let i=1e3;if(n.drive>0){let h=Math.min(n.drive,ih-n.drive,40);i+=nt(100*h,40)}n.slow>0&&(i=nt(i*82,100)),n.boost&&(i=n.boost),n.speed=nt(n.nominal*i,1e3);let s=n.x,r=n.y,o=nt(n.z,100);n.frac+=n.speed*10;let a=nt(n.frac,1200);for(n.frac-=a*1200,n.x+=a,n.scoreCm+=a,n.scoreCm>=100&&(n.score+=nt(n.scoreCm,100)*Ks(n),n.scoreCm%=100);n.ei<t.length&&t[n.ei].end<n.x-1500;)n.ei++;n.chase>0&&n.chase--,n.grace>0&&n.grace--,n.magnet>0&&n.magnet--,n.amp>0&&n.amp--,n.drive>0&&n.drive--,n.buffer>0&&n.buffer--,n.slow>0&&n.slow--,n.near>0&&n.near--,n.forkKick>0&&n.forkKick--,n.fly||(n.servo>0&&n.servo--,n.sled>0&&n.sled--),n.rivalX+=nt(nt(n.nominal*92,100),120),!n.rivalPass&&n.x>n.rivalX+180&&(n.rivalPass=1,n.coins+=20,n.score+=50*Ks(n),n.flags|=Lp);let c=Wn(n.lane);if(n.y<c?n.y=Math.min(c,n.y+tx):n.y>c&&(n.y=Math.max(c,n.y-tx)),n.fly){let h=n.speed,f=nt(h*6,10),d=nt(h*7,10),m=sh;n.x-n.flyFrom<f&&(m=nt(sh*(n.x-n.flyFrom),f)),n.flyTo-n.x<d&&(m=nt(sh*(n.flyTo-n.x),d)),n.z=n.x-n.flyFrom<f?Math.max(m*100,n.z):Math.max(0,m)*100,n.x>=n.flyTo&&(n.fly=0,n.z=0,n.air=0,n.sky=[],n.flags|=rh)}else{if(n.duck>0&&!(n.hold&&n.duck<10)&&n.duck--,n.hold&&!n.air&&n.duck===0&&(n.duck=10),n.air){n.coyote>0&&n.coyote--,n.vz-=n.high?a2:s2,n.z+=n.vz;let f=nx(n,n.x,Math.max(o,nt(n.z,100)));n.z<=f*100&&(n.vz<=0||f>0)&&(n.z=f*100,n.vz=0,n.air=0,n.high=0,n.coyote=0,n.flags|=rh,n.dive&&(n.dive=0,n.duck=rx),n.buffer>0&&ux(n))}else{let f=nx(n,n.x,o);f*100>=n.z-ah*100?n.z=f*100:(n.air=1,n.vz=0,n.coyote=l2,n.duck=0)}!n.air&&n.z>=Vo*100&&(n.roofCm+=a);let h=nt(n.z,100);for(let f=n.ei;f<t.length&&t[f].start<=n.x+Xn;f++){let d=t[f];if(d.gone||d.end<s-Xn)continue;let m=x2(d,s,n.x,r,n.y,o,h,n.duck>0);if(!m){if(d.start<=n.x+Xn&&d.end>=n.x-Xn&&(d.minZ=d.minZ===void 0?h:Math.min(d.minZ,h),d.hazard===0&&n.air&&(d.hopped=1)),d.end<n.x-Xn){if(n.lateId&&d.id===n.lateId){let g=!n.dead&&n.lane!==d.lane&&Math.abs(n.y-Wn(d.lane))>=Go;n.lateId=0,g&&(n.coins+=8,n.score+=24*Ks(n),n.flags|=Dp)}Math.abs(n.y-Wn(d.lane))<Go+10&&M2(n,d,h)}continue}if(m===2){if(d.kind===Ji)continue;if(n.lane=d.lane+(r<Wn(d.lane)?-1:1),n.y=r,bp(n,d.hazard),n.dead)return;continue}if(d.kind===fc){if(d.gone=1,bp(n,d.hazard),n.dead)return;continue}if(n.sled>0){lx(n);continue}cx(n,d.hazard);return}}let l=e.guides;for(;n.gi<l.length&&l[n.gi].at<n.x-3e3;)n.gi++;for(let h=n.gi;h<l.length&&l[h].at-400<=n.x;h++){let f=l[h];f.group&&f.group!==n.group&&(n.group=f.group,n.branch=Math.abs(n.y-Wn(f.alt))<Math.abs(n.y-Wn(f.lane))?2:1,n.branch===2&&(n.forkKick=48))}let u=e.picks;for(;n.pi<u.length&&u[n.pi].at<n.x-60;)n.pi++;if(!n.noPick){let h=nt(n.z,100);for(let f=n.pi;f<u.length&&u[f].at<=n.x+60;f++){let d=u[f];if(d.taken||d.group&&(d.group!==n.group||d.branch!==n.branch))continue;let m=Math.abs(n.y-Wn(d.lane))<80;if(d.kind===zo){if(n.fly&&n.x-n.flyFrom>200)continue;(n.magnet>0||m&&d.z<=h+200&&(d.z>=h-40||n.servo>0))&&(d.taken=1,ix(n))}else m&&!n.fly&&d.z<=h+200&&(d.taken=1,b2(n,d.kind))}for(let f of n.sky)f.taken||f.at>n.x+60||f.at<n.x-60||(n.magnet>0||Math.abs(n.y-Wn(f.lane))<80)&&(f.taken=1,ix(n))}e.cursor<n.x+16e3&&ax(n)}function px(n,e=0,t=0){if(n.dead)return 0;let i=n.course,s=i.guides,r=i.events,o=n.speed,a=n.gi;for(;a<s.length&&s[a].at<n.x;)a++;if(a>=s.length)return 0;let c=s[a],l=e&&c.alt>=0?c.alt:c.lane;if(n.fly){for(let u of n.sky)if(u.at>n.x+nt(o,5)){l=u.lane;break}return l<n.lane?Wo:l>n.lane?dc:0}if(l!==n.lane){let u=(e?c.altFrom:c.from)+Xn+5,h=c.hop?u+nt(o,10)+nt(t,2):Math.max(u,c.at-nt(o*(450+150*Math.abs(l-n.lane)),1e3)+t);if(n.x>=h)return l<n.lane?Wo:dc}for(let u=n.ei;u<r.length&&r[u].start<n.x+o;u++){let h=r[u];if(h.lane!==n.lane||h.gone||h.end<n.x-Xn)continue;let f=nt(n.z,100);if(h.kind!==Nn&&h.kind!==Ji&&Math.abs(h.base-f)>120&&!n.air)continue;let d=h.start-n.x;if(h.kind===hc){if(d<nt(o*22,100)+t&&n.duck<30&&!n.dive)return pc;continue}let m=-1;if(h.kind===th||h.kind===dp||h.kind===fc||h.kind===Ji?m=nt(o*34,100)-nt(h.end-h.start,2):h.kind===Nn&&!h.ramp&&f>=Vo-10&&d>0&&(m=nt(o*32,100)),m>=0&&d<=m+t&&d>-Xn&&!n.air)return oh;if(m>=0&&n.air&&n.high&&!n.dive&&d>m&&h.kind!==Nn&&n.vz<300)return pc}return 0}function mx(n){if(n.dead||n.fly)return 0;let e=n.course.events,t=n.speed,i=nt(n.z,100);for(let s=n.ei;s<e.length&&e[s].start<n.x+nt(t*13,10);s++){let r=e[s];if(r.lane!==n.lane||r.gone||r.start<n.x-Xn)continue;let o=nt((r.start-n.x)*1e3,t);if(r.kind===Nn){if(r.ramp||i>=r.high-ah)continue;return sx(n,r)}if(r.kind===pp||r.kind===Ji&&r.end-r.start>t)return sx(n,r);if(Math.abs(r.base-i)>100)continue;if(r.kind===hc)return n.duck>0||n.dive?0:o<800?3:0;if(n.air)return 0;let a=nt((r.end-r.start)*500,t);return o+a<=500&&o+a>=170?2:o+a>500?1:0}return 0}function sx(n,e){let t=n.course.events,i=s=>{if(s<0||s>3)return!1;for(let r=n.ei;r<t.length&&t[r].start<e.start+nt(n.speed,2);r++){let o=t[r];if(o.lane===s&&!o.gone&&o.end>n.x&&(o.kind===pp||o.kind===Ji&&o.end-o.start>n.speed||o.kind===Nn&&!o.ramp))return!1}return!0};for(let s=1;s<4;s++){if(i(n.lane-s))return 4;if(i(n.lane+s))return 5}return 0}var{sin:bs,cos:S2,min:Dr,max:mc,abs:xx,PI:ph}=Math,xn=Object.fromEntries(Et.hazards.map((n,e)=>[n.id,e])),Fp=95;function _x(n){let e=new Tt;n.add(e),e.visible=!1;let t=new Ke,i=new vt,s=new P,r=new P,o=new sn,a=new Be,c=[];function l(U,ce,xe,ie=!1){let Ee=new mr(U,ce,xe);Ee.frustumCulled=!1,Ee.count=0,Ee.instanceMatrix.setUsage(Vf),ie&&Ee.setColorAt(0,a.set(16777215)),e.add(Ee);let q={m:Ee,n:xe,k:0};return c.push(q),q}let u=(U,ce)=>l(U,Uu,ce),h=l(new Kt,new $t({roughness:.55,metalness:.25}),1500,!0),f=l(new Kt,new Yt({toneMapped:!1}),1500,!0),d=new Map;function m(U,ce,xe,ie,Ee=1,q=1,j=1,ae=0,Me=0,fe=0){return U.k>=U.n?!1:(o.set(ae,Me,fe),i.setFromEuler(o),t.compose(s.set(ce,xe,ie),i,r.set(Ee,q,j)),U.m.setMatrixAt(U.k++,t),!0)}function g(U,ce,...xe){if(!m(U,...xe))return;let ie=d.get(ce);ie||(ie=new Be(ce),d.set(ce,ie)),U.m.setColorAt(U.k-1,ie)}let x=(...U)=>g(h,...U),p=(...U)=>g(f,...U),S=3817287,b=1842980,y=12172480,E=15754266,R=16722458,A={pack:u(Fu(),80),arch:u(Ou(),60),falcon:u(Bu(),50),cabs:[D.white,D.red,D.steel].map(U=>u(Dg(U),30)),trailer:u(ku(),60),carrier:u(ku(D.grey,D.dark),20),tow:u(ku(D.steel,D.hot),30),axle:u(Ng(),160),end:u(Ug(),60),badge:u(Fg(),30),cyber:u(Og(),30),post:u(zu(),40),capA:u(dd(16765466),20),capR:u(dd(R),30),tower:u(Bg(),20),dragon:u(kg(),12),wing:u(zg(),12),press:u(Vg(),30),arm:u(Hg(),30),reel:u(Gg(),30),nose:u(Wg(),16),body:u(Xg(),16),cradle:u(qg(),80),coin:u(Vu(),300),glider:u(Zg(),1),jet:u(Jg(),1),halo:[null,1,2,3,4].map(U=>U&&u(Yg(pd[U]),6)),power:[null,1,2,3,4].map(U=>U&&u(Hu(U),6))},I=new Tt,M=[];I.add(ei(md())),e.add(I);let _=new Tt;_.add(ei(md())),e.add(_);let w=null,N=null;async function V(U){let ce=await fetch(U+".mesh");if(!ce.ok)return null;let xe=await ce.arrayBuffer(),[ie,Ee]=new Uint32Array(xe,0,2);if(ie>=65536||Ee>3e5||xe.byteLength!==8+20*ie+2*Ee)return null;let q=new Float32Array(xe,8,ie*5),j=new Int8Array(xe,8,ie*20),ae=new Uint8Array(xe,8,ie*20),Me=new Float32Array(ie*3),fe=new Int8Array(ie*3),Ce=new Uint8Array(ie*3);for(let te=0;te<ie;te++)for(let O=0;O<3;O++)Me[te*3+O]=q[te*5+O],fe[te*3+O]=j[te*20+12+O],Ce[te*3+O]=ae[te*20+16+O];let Fe=new Ct;Fe.setIndex(new it(new Uint16Array(xe,8+ie*20,Ee),1)),Fe.setAttribute("position",new it(Me,3)),Fe.setAttribute("normal",new it(fe,3,!0)),Fe.setAttribute("color",new it(Ce,3,!0)),Fe.computeBoundingBox();let L=new P;return Fe.boundingBox.getCenter(L),Fe.translate(-L.x,-L.y,-L.z),Fe.computeBoundingBox(),new ut(Fe,new $t({vertexColors:!0,metalness:.47,roughness:.34,side:Zt}))}V("Starship").then(U=>{if(!U)return;let ce=U.geometry.boundingBox,xe=new P;ce.getSize(xe);let ie=Math.max(xe.x,xe.y,xe.z)||1;U.scale.setScalar(8.4/ie),xe.y>=xe.x&&xe.y>=xe.z?U.rotation.x=-ph/2:xe.x>=xe.z&&(U.rotation.y=ph/2),w=U,w.visible=!1,e.add(w)}).catch(()=>{}),V("Cybertruck").then(U=>{if(!U)return;let ce=U.geometry.boundingBox,xe=new P;ce.getSize(xe);let ie=Math.max(xe.x,xe.z,1);U.scale.setScalar(4.6/ie),N=U,N.visible=!1,e.add(N)}).catch(()=>{});let G=gd(!0),W=gd(!1);for(let U of[-1,1]){let ce=ei(G),xe=ei(W);ce.position.set(U*.1,.93,0),xe.position.set(U*.24,1.44,0),I.add(ce,xe),M.push([ce,xe,U])}function B(U,ce,xe,ie,Ee,q){let j=Vo/100,ae=xe-ie,Me=ce-ie,fe=0;Ee?(fe=Dr(4.6,ae),m(A.cyber,U,0,Me,1,1,fe/4.6)):ie?m(A.end,U,0,Me):(fe=Dr(2.4,ae),m(A.cabs[q%3],U,0,Me,1,1,fe/2.4));let Ce=ae-fe;if(Ce>.05){m(Ee?A.tow:ie?A.carrier:A.trailer,U,0,Me-fe,1,1,Ce);for(let Fe=Me-fe-1.2;Fe>ce-xe+.4;Fe-=mc(5,Ce/3))m(A.axle,U,0,Fe);Ce>1.5&&m(A.axle,U,0,ce-xe+.8),ie&&Ce>3.5&&m(A.badge,U,1.5,Me-Ce/2)}if(ie>0){let Fe=Math.atan2(j,ie),L=Math.hypot(j,ie);x(5857386,U,j/2-.06,ce-ie/2,1.5,.12,L,Fe);for(let te of[-1,1])p(7208858,U+te*.74,j/2+.02,ce-ie/2,.07,.07,L,Fe);for(let te=1;te<6;te++){let O=te/6;x(b,U,j*O/2,ce-ie*O,1.3,j*O,.15),p(7208858,U,j*O+.03,ce-ie*O,.7,.04,.14,Fe)}}}function Q(U,ce,xe){let ie=ne(U.lane),Ee=U.base/100,q=U.start,j=(U.end-U.start)/100;U.motion===mp&&(q=$1(U,ce.x),j*=1.5);let ae=(ce.x-q)/100;if(ae-j>12||ae<-Fp)return;let Me=j1(U,ce.x)/1e3,fe=ae-j/2;switch(U.hazard){case xn.crate:m(A.pack,ie,Ee,ae);break;case xn.scanner:m(A.arch,ie,Ee,ae);break;case xn.array:m(A.falcon,ie,Ee,ae);break;case xn.hauler:case xn.ramp:B(ie,ae,j,U.ramp/100,!1,U.id);break;case xn.shuttle:{B(ie,ae,j,0,!0,U.id),bs(xe*16)>0&&p(R,ie,.85,ae+.03,1.2,.1,.05);let Ce=(ce.x-U.start)/100;if(Ce<0){let Fe=Dr(30,-Ce);p(R,ie,.02,Ce+Fe/2,.12,.04,Fe)}break}case xn.pulse:p(R,ie,.42,fe,1.76,.08,.12),p(E,ie,.22,fe,1.76,.05,.08),m(A.post,ie,0,fe);break;case xn.split:case xn.broken:{let Ce=U.hazard===xn.split,Fe=Ce?16765466:R;x(1182730,ie,0,fe,.16,.16,j),m(Ce?A.capA:A.capR,ie,0,ae),m(Ce?A.capA:A.capR,ie,0,ae-j);for(let L=.6;L<j-.3;L+=Ce?1.2:2)for(let te of[-1,1])p(Fe,ie,.05,ae-L,.9,.04,.08,0,te*.8);break}case xn.clamp:{X(ie,fe,Me<1),x(S,(ie+ne(U.src))/2,-.15,fe,xx(ie-ne(U.src))+1.4,.15,j),m(A.tower,ne(U.src)+(ie-ne(U.src))*Me,0,ae);break}case xn.wings:U.src===U.lane?m(A.dragon,ie,0,ae):(X(ie,fe,Me<1),m(A.wing,ne(U.src)+(ie-ne(U.src))*Me,0,fe,1,1,1,0,(1-Me)*1.4));break;case xn.duct:{let Ce=Dr(1.9,j*.6);m(A.nose,ie,0,ae,1,1,Ce/1.9),m(A.body,ie,0,ae-Ce,1,1,j-Ce);for(let Fe=Ce;Fe<=j;Fe+=3)m(A.cradle,ie,0,ae-Fe);m(A.cradle,ie,0,ae-j);break}case xn.piston:{let Ce=(1-Me)*3;x(S,ie,8.2,fe,1.6,.4,j),x(y,ie,6.1+Ce/2,fe,.4,3.8-Ce,.4),m(A.press,ie,Ce,ae),Me<1&&X(ie,fe,!0);break}case xn.beam:m(A.arm,ie,0,ae);break;case xn.sensor:m(A.reel,ie,0,ae),p(bs(xe*8)>0?16769354:16747034,ie,.4,fe,.2,.08,.2);break}}function X(U,ce,xe){if(xe)for(let ie of[-1,1])p(16777215,U+ie*.75,.05,ce,.08,.06,1.4),p(16777215,U+ie*.75,1,ce,.06,2,.06)}function ne(U){return Wn(U)/100}function _e(U,ce,xe,ie,Ee,q){if(e.visible=ie,!ie){w&&(w.visible=!1),N&&(N.visible=!1),_.visible=!1;return}for(let O of c)O.k=0;let j=U.course.events;for(let O=mc(0,U.ei-4);O<j.length;O++){let K=j[O];if(K.start>U.x+Fp*100)break;K.gone||Q(K,U,ce)}let ae=U.x%400;for(let O=-800;O<6e3;O+=400)x(2894378,0,-.12,(ae-O)/100,6.2,.04,.08);let Me=O=>{if(O.taken)return;let K=ne(O.lane),ee=O.z/100,de=(U.x-O.at)/100,oe=U.course.guides;for(let me=U.gi;me<oe.length&&oe[me].at<O.at+400;me++){let ze=oe[me];if(ze.alt>=0&&O.lane===ze.alt&&O.at>=ze.at-200&&O.at<=ze.at+2200){let qe=Dr(1,mc(0,(O.at-U.x)/1600));K=ne(ze.alt)+(ne(ze.lane)-ne(ze.alt))*qe*.62}}if(U.magnet>0&&de>-6){let me=1+de/6;K+=(Ee-K)*me,ee+=(q+1-ee)*me}m(A.coin,K,ee,de,1,1,1,0,1.1*bs(ce*3+O.at*.004))},fe=U.course.picks;for(let O=U.pi;O<fe.length&&fe[O].at<U.x+7e3;++O){let K=fe[O];if(!K.taken&&!(K.group&&K.group===U.group&&K.branch!==U.branch))if(K.kind===zo)U.fly||Me(K);else{let ee=ne(K.lane),de=K.z/100+.2+.1*bs(ce*4),oe=(U.x-K.at)/100;m(A.halo[K.kind],ee,de,oe),m(A.power[K.kind],ee,de,oe,1.15,1.15,1.15,0,.7*bs(ce*2.5))}}for(let O of U.sky)Me(O);if(U.sled>0&&(U.sled>240||bs(ce*20)>0)&&m(A.glider,Ee,q-.04,0),w){if(w.visible=!!U.fly,U.fly){w.position.set(Ee,q,.15),w.rotation.z=.05*bs(ce*2),p(10148095,Ee,q+.15,.55,.18,.18,.22);for(let O of[-1,1])p(8308991,Ee+O*.28,q-.15,3.4,.16,.16,.7)}}else U.fly&&(x(14212579,Ee,q,0,1.1,1.1,6.4),p(10148095,Ee,q+.2,.4,.2,.2,.3));if(U.servo>0)for(let O of[-1,1])p(16743136,Ee+O*.3,q+.15,0,.05,.25,.05);U.magnet>0&&(p(16726832,Ee+.28,q+1.15,0,.12,.34,.12),p(3900159,Ee-.28,q+1.15,0,.12,.34,.12),p(13685976,Ee,q+1.32,0,.56,.08,.08),p(4245759,Ee+S2(ce*9)*.5,q+1,bs(ce*9)*.5,.1,.1,.1)),U.near>0&&p(16774338,Ee,q+1.1,0,1.4,.08,.08);let Ce=U.x<4e4?0:U.x<8e4?1:2;if(Ce===0){for(let O=800;O<5e3;O+=1400){let K=(U.x%1400-O)/100;x(2764339,-4.4,.55,K,1.6,.9,3.2),x(2764339,4.4,.55,K,1.6,.9,3.2)}N&&(N.visible=!0,N.position.set(-4.6,.1,U.x%1800/100-8),N.rotation.y=ph/2)}else N&&(N.visible=!1);if(Ce===1&&(m(A.tower,-5.2,0,-18),m(A.tower,5.2,0,-28),p(16747050,0,6,-22,.2,8,.2)),Ce===2){p(10406911,0,8,-30,18,.04,.04);for(let O=0;O<6;O++)p(14150911,-6+O*2.4,7.2,-24-O,.08,.08,.08)}let Fe=(U.x-U.rivalX)/100;_.visible=!U.rivalPass&&Fe<12&&Fe>-Fp,_.visible&&(_.position.set(ne(U.rivalLane),0,Fe),_.rotation.x=-.12);let L=mc(U.chase,360-U.tick),te=U.chase>0?Dr(1,(Tp-U.chase)/40,U.chase/60):mc(0,Dr(1,L/80));if(I.visible=te>0,te>0){let O=bs(U.tick/120*3.3*ph);I.position.set(Ee-(Ee<-2?-.95:.95),q+.04*xx(O),1.9+(1-te)*4),I.rotation.x=-.15;for(let[K,ee,de]of M)K.rotation.x=de*O*.7,ee.rotation.x=-de*O*.8}for(let O of c)O.m.count=O.k,O.m.visible=O.k>0,O.k&&(O.m.instanceMatrix.needsUpdate=!0,O.m.instanceColor&&(O.m.instanceColor.needsUpdate=!0))}return{draw:_e}}var T2=["","MAGNET","STARLINK \xD72","DRACO BOOST","STARSHIP"],yx=10,w2=["","GET READY","JUMP NOW","DUCK","\u25C0 DODGE","DODGE \u25B6"],vx={left:Wo,right:dc,jump:oh,duck:pc,sled:Sp},E2={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"jump",KeyW:"jump",Space:"jump",ArrowDown:"duck",KeyS:"duck",KeyE:"sled",ShiftLeft:"sled",ShiftRight:"sled"},Mx=[["coins","Collect % Tesla coins",150],["jumps","Boost Optimus over % hazards",15],["ducks","Duck under % Superchargers",10],["moves","Switch launch lanes % times",20],["roof","Ride % m on Tesla Semi roofs",80],["powers","Grab % SpaceX or Tesla upgrades",2],["dist","Cover % m of Starbase",800]];function bx({scene:n,cue:e,show:t}){let i=new URLSearchParams(location.search),s=i.has("seed")?Number(i.get("seed"))>>>0:null,r={best:[0,0,0],level:1,set:0,prog:[0,0,0],carry:0},o=0;try{if(localStorage.hwSolo8)Object.assign(r,JSON.parse(localStorage.hwSolo8));else if(localStorage.hwSolo7){let _=JSON.parse(localStorage.hwSolo7);Object.assign(r,{level:_.level||1,set:_.set||0,prog:_.prog||[0,0,0]})}}catch{}let a=()=>{try{localStorage.hwSolo8=JSON.stringify(r)}catch{}},c=_=>{let[w,N,V]=Mx[(r.set*3+_)%Mx.length],G=Math.round(V*(1+r.set*.25));return{k:w,goal:G,text:N.replace("%",G)}},l=(_,w)=>w==="roof"?Math.floor(_.roofCm/100):w==="dist"?Math.floor(_.x/100):_[w],u=_x(n),h=document.createElement("style");h.textContent=`#soloJobs{font-size:12px;line-height:1.5;margin:0 0 8px;color:#e8edf3;white-space:pre-line}
 #soloBar{position:absolute;left:max(16px,env(safe-area-inset-left));top:calc(max(16px,env(safe-area-inset-top)) + 52px);font-size:12px;letter-spacing:1px;white-space:pre;text-shadow:0 1px 4px #000;pointer-events:none}
 body.solo #info{white-space:pre-line} body.solo.live #spark{top:18px;left:50%!important;font-size:16px;text-shadow:0 1px 5px #000,0 0 3px #000}
 body.solo.live #spark::before{display:none}
 body.solo.live #cue{top:auto;bottom:110px;padding:6px 12px;font-size:13px;opacity:.9}
 body.dust main:after{content:"";position:fixed;inset:0;background:linear-gradient(#c4a27a55,#8a6a4555);pointer-events:none;z-index:2}
 body.solo.live #keys{display:none!important}
 body.solo.fly #soloBar{font-size:16px;letter-spacing:1.4px}
 @media(max-width:700px){body.solo.live #spark{top:170px}}
 @media(pointer:fine){body.solo.live #keys{display:none!important} body.solo.live #cue{bottom:28px}}`,document.head.append(h);let f=document.createElement("div");f.id="soloJobs",document.getElementById("info").after(f);let d=document.createElement("div");d.id="soloBar",document.querySelector("main").append(d);let m=document.createElement("button");m.id="sled",m.textContent="Glide",m.setAttribute("aria-label","Cyber Glider"),m.hidden=!0,m.onpointerdown=()=>M.act("sled"),document.getElementById("duck").after(m);let g=null,x=0,p="",S=0,b=1,y=0,E=null,R=-1,A=!1,I=!0,M={get run(){return g},best:_=>r.best[_]||0,start(_){b=_;let w=s??(x===0?Et.devSeed:Math.random()*4294967296>>>0);x++,g=ox({rules:Et.rulesVersion,mode:1,seed:w,difficulty:_,sector:0,openingId:0},{base:r.level}),p="",S=0,y=0,I=!1,E=null,R=-1},act(_){g&&vx[_]&&(dh(g,vx[_]),M.feedback())},key(_,w){let N=E2[_];return!N||!g?!1:(N==="duck"&&(g.hold=w?1:0),w&&M.act(N),!0)},release(){g&&hx(g)},feedback(){let _=g.flags;if(!_)return;g.flags=0;let w=N=>{p=N,S=g.tick};_&ch&&w(T2[g.lastPower]),_&hh&&w("PLAID MODE"),_&lh&&w("STUMBLE! SENTRY CLOSING"),_&uh&&w("GLIDER BROKE"),_&fh&&w("CYBER GLIDER"),_&Ip&&w("NEAR MISS"),_&Pp&&w("DARE COMPLETE  +30"),_&Lp&&w("PASSED RIVAL  +20"),_&Dp&&w("LATE SWAP  +8"),_&Np&&w("CRATE BURST"),!A&&(_&Ap&&e("launch"),_&Cp&&e("load"),_&rh&&e("land",2),_&Rp&&e("coin",g.coins),_&(ch|hh|fh)&&e("boost"),_&(lh|uh)&&e("hit",1))},step(){if(E)for(;E.i<E.log.length&&E.log[E.i][0]<=g.tick;)dh(g,E.log[E.i++][1]),M.feedback();else if(R>=0){let _=px(g,R);_&&(dh(g,_),M.feedback())}dx(g),M.feedback(),g.air?(g.fly||g.z/1e4<y)&&(y=g.z/1e4):y=g.z/1e4},get ground(){return y},reason(){let _=Et.hazards[g.cause];return g.caught?"Caught by the Sentry Optimus after two stumbles":_?_.name+": "+_.tip:"Mission aborted"},settle(){if(I||!g||(I=!0,i.has("replay")))return 0;r.best[b]=Math.max(r.best[b]||0,g.score);for(let w=0;w<3;w++){let N=c(w);r.prog[w]=Math.min(N.goal,r.prog[w]+l(g,N.k))}[0,1,2].every(w=>r.prog[w]>=c(w).goal)&&(r.level=Math.min(30,r.level+1),r.set++,r.prog=[0,0,0]);let _=(r.carry||0)+g.coins;return o=Math.floor(_/yx),r.carry=_%yx,a(),o},menu(_,w){if(document.body.classList.toggle("solo",_),document.body.classList.toggle("live",_&&(w==="run"||w==="fall")),(!_||w!=="run")&&(document.body.classList.remove("dust"),document.body.classList.remove("fly")),m.hidden=!_,f.hidden=!_,!_){d.textContent="",u.draw(null,0,0,!1);return}if(w==="run"||w==="fall")return;document.getElementById("spark").style.opacity=0,d.textContent="";let N=w==="pause"&&g;f.textContent=`Flight contracts \xB7 score \xD7${r.level}
`+[0,1,2].map(V=>{let G=c(V),W=Math.min(G.goal,r.prog[V]+(N?l(g,G.k):0));return(W>=G.goal?"\u2713 ":"\u2022 ")+G.text+`  ${W}/${G.goal}`}).join(`
`),w==="menu"&&t("info","Run Optimus through Starbase. Arrows/WASD or swipe. Down in the air drops fast. E, Shift or double-tap: Cyber Glider. One optional dare: clear 10 hazards without a hit."),w==="lost"&&t("info",`${M.reason()}
${Math.floor(g.x/100)} m \xB7 ${g.coins} coins \xB7 ${g.score} pts \xB7 +${o} banked`),w==="pause"&&t("info",`${Math.floor(g.x/100)} m \xB7 ${g.coins} coins \xB7 ${g.score} pts`)},draw(_,w,N,V){if(u.draw(g,_,w,N&&!!g,g?g.y/100:0,g?g.z/1e4:0),!V){document.body.classList.remove("dust"),document.body.classList.remove("fly"),t("hud",""),t("cue",""),d.textContent="";return}t("hud",`${g.score}  \xD7${Ks(g)}  \xB7  ${Math.floor(g.x/100)} m  \xB7  ${g.coins} \u25C9`),t("power","");let G=fx(g);document.body.classList.toggle("dust",!!G),document.body.classList.toggle("fly",!!g.fly),t("cue",G?"":g.tick<3e3?w2[mx(g)]:"");let W=_e=>Math.ceil(_e/120)+"s",B=[];g.chase>0&&B.push("\u26A0 SENTRY "+W(g.chase)),g.fly&&B.push("STARSHIP "+Math.max(1,Math.ceil(Up(g)))+"s"),g.magnet>0&&B.push("MAGNET "+W(g.magnet)),g.amp>0&&B.push("STARLINK \xD72 "+W(g.amp)),g.servo>0&&B.push("DRACO "+W(g.servo)),g.sled>0?B.push("GLIDER "+W(g.sled)):g.sleds&&B.push("GLIDER READY [E]"),B.push(g.drive>0?"PLAID MODE":"PLAID "+g.charge+"/"+wp),g.dareFail||B.push(g.dareDone?"DARE DONE  +30":"DARE  "+g.dareGot+"/"+Ep+" NO HIT"),g.rivalPass||B.push("RIVAL AHEAD");let Q=B.join(`
`);d.textContent!==Q&&(d.textContent=Q);let X=(g.tick-S)/120,ne=document.getElementById("spark");p&&X<1.2?(t("spark",p),ne.style.opacity=Math.min(1,(1.2-X)*3),ne.style.transform="translateX(-50%)",ne.style.whiteSpace="nowrap"):ne.style.opacity=0},hook:{setAuto(_){R=_},stage(_,w=[]){let N=g.course;N.cursor=1e9,N.guides=[],g.ei=g.pi=g.gi=0,N.events=_.map(([V,G,W,B=0],Q)=>{let X=Et.hazards.findIndex(U=>U.id===V),ne=Et.hazards[X],_e=g.x+W;return{id:Q+1,chunk:0,hazard:X,kind:ne.kind,motion:ne.motion,lane:G,src:ne.motion===W1||ne.motion===X1&&Q&&_[Q-1][0]===V?G-1:G,start:_e,end:_e+(B||ne.lengthCm),low:ne.lowCm,high:ne.highCm,base:0,ramp:V==="ramp"?400:0,lock:0,wake:-1,gone:0}}),N.picks=w.map(([V,G,W],B)=>({id:B,at:g.x+W,lane:G,z:90,kind:V,group:0,branch:0,taken:0}))},setLog(_){E={log:_,i:0}},quiet(_){A=_},power(_){g.course.picks.unshift({id:0,at:g.x+20,lane:g.lane,z:g.z/100+90,kind:_,group:0,branch:0,taken:0}),g.pi=0},state:()=>({tick:g.tick,x:g.x,lane:g.lane,z:g.z,coins:g.coins,score:g.score,dead:g.dead,fly:g.fly,flyLeft:Up(g),magnet:g.magnet,chase:g.chase,air:g.air,duck:g.duck,seed:g.key.seed,jumps:g.jumps,moves:g.moves,ducks:g.ducks,near:g.near,dareGot:g.dareGot,dareDone:g.dareDone,rivalPass:g.rivalPass,forkKick:g.forkKick})}};return M}function Sx(n){let e=new Map,t=new Map,i=n.clone();return Tx(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),i}function Tx(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)Tx(n.children[i],e.children[i],t)}var xc=[],qn,Op,_c=0,gc=0,Zs=0,Bp=0,Xo=[],Nr=!1;function Js(){clearTimeout(Op),qn&&(qn.onclose=qn.onmessage=qn.onopen=null,qn.close(),qn=null);for(let n of xc)n.actor.visible=!1;Xo=[],gc=Bp=_c=0,Nr=!1}function A2(){let n=Sx(ht),e={};return n.traverse(t=>{t.isBone&&(e[t.name]=t)}),Ft.add(n),n.visible=!1,{actor:n,joints:e}}function wx(n,e,t,i){Js();let s;try{if(s=new URL(n),!(location.hostname==="127.0.0.1"&&s.hostname==="127.0.0.1"&&s.protocol==="ws:")&&s.protocol!=="wss:"||s.username||s.password||s.hash)throw Error();qn=new WebSocket(s.href)}catch{i("Enter a secure wss:// race address.");return}for(;xc.length<3;)xc.push(A2());function r(){let a=!Nr;Js(),a&&i("Race disconnected. Check the host address.")}function o(){clearTimeout(Op),Op=setTimeout(r,12e3)}o(),e("Connecting\u2026"),qn.onopen=()=>qn.send(JSON.stringify({v:3})),qn.onclose=r,qn.onmessage=a=>{let c;try{if(typeof a.data!="string"||a.data.length>4096||(c=JSON.parse(a.data),c.v!==3||!Number.isInteger(c.id)||c.id<0||c.id>3||!Number.isInteger(c.seed)||c.seed<1||gc&&(gc!==c.seed||Zs!==c.id)||!Number.isFinite(c.wait)||!Array.isArray(c.players)||c.players.length!==4))throw Error();for(let l of c.players)if(l&&(!Number.isFinite(l.x)||l.x<0||l.x>16e3||!Number.isInteger(l.lane)||l.lane<0||l.lane>3||!Number.isFinite(l.z)||l.z<0||l.z>250||!Number.isFinite(l.duck)||l.duck<0||l.duck>1))throw Error();if(!c.players[c.id])throw Error()}catch{r();return}if(o(),Zs=c.id,gc=c.seed,Xo=c.players,c.phase==="wait"&&e(Xo.filter(Boolean).length+" / 4 runners connected"),(c.phase==="countdown"||c.phase==="live")&&(_c||(e("P"+(Zs+1)+"   \xB7   Start in "+Math.ceil(c.wait)),c.wait<=.01&&(_c=performance.now()||1,t(gc)))),Nr&&Xo[Zs].place&&e("P"+(Zs+1)+"   \xB7   Finished "+Xo[Zs].place+" / 4"),c.phase==="done"){let l=!Nr;Js(),l&&i("Race ended")}}}function mh(n,e,t,i,s,r=!1,o=!1){if(!_c||Nr||qn?.readyState!==1)return;let a=performance.now();if(!(!r&&!o&&a-Bp<1e3/15)){if(Bp=a,Nr=r||o,Nr)for(let c of xc)c.actor.visible=!1;qn.send(JSON.stringify({x:Math.min(16e3,n*100),lane:e,z:Math.min(250,Math.max(0,t*100)),duck:i,coins:s,fallen:r,finish:o}))}}function Ex(n,e,t){if(!_c)return"";let i=Xo.filter((r,o)=>o!==Zs),s=1;return xc.forEach(({actor:r,joints:o},a)=>{let c=i[a];if(!c||c.fallen){r.visible=!1;return}let l=c.x*.01,u=l-e;(u>0||c.place)&&s++;let h=Dn(c.lane);if(!(!c.place&&u>-5&&u<36&&(Math.abs(u)>.92||Math.abs(h-t)>.68))){r.visible=!1;return}let d=r.visible?1-Math.exp(-n*17):1;r.visible=!0;let m=rn(l)+.69-.34*c.duck+c.z*.01;r.position.x+=(h-r.position.x)*d,r.position.y+=(m-r.position.y)*d,r.position.z+=(-u-r.position.z)*d,r.rotation.set(0,Math.PI/2,0);let g=l/1.8*Math.PI;o.Chest.rotation.set(.05*Math.sin(g),0,-.13-.51*c.duck),o.Skull.rotation.set(0,0,.36*c.duck);for(let x=0;x<2;x++){let p=2*x-1,S=p*Math.cos(g),b=.6+.14*S+1.25*c.duck;o["Thigh"+x].rotation.set(.1*p,0,.42*S+b*.5),o["Shin"+x].rotation.z=-b,o["Shoe"+x].rotation.z=b*.5-.42*S,o["Upper"+x].rotation.set(-p*.62,0,-.47*S),o["Lower"+x].rotation.z=.57}}),"P"+(Zs+1)+" \xB7 "+s+"/4"}function Ax(n,e=1){let t=.38*(1-Math.exp(-n/23))+.43*Math.log(n)/Math.log(1e6),s=Math.min(1,Math.max(0,t+[-.07,-.03,.01,.04,.11,-.04,.03,.09,.13,.16][(n-1)%10]+(e-1)*.13));return{seed:Math.imul(n,2654435761),level:n,count:6+Math.floor(16*t)+(n%10===0?6:n%4),pressure:s,speed:5.2+3*s}}function kp(n,e,t){let i=n.seed+Math.imul(2654435769,e+1)>>>0,s=()=>(i=Math.imul(i^i>>>16,2146121005),i=Math.imul(i^i>>>15,2221713035),i=(i^i>>>16)>>>0),{pressure:r,level:o,speed:a}=n,c=s()%3-1;(t+c<0||t+c>3)&&(c=-c);let l=t+c,u=s()%4;s()%100<42+Math.floor(44*r)&&(u=t);let h=[u,(u+1+s()%3)%4],f=h.map(()=>{let x=s()%100;return o===1&&e<2?0:x<23*r?2:x<46?1:0});o<=3&&!e&&(h[0]=1,h[1]=3,f[0]=o-1,l=o===3?2:1),o===1&&(e===1||e===2)&&(h[0]=1,h[1]=0,l=e,f[0]=e);for(let x=0;x<2;x++)if(h[x]===l&&l!==t)do h[x]=(h[x]+1)%4;while(h[x]===h[1-x]);for(let x=0;x<2;x++){let p=h[x],S=h[1-x];f[x]===2&&(p===l||p===0&&S===1||p===3&&S===2)&&(f[x]=0)}let d=e%6===2,m=e%6===4;(d||m)&&(h[0]=t,h[1]=(t+2)%4,d?(l===t&&(l+=t<2?1:-1),f[0]=2,f[1]=1):(l=t,f[0]=f[1]=0));let g=a*(2.08-.68*r+(e%6===4?.22:e%6===1?.13:0)+.2*(s()%1e3)/1e3);return{lanes:h,types:f,trail:l,gap:g,convoy:d,surge:m,prize:e%5===3?1+Math.floor(e/5)%2:0}}var C2=Math.PI*2,{sin:gh,cos:R2,exp:Gp,min:Ur,max:Xp}=Math,zp=n=>Xp(0,Ur(1,n)),Rx={start:.32,coin:.48,step:.39,load:.29,launch:.43,land:.73,hit:.88,boost:1.22,clear:1.07,pause:.19},I2=[1,1.125,1.25,1.5,1.6875,2],Lt,js,Ss,Cx=-1,qp=!1,Wp=!1,Vp=new Map,Hp=25839;function Yp(){return Hp=Math.imul(1664525,Hp)+1013904223>>>0,Hp/2147483648-1}function P2(n){let e=Lt.createBuffer(1,Math.ceil(Rx[n]*24e3),24e3),t=e.getChannelData(0);function i(a,c,l,u,h=c,f=.08,d=.001){let m=0,g=Math.floor(a*24e3),x=Ur(t.length,g+Math.ceil(7*u*24e3));for(let p=g;p<x;p++){let S=(p-g)/24e3;m+=C2/24e3*(c+(h-c)*Ur(1,S/f)),t[p]+=l*Ur(1,S/d)*Gp(-S/u)*gh(m)}}function s(a,c,l,u,h=.001){let f=0,d=0,m=Math.floor(a*24e3);for(let g=m;g<t.length;g++){let x=(g-m)/24e3;f+=u*(Yp()-f),d+=.016*(f-d),t[g]+=(f-d)*c*Ur(1,x/h)*Gp(-x/l)}}function r(a,c){s(a,.31*c,.009,.88),i(a,1790,.08*c,.015),i(a+.014,833,.081*c,.02)}function o(a,c,l){i(a,c,.118*l,.111),i(a,2.71*c,.039*l,.055),i(a+.008,1.006*c,.057*l,.098),s(a,.093*l,.009,.7)}switch(n){case"step":case"land":{let a=n==="step"?.52:1;i(0,171,.35*a,.064,63,.055),s(0,.58*a,.043,.41),i(.005,286,.136*a,.073),i(.009,473,.061*a,.12,461,.26),i(.016,716,.041*a,.095),r(.044,.72*a),n==="land"&&(s(.054,.44,.074,.24),i(.062,153,.146,.133,129,.21),i(.053,309,.089,.18),r(.128,.39));break}case"load":i(0,356,.104,.126,187,.19,.019),i(0,697,.046,.11,396,.19,.017),s(0,.25,.11,.24,.03),r(.06,.38);break;case"launch":s(0,.53,.098,.35,.015),i(.002,149,.193,.09,77,.069),i(0,324,.117,.081,924,.138,.013),i(.021,656,.068,.065,1784,.12,.012),i(.035,237,.086,.119),r(.017,.56);break;case"hit":i(0,183,.39,.099,48,.071),s(0,.79,.073,.69),s(.037,.49,.17,.18);for(let a=0;a<4;a++){let c=.017+a*a*.021;i(c,[341,901,532,1308][a],.106/(1+a*.36),.119),r(c,.68/(1+a*.45))}break;case"boost":i(0,132,.274,.21,43,.188),i(.035,261,.168,.22,472,.36,.076),s(0,.48,.15,.7,.027),s(.02,.92,.39,.38,.068);break;case"coin":o(0,988,1);break;case"clear":[440,660,880,1100].forEach((a,c)=>o(c*.117,a,1.01)),i(.215,220,.108,.244,220,.1,.051);break;case"start":r(0,.7),i(.031,396,.084,.071,668,.085);break;case"pause":r(0,.4),i(0,580,.065,.055,311,.05);break}for(let a=0;a<t.length;a++)t[a]*=Ur(1,(t.length-a-1)/320);return e}function L2(){let n=Lt.createBuffer(1,96e3,24e3),e=n.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=Yp();function t(i,s,r){let o=Lt.createGain();o.gain.value=0,o.connect(js);let a,c;if(s==="sine")a=Lt.createOscillator(),a.type=s,a.frequency.value=i,c=a.frequency,a.connect(o);else{a=Lt.createBufferSource(),a.buffer=n,a.loop=!0;let l=Lt.createBiquadFilter();l.type=s,l.Q.value=r,l.frequency.value=i,c=l.frequency,a.connect(l).connect(o)}return a.start(),(l,u=i)=>{let h=Lt.currentTime;o.gain.setTargetAtTime(l,h,.044),c.setTargetAtTime(u,h,.062)}}return{gust:t(243,"lowpass",0),rush:t(757,"bandpass",.83),servo:t(193,"sine"),tooth:t(586,"sine"),jet:t(154,"bandpass",.61),fan:t(1272,"bandpass",.5)}}function Ix(){js&&js.gain.setTargetAtTime(qp?0:.78,Lt.currentTime,.015)}function Kp(n){qp=!!n,Ix()}function qo(){if(!Lt){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;try{Lt=new n({latencyHint:"interactive"})}catch{try{Lt=new n}catch{return}}js=Lt.createGain(),js.gain.value=0;let e=Lt.createDynamicsCompressor();e.threshold.value=-10,e.knee.value=6,e.ratio.value=9,e.attack.value=.003,e.release.value=.117,js.connect(e).connect(Lt.destination),Ss=L2(),Ix()}Lt.state!=="running"&&Lt.resume().catch(()=>{})}function Ot(n,e=0){if(n==="pause"&&(Wp=!0,Ss))for(let s of Object.values(Ss))s(0);if(n==="start"&&(Wp=!1),!Lt||qp||!Object.prototype.hasOwnProperty.call(Rx,n))return;Vp.has(n)||Vp.set(n,P2(n));let t=Lt.createBufferSource();t.buffer=Vp.get(n),t.playbackRate.value=n==="coin"?I2[Xp(0,Math.floor(e)-1)%6]:n==="step"?(e%2?.943:1.025)+Yp()*.019:n==="hit"&&e?.72:1;let i=Lt.createGain();if(i.gain.value=n==="land"&&e?Ur(1.08,.6+.16*Math.abs(e)):1,t.connect(i),n==="step"&&Lt.createStereoPanner){let s=Lt.createStereoPanner();s.pan.value=e%2?-.113:.113,i.connect(s).connect(js)}else i.connect(js);t.start()}function Px(n=0,e=0,t=0,i=0,s=-1){if(!Lt||Lt.state!=="running")return;let r=Lt.currentTime;if(r-Cx<.04)return;Cx=r;let o=zp(n*.122),a=zp(i*.54),c=s<0?0:zp(s*4)*Gp(-Xp(0,s-.93)*.64),l=.89+.14*gh(1.17*r)+.13*R2(.57*r),u=o*(1-.76*e)*(1-.85*a),h=182+35*o+91*t+15*gh(15*r),f=Wp||document.hidden?0:1;Ss.gust(f*l*(.121+.082*o+.33*a),225+157*a),Ss.rush(f*(.019+.13*a+.051*e),680+290*a),Ss.servo(f*u*(.008+.004*gh(21*r)),h),Ss.tooth(f*u*.003,h*3.066),Ss.jet(f*c*.73,165+53*c),Ss.fan(f*c*.255,981+600*c)}var{min:D2,max:Lx,exp:xh,sin:yc,cos:N2,PI:Dx,sqrt:U2}=Math,{smoothstep:vc}=kt,Mc=new P,_h=new P,Jp=new vt,ji=new vt,Ux=new vt,Mi=new P,Nx=new P,Zp=new sn,Fx={},Fr=0,Yo=1,jp=-18.8,$p=0,Qp=0,$i;function F2(){let n=new Tt;Ft.add(n);let e=new ut(new Hn(19,19),new dn({side:Zt,transparent:!0,depthWrite:!1,uniforms:{clock:{value:0}},vertexShader:"varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;
  uniform float clock;
  void main(){
   float r=length(p),q=length(vec2(p.x,p.y*4.8));
   float a=atan(p.y,p.x),b=atan(p.y*4.8,p.x);
   float disc=smoothstep(.28,.35,q)*(1.-smoothstep(.31,.88,q));
   float bands=sin(159.*q+sin(b*6.-clock*3.)*3.)*.24+.77;
   float ring=.008/(abs(r-.229)+.003);
   float arc=smoothstep(.226,.248,r)*(1.-smoothstep(.244,.34,r))*(.62+.27*sin(184.*r+sin(6.*a+2.*clock)));
   float light=disc*bands*(1.6-p.x)+ring+arc*(1.+.5*cos(a-clock));
   vec3 col=vec3(1.,.42,.12)*light+vec3(1.,.78,.51)*pow(max(0.,light),3.);
   float shadow=smoothstep(.219,.23,r);
   gl_FragColor=vec4(col*shadow,max(1.-smoothstep(.24,.47,r),smoothstep(.02,.21,light)));
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`}));n.add(e);let t=new Tt,i=new Ra(new Kt(1,1,1));for(let s=0;s<18;s++){let r=new xr(i,new ks({color:s%3===0?16765066:8508159,transparent:!0,opacity:.74}));t.add(r)}return n.add(t),{node:n,disc:e,lattice:t}}function Ox(){$i&&($i.node.visible=!1)}function Bx(n,e,t,i){Fr=n,Yo=e<2?-1:1,$p=t,Mc.copy(ht.position),Ux.copy(ht.quaternion),_h.copy(Ge.position),Jp.copy(Ge.quaternion),jp=k1(Mc.x+Yo*1.44,i+$p*1.48),Qp=U2(2*(Mc.y-jp-.25)/3.71);for(let[s,r]of Object.entries(Ht))Fx[s]=r.quaternion.clone();Fr&&($i??=F2(),$i.node.visible=!0,$i.disc.visible=Fr===1,$i.lattice.visible=Fr===2)}function kx(n,e){let t=Fr?n*.63:D2(n,Qp),i=Fr?0:Lx(0,n-Qp),s=vc(n,0,.82),r=1-xh(-i*8),o=i>0?.34*xh(-i*4.8)*Math.abs(yc(13*i)):0,a=$p*1.67*(1-xh(-t*.61));ht.position.copy(Mc),ht.position.y+=-1.855*t*t+o,ht.position.x+=Yo*(1.53*(1-xh(-t))+.18*r),ht.position.z-=a+.21*r,ji.setFromEuler(Zp.set(-1.21*t,Yo*.45*t,Yo*.92*t,"YXZ")),ht.quaternion.copy(Ux).multiply(ji),ji.setFromEuler(Zp.set(0,Dx/2+Yo*.6,Dx/2,"YXZ")),ht.quaternion.slerp(ji,r);for(let c=0;c<2;c++){let u=function(h,f,d,m){let g=h+c;ji.setFromEuler(Zp.set(f,d,m)),Ht[g].quaternion.slerpQuaternions(Fx[g],ji,s)},l=c*2-1;u("Upper",-l*(1.19+.76*yc(t*3.3+l))*(1-.43*r),l*.12,.63+.61*yc(l+t*4)),u("Lower",0,0,.69+.31*N2(t*5+l)),u("Thigh",-.13*l,0,.54+.41*yc(4*t+l)),u("Shin",0,0,-1.04-.54*yc(4*t+l))}if(e===1)Mi.set(.24,.43,0).applyQuaternion(ht.quaternion).add(ht.position),Mi.y=Lx(Mi.y,jp+.14),Nx.set(1,-.37,0).applyQuaternion(ht.quaternion).add(Mi),Ge.position.copy(Mi),Ge.up.set(0,1,0).applyQuaternion(ht.quaternion),Ge.lookAt(Nx),Ge.up.set(0,1,0),ji.copy(Ge.quaternion),Ge.quaternion.slerpQuaternions(Jp,ji,vc(n,0,.38)),Ge.position.lerpVectors(_h,Mi,vc(n,0,.28));else{let c=vc(n,0,.94);Mi.copy(_h).sub(Mc).add(ht.position),Mi.y+=.34*s,Ge.position.lerpVectors(_h,Mi,c),Ge.lookAt(ht.position),ji.copy(Ge.quaternion),Ge.quaternion.slerpQuaternions(Jp,ji,c)}if(Fr){let c=vc(n,0,5);Ge.getWorldDirection(Mi),$i.node.position.copy(e===1?Ge.position:ht.position).addScaledVector(Mi,13-12.6*c),$i.node.quaternion.copy(Ge.quaternion),$i.disc.material.uniforms.clock.value=n,$i.lattice.children.forEach((l,u)=>{let h=.36*1.32**((u+5*n)%18);l.scale.setScalar(h),l.rotation.set(.27*n+u*.072,n*.39,.66*n+u*.12)})}return i>0}var be=n=>document.getElementById(n),{sin:Ai,cos:Ec,exp:O2,max:Ri,min:Is,abs:Ti,PI:Qs,floor:wn}=Math,{damp:wi,clamp:Ko,smoothstep:on}=kt,Rt=(n,e)=>{let t=be(n);t.textContent!==e&&(t.textContent=e)},B2=["Pearl White","Ultra Red","Deep Blue","Cyber Gold","Stealth Black"],wh=[0,15,45,90,150],Hx=["Starbase Mars","Giga Noctis","Caloris Array"],k2=["Performance","Balanced","Cinema"],Mt="menu",Ze=0,An=1,Zo=1,Ac=0,li=0,_t=0,Kn=1,ci=Dn(1),Un=0,Vr=!1,En=0,Ii=0,Jo=0,ui=1/0,un,bc,Eh,Ah,i0=0,ws=0,Or=0,Ci=0,Qi=10,As=0,Sc=0,Gx="",Ch=0,ai=null,Si=0,Cs=0,Yn=0,Tc=0,wc=!1,es=0,o0=!1,s0=!0,Gt=0,a0=!1,c0="",l0=-1,kr=0,Br=0,Ts=0,oi=0,ri=0,Ei=0,zt=0,Wx=.72,yn=0,Rs=-1,Mh=!1,bh=0,_n=0,bi=0,Cc=!0,$s=-1;function Xx(){$s<0&&($s=0,Ot("launch"))}var r0=new URLSearchParams(location.search).get("solo"),ft=r0==="1"||G1&&r0!=="0"?bx({scene:Ft,cue:Ot,show:Rt}):null,zx=n=>Ko(3+(n-6)*.055,3,3.9),Vt=()=>!!ft&&Ze===1,Sh=0,Rh=!1,Je={wallet:0,owned:1,finish:0,difficulty:1,sound:!0,quality:1,region:0,falls:0,hole:10+wn(21*Math.random())};try{An=Zo=Ko(parseInt(localStorage.hwStage)||1,1,1e6),Ac=+localStorage.hwBest||0,Object.assign(Je,JSON.parse(localStorage.hwRunner||"{}"))}catch{}function Rc(){try{localStorage.hwStage=Zo,localStorage.hwBest=Ac,localStorage.hwRunner=JSON.stringify(Je)}catch{}}function Ph(){if(!s0){if(s0=!0,Vt()){let n=ft.settle();n&&(Je.wallet+=n,Rc());return}Je.wallet+=li,Ze===1&&(Ac=Ri(Ac,wn(_t))),Rc()}}var u0=()=>Ze===2?0:Ze?Je.region:wn((An-1)/5)%3;function jo(){be("campaign").classList.toggle("active",!Ze),be("endless").classList.toggle("active",Ze===1);let n=u0();hp(n),Rt("tag","TESLA \xD7 SPACEX  /  "+Hx[n].toUpperCase()),be("race").classList.toggle("active",Ze===2),Rt("shop","Garage \xB7 "+Je.wallet),be("spark").style.left=Ii===1?"81%":"50%",Rt("view",["Optimus cam","Trackside","Chase"][Ii]),a0&&Rt("go",Mt==="pause"?"Resume":Ze===2?"New race":Vt()?"Launch endless  \xB7  Best "+ft.best(Je.difficulty):Ze?"Launch endless  \xB7  Best "+Ac+" m":"Launch mission "+An)}function Pi(n){Mt=n;let e=["run","fall","extract"].includes(n);if(be("menu").hidden=e,be("keys").hidden=n!=="run"||!new URLSearchParams(location.search).has("buttons"),be("pause").hidden=n!=="run",Rt("pause",Ze===2?"Exit":"\u2161"),be("pause").setAttribute("aria-label",Ze===2?"Leave race":"Pause"),be("modes").hidden=be("shop").hidden=n==="pause",be("home").hidden=n!=="pause",be("view").hidden=n==="fall"||n==="extract",Rt("cue",""),ai=null,!e){Rt("title",n==="win"&&Ze===2?"FINISH":n==="pause"?"HOLD":n==="lost"?"ABORTED":n==="win"?"LIFTOFF":"HIGHWIRE");let t=wn(_t)+" m  \xB7  "+li+" coins  \xB7  "+Tc+" pts";n==="lost"&&(t=c0+"   /   "+li+" coins"),n==="win"&&Ze!==2&&(t=1+ +(li>=un.count)+ +(li>=un.count*2&&!o0)+" of 3 medals   /   "+t),Rt("info",n==="menu"?"Run Optimus to Starship. Chain 12 coins for Plaid Mode. Swipe to dodge, jump or duck. Crossing the finish starts a short lap into Starship.":t),jo()}ft&&(ft.release(),ft.menu(Ze===1,n),N1(Ze===1&&(e||n==="pause")))}function Lh(){$u(Gt);let n=Je.owned&1<<Gt,e=wh[Gt]-Je.wallet;be("paint").style.background=["#ded8ca","#d24724","#3475ab","#d5aa67","#41454a"][Gt],Rt("coat",B2[Gt]),Rt("coins",Je.wallet+" coins"),Rt("buy",Gt===Je.finish?"Equipped":n?"Equip":e>0?"Need "+e+" more":"Buy \xB7 "+wh[Gt]),be("buy").disabled=Gt===Je.finish||!n&&e>0}be("shop").onclick=()=>{qo(),Gt=Je.finish,be("menu").hidden=!0,be("workshop").hidden=!1,Lh()};be("close").onclick=()=>{be("menu").hidden=!1,be("workshop").hidden=!0,$u(Je.finish),jo()};be("next").onclick=()=>{Gt=(Gt+1)%5,Lh(),Ot("step",Gt)};be("prev").onclick=()=>{Gt=(Gt+4)%5,Lh(),Ot("step",Gt)};be("buy").onclick=()=>{if(!(Je.owned&1<<Gt)){if(Je.wallet<wh[Gt])return;Je.wallet-=wh[Gt],Je.owned|=1<<Gt}Je.finish=Gt,Rc(),Lh(),Ot("coin",Gt)};function Hr(){let n=Mt==="pause";Rt("quality",k2[Je.quality]),Rt("sound",Je.sound?"Sound on":"Sound off"),Rt("diff",["Chill","Standard","Ludicrous"][Je.difficulty]),Rt("region",Hx[u0()]),be("region").disabled=Ze!==1||n,be("diff").disabled=n,be("backstage").hidden=be("forwardstage").hidden=!Ze!==1||n,be("backstage").disabled=An<=1,be("forwardstage").disabled=An>=Zo,Rt("backstage","\u2212   Mission "+An),Rt("forwardstage","Next mission   +"),jo(),Rc()}be("settings").onclick=()=>{be("menu").hidden=!0,be("options").hidden=!1,Hr()};be("done").onclick=()=>{be("menu").hidden=!1,be("options").hidden=!0};be("quality").onclick=()=>{Je.quality=(Je.quality+1)%3,op(Je.quality),Hr()};be("sound").onclick=()=>{qo(),Je.sound=!Je.sound,Kp(!Je.sound),Mt!=="pause"&&Ot("start"),Hr()};be("diff").onclick=()=>{Je.difficulty=(Je.difficulty+1)%3,Hr()};be("region").onclick=()=>{Je.region=(Je.region+1)%3,Hr()};be("backstage").onclick=()=>{An=Ri(1,An-1),Hr()};be("forwardstage").onclick=()=>{An=Is(Zo,An+1),Hr()};function qx(n){if(Vt()){n.active=!1,n.g.visible=!1;return}if(n.active=Ze===2?bc<156:Eh<un.count,!n.active)return;let e=kp(un,Eh++,Ah);Object.assign(n,e),Ah=n.trail,n.at=bc,bc+=n.gap,n.done=!1,n.models.forEach((i,s)=>i.forEach((r,o)=>{r.visible=o===n.types[s],r.position.set(Dn(n.lanes[s]),rn(n.at),0)})),n.deck.visible=n.convoy,n.pulse.visible=n.surge,(n.convoy||n.surge)&&(n.models[0][n.types[0]].visible=!1),n.surge&&(n.models[1][n.types[1]].visible=!1);let t=n.types[n.lanes.indexOf(n.trail)];n.specials.forEach(i=>i.visible=!1),n.tokens=n.items.map((i,s)=>{let r=1.98-.89*s,o=s===1?n.prize:0,a=o?n.specials[o-1]:i;return i.visible=!1,a.visible=!0,a.scale.setScalar(1),a.position.set(Dn(n.trail),rn(n.at-r)+(t===0?.72+.35*s:t===1?.76-.09*s:.78),r),{c:a,prize:o,base:a.position.clone(),time:-1}})}function Yx(n){let e=Je.difficulty,t=.04+.135*e;return t+(.78+.11*e-t)*(1-O2(-n/57))}function Kx(){Js(),qo(),be("menu").hidden=!0,be("lobby").hidden=!1,be("join").disabled=be("address").disabled=!1,Rt("status","Enter the address from your race host.")}be("race").onclick=Kx;be("cancel").onclick=()=>{Js(),be("lobby").hidden=!0,Ze=0,Pi("menu")};be("join").onclick=()=>{qo(),be("join").disabled=be("address").disabled=!0,wx(be("address").value.trim(),n=>Rt(be("lobby").hidden?"info":"status",n),n=>{be("lobby").hidden=!0,Ze=2,Ih(n)},n=>{Mt==="run"?(c0=n,Th(!1)):Rt("status",n),be("join").disabled=be("address").disabled=!1})};function Ih(n){if(qo(),Ot("start"),Mt==="pause"){Pi("run");return}let e=Yx(0);if(un=Ze===2?{speed:5.6,level:999,pressure:.64,count:1/0,seed:n}:Ze?{speed:5.35+3*e,level:999,pressure:e,count:1/0,seed:Math.random()*1e9|0}:Ax(An,Je.difficulty),Vt()&&(ft.start(Je.difficulty),be("go").blur(),un.speed=ft.run.speed/100,Es=0),Cs=un.speed,bc=un.speed*2.55,ui=Ze===2?160:1/0,Kn=Ah=1,ci=Dn(1),Wx=.72,Eh=_t=li=En=Jo=As=Sc=Ci=yn=Ei=zt=Ch=0,Si=kr=Br=Ts=oi=ri=Or=Yn=Tc=es=0,Vr=wc=o0=s0=Mh=!1,Qi=10,ws=.2,Rs=l0=-1,Cc=!0,$s=-1,ko.forEach(qx),!Ze){ui=bc+10.8;let t=Ah;for(let i=Eh;i<un.count;i++){let s=kp(un,i,t);ui+=s.gap,t=s.trail}}hp(u0()),Pi("run")}function Th(n){n&&Ze===2?(mh(_t,Kn,Ic(),En,li,!1,!0),Ot("clear")):n&&(An=Is(1e6,An+1),Zo=Ri(Zo,An),Ot("clear")),Ph(),Vt()||Rc(),Ox(),Pi(n?"win":"lost")}function e0(n){if(c0=n,Jo=0,Pi("fall"),Ot("hit"),Ze===2&&mh(_t,Kn,Ic(),En,li,!0,!1),Vt())bh=0;else{Je.falls++;let e=Je.falls>=Je.hole;bh=Je.falls%100===0?2:e?1:0,e&&(Je.hole=Je.falls+10+wn(Math.random()*21))}Ph(),Bx(bh,Kn,Vt()?6:un.speed,_t)}function zr(n){if(Mt!=="run"||!n)return;if(Vt()){ft.act(n);return}if(n==="duck"){Vr=!0;return}if(oi)return;if(zt){zt-Ei<.21&&(Sc=.23,Gx=n);return}let e=n==="jump"?0:n==="left"?-1:1;if(!(Kn+e<0||Kn+e>3)){if(Ze===0&&!e&&ui-_t<=7){Xx();return}i0=ci,ri=e,Kn+=e,oi=.1,Or+=.34,Ot("load")}}for(let n of["left","right","jump","duck"])be(n).onpointerdown=e=>{e.target.setPointerCapture(e.pointerId),zr(n)},be(n).onlostpointercapture=()=>{n==="duck"&&(Vr=!1)};be("view").onclick=()=>{Ii=(Ii+1)%3,Cc=!0,jo()};be("go").onclick=()=>Ze===2?Kx():Ih();be("pause").onclick=()=>{if(Ze===2){Js(),Ph(),Ze=0,Pi("menu");return}Vr=!1,Ot("pause"),Pi("pause")};be("home").onclick=()=>{Ph(),Pi("menu")};document.onvisibilitychange=()=>{document.hidden&&Ze!==2&&Mt==="run"&&be("pause").onclick()};for(let n of[0,1])be(n?"endless":"campaign").onclick=()=>{Js(),Ze=n,Pi("menu")};document.addEventListener("pointerdown",n=>{Mt==="run"&&!n.target.closest("button")&&(ai={x:n.clientX,y:n.clientY,id:n.pointerId,used:!1,t:n.timeStamp})});document.addEventListener("pointermove",n=>{if(!ai||ai.id!==n.pointerId||ai.used)return;let e=n.clientX-ai.x,t=n.clientY-ai.y;if(!(Ri(Ti(e),Ti(t))<25)){if(ai.used=!0,Sh=0,Vt()){zr(Ti(e)>Ti(t)?e>0?"right":"left":t<0?"jump":"duck");return}Ti(e)>Ti(t)?zr(e>0?"right":"left"):t<0?zr("jump"):Ch=As+(zt?.59:1.43)}});document.addEventListener("pointerup",n=>{ai&&!ai.used&&Vt()&&Mt==="run"&&(n.timeStamp-Sh<300?(zr("sled"),Sh=0):Sh=n.timeStamp),ai=null});document.addEventListener("pointercancel",()=>ai=null);window.onkeydown=n=>{if(Vt()){if(n.code==="Escape"||n.code==="KeyP"){n.repeat||(Mt==="run"?be("pause").onclick():Mt==="pause"&&Ih());return}if(Mt==="run"){n.code==="KeyV"&&!n.repeat&&be("view").onclick(),!n.repeat&&ft.key(n.code,!0)&&n.preventDefault(),["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&n.preventDefault();return}(n.code==="Enter"||n.code==="Space")&&!n.repeat&&a0&&!be("menu").hidden&&(n.preventDefault(),Ih());return}n.repeat||zr({ArrowLeft:"left",ArrowRight:"right",ArrowDown:"duck",Space:"jump"}[n.code])};window.onkeyup=n=>{if(Vt()){ft.key(n.code,!1);return}n.code==="ArrowDown"&&(Vr=!1)};var Ic=()=>Vt()&&ft.run?ft.run.z/1e4:zt?(ri?5.75:4.28)*Ei*(zt-Ei):0,Zx=()=>on(Qi,0,.095)*(1-on(Qi,.095,.335));function Jx(n){if(Mt==="pause")return;if(Un+=n,Mt==="extract"){Rs<1.58&&Rs+n>=1.58&&Ot("boost"),Rs+=n,Rs>=5&&Th(!0);return}if(Mt==="fall"){Jo+=n,Jo>=(Vt()?2.2:bh?5:4.15)&&Th(!1);return}if(Mt!=="run")return;if(As+=n,Vt()){ft.step();let i=ft.run,s=zt;Cs=un.speed=i.speed/100,_t=i.x/100,Kn=i.lane,ci=i.y/100,li=i.coins,Tc=i.score,Qi+=n,i.air?(zt=1,Ei=i.fly?.5:Ko(.5-i.vz/1600,.12,.88)):(zt=Ei=0,s&&(Qi=0));let r=Ko(((i.lane-1.5)*176-i.y)/120,-1,1);r?ri=Math.sign(r):i.air||(ri=0),Ts=wi(Ts,r,18,n),Ci=wi(Ci,.04*Ai(yn*Qs)+.3*Ts,14,n),En=wi(En,i.duck>0?1:0,28,n),ws=0,Br=wi(Br,i.air&&i.vz>0?.6:0,12,n);let o=wn(yn);yn+=n*zx(Cs),o!==wn(yn)&&!i.air&&!i.sled&&Qi>.12&&Ot("step",wn(yn)),i.dead&&e0(ft.reason());return}Ze===1&&(un.pressure=Yx(As),un.speed=5.35+3*un.pressure),Si=Ri(0,Si-n),Cs=(Ze===2?5.6+.08*Is(12,Yn):un.speed)*(1+.19*on(Si,0,.32)*on(3-Si,0,.32)),_t+=n*Cs,Qi+=n,Sc-=n,es=Ri(0,es-n);let e=wn(yn);if(yn+=n*zx(Cs),e!==wn(yn)&&!zt&&!oi&&Qi>.12&&Ot("step",wn(yn)),oi>0){oi=Ri(0,oi-n);let i=1-oi/.1;kr=on(i,0,.55)*(1-on(i,.55,1)),Br=on(i,.48,1),Ts=ri*on(i,0,.82),oi||(zt=ri?.5:.96,Or-=.8,Ot("launch"))}else if(zt){Ei+=n*((Vr||Ch>As)&&!ri&&Ei>zt*.5?2.25:1);let i=Is(1,Ei/zt);Br=1-on(i,.12,.74),Ts=ri*(1-1.27*on(i,.12,.91)),ci=i0+(Dn(Kn)-i0)*i,i>=1&&(Qi=Ei=zt=0,Or+=ri?1.49:2.12,Ot("land",un.speed),Sc>0&&(Sc=0,zr(Gx)))}else Ts=-ri*.27*(1-on(Qi,0,.33));En=wi(En,(Vr||Ch>As)&&!zt&&!oi?1:0,16,n);let t=.215+.08*kr+.05*Zx()+.018*Ec(2*Qs*yn);if(Or+=((zt?-ws:t-ws)*205-Or*11)*n,ws+=Or*n,Ci=wi(Ci,.039*Ai(yn*Qs)+.061*Ec(_t*.65)+.28*Ts,14,n),Ze===2&&_t>=160){_t=160,Th(!0);return}if(!Ze&&ui-_t<=7&&Xx(),$s>=0&&($s+=n,$s>=1.25)){Rs=0,Ot("launch"),Pi("extract");return}if(_t>=ui&&$s<0){e0("Starship left without you. Jump at the launch signal");return}for(let i of ko){if(!i.active)continue;let s=_t-i.at;if(s>6.2){qx(i);continue}if(!(i.done||s<-2.4)){for(let r of i.tokens){let{base:o,c:a,prize:c}=r;if(!(r.time>=0||!a.visible||s+o.z<-.31)){if(s+o.z>.31){Yn=0,a.visible=!1;continue}(Ti(ci-o.x)>=.66||o.y<rn(_t)-ws+Ic()-.18)&&!(es>0&&!c)||(r.time=l0=As,c===1?es=8:c===2?wc=!0:(li++,Yn++,Yn%12===0&&(Si=3,es=Ri(3,es),Ot("launch")),Tc+=(Si?20:10)*Is(5,1+wn(Yn/6))),Rt("spark",c===1?"MAGNET":c===2?"HEAT SHIELD":"+"+(Si?20:10)*Is(5,1+wn(Yn/6))),Ot("coin",c?12:Yn))}}if(s>.43){i.done=!0,Tc+=50;continue}if(!(Ti(s)>.38))for(let r=0;r<2;r++){let o=i.types[r],a=i.models[r][o];if(!(i.surge?r||!i.pulse.visible:i.convoy&&r===0?!i.deck.visible||Ti(ci-Dn(i.lanes[r]))>.63:!a.visible||Ti(ci-Dn(i.lanes[r]))>.63)&&(o===2||(o===1?En<.78||zt:Ic()-ws+rn(_t)-rn(i.at)<=.47))){if(wc){wc=!1,o0=!0,Yn=0,a.visible=!1,i.surge&&(i.pulse.visible=!1),i.convoy&&r===0&&(i.deck.visible=!1),Ot("hit");continue}e0(i.surge?"Jump the Megapack surge":i.convoy&&r===0?"Dodge the Cybertruck":["Jump the battery pack","Duck under the Supercharger","Switch past the Falcon 9"][o]);return}}}}}function z2(n,e,t){if(Vt()){ko.forEach(o=>o.g.visible=!1),be("meter").style.transform="scaleX(0)",ft.draw(Un,$x,!n,e);return}let i="",s=1.36;for(let o of ko){if(o.g.visible=!n&&!!o.active&&o.at-_t<40&&Rs<0,!o.g.visible)continue;let a=o.g.position.z=_t-o.at;o.convoy&&o.deck.position.set(Dn(o.lanes[0]),rn(o.at),-2.3*on(-a,2.1,12.6)),o.surge&&(o.pulse.position.y=rn(o.at)+.06*Ai(Un*11));for(let{c:u,prize:h,base:f,time:d}of o.tokens){if(!u.visible)continue;let m=d<0?0:(As-d)/.32;if(m>=1){u.visible=!1;continue}let g=es>0&&!h?1-on(-a-f.z,.3,1.48):0,x=Ri(g,on(m,0,1)),p=Ai(Qs*m);u.position.set(f.x+(ci-f.x)*x+.29*p*Ec(f.z*3),f.y+(rn(_t)+t+1.02-.34*En-f.y)*x+.39*p+.023*Ai(Un*2.7+f.z),f.z-(a+f.z)*x),u.rotation.set(m*3,.79*Ai(Un*2.6+f.z)+m*6.72,.06*Ec(Un*2.1));let S=Ii===1?on(-a-u.position.z,.32,1.24):1;u.scale.setScalar(S*(1+.22*p)*(1-on(m,.32,1)))}let c=o.lanes.indexOf(Kn),l=-a/Cs;if(!o.done&&e&&!zt&&!oi&&l<s){if(o.surge&&o.pulse.visible){s=l,i=l<.78?"JUMP NOW":"SURGE AHEAD";continue}if(c===0&&o.convoy&&o.deck.visible){s=l,i=o.trail>Kn?"DODGE RIGHT":"DODGE LEFT";continue}}c<0||o.done||!e||zt||oi||!o.models[c][o.types[c]].visible||l<s&&(s=l,i=o.types[c]===2?"SWITCH WIRE":o.types[c]===1?"HOLD DUCK":l<.78?"JUMP NOW":"GET READY")}!Ze&&ui-_t<14.5&&(i=$s>=0||ui-_t<=7?"VICTORY LAP":"STARSHIP AHEAD"),Rt("cue",e?i:"");let r=(As-l0)/.42;be("spark").style.opacity=e&&r<1?1-r:0,r<1&&(be("spark").style.transform="translate(-50%,"+-r*52+"px) scale("+(1+.38*Ai(r*Qs))+")"),Rt("power",e?[Si?"PLAID \xD72":Yn?"PLAID "+Yn%12+"/12":"",wc?"HEAT SHIELD":"",es>0?"MAGNET "+es.toFixed(1)+"s":"",Yn>=6?"\xD7"+Is(5,1+wn(Yn/6)):""].filter(Boolean).join("    "):""),be("meter").style.transform="scaleX("+(Ze===1||!e||!Number.isFinite(ui)?0:Is(1,_t/ui))+")",Rt("hud",e?(Ze===2?jx:Ze?"\u221E":"M"+An)+"   \xB7   "+wn(_t)+" m   \xB7   "+li+" \u25C9":"")}function V2(n,e,t,i,s,r,o){let a=Ge.aspect>1,c=rn(s)-(t?.14:ws);if(Ge.fov=e?a?95:106:t?44:Ii===2?a?49:54:(a?58:64)+6*on(Si,0,.32)*on(3-Si,0,.32),Ge.updateProjectionMatrix(),(Cc||t)&&(_n=i,bi=c,Cc=!1),_n=wi(_n,i,e?32:8.5,n),bi=wi(bi,c,e?20:8,n),Vt()&&!t&&!e&&Ii===0){let l=ft.ground,u=r-l,h=!!ft.run?.fly;n>0&&(Es=wi(Es,l,6,n)),Ge.fov=(a?60:74)+Ko((Cs-11)*.6,0,6)+(h?6:0),Ge.updateProjectionMatrix(),h?(Ge.position.set(_n+3.4,Es+2.4,a?8.4:9.6),Ge.lookAt(_n,Es+.2,-2.4)):(Ge.position.set(_n*.8,Ri(3.6,Es+3.5)+.3*u,a?5.2:6.6),Ge.lookAt(_n*.7,Es+.6+.3*u,-6)),Ge.rotateZ(.02*Ci);return}if(t)Ge.position.set(i+.92+.44*Ai(Un*.41),c+1.24,a?3.32:4.2),Ge.lookAt(i-(a?1.17:0),c+(a?.94:.39),0);else if(e){let l=Ai(yn*Qs-.41);Ge.position.set(_n+.04*l+.2*Ci,bi+1.33+r-.52*En-.14*o-.21*kr+.026*Ec(yn*2*Qs)-.02*Br,-.225-.25*En-.117*kr),Ge.lookAt(i+Ci*.53+.07*l,bi+.14+r*.58+(Vt()?ft.ground*.42:0)-.2*En-.08*kr,-3.83),Ge.rotateZ(Ci*.69+.014*l+.024*o)}else if(Ii===2){let l=Vt()&&ft.run?.fly,u=Vt()?ft.ground*(l?1:.7):0;l?(Ge.position.set(_n+5.6,bi+2.2+u,a?7.2:8.4),Ge.lookAt(_n,bi+.4+u,-1.6)):(Ge.position.set(_n+4.43,bi+1.51+.26*r+u,a?2.08:3.4),Ge.lookAt(_n,bi+.83+.37*r+u,-.68))}else{let l=Vt()&&ft.run?ft.run.forkKick/48:0;Ge.position.set(_n*.84-.31,bi+2.52+.27*r-.07*o,a?3.73:4.37),Ge.lookAt(_n*.73,bi+.67+.25*r,-2.09),Ge.rotateZ(.036*Ci+.08*l),l&&(Ge.position.y+=.18*l)}}var jx="",Es=0,$x=0,Vx=performance.now(),yh=0,t0=1,vh=0,n0=0;function Qx(n){requestAnimationFrame(Qx);let e=Is(.1,Ri(0,(n-Vx)/1e3));if(Vx=n,yh+=e,Rh){yh=0;return}for(;yh>=1/120;)Jx(1/120),yh-=1/120;e_(e)}function e_(n){let e=Mt==="run",t=["menu","lost","win"].includes(Mt),i=Ii===1&&!t,s=t?-Un*.81:_t,r=t?Dn(2):ci,o=t?0:Ic(),a=t?0:Zx(),c=zt?Ai(Qs*Ei/zt):0,l=t?.14:ws;if(Ze===2&&e&&(mh(_t,Kn,o,En,li),jx=Ex(n,_t,ci)),$x=n,z2(t,e,o),Mt==="fall"?kx(Jo,Ii)&&!Mh&&(Mh=!0,Ot("hit",1)):Mt!=="extract"&&(B1({x:r,travel:s,down:t?0:En,h:o,lift:t?0:c,lean:t?.055*Ai(Un*1.8):Ci,clock:Un,load:l,menu:t,impact:a,compress:t?0:kr,drive:t?0:Br,tilt:t?0:Ts,direction:ri,stride:t?.56:Wx,phase:t?Ti(s)/.56:yn}),ht.visible=!(Vt()&&ft.run?.fly),V2(n,i,t,r,s,o,a)),U1(Ze!==0||t||Mt==="fall"||ui-_t>110),c1({remaining:Ze!==0||t||Mt==="fall"?1/0:ui-_t,elapsed:Rs,clock:Un,body:i,camera:Ge,lane:Kn,x:ci}),F1(s,r,l,Un),Px(e?Cs:0,t?0:c,En,Mt==="fall"&&!Mh?Jo:0,Mt==="extract"?Rs-1.58:-1),S1(Un,i,n),n>0&&e&&!Rh&&(vh+=n,n0++,vh>2.5)){let u=n0/vh,h=Ko(t0+(u<42?-.14:u>56?.05:0),.62,1);h!==t0&&uc(t0=h),n0=vh=0}}ft&&new URLSearchParams(location.search).has("replay")&&(window.soloTest={...ft.hook,hold(){Rh=!0},resume(){Rh=!1},advance(n){ft.hook.quiet(!0);for(let e=0;e<n;e++)Jx(1/120),e%8===0&&Mt==="run"&&(_n=wi(_n,ci,8.5,8/120),Es=wi(Es,ft.ground,6,8/120));ft.hook.quiet(!1),e_(1/60)},view(n){Ii=n,Cc=!0,jo()},phase:()=>Mt,robotVisible:()=>ht.visible,gait:()=>({steps:yn,t:Un,feet:[0,1].map(n=>Ht["Shoe"+n].getWorldPosition(new P).toArray())})});O1().then(()=>{$u(Je.finish),Kp(!Je.sound),op(Je.quality),be("go").disabled=be("race").disabled=be("shop").disabled=be("settings").disabled=!1,a0=!0,jo(),ft&&r0==="1"&&(Ze=1,Pi("menu")),requestAnimationFrame(Qx)}).catch(n=>{console.error(n),Rt("go","Load failed \xB7 Reload Safari")});if("serviceWorker"in navigator){let n=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener("controllerchange",()=>{n&&Mt==="menu"&&!be("menu").hidden&&location.reload()}),navigator.serviceWorker.register("sw.js").catch(()=>{})}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
