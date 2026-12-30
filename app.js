(()=>{var M0=0,Hh=1,b0=2;var ga=1,S0=2,vi=3,ei=0,nn=1,Qt=2,Yi=0,Us=1,xa=2,Gh=3,Wh=4,T0=5,ls=100,w0=101,E0=102,A0=103,C0=104,R0=200,I0=201,P0=202,L0=203,Rc=204,Ic=205,D0=206,N0=207,U0=208,F0=209,O0=210,B0=211,k0=212,z0=213,V0=214,el=0,tl=1,nl=2,Fs=3,il=4,sl=5,rl=6,ol=7,al=0,H0=1,G0=2,Ki=0,W0=1,X0=2,q0=3,cl=4,Y0=5,K0=6,Z0=7,Ah="attached",J0="detached",Xh=300,Zs=301,Js=302,Zr=303,ll=304,_a=306,di=1e3,hi=1001,Pr=1002,qt=1003,ul=1004;var js=1005;var en=1006,Jr=1007;var ti=1008;var ni=1009,qh=1010,Yh=1011,jr=1012,hl=1013,ps=1014,zn=1015,ms=1016,fl=1017,dl=1018,$r=1020,Kh=35902,Zh=35899,Jh=1021,jh=1022,gn=1023,Lr=1026,Qr=1027,pl=1028,ml=1029,$h=1030,gl=1031;var xl=1033,ya=33776,va=33777,Ma=33778,ba=33779,_l=35840,yl=35841,vl=35842,Ml=35843,bl=36196,Sl=37492,Tl=37496,wl=37808,El=37809,Al=37810,Cl=37811,Rl=37812,Il=37813,Pl=37814,Ll=37815,Dl=37816,Nl=37817,Ul=37818,Fl=37819,Ol=37820,Bl=37821,kl=36492,zl=36494,Vl=36495,Hl=36283,Gl=36284,Wl=36285,Xl=36286;var Os=2300,Bs=2301,Cc=2302,Ch=2400,Rh=2401,Ih=2402,j0=2500;var Qh=0,Sa=1,eo=2,$0=3200,Q0=3201;var ql=0,em=1,Zi="",Ct="srgb",tn="srgb-linear",Uo="linear",xt="srgb";var Ds=7680;var Ph=519,tm=512,nm=513,im=514,ef=515,sm=516,rm=517,om=518,am=519,Pc=35044,tf=35048;var nf="300 es",Qn=2e3,Fo=2001;var Vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Up=1234567,Rr=Math.PI/180,ks=180/Math.PI;function kn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]).toLowerCase()}function Qe(n,e,t){return Math.max(e,Math.min(t,n))}function sf(n,e){return(n%e+e)%e}function Px(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Lx(n,e,t){return n!==e?(t-n)/(e-n):0}function Lo(n,e,t){return(1-t)*n+t*e}function Dx(n,e,t,i){return Lo(n,e,1-Math.exp(-t*i))}function Nx(n,e=1){return e-Math.abs(sf(n,e*2)-e)}function Ux(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Fx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Ox(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Bx(n,e){return n+Math.random()*(e-n)}function kx(n){return n*(.5-Math.random())}function zx(n){n!==void 0&&(Up=n);let e=Up+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vx(n){return n*Rr}function Hx(n){return n*ks}function Gx(n){return(n&n-1)===0&&n!==0}function Wx(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Xx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function qx(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),m=o((i-e)/2);switch(s){case"XYX":n.set(a*u,c*h,c*f,a*l);break;case"YZY":n.set(c*f,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*f,a*u,a*l);break;case"XZX":n.set(a*u,c*m,c*d,a*l);break;case"YXY":n.set(c*d,a*u,c*m,a*l);break;case"ZYZ":n.set(c*m,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $n(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function gt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Tt={DEG2RAD:Rr,RAD2DEG:ks,generateUUID:kn,clamp:Qe,euclideanModulo:sf,mapLinear:Px,inverseLerp:Lx,lerp:Lo,damp:Dx,pingpong:Nx,smoothstep:Ux,smootherstep:Fx,randInt:Ox,randFloat:Bx,randFloatSpread:kx,seededRandom:zx,degToRad:Vx,radToDeg:Hx,isPowerOfTwo:Gx,ceilPowerOfTwo:Wx,floorPowerOfTwo:Xx,setQuaternionFromProperEuler:qx,normalize:gt,denormalize:$n},me=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],d=r[o+1],m=r[o+2],g=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=g;return}if(h!==g||c!==f||l!==d||u!==m){let x=1-a,p=c*f+l*d+u*m+h*g,T=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let I=Math.sqrt(b),A=Math.atan2(I,p*T);x=Math.sin(x*A)/I,a=Math.sin(a*A)/I}let _=a*T;if(c=c*x+f*_,l=l*x+d*_,u=u*x+m*_,h=h*x+g*_,x===1-a){let I=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=I,l*=I,u*=I,h*=I}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+u*h+c*d-l*f,e[t+1]=c*m+u*f+l*h-a*d,e[t+2]=l*m+u*d+a*f-c*h,e[t+3]=u*m-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),h=a(r/2),f=c(i/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"YZX":this._x=f*u*h+l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h-f*d*m;break;case"XZY":this._x=f*u*h-l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ju.copy(this).projectOnVector(e),this.sub(Ju)}reflect(e){return this.sub(Ju.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ju=new P,Fp=new vt,je=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],d=i[5],m=i[8],g=s[0],x=s[3],p=s[6],T=s[1],b=s[4],_=s[7],I=s[2],A=s[5],w=s[8];return r[0]=o*g+a*T+c*I,r[3]=o*x+a*b+c*A,r[6]=o*p+a*_+c*w,r[1]=l*g+u*T+h*I,r[4]=l*x+u*b+h*A,r[7]=l*p+u*_+h*w,r[2]=f*g+d*T+m*I,r[5]=f*x+d*b+m*A,r[8]=f*p+d*_+m*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,m=t*h+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=h*g,e[1]=(s*l-u*i)*g,e[2]=(a*i-s*o)*g,e[3]=f*g,e[4]=(u*t-s*c)*g,e[5]=(s*r-a*t)*g,e[6]=d*g,e[7]=(i*c-l*t)*g,e[8]=(o*t-i*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ju.makeScale(e,t)),this}rotate(e){return this.premultiply(ju.makeRotation(-e)),this}translate(e,t){return this.premultiply(ju.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ju=new je;function rf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Dr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function cm(){let n=Dr("canvas");return n.style.display="block",n}var Op={};function Nr(n){n in Op||(Op[n]=!0,console.warn(n))}function lm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Bp=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kp=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yx(){let n={enabled:!0,workingColorSpace:tn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xt&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xt&&(s.r=Ir(s.r),s.g=Ir(s.g),s.b=Ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zi?Uo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Nr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Nr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[tn]:{primaries:e,whitePoint:i,transfer:Uo,toXYZ:Bp,fromXYZ:kp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:i,transfer:xt,toXYZ:Bp,fromXYZ:kp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),n}var st=Yx();function zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ir(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var mr,Lc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{mr===void 0&&(mr=Dr("canvas")),mr.width=e.width,mr.height=e.height;let s=mr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=mr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Dr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(zi(t[i]/255)*255):t[i]=zi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Kx=0,Ur=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kx++}),this.uuid=kn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($u(s[o].image)):r.push($u(s[o]))}else r=$u(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function $u(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Lc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zx=0,Qu=new P,Vt=class n extends Vi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=hi,s=hi,r=en,o=ti,a=gn,c=ni,l=n.DEFAULT_ANISOTROPY,u=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zx++}),this.uuid=kn(),this.name="",this.source=new Ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Qu).x}get height(){return this.source.getSize(Qu).y}get depth(){return this.source.getSize(Qu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case di:e.x=e.x-Math.floor(e.x);break;case hi:e.x=e.x<0?0:1;break;case Pr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case di:e.y=e.y-Math.floor(e.y);break;case hi:e.y=e.y<0?0:1;break;case Pr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=Xh;Vt.DEFAULT_ANISOTROPY=1;var ut=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],m=c[9],g=c[2],x=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+g)<.1&&Math.abs(m+x)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,_=(d+1)/2,I=(p+1)/2,A=(u+f)/4,w=(h+g)/4,R=(m+x)/4;return b>_&&b>I?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=A/i,r=w/i):_>I?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=A/s,r=R/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=w/r,s=R/r),this.set(i,s,r,t),this}let T=Math.sqrt((x-m)*(x-m)+(h-g)*(h-g)+(f-u)*(f-u));return Math.abs(T)<.001&&(T=1),this.x=(x-m)/T,this.y=(h-g)/T,this.z=(f-u)/T,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Dc=class extends Vi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new Vt(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ur(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pi=class extends Dc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Oo=class extends Vt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nc=class extends Vt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=qt,this.minFilter=qt,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Zn):Zn.fromBufferAttribute(r,o),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$a.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$a.copy(i.boundingBox)),$a.applyMatrix4(e.matrixWorld),this.union($a)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(So),Qa.subVectors(this.max,So),gr.subVectors(e.a,So),xr.subVectors(e.b,So),_r.subVectors(e.c,So),is.subVectors(xr,gr),ss.subVectors(_r,xr),Rs.subVectors(gr,_r);let t=[0,-is.z,is.y,0,-ss.z,ss.y,0,-Rs.z,Rs.y,is.z,0,-is.x,ss.z,0,-ss.x,Rs.z,0,-Rs.x,-is.y,is.x,0,-ss.y,ss.x,0,-Rs.y,Rs.x,0];return!eh(t,gr,xr,_r,Qa)||(t=[1,0,0,0,1,0,0,0,1],!eh(t,gr,xr,_r,Qa))?!1:(ec.crossVectors(is,ss),t=[ec.x,ec.y,ec.z],eh(t,gr,xr,_r,Qa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Li=[new P,new P,new P,new P,new P,new P,new P,new P],Zn=new P,$a=new Rn,gr=new P,xr=new P,_r=new P,is=new P,ss=new P,Rs=new P,So=new P,Qa=new P,ec=new P,Is=new P;function eh(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Is.fromArray(n,r);let a=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),c=e.dot(Is),l=t.dot(Is),u=i.dot(Is);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Jx=new Rn,To=new P,th=new P,Mn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Jx.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;To.subVectors(e,this.center);let t=To.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(To,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(th.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(To.copy(e.center).add(th)),this.expandByPoint(To.copy(e.center).sub(th))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Di=new P,nh=new P,tc=new P,rs=new P,ih=new P,nc=new P,sh=new P,zs=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Di.copy(this.origin).addScaledVector(this.direction,t),Di.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){nh.copy(e).add(t).multiplyScalar(.5),tc.copy(t).sub(e).normalize(),rs.copy(this.origin).sub(nh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(tc),a=rs.dot(this.direction),c=-rs.dot(tc),l=rs.lengthSq(),u=Math.abs(1-o*o),h,f,d,m;if(u>0)if(h=o*c-a,f=o*a-c,m=r*u,h>=0)if(f>=-m)if(f<=m){let g=1/u;h*=g,f*=g,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=m?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(nh).addScaledVector(tc,f),d}intersectSphere(e,t){Di.subVectors(e.center,this.origin);let i=Di.dot(this.direction),s=Di.dot(Di)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Di)!==null}intersectTriangle(e,t,i,s,r){ih.subVectors(t,e),nc.subVectors(i,e),sh.crossVectors(ih,nc);let o=this.direction.dot(sh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;rs.subVectors(this.origin,e);let c=a*this.direction.dot(nc.crossVectors(rs,nc));if(c<0)return null;let l=a*this.direction.dot(ih.cross(rs));if(l<0||c+l>o)return null;let u=-a*rs.dot(sh);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ke=class n{constructor(e,t,i,s,r,o,a,c,l,u,h,f,d,m,g,x){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,h,f,d,m,g,x)}set(e,t,i,s,r,o,a,c,l,u,h,f,d,m,g,x){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=g,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/yr.setFromMatrixColumn(e,0).length(),r=1/yr.setFromMatrixColumn(e,1).length(),o=1/yr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,m=a*u,g=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+m*l,t[5]=f-g*l,t[9]=-a*c,t[2]=g-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,m=l*u,g=l*h;t[0]=f+g*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=g+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,m=l*u,g=l*h;t[0]=f-g*a,t[4]=-o*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=g-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,m=a*u,g=a*h;t[0]=c*u,t[4]=m*l-d,t[8]=f*l+g,t[1]=c*h,t[5]=g*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,m=a*c,g=a*l;t[0]=c*u,t[4]=g-f*h,t[8]=m*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+m,t[10]=f-g*h}else if(e.order==="XZY"){let f=o*c,d=o*l,m=a*c,g=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+g,t[5]=o*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*u,t[10]=g*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jx,e,$x)}lookAt(e,t,i){let s=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),os.crossVectors(i,An),os.lengthSq()===0&&(Math.abs(i.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),os.crossVectors(i,An)),os.normalize(),ic.crossVectors(An,os),s[0]=os.x,s[4]=ic.x,s[8]=An.x,s[1]=os.y,s[5]=ic.y,s[9]=An.y,s[2]=os.z,s[6]=ic.z,s[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],d=i[13],m=i[2],g=i[6],x=i[10],p=i[14],T=i[3],b=i[7],_=i[11],I=i[15],A=s[0],w=s[4],R=s[8],M=s[12],v=s[1],L=s[5],F=s[9],D=s[13],O=s[2],G=s[6],W=s[10],se=s[14],K=s[3],le=s[7],ue=s[11],ve=s[15];return r[0]=o*A+a*v+c*O+l*K,r[4]=o*w+a*L+c*G+l*le,r[8]=o*R+a*F+c*W+l*ue,r[12]=o*M+a*D+c*se+l*ve,r[1]=u*A+h*v+f*O+d*K,r[5]=u*w+h*L+f*G+d*le,r[9]=u*R+h*F+f*W+d*ue,r[13]=u*M+h*D+f*se+d*ve,r[2]=m*A+g*v+x*O+p*K,r[6]=m*w+g*L+x*G+p*le,r[10]=m*R+g*F+x*W+p*ue,r[14]=m*M+g*D+x*se+p*ve,r[3]=T*A+b*v+_*O+I*K,r[7]=T*w+b*L+_*G+I*le,r[11]=T*R+b*F+_*W+I*ue,r[15]=T*M+b*D+_*se+I*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],g=e[7],x=e[11],p=e[15];return m*(+r*c*h-s*l*h-r*a*f+i*l*f+s*a*d-i*c*d)+g*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+x*(+t*l*h-t*a*d-r*o*h+i*o*d+r*a*u-i*l*u)+p*(-s*a*u-t*c*h+t*a*f+s*o*h-i*o*f+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],g=e[13],x=e[14],p=e[15],T=h*x*l-g*f*l+g*c*d-a*x*d-h*c*p+a*f*p,b=m*f*l-u*x*l-m*c*d+o*x*d+u*c*p-o*f*p,_=u*g*l-m*h*l+m*a*d-o*g*d-u*a*p+o*h*p,I=m*h*c-u*g*c-m*a*f+o*g*f+u*a*x-o*h*x,A=t*T+i*b+s*_+r*I;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/A;return e[0]=T*w,e[1]=(g*f*r-h*x*r-g*s*d+i*x*d+h*s*p-i*f*p)*w,e[2]=(a*x*r-g*c*r+g*s*l-i*x*l-a*s*p+i*c*p)*w,e[3]=(h*c*r-a*f*r-h*s*l+i*f*l+a*s*d-i*c*d)*w,e[4]=b*w,e[5]=(u*x*r-m*f*r+m*s*d-t*x*d-u*s*p+t*f*p)*w,e[6]=(m*c*r-o*x*r-m*s*l+t*x*l+o*s*p-t*c*p)*w,e[7]=(o*f*r-u*c*r+u*s*l-t*f*l-o*s*d+t*c*d)*w,e[8]=_*w,e[9]=(m*h*r-u*g*r-m*i*d+t*g*d+u*i*p-t*h*p)*w,e[10]=(o*g*r-m*a*r+m*i*l-t*g*l-o*i*p+t*a*p)*w,e[11]=(u*a*r-o*h*r-u*i*l+t*h*l+o*i*d-t*a*d)*w,e[12]=I*w,e[13]=(u*g*s-m*h*s+m*i*f-t*g*f-u*i*x+t*h*x)*w,e[14]=(m*a*s-o*g*s-m*i*c+t*g*c+o*i*x-t*a*x)*w,e[15]=(o*h*s-u*a*s+u*i*c-t*h*c-o*i*f+t*a*f)*w,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,m=r*h,g=o*u,x=o*h,p=a*h,T=c*l,b=c*u,_=c*h,I=i.x,A=i.y,w=i.z;return s[0]=(1-(g+p))*I,s[1]=(d+_)*I,s[2]=(m-b)*I,s[3]=0,s[4]=(d-_)*A,s[5]=(1-(f+p))*A,s[6]=(x+T)*A,s[7]=0,s[8]=(m+b)*w,s[9]=(x-T)*w,s[10]=(1-(f+g))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=yr.set(s[0],s[1],s[2]).length(),o=yr.set(s[4],s[5],s[6]).length(),a=yr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Jn.copy(this);let l=1/r,u=1/o,h=1/a;return Jn.elements[0]*=l,Jn.elements[1]*=l,Jn.elements[2]*=l,Jn.elements[4]*=u,Jn.elements[5]*=u,Jn.elements[6]*=u,Jn.elements[8]*=h,Jn.elements[9]*=h,Jn.elements[10]*=h,t.setFromRotationMatrix(Jn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Qn,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),m,g;if(c)m=r/(o-r),g=o*r/(o-r);else if(a===Qn)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Fo)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Qn,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),m,g;if(c)m=1/(o-r),g=o/(o-r);else if(a===Qn)m=-2/(o-r),g=-(o+r)/(o-r);else if(a===Fo)m=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},yr=new P,Jn=new Ke,jx=new P(0,0,0),$x=new P(1,1,1),os=new P,ic=new P,An=new P,zp=new Ke,Vp=new vt,$t=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return zp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vp.setFromEuler(this),this.setFromQuaternion(Vp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$t.DEFAULT_ORDER="XYZ";var Bo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Qx=0,Hp=new P,vr=new vt,Ni=new Ke,sc=new P,wo=new P,e_=new P,t_=new vt,Gp=new P(1,0,0),Wp=new P(0,1,0),Xp=new P(0,0,1),qp={type:"added"},n_={type:"removed"},Mr={type:"childadded",child:null},rh={type:"childremoved",child:null},St=class n extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qx++}),this.uuid=kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new P,t=new $t,i=new vt,s=new P(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ke},normalMatrix:{value:new je}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.multiply(vr),this}rotateOnWorldAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.premultiply(vr),this}rotateX(e){return this.rotateOnAxis(Gp,e)}rotateY(e){return this.rotateOnAxis(Wp,e)}rotateZ(e){return this.rotateOnAxis(Xp,e)}translateOnAxis(e,t){return Hp.copy(e).applyQuaternion(this.quaternion),this.position.add(Hp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gp,e)}translateY(e){return this.translateOnAxis(Wp,e)}translateZ(e){return this.translateOnAxis(Xp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?sc.copy(e):sc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(wo,sc,this.up):Ni.lookAt(sc,wo,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),vr.setFromRotationMatrix(Ni),this.quaternion.premultiply(vr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(qp),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(n_),rh.child=e,this.dispatchEvent(rh),rh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(qp),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,e,e_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,t_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};St.DEFAULT_UP=new P(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jn=new P,Ui=new P,oh=new P,Fi=new P,br=new P,Sr=new P,Yp=new P,ah=new P,ch=new P,lh=new P,uh=new ut,hh=new ut,fh=new ut,Bi=class n{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),jn.subVectors(e,t),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){jn.subVectors(s,t),Ui.subVectors(i,t),oh.subVectors(e,t);let o=jn.dot(jn),a=jn.dot(Ui),c=jn.dot(oh),l=Ui.dot(Ui),u=Ui.dot(oh),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,m=(o*u-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Fi.x),c.addScaledVector(o,Fi.y),c.addScaledVector(a,Fi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return uh.setScalar(0),hh.setScalar(0),fh.setScalar(0),uh.fromBufferAttribute(e,t),hh.fromBufferAttribute(e,i),fh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(uh,r.x),o.addScaledVector(hh,r.y),o.addScaledVector(fh,r.z),o}static isFrontFacing(e,t,i,s){return jn.subVectors(i,t),Ui.subVectors(e,t),jn.cross(Ui).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jn.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),jn.cross(Ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;br.subVectors(s,i),Sr.subVectors(r,i),ah.subVectors(e,i);let c=br.dot(ah),l=Sr.dot(ah);if(c<=0&&l<=0)return t.copy(i);ch.subVectors(e,s);let u=br.dot(ch),h=Sr.dot(ch);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(br,o);lh.subVectors(e,r);let d=br.dot(lh),m=Sr.dot(lh);if(m>=0&&d<=m)return t.copy(r);let g=d*l-c*m;if(g<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(i).addScaledVector(Sr,a);let x=u*m-d*h;if(x<=0&&h-u>=0&&d-m>=0)return Yp.subVectors(r,s),a=(h-u)/(h-u+(d-m)),t.copy(s).addScaledVector(Yp,a);let p=1/(x+g+f);return o=g*p,a=f*p,t.copy(i).addScaledVector(br,o).addScaledVector(Sr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},um={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},rc={h:0,s:0,l:0};function dh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Oe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=st.workingColorSpace){if(e=sf(e,1),t=Qe(t,0,1),i=Qe(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=dh(o,r,e+1/3),this.g=dh(o,r,e),this.b=dh(o,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=Ct){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let i=um[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zi(e.r),this.g=zi(e.g),this.b=zi(e.b),this}copyLinearToSRGB(e){return this.r=Ir(e.r),this.g=Ir(e.g),this.b=Ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return st.workingToColorSpace(on.copy(this),e),Math.round(Qe(on.r*255,0,255))*65536+Math.round(Qe(on.g*255,0,255))*256+Math.round(Qe(on.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(on.copy(this),t);let i=on.r,s=on.g,r=on.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=Ct){st.workingToColorSpace(on.copy(this),e);let t=on.r,i=on.g,s=on.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(as),this.setHSL(as.h+e,as.s+t,as.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(as),e.getHSL(rc);let i=Lo(as.h,rc.h,t),s=Lo(as.s,rc.s,t),r=Lo(as.l,rc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Oe;Oe.NAMES=um;var i_=0,mn=class extends Vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:i_++}),this.uuid=kn(),this.name="",this.type="Material",this.blending=Us,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rc,this.blendDst=Ic,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ph,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ds,this.stencilZFail=Ds,this.stencilZPass=Ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(i.blending=this.blending),this.side!==ei&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Rc&&(i.blendSrc=this.blendSrc),this.blendDst!==Ic&&(i.blendDst=this.blendDst),this.blendEquation!==ls&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Fs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ph&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ds&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ds&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ds&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ht=class extends mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.combine=al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ki=s_();function s_(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function r_(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=Qe(n,-65504,65504),ki.floatView[0]=n;let e=ki.uint32View[0],t=e>>23&511;return ki.baseTable[t]+((e&8388607)>>ki.shiftTable[t])}function o_(n){let e=n>>10;return ki.uint32View[0]=ki.mantissaTable[ki.offsetTable[e]+(n&1023)]+ki.exponentTable[e],ki.floatView[0]}var ko=class{static toHalfFloat(e){return r_(e)}static fromHalfFloat(e){return o_(e)}},kt=new P,oc=new me,a_=0,at=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:a_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Pc,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)oc.fromBufferAttribute(this,t),oc.applyMatrix3(e),this.setXY(t,oc.x,oc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=$n(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=gt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$n(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$n(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$n(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$n(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array),s=gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array),s=gt(s,this.array),r=gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Pc&&(e.usage=this.usage),e}};var zo=class extends at{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Vo=class extends at{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var pt=class extends at{constructor(e,t,i){super(new Float32Array(e),t,i)}},c_=0,Bn=new Ke,ph=new St,Tr=new P,Cn=new Rn,Eo=new Rn,jt=new P,Rt=class n extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:c_++}),this.uuid=kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rf(e)?Vo:zo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,i){return Bn.makeTranslation(e,t,i),this.applyMatrix4(Bn),this}scale(e,t,i){return Bn.makeScale(e,t,i),this.applyMatrix4(Bn),this}lookAt(e){return ph.lookAt(e),ph.updateMatrix(),this.applyMatrix4(ph.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let i=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Eo.setFromBufferAttribute(a),this.morphTargetsRelative?(jt.addVectors(Cn.min,Eo.min),Cn.expandByPoint(jt),jt.addVectors(Cn.max,Eo.max),Cn.expandByPoint(jt)):(Cn.expandByPoint(Eo.min),Cn.expandByPoint(Eo.max))}Cn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)jt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)jt.fromBufferAttribute(a,l),c&&(Tr.fromBufferAttribute(e,l),jt.add(Tr)),s=Math.max(s,i.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new at(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new P,c[R]=new P;let l=new P,u=new P,h=new P,f=new me,d=new me,m=new me,g=new P,x=new P;function p(R,M,v){l.fromBufferAttribute(i,R),u.fromBufferAttribute(i,M),h.fromBufferAttribute(i,v),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,M),m.fromBufferAttribute(r,v),u.sub(l),h.sub(l),d.sub(f),m.sub(f);let L=1/(d.x*m.y-m.x*d.y);isFinite(L)&&(g.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(L),x.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(L),a[R].add(g),a[M].add(g),a[v].add(g),c[R].add(x),c[M].add(x),c[v].add(x))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let R=0,M=T.length;R<M;++R){let v=T[R],L=v.start,F=v.count;for(let D=L,O=L+F;D<O;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let b=new P,_=new P,I=new P,A=new P;function w(R){I.fromBufferAttribute(s,R),A.copy(I);let M=a[R];b.copy(M),b.sub(I.multiplyScalar(I.dot(M))).normalize(),_.crossVectors(A,M);let L=_.dot(c[R])<0?-1:1;o.setXYZW(R,b.x,b.y,b.z,L)}for(let R=0,M=T.length;R<M;++R){let v=T[R],L=v.start,F=v.count;for(let D=L,O=L+F;D<O;D+=3)w(e.getX(D+0)),w(e.getX(D+1)),w(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new at(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new P,r=new P,o=new P,a=new P,c=new P,l=new P,u=new P,h=new P;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),g=e.getX(f+1),x=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,x),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),a.add(u),c.add(u),l.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(x,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,m=0;for(let g=0,x=c.length;g<x;g++){a.isInterleavedBufferAttribute?d=c[g]*a.data.stride+a.offset:d=c[g]*u;for(let p=0;p<u;p++)f[m++]=l[d++]}return new at(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kp=new Ke,Ps=new zs,ac=new Mn,Zp=new P,cc=new P,lc=new P,uc=new P,mh=new P,hc=new P,Jp=new P,fc=new P,ht=class extends St{constructor(e=new Rt,t=new Ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){hc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(mh.fromBufferAttribute(h,e),o?hc.addScaledVector(mh,u):hc.addScaledVector(mh.sub(t),u))}t.add(hc)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ac.copy(i.boundingSphere),ac.applyMatrix4(r),Ps.copy(e.ray).recast(e.near),!(ac.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(ac,Zp)===null||Ps.origin.distanceToSquared(Zp)>(e.far-e.near)**2))&&(Kp.copy(r).invert(),Ps.copy(e.ray).applyMatrix4(Kp),!(i.boundingBox!==null&&Ps.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ps)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,g=f.length;m<g;m++){let x=f[m],p=o[x.materialIndex],T=Math.max(x.start,d.start),b=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let _=T,I=b;_<I;_+=3){let A=a.getX(_),w=a.getX(_+1),R=a.getX(_+2);s=dc(this,p,e,i,l,u,h,A,w,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){let T=a.getX(x),b=a.getX(x+1),_=a.getX(x+2);s=dc(this,o,e,i,l,u,h,T,b,_),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,g=f.length;m<g;m++){let x=f[m],p=o[x.materialIndex],T=Math.max(x.start,d.start),b=Math.min(c.count,Math.min(x.start+x.count,d.start+d.count));for(let _=T,I=b;_<I;_+=3){let A=_,w=_+1,R=_+2;s=dc(this,p,e,i,l,u,h,A,w,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){let T=x,b=x+1,_=x+2;s=dc(this,o,e,i,l,u,h,T,b,_),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function l_(n,e,t,i,s,r,o,a){let c;if(e.side===nn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===ei,a),c===null)return null;fc.copy(a),fc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(fc);return l<t.near||l>t.far?null:{distance:l,point:fc.clone(),object:n}}function dc(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,cc),n.getVertexPosition(c,lc),n.getVertexPosition(l,uc);let u=l_(n,e,t,i,cc,lc,uc,Jp);if(u){let h=new P;Bi.getBarycoord(Jp,cc,lc,uc,h),s&&(u.uv=Bi.getInterpolatedAttribute(s,a,c,l,h,new me)),r&&(u.uv1=Bi.getInterpolatedAttribute(r,a,c,l,h,new me)),o&&(u.normal=Bi.getInterpolatedAttribute(o,a,c,l,h,new P),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new P,materialIndex:0};Bi.getNormal(cc,lc,uc,f.normal),u.face=f,u.barycoord=h}return u}var Gt=class n extends Rt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,s,o,2),m("x","z","y",1,-1,e,i,-t,s,o,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(h,2));function m(g,x,p,T,b,_,I,A,w,R,M){let v=_/w,L=I/R,F=_/2,D=I/2,O=A/2,G=w+1,W=R+1,se=0,K=0,le=new P;for(let ue=0;ue<W;ue++){let ve=ue*L-D;for(let Ne=0;Ne<G;Ne++){let Ge=Ne*v-F;le[g]=Ge*T,le[x]=ve*b,le[p]=O,l.push(le.x,le.y,le.z),le[g]=0,le[x]=0,le[p]=A>0?1:-1,u.push(le.x,le.y,le.z),h.push(Ne/w),h.push(1-ue/R),se+=1}}for(let ue=0;ue<R;ue++)for(let ve=0;ve<w;ve++){let Ne=f+ve+G*ue,Ge=f+ve+G*(ue+1),nt=f+(ve+1)+G*(ue+1),X=f+(ve+1)+G*ue;c.push(Ne,Ge,X),c.push(Ge,nt,X),K+=6}a.addGroup(d,K,M),d+=K,f+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function $s(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function cn(n){let e={};for(let t=0;t<n.length;t++){let i=$s(n[t]);for(let s in i)e[s]=i[s]}return e}function u_(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function of(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var hm={clone:$s,merge:cn},h_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,f_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends mn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=h_,this.fragmentShader=f_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$s(e.uniforms),this.uniformsGroups=u_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ho=class extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},cs=new P,jp=new me,$p=new me,zt=class extends Ho{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ks*2*Math.atan(Math.tan(Rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cs.x,cs.y).multiplyScalar(-e/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cs.x,cs.y).multiplyScalar(-e/cs.z)}getViewSize(e,t){return this.getViewBounds(e,jp,$p),t.subVectors($p,jp)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},wr=-90,Er=1,Uc=class extends St{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zt(wr,Er,e,t);s.layers=this.layers,this.add(s);let r=new zt(wr,Er,e,t);r.layers=this.layers,this.add(r);let o=new zt(wr,Er,e,t);o.layers=this.layers,this.add(o);let a=new zt(wr,Er,e,t);a.layers=this.layers,this.add(a);let c=new zt(wr,Er,e,t);c.layers=this.layers,this.add(c);let l=new zt(wr,Er,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Fo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Go=class extends Vt{constructor(e=[],t=Zs,i,s,r,o,a,c,l,u){super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fc=class extends pi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Go(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gt(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:$s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:nn,blending:Yi});r.uniforms.tEquirect.value=t;let o=new ht(s,r),a=t.minFilter;return t.minFilter===ti&&(t.minFilter=en),new Uc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},At=class extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}},d_={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let g of e.hand.values()){let x=t.getJointPose(g,i),p=this._getHandJoint(l,g);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(d_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new At;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Wo=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Oe(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Or=class extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $t,this.environmentIntensity=1,this.environmentRotation=new $t,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Br=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Pc,this.updateRanges=[],this.version=0,this.uuid=kn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},pn=new P,kr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=$n(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=gt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=$n(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=$n(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=$n(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=$n(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array),s=gt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),i=gt(i,this.array),s=gt(s,this.array),r=gt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new at(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Qp=new P,e0=new ut,t0=new ut,p_=new P,n0=new Ke,pc=new P,gh=new Mn,i0=new Ke,xh=new zs,Xo=class extends ht{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ah,this.bindMatrix=new Ke,this.bindMatrixInverse=new Ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Rn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,pc),this.boundingBox.expandByPoint(pc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Mn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,pc),this.boundingSphere.expandByPoint(pc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gh.copy(this.boundingSphere),gh.applyMatrix4(s),e.ray.intersectsSphere(gh)!==!1&&(i0.copy(s).invert(),xh.copy(e.ray).applyMatrix4(i0),!(this.boundingBox!==null&&xh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,xh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ut,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ah?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===J0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;e0.fromBufferAttribute(s.attributes.skinIndex,e),t0.fromBufferAttribute(s.attributes.skinWeight,e),Qp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=t0.getComponent(r);if(o!==0){let a=e0.getComponent(r);n0.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(p_.copy(Qp).applyMatrix4(n0),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},zr=class extends St{constructor(){super(),this.isBone=!0,this.type="Bone"}},Vs=class extends Vt{constructor(e=null,t=1,i=1,s,r,o,a,c,l=qt,u=qt,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},s0=new Ke,m_=new Ke,qo=class n{constructor(e=[],t=[]){this.uuid=kn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ke;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:m_;s0.multiplyMatrices(a,t[r]),s0.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Vs(t,e,e,gn,zn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new zr),this.bones.push(o),this.boneInverses.push(new Ke().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},us=class extends at{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ar=new Ke,r0=new Ke,mc=[],o0=new Rn,g_=new Ke,Ao=new ht,Co=new Mn,Hs=class extends ht{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new us(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,g_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Rn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ar),o0.copy(e.boundingBox).applyMatrix4(Ar),this.boundingBox.union(o0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ar),Co.copy(e.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(Co)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ao.geometry=this.geometry,Ao.material=this.material,Ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Co.copy(this.boundingSphere),Co.applyMatrix4(i),e.ray.intersectsSphere(Co)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ar),r0.multiplyMatrices(i,Ar),Ao.matrixWorld=r0,Ao.raycast(e,mc);for(let o=0,a=mc.length;o<a;o++){let c=mc[o];c.instanceId=r,c.object=this,t.push(c)}mc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new us(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Vs(new Float32Array(s*this.count),s,this.count,pl,zn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},_h=new P,x_=new P,__=new je,ui=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=_h.subVectors(i,t).cross(x_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(_h),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||__.getNormalMatrix(e),s=this.coplanarPoint(_h).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ls=new Mn,y_=new me(.5,.5),gc=new P,Vr=class{constructor(e=new ui,t=new ui,i=new ui,s=new ui,r=new ui,o=new ui){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Qn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],g=r[9],x=r[10],p=r[11],T=r[12],b=r[13],_=r[14],I=r[15];if(s[0].setComponents(l-o,d-u,p-m,I-T).normalize(),s[1].setComponents(l+o,d+u,p+m,I+T).normalize(),s[2].setComponents(l+a,d+h,p+g,I+b).normalize(),s[3].setComponents(l-a,d-h,p-g,I-b).normalize(),i)s[4].setComponents(c,f,x,_).normalize(),s[5].setComponents(l-c,d-f,p-x,I-_).normalize();else if(s[4].setComponents(l-c,d-f,p-x,I-_).normalize(),t===Qn)s[5].setComponents(l+c,d+f,p+x,I+_).normalize();else if(t===Fo)s[5].setComponents(c,f,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(e){Ls.center.set(0,0,0);let t=y_.distanceTo(e.center);return Ls.radius=.7071067811865476+t,Ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(gc.x=s.normal.x>0?e.max.x:e.min.x,gc.y=s.normal.y>0?e.max.y:e.min.y,gc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(gc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var hs=class extends mn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Oc=new P,Bc=new P,a0=new Ke,Ro=new zs,xc=new Mn,yh=new P,c0=new P,Gs=class extends St{constructor(e=new Rt,t=new hs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Oc.fromBufferAttribute(t,s-1),Bc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Oc.distanceTo(Bc);e.setAttribute("lineDistance",new pt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xc.copy(i.boundingSphere),xc.applyMatrix4(s),xc.radius+=r,e.ray.intersectsSphere(xc)===!1)return;a0.copy(s).invert(),Ro.copy(e.ray).applyMatrix4(a0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let g=d,x=m-1;g<x;g+=l){let p=u.getX(g),T=u.getX(g+1),b=_c(this,e,Ro,c,p,T,g);b&&t.push(b)}if(this.isLineLoop){let g=u.getX(m-1),x=u.getX(d),p=_c(this,e,Ro,c,g,x,m-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let g=d,x=m-1;g<x;g+=l){let p=_c(this,e,Ro,c,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){let g=_c(this,e,Ro,c,m-1,d,m-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function _c(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Oc.fromBufferAttribute(a,s),Bc.fromBufferAttribute(a,r),t.distanceSqToSegment(Oc,Bc,yh,c0)>i)return;yh.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(yh);if(!(l<e.near||l>e.far))return{distance:l,point:c0.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var l0=new P,u0=new P,Ws=class extends Gs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)l0.fromBufferAttribute(t,s),u0.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+l0.distanceTo(u0);e.setAttribute("lineDistance",new pt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Yo=class extends Gs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Hr=class extends mn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},h0=new Ke,Lh=new zs,yc=new Mn,vc=new P,Ko=class extends St{constructor(e=new Rt,t=new Hr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),yc.copy(i.boundingSphere),yc.applyMatrix4(s),yc.radius+=r,e.ray.intersectsSphere(yc)===!1)return;h0.copy(s).invert(),Lh.copy(e.ray).applyMatrix4(h0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,h=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,g=d;m<g;m++){let x=l.getX(m);vc.fromBufferAttribute(h,x),f0(vc,x,c,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=f,g=d;m<g;m++)vc.fromBufferAttribute(h,m),f0(vc,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function f0(n,e,t,i,s,r,o){let a=Lh.distanceSqToPoint(n);if(a<t){let c=new P;Lh.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Zo=class extends Vt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=qt,this.minFilter=qt,this.generateMipmaps=!1,this.needsUpdate=!0}};var Jo=class extends Vt{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},jo=class extends Vt{constructor(e,t,i=ps,s,r,o,a=qt,c=qt,l,u=Lr,h=1){if(u!==Lr&&u!==Qr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},$o=class extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var mi=class n extends Rt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],m=0,g=[],x=i/2,p=0;T(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new pt(h,3)),this.setAttribute("normal",new pt(f,3)),this.setAttribute("uv",new pt(d,2));function T(){let _=new P,I=new P,A=0,w=(t-e)/i;for(let R=0;R<=r;R++){let M=[],v=R/r,L=v*(t-e)+e;for(let F=0;F<=s;F++){let D=F/s,O=D*c+a,G=Math.sin(O),W=Math.cos(O);I.x=L*G,I.y=-v*i+x,I.z=L*W,h.push(I.x,I.y,I.z),_.set(G,w,W).normalize(),f.push(_.x,_.y,_.z),d.push(D,1-v),M.push(m++)}g.push(M)}for(let R=0;R<s;R++)for(let M=0;M<r;M++){let v=g[M][R],L=g[M+1][R],F=g[M+1][R+1],D=g[M][R+1];(e>0||M!==0)&&(u.push(v,L,D),A+=3),(t>0||M!==r-1)&&(u.push(L,F,D),A+=3)}l.addGroup(p,A,0),p+=A}function b(_){let I=m,A=new me,w=new P,R=0,M=_===!0?e:t,v=_===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,x*v,0),f.push(0,v,0),d.push(.5,.5),m++;let L=m;for(let F=0;F<=s;F++){let O=F/s*c+a,G=Math.cos(O),W=Math.sin(O);w.x=M*W,w.y=x*v,w.z=M*G,h.push(w.x,w.y,w.z),f.push(0,v,0),A.x=G*.5+.5,A.y=W*.5*v+.5,d.push(A.x,A.y),m++}for(let F=0;F<s;F++){let D=I+F,O=L+F;_===!0?u.push(O,O+1,D):u.push(O+1,O,D),R+=3}l.addGroup(p,R,_===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Mc=new P,bc=new P,vh=new P,Sc=new Bi,Qo=class extends Rt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Rr*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],u=["a","b","c"],h=new Array(3),f={},d=[];for(let m=0;m<c;m+=3){o?(l[0]=o.getX(m),l[1]=o.getX(m+1),l[2]=o.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:g,b:x,c:p}=Sc;if(g.fromBufferAttribute(a,l[0]),x.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),Sc.getNormal(vh),h[0]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,h[1]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,h[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let T=0;T<3;T++){let b=(T+1)%3,_=h[T],I=h[b],A=Sc[u[T]],w=Sc[u[b]],R=`${_}_${I}`,M=`${I}_${_}`;M in f&&f[M]?(vh.dot(f[M].normal)<=r&&(d.push(A.x,A.y,A.z),d.push(w.x,w.y,w.z)),f[M]=null):R in f||(f[R]={index0:l[T],index1:l[b],normal:vh.clone()})}}for(let m in f)if(f[m]){let{index0:g,index1:x}=f[m];Mc.fromBufferAttribute(a,g),bc.fromBufferAttribute(a,x),d.push(Mc.x,Mc.y,Mc.z),d.push(bc.x,bc.y,bc.z)}this.setAttribute("position",new pt(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],f=i[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new me:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new P,s=[],r=[],o=[],a=new P,c=new Ke;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Qe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Qe(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Gr=class extends In{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new me){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},kc=class extends Gr{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function af(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Tc=new P,Mh=new af,bh=new af,Sh=new af,zc=class extends In{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new P){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Tc.subVectors(s[0],s[1]).add(s[0]),l=Tc);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Tc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Tc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d);g<1e-4&&(g=1),m<1e-4&&(m=g),x<1e-4&&(x=g),Mh.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,m,g,x),bh.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,m,g,x),Sh.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,m,g,x)}else this.curveType==="catmullrom"&&(Mh.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),bh.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Sh.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return i.set(Mh.calc(c),bh.calc(c),Sh.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function d0(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function v_(n,e){let t=1-n;return t*t*e}function M_(n,e){return 2*(1-n)*n*e}function b_(n,e){return n*n*e}function Do(n,e,t,i){return v_(n,e)+M_(n,t)+b_(n,i)}function S_(n,e){let t=1-n;return t*t*t*e}function T_(n,e){let t=1-n;return 3*t*t*n*e}function w_(n,e){return 3*(1-n)*n*n*e}function E_(n,e){return n*n*n*e}function No(n,e,t,i,s){return S_(n,e)+T_(n,t)+w_(n,i)+E_(n,s)}var ea=class extends In{constructor(e=new me,t=new me,i=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new me){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(No(e,s.x,r.x,o.x,a.x),No(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vc=class extends In{constructor(e=new P,t=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new P){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(No(e,s.x,r.x,o.x,a.x),No(e,s.y,r.y,o.y,a.y),No(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ta=class extends In{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hc=class extends In{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},na=class extends In{constructor(e=new me,t=new me,i=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new me){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Do(e,s.x,r.x,o.x),Do(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gc=class extends In{constructor(e=new P,t=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new P){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Do(e,s.x,r.x,o.x),Do(e,s.y,r.y,o.y),Do(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ia=class extends In{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(d0(a,c.x,l.x,u.x,h.x),d0(a,c.y,l.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new me().fromArray(s))}return this}},Dh=Object.freeze({__proto__:null,ArcCurve:kc,CatmullRomCurve3:zc,CubicBezierCurve:ea,CubicBezierCurve3:Vc,EllipseCurve:Gr,LineCurve:ta,LineCurve3:Hc,QuadraticBezierCurve:na,QuadraticBezierCurve3:Gc,SplineCurve:ia}),Wc=class extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Dh[s.type]().fromJSON(s))}return this}},sa=class extends Wc{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ta(this.currentPoint.clone(),new me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new na(this.currentPoint.clone(),new me(e,t),new me(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new ea(this.currentPoint.clone(),new me(e,t),new me(i,s),new me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ia(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let l=new Gr(e,t,i,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Xs=class extends sa{constructor(e){super(e),this.uuid=kn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new sa().fromJSON(s))}return this}};function A_(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=fm(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=L_(n,e,r,t)),n.length>80*t){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=t;f<s;f+=t){let d=n[f],m=n[f+1];d<a&&(a=d),m<c&&(c=m),d>u&&(u=d),m>h&&(h=m)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return ra(r,o,t,a,c,l,0),o}function fm(n,e,t,i,s){let r;if(s===G_(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=p0(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=p0(o/i|0,n[o],n[o+1],r);return r&&Wr(r,r.next)&&(aa(r),r=r.next),r}function qs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Wr(t,t.next)||Ft(t.prev,t,t.next)===0)){if(aa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ra(n,e,t,i,s,r,o){if(!n)return;!o&&r&&O_(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?R_(n,i,s,r):C_(n)){e.push(c.i,n.i,l.i),aa(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=I_(qs(n),e),ra(n,e,t,i,s,r,2)):o===2&&P_(n,e,t,i,s,r):ra(qs(n),e,t,i,s,r,1);break}}}function C_(n){let e=n.prev,t=n,i=n.next;if(Ft(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(s,r,o),h=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=d&&Po(s,a,r,c,o,l,m.x,m.y)&&Ft(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function R_(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Ft(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,c,l),m=Math.min(u,h,f),g=Math.max(a,c,l),x=Math.max(u,h,f),p=Nh(d,m,e,t,i),T=Nh(g,x,e,t,i),b=n.prevZ,_=n.nextZ;for(;b&&b.z>=p&&_&&_.z<=T;){if(b.x>=d&&b.x<=g&&b.y>=m&&b.y<=x&&b!==s&&b!==o&&Po(a,u,c,h,l,f,b.x,b.y)&&Ft(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=d&&_.x<=g&&_.y>=m&&_.y<=x&&_!==s&&_!==o&&Po(a,u,c,h,l,f,_.x,_.y)&&Ft(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=g&&b.y>=m&&b.y<=x&&b!==s&&b!==o&&Po(a,u,c,h,l,f,b.x,b.y)&&Ft(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=T;){if(_.x>=d&&_.x<=g&&_.y>=m&&_.y<=x&&_!==s&&_!==o&&Po(a,u,c,h,l,f,_.x,_.y)&&Ft(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function I_(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Wr(i,s)&&pm(i,t,t.next,s)&&oa(i,s)&&oa(s,i)&&(e.push(i.i,t.i,s.i),aa(t),aa(t.next),t=n=s),t=t.next}while(t!==n);return qs(t)}function P_(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&z_(o,a)){let c=mm(o,a);o=qs(o,o.next),c=qs(c,c.next),ra(o,e,t,i,s,r,0),ra(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function L_(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=fm(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(k_(l))}s.sort(D_);for(let r=0;r<s.length;r++)t=N_(s[r],t);return t}function D_(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function N_(n,e){let t=U_(n,e);if(!t)return e;let i=mm(t,n);return qs(i,i.next),qs(t,t.next)}function U_(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(Wr(n,t))return t;do{if(Wr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&dm(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let h=Math.abs(s-t.y)/(i-t.x);oa(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&F_(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function F_(n,e){return Ft(n.prev,n,e.prev)<0&&Ft(e.next,n,n.next)<0}function O_(n,e,t,i){let s=n;do s.z===0&&(s.z=Nh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,B_(s)}function B_(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Nh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function k_(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function dm(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Po(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&dm(n,e,t,i,s,r,o,a)}function z_(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!V_(n,e)&&(oa(n,e)&&oa(e,n)&&H_(n,e)&&(Ft(n.prev,n,e.prev)||Ft(n,e.prev,e))||Wr(n,e)&&Ft(n.prev,n,n.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Wr(n,e){return n.x===e.x&&n.y===e.y}function pm(n,e,t,i){let s=Ec(Ft(n,e,t)),r=Ec(Ft(n,e,i)),o=Ec(Ft(t,i,n)),a=Ec(Ft(t,i,e));return!!(s!==r&&o!==a||s===0&&wc(n,t,e)||r===0&&wc(n,i,e)||o===0&&wc(t,n,i)||a===0&&wc(t,e,i))}function wc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ec(n){return n>0?1:n<0?-1:0}function V_(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&pm(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function oa(n,e){return Ft(n.prev,n,n.next)<0?Ft(n,e,n.next)>=0&&Ft(n,n.prev,e)>=0:Ft(n,e,n.prev)<0||Ft(n,n.next,e)<0}function H_(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function mm(n,e){let t=Uh(n.i,n.x,n.y),i=Uh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function p0(n,e,t,i){let s=Uh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function aa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Uh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function G_(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Fh=class{static triangulate(e,t,i=2){return A_(e,t,i)}},Ns=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];m0(e),g0(i,e);let o=e.length;t.forEach(m0);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,g0(i,t[c]);let a=Fh.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function m0(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function g0(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Xr=class n extends Rt{constructor(e=new Xs([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new pt(s,3)),this.setAttribute("uv",new pt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,T=t.UVGenerator!==void 0?t.UVGenerator:W_,b,_=!1,I,A,w,R;p&&(b=p.getSpacedPoints(u),_=!0,f=!1,I=p.computeFrenetFrames(u,!1),A=new P,w=new P,R=new P),f||(x=0,d=0,m=0,g=0);let M=a.extractPoints(l),v=M.shape,L=M.holes;if(!Ns.isClockWise(v)){v=v.reverse();for(let $=0,H=L.length;$<H;$++){let Y=L[$];Ns.isClockWise(Y)&&(L[$]=Y.reverse())}}function D($){let Y=10000000000000001e-36,Q=$[0];for(let he=1;he<=$.length;he++){let q=he%$.length,oe=$[q],Ve=oe.x-Q.x,Be=oe.y-Q.y,E=Ve*Ve+Be*Be,y=Math.max(Math.abs(oe.x),Math.abs(oe.y),Math.abs(Q.x),Math.abs(Q.y)),z=Y*y*y;if(E<=z){$.splice(q,1),he--;continue}Q=oe}}D(v),L.forEach(D);let O=L.length,G=v;for(let $=0;$<O;$++){let H=L[$];v=v.concat(H)}function W($,H,Y){return H||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(H,Y)}let se=v.length;function K($,H,Y){let Q,he,q,oe=$.x-H.x,Ve=$.y-H.y,Be=Y.x-$.x,E=Y.y-$.y,y=oe*oe+Ve*Ve,z=oe*E-Ve*Be;if(Math.abs(z)>Number.EPSILON){let ee=Math.sqrt(y),ae=Math.sqrt(Be*Be+E*E),ne=H.x-Ve/ee,Ue=H.y+oe/ee,_e=Y.x-E/ae,Pe=Y.y+Be/ae,Le=((_e-ne)*E-(Pe-Ue)*Be)/(oe*E-Ve*Be);Q=ne+oe*Le-$.x,he=Ue+Ve*Le-$.y;let de=Q*Q+he*he;if(de<=2)return new me(Q,he);q=Math.sqrt(de/2)}else{let ee=!1;oe>Number.EPSILON?Be>Number.EPSILON&&(ee=!0):oe<-Number.EPSILON?Be<-Number.EPSILON&&(ee=!0):Math.sign(Ve)===Math.sign(E)&&(ee=!0),ee?(Q=-Ve,he=oe,q=Math.sqrt(y)):(Q=oe,he=Ve,q=Math.sqrt(y/2))}return new me(Q/q,he/q)}let le=[];for(let $=0,H=G.length,Y=H-1,Q=$+1;$<H;$++,Y++,Q++)Y===H&&(Y=0),Q===H&&(Q=0),le[$]=K(G[$],G[Y],G[Q]);let ue=[],ve,Ne=le.concat();for(let $=0,H=O;$<H;$++){let Y=L[$];ve=[];for(let Q=0,he=Y.length,q=he-1,oe=Q+1;Q<he;Q++,q++,oe++)q===he&&(q=0),oe===he&&(oe=0),ve[Q]=K(Y[Q],Y[q],Y[oe]);ue.push(ve),Ne=Ne.concat(ve)}let Ge;if(x===0)Ge=Ns.triangulateShape(G,L);else{let $=[],H=[];for(let Y=0;Y<x;Y++){let Q=Y/x,he=d*Math.cos(Q*Math.PI/2),q=m*Math.sin(Q*Math.PI/2)+g;for(let oe=0,Ve=G.length;oe<Ve;oe++){let Be=W(G[oe],le[oe],q);Z(Be.x,Be.y,-he),Q===0&&$.push(Be)}for(let oe=0,Ve=O;oe<Ve;oe++){let Be=L[oe];ve=ue[oe];let E=[];for(let y=0,z=Be.length;y<z;y++){let ee=W(Be[y],ve[y],q);Z(ee.x,ee.y,-he),Q===0&&E.push(ee)}Q===0&&H.push(E)}}Ge=Ns.triangulateShape($,H)}let nt=Ge.length,X=m+g;for(let $=0;$<se;$++){let H=f?W(v[$],Ne[$],X):v[$];_?(w.copy(I.normals[0]).multiplyScalar(H.x),A.copy(I.binormals[0]).multiplyScalar(H.y),R.copy(b[0]).add(w).add(A),Z(R.x,R.y,R.z)):Z(H.x,H.y,0)}for(let $=1;$<=u;$++)for(let H=0;H<se;H++){let Y=f?W(v[H],Ne[H],X):v[H];_?(w.copy(I.normals[$]).multiplyScalar(Y.x),A.copy(I.binormals[$]).multiplyScalar(Y.y),R.copy(b[$]).add(w).add(A),Z(R.x,R.y,R.z)):Z(Y.x,Y.y,h/u*$)}for(let $=x-1;$>=0;$--){let H=$/x,Y=d*Math.cos(H*Math.PI/2),Q=m*Math.sin(H*Math.PI/2)+g;for(let he=0,q=G.length;he<q;he++){let oe=W(G[he],le[he],Q);Z(oe.x,oe.y,h+Y)}for(let he=0,q=L.length;he<q;he++){let oe=L[he];ve=ue[he];for(let Ve=0,Be=oe.length;Ve<Be;Ve++){let E=W(oe[Ve],ve[Ve],Q);_?Z(E.x,E.y+b[u-1].y,b[u-1].x+Y):Z(E.x,E.y,h+Y)}}}k(),te();function k(){let $=s.length/3;if(f){let H=0,Y=se*H;for(let Q=0;Q<nt;Q++){let he=Ge[Q];ce(he[2]+Y,he[1]+Y,he[0]+Y)}H=u+x*2,Y=se*H;for(let Q=0;Q<nt;Q++){let he=Ge[Q];ce(he[0]+Y,he[1]+Y,he[2]+Y)}}else{for(let H=0;H<nt;H++){let Y=Ge[H];ce(Y[2],Y[1],Y[0])}for(let H=0;H<nt;H++){let Y=Ge[H];ce(Y[0]+se*u,Y[1]+se*u,Y[2]+se*u)}}i.addGroup($,s.length/3-$,0)}function te(){let $=s.length/3,H=0;ie(G,H),H+=G.length;for(let Y=0,Q=L.length;Y<Q;Y++){let he=L[Y];ie(he,H),H+=he.length}i.addGroup($,s.length/3-$,1)}function ie($,H){let Y=$.length;for(;--Y>=0;){let Q=Y,he=Y-1;he<0&&(he=$.length-1);for(let q=0,oe=u+x*2;q<oe;q++){let Ve=se*q,Be=se*(q+1),E=H+Q+Ve,y=H+he+Ve,z=H+he+Be,ee=H+Q+Be;Me(E,y,z,ee)}}}function Z($,H,Y){c.push($),c.push(H),c.push(Y)}function ce($,H,Y){Ae($),Ae(H),Ae(Y);let Q=s.length/3,he=T.generateTopUV(i,s,Q-3,Q-2,Q-1);C(he[0]),C(he[1]),C(he[2])}function Me($,H,Y,Q){Ae($),Ae(H),Ae(Q),Ae(H),Ae(Y),Ae(Q);let he=s.length/3,q=T.generateSideWallUV(i,s,he-6,he-3,he-2,he-1);C(q[0]),C(q[1]),C(q[3]),C(q[1]),C(q[2]),C(q[3])}function Ae($){s.push(c[$*3+0]),s.push(c[$*3+1]),s.push(c[$*3+2])}function C($){r.push($.x),r.push($.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return X_(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Dh[s.type]().fromJSON(s)),new n(i,e.options)}},W_={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[s*3],u=e[s*3+1];return[new me(r,o),new me(a,c),new me(l,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],g=e[r*3],x=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new me(o,1-c),new me(l,1-h),new me(f,1-m),new me(g,1-p)]:[new me(a,1-c),new me(u,1-h),new me(d,1-m),new me(x,1-p)]}};function X_(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var qr=class n extends Rt{constructor(e=[new me(0,-.5),new me(.5,0),new me(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Qe(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,h=new P,f=new me,d=new P,m=new P,g=new P,x=0,p=0;for(let T=0;T<=e.length-1;T++)switch(T){case 0:x=e[T+1].x-e[T].x,p=e[T+1].y-e[T].y,d.x=p*1,d.y=-x,d.z=p*0,g.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(g.x,g.y,g.z);break;default:x=e[T+1].x-e[T].x,p=e[T+1].y-e[T].y,d.x=p*1,d.y=-x,d.z=p*0,m.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),c.push(d.x,d.y,d.z),g.copy(m)}for(let T=0;T<=t;T++){let b=i+T*u*s,_=Math.sin(b),I=Math.cos(b);for(let A=0;A<=e.length-1;A++){h.x=e[A].x*_,h.y=e[A].y,h.z=e[A].x*I,o.push(h.x,h.y,h.z),f.x=T/t,f.y=A/(e.length-1),a.push(f.x,f.y);let w=c[3*A+0]*_,R=c[3*A+1],M=c[3*A+0]*I;l.push(w,R,M)}}for(let T=0;T<t;T++)for(let b=0;b<e.length-1;b++){let _=b+T*e.length,I=_,A=_+e.length,w=_+e.length+1,R=_+1;r.push(I,A,R),r.push(w,R,A)}this.setIndex(r),this.setAttribute("position",new pt(o,3)),this.setAttribute("uv",new pt(a,2)),this.setAttribute("normal",new pt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Pn=class n extends Rt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,d=[],m=[],g=[],x=[];for(let p=0;p<u;p++){let T=p*f-o;for(let b=0;b<l;b++){let _=b*h-r;m.push(_,-T,0),g.push(0,0,1),x.push(b/a),x.push(1-p/c)}}for(let p=0;p<c;p++)for(let T=0;T<a;T++){let b=T+l*p,_=T+l*(p+1),I=T+1+l*(p+1),A=T+1+l*p;d.push(b,_,A),d.push(_,I,A)}this.setIndex(d),this.setAttribute("position",new pt(m,3)),this.setAttribute("normal",new pt(g,3)),this.setAttribute("uv",new pt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var fs=class n extends Rt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new P,f=new P,d=[],m=[],g=[],x=[];for(let p=0;p<=i;p++){let T=[],b=p/i,_=0;p===0&&o===0?_=.5/t:p===i&&c===Math.PI&&(_=-.5/t);for(let I=0;I<=t;I++){let A=I/t;h.x=-e*Math.cos(s+A*r)*Math.sin(o+b*a),h.y=e*Math.cos(o+b*a),h.z=e*Math.sin(s+A*r)*Math.sin(o+b*a),m.push(h.x,h.y,h.z),f.copy(h).normalize(),g.push(f.x,f.y,f.z),x.push(A+_,1-b),T.push(l++)}u.push(T)}for(let p=0;p<i;p++)for(let T=0;T<t;T++){let b=u[p][T+1],_=u[p][T],I=u[p+1][T],A=u[p+1][T+1];(p!==0||o>0)&&d.push(b,_,A),(p!==i-1||c<Math.PI)&&d.push(_,I,A)}this.setIndex(d),this.setAttribute("position",new pt(m,3)),this.setAttribute("normal",new pt(g,3)),this.setAttribute("uv",new pt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ca=class n extends Rt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new P,h=new P,f=new P;for(let d=0;d<=i;d++)for(let m=0;m<=s;m++){let g=m/s*r,x=d/i*Math.PI*2;h.x=(e+t*Math.cos(x))*Math.cos(g),h.y=(e+t*Math.cos(x))*Math.sin(g),h.z=t*Math.sin(x),a.push(h.x,h.y,h.z),u.x=e*Math.cos(g),u.y=e*Math.sin(g),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(m/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let m=1;m<=s;m++){let g=(s+1)*d+m-1,x=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,T=(s+1)*d+m;o.push(g,x,T),o.push(x,p,T)}this.setIndex(o),this.setAttribute("position",new pt(a,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Yt=class extends mn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ql,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bn=class extends Yt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Yr=class extends mn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ql,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.combine=al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Xc=class extends mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},qc=class extends mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ac(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function q_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Y_(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function x0(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=n[a+c]}return s}function gm(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var Hi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yc=class extends Hi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ch,endingEnd:Ch}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rh:r=e,a=2*t-i;break;case Ih:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Rh:o=e,c=2*i-t;break;case Ih:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),g=m*m,x=g*m,p=-f*x+2*f*g-f*m,T=(1+f)*x+(-1.5-2*f)*g+(-.5+f)*m+1,b=(-1-d)*x+(1.5+d)*g+.5*m,_=d*x-d*g;for(let I=0;I!==a;++I)r[I]=p*o[u+I]+T*o[l+I]+b*o[c+I]+_*o[h+I];return r}},Kc=class extends Hi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},Zc=class extends Hi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Sn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ac(t,this.TimeBufferType),this.values=Ac(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ac(e.times,Array),values:Ac(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Os:t=this.InterpolantFactoryMethodDiscrete;break;case Bs:t=this.InterpolantFactoryMethodLinear;break;case Cc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Os;case this.InterpolantFactoryMethodLinear:return Bs;case this.InterpolantFactoryMethodSmooth:return Cc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&q_(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Cc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*i,f=h-i,d=h+i;for(let m=0;m!==i;++m){let g=t[h+m];if(g!==t[f+m]||g!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=Bs;var Gi=class extends Sn{constructor(e,t,i){super(e,t,i)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Os;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var la=class extends Sn{constructor(e,t,i,s){super(e,t,i,s)}};la.prototype.ValueTypeName="color";var gi=class extends Sn{constructor(e,t,i,s){super(e,t,i,s)}};gi.prototype.ValueTypeName="number";var Jc=class extends Hi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)vt.slerpFlat(r,0,o,l-a,o,l,c);return r}},xi=class extends Sn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Jc(this.times,this.values,this.getValueSize(),e)}};xi.prototype.ValueTypeName="quaternion";xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends Sn{constructor(e,t,i){super(e,t,i)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Os;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var _i=class extends Sn{constructor(e,t,i,s){super(e,t,i,s)}};_i.prototype.ValueTypeName="vector";var ua=class{constructor(e="",t=-1,i=[],s=j0){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=kn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(Z_(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(Sn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=Y_(c);c=x0(c,1,u),l=x0(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new gi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(h,f,d,m,g){if(d.length!==0){let x=[],p=[];gm(d,x,p,m),x.length!==0&&g.push(new h(f,x,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let g=0;g<f[m].morphTargets.length;g++)d[f[m].morphTargets[g]]=-1;for(let g in d){let x=[],p=[];for(let T=0;T!==f[m].morphTargets.length;++T){let b=f[m];x.push(b.time),p.push(b.morphTarget===g?1:0)}s.push(new gi(".morphTargetInfluence["+g+"]",x,p))}c=d.length*o}else{let d=".bones["+t[h].name+"]";i(_i,d+".position",f,"pos",s),i(xi,d+".quaternion",f,"rot",s),i(_i,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function K_(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return gi;case"vector":case"vector2":case"vector3":case"vector4":return _i;case"color":return la;case"quaternion":return xi;case"bool":case"boolean":return Gi;case"string":return Wi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function Z_(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=K_(n.type);if(n.times===void 0){let t=[],i=[];gm(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var fi={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},jc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],m=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},to=new jc,yi=class{constructor(e){this.manager=e!==void 0?e:to,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};yi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oi={},Oh=class extends Error{constructor(e,t){super(e),this.response=t}},Kr=class extends yi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=fi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Oi[e]!==void 0){Oi[e].push({onLoad:t,onProgress:i,onError:s});return}Oi[e]=[],Oi[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Oi[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,g=0,x=new ReadableStream({start(p){T();function T(){h.read().then(({done:b,value:_})=>{if(b)p.close();else{g+=_.byteLength;let I=new ProgressEvent("progress",{lengthComputable:m,loaded:g,total:d});for(let A=0,w=u.length;A<w;A++){let R=u[A];R.onProgress&&R.onProgress(I)}p.enqueue(_),T()}},b=>{p.error(b)})}}});return new Response(x)}else throw new Oh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{fi.add(`file:${e}`,l);let u=Oi[e];delete Oi[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=Oi[e];if(u===void 0)throw this.manager.itemError(e),l;delete Oi[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Cr=new WeakMap,$c=class extends yi{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=fi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Cr.get(o);h===void 0&&(h=[],Cr.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=Dr("img");function c(){u(),t&&t(this);let h=Cr.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Cr.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),fi.remove(`image:${e}`);let f=Cr.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(h)}Cr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),fi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Ys=class extends yi{constructor(e){super(e)}load(e,t,i,s){let r=new Vt,o=new $c(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Ks=class extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ha=class extends Ks{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Th=new Ke,_0=new P,y0=new P,fa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vr,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;_0.setFromMatrixPosition(e.matrixWorld),t.position.copy(_0),y0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(y0),t.updateMatrixWorld(),Th.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Th,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Th)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Bh=class extends fa{constructor(){super(new zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=ks*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},da=class extends Ks{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Bh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},v0=new Ke,Io=new P,wh=new P,kh=class extends fa{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new me(4,2),this._viewportCount=6,this._viewports=[new ut(2,1,1,1),new ut(0,1,1,1),new ut(3,1,1,1),new ut(1,1,1,1),new ut(3,0,1,1),new ut(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Io.setFromMatrixPosition(e.matrixWorld),i.position.copy(Io),wh.copy(i.position),wh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(wh),i.updateMatrixWorld(),s.makeTranslation(-Io.x,-Io.y,-Io.z),v0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(v0,i.coordinateSystem,i.reversedDepth)}},pa=class extends Ks{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new kh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Xi=class extends Ho{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zh=class extends fa{constructor(){super(new Xi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ds=class extends Ks{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new zh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var qi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Eh=new WeakMap,ma=class extends yi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=fi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(Eh.has(o)===!0)s&&s(Eh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return fi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Eh.set(c,l),fi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});fi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Qc=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var cf="\\[\\]\\.:\\/",J_=new RegExp("["+cf+"]","g"),lf="[^"+cf+"]",j_="[^"+cf.replace("\\.","")+"]",$_=/((?:WC+[\/:])*)/.source.replace("WC",lf),Q_=/(WCOD+)?/.source.replace("WCOD",j_),ey=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lf),ty=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lf),ny=new RegExp("^"+$_+Q_+ey+ty+"$"),iy=["material","materials","bones","map"],Vh=class{constructor(e,t,i){let s=i||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},bt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(J_,"")}static parseTrackName(e){let t=ny.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);iy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=Vh;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Nw=new Float32Array(1);function uf(n,e,t,i){let s=sy(i);switch(t){case Jh:return n*e;case pl:return n*e/s.components*s.byteLength;case ml:return n*e/s.components*s.byteLength;case $h:return n*e*2/s.components*s.byteLength;case gl:return n*e*2/s.components*s.byteLength;case jh:return n*e*3/s.components*s.byteLength;case gn:return n*e*4/s.components*s.byteLength;case xl:return n*e*4/s.components*s.byteLength;case ya:case va:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ma:case ba:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yl:case Ml:return Math.max(n,16)*Math.max(e,8)/4;case _l:case vl:return Math.max(n,8)*Math.max(e,8)/2;case bl:case Sl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case El:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Al:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Il:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Dl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Fl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ol:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Bl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case kl:case zl:case Vl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Hl:case Gl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Wl:case Xl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sy(n){switch(n){case ni:case qh:return{byteLength:1,components:1};case jr:case Yh:case ms:return{byteLength:2,components:1};case fl:case dl:return{byteLength:2,components:4};case ps:case hl:case zn:return{byteLength:4,components:1};case Kh:case Zh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function zm(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function oy(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){let m=h[f],g=h[d];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++f,h[f]=g)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){let g=h[d];n.bufferSubData(l,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var ay=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cy=`#ifdef USE_ALPHAHASH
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
#endif`,ly=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,uy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dy=`#ifdef USE_AOMAP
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
#endif`,py=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,my=`#ifdef USE_BATCHING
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
#endif`,gy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_y=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vy=`#ifdef USE_IRIDESCENCE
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
#endif`,My=`#ifdef USE_BUMPMAP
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
#endif`,by=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ty=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ey=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ay=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ry=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Iy=`#define PI 3.141592653589793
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
} // validated`,Py=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ly=`vec3 transformedNormal = objectNormal;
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
#endif`,Dy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ny=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Uy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Oy="gl_FragColor = linearToOutputTexel( gl_FragColor );",By=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ky=`#ifdef USE_ENVMAP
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
#endif`,zy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vy=`#ifdef USE_ENVMAP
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
#endif`,Hy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gy=`#ifdef USE_ENVMAP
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
#endif`,Wy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ky=`#ifdef USE_GRADIENTMAP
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
}`,Zy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$y=`uniform bool receiveShadow;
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
#endif`,Qy=`#ifdef USE_ENVMAP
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
#endif`,ev=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sv=`PhysicalMaterial material;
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
#endif`,rv=`struct PhysicalMaterial {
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
}`,ov=`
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
#endif`,av=`#if defined( RE_IndirectDiffuse )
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
#endif`,cv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gv=`#if defined( USE_POINTS_UV )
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
#endif`,xv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_v=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bv=`#ifdef USE_MORPHTARGETS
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
#endif`,Sv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ev=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Av=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rv=`#ifdef USE_NORMALMAP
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
#endif`,Iv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Uv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ov=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xv=`float getShadowMask() {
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
}`,qv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yv=`#ifdef USE_SKINNING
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
#endif`,Kv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zv=`#ifdef USE_SKINNING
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
#endif`,Jv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$v=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,eM=`#ifdef USE_TRANSMISSION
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
#endif`,tM=`#ifdef USE_TRANSMISSION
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
#endif`,nM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,oM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,aM=`uniform sampler2D t2D;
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
}`,cM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,uM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fM=`#include <common>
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
}`,dM=`#if DEPTH_PACKING == 3200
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
}`,pM=`#define DISTANCE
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
}`,mM=`#define DISTANCE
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
}`,gM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_M=`uniform float scale;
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
}`,yM=`uniform vec3 diffuse;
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
}`,vM=`#include <common>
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
}`,MM=`uniform vec3 diffuse;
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
}`,bM=`#define LAMBERT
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
}`,SM=`#define LAMBERT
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
}`,TM=`#define MATCAP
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
}`,wM=`#define MATCAP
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
}`,EM=`#define NORMAL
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
}`,AM=`#define NORMAL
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
}`,CM=`#define PHONG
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
}`,RM=`#define PHONG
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
}`,IM=`#define STANDARD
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
}`,PM=`#define STANDARD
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
}`,LM=`#define TOON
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
}`,DM=`#define TOON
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
}`,NM=`uniform float size;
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
}`,UM=`uniform vec3 diffuse;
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
}`,FM=`#include <common>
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
}`,OM=`uniform vec3 color;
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
}`,BM=`uniform float rotation;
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
}`,kM=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:ay,alphahash_pars_fragment:cy,alphamap_fragment:ly,alphamap_pars_fragment:uy,alphatest_fragment:hy,alphatest_pars_fragment:fy,aomap_fragment:dy,aomap_pars_fragment:py,batching_pars_vertex:my,batching_vertex:gy,begin_vertex:xy,beginnormal_vertex:_y,bsdfs:yy,iridescence_fragment:vy,bumpmap_pars_fragment:My,clipping_planes_fragment:by,clipping_planes_pars_fragment:Sy,clipping_planes_pars_vertex:Ty,clipping_planes_vertex:wy,color_fragment:Ey,color_pars_fragment:Ay,color_pars_vertex:Cy,color_vertex:Ry,common:Iy,cube_uv_reflection_fragment:Py,defaultnormal_vertex:Ly,displacementmap_pars_vertex:Dy,displacementmap_vertex:Ny,emissivemap_fragment:Uy,emissivemap_pars_fragment:Fy,colorspace_fragment:Oy,colorspace_pars_fragment:By,envmap_fragment:ky,envmap_common_pars_fragment:zy,envmap_pars_fragment:Vy,envmap_pars_vertex:Hy,envmap_physical_pars_fragment:Qy,envmap_vertex:Gy,fog_vertex:Wy,fog_pars_vertex:Xy,fog_fragment:qy,fog_pars_fragment:Yy,gradientmap_pars_fragment:Ky,lightmap_pars_fragment:Zy,lights_lambert_fragment:Jy,lights_lambert_pars_fragment:jy,lights_pars_begin:$y,lights_toon_fragment:ev,lights_toon_pars_fragment:tv,lights_phong_fragment:nv,lights_phong_pars_fragment:iv,lights_physical_fragment:sv,lights_physical_pars_fragment:rv,lights_fragment_begin:ov,lights_fragment_maps:av,lights_fragment_end:cv,logdepthbuf_fragment:lv,logdepthbuf_pars_fragment:uv,logdepthbuf_pars_vertex:hv,logdepthbuf_vertex:fv,map_fragment:dv,map_pars_fragment:pv,map_particle_fragment:mv,map_particle_pars_fragment:gv,metalnessmap_fragment:xv,metalnessmap_pars_fragment:_v,morphinstance_vertex:yv,morphcolor_vertex:vv,morphnormal_vertex:Mv,morphtarget_pars_vertex:bv,morphtarget_vertex:Sv,normal_fragment_begin:Tv,normal_fragment_maps:wv,normal_pars_fragment:Ev,normal_pars_vertex:Av,normal_vertex:Cv,normalmap_pars_fragment:Rv,clearcoat_normal_fragment_begin:Iv,clearcoat_normal_fragment_maps:Pv,clearcoat_pars_fragment:Lv,iridescence_pars_fragment:Dv,opaque_fragment:Nv,packing:Uv,premultiplied_alpha_fragment:Fv,project_vertex:Ov,dithering_fragment:Bv,dithering_pars_fragment:kv,roughnessmap_fragment:zv,roughnessmap_pars_fragment:Vv,shadowmap_pars_fragment:Hv,shadowmap_pars_vertex:Gv,shadowmap_vertex:Wv,shadowmask_pars_fragment:Xv,skinbase_vertex:qv,skinning_pars_vertex:Yv,skinning_vertex:Kv,skinnormal_vertex:Zv,specularmap_fragment:Jv,specularmap_pars_fragment:jv,tonemapping_fragment:$v,tonemapping_pars_fragment:Qv,transmission_fragment:eM,transmission_pars_fragment:tM,uv_pars_fragment:nM,uv_pars_vertex:iM,uv_vertex:sM,worldpos_vertex:rM,background_vert:oM,background_frag:aM,backgroundCube_vert:cM,backgroundCube_frag:lM,cube_vert:uM,cube_frag:hM,depth_vert:fM,depth_frag:dM,distanceRGBA_vert:pM,distanceRGBA_frag:mM,equirect_vert:gM,equirect_frag:xM,linedashed_vert:_M,linedashed_frag:yM,meshbasic_vert:vM,meshbasic_frag:MM,meshlambert_vert:bM,meshlambert_frag:SM,meshmatcap_vert:TM,meshmatcap_frag:wM,meshnormal_vert:EM,meshnormal_frag:AM,meshphong_vert:CM,meshphong_frag:RM,meshphysical_vert:IM,meshphysical_frag:PM,meshtoon_vert:LM,meshtoon_frag:DM,points_vert:NM,points_frag:UM,shadow_vert:FM,shadow_frag:OM,sprite_vert:BM,sprite_frag:kM},be={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Mi={basic:{uniforms:cn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:cn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Oe(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:cn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:cn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:cn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Oe(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:cn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:cn([be.points,be.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:cn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:cn([be.common,be.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:cn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:cn([be.sprite,be.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:cn([be.common,be.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:cn([be.lights,be.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Mi.physical={uniforms:cn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Yl={r:0,b:0,g:0},Qs=new $t,zM=new Ke;function VM(n,e,t,i,s,r,o){let a=new Oe(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function m(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?t:e).get(_)),_}function g(b){let _=!1,I=m(b);I===null?p(a,c):I&&I.isColor&&(p(I,1),_=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(b,_){let I=m(_);I&&(I.isCubeTexture||I.mapping===_a)?(u===void 0&&(u=new ht(new Gt(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:$s(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Qs.copy(_.backgroundRotation),Qs.x*=-1,Qs.y*=-1,Qs.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Qs.y*=-1,Qs.z*=-1),u.material.uniforms.envMap.value=I,u.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(zM.makeRotationFromEuler(Qs)),u.material.toneMapped=st.getTransfer(I.colorSpace)!==xt,(h!==I||f!==I.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=I,f=I.version,d=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):I&&I.isTexture&&(l===void 0&&(l=new ht(new Pn(2,2),new an({name:"BackgroundMaterial",uniforms:$s(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=I,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=st.getTransfer(I.colorSpace)!==xt,I.matrixAutoUpdate===!0&&I.updateMatrix(),l.material.uniforms.uvTransform.value.copy(I.matrix),(h!==I||f!==I.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=I,f=I.version,d=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,_){b.getRGB(Yl,of(n)),i.buffers.color.setClear(Yl.r,Yl.g,Yl.b,_,o)}function T(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(a,c)},render:g,addToRenderList:x,dispose:T}}function HM(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(v,L,F,D,O){let G=!1,W=h(D,F,L);r!==W&&(r=W,l(r.object)),G=d(v,D,F,O),G&&m(v,D,F,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,_(v,L,F,D),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return n.createVertexArray()}function l(v){return n.bindVertexArray(v)}function u(v){return n.deleteVertexArray(v)}function h(v,L,F){let D=F.wireframe===!0,O=i[v.id];O===void 0&&(O={},i[v.id]=O);let G=O[L.id];G===void 0&&(G={},O[L.id]=G);let W=G[D];return W===void 0&&(W=f(c()),G[D]=W),W}function f(v){let L=[],F=[],D=[];for(let O=0;O<t;O++)L[O]=0,F[O]=0,D[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:D,object:v,attributes:{},index:null}}function d(v,L,F,D){let O=r.attributes,G=L.attributes,W=0,se=F.getAttributes();for(let K in se)if(se[K].location>=0){let ue=O[K],ve=G[K];if(ve===void 0&&(K==="instanceMatrix"&&v.instanceMatrix&&(ve=v.instanceMatrix),K==="instanceColor"&&v.instanceColor&&(ve=v.instanceColor)),ue===void 0||ue.attribute!==ve||ve&&ue.data!==ve.data)return!0;W++}return r.attributesNum!==W||r.index!==D}function m(v,L,F,D){let O={},G=L.attributes,W=0,se=F.getAttributes();for(let K in se)if(se[K].location>=0){let ue=G[K];ue===void 0&&(K==="instanceMatrix"&&v.instanceMatrix&&(ue=v.instanceMatrix),K==="instanceColor"&&v.instanceColor&&(ue=v.instanceColor));let ve={};ve.attribute=ue,ue&&ue.data&&(ve.data=ue.data),O[K]=ve,W++}r.attributes=O,r.attributesNum=W,r.index=D}function g(){let v=r.newAttributes;for(let L=0,F=v.length;L<F;L++)v[L]=0}function x(v){p(v,0)}function p(v,L){let F=r.newAttributes,D=r.enabledAttributes,O=r.attributeDivisors;F[v]=1,D[v]===0&&(n.enableVertexAttribArray(v),D[v]=1),O[v]!==L&&(n.vertexAttribDivisor(v,L),O[v]=L)}function T(){let v=r.newAttributes,L=r.enabledAttributes;for(let F=0,D=L.length;F<D;F++)L[F]!==v[F]&&(n.disableVertexAttribArray(F),L[F]=0)}function b(v,L,F,D,O,G,W){W===!0?n.vertexAttribIPointer(v,L,F,O,G):n.vertexAttribPointer(v,L,F,D,O,G)}function _(v,L,F,D){g();let O=D.attributes,G=F.getAttributes(),W=L.defaultAttributeValues;for(let se in G){let K=G[se];if(K.location>=0){let le=O[se];if(le===void 0&&(se==="instanceMatrix"&&v.instanceMatrix&&(le=v.instanceMatrix),se==="instanceColor"&&v.instanceColor&&(le=v.instanceColor)),le!==void 0){let ue=le.normalized,ve=le.itemSize,Ne=e.get(le);if(Ne===void 0)continue;let Ge=Ne.buffer,nt=Ne.type,X=Ne.bytesPerElement,k=nt===n.INT||nt===n.UNSIGNED_INT||le.gpuType===hl;if(le.isInterleavedBufferAttribute){let te=le.data,ie=te.stride,Z=le.offset;if(te.isInstancedInterleavedBuffer){for(let ce=0;ce<K.locationSize;ce++)p(K.location+ce,te.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ce=0;ce<K.locationSize;ce++)x(K.location+ce);n.bindBuffer(n.ARRAY_BUFFER,Ge);for(let ce=0;ce<K.locationSize;ce++)b(K.location+ce,ve/K.locationSize,nt,ue,ie*X,(Z+ve/K.locationSize*ce)*X,k)}else{if(le.isInstancedBufferAttribute){for(let te=0;te<K.locationSize;te++)p(K.location+te,le.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let te=0;te<K.locationSize;te++)x(K.location+te);n.bindBuffer(n.ARRAY_BUFFER,Ge);for(let te=0;te<K.locationSize;te++)b(K.location+te,ve/K.locationSize,nt,ue,ve*X,ve/K.locationSize*te*X,k)}}else if(W!==void 0){let ue=W[se];if(ue!==void 0)switch(ue.length){case 2:n.vertexAttrib2fv(K.location,ue);break;case 3:n.vertexAttrib3fv(K.location,ue);break;case 4:n.vertexAttrib4fv(K.location,ue);break;default:n.vertexAttrib1fv(K.location,ue)}}}}T()}function I(){R();for(let v in i){let L=i[v];for(let F in L){let D=L[F];for(let O in D)u(D[O].object),delete D[O];delete L[F]}delete i[v]}}function A(v){if(i[v.id]===void 0)return;let L=i[v.id];for(let F in L){let D=L[F];for(let O in D)u(D[O].object),delete D[O];delete L[F]}delete i[v.id]}function w(v){for(let L in i){let F=i[L];if(F[v.id]===void 0)continue;let D=F[v.id];for(let O in D)u(D[O].object),delete D[O];delete F[v.id]}}function R(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:I,releaseStatesOfGeometry:A,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:x,disableUnusedAttributes:T}}function GM(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];t.update(d,i,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,u,0,f,0,h);let m=0;for(let g=0;g<h;g++)m+=u[g]*f[g];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function WM(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==gn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let R=w===ms&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==ni&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==zn&&!R)}function c(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=m>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:T,maxVaryings:b,maxFragmentUniforms:_,vertexTextures:I,maxSamples:A}}function XM(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ui,a=new je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let m=h.clippingPlanes,g=h.clipIntersection,x=h.clipShadows,p=n.get(h);if(!s||m===null||m.length===0||r&&!x)r?u(null):l();else{let T=r?0:i,b=T*4,_=p.clippingState||null;c.value=_,_=u(m,f,b,d);for(let I=0;I!==b;++I)_[I]=t[I];p.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,m){let g=h!==null?h.length:0,x=null;if(g!==0){if(x=c.value,m!==!0||x===null){let p=d+g*4,T=f.matrixWorldInverse;a.getNormalMatrix(T),(x===null||x.length<p)&&(x=new Float32Array(p));for(let b=0,_=d;b!==g;++b,_+=4)o.copy(h[b]).applyMatrix4(T,a),o.normal.toArray(x,_),x[_+3]=o.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,x}}function qM(n){let e=new WeakMap;function t(o,a){return a===Zr?o.mapping=Zs:a===ll&&(o.mapping=Js),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Zr||a===ll)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Fc(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var io=4,xm=[.125,.215,.35,.446,.526,.582],nr=20,hf=new Xi,_m=new Oe,ff=null,df=0,pf=0,mf=!1,tr=(1+Math.sqrt(5))/2,no=1/tr,ym=[new P(-tr,no,0),new P(tr,no,0),new P(-no,0,tr),new P(no,0,tr),new P(0,tr,-no),new P(0,tr,no),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],YM=new P,Jl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=YM}=r;ff=this._renderer.getRenderTarget(),df=this._renderer.getActiveCubeFace(),pf=this._renderer.getActiveMipmapLevel(),mf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ff,df,pf),this._renderer.xr.enabled=mf,e.scissorTest=!1,Kl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Zs||e.mapping===Js?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ff=this._renderer.getRenderTarget(),df=this._renderer.getActiveCubeFace(),pf=this._renderer.getActiveMipmapLevel(),mf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:en,minFilter:en,generateMipmaps:!1,type:ms,format:gn,colorSpace:tn,depthBuffer:!1},s=vm(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vm(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=KM(r)),this._blurMaterial=ZM(r,e,t)}return s}_compileMaterial(e){let t=new ht(this._lodPlanes[0],e);this._renderer.compile(t,hf)}_sceneToCubeUV(e,t,i,s,r){let c=new zt(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(_m),h.toneMapping=Ki,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let g=new Ht({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),x=new ht(new Gt,g),p=!1,T=e.background;T?T.isColor&&(g.color.copy(T),e.background=null,p=!0):(g.color.copy(_m),p=!0);for(let b=0;b<6;b++){let _=b%3;_===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[b],r.y,r.z)):_===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[b]));let I=this._cubeSize;Kl(s,_*I,b>2?I:0,I,I),h.setRenderTarget(s),p&&h.render(x,c),h.render(e,c)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=T}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Zs||e.mapping===Js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ht(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Kl(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,hf)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ym[(s-r-1)%ym.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new ht(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*nr-1),g=r/m,x=isFinite(r)?1+Math.floor(u*g):nr;x>nr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${nr}`);let p=[],T=0;for(let w=0;w<nr;++w){let R=w/g,M=Math.exp(-R*R/2);p.push(M),w===0?T+=M:w<x&&(T+=2*M)}for(let w=0;w<p.length;w++)p[w]=p[w]/T;f.envMap.value=e.texture,f.samples.value=x,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=m,f.mipInt.value=b-i;let _=this._sizeLods[s],I=3*_*(s>b-io?s-b+io:0),A=4*(this._cubeSize-_);Kl(t,I,A,3*_,2*_),c.setRenderTarget(t),c.render(h,hf)}};function KM(n){let e=[],t=[],i=[],s=n,r=n-io+1+xm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-io?c=xm[o-n+io-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,g=3,x=2,p=1,T=new Float32Array(g*m*d),b=new Float32Array(x*m*d),_=new Float32Array(p*m*d);for(let A=0;A<d;A++){let w=A%3*2/3-1,R=A>2?0:-1,M=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];T.set(M,g*m*A),b.set(f,x*m*A);let v=[A,A,A,A,A,A];_.set(v,p*m*A)}let I=new Rt;I.setAttribute("position",new at(T,g)),I.setAttribute("uv",new at(b,x)),I.setAttribute("faceIndex",new at(_,p)),e.push(I),s>io&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function vm(n,e,t){let i=new pi(n,e,t);return i.texture.mapping=_a,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Kl(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function ZM(n,e,t){let i=new Float32Array(nr),s=new P(0,1,0);return new an({name:"SphericalGaussianBlur",defines:{n:nr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wf(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Mm(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wf(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function bm(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function wf(){return`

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
	`}function JM(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Zr||c===ll,u=c===Zs||c===Js;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Jl(n)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new Jl(n)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function jM(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Nr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function $M(n,e,t,i){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,m=h.attributes.position,g=0;if(d!==null){let T=d.array;g=d.version;for(let b=0,_=T.length;b<_;b+=3){let I=T[b+0],A=T[b+1],w=T[b+2];f.push(I,A,A,w,w,I)}}else if(m!==void 0){let T=m.array;g=m.version;for(let b=0,_=T.length/3-1;b<_;b+=3){let I=b+0,A=b+1,w=b+2;f.push(I,A,A,w,w,I)}}else return;let x=new(rf(f)?Vo:zo)(f,1);x.version=g;let p=r.get(h);p&&e.remove(p),r.set(h,x)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function QM(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function l(f,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,f*o,m),t.update(d,i,m))}function u(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,m);let x=0;for(let p=0;p<m;p++)x+=d[p];t.update(x,i,1)}function h(f,d,m,g){if(m===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],g[p]);else{x.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,g,0,m);let p=0;for(let T=0;T<m;T++)p+=d[T]*g[T];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function eb(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function tb(n,e,t){let i=new WeakMap,s=new ut;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let M=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],b=0;d===!0&&(b=1),m===!0&&(b=2),g===!0&&(b=3);let _=a.attributes.position.count*b,I=1;_>e.maxTextureSize&&(I=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let A=new Float32Array(_*I*4*h),w=new Oo(A,_,I,h);w.type=zn,w.needsUpdate=!0;let R=b*4;for(let v=0;v<h;v++){let L=x[v],F=p[v],D=T[v],O=_*I*4*v;for(let G=0;G<L.count;G++){let W=G*R;d===!0&&(s.fromBufferAttribute(L,G),A[O+W+0]=s.x,A[O+W+1]=s.y,A[O+W+2]=s.z,A[O+W+3]=0),m===!0&&(s.fromBufferAttribute(F,G),A[O+W+4]=s.x,A[O+W+5]=s.y,A[O+W+6]=s.z,A[O+W+7]=0),g===!0&&(s.fromBufferAttribute(D,G),A[O+W+8]=s.x,A[O+W+9]=s.y,A[O+W+10]=s.z,A[O+W+11]=D.itemSize===4?s.w:1)}}f={count:h,texture:w,size:new me(_,I)},i.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function nb(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Vm=new Vt,Sm=new jo(1,1),Hm=new Oo,Gm=new Nc,Wm=new Go,Tm=[],wm=[],Em=new Float32Array(16),Am=new Float32Array(9),Cm=new Float32Array(4);function ro(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Tm[s];if(r===void 0&&(r=new Float32Array(s),Tm[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function $l(n,e){let t=wm[e];t===void 0&&(t=new Int32Array(e),wm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ib(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function sb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2fv(this.addr,e),Zt(t,e)}}function rb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;n.uniform3fv(this.addr,e),Zt(t,e)}}function ob(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4fv(this.addr,e),Zt(t,e)}}function ab(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Kt(t,i))return;Cm.set(i),n.uniformMatrix2fv(this.addr,!1,Cm),Zt(t,i)}}function cb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Kt(t,i))return;Am.set(i),n.uniformMatrix3fv(this.addr,!1,Am),Zt(t,i)}}function lb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Kt(t,i))return;Em.set(i),n.uniformMatrix4fv(this.addr,!1,Em),Zt(t,i)}}function ub(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function hb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2iv(this.addr,e),Zt(t,e)}}function fb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3iv(this.addr,e),Zt(t,e)}}function db(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4iv(this.addr,e),Zt(t,e)}}function pb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function mb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2uiv(this.addr,e),Zt(t,e)}}function gb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3uiv(this.addr,e),Zt(t,e)}}function xb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4uiv(this.addr,e),Zt(t,e)}}function _b(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Sm.compareFunction=ef,r=Sm):r=Vm,t.setTexture2D(e||r,s)}function yb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Gm,s)}function vb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Wm,s)}function Mb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Hm,s)}function bb(n){switch(n){case 5126:return ib;case 35664:return sb;case 35665:return rb;case 35666:return ob;case 35674:return ab;case 35675:return cb;case 35676:return lb;case 5124:case 35670:return ub;case 35667:case 35671:return hb;case 35668:case 35672:return fb;case 35669:case 35673:return db;case 5125:return pb;case 36294:return mb;case 36295:return gb;case 36296:return xb;case 35678:case 36198:case 36298:case 36306:case 35682:return _b;case 35679:case 36299:case 36307:return yb;case 35680:case 36300:case 36308:case 36293:return vb;case 36289:case 36303:case 36311:case 36292:return Mb}}function Sb(n,e){n.uniform1fv(this.addr,e)}function Tb(n,e){let t=ro(e,this.size,2);n.uniform2fv(this.addr,t)}function wb(n,e){let t=ro(e,this.size,3);n.uniform3fv(this.addr,t)}function Eb(n,e){let t=ro(e,this.size,4);n.uniform4fv(this.addr,t)}function Ab(n,e){let t=ro(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Cb(n,e){let t=ro(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Rb(n,e){let t=ro(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Ib(n,e){n.uniform1iv(this.addr,e)}function Pb(n,e){n.uniform2iv(this.addr,e)}function Lb(n,e){n.uniform3iv(this.addr,e)}function Db(n,e){n.uniform4iv(this.addr,e)}function Nb(n,e){n.uniform1uiv(this.addr,e)}function Ub(n,e){n.uniform2uiv(this.addr,e)}function Fb(n,e){n.uniform3uiv(this.addr,e)}function Ob(n,e){n.uniform4uiv(this.addr,e)}function Bb(n,e,t){let i=this.cache,s=e.length,r=$l(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Vm,r[o])}function kb(n,e,t){let i=this.cache,s=e.length,r=$l(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Gm,r[o])}function zb(n,e,t){let i=this.cache,s=e.length,r=$l(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Wm,r[o])}function Vb(n,e,t){let i=this.cache,s=e.length,r=$l(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Hm,r[o])}function Hb(n){switch(n){case 5126:return Sb;case 35664:return Tb;case 35665:return wb;case 35666:return Eb;case 35674:return Ab;case 35675:return Cb;case 35676:return Rb;case 5124:case 35670:return Ib;case 35667:case 35671:return Pb;case 35668:case 35672:return Lb;case 35669:case 35673:return Db;case 5125:return Nb;case 36294:return Ub;case 36295:return Fb;case 36296:return Ob;case 35678:case 36198:case 36298:case 36306:case 35682:return Bb;case 35679:case 36299:case 36307:return kb;case 35680:case 36300:case 36308:case 36293:return zb;case 36289:case 36303:case 36311:case 36292:return Vb}}var xf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=bb(t.type)}},_f=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hb(t.type)}},yf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},gf=/(\w+)(\])?(\[|\.)?/g;function Rm(n,e){n.seq.push(e),n.map[e.id]=e}function Gb(n,e,t){let i=n.name,s=i.length;for(gf.lastIndex=0;;){let r=gf.exec(i),o=gf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Rm(t,l===void 0?new xf(a,n,e):new _f(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new yf(a),Rm(t,h)),t=h}}}var so=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Gb(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Im(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Wb=37297,Xb=0;function qb(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Pm=new je;function Yb(n){st._getMatrix(Pm,st.workingColorSpace,n);let e=`mat3( ${Pm.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case Uo:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Lm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+qb(n.getShaderSource(e),a)}else return r}function Kb(n,e){let t=Yb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Zb(n,e){let t;switch(e){case W0:t="Linear";break;case X0:t="Reinhard";break;case q0:t="Cineon";break;case cl:t="ACESFilmic";break;case K0:t="AgX";break;case Z0:t="Neutral";break;case Y0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Zl=new P;function Jb(){st.getLuminanceCoefficients(Zl);let n=Zl.x.toFixed(4),e=Zl.y.toFixed(4),t=Zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)}function $b(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Qb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ta(n){return n!==""}function Dm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Nm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var eS=/^[ \t]*#include +<([\w\d./]+)>/gm;function vf(n){return n.replace(eS,nS)}var tS=new Map;function nS(n,e){let t=et[e];if(t===void 0){let i=tS.get(e);if(i!==void 0)t=et[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return vf(t)}var iS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Um(n){return n.replace(iS,sS)}function sS(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fm(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function rS(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ga?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===S0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===vi&&(e="SHADOWMAP_TYPE_VSM"),e}function oS(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Zs:case Js:e="ENVMAP_TYPE_CUBE";break;case _a:e="ENVMAP_TYPE_CUBE_UV";break}return e}function aS(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Js:e="ENVMAP_MODE_REFRACTION";break}return e}function cS(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case al:e="ENVMAP_BLENDING_MULTIPLY";break;case H0:e="ENVMAP_BLENDING_MIX";break;case G0:e="ENVMAP_BLENDING_ADD";break}return e}function lS(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function uS(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=rS(t),l=oS(t),u=aS(t),h=cS(t),f=lS(t),d=jb(t),m=$b(r),g=s.createProgram(),x,p,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ta).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ta).join(`
`),p.length>0&&(p+=`
`)):(x=[Fm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),p=[Fm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ki?"#define TONE_MAPPING":"",t.toneMapping!==Ki?et.tonemapping_pars_fragment:"",t.toneMapping!==Ki?Zb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,Kb("linearToOutputTexel",t.outputColorSpace),Jb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ta).join(`
`)),o=vf(o),o=Dm(o,t),o=Nm(o,t),a=vf(a),a=Dm(a,t),a=Nm(a,t),o=Um(o),a=Um(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===nf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=T+x+o,_=T+p+a,I=Im(s,s.VERTEX_SHADER,b),A=Im(s,s.FRAGMENT_SHADER,_);s.attachShader(g,I),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(L){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",D=s.getShaderInfoLog(I)||"",O=s.getShaderInfoLog(A)||"",G=F.trim(),W=D.trim(),se=O.trim(),K=!0,le=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,I,A);else{let ue=Lm(s,I,"vertex"),ve=Lm(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+G+`
`+ue+`
`+ve)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(W===""||se==="")&&(le=!1);le&&(L.diagnostics={runnable:K,programLog:G,vertexShader:{log:W,prefix:x},fragmentShader:{log:se,prefix:p}})}s.deleteShader(I),s.deleteShader(A),R=new so(s,g),M=Qb(s,g)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(g,Wb)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Xb++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=I,this.fragmentShader=A,this}var hS=0,Mf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new bf(e),t.set(e,i)),i}},bf=class{constructor(e){this.id=hS++,this.code=e,this.usedTimes=0}};function fS(n,e,t,i,s,r,o){let a=new Bo,c=new Mf,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return l.add(M),M===0?"uv":`uv${M}`}function x(M,v,L,F,D){let O=F.fog,G=D.geometry,W=M.isMeshStandardMaterial?F.environment:null,se=(M.isMeshStandardMaterial?t:e).get(M.envMap||W),K=se&&se.mapping===_a?se.image.height:null,le=m[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let ue=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ve=ue!==void 0?ue.length:0,Ne=0;G.morphAttributes.position!==void 0&&(Ne=1),G.morphAttributes.normal!==void 0&&(Ne=2),G.morphAttributes.color!==void 0&&(Ne=3);let Ge,nt,X,k;if(le){let dt=Mi[le];Ge=dt.vertexShader,nt=dt.fragmentShader}else Ge=M.vertexShader,nt=M.fragmentShader,c.update(M),X=c.getVertexShaderID(M),k=c.getFragmentShaderID(M);let te=n.getRenderTarget(),ie=n.state.buffers.depth.getReversed(),Z=D.isInstancedMesh===!0,ce=D.isBatchedMesh===!0,Me=!!M.map,Ae=!!M.matcap,C=!!se,$=!!M.aoMap,H=!!M.lightMap,Y=!!M.bumpMap,Q=!!M.normalMap,he=!!M.displacementMap,q=!!M.emissiveMap,oe=!!M.metalnessMap,Ve=!!M.roughnessMap,Be=M.anisotropy>0,E=M.clearcoat>0,y=M.dispersion>0,z=M.iridescence>0,ee=M.sheen>0,ae=M.transmission>0,ne=Be&&!!M.anisotropyMap,Ue=E&&!!M.clearcoatMap,_e=E&&!!M.clearcoatNormalMap,Pe=E&&!!M.clearcoatRoughnessMap,Le=z&&!!M.iridescenceMap,de=z&&!!M.iridescenceThicknessMap,Ee=ee&&!!M.sheenColorMap,Xe=ee&&!!M.sheenRoughnessMap,Fe=!!M.specularMap,Se=!!M.specularColorMap,$e=!!M.specularIntensityMap,U=ae&&!!M.transmissionMap,xe=ae&&!!M.thicknessMap,ye=!!M.gradientMap,Re=!!M.alphaMap,pe=M.alphaTest>0,re=!!M.alphaHash,De=!!M.extensions,Je=Ki;M.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Je=n.toneMapping);let wt={shaderID:le,shaderType:M.type,shaderName:M.name,vertexShader:Ge,fragmentShader:nt,defines:M.defines,customVertexShaderID:X,customFragmentShaderID:k,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:ce,batchingColor:ce&&D._colorsTexture!==null,instancing:Z,instancingColor:Z&&D.instanceColor!==null,instancingMorph:Z&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:te===null?n.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:tn,alphaToCoverage:!!M.alphaToCoverage,map:Me,matcap:Ae,envMap:C,envMapMode:C&&se.mapping,envMapCubeUVHeight:K,aoMap:$,lightMap:H,bumpMap:Y,normalMap:Q,displacementMap:f&&he,emissiveMap:q,normalMapObjectSpace:Q&&M.normalMapType===em,normalMapTangentSpace:Q&&M.normalMapType===ql,metalnessMap:oe,roughnessMap:Ve,anisotropy:Be,anisotropyMap:ne,clearcoat:E,clearcoatMap:Ue,clearcoatNormalMap:_e,clearcoatRoughnessMap:Pe,dispersion:y,iridescence:z,iridescenceMap:Le,iridescenceThicknessMap:de,sheen:ee,sheenColorMap:Ee,sheenRoughnessMap:Xe,specularMap:Fe,specularColorMap:Se,specularIntensityMap:$e,transmission:ae,transmissionMap:U,thicknessMap:xe,gradientMap:ye,opaque:M.transparent===!1&&M.blending===Us&&M.alphaToCoverage===!1,alphaMap:Re,alphaTest:pe,alphaHash:re,combine:M.combine,mapUv:Me&&g(M.map.channel),aoMapUv:$&&g(M.aoMap.channel),lightMapUv:H&&g(M.lightMap.channel),bumpMapUv:Y&&g(M.bumpMap.channel),normalMapUv:Q&&g(M.normalMap.channel),displacementMapUv:he&&g(M.displacementMap.channel),emissiveMapUv:q&&g(M.emissiveMap.channel),metalnessMapUv:oe&&g(M.metalnessMap.channel),roughnessMapUv:Ve&&g(M.roughnessMap.channel),anisotropyMapUv:ne&&g(M.anisotropyMap.channel),clearcoatMapUv:Ue&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:_e&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:de&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&g(M.sheenRoughnessMap.channel),specularMapUv:Fe&&g(M.specularMap.channel),specularColorMapUv:Se&&g(M.specularColorMap.channel),specularIntensityMapUv:$e&&g(M.specularIntensityMap.channel),transmissionMapUv:U&&g(M.transmissionMap.channel),thicknessMapUv:xe&&g(M.thicknessMap.channel),alphaMapUv:Re&&g(M.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Q||Be),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!G.attributes.uv&&(Me||Re),fog:!!O,useFog:M.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ie,skinning:D.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:Ne,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Je,decodeVideoTexture:Me&&M.map.isVideoTexture===!0&&st.getTransfer(M.map.colorSpace)===xt,decodeVideoTextureEmissive:q&&M.emissiveMap.isVideoTexture===!0&&st.getTransfer(M.emissiveMap.colorSpace)===xt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Qt,flipSided:M.side===nn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:De&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&M.extensions.multiDraw===!0||ce)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return wt.vertexUv1s=l.has(1),wt.vertexUv2s=l.has(2),wt.vertexUv3s=l.has(3),l.clear(),wt}function p(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let L in M.defines)v.push(L),v.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(T(v,M),b(v,M),v.push(n.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function T(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function b(M,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let v=m[M.type],L;if(v){let F=Mi[v];L=hm.clone(F.uniforms)}else L=M.uniforms;return L}function I(M,v){let L;for(let F=0,D=u.length;F<D;F++){let O=u[F];if(O.cacheKey===v){L=O,++L.usedTimes;break}}return L===void 0&&(L=new uS(n,v,M,r),u.push(L)),L}function A(M){if(--M.usedTimes===0){let v=u.indexOf(M);u[v]=u[u.length-1],u.pop(),M.destroy()}}function w(M){c.remove(M)}function R(){c.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:_,acquireProgram:I,releaseProgram:A,releaseShaderCache:w,programs:u,dispose:R}}function dS(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function pS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Om(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Bm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,f,d,m,g,x){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:g,group:x},n[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=g,p.group=x),e++,p}function a(h,f,d,m,g,x){let p=o(h,f,d,m,g,x);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(h,f,d,m,g,x){let p=o(h,f,d,m,g,x);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||pS),i.length>1&&i.sort(f||Om),s.length>1&&s.sort(f||Om)}function u(){for(let h=e,f=n.length;h<f;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function mS(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Bm,n.set(i,[o])):s>=r.length?(o=new Bm,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function gS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Oe};break;case"SpotLight":t={position:new P,direction:new P,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new P,halfWidth:new P,halfHeight:new P};break}return n[e.id]=t,t}}}function xS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var _S=0;function yS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function vS(n){let e=new gS,t=xS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new P);let s=new P,r=new Ke,o=new Ke;function a(l){let u=0,h=0,f=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let d=0,m=0,g=0,x=0,p=0,T=0,b=0,_=0,I=0,A=0,w=0;l.sort(yS);for(let M=0,v=l.length;M<v;M++){let L=l[M],F=L.color,D=L.intensity,O=L.distance,G=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=F.r*D,h+=F.g*D,f+=F.b*D;else if(L.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(L.sh.coefficients[W],D);w++}else if(L.isDirectionalLight){let W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let se=L.shadow,K=t.get(L);K.shadowIntensity=se.intensity,K.shadowBias=se.bias,K.shadowNormalBias=se.normalBias,K.shadowRadius=se.radius,K.shadowMapSize=se.mapSize,i.directionalShadow[d]=K,i.directionalShadowMap[d]=G,i.directionalShadowMatrix[d]=L.shadow.matrix,T++}i.directional[d]=W,d++}else if(L.isSpotLight){let W=e.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(F).multiplyScalar(D),W.distance=O,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,i.spot[g]=W;let se=L.shadow;if(L.map&&(i.spotLightMap[I]=L.map,I++,se.updateMatrices(L),L.castShadow&&A++),i.spotLightMatrix[g]=se.matrix,L.castShadow){let K=t.get(L);K.shadowIntensity=se.intensity,K.shadowBias=se.bias,K.shadowNormalBias=se.normalBias,K.shadowRadius=se.radius,K.shadowMapSize=se.mapSize,i.spotShadow[g]=K,i.spotShadowMap[g]=G,_++}g++}else if(L.isRectAreaLight){let W=e.get(L);W.color.copy(F).multiplyScalar(D),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),i.rectArea[x]=W,x++}else if(L.isPointLight){let W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){let se=L.shadow,K=t.get(L);K.shadowIntensity=se.intensity,K.shadowBias=se.bias,K.shadowNormalBias=se.normalBias,K.shadowRadius=se.radius,K.shadowMapSize=se.mapSize,K.shadowCameraNear=se.camera.near,K.shadowCameraFar=se.camera.far,i.pointShadow[m]=K,i.pointShadowMap[m]=G,i.pointShadowMatrix[m]=L.shadow.matrix,b++}i.point[m]=W,m++}else if(L.isHemisphereLight){let W=e.get(L);W.skyColor.copy(L.color).multiplyScalar(D),W.groundColor.copy(L.groundColor).multiplyScalar(D),i.hemi[p]=W,p++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let R=i.hash;(R.directionalLength!==d||R.pointLength!==m||R.spotLength!==g||R.rectAreaLength!==x||R.hemiLength!==p||R.numDirectionalShadows!==T||R.numPointShadows!==b||R.numSpotShadows!==_||R.numSpotMaps!==I||R.numLightProbes!==w)&&(i.directional.length=d,i.spot.length=g,i.rectArea.length=x,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=_+I-A,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=w,R.directionalLength=d,R.pointLength=m,R.spotLength=g,R.rectAreaLength=x,R.hemiLength=p,R.numDirectionalShadows=T,R.numPointShadows=b,R.numSpotShadows=_,R.numSpotMaps=I,R.numLightProbes=w,i.version=_S++)}function c(l,u){let h=0,f=0,d=0,m=0,g=0,x=u.matrixWorldInverse;for(let p=0,T=l.length;p<T;p++){let b=l[p];if(b.isDirectionalLight){let _=i.directional[h];_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(x),h++}else if(b.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(x),_.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(x),d++}else if(b.isRectAreaLight){let _=i.rectArea[m];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(x),o.identity(),r.copy(b.matrixWorld),r.premultiply(x),o.extractRotation(r),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(b.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(x),f++}else if(b.isHemisphereLight){let _=i.hemi[g];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(x),g++}}}return{setup:a,setupView:c,state:i}}function km(n){let e=new vS(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function MS(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new km(n),e.set(s,[a])):r>=o.length?(a=new km(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var bS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,SS=`uniform sampler2D shadow_pass;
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
}`;function TS(n,e,t){let i=new Vr,s=new me,r=new me,o=new ut,a=new Xc({depthPacking:Q0}),c=new qc,l={},u=t.maxTextureSize,h={[ei]:nn,[nn]:ei,[Qt]:Qt},f=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:bS,fragmentShader:SS}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Rt;m.setAttribute("position",new at(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ht(m,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ga;let p=this.type;this.render=function(A,w,R){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||A.length===0)return;let M=n.getRenderTarget(),v=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Yi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let D=p!==vi&&this.type===vi,O=p===vi&&this.type!==vi;for(let G=0,W=A.length;G<W;G++){let se=A[G],K=se.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let le=K.getFrameExtents();if(s.multiply(le),r.copy(K.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/le.x),s.x=r.x*le.x,K.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/le.y),s.y=r.y*le.y,K.mapSize.y=r.y)),K.map===null||D===!0||O===!0){let ve=this.type!==vi?{minFilter:qt,magFilter:qt}:{};K.map!==null&&K.map.dispose(),K.map=new pi(s.x,s.y,ve),K.map.texture.name=se.name+".shadowMap",K.camera.updateProjectionMatrix()}n.setRenderTarget(K.map),n.clear();let ue=K.getViewportCount();for(let ve=0;ve<ue;ve++){let Ne=K.getViewport(ve);o.set(r.x*Ne.x,r.y*Ne.y,r.x*Ne.z,r.y*Ne.w),F.viewport(o),K.updateMatrices(se,ve),i=K.getFrustum(),_(w,R,K.camera,se,this.type)}K.isPointLightShadow!==!0&&this.type===vi&&T(K,R),K.needsUpdate=!1}p=this.type,x.needsUpdate=!1,n.setRenderTarget(M,v,L)};function T(A,w){let R=e.update(g);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new pi(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(w,null,R,f,g,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(w,null,R,d,g,null)}function b(A,w,R,M){let v=null,L=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)v=L;else if(v=R.isPointLight===!0?c:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let F=v.uuid,D=w.uuid,O=l[F];O===void 0&&(O={},l[F]=O);let G=O[D];G===void 0&&(G=v.clone(),O[D]=G,w.addEventListener("dispose",I)),v=G}if(v.visible=w.visible,v.wireframe=w.wireframe,M===vi?v.side=w.shadowSide!==null?w.shadowSide:w.side:v.side=w.shadowSide!==null?w.shadowSide:h[w.side],v.alphaMap=w.alphaMap,v.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,v.map=w.map,v.clipShadows=w.clipShadows,v.clippingPlanes=w.clippingPlanes,v.clipIntersection=w.clipIntersection,v.displacementMap=w.displacementMap,v.displacementScale=w.displacementScale,v.displacementBias=w.displacementBias,v.wireframeLinewidth=w.wireframeLinewidth,v.linewidth=w.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let F=n.properties.get(v);F.light=R}return v}function _(A,w,R,M,v){if(A.visible===!1)return;if(A.layers.test(w.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===vi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);let D=e.update(A),O=A.material;if(Array.isArray(O)){let G=D.groups;for(let W=0,se=G.length;W<se;W++){let K=G[W],le=O[K.materialIndex];if(le&&le.visible){let ue=b(A,le,M,v);A.onBeforeShadow(n,A,w,R,D,ue,K),n.renderBufferDirect(R,null,D,ue,A,K),A.onAfterShadow(n,A,w,R,D,ue,K)}}}else if(O.visible){let G=b(A,O,M,v);A.onBeforeShadow(n,A,w,R,D,G,null),n.renderBufferDirect(R,null,D,G,A,null),A.onAfterShadow(n,A,w,R,D,G,null)}}let F=A.children;for(let D=0,O=F.length;D<O;D++)_(F[D],w,R,M,v)}function I(A){A.target.removeEventListener("dispose",I);for(let R in l){let M=l[R],v=A.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}var wS={[el]:tl,[nl]:rl,[il]:ol,[Fs]:sl,[tl]:el,[rl]:nl,[ol]:il,[sl]:Fs};function ES(n,e){function t(){let U=!1,xe=new ut,ye=null,Re=new ut(0,0,0,0);return{setMask:function(pe){ye!==pe&&!U&&(n.colorMask(pe,pe,pe,pe),ye=pe)},setLocked:function(pe){U=pe},setClear:function(pe,re,De,Je,wt){wt===!0&&(pe*=Je,re*=Je,De*=Je),xe.set(pe,re,De,Je),Re.equals(xe)===!1&&(n.clearColor(pe,re,De,Je),Re.copy(xe))},reset:function(){U=!1,ye=null,Re.set(-1,0,0,0)}}}function i(){let U=!1,xe=!1,ye=null,Re=null,pe=null;return{setReversed:function(re){if(xe!==re){let De=e.get("EXT_clip_control");re?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),xe=re;let Je=pe;pe=null,this.setClear(Je)}},getReversed:function(){return xe},setTest:function(re){re?te(n.DEPTH_TEST):ie(n.DEPTH_TEST)},setMask:function(re){ye!==re&&!U&&(n.depthMask(re),ye=re)},setFunc:function(re){if(xe&&(re=wS[re]),Re!==re){switch(re){case el:n.depthFunc(n.NEVER);break;case tl:n.depthFunc(n.ALWAYS);break;case nl:n.depthFunc(n.LESS);break;case Fs:n.depthFunc(n.LEQUAL);break;case il:n.depthFunc(n.EQUAL);break;case sl:n.depthFunc(n.GEQUAL);break;case rl:n.depthFunc(n.GREATER);break;case ol:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Re=re}},setLocked:function(re){U=re},setClear:function(re){pe!==re&&(xe&&(re=1-re),n.clearDepth(re),pe=re)},reset:function(){U=!1,ye=null,Re=null,pe=null,xe=!1}}}function s(){let U=!1,xe=null,ye=null,Re=null,pe=null,re=null,De=null,Je=null,wt=null;return{setTest:function(dt){U||(dt?te(n.STENCIL_TEST):ie(n.STENCIL_TEST))},setMask:function(dt){xe!==dt&&!U&&(n.stencilMask(dt),xe=dt)},setFunc:function(dt,Pi,li){(ye!==dt||Re!==Pi||pe!==li)&&(n.stencilFunc(dt,Pi,li),ye=dt,Re=Pi,pe=li)},setOp:function(dt,Pi,li){(re!==dt||De!==Pi||Je!==li)&&(n.stencilOp(dt,Pi,li),re=dt,De=Pi,Je=li)},setLocked:function(dt){U=dt},setClear:function(dt){wt!==dt&&(n.clearStencil(dt),wt=dt)},reset:function(){U=!1,xe=null,ye=null,Re=null,pe=null,re=null,De=null,Je=null,wt=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],m=null,g=!1,x=null,p=null,T=null,b=null,_=null,I=null,A=null,w=new Oe(0,0,0),R=0,M=!1,v=null,L=null,F=null,D=null,O=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,se=0,K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(K)[1]),W=se>=1):K.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),W=se>=2);let le=null,ue={},ve=n.getParameter(n.SCISSOR_BOX),Ne=n.getParameter(n.VIEWPORT),Ge=new ut().fromArray(ve),nt=new ut().fromArray(Ne);function X(U,xe,ye,Re){let pe=new Uint8Array(4),re=n.createTexture();n.bindTexture(U,re),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let De=0;De<ye;De++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(xe,0,n.RGBA,1,1,Re,0,n.RGBA,n.UNSIGNED_BYTE,pe):n.texImage2D(xe+De,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pe);return re}let k={};k[n.TEXTURE_2D]=X(n.TEXTURE_2D,n.TEXTURE_2D,1),k[n.TEXTURE_CUBE_MAP]=X(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[n.TEXTURE_2D_ARRAY]=X(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),k[n.TEXTURE_3D]=X(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(n.DEPTH_TEST),o.setFunc(Fs),Y(!1),Q(Hh),te(n.CULL_FACE),$(Yi);function te(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function ie(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function Z(U,xe){return h[U]!==xe?(n.bindFramebuffer(U,xe),h[U]=xe,U===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=xe),U===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=xe),!0):!1}function ce(U,xe){let ye=d,Re=!1;if(U){ye=f.get(xe),ye===void 0&&(ye=[],f.set(xe,ye));let pe=U.textures;if(ye.length!==pe.length||ye[0]!==n.COLOR_ATTACHMENT0){for(let re=0,De=pe.length;re<De;re++)ye[re]=n.COLOR_ATTACHMENT0+re;ye.length=pe.length,Re=!0}}else ye[0]!==n.BACK&&(ye[0]=n.BACK,Re=!0);Re&&n.drawBuffers(ye)}function Me(U){return m!==U?(n.useProgram(U),m=U,!0):!1}let Ae={[ls]:n.FUNC_ADD,[w0]:n.FUNC_SUBTRACT,[E0]:n.FUNC_REVERSE_SUBTRACT};Ae[A0]=n.MIN,Ae[C0]=n.MAX;let C={[R0]:n.ZERO,[I0]:n.ONE,[P0]:n.SRC_COLOR,[Rc]:n.SRC_ALPHA,[O0]:n.SRC_ALPHA_SATURATE,[U0]:n.DST_COLOR,[D0]:n.DST_ALPHA,[L0]:n.ONE_MINUS_SRC_COLOR,[Ic]:n.ONE_MINUS_SRC_ALPHA,[F0]:n.ONE_MINUS_DST_COLOR,[N0]:n.ONE_MINUS_DST_ALPHA,[B0]:n.CONSTANT_COLOR,[k0]:n.ONE_MINUS_CONSTANT_COLOR,[z0]:n.CONSTANT_ALPHA,[V0]:n.ONE_MINUS_CONSTANT_ALPHA};function $(U,xe,ye,Re,pe,re,De,Je,wt,dt){if(U===Yi){g===!0&&(ie(n.BLEND),g=!1);return}if(g===!1&&(te(n.BLEND),g=!0),U!==T0){if(U!==x||dt!==M){if((p!==ls||_!==ls)&&(n.blendEquation(n.FUNC_ADD),p=ls,_=ls),dt)switch(U){case Us:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xa:n.blendFunc(n.ONE,n.ONE);break;case Gh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Wh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Us:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Gh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}T=null,b=null,I=null,A=null,w.set(0,0,0),R=0,x=U,M=dt}return}pe=pe||xe,re=re||ye,De=De||Re,(xe!==p||pe!==_)&&(n.blendEquationSeparate(Ae[xe],Ae[pe]),p=xe,_=pe),(ye!==T||Re!==b||re!==I||De!==A)&&(n.blendFuncSeparate(C[ye],C[Re],C[re],C[De]),T=ye,b=Re,I=re,A=De),(Je.equals(w)===!1||wt!==R)&&(n.blendColor(Je.r,Je.g,Je.b,wt),w.copy(Je),R=wt),x=U,M=!1}function H(U,xe){U.side===Qt?ie(n.CULL_FACE):te(n.CULL_FACE);let ye=U.side===nn;xe&&(ye=!ye),Y(ye),U.blending===Us&&U.transparent===!1?$(Yi):$(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Re=U.stencilWrite;a.setTest(Re),Re&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),q(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):ie(n.SAMPLE_ALPHA_TO_COVERAGE)}function Y(U){v!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),v=U)}function Q(U){U!==M0?(te(n.CULL_FACE),U!==L&&(U===Hh?n.cullFace(n.BACK):U===b0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ie(n.CULL_FACE),L=U}function he(U){U!==F&&(W&&n.lineWidth(U),F=U)}function q(U,xe,ye){U?(te(n.POLYGON_OFFSET_FILL),(D!==xe||O!==ye)&&(n.polygonOffset(xe,ye),D=xe,O=ye)):ie(n.POLYGON_OFFSET_FILL)}function oe(U){U?te(n.SCISSOR_TEST):ie(n.SCISSOR_TEST)}function Ve(U){U===void 0&&(U=n.TEXTURE0+G-1),le!==U&&(n.activeTexture(U),le=U)}function Be(U,xe,ye){ye===void 0&&(le===null?ye=n.TEXTURE0+G-1:ye=le);let Re=ue[ye];Re===void 0&&(Re={type:void 0,texture:void 0},ue[ye]=Re),(Re.type!==U||Re.texture!==xe)&&(le!==ye&&(n.activeTexture(ye),le=ye),n.bindTexture(U,xe||k[U]),Re.type=U,Re.texture=xe)}function E(){let U=ue[le];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function y(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function z(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ae(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ue(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _e(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pe(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Le(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function de(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(U){Ge.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Ge.copy(U))}function Xe(U){nt.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),nt.copy(U))}function Fe(U,xe){let ye=l.get(xe);ye===void 0&&(ye=new WeakMap,l.set(xe,ye));let Re=ye.get(U);Re===void 0&&(Re=n.getUniformBlockIndex(xe,U.name),ye.set(U,Re))}function Se(U,xe){let Re=l.get(xe).get(U);c.get(xe)!==Re&&(n.uniformBlockBinding(xe,Re,U.__bindingPointIndex),c.set(xe,Re))}function $e(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},le=null,ue={},h={},f=new WeakMap,d=[],m=null,g=!1,x=null,p=null,T=null,b=null,_=null,I=null,A=null,w=new Oe(0,0,0),R=0,M=!1,v=null,L=null,F=null,D=null,O=null,Ge.set(0,0,n.canvas.width,n.canvas.height),nt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:te,disable:ie,bindFramebuffer:Z,drawBuffers:ce,useProgram:Me,setBlending:$,setMaterial:H,setFlipSided:Y,setCullFace:Q,setLineWidth:he,setPolygonOffset:q,setScissorTest:oe,activeTexture:Ve,bindTexture:Be,unbindTexture:E,compressedTexImage2D:y,compressedTexImage3D:z,texImage2D:Le,texImage3D:de,updateUBOMapping:Fe,uniformBlockBinding:Se,texStorage2D:_e,texStorage3D:Pe,texSubImage2D:ee,texSubImage3D:ae,compressedTexSubImage2D:ne,compressedTexSubImage3D:Ue,scissor:Ee,viewport:Xe,reset:$e}}function AS(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new me,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,y){return d?new OffscreenCanvas(E,y):Dr("canvas")}function g(E,y,z){let ee=1,ae=Be(E);if((ae.width>z||ae.height>z)&&(ee=z/Math.max(ae.width,ae.height)),ee<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ne=Math.floor(ee*ae.width),Ue=Math.floor(ee*ae.height);h===void 0&&(h=m(ne,Ue));let _e=y?m(ne,Ue):h;return _e.width=ne,_e.height=Ue,_e.getContext("2d").drawImage(E,0,0,ne,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ne+"x"+Ue+")."),_e}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),E;return E}function x(E){return E.generateMipmaps}function p(E){n.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(E,y,z,ee,ae=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ne=y;if(y===n.RED&&(z===n.FLOAT&&(ne=n.R32F),z===n.HALF_FLOAT&&(ne=n.R16F),z===n.UNSIGNED_BYTE&&(ne=n.R8)),y===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(ne=n.R8UI),z===n.UNSIGNED_SHORT&&(ne=n.R16UI),z===n.UNSIGNED_INT&&(ne=n.R32UI),z===n.BYTE&&(ne=n.R8I),z===n.SHORT&&(ne=n.R16I),z===n.INT&&(ne=n.R32I)),y===n.RG&&(z===n.FLOAT&&(ne=n.RG32F),z===n.HALF_FLOAT&&(ne=n.RG16F),z===n.UNSIGNED_BYTE&&(ne=n.RG8)),y===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(ne=n.RG8UI),z===n.UNSIGNED_SHORT&&(ne=n.RG16UI),z===n.UNSIGNED_INT&&(ne=n.RG32UI),z===n.BYTE&&(ne=n.RG8I),z===n.SHORT&&(ne=n.RG16I),z===n.INT&&(ne=n.RG32I)),y===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(ne=n.RGB8UI),z===n.UNSIGNED_SHORT&&(ne=n.RGB16UI),z===n.UNSIGNED_INT&&(ne=n.RGB32UI),z===n.BYTE&&(ne=n.RGB8I),z===n.SHORT&&(ne=n.RGB16I),z===n.INT&&(ne=n.RGB32I)),y===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(ne=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(ne=n.RGBA16UI),z===n.UNSIGNED_INT&&(ne=n.RGBA32UI),z===n.BYTE&&(ne=n.RGBA8I),z===n.SHORT&&(ne=n.RGBA16I),z===n.INT&&(ne=n.RGBA32I)),y===n.RGB&&(z===n.UNSIGNED_INT_5_9_9_9_REV&&(ne=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(ne=n.R11F_G11F_B10F)),y===n.RGBA){let Ue=ae?Uo:st.getTransfer(ee);z===n.FLOAT&&(ne=n.RGBA32F),z===n.HALF_FLOAT&&(ne=n.RGBA16F),z===n.UNSIGNED_BYTE&&(ne=Ue===xt?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(ne=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(ne=n.RGB5_A1)}return(ne===n.R16F||ne===n.R32F||ne===n.RG16F||ne===n.RG32F||ne===n.RGBA16F||ne===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function _(E,y){let z;return E?y===null||y===ps||y===$r?z=n.DEPTH24_STENCIL8:y===zn?z=n.DEPTH32F_STENCIL8:y===jr&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ps||y===$r?z=n.DEPTH_COMPONENT24:y===zn?z=n.DEPTH_COMPONENT32F:y===jr&&(z=n.DEPTH_COMPONENT16),z}function I(E,y){return x(E)===!0||E.isFramebufferTexture&&E.minFilter!==qt&&E.minFilter!==en?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function A(E){let y=E.target;y.removeEventListener("dispose",A),R(y),y.isVideoTexture&&u.delete(y)}function w(E){let y=E.target;y.removeEventListener("dispose",w),v(y)}function R(E){let y=i.get(E);if(y.__webglInit===void 0)return;let z=E.source,ee=f.get(z);if(ee){let ae=ee[y.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&M(E),Object.keys(ee).length===0&&f.delete(z)}i.remove(E)}function M(E){let y=i.get(E);n.deleteTexture(y.__webglTexture);let z=E.source,ee=f.get(z);delete ee[y.__cacheKey],o.memory.textures--}function v(E){let y=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(y.__webglFramebuffer[ee]))for(let ae=0;ae<y.__webglFramebuffer[ee].length;ae++)n.deleteFramebuffer(y.__webglFramebuffer[ee][ae]);else n.deleteFramebuffer(y.__webglFramebuffer[ee]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[ee])}else{if(Array.isArray(y.__webglFramebuffer))for(let ee=0;ee<y.__webglFramebuffer.length;ee++)n.deleteFramebuffer(y.__webglFramebuffer[ee]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ee=0;ee<y.__webglColorRenderbuffer.length;ee++)y.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[ee]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let z=E.textures;for(let ee=0,ae=z.length;ee<ae;ee++){let ne=i.get(z[ee]);ne.__webglTexture&&(n.deleteTexture(ne.__webglTexture),o.memory.textures--),i.remove(z[ee])}i.remove(E)}let L=0;function F(){L=0}function D(){let E=L;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),L+=1,E}function O(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function G(E,y){let z=i.get(E);if(E.isVideoTexture&&oe(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&z.__version!==E.version){let ee=E.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(z,E,y);return}}else E.isExternalTexture&&(z.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+y)}function W(E,y){let z=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){k(z,E,y);return}t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+y)}function se(E,y){let z=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){k(z,E,y);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+y)}function K(E,y){let z=i.get(E);if(E.version>0&&z.__version!==E.version){te(z,E,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+y)}let le={[di]:n.REPEAT,[hi]:n.CLAMP_TO_EDGE,[Pr]:n.MIRRORED_REPEAT},ue={[qt]:n.NEAREST,[ul]:n.NEAREST_MIPMAP_NEAREST,[js]:n.NEAREST_MIPMAP_LINEAR,[en]:n.LINEAR,[Jr]:n.LINEAR_MIPMAP_NEAREST,[ti]:n.LINEAR_MIPMAP_LINEAR},ve={[tm]:n.NEVER,[am]:n.ALWAYS,[nm]:n.LESS,[ef]:n.LEQUAL,[im]:n.EQUAL,[om]:n.GEQUAL,[sm]:n.GREATER,[rm]:n.NOTEQUAL};function Ne(E,y){if(y.type===zn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===en||y.magFilter===Jr||y.magFilter===js||y.magFilter===ti||y.minFilter===en||y.minFilter===Jr||y.minFilter===js||y.minFilter===ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,le[y.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,le[y.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,le[y.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,ue[y.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,ue[y.minFilter]),y.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,ve[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===qt||y.minFilter!==js&&y.minFilter!==ti||y.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Ge(E,y){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",A));let ee=y.source,ae=f.get(ee);ae===void 0&&(ae={},f.set(ee,ae));let ne=O(y);if(ne!==E.__cacheKey){ae[ne]===void 0&&(ae[ne]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),ae[ne].usedTimes++;let Ue=ae[E.__cacheKey];Ue!==void 0&&(ae[E.__cacheKey].usedTimes--,Ue.usedTimes===0&&M(y)),E.__cacheKey=ne,E.__webglTexture=ae[ne].texture}return z}function nt(E,y,z){return Math.floor(Math.floor(E/z)/y)}function X(E,y,z,ee){let ne=E.updateRanges;if(ne.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,z,ee,y.data);else{ne.sort((de,Ee)=>de.start-Ee.start);let Ue=0;for(let de=1;de<ne.length;de++){let Ee=ne[Ue],Xe=ne[de],Fe=Ee.start+Ee.count,Se=nt(Xe.start,y.width,4),$e=nt(Ee.start,y.width,4);Xe.start<=Fe+1&&Se===$e&&nt(Xe.start+Xe.count-1,y.width,4)===Se?Ee.count=Math.max(Ee.count,Xe.start+Xe.count-Ee.start):(++Ue,ne[Ue]=Xe)}ne.length=Ue+1;let _e=n.getParameter(n.UNPACK_ROW_LENGTH),Pe=n.getParameter(n.UNPACK_SKIP_PIXELS),Le=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let de=0,Ee=ne.length;de<Ee;de++){let Xe=ne[de],Fe=Math.floor(Xe.start/4),Se=Math.ceil(Xe.count/4),$e=Fe%y.width,U=Math.floor(Fe/y.width),xe=Se,ye=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,$e),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),t.texSubImage2D(n.TEXTURE_2D,0,$e,U,xe,ye,z,ee,y.data)}E.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,_e),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Pe),n.pixelStorei(n.UNPACK_SKIP_ROWS,Le)}}function k(E,y,z){let ee=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ee=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ee=n.TEXTURE_3D);let ae=Ge(E,y),ne=y.source;t.bindTexture(ee,E.__webglTexture,n.TEXTURE0+z);let Ue=i.get(ne);if(ne.version!==Ue.__version||ae===!0){t.activeTexture(n.TEXTURE0+z);let _e=st.getPrimaries(st.workingColorSpace),Pe=y.colorSpace===Zi?null:st.getPrimaries(y.colorSpace),Le=y.colorSpace===Zi||_e===Pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let de=g(y.image,!1,s.maxTextureSize);de=Ve(y,de);let Ee=r.convert(y.format,y.colorSpace),Xe=r.convert(y.type),Fe=b(y.internalFormat,Ee,Xe,y.colorSpace,y.isVideoTexture);Ne(ee,y);let Se,$e=y.mipmaps,U=y.isVideoTexture!==!0,xe=Ue.__version===void 0||ae===!0,ye=ne.dataReady,Re=I(y,de);if(y.isDepthTexture)Fe=_(y.format===Qr,y.type),xe&&(U?t.texStorage2D(n.TEXTURE_2D,1,Fe,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,Fe,de.width,de.height,0,Ee,Xe,null));else if(y.isDataTexture)if($e.length>0){U&&xe&&t.texStorage2D(n.TEXTURE_2D,Re,Fe,$e[0].width,$e[0].height);for(let pe=0,re=$e.length;pe<re;pe++)Se=$e[pe],U?ye&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,Se.width,Se.height,Ee,Xe,Se.data):t.texImage2D(n.TEXTURE_2D,pe,Fe,Se.width,Se.height,0,Ee,Xe,Se.data);y.generateMipmaps=!1}else U?(xe&&t.texStorage2D(n.TEXTURE_2D,Re,Fe,de.width,de.height),ye&&X(y,de,Ee,Xe)):t.texImage2D(n.TEXTURE_2D,0,Fe,de.width,de.height,0,Ee,Xe,de.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){U&&xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,Fe,$e[0].width,$e[0].height,de.depth);for(let pe=0,re=$e.length;pe<re;pe++)if(Se=$e[pe],y.format!==gn)if(Ee!==null)if(U){if(ye)if(y.layerUpdates.size>0){let De=uf(Se.width,Se.height,y.format,y.type);for(let Je of y.layerUpdates){let wt=Se.data.subarray(Je*De/Se.data.BYTES_PER_ELEMENT,(Je+1)*De/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,Je,Se.width,Se.height,1,Ee,wt)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,Se.width,Se.height,de.depth,Ee,Se.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pe,Fe,Se.width,Se.height,de.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ye&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,Se.width,Se.height,de.depth,Ee,Xe,Se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,pe,Fe,Se.width,Se.height,de.depth,0,Ee,Xe,Se.data)}else{U&&xe&&t.texStorage2D(n.TEXTURE_2D,Re,Fe,$e[0].width,$e[0].height);for(let pe=0,re=$e.length;pe<re;pe++)Se=$e[pe],y.format!==gn?Ee!==null?U?ye&&t.compressedTexSubImage2D(n.TEXTURE_2D,pe,0,0,Se.width,Se.height,Ee,Se.data):t.compressedTexImage2D(n.TEXTURE_2D,pe,Fe,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ye&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,Se.width,Se.height,Ee,Xe,Se.data):t.texImage2D(n.TEXTURE_2D,pe,Fe,Se.width,Se.height,0,Ee,Xe,Se.data)}else if(y.isDataArrayTexture)if(U){if(xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,Fe,de.width,de.height,de.depth),ye)if(y.layerUpdates.size>0){let pe=uf(de.width,de.height,y.format,y.type);for(let re of y.layerUpdates){let De=de.data.subarray(re*pe/de.data.BYTES_PER_ELEMENT,(re+1)*pe/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,re,de.width,de.height,1,Ee,Xe,De)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Ee,Xe,de.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Fe,de.width,de.height,de.depth,0,Ee,Xe,de.data);else if(y.isData3DTexture)U?(xe&&t.texStorage3D(n.TEXTURE_3D,Re,Fe,de.width,de.height,de.depth),ye&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Ee,Xe,de.data)):t.texImage3D(n.TEXTURE_3D,0,Fe,de.width,de.height,de.depth,0,Ee,Xe,de.data);else if(y.isFramebufferTexture){if(xe)if(U)t.texStorage2D(n.TEXTURE_2D,Re,Fe,de.width,de.height);else{let pe=de.width,re=de.height;for(let De=0;De<Re;De++)t.texImage2D(n.TEXTURE_2D,De,Fe,pe,re,0,Ee,Xe,null),pe>>=1,re>>=1}}else if($e.length>0){if(U&&xe){let pe=Be($e[0]);t.texStorage2D(n.TEXTURE_2D,Re,Fe,pe.width,pe.height)}for(let pe=0,re=$e.length;pe<re;pe++)Se=$e[pe],U?ye&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,Ee,Xe,Se):t.texImage2D(n.TEXTURE_2D,pe,Fe,Ee,Xe,Se);y.generateMipmaps=!1}else if(U){if(xe){let pe=Be(de);t.texStorage2D(n.TEXTURE_2D,Re,Fe,pe.width,pe.height)}ye&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee,Xe,de)}else t.texImage2D(n.TEXTURE_2D,0,Fe,Ee,Xe,de);x(y)&&p(ee),Ue.__version=ne.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function te(E,y,z){if(y.image.length!==6)return;let ee=Ge(E,y),ae=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+z);let ne=i.get(ae);if(ae.version!==ne.__version||ee===!0){t.activeTexture(n.TEXTURE0+z);let Ue=st.getPrimaries(st.workingColorSpace),_e=y.colorSpace===Zi?null:st.getPrimaries(y.colorSpace),Pe=y.colorSpace===Zi||Ue===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let Le=y.isCompressedTexture||y.image[0].isCompressedTexture,de=y.image[0]&&y.image[0].isDataTexture,Ee=[];for(let re=0;re<6;re++)!Le&&!de?Ee[re]=g(y.image[re],!0,s.maxCubemapSize):Ee[re]=de?y.image[re].image:y.image[re],Ee[re]=Ve(y,Ee[re]);let Xe=Ee[0],Fe=r.convert(y.format,y.colorSpace),Se=r.convert(y.type),$e=b(y.internalFormat,Fe,Se,y.colorSpace),U=y.isVideoTexture!==!0,xe=ne.__version===void 0||ee===!0,ye=ae.dataReady,Re=I(y,Xe);Ne(n.TEXTURE_CUBE_MAP,y);let pe;if(Le){U&&xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,$e,Xe.width,Xe.height);for(let re=0;re<6;re++){pe=Ee[re].mipmaps;for(let De=0;De<pe.length;De++){let Je=pe[De];y.format!==gn?Fe!==null?U?ye&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,De,0,0,Je.width,Je.height,Fe,Je.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,De,$e,Je.width,Je.height,0,Je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,De,0,0,Je.width,Je.height,Fe,Se,Je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,De,$e,Je.width,Je.height,0,Fe,Se,Je.data)}}}else{if(pe=y.mipmaps,U&&xe){pe.length>0&&Re++;let re=Be(Ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,$e,re.width,re.height)}for(let re=0;re<6;re++)if(de){U?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ee[re].width,Ee[re].height,Fe,Se,Ee[re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,$e,Ee[re].width,Ee[re].height,0,Fe,Se,Ee[re].data);for(let De=0;De<pe.length;De++){let wt=pe[De].image[re].image;U?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,De+1,0,0,wt.width,wt.height,Fe,Se,wt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,De+1,$e,wt.width,wt.height,0,Fe,Se,wt.data)}}else{U?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Fe,Se,Ee[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,$e,Fe,Se,Ee[re]);for(let De=0;De<pe.length;De++){let Je=pe[De];U?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,De+1,0,0,Fe,Se,Je.image[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,De+1,$e,Fe,Se,Je.image[re])}}}x(y)&&p(n.TEXTURE_CUBE_MAP),ne.__version=ae.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function ie(E,y,z,ee,ae,ne){let Ue=r.convert(z.format,z.colorSpace),_e=r.convert(z.type),Pe=b(z.internalFormat,Ue,_e,z.colorSpace),Le=i.get(y),de=i.get(z);if(de.__renderTarget=y,!Le.__hasExternalTextures){let Ee=Math.max(1,y.width>>ne),Xe=Math.max(1,y.height>>ne);ae===n.TEXTURE_3D||ae===n.TEXTURE_2D_ARRAY?t.texImage3D(ae,ne,Pe,Ee,Xe,y.depth,0,Ue,_e,null):t.texImage2D(ae,ne,Pe,Ee,Xe,0,Ue,_e,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),q(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,ae,de.__webglTexture,0,he(y)):(ae===n.TEXTURE_2D||ae>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ee,ae,de.__webglTexture,ne),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Z(E,y,z){if(n.bindRenderbuffer(n.RENDERBUFFER,E),y.depthBuffer){let ee=y.depthTexture,ae=ee&&ee.isDepthTexture?ee.type:null,ne=_(y.stencilBuffer,ae),Ue=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=he(y);q(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_e,ne,y.width,y.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,_e,ne,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,ne,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ue,n.RENDERBUFFER,E)}else{let ee=y.textures;for(let ae=0;ae<ee.length;ae++){let ne=ee[ae],Ue=r.convert(ne.format,ne.colorSpace),_e=r.convert(ne.type),Pe=b(ne.internalFormat,Ue,_e,ne.colorSpace),Le=he(y);z&&q(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,Pe,y.width,y.height):q(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le,Pe,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Pe,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ce(E,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=i.get(y.depthTexture);ee.__renderTarget=y,(!ee.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),G(y.depthTexture,0);let ae=ee.__webglTexture,ne=he(y);if(y.depthTexture.format===Lr)q(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0);else if(y.depthTexture.format===Qr)q(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function Me(E){let y=i.get(E),z=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let ee=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ee){let ae=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ee.removeEventListener("dispose",ae)};ee.addEventListener("dispose",ae),y.__depthDisposeCallback=ae}y.__boundDepthTexture=ee}if(E.depthTexture&&!y.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let ee=E.texture.mipmaps;ee&&ee.length>0?ce(y.__webglFramebuffer[0],E):ce(y.__webglFramebuffer,E)}else if(z){y.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[ee]),y.__webglDepthbuffer[ee]===void 0)y.__webglDepthbuffer[ee]=n.createRenderbuffer(),Z(y.__webglDepthbuffer[ee],E,!1);else{let ae=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=y.__webglDepthbuffer[ee];n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,ne)}}else{let ee=E.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Z(y.__webglDepthbuffer,E,!1);else{let ae=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,ne)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ae(E,y,z){let ee=i.get(E);y!==void 0&&ie(ee.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Me(E)}function C(E){let y=E.texture,z=i.get(E),ee=i.get(y);E.addEventListener("dispose",w);let ae=E.textures,ne=E.isWebGLCubeRenderTarget===!0,Ue=ae.length>1;if(Ue||(ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture()),ee.__version=y.version,o.memory.textures++),ne){z.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer[_e]=[];for(let Pe=0;Pe<y.mipmaps.length;Pe++)z.__webglFramebuffer[_e][Pe]=n.createFramebuffer()}else z.__webglFramebuffer[_e]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer=[];for(let _e=0;_e<y.mipmaps.length;_e++)z.__webglFramebuffer[_e]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(Ue)for(let _e=0,Pe=ae.length;_e<Pe;_e++){let Le=i.get(ae[_e]);Le.__webglTexture===void 0&&(Le.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&q(E)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let _e=0;_e<ae.length;_e++){let Pe=ae[_e];z.__webglColorRenderbuffer[_e]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[_e]);let Le=r.convert(Pe.format,Pe.colorSpace),de=r.convert(Pe.type),Ee=b(Pe.internalFormat,Le,de,Pe.colorSpace,E.isXRRenderTarget===!0),Xe=he(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Xe,Ee,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,z.__webglColorRenderbuffer[_e])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Z(z.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ne){t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),Ne(n.TEXTURE_CUBE_MAP,y);for(let _e=0;_e<6;_e++)if(y.mipmaps&&y.mipmaps.length>0)for(let Pe=0;Pe<y.mipmaps.length;Pe++)ie(z.__webglFramebuffer[_e][Pe],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Pe);else ie(z.__webglFramebuffer[_e],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);x(y)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let _e=0,Pe=ae.length;_e<Pe;_e++){let Le=ae[_e],de=i.get(Le),Ee=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Ee=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ee,de.__webglTexture),Ne(Ee,Le),ie(z.__webglFramebuffer,E,Le,n.COLOR_ATTACHMENT0+_e,Ee,0),x(Le)&&p(Ee)}t.unbindTexture()}else{let _e=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(_e=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(_e,ee.__webglTexture),Ne(_e,y),y.mipmaps&&y.mipmaps.length>0)for(let Pe=0;Pe<y.mipmaps.length;Pe++)ie(z.__webglFramebuffer[Pe],E,y,n.COLOR_ATTACHMENT0,_e,Pe);else ie(z.__webglFramebuffer,E,y,n.COLOR_ATTACHMENT0,_e,0);x(y)&&p(_e),t.unbindTexture()}E.depthBuffer&&Me(E)}function $(E){let y=E.textures;for(let z=0,ee=y.length;z<ee;z++){let ae=y[z];if(x(ae)){let ne=T(E),Ue=i.get(ae).__webglTexture;t.bindTexture(ne,Ue),p(ne),t.unbindTexture()}}}let H=[],Y=[];function Q(E){if(E.samples>0){if(q(E)===!1){let y=E.textures,z=E.width,ee=E.height,ae=n.COLOR_BUFFER_BIT,ne=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=i.get(E),_e=y.length>1;if(_e)for(let Le=0;Le<y.length;Le++)t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);let Pe=E.texture.mipmaps;Pe&&Pe.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Le=0;Le<y.length;Le++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(ae|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(ae|=n.STENCIL_BUFFER_BIT)),_e){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Le]);let de=i.get(y[Le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,de,0)}n.blitFramebuffer(0,0,z,ee,0,0,z,ee,ae,n.NEAREST),c===!0&&(H.length=0,Y.length=0,H.push(n.COLOR_ATTACHMENT0+Le),E.depthBuffer&&E.resolveDepthBuffer===!1&&(H.push(ne),Y.push(ne),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Y)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,H))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_e)for(let Le=0;Le<y.length;Le++){t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Le]);let de=i.get(y[Le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,de,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let y=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function he(E){return Math.min(s.maxSamples,E.samples)}function q(E){let y=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function oe(E){let y=o.render.frame;u.get(E)!==y&&(u.set(E,y),E.update())}function Ve(E,y){let z=E.colorSpace,ee=E.format,ae=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||z!==tn&&z!==Zi&&(st.getTransfer(z)===xt?(ee!==gn||ae!==ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),y}function Be(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=F,this.setTexture2D=G,this.setTexture2DArray=W,this.setTexture3D=se,this.setTextureCube=K,this.rebindTextures=Ae,this.setupRenderTarget=C,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=q}function CS(n,e){function t(i,s=Zi){let r,o=st.getTransfer(s);if(i===ni)return n.UNSIGNED_BYTE;if(i===fl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===dl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Kh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Zh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===qh)return n.BYTE;if(i===Yh)return n.SHORT;if(i===jr)return n.UNSIGNED_SHORT;if(i===hl)return n.INT;if(i===ps)return n.UNSIGNED_INT;if(i===zn)return n.FLOAT;if(i===ms)return n.HALF_FLOAT;if(i===Jh)return n.ALPHA;if(i===jh)return n.RGB;if(i===gn)return n.RGBA;if(i===Lr)return n.DEPTH_COMPONENT;if(i===Qr)return n.DEPTH_STENCIL;if(i===pl)return n.RED;if(i===ml)return n.RED_INTEGER;if(i===$h)return n.RG;if(i===gl)return n.RG_INTEGER;if(i===xl)return n.RGBA_INTEGER;if(i===ya||i===va||i===Ma||i===ba)if(o===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_l||i===yl||i===vl||i===Ml)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===_l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bl||i===Sl||i===Tl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===bl||i===Sl)return o===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Tl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===wl||i===El||i===Al||i===Cl||i===Rl||i===Il||i===Pl||i===Ll||i===Dl||i===Nl||i===Ul||i===Fl||i===Ol||i===Bl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===wl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===El)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Al)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Cl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Rl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Il)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Pl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ll)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Dl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ul)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ol)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===kl||i===zl||i===Vl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===kl)return o===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Hl||i===Gl||i===Wl||i===Xl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Hl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$r?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var RS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,IS=`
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

}`,Sf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new $o(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new an({vertexShader:RS,fragmentShader:IS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new Pn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tf=class extends Vi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,m=null,g=typeof XRWebGLBinding<"u",x=new Sf,p={},T=t.getContextAttributes(),b=null,_=null,I=[],A=[],w=new me,R=null,M=new zt;M.viewport=new ut;let v=new zt;v.viewport=new ut;let L=[M,v],F=new Qc,D=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let te=I[k];return te===void 0&&(te=new Fr,I[k]=te),te.getTargetRaySpace()},this.getControllerGrip=function(k){let te=I[k];return te===void 0&&(te=new Fr,I[k]=te),te.getGripSpace()},this.getHand=function(k){let te=I[k];return te===void 0&&(te=new Fr,I[k]=te),te.getHandSpace()};function G(k){let te=A.indexOf(k.inputSource);if(te===-1)return;let ie=I[te];ie!==void 0&&(ie.update(k.inputSource,k.frame,l||o),ie.dispatchEvent({type:k.type,data:k.inputSource}))}function W(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",se);for(let k=0;k<I.length;k++){let te=A[k];te!==null&&(A[k]=null,I[k].disconnect(te))}D=null,O=null,x.reset();for(let k in p)delete p[k];e.setRenderTarget(b),d=null,f=null,h=null,s=null,_=null,X.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",W),s.addEventListener("inputsourceschange",se),T.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(w),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,Z=null,ce=null;T.depth&&(ce=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=T.stencil?Qr:Lr,Z=T.stencil?$r:ps);let Me={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Me),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new pi(f.textureWidth,f.textureHeight,{format:gn,type:ni,depthTexture:new jo(f.textureWidth,f.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ie={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new pi(d.framebufferWidth,d.framebufferHeight,{format:gn,type:ni,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),X.setContext(s),X.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function se(k){for(let te=0;te<k.removed.length;te++){let ie=k.removed[te],Z=A.indexOf(ie);Z>=0&&(A[Z]=null,I[Z].disconnect(ie))}for(let te=0;te<k.added.length;te++){let ie=k.added[te],Z=A.indexOf(ie);if(Z===-1){for(let Me=0;Me<I.length;Me++)if(Me>=A.length){A.push(ie),Z=Me;break}else if(A[Me]===null){A[Me]=ie,Z=Me;break}if(Z===-1)break}let ce=I[Z];ce&&ce.connect(ie)}}let K=new P,le=new P;function ue(k,te,ie){K.setFromMatrixPosition(te.matrixWorld),le.setFromMatrixPosition(ie.matrixWorld);let Z=K.distanceTo(le),ce=te.projectionMatrix.elements,Me=ie.projectionMatrix.elements,Ae=ce[14]/(ce[10]-1),C=ce[14]/(ce[10]+1),$=(ce[9]+1)/ce[5],H=(ce[9]-1)/ce[5],Y=(ce[8]-1)/ce[0],Q=(Me[8]+1)/Me[0],he=Ae*Y,q=Ae*Q,oe=Z/(-Y+Q),Ve=oe*-Y;if(te.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Ve),k.translateZ(oe),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),ce[10]===-1)k.projectionMatrix.copy(te.projectionMatrix),k.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let Be=Ae+oe,E=C+oe,y=he-Ve,z=q+(Z-Ve),ee=$*C/E*Be,ae=H*C/E*Be;k.projectionMatrix.makePerspective(y,z,ee,ae,Be,E),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function ve(k,te){te===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(te.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let te=k.near,ie=k.far;x.texture!==null&&(x.depthNear>0&&(te=x.depthNear),x.depthFar>0&&(ie=x.depthFar)),F.near=v.near=M.near=te,F.far=v.far=M.far=ie,(D!==F.near||O!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),D=F.near,O=F.far),F.layers.mask=k.layers.mask|6,M.layers.mask=F.layers.mask&3,v.layers.mask=F.layers.mask&5;let Z=k.parent,ce=F.cameras;ve(F,Z);for(let Me=0;Me<ce.length;Me++)ve(ce[Me],Z);ce.length===2?ue(F,M,v):F.projectionMatrix.copy(M.projectionMatrix),Ne(k,F,Z)};function Ne(k,te,ie){ie===null?k.matrix.copy(te.matrixWorld):(k.matrix.copy(ie.matrixWorld),k.matrix.invert(),k.matrix.multiply(te.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(te.projectionMatrix),k.projectionMatrixInverse.copy(te.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=ks*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(k){c=k,f!==null&&(f.fixedFoveation=k),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=k)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(F)},this.getCameraTexture=function(k){return p[k]};let Ge=null;function nt(k,te){if(u=te.getViewerPose(l||o),m=te,u!==null){let ie=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Z=!1;ie.length!==F.cameras.length&&(F.cameras.length=0,Z=!0);for(let C=0;C<ie.length;C++){let $=ie[C],H=null;if(d!==null)H=d.getViewport($);else{let Q=h.getViewSubImage(f,$);H=Q.viewport,C===0&&(e.setRenderTargetTextures(_,Q.colorTexture,Q.depthStencilTexture),e.setRenderTarget(_))}let Y=L[C];Y===void 0&&(Y=new zt,Y.layers.enable(C),Y.viewport=new ut,L[C]=Y),Y.matrix.fromArray($.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray($.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(H.x,H.y,H.width,H.height),C===0&&(F.matrix.copy(Y.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Z===!0&&F.cameras.push(Y)}let ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){h=i.getBinding();let C=h.getDepthInformation(ie[0]);C&&C.isValid&&C.texture&&x.init(C,s.renderState)}if(ce&&ce.includes("camera-access")&&g){e.state.unbindTexture(),h=i.getBinding();for(let C=0;C<ie.length;C++){let $=ie[C].camera;if($){let H=p[$];H||(H=new $o,p[$]=H);let Y=h.getCameraImage($);H.sourceTexture=Y}}}}for(let ie=0;ie<I.length;ie++){let Z=A[ie],ce=I[ie];Z!==null&&ce!==void 0&&ce.update(Z,te,l||o)}Ge&&Ge(k,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),m=null}let X=new zm;X.setAnimationLoop(nt),this.setAnimationLoop=function(k){Ge=k},this.dispose=function(){}}},er=new $t,PS=new Ke;function LS(n,e){function t(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function i(x,p){p.color.getRGB(x.fogColor.value,of(n)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,T,b,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),h(x,p)):p.isMeshPhongMaterial?(r(x,p),u(x,p)):p.isMeshStandardMaterial?(r(x,p),f(x,p),p.isMeshPhysicalMaterial&&d(x,p,_)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),g(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?c(x,p,T,b):p.isSpriteMaterial?l(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,t(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===nn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,t(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===nn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,t(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,t(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let T=e.get(p),b=T.envMap,_=T.envMapRotation;b&&(x.envMap.value=b,er.copy(_),er.x*=-1,er.y*=-1,er.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(er.y*=-1,er.z*=-1),x.envMapRotation.value.setFromMatrix4(PS.makeRotationFromEuler(er)),x.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function c(x,p,T,b){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*T,x.scale.value=b*.5,p.map&&(x.map.value=p.map,t(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function l(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function u(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function h(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function f(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function d(x,p,T){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=T.texture,x.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function g(x,p){let T=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(T.matrixWorld),x.nearDistance.value=T.shadow.camera.near,x.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function DS(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,b){let _=b.program;i.uniformBlockBinding(T,_)}function l(T,b){let _=s[T.id];_===void 0&&(m(T),_=u(T),s[T.id]=_,T.addEventListener("dispose",x));let I=b.program;i.updateUBOMapping(T,I);let A=e.render.frame;r[T.id]!==A&&(f(T),r[T.id]=A)}function u(T){let b=h();T.__bindingPointIndex=b;let _=n.createBuffer(),I=T.__size,A=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,I,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,_),_}function h(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){let b=s[T.id],_=T.uniforms,I=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let A=0,w=_.length;A<w;A++){let R=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,v=R.length;M<v;M++){let L=R[M];if(d(L,A,M,I)===!0){let F=L.__offset,D=Array.isArray(L.value)?L.value:[L.value],O=0;for(let G=0;G<D.length;G++){let W=D[G],se=g(W);typeof W=="number"||typeof W=="boolean"?(L.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,F+O,L.__data)):W.isMatrix3?(L.__data[0]=W.elements[0],L.__data[1]=W.elements[1],L.__data[2]=W.elements[2],L.__data[3]=0,L.__data[4]=W.elements[3],L.__data[5]=W.elements[4],L.__data[6]=W.elements[5],L.__data[7]=0,L.__data[8]=W.elements[6],L.__data[9]=W.elements[7],L.__data[10]=W.elements[8],L.__data[11]=0):(W.toArray(L.__data,O),O+=se.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(T,b,_,I){let A=T.value,w=b+"_"+_;if(I[w]===void 0)return typeof A=="number"||typeof A=="boolean"?I[w]=A:I[w]=A.clone(),!0;{let R=I[w];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return I[w]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function m(T){let b=T.uniforms,_=0,I=16;for(let w=0,R=b.length;w<R;w++){let M=Array.isArray(b[w])?b[w]:[b[w]];for(let v=0,L=M.length;v<L;v++){let F=M[v],D=Array.isArray(F.value)?F.value:[F.value];for(let O=0,G=D.length;O<G;O++){let W=D[O],se=g(W),K=_%I,le=K%se.boundary,ue=K+le;_+=le,ue!==0&&I-ue<se.storage&&(_+=I-ue),F.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=_,_+=se.storage}}}let A=_%I;return A>0&&(_+=I-A),T.__size=_,T.__cache={},this}function g(T){let b={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(b.boundary=4,b.storage=4):T.isVector2?(b.boundary=8,b.storage=8):T.isVector3||T.isColor?(b.boundary=16,b.storage=12):T.isVector4?(b.boundary=16,b.storage=16):T.isMatrix3?(b.boundary=48,b.storage=48):T.isMatrix4?(b.boundary=64,b.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),b}function x(T){let b=T.target;b.removeEventListener("dispose",x);let _=o.indexOf(b.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let T in s)n.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var jl=class{constructor(e={}){let{canvas:t=cm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,T=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,I=!1;this._outputColorSpace=Ct;let A=0,w=0,R=null,M=-1,v=null,L=new ut,F=new ut,D=null,O=new Oe(0),G=0,W=t.width,se=t.height,K=1,le=null,ue=null,ve=new ut(0,0,W,se),Ne=new ut(0,0,W,se),Ge=!1,nt=new Vr,X=!1,k=!1,te=new Ke,ie=new P,Z=new ut,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Ae(){return R===null?K:1}let C=i;function $(S,B){return t.getContext(S,B)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",pe,!1),C===null){let B="webgl2";if(C=$(B,S),C===null)throw $(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let H,Y,Q,he,q,oe,Ve,Be,E,y,z,ee,ae,ne,Ue,_e,Pe,Le,de,Ee,Xe,Fe,Se,$e;function U(){H=new jM(C),H.init(),Fe=new CS(C,H),Y=new WM(C,H,e,Fe),Q=new ES(C,H),Y.reversedDepthBuffer&&f&&Q.buffers.depth.setReversed(!0),he=new eb(C),q=new dS,oe=new AS(C,H,Q,q,Y,Fe,he),Ve=new qM(_),Be=new JM(_),E=new oy(C),Se=new HM(C,E),y=new $M(C,E,he,Se),z=new nb(C,y,E,he),de=new tb(C,Y,oe),_e=new XM(q),ee=new fS(_,Ve,Be,H,Y,Se,_e),ae=new LS(_,q),ne=new mS,Ue=new MS(H),Le=new VM(_,Ve,Be,Q,z,d,c),Pe=new TS(_,z,Y),$e=new DS(C,he,Y,Q),Ee=new GM(C,H,he),Xe=new QM(C,H,he),he.programs=ee.programs,_.capabilities=Y,_.extensions=H,_.properties=q,_.renderLists=ne,_.shadowMap=Pe,_.state=Q,_.info=he}U();let xe=new Tf(_,C);this.xr=xe,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let S=H.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=H.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(S){S!==void 0&&(K=S,this.setSize(W,se,!1))},this.getSize=function(S){return S.set(W,se)},this.setSize=function(S,B,J=!0){if(xe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=S,se=B,t.width=Math.floor(S*K),t.height=Math.floor(B*K),J===!0&&(t.style.width=S+"px",t.style.height=B+"px"),this.setViewport(0,0,S,B)},this.getDrawingBufferSize=function(S){return S.set(W*K,se*K).floor()},this.setDrawingBufferSize=function(S,B,J){W=S,se=B,K=J,t.width=Math.floor(S*J),t.height=Math.floor(B*J),this.setViewport(0,0,S,B)},this.getCurrentViewport=function(S){return S.copy(L)},this.getViewport=function(S){return S.copy(ve)},this.setViewport=function(S,B,J,j){S.isVector4?ve.set(S.x,S.y,S.z,S.w):ve.set(S,B,J,j),Q.viewport(L.copy(ve).multiplyScalar(K).round())},this.getScissor=function(S){return S.copy(Ne)},this.setScissor=function(S,B,J,j){S.isVector4?Ne.set(S.x,S.y,S.z,S.w):Ne.set(S,B,J,j),Q.scissor(F.copy(Ne).multiplyScalar(K).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(S){Q.setScissorTest(Ge=S)},this.setOpaqueSort=function(S){le=S},this.setTransparentSort=function(S){ue=S},this.getClearColor=function(S){return S.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(S=!0,B=!0,J=!0){let j=0;if(S){let V=!1;if(R!==null){let ge=R.texture.format;V=ge===xl||ge===gl||ge===ml}if(V){let ge=R.texture.type,Te=ge===ni||ge===ps||ge===jr||ge===$r||ge===fl||ge===dl,Ie=Le.getClearColor(),Ce=Le.getClearAlpha(),We=Ie.r,Ye=Ie.g,ze=Ie.b;Te?(m[0]=We,m[1]=Ye,m[2]=ze,m[3]=Ce,C.clearBufferuiv(C.COLOR,0,m)):(g[0]=We,g[1]=Ye,g[2]=ze,g[3]=Ce,C.clearBufferiv(C.COLOR,0,g))}else j|=C.COLOR_BUFFER_BIT}B&&(j|=C.DEPTH_BUFFER_BIT),J&&(j|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),Le.dispose(),ne.dispose(),Ue.dispose(),q.dispose(),Ve.dispose(),Be.dispose(),z.dispose(),Se.dispose(),$e.dispose(),ee.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",li),xe.removeEventListener("sessionend",Rp),As.stop()};function ye(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let S=he.autoReset,B=Pe.enabled,J=Pe.autoUpdate,j=Pe.needsUpdate,V=Pe.type;U(),he.autoReset=S,Pe.enabled=B,Pe.autoUpdate=J,Pe.needsUpdate=j,Pe.type=V}function pe(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function re(S){let B=S.target;B.removeEventListener("dispose",re),De(B)}function De(S){Je(S),q.remove(S)}function Je(S){let B=q.get(S).programs;B!==void 0&&(B.forEach(function(J){ee.releaseProgram(J)}),S.isShaderMaterial&&ee.releaseShaderCache(S))}this.renderBufferDirect=function(S,B,J,j,V,ge){B===null&&(B=ce);let Te=V.isMesh&&V.matrixWorld.determinant()<0,Ie=wx(S,B,J,j,V);Q.setMaterial(j,Te);let Ce=J.index,We=1;if(j.wireframe===!0){if(Ce=y.getWireframeAttribute(J),Ce===void 0)return;We=2}let Ye=J.drawRange,ze=J.attributes.position,it=Ye.start*We,yt=(Ye.start+Ye.count)*We;ge!==null&&(it=Math.max(it,ge.start*We),yt=Math.min(yt,(ge.start+ge.count)*We)),Ce!==null?(it=Math.max(it,0),yt=Math.min(yt,Ce.count)):ze!=null&&(it=Math.max(it,0),yt=Math.min(yt,ze.count));let Ot=yt-it;if(Ot<0||Ot===1/0)return;Se.setup(V,j,Ie,J,Ce);let Et,Mt=Ee;if(Ce!==null&&(Et=E.get(Ce),Mt=Xe,Mt.setIndex(Et)),V.isMesh)j.wireframe===!0?(Q.setLineWidth(j.wireframeLinewidth*Ae()),Mt.setMode(C.LINES)):Mt.setMode(C.TRIANGLES);else if(V.isLine){let He=j.linewidth;He===void 0&&(He=1),Q.setLineWidth(He*Ae()),V.isLineSegments?Mt.setMode(C.LINES):V.isLineLoop?Mt.setMode(C.LINE_LOOP):Mt.setMode(C.LINE_STRIP)}else V.isPoints?Mt.setMode(C.POINTS):V.isSprite&&Mt.setMode(C.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Nr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Mt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(H.get("WEBGL_multi_draw"))Mt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let He=V._multiDrawStarts,Nt=V._multiDrawCounts,lt=V._multiDrawCount,wn=Ce?E.get(Ce).bytesPerElement:1,pr=q.get(j).currentProgram.getUniforms();for(let En=0;En<lt;En++)pr.setValue(C,"_gl_DrawID",En),Mt.render(He[En]/wn,Nt[En])}else if(V.isInstancedMesh)Mt.renderInstances(it,Ot,V.count);else if(J.isInstancedBufferGeometry){let He=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Nt=Math.min(J.instanceCount,He);Mt.renderInstances(it,Ot,Nt)}else Mt.render(it,Ot)};function wt(S,B,J){S.transparent===!0&&S.side===Qt&&S.forceSinglePass===!1?(S.side=nn,S.needsUpdate=!0,ja(S,B,J),S.side=ei,S.needsUpdate=!0,ja(S,B,J),S.side=Qt):ja(S,B,J)}this.compile=function(S,B,J=null){J===null&&(J=S),p=Ue.get(J),p.init(B),b.push(p),J.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),S!==J&&S.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();let j=new Set;return S.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ge=V.material;if(ge)if(Array.isArray(ge))for(let Te=0;Te<ge.length;Te++){let Ie=ge[Te];wt(Ie,J,V),j.add(Ie)}else wt(ge,J,V),j.add(ge)}),p=b.pop(),j},this.compileAsync=function(S,B,J=null){let j=this.compile(S,B,J);return new Promise(V=>{function ge(){if(j.forEach(function(Te){q.get(Te).currentProgram.isReady()&&j.delete(Te)}),j.size===0){V(S);return}setTimeout(ge,10)}H.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let dt=null;function Pi(S){dt&&dt(S)}function li(){As.stop()}function Rp(){As.start()}let As=new zm;As.setAnimationLoop(Pi),typeof self<"u"&&As.setContext(self),this.setAnimationLoop=function(S){dt=S,xe.setAnimationLoop(S),S===null?As.stop():As.start()},xe.addEventListener("sessionstart",li),xe.addEventListener("sessionend",Rp),this.render=function(S,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(B),B=xe.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,B,R),p=Ue.get(S,b.length),p.init(B),b.push(p),te.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),nt.setFromProjectionMatrix(te,Qn,B.reversedDepth),k=this.localClippingEnabled,X=_e.init(this.clippingPlanes,k),x=ne.get(S,T.length),x.init(),T.push(x),xe.enabled===!0&&xe.isPresenting===!0){let ge=_.xr.getDepthSensingMesh();ge!==null&&Ku(ge,B,-1/0,_.sortObjects)}Ku(S,B,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(le,ue),Me=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,Me&&Le.addToRenderList(x,S),this.info.render.frame++,X===!0&&_e.beginShadows();let J=p.state.shadowsArray;Pe.render(J,S,B),X===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=x.opaque,V=x.transmissive;if(p.setupLights(),B.isArrayCamera){let ge=B.cameras;if(V.length>0)for(let Te=0,Ie=ge.length;Te<Ie;Te++){let Ce=ge[Te];Pp(j,V,S,Ce)}Me&&Le.render(S);for(let Te=0,Ie=ge.length;Te<Ie;Te++){let Ce=ge[Te];Ip(x,S,Ce,Ce.viewport)}}else V.length>0&&Pp(j,V,S,B),Me&&Le.render(S),Ip(x,S,B);R!==null&&w===0&&(oe.updateMultisampleRenderTarget(R),oe.updateRenderTargetMipmap(R)),S.isScene===!0&&S.onAfterRender(_,S,B),Se.resetDefaultState(),M=-1,v=null,b.pop(),b.length>0?(p=b[b.length-1],X===!0&&_e.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?x=T[T.length-1]:x=null};function Ku(S,B,J,j){if(S.visible===!1)return;if(S.layers.test(B.layers)){if(S.isGroup)J=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(B);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||nt.intersectsSprite(S)){j&&Z.setFromMatrixPosition(S.matrixWorld).applyMatrix4(te);let Te=z.update(S),Ie=S.material;Ie.visible&&x.push(S,Te,Ie,J,Z.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||nt.intersectsObject(S))){let Te=z.update(S),Ie=S.material;if(j&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Z.copy(S.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Z.copy(Te.boundingSphere.center)),Z.applyMatrix4(S.matrixWorld).applyMatrix4(te)),Array.isArray(Ie)){let Ce=Te.groups;for(let We=0,Ye=Ce.length;We<Ye;We++){let ze=Ce[We],it=Ie[ze.materialIndex];it&&it.visible&&x.push(S,Te,it,J,Z.z,ze)}}else Ie.visible&&x.push(S,Te,Ie,J,Z.z,null)}}let ge=S.children;for(let Te=0,Ie=ge.length;Te<Ie;Te++)Ku(ge[Te],B,J,j)}function Ip(S,B,J,j){let V=S.opaque,ge=S.transmissive,Te=S.transparent;p.setupLightsView(J),X===!0&&_e.setGlobalState(_.clippingPlanes,J),j&&Q.viewport(L.copy(j)),V.length>0&&Ja(V,B,J),ge.length>0&&Ja(ge,B,J),Te.length>0&&Ja(Te,B,J),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function Pp(S,B,J,j){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new pi(1,1,{generateMipmaps:!0,type:H.has("EXT_color_buffer_half_float")||H.has("EXT_color_buffer_float")?ms:ni,minFilter:ti,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let ge=p.state.transmissionRenderTarget[j.id],Te=j.viewport||L;ge.setSize(Te.z*_.transmissionResolutionScale,Te.w*_.transmissionResolutionScale);let Ie=_.getRenderTarget(),Ce=_.getActiveCubeFace(),We=_.getActiveMipmapLevel();_.setRenderTarget(ge),_.getClearColor(O),G=_.getClearAlpha(),G<1&&_.setClearColor(16777215,.5),_.clear(),Me&&Le.render(J);let Ye=_.toneMapping;_.toneMapping=Ki;let ze=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),X===!0&&_e.setGlobalState(_.clippingPlanes,j),Ja(S,J,j),oe.updateMultisampleRenderTarget(ge),oe.updateRenderTargetMipmap(ge),H.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let yt=0,Ot=B.length;yt<Ot;yt++){let Et=B[yt],Mt=Et.object,He=Et.geometry,Nt=Et.material,lt=Et.group;if(Nt.side===Qt&&Mt.layers.test(j.layers)){let wn=Nt.side;Nt.side=nn,Nt.needsUpdate=!0,Lp(Mt,J,j,He,Nt,lt),Nt.side=wn,Nt.needsUpdate=!0,it=!0}}it===!0&&(oe.updateMultisampleRenderTarget(ge),oe.updateRenderTargetMipmap(ge))}_.setRenderTarget(Ie,Ce,We),_.setClearColor(O,G),ze!==void 0&&(j.viewport=ze),_.toneMapping=Ye}function Ja(S,B,J){let j=B.isScene===!0?B.overrideMaterial:null;for(let V=0,ge=S.length;V<ge;V++){let Te=S[V],Ie=Te.object,Ce=Te.geometry,We=Te.group,Ye=Te.material;Ye.allowOverride===!0&&j!==null&&(Ye=j),Ie.layers.test(J.layers)&&Lp(Ie,B,J,Ce,Ye,We)}}function Lp(S,B,J,j,V,ge){S.onBeforeRender(_,B,J,j,V,ge),S.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),V.onBeforeRender(_,B,J,j,S,ge),V.transparent===!0&&V.side===Qt&&V.forceSinglePass===!1?(V.side=nn,V.needsUpdate=!0,_.renderBufferDirect(J,B,j,V,S,ge),V.side=ei,V.needsUpdate=!0,_.renderBufferDirect(J,B,j,V,S,ge),V.side=Qt):_.renderBufferDirect(J,B,j,V,S,ge),S.onAfterRender(_,B,J,j,V,ge)}function ja(S,B,J){B.isScene!==!0&&(B=ce);let j=q.get(S),V=p.state.lights,ge=p.state.shadowsArray,Te=V.state.version,Ie=ee.getParameters(S,V.state,ge,B,J),Ce=ee.getProgramCacheKey(Ie),We=j.programs;j.environment=S.isMeshStandardMaterial?B.environment:null,j.fog=B.fog,j.envMap=(S.isMeshStandardMaterial?Be:Ve).get(S.envMap||j.environment),j.envMapRotation=j.environment!==null&&S.envMap===null?B.environmentRotation:S.envMapRotation,We===void 0&&(S.addEventListener("dispose",re),We=new Map,j.programs=We);let Ye=We.get(Ce);if(Ye!==void 0){if(j.currentProgram===Ye&&j.lightsStateVersion===Te)return Np(S,Ie),Ye}else Ie.uniforms=ee.getUniforms(S),S.onBeforeCompile(Ie,_),Ye=ee.acquireProgram(Ie,Ce),We.set(Ce,Ye),j.uniforms=Ie.uniforms;let ze=j.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(ze.clippingPlanes=_e.uniform),Np(S,Ie),j.needsLights=Ax(S),j.lightsStateVersion=Te,j.needsLights&&(ze.ambientLightColor.value=V.state.ambient,ze.lightProbe.value=V.state.probe,ze.directionalLights.value=V.state.directional,ze.directionalLightShadows.value=V.state.directionalShadow,ze.spotLights.value=V.state.spot,ze.spotLightShadows.value=V.state.spotShadow,ze.rectAreaLights.value=V.state.rectArea,ze.ltc_1.value=V.state.rectAreaLTC1,ze.ltc_2.value=V.state.rectAreaLTC2,ze.pointLights.value=V.state.point,ze.pointLightShadows.value=V.state.pointShadow,ze.hemisphereLights.value=V.state.hemi,ze.directionalShadowMap.value=V.state.directionalShadowMap,ze.directionalShadowMatrix.value=V.state.directionalShadowMatrix,ze.spotShadowMap.value=V.state.spotShadowMap,ze.spotLightMatrix.value=V.state.spotLightMatrix,ze.spotLightMap.value=V.state.spotLightMap,ze.pointShadowMap.value=V.state.pointShadowMap,ze.pointShadowMatrix.value=V.state.pointShadowMatrix),j.currentProgram=Ye,j.uniformsList=null,Ye}function Dp(S){if(S.uniformsList===null){let B=S.currentProgram.getUniforms();S.uniformsList=so.seqWithValue(B.seq,S.uniforms)}return S.uniformsList}function Np(S,B){let J=q.get(S);J.outputColorSpace=B.outputColorSpace,J.batching=B.batching,J.batchingColor=B.batchingColor,J.instancing=B.instancing,J.instancingColor=B.instancingColor,J.instancingMorph=B.instancingMorph,J.skinning=B.skinning,J.morphTargets=B.morphTargets,J.morphNormals=B.morphNormals,J.morphColors=B.morphColors,J.morphTargetsCount=B.morphTargetsCount,J.numClippingPlanes=B.numClippingPlanes,J.numIntersection=B.numClipIntersection,J.vertexAlphas=B.vertexAlphas,J.vertexTangents=B.vertexTangents,J.toneMapping=B.toneMapping}function wx(S,B,J,j,V){B.isScene!==!0&&(B=ce),oe.resetTextureUnits();let ge=B.fog,Te=j.isMeshStandardMaterial?B.environment:null,Ie=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:tn,Ce=(j.isMeshStandardMaterial?Be:Ve).get(j.envMap||Te),We=j.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Ye=!!J.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),ze=!!J.morphAttributes.position,it=!!J.morphAttributes.normal,yt=!!J.morphAttributes.color,Ot=Ki;j.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ot=_.toneMapping);let Et=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Mt=Et!==void 0?Et.length:0,He=q.get(j),Nt=p.state.lights;if(X===!0&&(k===!0||S!==v)){let dn=S===v&&j.id===M;_e.setState(j,S,dn)}let lt=!1;j.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Nt.state.version||He.outputColorSpace!==Ie||V.isBatchedMesh&&He.batching===!1||!V.isBatchedMesh&&He.batching===!0||V.isBatchedMesh&&He.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&He.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&He.instancing===!1||!V.isInstancedMesh&&He.instancing===!0||V.isSkinnedMesh&&He.skinning===!1||!V.isSkinnedMesh&&He.skinning===!0||V.isInstancedMesh&&He.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&He.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&He.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&He.instancingMorph===!1&&V.morphTexture!==null||He.envMap!==Ce||j.fog===!0&&He.fog!==ge||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==_e.numPlanes||He.numIntersection!==_e.numIntersection)||He.vertexAlphas!==We||He.vertexTangents!==Ye||He.morphTargets!==ze||He.morphNormals!==it||He.morphColors!==yt||He.toneMapping!==Ot||He.morphTargetsCount!==Mt)&&(lt=!0):(lt=!0,He.__version=j.version);let wn=He.currentProgram;lt===!0&&(wn=ja(j,B,V));let pr=!1,En=!1,bo=!1,Ut=wn.getUniforms(),Fn=He.uniforms;if(Q.useProgram(wn.program)&&(pr=!0,En=!0,bo=!0),j.id!==M&&(M=j.id,En=!0),pr||v!==S){Q.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Ut.setValue(C,"projectionMatrix",S.projectionMatrix),Ut.setValue(C,"viewMatrix",S.matrixWorldInverse);let vn=Ut.map.cameraPosition;vn!==void 0&&vn.setValue(C,ie.setFromMatrixPosition(S.matrixWorld)),Y.logarithmicDepthBuffer&&Ut.setValue(C,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ut.setValue(C,"isOrthographic",S.isOrthographicCamera===!0),v!==S&&(v=S,En=!0,bo=!0)}if(V.isSkinnedMesh){Ut.setOptional(C,V,"bindMatrix"),Ut.setOptional(C,V,"bindMatrixInverse");let dn=V.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),Ut.setValue(C,"boneTexture",dn.boneTexture,oe))}V.isBatchedMesh&&(Ut.setOptional(C,V,"batchingTexture"),Ut.setValue(C,"batchingTexture",V._matricesTexture,oe),Ut.setOptional(C,V,"batchingIdTexture"),Ut.setValue(C,"batchingIdTexture",V._indirectTexture,oe),Ut.setOptional(C,V,"batchingColorTexture"),V._colorsTexture!==null&&Ut.setValue(C,"batchingColorTexture",V._colorsTexture,oe));let On=J.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&de.update(V,J,wn),(En||He.receiveShadow!==V.receiveShadow)&&(He.receiveShadow=V.receiveShadow,Ut.setValue(C,"receiveShadow",V.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Fn.envMap.value=Ce,Fn.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&B.environment!==null&&(Fn.envMapIntensity.value=B.environmentIntensity),En&&(Ut.setValue(C,"toneMappingExposure",_.toneMappingExposure),He.needsLights&&Ex(Fn,bo),ge&&j.fog===!0&&ae.refreshFogUniforms(Fn,ge),ae.refreshMaterialUniforms(Fn,j,K,se,p.state.transmissionRenderTarget[S.id]),so.upload(C,Dp(He),Fn,oe)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(so.upload(C,Dp(He),Fn,oe),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ut.setValue(C,"center",V.center),Ut.setValue(C,"modelViewMatrix",V.modelViewMatrix),Ut.setValue(C,"normalMatrix",V.normalMatrix),Ut.setValue(C,"modelMatrix",V.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let dn=j.uniformsGroups;for(let vn=0,Zu=dn.length;vn<Zu;vn++){let Cs=dn[vn];$e.update(Cs,wn),$e.bind(Cs,wn)}}return wn}function Ex(S,B){S.ambientLightColor.needsUpdate=B,S.lightProbe.needsUpdate=B,S.directionalLights.needsUpdate=B,S.directionalLightShadows.needsUpdate=B,S.pointLights.needsUpdate=B,S.pointLightShadows.needsUpdate=B,S.spotLights.needsUpdate=B,S.spotLightShadows.needsUpdate=B,S.rectAreaLights.needsUpdate=B,S.hemisphereLights.needsUpdate=B}function Ax(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(S,B,J){let j=q.get(S);j.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),q.get(S.texture).__webglTexture=B,q.get(S.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:J,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,B){let J=q.get(S);J.__webglFramebuffer=B,J.__useDefaultFramebuffer=B===void 0};let Cx=C.createFramebuffer();this.setRenderTarget=function(S,B=0,J=0){R=S,A=B,w=J;let j=!0,V=null,ge=!1,Te=!1;if(S){let Ce=q.get(S);if(Ce.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(C.FRAMEBUFFER,null),j=!1;else if(Ce.__webglFramebuffer===void 0)oe.setupRenderTarget(S);else if(Ce.__hasExternalTextures)oe.rebindTextures(S,q.get(S.texture).__webglTexture,q.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let ze=S.depthTexture;if(Ce.__boundDepthTexture!==ze){if(ze!==null&&q.has(ze)&&(S.width!==ze.image.width||S.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(S)}}let We=S.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Te=!0);let Ye=q.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ye[B])?V=Ye[B][J]:V=Ye[B],ge=!0):S.samples>0&&oe.useMultisampledRTT(S)===!1?V=q.get(S).__webglMultisampledFramebuffer:Array.isArray(Ye)?V=Ye[J]:V=Ye,L.copy(S.viewport),F.copy(S.scissor),D=S.scissorTest}else L.copy(ve).multiplyScalar(K).floor(),F.copy(Ne).multiplyScalar(K).floor(),D=Ge;if(J!==0&&(V=Cx),Q.bindFramebuffer(C.FRAMEBUFFER,V)&&j&&Q.drawBuffers(S,V),Q.viewport(L),Q.scissor(F),Q.setScissorTest(D),ge){let Ce=q.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ce.__webglTexture,J)}else if(Te){let Ce=B;for(let We=0;We<S.textures.length;We++){let Ye=q.get(S.textures[We]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+We,Ye.__webglTexture,J,Ce)}}else if(S!==null&&J!==0){let Ce=q.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ce.__webglTexture,J)}M=-1},this.readRenderTargetPixels=function(S,B,J,j,V,ge,Te,Ie=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=q.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Te!==void 0&&(Ce=Ce[Te]),Ce){Q.bindFramebuffer(C.FRAMEBUFFER,Ce);try{let We=S.textures[Ie],Ye=We.format,ze=We.type;if(!Y.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Y.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=S.width-j&&J>=0&&J<=S.height-V&&(S.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ie),C.readPixels(B,J,j,V,Fe.convert(Ye),Fe.convert(ze),ge))}finally{let We=R!==null?q.get(R).__webglFramebuffer:null;Q.bindFramebuffer(C.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(S,B,J,j,V,ge,Te,Ie=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=q.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Te!==void 0&&(Ce=Ce[Te]),Ce)if(B>=0&&B<=S.width-j&&J>=0&&J<=S.height-V){Q.bindFramebuffer(C.FRAMEBUFFER,Ce);let We=S.textures[Ie],Ye=We.format,ze=We.type;if(!Y.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Y.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,it),C.bufferData(C.PIXEL_PACK_BUFFER,ge.byteLength,C.STREAM_READ),S.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ie),C.readPixels(B,J,j,V,Fe.convert(Ye),Fe.convert(ze),0);let yt=R!==null?q.get(R).__webglFramebuffer:null;Q.bindFramebuffer(C.FRAMEBUFFER,yt);let Ot=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await lm(C,Ot,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,it),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ge),C.deleteBuffer(it),C.deleteSync(Ot),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,B=null,J=0){let j=Math.pow(2,-J),V=Math.floor(S.image.width*j),ge=Math.floor(S.image.height*j),Te=B!==null?B.x:0,Ie=B!==null?B.y:0;oe.setTexture2D(S,0),C.copyTexSubImage2D(C.TEXTURE_2D,J,0,0,Te,Ie,V,ge),Q.unbindTexture()};let Rx=C.createFramebuffer(),Ix=C.createFramebuffer();this.copyTextureToTexture=function(S,B,J=null,j=null,V=0,ge=null){ge===null&&(V!==0?(Nr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ge=V,V=0):ge=0);let Te,Ie,Ce,We,Ye,ze,it,yt,Ot,Et=S.isCompressedTexture?S.mipmaps[ge]:S.image;if(J!==null)Te=J.max.x-J.min.x,Ie=J.max.y-J.min.y,Ce=J.isBox3?J.max.z-J.min.z:1,We=J.min.x,Ye=J.min.y,ze=J.isBox3?J.min.z:0;else{let On=Math.pow(2,-V);Te=Math.floor(Et.width*On),Ie=Math.floor(Et.height*On),S.isDataArrayTexture?Ce=Et.depth:S.isData3DTexture?Ce=Math.floor(Et.depth*On):Ce=1,We=0,Ye=0,ze=0}j!==null?(it=j.x,yt=j.y,Ot=j.z):(it=0,yt=0,Ot=0);let Mt=Fe.convert(B.format),He=Fe.convert(B.type),Nt;B.isData3DTexture?(oe.setTexture3D(B,0),Nt=C.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(oe.setTexture2DArray(B,0),Nt=C.TEXTURE_2D_ARRAY):(oe.setTexture2D(B,0),Nt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,B.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,B.unpackAlignment);let lt=C.getParameter(C.UNPACK_ROW_LENGTH),wn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),pr=C.getParameter(C.UNPACK_SKIP_PIXELS),En=C.getParameter(C.UNPACK_SKIP_ROWS),bo=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Et.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Et.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,We),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ye),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ze);let Ut=S.isDataArrayTexture||S.isData3DTexture,Fn=B.isDataArrayTexture||B.isData3DTexture;if(S.isDepthTexture){let On=q.get(S),dn=q.get(B),vn=q.get(On.__renderTarget),Zu=q.get(dn.__renderTarget);Q.bindFramebuffer(C.READ_FRAMEBUFFER,vn.__webglFramebuffer),Q.bindFramebuffer(C.DRAW_FRAMEBUFFER,Zu.__webglFramebuffer);for(let Cs=0;Cs<Ce;Cs++)Ut&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,q.get(S).__webglTexture,V,ze+Cs),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,q.get(B).__webglTexture,ge,Ot+Cs)),C.blitFramebuffer(We,Ye,Te,Ie,it,yt,Te,Ie,C.DEPTH_BUFFER_BIT,C.NEAREST);Q.bindFramebuffer(C.READ_FRAMEBUFFER,null),Q.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(V!==0||S.isRenderTargetTexture||q.has(S)){let On=q.get(S),dn=q.get(B);Q.bindFramebuffer(C.READ_FRAMEBUFFER,Rx),Q.bindFramebuffer(C.DRAW_FRAMEBUFFER,Ix);for(let vn=0;vn<Ce;vn++)Ut?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,On.__webglTexture,V,ze+vn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,On.__webglTexture,V),Fn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,dn.__webglTexture,ge,Ot+vn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,dn.__webglTexture,ge),V!==0?C.blitFramebuffer(We,Ye,Te,Ie,it,yt,Te,Ie,C.COLOR_BUFFER_BIT,C.NEAREST):Fn?C.copyTexSubImage3D(Nt,ge,it,yt,Ot+vn,We,Ye,Te,Ie):C.copyTexSubImage2D(Nt,ge,it,yt,We,Ye,Te,Ie);Q.bindFramebuffer(C.READ_FRAMEBUFFER,null),Q.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Fn?S.isDataTexture||S.isData3DTexture?C.texSubImage3D(Nt,ge,it,yt,Ot,Te,Ie,Ce,Mt,He,Et.data):B.isCompressedArrayTexture?C.compressedTexSubImage3D(Nt,ge,it,yt,Ot,Te,Ie,Ce,Mt,Et.data):C.texSubImage3D(Nt,ge,it,yt,Ot,Te,Ie,Ce,Mt,He,Et):S.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ge,it,yt,Te,Ie,Mt,He,Et.data):S.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ge,it,yt,Et.width,Et.height,Mt,Et.data):C.texSubImage2D(C.TEXTURE_2D,ge,it,yt,Te,Ie,Mt,He,Et);C.pixelStorei(C.UNPACK_ROW_LENGTH,lt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,wn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,pr),C.pixelStorei(C.UNPACK_SKIP_ROWS,En),C.pixelStorei(C.UNPACK_SKIP_IMAGES,bo),ge===0&&B.generateMipmaps&&C.generateMipmap(Nt),Q.unbindTexture()},this.initRenderTarget=function(S){q.get(S).__webglFramebuffer===void 0&&oe.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?oe.setTextureCube(S,0):S.isData3DTexture?oe.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?oe.setTexture2DArray(S,0):oe.setTexture2D(S,0),Q.unbindTexture()},this.resetState=function(){A=0,w=0,R=null,Q.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var fe={ready:!1,phase:"menu",mode:0,level:1,unlocked:1,clock:0,resumeIn:0,fallTime:0,fallKind:0,launchTime:-1},Vn={distance:0,side:0,height:0,pace:0,steps:0,airborne:!1,jumpAt:0,sinceLanding:10,turn:0,tilt:0,lean:0,crouch:0,drive:0,before:null},ke={wallet:0,owned:1,finish:0,difficulty:1,sound:!0,quality:1,region:0,falls:0,hole:10+Math.floor(21*Math.random()),cam:0,haptics:!0,mode:0,learned:{},medals:{},launched:0};try{fe.level=fe.unlocked=Math.max(1,Math.min(1e6,parseInt(localStorage.hwStage)||1)),Object.assign(ke,JSON.parse(localStorage.hwRunner||"{}"))}catch{}function Ln(){try{localStorage.hwStage=fe.unlocked,localStorage.hwRunner=JSON.stringify(ke)}catch{}}var Xm=n=>n==="right"?"left":n,qm=n=>!!ke.learned[Xm(n)];function Ym(n){let e=Xm(n);e!=="sled"&&!ke.learned[e]&&(ke.learned[e]=1,Ln())}var wa=()=>fe.mode===1?ke.region:Math.floor((fe.level-1)/5)%3,gs=()=>ke.cam===1?1:0;var Ef=new Map;function Ql(n){return Ef.has(n)||Ef.set(n,NS(n)),Ef.get(n)}async function NS(n){let e=n+".mesh",t=to;t.itemStart(e);let i=await fetch(e);if(!i.ok)throw Error("Missing "+n);let s=await i.arrayBuffer();t.itemEnd(e);let[r,o]=new Uint32Array(s,0,2);if(r>=65536||o>3e5||s.byteLength!==8+20*r+2*o)throw Error("Invalid model");let a=new Float32Array(s,8,r*5),c=new Int8Array(s,8,r*20),l=new Uint8Array(s,8,r*20),u=new Float32Array(r*3),h=new Int8Array(r*3),f=new Uint8Array(r*3);for(let m=0;m<r;m++)for(let g=0;g<3;g++)u[m*3+g]=a[m*5+g],h[m*3+g]=c[m*20+12+g],f[m*3+g]=l[m*20+16+g];let d=new Rt;return d.setIndex(new at(new Uint16Array(s,8+r*20,o),1)),d.setAttribute("position",new at(u,3)),d.setAttribute("normal",new at(h,3,!0)),d.setAttribute("color",new at(f,3,!0)),d}var eu=()=>new Yt({vertexColors:!0,metalness:.47,roughness:.34,side:Qt});var{sin:Ea,PI:Aa,max:Af,min:Km}=Math,ii=Tt.smoothstep,Hn=new At,un,ri,Lf,Cf,ln=0,Rf=!1,If,Zm=new P,Jm=new P,si=new P,Ca=new P,jm=new P,$m=new vt,Qm=new vt,Ra=new vt,Pf=new $t,eg={},tg=[],US=new P(0,1,0),FS=async n=>new ht(await Ql(n),eu()),OS=new Gt;function bi(n,e,t,i,s,r,o,a,c=!1){let l=c?new Ht({color:e}):new Yt({color:e,roughness:.4,metalness:.52}),u=new ht(OS,l);u.position.set(t,i,s),u.scale.set(r,o,a),n.add(u)}async function ng(n,e,t){ri=e,Lf=t,[un,Cf]=await Promise.all(["rocket","Rover"].map(FS)),n.add(un,Hn),Hn.add(Cf),Cf.position.set(-5.3,.3,-4.6),bi(Hn,4670530,-5.43,.02,0,2.58,.56,18.2);for(let i of[-1,1]){bi(Hn,14163500,-5.43+1.19*i,.3,0,.1,.05,18.2),bi(Hn,5855318,0,-5.25,3.72*i,8.2,10.4,1.74),bi(Hn,3288619,0,-.35,3.72*i,8.5,.56,1.98);for(let s of[-1,1])bi(Hn,5394509,-5.43+.95*i,-5.5,7.9*s,.55,11,.69)}un.visible=Hn.visible=!1,bi(un,2566450,-4.62,20.5,0,.62,3,2.28),bi(un,527117,-4.97,20.5,0,.12,2.47,1.82),bi(un,4342600,-5.58,19.36,0,2.22,.21,2.38);for(let i of[-1,1]){bi(un,12450559,-5.03,20.5,.99*i,.06,2.6,.09,!0),bi(un,16736273,-5.63,19.51,1.11*i,2.05,.08,.12);let s=new At;s.position.set(0,-1.65,1.7*i),tg.push(s),un.add(s);for(let[r,o,a,c]of[[1.8,23,.2,6393343],[1.18,19,.54,9823999],[.79,12,1,16777215]]){let l=new ht(new mi(r,.01,o,20),new Ht({color:c,transparent:!0,opacity:a,blending:xa,depthWrite:!1}));l.position.y=-o*.5,s.add(l)}}}function ig({remaining:n,elapsed:e,clock:t,body:i,camera:s,lane:r,x:o}){if(!Number.isFinite(n)||n>92){un.visible=Hn.visible=!1,ln=0,Rf=!1;return}ln||(ln=r<2?-1:1);let a=Af(0,e-1.58),c=ii(a,0,.25),l=4.7*a*a,u=-3.5-Af(0,n-7);if(un.visible=Hn.visible=!0,un.position.set(ln*12.5,-19.5+l,u),un.rotation.y=ln>0?0:Aa,Hn.position.set(ln*12.5,-19.5,u),Hn.rotation.y=un.rotation.y,tg.forEach((_,I)=>{_.visible=c>0,_.scale.y=.02+c*(1+.07*Ea(43*e+I))}),Jm.set(ln*6.9,.79,u),e<0){let _=1-ii(n,7,24);if(!i&&_>0){let I=1-ii(s.aspect,.54,1.45);s.position.z+=_*(2.7+5.16*I),s.position.y+=_*1.5,s.position.x+=_*ln*1.6,s.getWorldDirection(Ca).multiplyScalar(9).add(s.position),s.lookAt(Ca.lerp(si.set((ln*6.9+o)*.5,1.06,-1.8),_)),s.updateMatrixWorld(),si.copy(ri.position).applyMatrix4(s.matrixWorldInverse);let A=Math.atan2(si.x,-si.z),w=.6*Math.atan(Math.tan(s.fov*Aa/360)*s.aspect);Math.abs(A)>w&&s.rotateOnWorldAxis(US,Math.sign(A)*w-A)}return}if(!Rf){Rf=!0,If=s.fov,jm.copy(s.position),Qm.copy(s.quaternion),Zm.copy(ri.position),$m.copy(ri.quaternion);for(let[_,I]of Object.entries(Lf))eg[_]=I.quaternion.clone()}let h=ii(e,0,.15),f=Km(1,Af(0,(e-.13)/1.25)),d=Ea(f*Aa),m=Ea(Aa*Km(e/.13,1)),g=ii(e,1.38,1.85),x=ii(e,1.28,1.46)*(1-ii(e,1.46,1.8));ri.position.lerpVectors(Zm,Jm,f),ri.position.y+=5.7*f*(1-f)+l-.2*m-.18*x,ri.position.x+=ln*1.3*g,ri.visible=g<.94,ri.quaternion.slerpQuaternions($m,Ra.setFromEuler(Pf.set(0,ln>0?0:Aa,0)),ii(f,0,1));function p(_,I,A,w){Lf[_].quaternion.slerpQuaternions(eg[_],Ra.setFromEuler(Pf.set(I,A,w)),h)}p("Chest",.21*ln*d,0,-.14-.38*x-.3*m),p("Skull",0,-ln*.4*d,.13);for(let _=0;_<2;_++){let I=2*_-1,A=.28+d*(.74+I*.29)+x*.4+m*.46;p("Thigh"+_,.09*I,0,A+I*d*.25),p("Shin"+_,0,0,-2*A),p("Shoe"+_,0,0,A),p("Upper"+_,-I*(.58+.58*d-.38*g),0,.35+.7*d+.5*g-.93*m),p("Lower"+_,0,0,.5)}let T=ii(e,0,.64),b=ii(e,1.12,4.1);if(i)si.copy(ri.position),si.x+=ln*(.18-2.15*g),si.y+=.42+.01*Ea(e*42)*c,Ra.setFromEuler(Pf.set(-.28-1.12*b,ln*(-.96*f+2.44*g),.04*Ea(12*e)*c,"YXZ"));else{Ca.copy(ri.position).lerp(si.copy(un.position).setY(un.position.y+17.7),b);let _=1+.3*(1-ii(s.aspect,.55,1.45));si.set(-ln*(5.6+2.5*b),2.15-18.9*b,(7.7+45*b)*_).add(Ca),s.position.copy(si),s.lookAt(Ca),Ra.copy(s.quaternion)}s.position.lerpVectors(jm,si,T),s.quaternion.slerpQuaternions(Qm,Ra,T),s.fov=If+(i?0:61-If)*T,s.updateProjectionMatrix()}var It={title:"Farstride",robot:"Tavi",truck:"Ridgeback",rocket:"Wayfarer",worlds:["Jezero Rim","Noctis Maze","Caloris Basin"],modes:["Missions","Endless"],difficulty:["Chill","Standard","Extreme"],coats:["Pearl White","Ultra Red","Deep Blue","Solar Gold","Stealth Black"],power:["","Magnet","Double Score","Jet Boost","Wayfarer Flight"],streak:"Overdrive",glider:"Glider",signs:["LAUNCH","FOUNDRY","DEPOT","RELAY"],support:"https://github.com/PaulElon/highwire-play/issues",description:"Run with Tavi across a Martian canyon. Switch lanes, jump obstacles and duck under gates in Missions and Endless."},sg={crate:"Jump the battery pack",scanner:"Duck under the charging arch",array:"Dodge the booster",hauler:"Dodge the hauler or find a ramp",ramp:"Run up the transporter ramp",shuttle:"Leave the red wire before the "+It.truck+" arrives",pulse:"Jump the power surge",split:"Jump the launch trench",clamp:"Leave the wire the carriage marks",duct:"Stay low under the horizontal booster",wings:"Avoid the unfolded solar wings",piston:"Dodge the hydraulic press",broken:"Leave the deluge trench",beam:"Jump or duck the lifting arm",sensor:"Jump the charging cable"};function tu(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new Rt,l=0;for(let u=0;u<n.length;++u){let h=n[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0,h=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=n[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=rg(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let g=0;g<o[u].length;++g)d.push(o[u][g][f]);let m=rg(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}return c}function rg(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new at(o,t,i),c=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<t;m++){let g=u.getComponent(f,m);a.setComponent(f+h,m,g)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function Df(n,e){if(e===Qh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===eo||e===Sa){let t=n.getIndex();if(t===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===eo)for(let o=1;o<=i;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var{PI:rt,sin:BS,cos:kS}=Math,N={white:15921903,steel:12830926,grey:8225675,iron:3883080,dark:1447964,glass:1054752,red:14883115,blue:1851270,cell:2377342,gold:16761402,bronze:9067066,amber:16758062,cyan:3725055,green:6160288,hot:16722458,violet:12946431},nu=new Yt({vertexColors:!0,roughness:.42,metalness:.28});nu.onBeforeCompile=n=>{n.vertexShader=`attribute float lit;varying float vLit;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vLit=lit;`),n.fragmentShader=`varying float vLit;
`+n.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vColor.rgb*vLit;`)};var Ia=new St,og=new Oe,zS={X:"04 20|24 00",2:"04 24 22 02 00 20"},Nf=class{constructor(){this.parts=[],this.base=new Ke}add(e,t,i=0,s=0,r=0,o=1,a=1,c=1,l=0,u=0,h=0,f=0){Ia.position.set(i,s,r),Ia.rotation.set(l,u,h),Ia.scale.set(o,a,c),Ia.updateMatrix();let d=e.index?e.toNonIndexed():e;d.deleteAttribute("uv"),d.clearGroups(),d.applyMatrix4(Ia.matrix).applyMatrix4(this.base);let m=d.attributes.position.count,g=new Float32Array(m*3);og.setHex(t);for(let x=0;x<m;x++)og.toArray(g,x*3);return d.setAttribute("color",new at(g,3)),d.setAttribute("lit",new at(new Float32Array(m).fill(f),1)),this.parts.push(d),this}box(e,t,i,s,r,o,a,c=0,l=0,u=0){return this.add(new Gt,e,t,i,s,r,o,a,c,l,u)}glow(e,t,i,s,r,o,a,c=0,l=0,u=0,h=1.1){return this.add(new Gt,e,t,i,s,r,o,a,c,l,u,h)}cyl(e,t,i,s,r,o,a,c=14,l=0,u=0,h=0){return this.add(new mi(r,o,a,c),e,t,i,s,1,1,1,l,0,u,h)}ball(e,t,i,s,r,o=r,a=r,c=0,l=12){return this.add(new fs(1,l,Math.max(6,l-4)),e,t,i,s,r,o,a,0,0,0,c)}ring(e,t,i,s,r,o,a=2*rt,c=0,l=0,u=0,h=0){return this.add(new ca(r,o,6,24,a),e,t,i,s,1,1,1,c,l,u,h)}lathe(e,t,i=0,s=0,r=0,o=16,a=0){return this.add(new qr(t.map(c=>new me(...c)),o),e,i,s,r,1,1,1,0,0,0,a)}slab(e,t,i,s,r,o,a=0){let c=new Xr(new Xs(t.map(l=>new me(...l))),{depth:o,bevelEnabled:!1});return c.translate(0,0,-o/2),this.add(c,e,i,s,r,1,1,1,0,0,0,a)}side(e,t,i,s,r=0){let o=new Xr(new Xs(t.map(([a,c])=>new me(-a,c))),{depth:s,bevelEnabled:!1});return o.translate(0,0,-s/2),o.rotateY(rt/2),this.add(o,e,i,0,0,1,1,1,0,0,0,r)}bar(e,t,i,s,r,o,a,c=a,l=0){return this.add(new Gt,e,(t+s)/2,(i+r)/2,o,Math.hypot(s-t,r-i)+a*.6,a,c,0,0,Math.atan2(r-i,s-t),l)}rod(e,t,i,s,r=0){let o=new P(...t),a=new P(...i),c=a.clone().sub(o),l=o.add(a).multiplyScalar(.5),u=new Gt(s,c.length(),s).applyQuaternion(new vt().setFromUnitVectors(new P(0,1,0),c.normalize()));return this.add(u,e,l.x,l.y,l.z,1,1,1,0,0,0,r)}text(e,t,i,s,r,o,a=0){let c=o/4,l=c*3.6,u=i-(t.length*l-c*1.6)/2;return[...t].forEach((h,f)=>{for(let d of zS[h].split("|")){let m=d.split(" ").map(g=>[u+f*l+g[0]*c,s-o/2+g[1]*c]);for(let g=1;g<m.length;g++)this.bar(e,...m[g-1],...m[g],r,c*.62,c*.3,a)}}),this}chev(e,t,i,s,r,o=.2){for(let a of[-1,1])this.glow(e,t+a*o*.42,i,s,o,o*.3,.03,0,0,-a*r*.6);return this}within(e,t,i,s,r,o,a,c){let l=this.base,u=new St;return u.position.set(e,t,i),u.rotation.set(s,r,o),u.scale.setScalar(a),u.updateMatrix(),this.base=l.clone().multiply(u.matrix),c(this),this.base=l,this}done(){let e=tu(this.parts);return this.parts.forEach(t=>t.dispose()),e.computeBoundingSphere(),e}},ft=n=>{let e=new Nf;return n(e),e.done()},oo=n=>new ht(n,nu);function cg(n,e,t,i=!0,s=14){let r=t*.74;n.cyl(N.white,0,r*.5+.04*t,0,e,e,r-.04*t,s),n.cyl(N.dark,0,t*.47,0,e*1.02,e*1.02,t*.09,s),n.cyl(N.grey,0,t*.12,0,e*1.01,e*1.01,t*.1,s),n.cyl(N.dark,0,t*.03,0,e*.8,e*.95,t*.06,s),n.lathe(N.white,[[e,r],[e*1.3,r+t*.04],[e*1.3,t*.86],[e*1.12,t*.92],[e*.7,t*.97],[0,t]],0,0,0,s);for(let o=0;o<4;o++){let a=o*rt/2+rt/4,c=kS(a),l=BS(a);n.box(N.iron,c*e*1.35,t*.49,l*e*1.35,e*.8,t*.012,e*.7,0,-a,0),i&&n.rod(N.dark,[c*e*.9,t*.17,l*e*.9],[c*e*1.75,0,l*e*1.75],e*.28)}return n}function VS(n,e,t,i=16){n.lathe(N.steel,[[0,0],[e,0],[e,t*.72],[e*.86,t*.84],[e*.5,t*.94],[0,t]],0,0,0,i),n.add(new qr([[e*1.02,t*.02],[e*1.02,t*.72],[e*.88,t*.84],[e*.52,t*.94],[0,t*1.002]].map(s=>new me(...s)),i/2,rt*.6,rt*.8),N.dark);for(let s of[-1,1])n.slab(N.dark,[[s*e*.9,t*.02],[s*e*1.9,t*.02],[s*e*1.8,t*.2],[s*e*.9,t*.3]],0,0,0,e*.14),n.slab(N.dark,[[s*e*.8,t*.74],[s*e*1.5,t*.76],[s*e*1.3,t*.84],[s*e*.6,t*.9]],0,0,0,e*.12);for(let s=1;s<8;s++)n.cyl(N.grey,0,t*s*.09,0,e*1.008,e*1.008,t*.004,i);return n}function lg(n,e,t,i=!0){let s=i?t*.42:0;if(i){n.cyl(N.white,0,s/2,0,e,e,s,16),n.add(new mi(e*1.02,e*1.02,s*.86,10,1,!0,rt*.7,rt*.8),N.cell,0,s/2,0);for(let o of[-1,1])n.slab(N.dark,[[o*e*.95,0],[o*e*1.35,0],[o*e*.95,s*.7]],0,0,0,e*.1)}let r=t-s;n.cyl(N.dark,0,s+r*.05,0,e*1.02,e*.95,r*.1,16),n.lathe(N.white,[[e,s+r*.1],[e*.98,s+r*.25],[e*.55,s+r*.82],[e*.42,s+r*.95],[0,s+r]],0,0,0,16),n.ball(N.glass,0,s+r*.5,e*.74,e*.2,e*.2,e*.1);for(let o of[-1,1])n.box(N.iron,o*e*.62,s+r*.3,e*.62,e*.22,r*.25,e*.22,0,o*.8,0);return n}function ag(n){n.side(N.steel,[[2.8,.45],[2.85,1.05],[.5,1.9],[-2.8,1.35],[-2.8,.45]],0,2.05),n.side(N.glass,[[1.75,1.4],[.5,1.86],[-1.1,1.6],[-1.1,1.3]],0,2.09),n.side(N.glass,[[1.95,1.39],[.62,1.88],[.62,1.8],[1.9,1.33]],0,1.8),n.glow(15268095,0,1.04,2.86,2,.06,.05),n.glow(N.hot,0,1.33,-2.81,2,.06,.05),n.box(N.dark,0,.55,2.75,1.9,.3,.2);for(let e of[1.8,-1.8])for(let t of[-1,1])n.cyl(N.dark,t*.95,.45,e,.45,.45,.36,12,0,rt/2),n.cyl(N.grey,t*1.14,.45,e,.26,.26,.02,6,0,rt/2);return n}function HS(n,e,t,i){n.box(N.white,0,t/2,0,e,t,i),n.box(N.grey,0,t*.04,0,e*1.01,t*.08,i*1.01);let s=Math.max(2,Math.round(e/(t*.45)));for(let r=0;r<s;r++){let o=(r-(s-1)/2)*e/s;n.box(N.steel,o,t*.52,i/2,e/s*.86,t*.78,.02*t),n.box(N.iron,o,t*.75,i/2+.01*t,e/s*.6,t*.16,.02*t)}return n.box(N.red,0,t*.95,i/2+.01*t,e*.5,t*.04,.02*t),n}function GS(n,e=1){return n.within(0,0,0,0,0,0,e,t=>{t.slab(N.white,[[-.35,0],[.35,0],[.38,1.6],[.2,1.9],[-.2,1.9],[-.38,1.6]],0,0,0,.3),t.slab(N.red,[[-.2,.25],[.2,.25],[.24,1.5],[.12,1.68],[-.12,1.68],[-.24,1.5]],0,0,.16,.03),t.box(N.dark,0,.95,.18,.26,1.1,.03),t.box(N.dark,.42,.8,0,.06,1.2,.06)}),n}function ug(n,e,t){let i=e/2;for(let o of[-1,1])for(let a of[-1,1])n.box(N.iron,o*i,t/2,a*i,e*.14,t,e*.14);let s=Math.round(t/e),r=t/s;for(let o=0;o<s;o++){let a=o*r;for(let c of[-1,1])n.box(N.grey,0,a+r,c*i,e,e*.08,e*.08),n.box(N.grey,c*i,a+r,0,e*.08,e*.08,e),n.rod(N.grey,[-i,a,c*i],[i,a+r,c*i],e*.06),n.rod(N.grey,[c*i,a,-i],[c*i,a+r,i],e*.06)}n.box(N.dark,i,t*.74,0,e*.5,e*.9,e*1.2);for(let o of[-1,1])n.box(N.dark,i+e*1.1,t*.74,o*e*.55,e*2.2,e*.28,e*.22);return n.glow(N.hot,0,t+e*.2,0,e*.2,e*.3,e*.2),n}function hg(n=.5,e=1.2){return ft(t=>{let i=-n/2;t.box(N.iron,0,.08,i,e,.16,n),t.box(N.steel,0,.27,i,e*.96,.26,n*.92);for(let s=0;s<6;s++)t.cyl(s%2?N.grey:N.steel,(s-2.5)*e*.15,.41,i,.07,.07,n*.8,8,rt/2);t.box(N.dark,0,.24,0,e*.8,.26,.03);for(let s of[-1,1])t.chev(N.amber,s*e*.3,.24,.03,1,.13),t.glow(N.amber,s*e*.49,.3,i,.03,.06,n)})}function fg(n=1.25,e=2.7,t=.4){return ft(i=>{let s=-t/2,r=e-n,o=.78,a=[[-o,n],[o,n],[o,e-r*.3],[o*.6,e],[-o*.6,e],[-o,e-r*.3]];i.slab(N.white,a,0,0,s,t);let c=[[-o*.72,n+r*.1],[o*.72,n+r*.1],[o*.72,e-r*.36],[o*.48,e-r*.14],[-o*.48,e-r*.14],[-o*.72,e-r*.36]];i.slab(N.red,c,0,0,.01,.03,.35),i.slab(N.dark,c.map(([l,u])=>[l*.8,n+r*.5+(u-n-r*.5)*.72]),0,0,.03,.03),i.chev(N.cyan,0,n+r*.56,.06,-1,.26),i.chev(N.cyan,0,n+r*.56-Math.min(.3,r*.25),.06,-1,.26),i.glow(N.cyan,0,n+.03,s,o*2,.06,t+.04);for(let l of[-1,1])i.box(N.white,l*.73,n/2,s,.1,n,.16),i.box(N.red,l*.675,n/2,s,.02,n,.17)})}function dg(n=4.2,e=.4){return ft(t=>{let i=-e/2,s=Math.min(.34,n*.1);t.box(N.iron,0,.1,i,1.4,.2,e+.3),t.glow(N.hot,0,.2,i,1.42,.04,e+.32),t.within(0,.15,i,0,0,0,1,a=>cg(a,s,n-.15));let r=n*.72,o=i-s-.08;for(let a of[-1,1])t.box(N.iron,a*.62,r/2,o,.1,r,.12);for(let a=.3;a<r-.5;a+=.8)t.box(N.grey,0,a,o,1.24,.07,.08),t.bar(N.grey,-.6,a,.6,a+.8,o,.06);t.glow(N.hot,0,r,o,1.34,.07,.14),t.box(N.dark,0,n*.3,i+s*.98,.4,.4,.04),t.bar(N.hot,-.13,n*.3-.13,.13,n*.3+.13,i+s+.03,.07,.03,1),t.bar(N.hot,-.13,n*.3+.13,.13,n*.3-.13,i+s+.03,.07,.03,1)})}function pg(n=N.white){return ft(e=>{e.side(n,[[0,.3],[0,1.15],[-.12,1.45],[-.5,1.95],[-.95,2.22],[-1.4,2.3],[-2.4,2.3],[-2.4,.3]],0,1.5),e.side(N.glass,[[-.1,1.42],[-.5,1.96],[-.62,2.02],[-.62,1.36],[-.16,1.36]],0,1.3),e.side(N.glass,[[-.3,1.4],[-.62,1.85],[-1.5,1.9],[-1.5,1.4]],0,1.53),e.box(N.dark,0,.42,-.05,1.4,.26,.14);for(let t of[-1,1])e.glow(15398655,t*.5,.82,.01,.36,.07,.04,0,0,t*.18),e.cyl(N.dark,t*.66,.38,-1.3,.38,.38,.24,12,0,rt/2);e.box(N.iron,0,.2,-1.3,1.2,.3,2.2)})}function iu(n=N.white,e=N.red){return ft(t=>{t.box(n,0,1.42,-.5,1.5,1.68,1),t.box(N.iron,0,2.27,-.5,1.54,.06,1),t.box(N.dark,0,.4,-.5,1.2,.4,1);for(let i of[-1,1])t.box(e,i*.755,1,-.5,.02,.22,1),t.glow(N.amber,i*.775,2.26,-.5,.04,.05,1)})}function mg(){return ft(n=>{for(let e of[-1,1])n.cyl(N.dark,e*.64,.38,0,.38,.38,.26,12,0,rt/2),n.cyl(N.steel,e*.78,.38,0,.18,.18,.02,8,0,rt/2)})}function gg(){return ft(n=>{n.box(N.white,0,1.42,-.05,1.5,1.68,.1),n.box(N.grey,0,1.42,.005,.03,1.6,.02);for(let e of[-1,1])n.box(N.grey,e*.35,1.42,.01,.04,1.5,.02),n.glow(N.hot,e*.55,.75,.02,.25,.12,.03)})}function xg(){return ft(n=>{n.side(N.dark,[[1.3,-.3],[1.3,0],[.2,.4],[-1.3,.12],[-1.3,-.3]],0,1.56),n.side(N.steel,[[1.2,-.22],[1.2,-.04],[.2,.32],[-1.2,.07],[-1.2,-.22]],0,1.58)})}function Uf(){return ft(n=>{n.side(N.steel,[[0,.45],[0,1.15],[-2.1,2.3],[-4.6,1.85],[-4.6,.45]],0,1.56),n.side(N.glass,[[-.45,1.41],[-1.95,2.23],[-2,2.15],[-.55,1.36]],0,1.38),n.side(N.glass,[[-.8,1.4],[-2.1,2.12],[-3.3,1.92],[-3.3,1.4]],0,1.59),n.glow(15793407,0,1.13,.02,1.56,.09,.05,0,0,0,2),n.box(N.dark,0,.6,-.02,1.56,.36,.12),n.box(N.iron,0,.28,-2.3,1.2,.3,4.3);for(let e of[-1,-3.7])for(let t of[-1,1])n.cyl(N.dark,t*.7,.45,e,.45,.45,.22,12,0,rt/2),n.cyl(N.grey,t*.82,.45,e,.26,.26,.02,6,0,rt/2)})}function _g(){return ft(n=>{n.box(N.white,0,.2,0,.34,.4,.26),n.box(N.iron,0,.24,.135,.22,.14,.02),n.glow(N.hot,0,.42,0,.3,.04,.2)})}function Ff(n){return ft(e=>{e.box(N.iron,0,0,0,.9,.24,.3),e.glow(n,0,.14,0,.9,.05,.12);for(let t of[-1,1])e.box(N.steel,t*.4,.2,0,.08,.3,.3)})}function yg(n=.8){return ft(e=>{let t=-n/2;e.box(N.dark,0,2.1,t,.9,4.2,n*.6);for(let i of[-1,1])e.box(N.grey,i*.6,2.1,t,.16,4.2,n);for(let i=0;i<5;i++){let s=i*.84;e.box(N.steel,0,s+.05,-.05,1.3,.1,.1),e.bar(N.steel,-.6,s+.05,.6,s+.89,-.05,.08)}e.box(N.iron,0,2.3,t,1.5,.9,n+.1);for(let i of[-1,1])e.box(N.dark,i*.55,2.3,.25,.3,.5,.6);e.glow(N.amber,0,2.3,.06,.7,.16,.04),e.glow(N.hot,0,4.3,t,.4,.2,.4),e.box(N.iron,0,.12,t,1.5,.24,n)})}function vg(n=.6){return ft(e=>{e.within(0,0,-n/2,0,0,0,1,t=>lg(t,.7,4.2)),e.glow(N.hot,0,1.78,-n/2+.72,.8,.06,.04)})}function Mg(){return ft(n=>{n.box(N.iron,0,2.1,0,.14,4.2,.14),n.box(N.steel,0,2.3,0,1.6,3.7,.06);for(let e=0;e<6;e++)for(let t of[-1,1])n.box(N.cell,t*.39,.78+e*.61,.04,.72,.55,.03);n.glow(N.hot,0,.45,.05,1.6,.06,.04),n.glow(N.hot,0,4.15,.05,1.6,.06,.04)})}function bg(n=.9){return ft(e=>{let t=-n/2;e.box(N.iron,0,.4,t,1.5,.8,n),e.box(N.red,0,3.7,t,1.5,1,n);for(let i of[-1,1])e.cyl(N.steel,i*.55,2,t,.14,.14,2.6,10);e.box(N.grey,0,2.5,t,1.4,.6,n*.9),e.box(N.dark,0,1.5,t,1.1,1.4,n*.6);for(let i of[-1,1])e.glow(N.hot,0,1.5,t+n*.31,1.1,.1,.03,0,0,i*.8);e.cyl(N.steel,0,3,t,.3,.3,.5,12)})}function Sg(n=.4){return ft(e=>{let t=-n/2;e.box(N.iron,0,1.275,t,1.6,.16,n);for(let i=-2;i<=2;i++)e.glow(N.violet,i*.32,1.275,.01,.16,.1,.03,0,0,.5);for(let i of[-1,1])e.box(N.grey,i*.75,.6,t,.07,1.2,.1);e.chev(N.violet,0,1.62,0,1,.16),e.chev(N.violet,0,.8,0,-1,.16)})}function Tg(n=.5){return ft(e=>{let t=-n/2;e.box(N.iron,0,.05,t,1,.1,n);for(let i=0;i<3;i++)e.ring(N.dark,0,.13+i*.08,t,.2,.05,2*rt,rt/2);e.box(N.white,.38,.24,t,.2,.3,.2),e.box(N.red,.38,.26,t+.105,.1,.16,.02),e.box(N.dark,-.3,.16,t,.4,.08,.08)})}function wg(){return ft(n=>{n.within(0,1.97,-1.6,rt/2,0,0,1,e=>e.lathe(N.white,[[.72,0],[.72,.5],[.6,1],[.35,1.4],[0,1.62]],0,0,0,16)),n.cyl(N.dark,0,1.97,-1.75,.73,.73,.3,16,rt/2),n.cyl(N.dark,0,1.97,-.02,.3,.3,.04,16,rt/2),n.chev(N.cyan,0,1.97,.03,-1,.22)})}function Eg(){return ft(n=>{n.cyl(N.white,0,1.97,-.5,.72,.72,1,16,rt/2),n.glow(N.cyan,0,1.27,-.5,.5,.05,1)})}function Ag(){return ft(n=>{n.cyl(N.dark,0,1.97,0,.74,.74,.25,16,rt/2);for(let e of[-1,1])n.box(N.iron,e*.76,.8,0,.07,1.6,.12)})}function Cg(){return ft(n=>{n.cyl(N.gold,0,0,0,.2,.2,.05,18,rt/2,0,.35),n.cyl(16769162,0,0,0,.088,.088,.058,4,rt/2,0,.7),n.ring(16769162,0,0,0,.19,.022,2*rt,0,0,0,.5)})}var su=[0,4245759,8257386,16743136,16747050];function Rg(n){return ft(e=>e.ring(n,0,0,0,.5,.035,2*rt,0,0,0,1.2))}function Ig(n){return ft(e=>{let t=su[n];if(n===1)e.cyl(N.iron,0,-.22,0,.18,.2,.08,12),e.ring(t,0,.02,0,.2,.055,rt,0,0,rt/2,.35),e.box(16726832,.2,-.02,0,.08,.22,.08,0,0,0,.4),e.box(3900159,-.2,-.02,0,.08,.22,.08,0,0,0,.4);else if(n===2){e.box(N.steel,0,-.12,0,.3,.12,.2,0,0,0,.3);for(let i of[-1,1])e.box(N.cell,i*.27,-.12,0,.22,.03,.2,0,0,0,.6);e.box(N.dark,0,.13,-.03,.5,.32,.02),e.text(t,"2X",0,.13,0,.22,1.2)}else if(n===3)for(let i of[-1,1])e.cyl(N.white,i*.14,.14,0,.1,.1,.2,10,0,0,.3),e.cyl(N.iron,i*.14,-.04,0,.05,.12,.18,10),e.cyl(t,i*.14,-.24,0,.09,0,.22,8,0,0,1.4);else e.cyl(N.steel,0,.08,0,.07,.09,.42,12,0,0,.25),e.cyl(N.white,0,.32,0,.02,.07,.12,10),e.box(N.dark,.1,-.02,0,.04,.16,.18),e.box(N.dark,-.1,-.02,0,.04,.16,.18),e.cyl(t,0,-.28,0,.12,0,.18,10,0,0,1.5)})}function Pg(){return ft(n=>{n.side(N.steel,[[-.8,-.04],[-.75,.02],[-.3,.06],[.7,.04],[.75,-.05]],0,.66),n.glow(N.cyan,0,-.07,0,.7,.04,1.45),n.glow(N.hot,0,0,.76,.6,.04,.03)})}function Lg(){return ft(n=>{n.cyl(N.amber,0,-.16,0,.055,0,.34,8,0,0,1.6),n.cyl(16773583,0,-.09,0,.03,0,.18,8,0,0,2)})}function Dg(){return ft(n=>n.ring(su[1],0,0,0,.5,.012,2*rt,0,0,0,1.3))}function Of(){return ft(n=>{n.ball(N.iron,0,1.32,0,.2,.2,.13),n.cyl(N.dark,0,1.12,0,.13,.11,.3,10),n.ball(N.dark,0,.96,0,.16,.1,.11),n.glow(N.hot,0,1.33,.13,.16,.03,.02,0,0,0,1.5),n.glow(N.hot,0,1.33,-.13,.16,.03,.02,0,0,0,1.5),n.cyl(N.dark,0,1.53,0,.04,.05,.1,8),n.ball(789776,0,1.67,0,.1,.13,.12),n.glow(N.hot,0,1.69,-.11,.13,.03,.03,0,0,0,1.5);for(let e of[-1,1])n.ball(N.red,e*.23,1.44,0,.06,.06,.06,.3)})}function Bf(n){return ft(e=>{n?(e.cyl(N.iron,0,-.22,0,.075,.055,.44,8),e.cyl(N.dark,0,-.65,.04,.05,.04,.44,8,.12),e.box(N.dark,0,-.9,-.02,.1,.07,.22)):(e.cyl(N.iron,0,-.14,0,.05,.04,.28,8),e.cyl(N.dark,0,-.28,-.12,.04,.035,.26,8,rt/2),e.ball(N.dark,0,-.28,-.27,.045))})}function WS(n,e,t=8){let i=document.createElement("canvas");i.width=512,i.height=96;let s=i.getContext("2d");s.fillStyle="#0c0e12",s.fillRect(0,0,512,96),s.fillStyle=e,s.font="bold 58px Arial, sans-serif",s.textAlign="center",s.textBaseline="middle","letterSpacing"in s&&(s.letterSpacing="14px"),s.fillText(n,263,51,470);let r=new Jo(i);return r.colorSpace=Ct,new ht(new Pn(t,t*96/512),new Ht({map:r,color:14540253}))}function Ng(){return ft(n=>{n.box(N.iron,0,-.2,-5,3.1,.4,10),n.box(N.dark,0,.01,-5,2.7,.02,10);for(let e of[-1,1])n.box(N.grey,e*1.5,.16,-5,.08,.3,10),n.glow(N.amber,e*1.5,.33,-5,.05,.03,10);for(let e of[-1.5,-4.5,-7.5])n.box(N.steel,0,.025,e,.1,.01,1.4);n.box(N.iron,0,-9,-5,.7,17.5,.7),n.box(N.iron,0,-.7,-5,2.4,.6,1)})}function Ug(){return ft(n=>ug(n,2.6,44))}function Fg(n){let e=new At,t=ft(s=>{s.box(N.iron,0,-3.3,0,9,.6,20),s.glow(n%2?N.cyan:N.red,4.5,-3.2,0,.08,.12,20);for(let r of[-8,8])for(let o of[-3.5,3.5])s.box(N.iron,o,-14,r,.6,21,.6);if(n===0)s.within(-2,-3,-3,0,0,0,1,r=>ug(r,3.4,24)),s.cyl(N.grey,2.2,-2.3,-3,2.2,2.4,1.4,16),s.within(2.2,-1.6,-3,0,0,0,1,r=>{r.cyl(N.steel,0,5,0,1.5,1.5,10,16),r.cyl(N.dark,0,10.2,0,1.52,1.52,.5,16),r.within(0,10.4,0,0,0,0,1,o=>VS(o,1.5,11))}),s.within(0,-3,6,0,0,0,1,r=>cg(r,.8,13));else if(n===1){s.box(N.white,-1,1,0,6,8,18),s.box(N.red,2.02,3.6,0,.06,.5,18),s.box(N.glass,2.02,-.2,0,.06,1.4,16),s.box(N.cell,-1,5.05,0,5,.1,16);for(let r of[-6,0,6])s.within(3.3,-3,r,0,rt/2,0,.6,ag)}else if(n===2){for(let r=0;r<5;r++)s.within(-1,-3,-7+r*3.5,0,rt/2,0,1.5,o=>GS(o));for(let r of[-5.2,1.8])s.within(1.6,-3,r,0,rt,0,.75,ag);for(let r of[-8,8])s.box(N.white,0,.5,r,.3,7,.3);s.box(N.cell,0,4.1,0,7,.2,18,0,0,.08)}else{for(let r=0;r<4;r++)for(let o of[-2.2,1.6])s.within(o,-3,-7+r*4.6,0,rt/2,0,1,a=>HS(a,4,2.4,1.6));s.within(-2,-.6,0,0,0,0,1,r=>lg(r,1.4,4.5))}n===1?s.box(N.dark,2.05,2.1,0,.1,2.1,11.4):s.box(N.dark,4.55,-4.6,0,.2,2.1,11.4)});e.add(oo(t));let i=WS(It.signs[n],n===1||n===2?"#ff3344":"#ffffff",11);return n===1?i.position.set(2.12,2.1,0):i.position.set(4.67,-4.6,0),i.rotation.y=rt/2,e.add(i),e}var ru=class extends yi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Xf(t)}),this.register(function(t){return new qf(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new id(t)}),this.register(function(t){return new Kf(t)}),this.register(function(t){return new Zf(t)}),this.register(function(t){return new Jf(t)}),this.register(function(t){return new jf(t)}),this.register(function(t){return new Wf(t)}),this.register(function(t){return new $f(t)}),this.register(function(t){return new Yf(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new Qf(t)}),this.register(function(t){return new Hf(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new rd(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=qi.extractUrlBase(e);o=qi.resolveURL(l,this.path)}else o=qi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Kr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Hg){try{o[tt.KHR_BINARY_GLTF]=new od(e)}catch(h){s&&s(h);return}r=JSON.parse(o[tt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new dd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case tt.KHR_MATERIALS_UNLIT:o[h]=new Gf;break;case tt.KHR_DRACO_MESH_COMPRESSION:o[h]=new ad(r,this.dracoLoader);break;case tt.KHR_TEXTURE_TRANSFORM:o[h]=new cd;break;case tt.KHR_MESH_QUANTIZATION:o[h]=new ld;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function XS(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Hf=class{constructor(e){this.parser=e,this.name=tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Oe(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],tn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ds(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new pa(u),l.distance=h;break;case"spot":l=new da(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Si(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return i._getNodeRef(t.cache,a,c)})}},Gf=class{constructor(){this.name=tt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ht}extendParams(e,t,i){let s=[];e.color=new Oe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],tn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Ct))}return Promise.all(s)}},Wf=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Xf=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:bn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new me(a,a)}return Promise.all(r)}},qf=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:bn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Yf=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:bn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Kf=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:bn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Oe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],tn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ct)),o.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Zf=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:bn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Jf=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:bn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Oe().setRGB(a[0],a[1],a[2],tn),Promise.all(r)}},jf=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:bn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},$f=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:bn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Oe().setRGB(a[0],a[1],a[2],tn),o.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,Ct)),Promise.all(r)}},Qf=class{constructor(e){this.parser=e,this.name=tt.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:bn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},ed=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:bn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},td=class{constructor(e){this.parser=e,this.name=tt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},nd=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}},id=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}},sd=class{constructor(e){this.name=tt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},rd=class{constructor(e){this.name=tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let l of s.primitives)if(l.mode!==Gn.TRIANGLES&&l.mode!==Gn.TRIANGLE_STRIP&&l.mode!==Gn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(let m of h){let g=new Ke,x=new P,p=new vt,T=new P(1,1,1),b=new Hs(m.geometry,m.material,f);for(let _=0;_<f;_++)c.TRANSLATION&&x.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&T.fromBufferAttribute(c.SCALE,_),b.setMatrixAt(_,g.compose(x,p,T));for(let _ in c)if(_==="_COLOR_0"){let I=c[_];b.instanceColor=new us(I.array,I.itemSize,I.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&m.geometry.setAttribute(_,c[_]);St.prototype.copy.call(b,m),this.parser.assignFinalMaterial(b),d.push(b)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Hg="glTF",Pa=12,Bg={JSON:1313821514,BIN:5130562},od=class{constructor(e){this.name=tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Pa),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Hg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Pa,r=new DataView(e,Pa),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Bg.JSON){let l=new Uint8Array(e,Pa+o,a);this.content=i.decode(l)}else if(c===Bg.BIN){let l=Pa+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ad=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=hd[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=hd[u]||u.toLowerCase();if(o[u]!==void 0){let f=i.accessors[e.attributes[u]],d=ao[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let m in d.attributes){let g=d.attributes[m],x=c[m];x!==void 0&&(g.normalized=x)}h(d)},a,l,tn,f)})})}},cd=class{constructor(){this.name=tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},ld=class{constructor(){this.name=tt.KHR_MESH_QUANTIZATION}},ou=class extends Hi{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(i-t)/u,f=h*h,d=f*h,m=e*l,g=m-l,x=-2*d+3*f,p=d-f,T=1-x,b=p-f+h;for(let _=0;_!==a;_++){let I=o[g+_+a],A=o[g+_+c]*u,w=o[m+_+a],R=o[m+_]*u;r[_]=T*I+b*A+x*w+p*R}return r}},qS=new vt,ud=class extends ou{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return qS.fromArray(r).normalize().toArray(r),r}},Gn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ao={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},kg={9728:qt,9729:en,9984:ul,9985:Jr,9986:js,9987:ti},zg={33071:hi,33648:Pr,10497:di},kf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},hd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},xs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},YS={CUBICSPLINE:void 0,LINEAR:Bs,STEP:Os},zf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function KS(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Yt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ei})),n.DefaultMaterial}function sr(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Si(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ZS(n,e,t){let i=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(i){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;o.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=h),r&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function JS(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function jS(n){let e,t=n.extensions&&n.extensions[tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Vf(t.attributes):e=n.indices+":"+Vf(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Vf(n.targets[i]);return e}function Vf(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function fd(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function $S(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var QS=new Ke,dd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new XS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=i&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?this.textureLoader=new Ys(this.options.manager):this.textureLoader=new ma(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Kr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return sr(r,a,s),Si(a,s),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[tt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(qi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=kf[s.type],a=ao[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new at(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=kf[s.type],l=ao[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=s.byteOffset||0,d=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,g,x;if(d&&d!==h){let p=Math.floor(f/d),T="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,b=t.cache.get(T);b||(g=new l(a,p*d,s.count*d/u),b=new Br(g,d/u),t.cache.add(T,b)),x=new kr(b,c,f%d/u,m)}else a===null?g=new l(s.count*c):g=new l(a,f,s.count*c),x=new at(g,c,m);if(s.sparse!==void 0){let p=kf.SCALAR,T=ao[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,I=new T(o[1],b,s.sparse.count*p),A=new l(o[2],_,s.sparse.count*c);a!==null&&(x=new at(x.array.slice(),x.itemSize,x.normalized)),x.normalized=!1;for(let w=0,R=I.length;w<R;w++){let M=I[w];if(x.setX(M,A[w*c]),c>=2&&x.setY(M,A[w*c+1]),c>=3&&x.setZ(M,A[w*c+2]),c>=4&&x.setW(M,A[w*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}x.normalized=m}return x})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=i.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=kg[f.magFilter]||en,u.minFilter=kg[f.minFilter]||ti,u.wrapS=zg[f.wrapS]||di,u.wrapT=zg[f.wrapT]||di,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==qt&&u.minFilter!==en,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=i.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(g){let x=new Vt(g);x.needsUpdate=!0,f(x)}),t.load(qi.resolveURL(h,r.path),m,void 0,d)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),Si(h,o),h.userData.mimeType=o.mimeType||$S(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[tt.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[tt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[tt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new Hr,mn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(a,c)),i=c}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new hs,mn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(a,c)),i=c}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=i.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return Yt}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},c=r.extensions||{},l=[];if(c[tt.KHR_MATERIALS_UNLIT]){let h=s[tt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Oe(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],tn),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,Ct)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Qt);let u=r.alphaMode||zf.OPAQUE;if(u===zf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===zf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ht&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new me(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Ht&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ht){let h=r.emissiveFactor;a.emissive=new Oe().setRGB(h[0],h[1],h[2],tn)}return r.emissiveTexture!==void 0&&o!==Ht&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ct)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Si(h,r),t.associations.set(h,{materials:e}),r.extensions&&sr(s,h,r),h})}createUniqueName(e){let t=bt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Vg(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=jS(l),h=s[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[tt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Vg(new Rt,l,t),s[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?KS(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,m=u.length;d<m;d++){let g=u[d],x=o[d],p,T=l[d];if(x.mode===Gn.TRIANGLES||x.mode===Gn.TRIANGLE_STRIP||x.mode===Gn.TRIANGLE_FAN||x.mode===void 0)p=r.isSkinnedMesh===!0?new Xo(g,T):new ht(g,T),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),x.mode===Gn.TRIANGLE_STRIP?p.geometry=Df(p.geometry,Sa):x.mode===Gn.TRIANGLE_FAN&&(p.geometry=Df(p.geometry,eo));else if(x.mode===Gn.LINES)p=new Ws(g,T);else if(x.mode===Gn.LINE_STRIP)p=new Gs(g,T);else if(x.mode===Gn.LINE_LOOP)p=new Yo(g,T);else if(x.mode===Gn.POINTS)p=new Ko(g,T);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+x.mode);Object.keys(p.geometry.morphAttributes).length>0&&JS(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Si(p,r),x.extensions&&sr(s,p,x),t.assignFinalMaterial(p),h.push(p)}for(let d=0,m=h.length;d<m;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&sr(s,h[0],r),h[0];let f=new At;r.extensions&&sr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=h.length;d<m;d++)f.add(h[d]);return f})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new zt(Tt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Xi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Si(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let f=new Ke;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new qo(a,c)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],m=s.samplers[d.sampler],g=d.target,x=g.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,T=s.parameters!==void 0?s.parameters[m.output]:m.output;g.node!==void 0&&(o.push(this.getDependency("node",x)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",T)),l.push(m),u.push(g))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],m=h[2],g=h[3],x=h[4],p=[];for(let b=0,_=f.length;b<_;b++){let I=f[b],A=d[b],w=m[b],R=g[b],M=x[b];if(I===void 0)continue;I.updateMatrix&&I.updateMatrix();let v=i._createAnimationTracks(I,A,w,R,M);if(v)for(let L=0;L<v.length;L++)p.push(v[L])}let T=new ua(r,void 0,p);return Si(T,s),T})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(i.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,QS)});for(let d=0,m=h.length;d<m;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new zr:l.length>1?u=new At:l.length===1?u=l[0]:u=new St,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Si(u,r),r.extensions&&sr(i,u,r),r.matrix!==void 0){let h=new Ke;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new At;i.name&&(r.name=s.createUniqueName(i.name)),Si(r,i),i.extensions&&sr(t,r,i);let o=i.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof mn||f instanceof Vt)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];xs[r.path]===xs.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(xs[r.path]){case xs.weights:l=gi;break;case xs.rotation:l=xi;break;case xs.translation:case xs.scale:l=_i;break;default:switch(i.itemSize){case 1:l=gi;break;case 2:case 3:default:l=_i;break}break}let u=s.interpolation!==void 0?YS[s.interpolation]:Bs,h=this._getArrayFromAccessor(i);for(let f=0,d=c.length;f<d;f++){let m=new l(c[f]+"."+xs[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=fd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof xi?ud:ou;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function eT(n,e,t){let i=e.attributes,s=new Rn;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new P(c[0],c[1],c[2]),new P(l[0],l[1],l[2])),a.normalized){let u=fd(ao[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new P,c=new P;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let g=fd(ao[f.componentType]);c.multiplyScalar(g)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new Mn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function Vg(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){n.setAttribute(a,c)})}for(let o in i){let a=hd[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return st.workingColorSpace!==tn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),Si(n,e),eT(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?ZS(n,e.targets,t):n})}var{sin:qe,cos:Xt,pow:SA,PI:Tn,exp:pd,abs:vs,max:Wn,min:hu}=Math,Ms=2*Tn,Bt=new Or,Ze=new zt(54,1,.038,205),Nn=new jl({antialias:!0,powerPreference:"high-performance"});Nn.toneMapping=cl;Nn.toneMappingExposure=.98;document.body.prepend(Nn.domElement);var md=1,Ei=1,tT=[74e4,17e5,26e5];function Ua(n=md){md=n,Ze.aspect=innerWidth/innerHeight,Ze.updateProjectionMatrix(),Nn.setPixelRatio(Math.min([2,2.4,3][Ei],devicePixelRatio,Math.sqrt(tT[Ei]/(innerWidth*innerHeight)))*md),Nn.setSize(innerWidth,innerHeight)}Ua();window.onresize=()=>Ua();Bt.fog=new Wo(15381911,.0168);Bt.add(new ha(15331327,12350291,1.08));var oi=new ds(16771278,3.02);oi.position.set(-7,7,-5);Bt.add(oi);var Jg=new ds(16773085,.76);Jg.position.set(2,4,6);Bt.add(Jg);oi.shadow.mapSize.set(1024,1024);Object.assign(oi.shadow.camera,{left:-4.15,right:4.15,top:4.15,bottom:-4.15,near:.2,far:23});oi.shadow.camera.updateProjectionMatrix();oi.shadow.normalBias=.007;oi.shadow.bias=-16e-5;Nn.shadowMap.type=ga;var Gg=null;function du(n){Ei=Math.max(0,Math.min(2,n|0)),Nn.shadowMap.enabled=oi.castShadow=Ei===2;let e=Math.min(Nn.capabilities.getMaxAnisotropy(),[1,2,4][Ei]);for(let t of[Na.map,Na.normalMap,Sd.map])t.anisotropy!==e&&(t.anisotropy=e,t.needsUpdate=!0);Ei||$g(),Ua()}var Ti=null,au=-1,Wg=!1,Xg=new vt,co=new vt,jg=new Or,nT=new Xi(-1,1,1,-1,0,1),_s={frame:{value:null},shape:{value:new me},readout:{value:new P},barrel:{value:0},tick:{value:0},fringe:{value:0}},iT=new an({uniforms:_s,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:`varying vec2 field;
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
 }`});jg.add(new ht(new Pn(2,2),iT));function $g(){Ti?.dispose(),Ti=_s.frame.value=null}function Qg(n,e=!1,t=n-au){if(Ei===2&&_t.children.length&&Gg!==_t.children[0]){Gg=_t.children[0],_t.traverse(o=>{o.isMesh&&(o.castShadow=o.receiveShadow=!0)});for(let o of wd)o.receiveShadow=!0}if(Nn.render(Bt,Ze),!Ei||Ei===1&&!e){au=-1;return}let{width:i,height:s}=Nn.domElement;(!Ti||Ti.image.width!==i||Ti.image.height!==s)&&($g(),Ti=new Zo(i,s),Ti.minFilter=Ti.magFilter=en,_s.frame.value=Ti,_s.shape.value.set(i*i,s*s).divideScalar(i*i+s*s)),Nn.copyFramebufferToTexture(Ti);let r=_s.readout.value;if(co.copy(Xg).invert().multiply(Ze.quaternion),Wg===e&&au>=0&&t>0&&t<.1&&Math.abs(co.w)>.997){let o=(e?.004:.0015)*Math.sign(co.w)/t;r.set(co.y*o/Ze.aspect,-co.x*o,co.z*o).clampScalar(-.009,.009)}else r.setScalar(0);Xg.copy(Ze.quaternion),au=n,Wg=e,_s.tick.value=Math.floor(n*60)%512,_s.barrel.value=e?.77:.035,_s.fringe.value=Ei===2?e?78e-5:34e-5:0,Nn.render(jg,nT)}function Md(n=Bt){let e=new At;return n.add(e),e}function ji(n,e,t,i=0,s=0,r=0){let o=new ht(e,t);return n.add(o),o.position.set(i,s,r),o}var rr=(n,e=.22,t=.46)=>new Yt({color:n,roughness:t,metalness:e}),sT=new Gt,qg=new fs(1,28,16);function wi(n,e,t,i,s,r,o,a){let c=ji(n,sT,e,t,i,s);return c.scale.set(r,o,a),c}var Da=rr(5328457),rT=rr(15781789,.56,.29),xd=rr(1579549,.43,.31),e1=rr(14163500),oT=rr(11315620,.69,.29),aT=new Ht({color:15135999}),_d=new Ys;function yd(n,e=!0){let t=_d.load(n+".jpg");return e&&(t.colorSpace=Ct),t.wrapS=t.wrapT=di,t}var t1=rr(16777215,.38,.55);t1.vertexColors=!0;function cT(n){let e=[];for(let t of n.children){t.updateMatrix();let i=t.geometry.clone().applyMatrix4(t.matrix),s=new at(new Float32Array(i.attributes.position.count*3),3);for(let r=0;r<s.count;r++)t.material.color.toArray(s.array,r*3);i.setAttribute("color",s),e.push(i)}return n.clear(),ji(n,tu(e),t1),e.forEach(t=>t.dispose()),n}var uu=oi.position.clone().normalize(),n1=new Float32Array(256*128*4);for(let n=0;n<128;n++)for(let e=0;e<256;e++){let t=Ms*((e+.5)/256-.5),i=Tn*((n+.5)/128-.5),s=qe(i),r=Xt(i),o=Wn(0,1-r*Xt(t)*uu.x-s*uu.y-r*qe(t)*uu.z),a=s>.16+.105*qe(6*t)+.045*qe(17*t)+.012*qe(65*t),c=a?.34+1.18*pd(-2.3*s):.19+.07*qe(24*t+3*qe(s*13))+.042*Xt(155*s),l=a?.64*pd(-17*o)+32*pd(-1350*o):0;n1.set([c+l,c*(a?.75:.51)+l,c*(a?.61:.32)+l,1],4*(n*256+e))}var bd=new Vs(Uint16Array.from(n1,ko.toHalfFloat),256,128,gn,ms);bd.mapping=Zr;bd.needsUpdate=!0;Bt.environment=bd;Bt.environmentIntensity=.73;var i1=ji(Bt,new fs(169,36,22),new an({side:nn,depthWrite:!1,uniforms:{key:{value:uu},sector:{value:0}},vertexShader:"varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;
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
 }`})),Na=new Yt({map:yd("rock"),normalMap:yd("cliffs",!1),vertexColors:!0,roughness:.96});Na.normalScale.set(.77,-.77);var Sd=new Yr({map:yd("sand"),vertexColors:!0}),fu=[],Ji=168;function s1(n,e){let t=Tt.smoothstep(vs(n),17,26);return-18.8-4.65*Tt.smoothstep(vs(n),3,7)+t*(3.3+.92*qe(7*e+n*.3)+.71*Xt(13*e-.24*n)+.28*qe(49*e+n))+.063*qe(2.2*n+14*e+1.4*qe(e*7))+.035*Xt(4*n-26*e)}for(let n=0;n<8;n++){let e=Md();fu.push(e);let t=new Pn(52,21,48,24),i=t.attributes,s=new at(new Float32Array(i.position.count*3),3);for(let u=0;u<i.position.count;u++){let h=i.position.getX(u),f=(n*21+10.5-i.position.getY(u))/Ji,d=Ms*f,g=(.76+.13*qe(h*.52+5*d)+.081*Xt(h*.91-13*d))*(1-.61*Tt.smoothstep(vs(h),3,12));i.position.setZ(u,s1(h,d)),i.uv.setXY(u,h*.091+.08*qe(d*5),f*15+.11*qe(h*.47)),s.setXYZ(u,.6*g,.253*g,.13*g)}t.setAttribute("color",s),t.computeVertexNormals(),ji(e,t,Sd).rotation.x=-Tn/2;let r=[],o=[],a=[],c=[];for(let u of[-1,1])for(let h=0;h<=46;h++)for(let f=0;f<=42;f++){let d=(n*21+f*.5)/Ji,m=Ms*d+1.7*u,g=h*1.06-24,x=qe(4*m+g*.03)+.45*qe(9*m+.4)+.27*qe(19*m-g*.084)+.083*Xt(55*m+.27*g),p=g+hu(1,h*.13)*(4.3*Xt(6*m)+2.4*qe(11*m)+.73*qe(42*m)+.27*qe(97*m)),T=p+.6*qe(m*5)+.43*Xt(8*m+.4*p),b=.48*qe(T*1.76)+.16*qe(T*4.27)+.095*Xt(T*9.2),_=13.2+5*x+2.8*qe(3*m)+b+g*.16+Wn(0,g-4)*.45,I=vs(qe(37*m+.055*p+.28*qe(9*m)))**.32,A=Wn(18.7,_+11.6)+.18*Xt(131*m+p*.35)+.93*(1-I),w=r.length/3;r.push(u*A,p,f*.5-10.5);let R=Wn(.13,(.94+.13*qe(3*T)+.071*qe(9*T)+.2*Xt(7*m)-.25*Wn(0,x))*(.39+.61*hu(1,h*.062))*(.65+.35*I)),M=.5+.5*qe(T*.7+.95*qe(m*9));o.push((1.01-.34*M)*R,(.436-.084*M)*R,.242*R),a.push(15*d+.114*qe(m*6)+.019*p,T*.089+.05*qe(m*4)),h&&f&&(u<0?c.push(w-44,w-1,w,w-44,w,w-43):c.push(w-44,w,w-1,w-44,w-43,w))}let l=new Rt;for(let[u,h,f]of[["position",r,3],["color",o,3],["uv",a,2]])l.setAttribute(u,new pt(h,f));l.setIndex(c),l.computeVertexNormals(),ji(e,l,Na)}var cu=new P,lT=new P;fu.forEach((n,e)=>{let t=n.children[1].geometry.attributes.normal,i=fu[(e+1)%8].children[1].geometry.attributes.normal;for(let s=0;s<94;s++){let r=43*s;cu.fromBufferAttribute(t,r+42).add(lT.fromBufferAttribute(i,r)).normalize();for(let[o,a]of[[t,r+42],[i,r]])o.setXYZ(a,cu.x,cu.y,cu.z)}});var Td=new Pn(1,1,320,12),uT=Td.attributes.position;for(let n=0;n<=12;n++)for(let e=0;e<=320;e++){let t=Ms*e/320,i=n/12,s=65+59*i+4*qe(7*t+.8*i),r=-22+i*(39+8*qe(t*5)+6*qe(13*t+i)+3*qe(39*t)+.82*Xt(113*t))+3*qe(i*13+3*t);uT.setXYZ(n*321+e,s*Xt(t),r,s*qe(t))}Td.computeVertexNormals();ji(Bt,Td,new Yr({color:9589816,side:Qt}));var or=n=>(n-1.5)*1.76,r1=[],lo=23.5,Dn=Md();for(let n of[-.47,-.25,-.12])wi(Dn,Da,0,n,0,8.35,n===-.25?.38:.055,.49);for(let n=0;n<4;n++){let e=or(n);wi(Dn,xd,e,-.083,0,.45,.09,.52);for(let t of[-1,1])wi(Dn,oT,e+t*.136,-.039,0,.06,.14,.21),wi(Dn,e1,e+t*.14,-.3,.255,.065,.27,.017).rotation.z=.43}for(let n of[-1,1]){wi(Dn,Da,1.9*n,-10,0,.21,20,.31),wi(Dn,Da,2.87*n,-1.52,0,.15,3.01,.21).rotation.z=-n*.73,wi(Dn,e1,4*n,-.3,0,.41,.45,.54),wi(Dn,Da,4*n,.14,0,.05,.52,.05),wi(Dn,aT,4*n,.42,0,.082,.12,.082);for(let e=0;e<4;e++)wi(Dn,Da,0,-2.34-4*e,0,.109,5.48,.12).rotation.z=n*.75}cT(Dn);for(let n=0;n<6;n++){let e=Dn.clone();Bt.add(e),r1.push(e)}Dn.removeFromParent();var hT=[0,1,2,3,1,0].map((n,e)=>{let t=Fg(n),i=e%2===0;return t.position.x=i?-13.5:13.5,t.rotation.y=i?0:Tn,Bt.add(t),t}),wd=[],o1=rr(8947587,.73,.29),a1={value:0};o1.onBeforeCompile=n=>{n.uniforms.lay=a1,n.vertexShader=`varying vec2 cableUV;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   cableUV=uv;`),n.fragmentShader=`uniform float lay;varying vec2 cableUV;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   float a=6.2831853*(cableUV.x*8.+cableUV.y*1560.+lay);
   float strand=(1.-smoothstep(.44,3.3,fwidth(a)))*(.55*cos(a)+.15*sin(2.*a));
   diffuseColor.rgb*=.88+strand;`)};for(let n=0;n<4;n++){let e=new mi(.032,.032,117,10,234,!0);e.rotateX(-Tn/2),e.translate(0,0,-49.5);let t=ji(Bt,e,o1,or(n),0,0);wd.push(t)}var Ed=1,c1=!0,Yg=!1,l1=()=>!1,u1=n=>{Ed=n?0:1},h1=n=>{c1=n},f1=n=>{l1=n},ys=n=>Ed*-.39*Xt(Tn*n/lo)**2;function d1(n,e,t,i){a1.value=n/.075%1,fu.forEach((r,o)=>r.position.z=((o*21+n+147)%Ji+Ji)%Ji-147),r1.forEach((r,o)=>{r.position.z=((n+lo/2+o*lo+110)%(6*lo)+6*lo)%(6*lo)-110,r.visible=Ze.position.y>0||vs(r.position.z-Ze.position.z)>.6}),hT.forEach((r,o)=>{let a=r.position.z=((n+o*28+150)%Ji+Ji)%Ji-150;r.visible=c1&&!l1(n-a)});let s=!Ed&&!t;if(!s||!Yg)for(let r of wd){let o=r.geometry.attributes.position;for(let a=0;a<=234;a++){let c=o.getZ(a*11),l=ys(n-c)-t*Wn(0,1-vs(r.position.x-e))*Wn(0,1-vs(c)/8);for(let u=0;u<11;u++)o.setY(a*11+u,l+.032*Xt(Ms*u/10))}o.needsUpdate=!0}Yg=s,i1.position.copy(Ze.position)}var _t=Md(),Wt={},fT=[14604490,13780772,3437995,14002791,4277578],vd;function Fa(n){if(!vd)return;let e=vd.color.setHex(fT[n]);_t.traverse(t=>{if(!t.isSkinnedMesh)return;let{color:i,uv1:s}=t.geometry.attributes;for(let r=0;r<i.count;r++){let o=Tt.smoothstep(s.getX(r),.39,.58);i.setXYZ(r,e.r*(1-o)+.055*o,e.g*(1-o)+.06*o,e.b*(1-o)+.068*o)}i.needsUpdate=!0})}async function p1(){let[n,e,t]=await Promise.all([new ru().loadAsync("Automaton.gltf"),_d.loadAsync("shell.jpg"),_d.loadAsync("normal.jpg")]),i=n.scene;_t.add(i),e.flipY=t.flipY=!1,e.colorSpace=Ct,i.traverse(o=>{if(o.isBone&&(Wt[o.name]=o),o.isSkinnedMesh){o.frustumCulled=!1;let a=o.geometry,c=a.attributes.uv1,l=new at(new Float32Array(c.count*3),3);for(let u=0;u<c.count;u++){let h=Tt.smoothstep(c.getX(u),.39,.58);l.setXYZ(u,1-.94*h,.77-.704*h,.51-.43*h)}a.setAttribute("color",l),o.material=new Yt({map:e,normalMap:t,vertexColors:!0,metalness:.39,roughness:.36})}});let{Chest:s,Skull:r}=Wt;s.attach(r);for(let o=0;o<2;o++){s.attach(Wt["Upper"+o]);for(let a of[["Thigh","Shin","Shoe"],["Upper","Lower","Wrist","Grip"]])for(let c=1;c<a.length;c++)Wt[a[c-1]+o].attach(Wt[a[c]+o])}for(let o=0;o<2;o++)ji(Wt["Upper"+o],qg,xd,0,-.01,0).scale.set(.057,.058,.053),ji(s,qg,xd,-.01,.4,(o*2-1)*.13).scale.set(.068,.082,.04);vd=rT.clone(),await ng(Bt,_t,Wt)}var dT=Tt.clamp,Kg=new P(0,-1,0),lu=new P,Zg=new P,La=new P,pT=new P,gd=new vt;function m1({x:n,travel:e,down:t,h:i,lift:s,lean:r,clock:o,load:a,menu:c,impact:l,drive:u,tilt:h,direction:f,stride:d,phase:m}){_t.visible=!0;let g=ys(e)-a,x=Tn*m,p=c?0:1,T=.032*qe(x)+.068*r+.04*h,b=.15*l*(1-.85*t),_=p*(1-t)*(1-s),I=.85-.37*t-.06*s-b-(.018*Xt(Ms*m)*(1-_)+.035*Xt(Ms*(m-.36))*_)+.03*u-.02*_,A=[];for(let R=0;R<2;R++){let M=R*2-1,v=((m+R)%2+2)%2,L=Wn(0,v-1),F=qe(Tn*L)**2,D=d*(.5-v+2*Tt.smoothstep(L,0,1)),O=.159*F,G=-.28*F;if(_>0){let Ne=Wn(0,(v-.72)/1.28),Ge=Tt.lerp,nt=Ne>0?-.42+.72*Tt.smoothstep(Ne,.12,.95):.3-.72*v/.72,X=.36*qe(Tn*Ne**.62)**1.6,k=Ne>0?-.5*(1-Tt.smoothstep(Ne,.3,.8))-.4*qe(Tn*hu(1,Ne*1.6))+.25*qe(Tn*Wn(0,Ne*2-1)):-.5*Tt.smoothstep(v,.72*.6,.72);D=Ge(D,nt,_),O=Ge(O,X,_),G=Ge(G,k,_),F=Ge(F,.35*qe(Tn*Ne),_)}let W=Tt.lerp(D,M*(f?f*.19:.22),s),se=e+(c?-W:W),le=.092+(ys(se)-ys(e)+a*vs(W)/8)*(1-s)+O*(1-s)+s*(f?.14+M*f*.07:.21+M*.08),ue=M*(.1*F*(1-s)+.11*s-.1032)-T;I=hu(I,le+Math.sqrt(Wn(.01,.829**2-W**2-ue**2))),A.push({forward:W,z:le,s:M,swing:F,across:ue,station:se,pitch:G})}_t.position.set(n+(c?-T:T),g+I+i,0),_t.rotation.set(0,c?-Tn/2:Tn/2,0,"YXZ");let w=-.068-.085*p-.06*_-.5*t-.9*b+.11*u+.02*qe(2*x-.5);Wt.Chest.rotation.set(r,(.08+.08*_)*Xt(x-.25),w),Wt.Skull.rotation.set(-r*.86,.08*qe(o*1.1)+.22*h,-w*.83-.09),A.forEach(({forward:R,z:M,s:v,swing:L,across:F,station:D,pitch:O},G)=>{lu.set(R,M-I,F);let W=dT(lu.length(),.04,.8299),se=(W*W+.42**2-.41**2)/(2*W);La.copy(lu).normalize(),Zg.set(1,0,.22*v).projectOnPlane(La).normalize(),La.multiplyScalar(se).addScaledVector(Zg,Math.sqrt(Wn(0,.42**2-se**2)));let K=Wt["Thigh"+G].quaternion.setFromUnitVectors(Kg,pT.copy(La).normalize());gd.setFromUnitVectors(Kg,lu.sub(La).normalize()),Wt["Shin"+G].quaternion.copy(K).invert().multiply(gd);let le=Wt["Shoe"+G];le.quaternion.copy(gd).invert(),le.rotateZ((c?-1:1)*Math.atan2(ys(D+.08)-ys(D-.08),.16)+O-.32*s);let ue=(.88-.3*p-.4*_-.31*t+.09*(1-_)*qe(o*2.6+G)+.38*s+.49*l)*(1-.64*u)-v*.23*h,ve=v*Xt(x-.2*_-.38*(1-_)),Ge=(.14-.2*_+(.23+.36*p+.08*_)*ve)*(1-s)*(1-u)+u*(f?1.33-.45*v*f:1.76)+.19*t+.14*s;Wt["Upper"+G].rotation.set(-v*ue-r,-v*(.14+.12*_),Ge,"ZYX"),Wt["Lower"+G].rotation.set(-v*.17*(1-_),0,.46+.22*p+.8*_+.18*ve-.3*u+.32*t),Wt["Wrist"+G].rotation.set(v*(.13+.17*s+.19*l)+r,0,.08*v*qe(x-.65)+.14*l),Wt["Grip"+G].rotation.x=v*(.12+.24*t+.16*s-.1*u)})}function pu(n){i1.material.uniforms.sector.value=n,Bt.fog.color.setHex([15381911,12428970,3749174][n]),Bt.fog.density=[.0168,.024,.005][n],oi.color.setHex([16771278,16761488,16382719][n]),oi.intensity=[3.02,2.26,4.26][n],Bt.environmentIntensity=[.73,.59,.36][n];for(let e of[Na,Sd])e.color.setRGB(...[[1,1,1],[.85,.91,1.05],[.57,1.18,2.02]][n])}function Ad(n,e){return s1(n,Ms*(10.5-e)/Ji)}var mt={schema:2,rulesVersion:8,devSwitchDefault:!1,webDefault:!0,devSeed:62,tickHz:120,leadInMs:2e3,readMs:[1100,900,750],minWindowMs:[300,230,180],kinds:["jump","duck","either","block","deck","gap","trip"],motions:["static","oncoming","slide","fold","piston"],powers:["coin","magnet","amplifier","servos","thruster","sky"],hazards:[{id:"crate",kind:0,motion:0,lengthCm:50,lowCm:0,highCm:45},{id:"scanner",kind:1,motion:0,lengthCm:40,lowCm:125,highCm:270},{id:"array",kind:3,motion:0,lengthCm:40,lowCm:0,highCm:420},{id:"hauler",kind:4,motion:0,lengthCm:0,lowCm:0,highCm:230},{id:"ramp",kind:4,motion:0,lengthCm:0,lowCm:0,highCm:230},{id:"shuttle",kind:4,motion:1,lengthCm:0,lowCm:0,highCm:230},{id:"pulse",kind:0,motion:0,lengthCm:20,lowCm:0,highCm:45},{id:"split",kind:5,motion:0,lengthCm:260,lowCm:0,highCm:0},{id:"clamp",kind:3,motion:2,lengthCm:80,lowCm:0,highCm:420},{id:"duct",kind:1,motion:0,lengthCm:0,lowCm:125,highCm:270},{id:"wings",kind:3,motion:3,lengthCm:60,lowCm:0,highCm:420},{id:"piston",kind:3,motion:4,lengthCm:90,lowCm:0,highCm:420},{id:"broken",kind:5,motion:0,lengthCm:0,lowCm:0,highCm:0},{id:"beam",kind:2,motion:0,lengthCm:40,lowCm:120,highCm:135},{id:"sensor",kind:6,motion:0,lengthCm:50,lowCm:0,highCm:40}],bands:[[[0,0,850,1500],[2e4,18100,960,1337],[45e3,44225,1130,1162],[75e3,80930,1317,1025],[12e4,144605,1513,975],[18e4,241505,1717,931],[3e5,461825,1955,900]],[[0,0,1e3,1200],[2e4,21300,1130,1070],[45e3,52050,1330,930],[75e3,95250,1550,820],[12e4,170175,1780,780],[18e4,284175,2020,745],[3e5,543375,2300,720]],[[0,0,1200,1050],[2e4,25500,1350,930],[45e3,61750,1550,840],[75e3,111700,1780,780],[12e4,196750,2e3,750],[18e4,322750,2200,730],[3e5,598750,2400,715]]],mix:[[[0,10,0,0,0,0],[25e3,8,3,0,0,0],[5e4,3,6,2,0,0],[9e4,1,4,5,1,0],[15e4,0,2,5,3,0],[24e4,0,1,4,5,1]],[[0,10,0,0,0,0],[12e3,8,4,0,0,0],[28e3,2,6,4,0,0],[45e3,0,2,6,3,0],[75e3,0,0,5,6,0],[13e4,0,0,3,7,4],[2e5,0,0,2,7,10],[3e5,0,0,1,6,14]],[[0,6,4,0,0,0],[12e3,2,5,4,0,0],[3e4,0,2,6,3,0],[6e4,0,0,5,6,1],[12e4,0,0,2,7,10],[24e4,0,0,1,6,14]]],chunks:[{id:"yard_gate",tier:0,weight:3,beats:[[100,0,-1],[80,0,-1],[110,0,-1],[110,0,-1],[100,1,-1],[100,1,-1],[100,2,-1]],objects:[[3,1,1,0,1,0,0],[3,2,2,0,1,0,0],[0,0,0,2,2,0,0],[0,1,1,2,2,0,0],[1,2,2,2,2,0,0],[0,3,3,2,2,0,0],[1,0,0,3,3,0,0],[0,1,1,3,3,0,0],[0,2,2,3,3,0,0],[1,3,3,3,3,0,0],[3,0,0,4,5,0,0],[0,2,2,4,4,0,0],[3,3,3,4,5,0,0],[1,2,2,5,5,0,0],[3,0,0,6,6,0,0],[3,1,1,6,6,0,0],[0,3,3,6,6,0,0]]},{id:"first_climb",tier:0,weight:3,beats:[[100,1,-1],[90,1,-1],[100,1,-1],[70,1,-1],[120,1,-1]],objects:[[3,0,0,0,3,0,0],[4,1,1,0,3,0,0],[3,2,2,0,3,0,0],[3,3,3,0,3,0,0],[0,1,1,2,2,1,0],[1,0,0,4,4,0,0],[0,1,1,4,4,0,0],[1,2,2,4,4,0,0],[0,3,3,4,4,0,0]]},{id:"slalom_start",tier:0,weight:3,beats:[[100,0,-1],[100,1,-1],[100,2,-1],[100,2,-1]],objects:[[2,1,1,0,0,0,0],[11,2,2,0,0,0,0],[2,3,3,0,0,0,0],[2,0,0,1,1,0,0],[0,2,2,1,1,0,0],[2,3,3,1,1,0,0],[2,0,0,2,2,0,0],[2,1,1,2,2,0,0],[1,3,3,2,2,0,0],[0,0,0,3,3,0,0],[1,1,1,3,3,0,0],[2,3,3,3,3,0,0]]},{id:"split_yard",tier:0,weight:3,beats:[[100,1,3],[90,1,3],[100,1,3],[70,1,3],[120,1,-1]],objects:[[3,0,0,0,3,0,0],[4,1,1,0,3,0,0],[3,2,2,0,3,0,0],[0,3,3,2,2,0,0],[0,1,1,2,2,1,0],[0,0,0,4,4,0,0],[1,1,1,4,4,0,0],[1,2,2,4,4,0,0],[0,3,3,4,4,0,0]]},{id:"shuttle_warning",tier:1,weight:3,beats:[[100,2,-1],[100,2,-1],[100,1,-1],[100,0,-1],[80,0,-1],[110,0,-1]],objects:[[3,0,0,0,1,0,0],[5,1,1,0,1,0,0],[0,2,2,0,0,0,0],[3,3,3,0,1,0,0],[1,2,2,1,1,0,0],[0,0,0,2,2,0,0],[0,2,2,2,2,0,0],[0,3,3,2,2,0,0],[5,1,1,3,4,0,0],[5,2,2,3,4,0,0],[0,0,0,4,4,0,0],[1,0,0,5,5,0,0],[1,1,1,5,5,0,0],[0,2,2,5,5,0,0],[1,3,3,5,5,0,0]]},{id:"roof_hop",tier:1,weight:3,beats:[[100,0,-1],[100,0,-1],[100,0,-1],[90,1,-1],[90,1,-1],[80,1,-1],[120,1,-1],[105,1,-1]],objects:[[4,0,0,0,5,0,0],[3,1,1,0,4,0,0],[0,2,2,0,0,0,0],[3,3,3,0,5,0,0],[1,2,2,1,1,0,0],[3,2,2,2,5,0,0],[0,1,1,2,2,1,0],[0,2,2,4,4,1,0],[0,0,0,6,6,0,0],[0,1,1,6,6,0,0],[0,2,2,6,6,0,0],[0,3,3,6,6,0,0],[1,0,0,7,7,0,0],[1,1,1,7,7,0,0],[1,2,2,7,7,0,0],[1,3,3,7,7,0,0]]},{id:"zigzag_yard",tier:1,weight:3,beats:[[100,2,-1],[100,2,-1],[100,1,-1],[80,1,-1],[100,0,-1],[80,0,-1]],objects:[[3,0,0,0,1,0,0],[3,1,1,0,1,0,0],[0,3,3,0,0,0,0],[1,2,2,1,1,0,0],[3,0,0,2,3,0,0],[3,2,2,2,3,0,0],[3,3,3,2,3,0,0],[3,1,1,4,5,0,0],[3,2,2,4,5,0,0],[3,3,3,4,5,0,0],[0,0,0,5,5,0,0]]},{id:"rhythm",tier:1,weight:3,beats:[[100,1,-1],[105,1,-1],[100,1,-1],[100,1,-1],[100,1,-1]],objects:[[0,0,0,0,0,0,0],[0,1,1,0,0,0,0],[0,2,2,0,0,0,0],[0,3,3,0,0,0,0],[1,0,0,1,1,0,0],[1,1,1,1,1,0,0],[1,2,2,1,1,0,0],[1,3,3,1,1,0,0],[13,0,0,2,2,0,0],[13,1,1,2,2,0,0],[13,2,2,2,2,0,0],[13,3,3,2,2,0,0],[3,0,0,3,4,0,0],[0,1,1,3,3,0,0],[3,2,2,3,4,0,0],[0,3,3,3,3,0,0],[1,1,1,4,4,0,0],[1,3,3,4,4,0,0]]},{id:"oncoming_pair",tier:1,weight:3,beats:[[100,1,-1],[100,1,-1],[100,2,-1],[100,2,-1],[110,2,-1]],objects:[[5,0,0,0,1,0,0],[0,2,2,0,0,0,0],[5,3,3,0,1,0,0],[1,2,2,1,1,0,0],[0,0,0,2,2,0,0],[5,1,1,2,3,0,0],[5,3,3,2,3,0,0],[1,0,0,3,3,0,0],[6,0,0,4,4,0,0],[6,1,1,4,4,0,0],[6,2,2,4,4,0,0],[6,3,3,4,4,0,0]]},{id:"coolant_run",tier:1,weight:3,beats:[[100,0,1],[100,0,1],[100,0,1],[90,0,1],[120,0,-1]],objects:[[4,0,0,0,3,0,0],[9,1,1,0,1,0,0],[3,3,3,0,3,0,0],[0,2,2,1,1,0,0],[1,2,2,2,2,0,0],[0,0,0,2,2,1,0],[0,1,1,3,3,0,0],[0,2,2,3,3,0,0],[1,0,0,4,4,0,0],[0,1,1,4,4,0,0],[0,2,2,4,4,0,0],[1,3,3,4,4,0,0]]},{id:"clamp_works",tier:1,weight:3,beats:[[100,0,-1],[100,1,-1],[100,2,-1],[100,2,-1],[100,2,-1]],objects:[[8,1,0,0,0,0,0],[2,3,3,0,0,0,0],[2,0,0,1,1,0,0],[0,1,1,1,1,0,0],[8,2,3,1,1,0,0],[10,0,0,2,2,0,0],[10,1,0,2,2,0,0],[0,3,3,2,2,0,0],[11,0,0,3,3,0,0],[2,1,1,3,3,0,0],[8,3,2,3,3,0,0],[0,0,0,4,4,0,0],[0,1,1,4,4,0,0],[1,2,2,4,4,0,0],[1,3,3,4,4,0,0]]},{id:"sensor_field",tier:1,weight:3,beats:[[100,1,-1],[100,2,-1],[100,2,-1],[100,1,-1],[110,1,-1]],objects:[[14,0,0,0,0,0,0],[0,1,1,0,0,0,0],[14,2,2,0,0,0,0],[0,3,3,0,0,0,0],[3,0,0,1,2,0,0],[14,1,1,1,1,0,0],[3,3,3,1,2,0,0],[14,2,2,2,2,0,0],[11,0,0,3,3,0,0],[1,2,2,3,3,0,0],[11,3,3,3,3,0,0],[7,0,0,4,4,0,0],[7,1,1,4,4,0,0],[7,2,2,4,4,0,0],[7,3,3,4,4,0,0]]},{id:"bridge_gap",tier:1,weight:3,beats:[[100,2,-1],[90,2,-1],[100,2,-1],[60,2,-1],[80,2,-1],[120,2,-1]],objects:[[3,0,0,0,2,0,1],[3,1,1,0,2,0,0],[4,2,2,0,2,0,1],[3,3,3,0,2,0,0],[0,2,2,2,2,1,0],[3,0,0,3,4,0,0],[3,2,2,3,4,0,0],[1,0,0,5,5,0,0],[0,1,1,5,5,0,0],[1,2,2,5,5,0,0],[0,3,3,5,5,0,0]]},{id:"broken_line",tier:1,weight:3,beats:[[100,2,-1],[100,2,-1],[100,1,-1],[100,1,-1]],objects:[[12,0,0,0,1,0,0],[12,1,1,0,1,0,0],[3,3,3,0,1,0,0],[1,2,2,1,1,0,0],[0,0,0,2,2,0,0],[12,2,2,2,3,0,0],[12,3,3,2,3,0,0],[1,0,0,3,3,0,0],[0,1,1,3,3,0,0]]},{id:"piston_stairs",tier:1,weight:3,beats:[[100,3,-1],[90,2,-1],[90,1,-1],[90,0,-1],[110,0,-1]],objects:[[11,0,0,0,0,0,0],[11,1,1,0,0,0,0],[11,2,2,0,0,0,0],[11,0,0,1,1,0,0],[11,1,1,1,1,0,0],[11,3,3,1,1,0,0],[11,0,0,2,2,0,0],[11,2,2,2,2,0,0],[11,3,3,2,2,0,0],[11,1,1,3,3,0,0],[11,2,2,3,3,0,0],[11,3,3,3,3,0,0],[0,0,0,4,4,0,0],[0,1,1,4,4,0,0],[0,2,2,4,4,0,0],[0,3,3,4,4,0,0]]},{id:"roof_fork",tier:1,weight:3,beats:[[100,1,0],[100,1,0],[100,1,0],[100,1,0],[60,1,0],[120,1,-1]],objects:[[4,1,1,0,4,0,0],[3,2,2,0,4,0,0],[3,3,3,0,4,0,0],[0,0,0,1,1,0,0],[1,0,0,2,2,0,0],[1,2,2,2,2,1,0],[0,0,0,3,3,0,0],[13,0,0,5,5,0,0],[13,1,1,5,5,0,0],[13,2,2,5,5,0,0],[13,3,3,5,5,0,0]]},{id:"weave_shuttles",tier:1,weight:3,beats:[[100,0,-1],[100,0,-1],[100,1,-1],[100,1,-1],[110,1,-1]],objects:[[5,1,1,0,1,0,0],[3,3,3,0,1,0,0],[0,0,0,1,1,0,0],[5,0,0,2,3,0,0],[3,2,2,2,3,0,0],[0,1,1,3,3,0,0],[1,0,0,4,4,0,0],[1,1,1,4,4,0,0],[1,2,2,4,4,0,0],[1,3,3,4,4,0,0]]},{id:"skyline",tier:2,weight:3,beats:[[100,1,-1],[90,1,-1],[100,1,-1],[100,0,-1],[60,0,-1],[80,0,-1],[120,0,-1]],objects:[[3,0,0,0,3,0,1],[4,1,1,0,3,0,0],[3,2,2,0,2,0,0],[3,3,3,0,3,0,0],[1,1,1,2,2,1,0],[0,0,0,3,3,1,0],[3,0,0,4,5,0,0],[3,2,2,4,5,0,0],[0,0,0,5,5,1,0],[0,0,0,6,6,0,0],[0,1,1,6,6,0,0],[0,2,2,6,6,0,0],[0,3,3,6,6,0,0]]},{id:"gauntlet",tier:2,weight:3,beats:[[100,1,-1],[90,1,-1],[100,1,-1],[100,2,-1],[90,2,-1],[100,2,-1]],objects:[[3,0,0,0,2,0,0],[3,2,2,0,2,0,0],[3,3,3,0,2,0,0],[0,1,1,1,1,0,0],[1,1,1,2,2,0,0],[3,0,0,3,5,0,0],[3,1,1,3,5,0,0],[3,3,3,3,5,0,0],[0,2,2,4,4,0,0],[1,2,2,5,5,0,0]]},{id:"rush_hour",tier:2,weight:3,beats:[[100,2,-1],[100,2,-1],[110,0,-1],[100,0,-1],[110,1,-1],[90,1,-1],[110,1,-1]],objects:[[5,0,0,0,1,0,0],[5,1,1,0,1,0,0],[5,3,3,0,1,0,0],[0,2,2,1,1,0,0],[5,1,1,2,3,0,0],[5,2,2,2,3,0,0],[5,3,3,2,3,0,0],[1,0,0,3,3,0,0],[5,0,0,4,5,0,0],[5,2,2,4,5,0,0],[5,3,3,4,5,0,0],[13,1,1,5,5,0,0],[6,0,0,6,6,0,0],[6,1,1,6,6,0,0],[6,2,2,6,6,0,0],[6,3,3,6,6,0,0]]},{id:"dive_drill",tier:2,weight:3,beats:[[100,1,-1],[95,1,-1],[95,1,-1],[95,1,-1],[50,1,-1],[100,1,-1]],objects:[[0,0,0,0,0,0,0],[0,1,1,0,0,0,0],[0,2,2,0,0,0,0],[0,3,3,0,0,0,0],[1,0,0,1,1,0,0],[1,1,1,1,1,0,0],[1,2,2,1,1,0,0],[1,3,3,1,1,0,0],[0,0,0,2,2,0,0],[0,1,1,2,2,0,0],[0,2,2,2,2,0,0],[0,3,3,2,2,0,0],[9,0,0,3,4,0,0],[9,1,1,3,4,0,0],[9,2,2,3,4,0,0],[9,3,3,3,4,0,0],[13,0,0,5,5,0,0],[13,1,1,5,5,0,0],[13,2,2,5,5,0,0],[13,3,3,5,5,0,0]]},{id:"machine_shop",tier:2,weight:3,beats:[[100,1,-1],[110,3,-1],[130,0,-1],[100,1,-1],[110,1,-1]],objects:[[8,0,1,0,0,0,0],[10,2,2,0,0,0,0],[10,3,2,0,0,0,0],[10,0,0,1,1,0,0],[10,1,0,1,1,0,0],[8,2,3,1,1,0,0],[8,1,0,2,2,0,0],[10,2,2,2,2,0,0],[10,3,2,2,2,0,0],[11,0,0,3,3,0,0],[11,2,2,3,3,0,0],[8,3,2,3,3,0,0],[7,0,0,4,4,0,0],[7,1,1,4,4,0,0],[7,2,2,4,4,0,0],[7,3,3,4,4,0,0]]},{id:"fracture",tier:2,weight:3,beats:[[100,1,-1],[100,1,-1],[100,2,-1],[100,2,-1],[100,1,-1],[80,1,-1]],objects:[[12,0,0,0,1,0,0],[12,2,2,0,1,0,0],[12,3,3,0,1,0,0],[0,1,1,1,1,0,0],[12,0,0,2,3,0,0],[12,1,1,2,3,0,0],[12,3,3,2,3,0,0],[1,2,2,3,3,0,0],[12,0,0,4,5,0,0],[12,2,2,4,5,0,0],[12,3,3,4,5,0,0],[0,1,1,5,5,0,0]]},{id:"high_road",tier:2,weight:3,beats:[[100,0,1],[100,0,1],[100,0,1],[100,0,1],[60,0,1],[90,0,1],[120,0,-1]],objects:[[4,0,0,0,3,0,1],[3,2,2,0,3,0,0],[3,3,3,0,3,0,0],[0,1,1,1,1,0,0],[1,1,1,2,2,0,0],[0,0,0,2,2,1,0],[0,1,1,3,3,0,0],[3,0,0,4,5,0,0],[3,2,2,4,5,0,0],[3,3,3,4,5,0,0],[1,1,1,5,5,0,0],[1,0,0,6,6,0,0],[1,1,1,6,6,0,0],[1,2,2,6,6,0,0],[1,3,3,6,6,0,0]]},{id:"crossfire",tier:2,weight:3,beats:[[100,2,-1],[100,2,-1],[100,0,-1],[90,0,-1],[100,1,-1],[100,1,-1]],objects:[[3,0,0,0,1,0,0],[5,1,1,0,1,0,0],[3,3,3,0,1,0,0],[0,2,2,1,1,0,0],[3,1,1,2,3,0,0],[5,2,2,2,3,0,0],[3,3,3,2,3,0,0],[0,0,0,3,3,0,0],[3,0,0,4,5,0,0],[5,2,2,4,5,0,0],[5,3,3,4,5,0,0],[1,1,1,5,5,0,0]]},{id:"stepping",tier:2,weight:3,beats:[[100,0,-1],[100,0,-1],[80,1,-1],[90,1,-1],[80,2,-1],[80,2,-1],[120,2,-1]],objects:[[4,0,0,0,1,0,0],[3,1,1,0,3,0,0],[3,2,2,0,5,0,0],[3,3,3,0,5,0,0],[0,1,1,3,3,1,0],[3,0,0,4,5,0,0],[0,0,0,6,6,0,0],[0,1,1,6,6,0,0],[0,2,2,6,6,0,0],[0,3,3,6,6,0,0]]},{id:"needle",tier:2,weight:3,beats:[[100,2,-1],[85,1,-1],[85,0,-1],[85,1,-1],[85,2,-1],[85,3,-1],[100,3,-1]],objects:[[2,0,0,0,0,0,0],[2,1,1,0,0,0,0],[2,3,3,0,0,0,0],[2,0,0,1,1,0,0],[2,2,2,1,1,0,0],[2,3,3,1,1,0,0],[2,1,1,2,2,0,0],[2,2,2,2,2,0,0],[2,3,3,2,2,0,0],[2,0,0,3,3,0,0],[2,2,2,3,3,0,0],[2,3,3,3,3,0,0],[2,0,0,4,4,0,0],[2,1,1,4,4,0,0],[2,3,3,4,4,0,0],[2,0,0,5,5,0,0],[2,1,1,5,5,0,0],[2,2,2,5,5,0,0],[1,0,0,6,6,0,0],[1,1,1,6,6,0,0],[1,2,2,6,6,0,0],[1,3,3,6,6,0,0]]},{id:"duct_maze",tier:2,weight:3,beats:[[100,1,-1],[70,1,-1],[100,2,-1],[90,2,-1],[100,2,-1]],objects:[[3,0,0,0,1,0,0],[9,1,1,0,1,0,0],[9,2,2,0,1,0,0],[3,3,3,0,1,0,0],[9,0,0,2,3,0,0],[3,1,1,2,3,0,0],[3,3,3,2,3,0,0],[0,2,2,3,3,0,0],[14,0,0,4,4,0,0],[14,1,1,4,4,0,0],[14,2,2,4,4,0,0],[14,3,3,4,4,0,0]]},{id:"switchback",tier:2,weight:3,beats:[[100,1,-1],[100,1,-1],[100,1,-1],[100,2,-1],[100,2,-1],[100,3,-1]],objects:[[2,0,0,0,0,0,0],[0,1,1,0,0,0,0],[0,2,2,0,0,0,0],[2,3,3,0,0,0,0],[3,0,0,1,2,0,0],[3,2,2,1,2,0,0],[2,3,3,1,1,0,0],[1,1,1,2,2,0,0],[3,0,0,3,4,0,0],[3,1,1,3,4,0,0],[2,3,3,3,3,0,0],[0,2,2,4,4,0,0],[2,0,0,5,5,0,0],[2,1,1,5,5,0,0],[2,2,2,5,5,0,0],[1,3,3,5,5,0,0]]},{id:"rooftop_run",tier:2,weight:3,beats:[[100,2,-1],[90,2,-1],[100,2,-1],[110,1,-1],[100,0,-1],[60,0,-1],[80,0,-1],[120,0,-1]],objects:[[3,0,0,0,4,0,1],[3,1,1,0,4,0,0],[4,2,2,0,4,0,1],[3,3,3,0,4,0,1],[0,2,2,2,2,1,0],[1,1,1,3,3,1,0],[0,0,0,4,4,1,0],[3,0,0,5,6,0,0],[3,2,2,5,6,0,0],[3,3,3,5,6,0,0],[0,0,0,7,7,0,0],[0,1,1,7,7,0,0],[0,2,2,7,7,0,0],[0,3,3,7,7,0,0]]},{id:"split_convoy",tier:1,weight:3,beats:[[100,2,1],[100,2,1],[100,2,1],[100,2,1],[100,2,1],[120,2,-1]],objects:[[5,0,0,0,1,0,0],[4,2,2,0,4,0,0],[5,3,3,0,1,0,0],[0,1,1,1,1,0,0],[1,1,1,2,2,0,0],[3,3,3,2,4,0,0],[3,0,0,3,4,0,0],[0,1,1,3,3,0,0],[1,1,1,4,4,0,0],[0,0,0,5,5,0,0],[0,1,1,5,5,0,0],[0,2,2,5,5,0,0],[0,3,3,5,5,0,0]]},{id:"breather",tier:9,weight:1,beats:[[100,1,-1],[90,2,-1],[90,2,-1],[90,1,-1]],objects:[[0,0,0,2,2,0,0],[0,3,3,2,2,0,0]]},{id:"warm_hops",tier:3,weight:3,beats:[[100,1,-1],[100,1,-1],[100,1,-1],[100,1,-1]],objects:[[0,1,1,0,0,0,0],[0,2,2,0,0,0,0],[1,1,1,2,2,0,0],[1,2,2,2,2,0,0],[0,1,1,3,3,0,0],[0,2,2,3,3,0,0]]},{id:"warm_side",tier:3,weight:3,beats:[[100,0,-1],[100,0,-1],[100,0,-1],[100,0,-1]],objects:[[2,1,1,0,0,0,0],[2,2,2,0,0,0,0],[0,0,0,1,1,0,0],[0,3,3,1,1,0,0],[1,0,0,3,3,0,0],[1,3,3,3,3,0,0]]},{id:"warm_semi",tier:3,weight:3,beats:[[100,0,-1],[100,0,-1],[110,0,-1],[100,0,-1]],objects:[[3,1,1,0,1,0,0],[3,2,2,0,1,0,0],[0,0,0,1,1,0,0],[0,3,3,1,1,0,0],[1,0,0,3,3,0,0],[1,3,3,3,3,0,0]]},{id:"warm_ramp",tier:3,weight:3,beats:[[100,1,-1],[100,1,-1],[120,1,-1],[100,1,-1]],objects:[[4,1,1,0,1,0,0],[4,2,2,0,1,0,0],[0,1,1,1,1,1,0],[0,2,2,1,1,1,0]]},{id:"warm_weave",tier:3,weight:3,beats:[[100,0,-1],[100,0,-1],[100,1,-1],[100,1,-1]],objects:[[2,1,1,0,0,0,0],[2,2,2,0,0,0,0],[2,0,0,2,2,0,0],[2,3,3,2,2,0,0]]},{id:"warm_duck",tier:3,weight:3,beats:[[100,1,-1],[100,1,-1],[100,1,-1],[100,1,-1]],objects:[[1,1,1,0,0,0,0],[1,2,2,0,0,0,0],[0,1,1,2,2,0,0],[0,2,2,2,2,0,0]]},{id:"warm_convoy",tier:3,weight:3,beats:[[100,0,-1],[100,0,-1],[110,0,-1],[100,0,-1]],objects:[[3,1,1,0,1,0,0],[3,2,2,0,1,0,0],[1,0,0,1,1,0,0],[1,3,3,1,1,0,0],[0,0,0,3,3,0,0],[0,3,3,3,3,0,0]]},{id:"warm_steps",tier:3,weight:3,beats:[[100,1,-1],[100,1,-1],[100,1,-1],[110,1,-1]],objects:[[1,1,1,0,0,0,0],[1,2,2,0,0,0,0],[3,0,0,1,2,0,0],[3,3,3,1,2,0,0],[0,1,1,2,2,0,0],[0,2,2,2,2,0,0]]},{id:"starbase_rush",tier:4,weight:3,beats:[[100,2,-1],[95,2,-1],[100,2,-1],[110,0,-1],[95,0,-1],[110,1,-1],[95,1,-1]],objects:[[5,0,0,0,2,0,0],[5,1,1,0,2,0,0],[5,3,3,0,2,0,0],[0,2,2,1,1,0,0],[1,2,2,2,2,0,0],[5,1,1,3,4,0,0],[5,2,2,3,4,0,0],[5,3,3,3,4,0,0],[0,0,0,4,4,0,0],[5,0,0,5,6,0,0],[5,2,2,5,6,0,0],[5,3,3,5,6,0,0],[1,1,1,6,6,0,0]]},{id:"giga_drill",tier:4,weight:3,beats:[[100,1,-1],[100,1,-1],[100,1,-1],[100,1,-1],[95,1,-1],[100,2,-1],[95,2,-1]],objects:[[0,0,0,0,0,0,0],[0,1,1,0,0,0,0],[0,2,2,0,0,0,0],[0,3,3,0,0,0,0],[1,0,0,1,1,0,0],[1,1,1,1,1,0,0],[1,2,2,1,1,0,0],[1,3,3,1,1,0,0],[0,0,0,2,2,0,0],[0,1,1,2,2,0,0],[0,2,2,2,2,0,0],[0,3,3,2,2,0,0],[3,0,0,3,4,0,0],[3,2,2,3,4,0,0],[3,3,3,3,4,0,0],[1,1,1,4,4,0,0],[3,0,0,5,6,0,0],[3,1,1,5,6,0,0],[3,3,3,5,6,0,0],[0,2,2,6,6,0,0]]},{id:"needle_run",tier:4,weight:3,beats:[[100,1,-1],[85,0,-1],[85,1,-1],[85,2,-1],[90,3,-1],[105,2,-1],[90,1,-1]],objects:[[2,0,0,0,0,0,0],[2,2,2,0,0,0,0],[2,3,3,0,0,0,0],[2,1,1,1,1,0,0],[2,2,2,1,1,0,0],[2,3,3,1,1,0,0],[2,0,0,2,2,0,0],[2,2,2,2,2,0,0],[2,3,3,2,2,0,0],[2,0,0,3,3,0,0],[2,1,1,3,3,0,0],[2,3,3,3,3,0,0],[2,0,0,4,4,0,0],[2,1,1,4,4,0,0],[2,2,2,4,4,0,0],[0,3,3,4,4,0,0],[2,0,0,5,5,0,0],[2,1,1,5,5,0,0],[1,2,2,5,5,0,0],[2,0,0,6,6,0,0],[2,2,2,6,6,0,0],[2,3,3,6,6,0,0]]},{id:"tower_lock",tier:4,weight:3,beats:[[100,1,-1],[100,2,-1],[100,3,-1],[120,1,-1],[110,1,-1],[100,0,-1]],objects:[[8,0,1,0,0,0,0],[10,2,2,0,0,0,0],[10,3,2,0,0,0,0],[10,0,0,1,1,0,0],[10,1,0,1,1,0,0],[8,3,2,1,1,0,0],[10,0,0,2,2,0,0],[10,1,0,2,2,0,0],[8,2,3,2,2,0,0],[11,0,0,3,3,0,0],[11,2,2,3,3,0,0],[11,3,3,3,3,0,0],[7,0,0,4,4,0,0],[7,1,1,4,4,0,0],[7,2,2,4,4,0,0],[7,3,3,4,4,0,0],[11,1,1,5,5,0,0],[11,2,2,5,5,0,0],[11,3,3,5,5,0,0]]},{id:"semi_slalom",tier:4,weight:3,beats:[[100,0,-1],[90,0,-1],[100,0,-1],[90,1,-1],[100,1,-1],[90,2,-1],[90,2,-1],[120,2,-1]],objects:[[4,0,0,0,2,0,0],[3,1,1,0,4,0,0],[3,2,2,0,6,0,0],[3,3,3,0,6,0,0],[0,0,0,2,2,1,0],[1,1,1,4,4,1,0],[0,2,2,6,6,1,0],[0,0,0,7,7,0,0],[0,1,1,7,7,0,0],[0,2,2,7,7,0,0],[0,3,3,7,7,0,0]]},{id:"trench_dash",tier:4,weight:3,beats:[[100,1,-1],[95,1,-1],[100,2,-1],[95,2,-1],[100,1,-1],[90,1,-1],[105,1,-1]],objects:[[12,0,0,0,1,0,0],[12,2,2,0,1,0,0],[12,3,3,0,1,0,0],[1,1,1,1,1,0,0],[12,0,0,2,3,0,0],[12,1,1,2,3,0,0],[12,3,3,2,3,0,0],[0,2,2,3,3,0,0],[12,0,0,4,5,0,0],[12,2,2,4,5,0,0],[12,3,3,4,5,0,0],[0,1,1,5,5,0,0],[1,0,0,6,6,0,0],[1,1,1,6,6,0,0],[1,2,2,6,6,0,0],[1,3,3,6,6,0,0]]}],curatedSeed:62,curated:[[32,33,35,37,2,0,1,6,8,15,10,7,12,11,13],[32,33,35,37,2,0,1,6,8,15,10,7,18,12,17,11,19,13,20,23,24,28],[32,35,37,2,1,6,8,15,10,7,18,12,17,11,19,13,20,23,24,28]]};var mT=3,gT=[1,2,3,0,4],Rd=0,uo=1,y1=2,bs=3,xn=4,Xn=5,xu=6;var Id=1;var Ss=0,gu=1,Pd=2,Ld=3,Dd=4,v1=5,Oa=230,M1=180,g1=4,Jt=(n,e)=>Math.trunc(n/e);function xT(n){let e=n.seed>>>0;return e=(e^Math.imul(2654435769,n.rules))>>>0,e=(e^Math.imul(2246822507,n.difficulty+1))>>>0,e=(e^Math.imul(3266489909,n.sector+1))>>>0,e=(e^n.openingId>>>0)>>>0,e=(e^Math.imul(n.mode,668265261))>>>0,e||2738958700}function Nd(n){return n=Math.imul(n^n>>>16,2146121005),n=Math.imul(n^n>>>15,2221713035),(n^n>>>16)>>>0}function _T(n,e,t){let i=e[0]-n[0];return Jt(2*n[2]*t*i+(e[2]-n[2])*t*t,2e3*i)}function b1(n,e){let t=mt.bands[n];if(e<=0)return 0;for(let s=0;s+1<t.length;s++)if(e<t[s+1][1]){let r=0,o=t[s+1][0]-t[s][0],a=e-t[s][1];for(;r<o;){let c=r+o+1>>1;_T(t[s],t[s+1],c)<=a?r=c:o=c-1}return t[s][0]+r}let i=t[t.length-1];return i[0]+Jt((e-i[1])*1e3,i[2])}function S1(n,e,t){let i=mt.bands[n];for(let s=0;s+1<i.length;s++)if(e<i[s+1][0])return i[s][t]+Jt((i[s+1][t]-i[s][t])*(e-i[s][0]),i[s+1][0]-i[s][0]);return i[i.length-1][t]}var ho=(n,e)=>S1(n,e,2),yT=(n,e)=>S1(n,e,3),Ud=(n,e)=>ho(n,b1(n,e));function fo(n,e){return n.ramp>0&&e<n.start+n.ramp?e<=n.start?0:Jt(n.high*(e-n.start),n.ramp):n.high}function T1(n,e){return e>=n.lock?1e3:e<=n.wake?0:Jt((e-n.wake)*1e3,n.lock-n.wake)}function w1(n,e){return n.motion===Id?n.start+Jt(n.start-e,2):n.start}function E1(n,e=null){let t=n.difficulty;return{d:t,plan:e,bits:xT(n),curated:!e&&n.seed>>>0===mt.curatedSeed&&!n.openingId,count:0,cursor:Jt(ho(t,0)*mt.leadInMs,1e3),recent:[-1,-1,-1,-1,-1,-1],nextEvent:1,nextPick:1,nextGroup:1,exitLane:1,exitHigh:0,force:-1,forceMirror:0,events:[],picks:[],guides:[]}}function Cd(n){return n.bits=Nd(n.bits),n.bits}function vT(n,e,t){let i=mt.mix[n],s=1+gT[t];for(let r=0;r+1<i.length;r++)if(e<i[r+1][0])return i[r][s]*100+Jt((i[r+1][s]-i[r][s])*100*(e-i[r][0]),i[r+1][0]-i[r][0]);return i[i.length-1][s]*100}function MT(n,e){if(n.plan)return n.plan[n.count];if(n.force>=0)return n.force;let t=mt.curated[n.d];if(n.curated&&n.count<t.length)return t[n.count];if(n.count>0&&n.count%5===4){for(let a=0;a<mt.chunks.length;a++)if(mt.chunks[a].tier===9)return a}let i=[0,1,2,3,4].map(a=>vT(n.d,e,a)),s=a=>{let c=mt.chunks[a];return n.count===0?c.tier===mT?c.weight:0:c.tier===9||n.recent.includes(a)?0:c.weight*i[c.tier]},r=0;for(let a=0;a<mt.chunks.length;a++)r+=s(a);let o=Cd(n)%r;for(let a=0;a<mt.chunks.length;a++){let c=s(a);if(o<c)return a;o-=c}return 0}function x1(n,e,t,i,s,r,o){n.picks.push({id:n.nextPick++,at:e,lane:t,z:i,kind:s,group:r,branch:o,taken:0})}function _u(n){let e=n.d,t=b1(e,n.cursor),i=ho(e,t),s=yT(e,t),r=R=>Jt(i*R,1e3),o=MT(n,t),a=mt.chunks[o],c=n.curated&&n.count<mt.curated[e].length,l=Cd(n),u=n.force>=0?n.forceMirror:c?0:l&1,h=R=>R<0?-1:u?3-R:R,f=h(a.beats[0][1]),d=n.cursor,m=n.force<0&&n.count%3===2;if(n.count>0){let R=Math.abs(f-n.exitLane);d+=r(Math.max(s-200,600+R*150)+(n.exitHigh?350:0)+(m?300:0))}if(m){let R=c?[gu,Ld,Dd,Pd,gu][Jt(n.count,3)%5]:1+Cd(n)%(n.plan?3:4),M=f===0?1:f===3?2:l&2?f+1:f-1;x1(n,d-r(400),M,90,R,0,0)}let g=[d],x=a.beats.length;for(let R=1;R<x;R++){let M=Jt(s*a.beats[R][0],100);for(let L of a.objects){let F=mt.hazards[L[0]];L[3]===R-1&&L[0]===g1&&(M=Math.max(M,750)),L[4]===R-1&&L[6]&&(M=Math.max(M,1050)),L[4]===R-1&&!L[6]&&F.lengthCm===0&&(M=Math.max(M,F.kind===xn?1050:750))}let v=Math.abs(a.beats[R][1]-a.beats[R-1][1]);v>1&&(M=Math.max(M,700+v*200)),g.push(g[R-1]+r(M))}let p=n.events.length,T=g[x-1],b=r(mt.readMs[e]+250);for(let R of a.objects){let[M,v,L,F,D,O,G]=R,W=mt.hazards[M],se=g[F],K=W.lengthCm?se+W.lengthCm:G?g[D+1]-r(M1):g[D]+r(220);W.kind===Xn&&W.lengthCm&&(K=se+Math.min(W.lengthCm+Jt(i,10),r(260)));let le=O?Oa:0,ue=se-b;n.events.push({id:n.nextEvent++,chunk:o,hazard:M,kind:W.kind,motion:W.motion,lane:h(v),src:h(L),start:se,end:K,low:le+W.lowCm,high:le+W.highCm,base:le,ramp:M===g1?r(420):0,lock:ue,wake:ue-r(600),gone:0}),K>T&&(T=K)}let _=0,I=n.picks.length,A=r(190);for(let R=0;R<x;R++){let M=h(a.beats[R][1]),v=h(a.beats[R][2]),L=R?_1(n,p,g[R-1],h(a.beats[R-1][1]),M,g[R]):d-r(500);v>=0&&!_&&(_=n.nextGroup++);let F=R?_1(n,p,g[R-1],h(a.beats[R-1][2]>=0?a.beats[R-1][2]:a.beats[R-1][1]),v>=0?v:M,g[R]):L,D=R&&M!==h(a.beats[R-1][1])&&mu(n,p,h(a.beats[R-1][1]),g[R-1])&&mu(n,p,M,g[R])?1:0;n.guides.push({at:g[R],from:L,altFrom:F,hop:D,lane:M,alt:v,group:v>=0?_:0,chunk:n.count});let O=R+1<x?g[R+1]-r(260):g[R]+r(200);for(let G=0;G<2;G++){let W=G?v:M;if(!(W<0)&&!(R+1<x&&G===0&&v<0&&a.tier!==9&&(n.count+R)%4===3))for(let se=g[R]-r(200);se<=O;se+=A){if(G&&Jt(se-g[R]+r(200),A)&1)continue;let K=bT(n,p,se,W,i);K>=0&&x1(n,se,W,K,Ss,v>=0?_:0,v>=0?G+1:0)}}}let w=n.picks.splice(I).sort((R,M)=>R.at-M.at||R.id-M.id);for(let R of w)R.id=n.nextPick-w.length+(n.picks.length-I),n.picks.push(R);n.recent[n.count%6]=o,n.exitLane=h(a.beats[x-1][1]),n.exitHigh=mu(n,p,n.exitLane,g[x-1])?1:0,n.cursor=T,n.count++}function _1(n,e,t,i,s,r){let o=t;if(i===s)return o;for(let l=e;l<n.events.length;l++){let u=n.events[l];u.kind===xn&&u.ramp&&u.lane===i&&u.start<=t&&u.end>=t&&(o=Math.max(o,u.start+u.ramp))}let a=Math.min(i,s),c=Math.max(i,s);for(let l=e;l<n.events.length;l++){let u=n.events[l];u.lane<a||u.lane>c||u.start>=r||u.end<t||u.kind===xn&&u.lane===i||u.kind===xn&&mu(n,e,i,t)||u.end>o&&(o=u.end)}return o}function mu(n,e,t,i){for(let s=e;s<n.events.length;s++){let r=n.events[s];if(r.kind===xn&&r.lane===t&&r.start<=i&&r.end>=i)return!0}return!1}function bT(n,e,t,i,s){let r=0,o=85,a=Jt(s*330,1e3);for(let c=e;c<n.events.length;c++){let l=n.events[c];if(l.lane!==i)continue;if(l.kind===xn){if(t>=l.start&&t<=l.end)r=fo(l,t);else{if(t>l.end&&t<l.end+Jt(s*400,1e3))return-1;if(t<l.start&&t>l.start-Jt(s*M1,1e3)-10&&!l.ramp)return-1}continue}let u=l.start+l.end>>1,h=Math.abs(t-u);l.kind===uo?t>=l.start-Jt(s,5)&&t<=l.end+Jt(s,10)&&(o=50):h<a&&(o=Math.max(o,85+Jt(130*(a*a-h*h),a*a)))}return r+o}var ct=(n,e)=>Math.trunc(n/e),vu=1,Bd=2,kd=3,zd=4,Vd=5,_n=20,po=60,go=60,ST=170,TT=100,wT=18,ET=735,AT=1400,CT=30,A1=1500,C1=11,L1=78,RT=24,IT=12,Ba=600,ar=1200,Hd=2400,mo=360,Gd=30,yu=650,PT=42,LT=36,DT=10,NT=160,UT=480,FT=2500,Wd=1,Mu=2,Xd=4,OT=8,qd=16,bu=32,Su=64,Tu=128,wu=256,BT=512,Eu=1024,Yd=2048,Kd=4096,Zd=8192,kT=16384,zT=32768,VT=65536,Un=n=>(n*2-3)*88;function Jd(n,e={}){let t={key:n,course:E1(n,e.chunks),finish:0,done:0,tick:0,x:0,frac:0,speed:ho(n.difficulty,0),nominal:ho(n.difficulty,0),lane:1,y:Un(1),z:0,vz:0,high:0,air:0,coyote:0,duck:0,hold:0,dive:0,buffer:0,chase:0,grace:0,magnet:0,amp:0,servo:0,sled:0,sleds:1,drive:0,charge:0,fly:0,flyFrom:0,flyTo:0,sky:[],coins:0,score:0,scoreCm:0,base:e.base||1,noPick:e.noPick?1:0,boost:e.boost||0,group:0,branch:0,dead:0,cause:-1,caught:0,flags:0,lastPower:0,jumps:0,ducks:0,moves:0,roofCm:0,powers:0,stumbles:0,ei:0,pi:0,gi:0,slow:0,near:0,rivalX:1800,rivalLane:3,rivalPass:0,dareGot:0,dareDone:0,dareFail:0,lateId:0,forkKick:0};return e.force!==void 0&&(t.course.force=e.force,t.course.forceMirror=e.mirror||0),e.chunks?HT(t):N1(t),t}function HT(n){let e=n.course;for(;e.count<e.plan.length;)_u(e);n.finish=e.cursor+ct(Ud(e.d,e.cursor)*FT,1e3),e.cursor=1/0,n.rivalPass=1}var D1=n=>({won:!!n.done,metres:ct(n.x,100),coins:n.coins,score:n.score,clean:!n.dareFail});function N1(n){let e=n.course;for(;e.cursor<n.x+16e3;)_u(e);n.ei>200&&(e.events.splice(0,n.ei),n.ei=0,e.picks.splice(0,n.pi),n.pi=0,e.guides.splice(0,n.gi),n.gi=0)}var $i=n=>n.base*(n.amp>0||n.drive>0?2:1);function Od(n,e){if(!(n.grace>0)){if(n.sled>0){F1(n);return}if(n.stumbles++,n.charge=0,n.dareFail=1,n.lateId=0,n.chase>0){U1(n,e,1);return}n.chase=Ba,n.grace=30,n.flags|=Su}}function U1(n,e,t=0){n.dead=1,n.cause=e,n.caught=t,n.buffer=0,n.lateId=0,n.flags|=BT}function F1(n){n.sled=0,n.grace=150,n.dareFail=1,n.lateId=0,n.flags|=Tu;let e=n.course.events,t=n.x+ct(n.speed*12,10);for(let i=n.ei;i<e.length&&e[i].start<t;i++)e[i].end>=n.x-_n&&(e[i].gone=1)}function O1(n){n.high=n.servo>0?1:0,n.vz=n.high?AT:ET,n.air=1,n.coyote=0,n.duck=0,n.dive=0,n.buffer=0,n.jumps++,n.flags|=Wd}function jd(n,e){if(!(n.dead||n.done)){if(e===vu||e===Bd){let t=n.lane+(e===vu?-1:1);if(t<0||t>3){n.fly||Od(n,-2);return}let i=n.lane;n.lane=t,n.moves++,n.flags|=Xd,XT(n,i);return}n.fly||(e===kd?!n.air||n.coyote>0?O1(n):n.buffer=RT:e===zd?(n.buffer=0,n.ducks++,n.flags|=OT,n.air?(n.dive=1,n.coyote=0,n.vz>-A1&&(n.vz=-A1)):n.duck=L1):e===Vd&&n.sleds>0&&!n.sled&&(n.sleds--,n.sled=Hd,n.flags|=Eu))}}function B1(n){n.buffer=0,n.hold=0}function GT(n,e,t,i,s,r,o,a){let c=Un(n.lane),l=n.kind===Xn,u=l?n.start+15:n.start-_n,h=l?n.end-15:n.end+_n;if(t<u||e>h)return 0;let f=t-e,d=e<u?u:e,m=t>h?h:t,g=(R,M,v)=>f>0?R+ct((M-R)*(v-e),f):M,x=g(i,s,d),p=g(i,s,m);if(Math.max(x,p)<=c-po||Math.min(x,p)>=c+po)return 0;let T=g(r,o,d),b=g(r,o,m),_=Math.min(T,b),I=Math.max(T,b),A=I+(a?TT:ST),w;switch(n.kind){case Rd:case xu:w=_<n.high;break;case Xn:w=_<=0;break;case uo:w=A>n.low&&_<n.high;break;case y1:w=A>n.low&&_<n.base+70;break;case xn:w=I<fo(n,m)-go;break;default:w=_<n.high}return w?e>=u&&Math.abs(i-c)>=po?2:1:0}function R1(n,e,t){let i=n.course.events,s=0;for(let r=n.ei;r<i.length&&i[r].start<=e;r++){let o=i[r];if(o.kind!==xn||o.gone||e>o.end||Math.abs(n.y-Un(o.lane))>=po+28)continue;let a=fo(o,e);a>s&&t>=a-go&&(s=a)}return s}function WT(n,e){let t=n.course.events,i=e+ct(n.speed*13,10);for(let s=n.ei;s<t.length&&t[s].start<i;s++)if(t[s].end>=e-100&&!t[s].gone)return!1;return!0}function XT(n,e){n.lateId=0;let t=n.course.events,i=Math.max(1,n.speed);for(let s=n.ei;s<t.length&&t[s].start<n.x+i;s++){let r=t[s];if(r.gone||r.end<n.x||r.lane!==e||r.lane===n.lane)continue;let o=ct((r.start-n.x)*1e3,i);if(o>=NT&&o<=UT){n.lateId=r.id;return}}}function qT(n,e,t){let i=n.course;for(let s=0;s<5;s++)i.picks.push({id:i.nextPick++,at:t+40+s*36,lane:e,z:90,kind:Ss,group:0,branch:0,taken:0});for(i.picks.sort((s,r)=>s.at-r.at||s.id-r.id),n.pi=0;n.pi<i.picks.length&&i.picks[n.pi].at<n.x-60;)n.pi++}function YT(n,e,t){if(e.seen)return;e.seen=1,!n.dareFail&&!n.dareDone&&(n.dareGot++,n.dareGot>=DT&&(n.dareDone=1,n.coins+=30,n.score+=80*$i(n),n.flags|=Kd)),e.hazard===0&&e.hopped&&(e.gone=1,qT(n,e.lane,e.end+80),n.flags|=zT);let i=e.minZ??t;(e.kind===Rd||e.kind===xu||e.kind===Xn)&&i>=e.high&&i<e.high+42&&(n.near=LT,n.slow=PT,n.flags|=Yd)}function I1(n){n.coins++,n.score+=2*$i(n),n.flags|=qd,n.drive===0&&++n.charge>=Gd&&(n.charge=0,n.drive=mo,n.magnet<mo&&(n.magnet=mo),n.flags|=wu)}function KT(n,e){if(n.powers++,n.lastPower=e,n.flags|=bu,n.score+=30*$i(n),e===gu)n.magnet=ar;else if(e===Pd)n.amp=ar;else if(e===Ld)n.servo=ar,n.chase=0;else if(e===Dd){let t=n.speed,i=n.x+t*6;for(;n.course.cursor<i+t*4;)_u(n.course);for(;!WT(n,i);)i+=100;n.fly=1,n.flyFrom=n.x,n.flyTo=i,n.air=1,n.duck=n.dive=n.buffer=n.coyote=n.high=0,n.chase=0,n.vz=0,n.sky=[];let s=ct(t,8),r=n.lane,o=0;for(let a=n.x+ct(t*7,10);a<i-ct(t*8,10);a+=s,o++){if(o&&o%12===0){r+=r===0?1:r===3?-1:n.course.bits>>>o%24&1?1:-1,a+=ct(t,4);continue}n.sky.push({at:a,lane:r,z:yu+85,kind:v1,taken:0,id:o})}}}function k1(n){if(n.flags=0,n.dead||n.done)return;let e=n.course,t=e.events;n.tick++,(n.tick===1||n.tick%30===0)&&(n.nominal=Ud(e.d,n.x));let i=1e3;if(n.drive>0){let h=Math.min(n.drive,mo-n.drive,40);i+=ct(100*h,40)}n.slow>0&&(i=ct(i*82,100)),n.boost&&(i=n.boost),n.speed=ct(n.nominal*i,1e3);let s=n.x,r=n.y,o=ct(n.z,100);n.frac+=n.speed*10;let a=ct(n.frac,1200);for(n.frac-=a*1200,n.x+=a,n.scoreCm+=a,n.scoreCm>=100&&(n.score+=ct(n.scoreCm,100)*$i(n),n.scoreCm%=100);n.ei<t.length&&t[n.ei].end<n.x-1500;)n.ei++;n.chase>0&&n.chase--,n.grace>0&&n.grace--,n.magnet>0&&n.magnet--,n.amp>0&&n.amp--,n.drive>0&&n.drive--,n.buffer>0&&n.buffer--,n.slow>0&&n.slow--,n.near>0&&n.near--,n.forkKick>0&&n.forkKick--,n.fly||(n.servo>0&&n.servo--,n.sled>0&&n.sled--),n.rivalX+=ct(ct(n.nominal*92,100),120),!n.rivalPass&&n.x>n.rivalX+180&&(n.rivalPass=1,n.coins+=20,n.score+=50*$i(n),n.flags|=Zd);let c=Un(n.lane);if(n.y<c?n.y=Math.min(c,n.y+C1):n.y>c&&(n.y=Math.max(c,n.y-C1)),n.fly){let h=n.speed,f=ct(h*6,10),d=ct(h*7,10),m=yu;n.x-n.flyFrom<f&&(m=ct(yu*(n.x-n.flyFrom),f)),n.flyTo-n.x<d&&(m=ct(yu*(n.flyTo-n.x),d)),n.z=n.x-n.flyFrom<f?Math.max(m*100,n.z):Math.max(0,m)*100,n.x>=n.flyTo&&(n.fly=0,n.z=0,n.air=0,n.sky=[],n.flags|=Mu)}else{if(n.duck>0&&!(n.hold&&n.duck<10)&&n.duck--,n.hold&&!n.air&&n.duck===0&&(n.duck=10),n.air){n.coyote>0&&n.coyote--,n.vz-=n.high?CT:wT,n.z+=n.vz;let f=R1(n,n.x,Math.max(o,ct(n.z,100)));n.z<=f*100&&(n.vz<=0||f>0)&&(n.z=f*100,n.vz=0,n.air=0,n.high=0,n.coyote=0,n.flags|=Mu,n.dive&&(n.dive=0,n.duck=L1),n.buffer>0&&O1(n))}else{let f=R1(n,n.x,o);f*100>=n.z-go*100?n.z=f*100:(n.air=1,n.vz=0,n.coyote=IT,n.duck=0)}!n.air&&n.z>=Oa*100&&(n.roofCm+=a);let h=ct(n.z,100);for(let f=n.ei;f<t.length&&t[f].start<=n.x+_n;f++){let d=t[f];if(d.gone||d.end<s-_n)continue;let m=GT(d,s,n.x,r,n.y,o,h,n.duck>0);if(!m){if(d.start<=n.x+_n&&d.end>=n.x-_n&&(d.minZ=d.minZ===void 0?h:Math.min(d.minZ,h),d.hazard===0&&n.air&&(d.hopped=1)),d.end<n.x-_n){if(n.lateId&&d.id===n.lateId){let g=!n.dead&&n.lane!==d.lane&&Math.abs(n.y-Un(d.lane))>=po;n.lateId=0,g&&(n.coins+=8,n.score+=24*$i(n),n.flags|=kT)}Math.abs(n.y-Un(d.lane))<po+10&&YT(n,d,h)}continue}if(m===2){if(d.kind===Xn)continue;if(n.lane=d.lane+(r<Un(d.lane)?-1:1),n.y=r,Od(n,d.hazard),n.dead)return;continue}if(d.kind===xu){if(d.gone=1,Od(n,d.hazard),n.dead)return;continue}if(n.sled>0){F1(n);continue}U1(n,d.hazard);return}}let l=e.guides;for(;n.gi<l.length&&l[n.gi].at<n.x-3e3;)n.gi++;for(let h=n.gi;h<l.length&&l[h].at-400<=n.x;h++){let f=l[h];f.group&&f.group!==n.group&&(n.group=f.group,n.branch=Math.abs(n.y-Un(f.alt))<Math.abs(n.y-Un(f.lane))?2:1,n.branch===2&&(n.forkKick=48))}let u=e.picks;for(;n.pi<u.length&&u[n.pi].at<n.x-60;)n.pi++;if(!n.noPick){let h=ct(n.z,100);for(let f=n.pi;f<u.length&&u[f].at<=n.x+60;f++){let d=u[f];if(d.taken||d.group&&(d.group!==n.group||d.branch!==n.branch))continue;let m=Math.abs(n.y-Un(d.lane))<80;if(d.kind===Ss){if(n.fly&&n.x-n.flyFrom>200)continue;(n.magnet>0||m&&d.z<=h+200&&(d.z>=h-40||n.servo>0))&&(d.taken=1,I1(n))}else m&&!n.fly&&d.z<=h+200&&(d.taken=1,KT(n,d.kind))}for(let f of n.sky)f.taken||f.at>n.x+60||f.at<n.x-60||(n.magnet>0||Math.abs(n.y-Un(f.lane))<80)&&(f.taken=1,I1(n))}if(n.finish&&n.x>=n.finish){n.x=n.finish,n.done=1,n.buffer=0,n.flags|=VT;return}e.cursor<n.x+16e3&&N1(n)}function Au(n){if(n.dead||n.fly)return 0;let e=n.course.events,t=n.speed,i=ct(n.z,100);for(let s=n.ei;s<e.length&&e[s].start<n.x+ct(t*13,10);s++){let r=e[s];if(r.lane!==n.lane||r.gone||r.start<n.x-_n)continue;let o=ct((r.start-n.x)*1e3,t);if(r.kind===xn){if(r.ramp||i>=r.high-go)continue;return P1(n,r)}if(r.kind===bs||r.kind===Xn&&r.end-r.start>t)return P1(n,r);if(Math.abs(r.base-i)>100)continue;if(r.kind===uo){let c=ct((r.end-r.start+_n*2)*1e3,t);return n.duck>0||n.dive?0:o<Math.max(350,600-c)?3:0}if(n.air)return 0;let a=ct((r.end-r.start)*500,t);return o+a<=500&&o+a>=170?2:o+a>500?1:0}return 0}function P1(n,e){let t=n.course.events,i=r=>{if(r<0||r>3)return!1;for(let o=n.ei;o<t.length&&t[o].start<e.start+ct(n.speed,2);o++){let a=t[o];if(a.lane===r&&!a.gone&&a.end>n.x&&(a.kind===bs||a.kind===Xn&&a.end-a.start>n.speed||a.kind===xn&&!a.ramp))return!1}return!0},s=(r,o)=>{let a=n.lane+r;return e.start-n.x<ct(n.speed*35,100)?o:t.some(c=>c.lane===a&&!c.gone&&c.end>n.x-_n&&c.start<n.x+ct(n.speed*45,100))?0:o};for(let r=1;r<4;r++){if(i(n.lane-r))return s(-1,4);if(i(n.lane+r))return s(1,5)}return 0}var ZT=n=>mt.chunks.findIndex(e=>e.id===n),JT=["warm_hops","warm_duck","warm_side","warm_steps"].map(ZT),jT=[[1,3],[4,0],[11,1],[31,2],[61,4]],Qd=n=>Math.imul(n,2654435761)>>>0;function z1(n){if(n===1)return JT;let e=jT.filter(([o])=>n>=o).slice(-3).map(([,o])=>o),t=mt.chunks.map((o,a)=>a).filter(o=>e.includes(mt.chunks[o].tier)),i=Math.min(8,4+Math.floor(n/8)),s=[],r=Qd(n);for(;s.length<i;)r=Nd(r),s.push(...t.splice(r%t.length,1));return s}function V1(n){let e=n.course.picks.filter(t=>t.kind===Ss&&t.branch<2).length;return[Math.ceil(e/3),Math.ceil(e*2/3)]}var H1=(n,[e,t])=>n.won?[!0,n.coins>=e,n.coins>=t&&n.clean]:[!1,!1,!1];var{sin:ai,cos:DA,min:cr,max:Qi,abs:xo,PI:lr}=Math,hn=Object.fromEntries(mt.hazards.map((n,e)=>[n.id,e])),ep=95,ka=n=>Math.floor(Math.max(0,n)/400)%3;function G1(n){let e=new At;n.add(e),e.visible=!1;let t=new Ke,i=new vt,s=new P,r=new P,o=new $t,a=new Oe,c=[];function l(X,k,te,ie=!1){let Z=new Hs(X,k,te);Z.frustumCulled=!1,Z.count=0,Z.instanceMatrix.setUsage(tf),ie&&Z.setColorAt(0,a.set(16777215)),e.add(Z);let ce={m:Z,n:te,k:0};return c.push(ce),ce}let u=(X,k)=>l(X,nu,k),h=l(new Gt,new Yt({roughness:.55,metalness:.25}),1500,!0),f=l(new Gt,new Ht({toneMapped:!1}),1500,!0),d=new Map;function m(X,k,te,ie,Z=1,ce=1,Me=1,Ae=0,C=0,$=0){return X.k>=X.n?!1:(o.set(Ae,C,$),i.setFromEuler(o),t.compose(s.set(k,te,ie),i,r.set(Z,ce,Me)),X.m.setMatrixAt(X.k++,t),!0)}function g(X,k,...te){if(!m(X,...te))return;let ie=d.get(k);ie||(ie=new Oe(k),d.set(k,ie)),X.m.setColorAt(X.k-1,ie)}let x=(...X)=>g(h,...X),p=(...X)=>g(f,...X),T=3817287,b=1842980,_=12172480,I=15754266,A=16722458,w={pack:u(hg(),80),arch:u(fg(),60),booster:u(dg(),50),cabs:[N.white,N.red,N.steel].map(X=>u(pg(X),30)),trailer:u(iu(),60),carrier:u(iu(N.grey,N.dark),20),tow:u(iu(N.steel,N.hot),30),axle:u(mg(),160),end:u(gg(),60),badge:u(xg(),30),cyber:u(Uf(),30),post:u(_g(),40),capA:u(Ff(16765466),20),capR:u(Ff(A),30),tower:u(yg(),20),capsule:u(vg(),12),wing:u(Mg(),12),press:u(bg(),30),arm:u(Sg(),30),reel:u(Tg(),30),nose:u(wg(),16),body:u(Eg(),16),cradle:u(Ag(),80),coin:u(Cg(),300),glider:u(Pg(),1),flame:u(Lg(),2),field:u(Dg(),3),road:u(Ng(),26),convoy:u(Uf(),14),gantry:u(Ug(),8),halo:[null,1,2,3,4].map(X=>X&&u(Rg(su[X]),6)),power:[null,1,2,3,4].map(X=>X&&u(Ig(X),6))},R=new At,M=[];R.add(oo(Of())),e.add(R);let v=new At,L=[];v.add(oo(Of())),e.add(v);let F=null,D=null,O=0;Ql("rocket").then(X=>{let k=X.clone();k.computeBoundingBox();let te=k.boundingBox,ie=te.getCenter(new P),Z=te.getSize(new P);k.translate(-ie.x,-ie.y,-ie.z);let ce=new ht(k,eu());ce.scale.setScalar(8.4/(Math.max(Z.x,Z.y,Z.z)||1)),Z.y>=Z.x&&Z.y>=Z.z?ce.rotation.x=-lr/2:Z.x>=Z.z&&(ce.rotation.y=lr/2),F=ce,F.visible=!1,e.add(F)}).catch(()=>{});let G=Bf(!0),W=Bf(!1);for(let X of[-1,1]){let k=oo(G),te=oo(W);k.position.set(X*.1,.93,0),te.position.set(X*.24,1.44,0),R.add(k,te),M.push([k,te,X]);let ie=k.clone(),Z=te.clone();v.add(ie,Z),L.push([ie,Z,X])}function se(X,k,te,ie,Z,ce){let Me=Oa/100,Ae=te-ie,C=k-ie,$=0;Z?($=cr(4.6,Ae),m(w.cyber,X,0,C,1,1,$/4.6)):ie?m(w.end,X,0,C):($=cr(2.4,Ae),m(w.cabs[ce%3],X,0,C,1,1,$/2.4));let H=Ae-$;if(H>.05){m(Z?w.tow:ie?w.carrier:w.trailer,X,0,C-$,1,1,H);for(let Y=C-$-1.2;Y>k-te+.4;Y-=Qi(5,H/3))m(w.axle,X,0,Y);H>1.5&&m(w.axle,X,0,k-te+.8),ie&&H>3.5&&m(w.badge,X,1.5,C-H/2)}if(ie>0){let Y=Math.atan2(Me,ie),Q=Math.hypot(Me,ie);x(5857386,X,Me/2-.06,k-ie/2,1.5,.12,Q,Y);for(let he of[-1,1])p(7208858,X+he*.74,Me/2+.02,k-ie/2,.07,.07,Q,Y);for(let he=1;he<6;he++){let q=he/6;x(b,X,Me*q/2,k-ie*q,1.3,Me*q,.15),p(7208858,X,Me*q+.03,k-ie*q,.7,.04,.14,Y)}}}function K(X,k,te,ie){let Z=ue(X.lane),ce=X.base/100,Me=X.start,Ae=(X.end-X.start)/100;X.motion===Id&&(Me=w1(X,k),Ae*=1.5);let C=(k-Me)/100;if(C-Ae>12||C<-ep||X.kind===bs&&C-Ae>Qi(.5,ie.z-1.8)&&xo(Z-ie.x)<1.4)return;let $=T1(X,k)/1e3,H=C-Ae/2;switch(X.hazard){case hn.crate:m(w.pack,Z,ce,C);break;case hn.scanner:m(w.arch,Z,ce,C);break;case hn.array:m(w.booster,Z,ce,C);break;case hn.hauler:case hn.ramp:se(Z,C,Ae,X.ramp/100,!1,X.id);break;case hn.shuttle:{se(Z,C,Ae,0,!0,X.id),ai(te*16)>0&&p(A,Z,.85,C+.03,1.2,.1,.05);let Y=(k-X.start)/100;if(Y<0){let Q=cr(30,-Y);p(A,Z,.02,Y+Q/2,.12,.04,Q)}break}case hn.pulse:p(A,Z,.42,H,1.76,.08,.12),p(I,Z,.22,H,1.76,.05,.08),m(w.post,Z,0,H);break;case hn.split:case hn.broken:{let Y=X.hazard===hn.split,Q=Y?16765466:A;x(1182730,Z,0,H,.16,.16,Ae),m(Y?w.capA:w.capR,Z,0,C),m(Y?w.capA:w.capR,Z,0,C-Ae);for(let he=.6;he<Ae-.3;he+=Y?1.2:2)for(let q of[-1,1])p(Q,Z,.05,C-he,.9,.04,.08,0,q*.8);break}case hn.clamp:{le(Z,H,$<1),x(T,(Z+ue(X.src))/2,-.15,H,xo(Z-ue(X.src))+1.4,.15,Ae),m(w.tower,ue(X.src)+(Z-ue(X.src))*$,0,C);break}case hn.wings:X.src===X.lane?m(w.capsule,Z,0,C):(le(Z,H,$<1),m(w.wing,ue(X.src)+(Z-ue(X.src))*$,0,H,1,1,1,0,(1-$)*1.4));break;case hn.duct:{let Y=cr(1.9,Ae*.6);m(w.nose,Z,0,C,1,1,Y/1.9),m(w.body,Z,0,C-Y,1,1,Ae-Y);for(let Q=Y;Q<=Ae;Q+=3)m(w.cradle,Z,0,C-Q);m(w.cradle,Z,0,C-Ae);break}case hn.piston:{let Y=(1-$)*3;x(T,Z,8.2,H,1.6,.4,Ae),x(_,Z,6.1+Y/2,H,.4,3.8-Y,.4),m(w.press,Z,Y,C),$<1&&le(Z,H,!0);break}case hn.beam:m(w.arm,Z,0,C);break;case hn.sensor:m(w.reel,Z,0,C),p(ai(te*8)>0?16769354:16747034,Z,.4,H,.2,.08,.2);break}}function le(X,k,te){if(te)for(let ie of[-1,1])p(16777215,X+ie*.75,.05,k,.08,.06,1.4),p(16777215,X+ie*.75,1,k,.06,2,.06)}function ue(X){return Un(X)/100}function ve(X,k,te){let ie=te?te/100-70:1/0,Z=Math.floor(X/100);for(let Me=Math.floor(Z/10)-1;Me<=(Z+130)/10;Me++){let Ae=Me*10,C=ka(Ae),$=X/100-Ae;if(Ae>ie)break;if(C===0)for(let H of[-1,1])m(w.road,H*7,-1.5,$);if(C===1&&Me%5===0)for(let H of[-1,1])m(w.gantry,H*7.4,-21,$,1,1,1,0,H>0?lr:0)}let ce=X*.55;for(let Me=Math.floor((X-ce)/2600)-1,Ae=0;Ae<7;Ae++,Me++)for(let C of[-1,1]){let $=Me*2600+ce+(C>0?1300:0);$/100+10<ie&&ka(($-300)/100)===0&&ka(($+300)/100)===0&&m(w.convoy,C*7,-1.42,(X-$)/100-4.6,1,1,1,0,lr)}}function Ne(X,k,te){let ie=.12+te*.022;for(let Z=0;Z<34;Z++){let ce=Z*.618034%1,Me=Z*.754878%1,C=6-(Z*.56984%1*46+736-(X/100*1.25+k*2)%46)%46,$=(ce-.5)*15,H=-.6+Me*5.2+.3*ai(k*.9+Z);xo($)<1.1||p(15319968,$,H,C,.012,.012,ie)}}function Ge(X,k,te){let ie=X.rivalX,Z=(k-ie)/100;if(v.visible=!X.rivalPass&&Z<12&&Z>-ep,!v.visible){D=null;return}let ce=ue(X.rivalLane),Me=0,Ae=0,C=0;for(let H of X.course.events){if(H.start>ie+900)break;if(!(H.end<ie-200)){if(H.lane!==X.rivalLane){H.lane===X.rivalLane-1&&H.end>ie-250&&H.start<ie+500&&(C=1);continue}if(H.kind===xn)H.end>ie&&H.start<ie+400&&(Me=Qi(Me,fo(H,Qi(ie,H.start))/100));else if(H.kind===uo)H.start<ie+120&&H.end>ie-60&&(Ae=1);else if(H.kind===bs||H.kind===Xn&&H.end-H.start>700)H.start<ie+500&&H.end>ie-60&&(ce=null);else{let Y=(H.start+H.end)/2,Q=(ie-Y)/330;xo(Q)<1&&(Me=Qi(Me,(H.base+150*(1-Q*Q))/100))}}}ce===null&&(ce=C?ue(X.rivalLane)+1.5:ue(X.rivalLane-1)),D===null&&(D=ce,O=Me),D=Tt.damp(D,ce,11,te),O=Tt.damp(O,Me,14,te),v.position.set(D,O-.3*Ae,Z),v.rotation.x=Ae?-.75:-.14;let $=ai(ie*.0033*lr);for(let[H,Y,Q]of L)H.rotation.x=Q*$*.75,Y.rotation.x=-Q*$*.85}function nt(X,k,te,ie,Z,ce,Me=X?.x,Ae={x:0,y:9,z:0}){if(e.visible=ie,!ie){F&&(F.visible=!1),v.visible=!1,D=null;return}for(let q of c)q.k=0;let C=X.course.events;for(let q=Qi(0,X.ei-4);q<C.length;q++){let oe=C[q];if(oe.start>Me+ep*100)break;oe.gone||K(oe,Me,k,Ae)}let $=Me%400;for(let q=-800;q<6e3;q+=400)(Ae.y>1||xo(($-q)/100-Ae.z)>.5)&&x(2894378,0,-.12,($-q)/100,6.2,.04,.08);let H=q=>{if(q.taken)return;let oe=ue(q.lane),Ve=q.z/100,Be=(Me-q.at)/100,E=X.course.guides;for(let y=X.gi;y<E.length&&E[y].at<q.at+400;y++){let z=E[y];if(z.alt>=0&&q.lane===z.alt&&q.at>=z.at-200&&q.at<=z.at+2200){let ee=cr(1,Qi(0,(q.at-Me)/1600));oe=ue(z.alt)+(ue(z.lane)-ue(z.alt))*ee*.62}}if(X.magnet>0&&Be>-6){let y=1+Be/6;oe+=(Z-oe)*y,Ve+=(ce+1-Ve)*y}m(w.coin,oe,Ve,Be,1,1,1,0,1.1*ai(k*3+q.at*.004))},Y=X.course.picks;for(let q=X.pi;q<Y.length&&Y[q].at<Me+7e3;++q){let oe=Y[q];if(!oe.taken&&!(oe.group&&oe.group===X.group&&oe.branch!==X.branch))if(oe.kind===Ss)X.fly||H(oe);else{let Ve=ue(oe.lane),Be=oe.z/100+.2+.1*ai(k*4),E=(Me-oe.at)/100;m(w.halo[oe.kind],Ve,Be,E),m(w.power[oe.kind],Ve,Be,E,1.15,1.15,1.15,0,.7*ai(k*2.5))}}for(let q of X.sky)H(q);if(X.sled>0&&(X.sled>240||ai(k*20)>0)&&m(w.glider,Z,ce-.04,0),F){if(F.visible=!!X.fly,X.fly){F.position.set(Z,ce,.15),F.rotation.z=.05*ai(k*2),p(10148095,Z,ce+.15,.55,.18,.18,.22);for(let q of[-1,1])p(8308991,Z+q*.28,ce-.15,3.4,.16,.16,.7)}}else X.fly&&(x(14212579,Z,ce,0,1.1,1.1,6.4),p(10148095,Z,ce+.2,.4,.2,.2,.3));if(X.servo>0)for(let q of[-1,1])m(w.flame,Z+q*.12,ce+.06,.06,1,.75+.35*ai(k*47+q),1);if(X.magnet>0)for(let q=0;q<3;q++){let oe=(k*1.1+q/3)%1;m(w.field,Z,ce+.25+oe*1.35,0,1.35-.75*oe,1.35-.75*oe,1,lr/2)}ve(Me,k,X.finish),Ne(Me,k,X.speed/100),Ge(X,Me,te);let Q=Qi(X.chase,360-X.tick),he=X.chase>0?cr(1,(Ba-X.chase)/40,X.chase/60):Qi(0,cr(1,Q/80));if(R.visible=he>0&&!(Ae.y<2.4&&Ae.z>1),he>0){let q=ai(X.tick/120*3.3*lr);R.position.set(Z-(Z<-2?-.95:.95),ce+.04*xo(q),1.9+(1-he)*4),R.rotation.x=-.15;for(let[oe,Ve,Be]of M)oe.rotation.x=Be*q*.7,Ve.rotation.x=-Be*q*.8}for(let q of c)q.m.count=q.k,q.m.visible=q.k>0,q.k&&(q.m.instanceMatrix.needsUpdate=!0,q.m.instanceColor&&(q.m.instanceColor.needsUpdate=!0))}return{draw:nt}}var we=n=>document.getElementById(n),yn=(n,e)=>{let t=we(n);t.textContent!==e&&(t.textContent=e)},Pt=n=>Math.round(n).toLocaleString("en-US"),ip=matchMedia("(pointer:coarse)").matches,sp=matchMedia("(prefers-reduced-motion:reduce)"),tp=window.webkit?.messageHandlers?.farstride,q1=!!tp,Y1=!0,Ru=n=>{Y1=n},Ts=n=>{Y1&&tp&&tp.postMessage(n)},Ai=(n,e)=>'<svg viewBox="0 0 24 24" aria-hidden=true class='+(e?"fill":"line")+">"+n+"</svg>",_o={pause:Ai('<path d="M7 5h3.4v14H7zM13.6 5H17v14h-3.4z"/>',1),magnet:Ai('<path d="M5 4v7.5a7 7 0 0 0 14 0V4h-4.2v7.3a2.8 2.8 0 0 1-5.6 0V4z"/><path d="M5 8h4.2M14.8 8H19"/>'),double:Ai('<path d="M4 9l6 7M10 9l-6 7M13.5 10a3 3 0 1 1 5.4 1.9L13.4 18H20"/>'),boost:Ai('<path d="M5 12l7-7 7 7M5 19l7-7 7 7"/>'),ship:Ai('<path d="M12 2.5c3 2.6 4.2 6 4.2 9.5v5H7.8v-5c0-3.500 1.200-6.900 4.200-9.500zM7.800 13L4.500 17.500V20h3.300M16.200 13l3.300 4.500V20h-3.300M12 17v4.500"/>'),glider:Ai('<path d="M2.500 13.500l5-3h11l3 3-3 1.500h-13zM7 18.500h10"/>'),sentry:Ai('<path d="M12 3.500L21.500 20h-19zM12 10v4.500M12 17v.500"/>'),star:Ai('<path d="M12 2.800l2.800 6 6.500.8-4.800 4.500 1.300 6.500L12 17.400l-5.800 3.200 1.300-6.500L2.700 9.600l6.500-.8z"/>',1),left:Ai('<path d="M15 5l-7 7 7 7"/>'),right:Ai('<path d="M9 5l7 7-7 7"/>')};function za(n,e){let t=we(n),i=Math.max(0,Math.min(1,e)).toFixed(3);t.dataset.at!==i&&(t.dataset.at=i,t.style.setProperty("--at",i))}var Cu=new Map,W1="";function Iu(n){let e=n.map(t=>t.id+Math.ceil(t.p*48)).join();if(e!==W1){W1=e;for(let[t,i]of Cu)n.some(s=>s.id===t)||(i.remove(),Cu.delete(t));for(let{id:t,p:i,name:s}of n){let r=Cu.get(t);r||(r=document.createElement("div"),r.className="gauge "+t,r.innerHTML=_o[t],r.setAttribute("role","img"),r.setAttribute("aria-label",s),Cu.set(t,r),we("gauges").append(r)),r.style.setProperty("--left",Math.max(0,Math.min(1,i)).toFixed(3))}}}function K1(n,e,t=0,i=!1){yn("score",n),yn("stats",e);let s=we("charge"),r=t.toFixed(2);s.dataset.v!==r&&(s.dataset.v=r,s.style.setProperty("--left",r)),s.classList.toggle("on",i)}var np;function es(n,e=!1){let t=we("spark");t.textContent=n,t.classList.toggle("big",e),np?.cancel(),np=t.animate(sp.matches?[{opacity:1},{opacity:1,offset:.7},{opacity:0}]:[{opacity:0,transform:"translate(-50%,8px) scale(.86)"},{opacity:1,transform:"translate(-50%,0) scale(1)",offset:.14},{opacity:1,transform:"translate(-50%,0) scale(1)",offset:.72},{opacity:0,transform:"translate(-50%,-10px) scale(1)"}],{duration:e?1300:800,easing:"ease-out"})}var Z1=()=>np?.cancel(),QT={jump:["Jump","Swipe up to jump","Press \u2191 to jump"],duck:["Duck","Swipe down to duck","Press \u2193 to duck"],left:["Left","Swipe left to change wire","Press \u2190 to change wire"],right:["Right","Swipe right to change wire","Press \u2192 to change wire"]},X1="";function Pu(n="",e=!1){let t=n+(e?"!":"");if(t===X1)return;X1=t;let i=we("cue");i.className=n?"on "+n+(e?" teach":""):"",yn("cueText",n?QT[n][e?ip?1:2:0]:"")}function Lu(){sp.matches||we("veil").animate([{opacity:1},{opacity:0}],{duration:320,easing:"ease-out"})}function Du(n){let e=we("count"),t=n>0?String(Math.ceil(n/.55)):"";e.textContent!==t&&(e.textContent=t,t&&!sp.matches&&e.animate([{opacity:0,transform:"translate(-50%,-50%) scale(1.35)"},{opacity:1,transform:"translate(-50%,-50%) scale(1)"}],{duration:180,easing:"ease-out"}))}function ur(n,e,t,i,s=[]){let r=we(n);(r.children.length!==e.length||[...r.children].some((o,a)=>o.textContent!==e[a]))&&r.replaceChildren(...e.map((o,a)=>{let c=document.createElement("button");return c.textContent=o,c.onclick=()=>r.pick(a),c})),r.pick=i,[...r.children].forEach((o,a)=>{o.setAttribute("aria-pressed",a===t),o.disabled=s.includes(a)})}var J1=10,rp=["","","jump","duck","left","right"],ew=3,j1={left:vu,right:Bd,jump:kd,duck:zd,sled:Vd},$1=[["coins","Collect % coins",150],["jumps","Jump % times",15],["ducks","Duck % times",10],["moves","Change wire % times",20],["roof","Run % m on truck roofs",80],["powers","Grab % power-ups",2],["dist","Run % m",800]];function Q1({scene:n,cue:e,learn:t,learned:i}){let s=new URLSearchParams(location.search),r=s.has("seed")?Number(s.get("seed"))>>>0:null,o={best:[0,0,0],level:1,set:0,prog:[0,0,0],carry:0,seen:{}},a=0,c=!1,l=!1;try{if(localStorage.hwSolo8)Object.assign(o,JSON.parse(localStorage.hwSolo8));else if(localStorage.hwSolo7){let D=JSON.parse(localStorage.hwSolo7);Object.assign(o,{level:D.level||1,set:D.set||0,prog:D.prog||[0,0,0]})}}catch{}let u=()=>{try{localStorage.hwSolo8=JSON.stringify(o)}catch{}},h=D=>{let[O,G,W]=$1[(o.set*3+D)%$1.length],se=Math.round(W*(1+o.set*.25));return{k:O,goal:se,text:G.replace("%",se)}},f=(D,O)=>O==="roof"?Math.floor(D.roofCm/100):O==="dist"?Math.floor(D.x/100):D[O],d=G1(n);f1(D=>I&&ka(D)===2);let m=we("sled");m.innerHTML=_o.glider;let g=null,x=0,p=[0,0],T=0,b=1,_=0,I=!1,A=!1,w=null,R=!0,M=()=>g.course.events.find(D=>D.end>=g.x-_n&&D.lane===g.lane&&!D.gone&&D.start<g.x+g.speed*1.3),v=null;function L(){!v||g.dead||v.end>g.x||(o.seen[v.hazard]=(o.seen[v.hazard]||0)+1,v=null)}let F={get run(){return g},best:D=>o.best[D]||0,start(D,O=0){if(b=D,x=O,_=0,R=!1,A=!1,c=l=!1,w=v=null,x){g=Jd({rules:mt.rulesVersion,mode:0,seed:Qd(x),difficulty:D,sector:0,openingId:0},{chunks:z1(x)}),p=V1(g);return}let G=r??(T===0&&!o.best.some(Boolean)?mt.devSeed:Math.random()*4294967296>>>0);T++,g=Jd({rules:mt.rulesVersion,mode:1,seed:G,difficulty:D,sector:0,openingId:0},{base:o.level})},act(D){g&&j1[D]&&(rp[Au(g)]===D&&t(D),jd(g,j1[D]),F.feedback())},hold(D){g&&(g.hold=D?1:0)},release(){g&&B1(g)},feedback(){let D=g.flags;D&&(g.flags=0,D&Zd&&es("Rival passed"),D&Kd&&es("No-hit bonus"),D&Yd&&es("Close!"),D&bu&&es(It.power[g.lastPower],!0),D&wu&&es(It.streak,!0),D&Eu&&es(It.glider,!0),D&Tu&&es(It.glider+" lost",!0),D&Su&&(A=!0,es("Stumble! One more ends the run",!0)),D&Wd&&e("launch"),D&Xd&&e("load"),D&Mu&&e("land",2),D&qd&&e("coin",g.coins),D&(bu|wu|Eu)&&e("boost"),D&(Su|Tu)&&e("hit",1))},step(){w={x:g.x,y:g.y,z:g.z},k1(g),F.feedback(),L(),g.air?(g.fly||g.z/1e4<_)&&(_=g.z/1e4):_=g.z/1e4},get ground(){return _},get wallAhead(){let D=g.course.events.find(O=>O.lane===g.lane&&!O.gone&&O.end>g.x&&(O.kind===bs||O.kind===xn&&!O.ramp&&g.z/100<O.high-go));return D?(g.x-D.start)/100:-1/0},remaining:D=>g?.finish?g.finish/100-D:1/0,reason(){let D=mt.hazards[g.cause];return g.caught?"Two stumbles in a row and the Sentry caught you":D?sg[D.id]:"Run over"},get hitSolid(){let D=mt.hazards[g.cause];return!!D&&D.kind!==Xn},get fallSide(){let D=g.course.events.find(O=>O.hazard===g.cause&&Math.abs(O.lane-g.lane)===1&&O.start<=g.x+_n&&O.end>=g.x-_n);return g.caught&&D?Math.sign(g.lane-D.lane):g.lane<2?-1:1},settle(){if(R||!g)return 0;if(R=!0,!x){c=g.score>(o.best[b]||0),o.best[b]=Math.max(o.best[b]||0,g.score);for(let O=0;O<3;O++){let G=h(O);o.prog[O]=Math.min(G.goal,o.prog[O]+f(g,G.k))}[0,1,2].every(O=>o.prog[O]>=h(O).goal)&&(o.level=Math.min(30,o.level+1),o.set++,o.prog=[0,0,0],l=!0)}let D=(o.carry||0)+g.coins;return a=Math.floor(D/J1),o.carry=D%J1,u(),a},goals:D=>[0,1,2].map(O=>{let G=h(O);return{text:G.text,goal:G.goal,now:Math.min(G.goal,o.prog[O]+(D&&g?f(g,G.k):0))}}),get level(){return o.level},result(){let D=D1(g);return{...D,best:o.best[b],record:c,promoted:l,level:o.level,banked:a,mission:x,length:Math.floor(g.finish/100),coinGoals:p,medals:H1(D,p)}},draw(D,O,G,W,se,K){I=G&&!!g;let le=(X,k)=>w&&Math.abs(k-w[X])<200?w[X]+(k-w[X])*se:k,ue=w&&Math.abs(g.z-w.z)<2e4?w.z+(g.z-w.z)*se:g?.z;if(d.draw(g,D,O,I,g?le("y",g.y)/100:0,g?ue/1e4:0,g?le("x",g.x):0,K),m.hidden=!W||!g.sleds||g.sled>0||!!g.fly,!W)return;m.classList.toggle("call",A&&g.chase>0),K1(Pt(g.score),`${x?"Mission "+Pt(x)+"   ":""}${Pt(g.x/100)} m   ${Pt(g.coins)} coins${$i(g)>1?"   \xD7"+$i(g):""}`,g.drive>0?g.drive/mo:g.charge/Gd,g.drive>0);let ve=[];g.chase>0&&ve.push({id:"sentry",p:g.chase/Ba,name:"Sentry close behind"}),g.fly&&ve.push({id:"ship",p:(g.flyTo-g.x)/Math.max(1,g.flyTo-g.flyFrom),name:It.power[4]}),g.magnet>0&&!g.drive&&ve.push({id:"magnet",p:g.magnet/ar,name:It.power[1]}),g.amp>0&&ve.push({id:"double",p:g.amp/ar,name:It.power[2]}),g.servo>0&&ve.push({id:"boost",p:g.servo/ar,name:It.power[3]}),g.sled>0&&ve.push({id:"glider",p:g.sled/Hd,name:It.glider}),Iu(ve);let Ne=rp[Au(g)],Ge=Ne&&M(),nt=Ge&&(x&&x<=3||(o.seen[Ge.hazard]||0)<ew);nt&&(v=Ge),Pu(Ge&&(nt||!i(Ne))?Ne:"",Ge&&!i(Ne))},get teaching(){let D=g&&rp[Au(g)];return!!D&&!i(D)}};return F}var tw=Math.PI*2,{sin:Nu,cos:nw,exp:lp,min:hr,max:hp}=Math,op=n=>hp(0,hr(1,n)),tx={start:.32,coin:.48,step:.39,load:.29,launch:.43,land:.73,hit:.88,boost:1.22,clear:1.07,pause:.19},iw=[1,1.125,1.25,1.5,1.6875,2],Lt,ws,ts,ex=-1,fp=!1,up=!1,ap=new Map,cp=25839;function dp(){return cp=Math.imul(1664525,cp)+1013904223>>>0,cp/2147483648-1}function sw(n){let e=Lt.createBuffer(1,Math.ceil(tx[n]*24e3),24e3),t=e.getChannelData(0);function i(a,c,l,u,h=c,f=.08,d=.001){let m=0,g=Math.floor(a*24e3),x=hr(t.length,g+Math.ceil(7*u*24e3));for(let p=g;p<x;p++){let T=(p-g)/24e3;m+=tw/24e3*(c+(h-c)*hr(1,T/f)),t[p]+=l*hr(1,T/d)*lp(-T/u)*Nu(m)}}function s(a,c,l,u,h=.001){let f=0,d=0,m=Math.floor(a*24e3);for(let g=m;g<t.length;g++){let x=(g-m)/24e3;f+=u*(dp()-f),d+=.016*(f-d),t[g]+=(f-d)*c*hr(1,x/h)*lp(-x/l)}}function r(a,c){s(a,.31*c,.009,.88),i(a,1790,.08*c,.015),i(a+.014,833,.081*c,.02)}function o(a,c,l){i(a,c,.118*l,.111),i(a,2.71*c,.039*l,.055),i(a+.008,1.006*c,.057*l,.098),s(a,.093*l,.009,.7)}switch(n){case"step":case"land":{let a=n==="step"?.52:1;i(0,171,.35*a,.064,63,.055),s(0,.58*a,.043,.41),i(.005,286,.136*a,.073),i(.009,473,.061*a,.12,461,.26),i(.016,716,.041*a,.095),r(.044,.72*a),n==="land"&&(s(.054,.44,.074,.24),i(.062,153,.146,.133,129,.21),i(.053,309,.089,.18),r(.128,.39));break}case"load":i(0,356,.104,.126,187,.19,.019),i(0,697,.046,.11,396,.19,.017),s(0,.25,.11,.24,.03),r(.06,.38);break;case"launch":s(0,.53,.098,.35,.015),i(.002,149,.193,.09,77,.069),i(0,324,.117,.081,924,.138,.013),i(.021,656,.068,.065,1784,.12,.012),i(.035,237,.086,.119),r(.017,.56);break;case"hit":i(0,183,.39,.099,48,.071),s(0,.79,.073,.69),s(.037,.49,.17,.18);for(let a=0;a<4;a++){let c=.017+a*a*.021;i(c,[341,901,532,1308][a],.106/(1+a*.36),.119),r(c,.68/(1+a*.45))}break;case"boost":i(0,132,.274,.21,43,.188),i(.035,261,.168,.22,472,.36,.076),s(0,.48,.15,.7,.027),s(.02,.92,.39,.38,.068);break;case"coin":o(0,988,1);break;case"clear":[440,660,880,1100].forEach((a,c)=>o(c*.117,a,1.01)),i(.215,220,.108,.244,220,.1,.051);break;case"start":r(0,.7),i(.031,396,.084,.071,668,.085);break;case"pause":r(0,.4),i(0,580,.065,.055,311,.05);break}for(let a=0;a<t.length;a++)t[a]*=hr(1,(t.length-a-1)/320);return e}function rw(){let n=Lt.createBuffer(1,96e3,24e3),e=n.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=dp();function t(i,s,r){let o=Lt.createGain();o.gain.value=0,o.connect(ws);let a,c;if(s==="sine")a=Lt.createOscillator(),a.type=s,a.frequency.value=i,c=a.frequency,a.connect(o);else{a=Lt.createBufferSource(),a.buffer=n,a.loop=!0;let l=Lt.createBiquadFilter();l.type=s,l.Q.value=r,l.frequency.value=i,c=l.frequency,a.connect(l).connect(o)}return a.start(),(l,u=i)=>{let h=Lt.currentTime;o.gain.setTargetAtTime(l,h,.044),c.setTargetAtTime(u,h,.062)}}return{gust:t(243,"lowpass",0),rush:t(757,"bandpass",.83),servo:t(193,"sine"),tooth:t(586,"sine"),jet:t(154,"bandpass",.61),fan:t(1272,"bandpass",.5)}}function nx(){ws&&ws.gain.setTargetAtTime(fp?0:.78,Lt.currentTime,.015)}function Uu(n){fp=!!n,nx()}function Va(){if(!Lt){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;try{Lt=new n({latencyHint:"interactive"})}catch{try{Lt=new n}catch{return}}ws=Lt.createGain(),ws.gain.value=0;let e=Lt.createDynamicsCompressor();e.threshold.value=-10,e.knee.value=6,e.ratio.value=9,e.attack.value=.003,e.release.value=.117,ws.connect(e).connect(Lt.destination),ts=rw(),nx()}Lt.state!=="running"&&Lt.resume().catch(()=>{})}function Ha(n,e=0){if(n==="pause"&&(up=!0,ts))for(let s of Object.values(ts))s(0);if(n==="start"&&(up=!1),!Lt||fp||!Object.prototype.hasOwnProperty.call(tx,n))return;ap.has(n)||ap.set(n,sw(n));let t=Lt.createBufferSource();t.buffer=ap.get(n),t.playbackRate.value=n==="coin"?iw[hp(0,Math.floor(e)-1)%6]:n==="step"?(e%2?.943:1.025)+dp()*.019:n==="hit"&&e?.72:1;let i=Lt.createGain();if(i.gain.value=n==="land"&&e?hr(1.08,.6+.16*Math.abs(e)):1,t.connect(i),n==="step"&&Lt.createStereoPanner){let s=Lt.createStereoPanner();s.pan.value=e%2?-.113:.113,i.connect(s).connect(ws)}else i.connect(ws);t.start()}function ix(n=0,e=0,t=0,i=0,s=-1){if(!Lt||Lt.state!=="running")return;let r=Lt.currentTime;if(r-ex<.04)return;ex=r;let o=op(n*.122),a=op(i*.54),c=s<0?0:op(s*4)*lp(-hp(0,s-.93)*.64),l=.89+.14*Nu(1.17*r)+.13*nw(.57*r),u=o*(1-.76*e)*(1-.85*a),h=182+35*o+91*t+15*Nu(15*r),f=up||document.hidden?0:1;ts.gust(f*l*(.121+.082*o+.33*a),225+157*a),ts.rush(f*(.019+.13*a+.051*e),680+290*a),ts.servo(f*u*(.008+.004*Nu(21*r)),h),ts.tooth(f*u*.003,h*3.066),ts.jet(f*c*.73,165+53*c),ts.fan(f*c*.255,981+600*c)}var{min:ow,max:sx,exp:Fu,sin:Ga,cos:aw,PI:rx,sqrt:cw}=Math,{smoothstep:Wa}=Tt,Xa=new P,qa=new P,mp=new vt,Ci=new vt,ax=new vt,ci=new P,ox=new P,pp=new $t,cx={},fr=0,yo=1,gp=-18.8,xp=0,_p=0,Ri;function lw(){let n=new At;Bt.add(n);let e=new ht(new Pn(19,19),new an({side:Qt,transparent:!0,depthWrite:!1,uniforms:{clock:{value:0}},vertexShader:"varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;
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
  }`}));n.add(e);let t=new At,i=new Qo(new Gt(1,1,1));for(let s=0;s<18;s++){let r=new Ws(i,new hs({color:s%3===0?16765066:8508159,transparent:!0,opacity:.74}));t.add(r)}return n.add(t),{node:n,disc:e,lattice:t}}function lx(){Ri&&(Ri.node.visible=!1)}function ux(n,e,t,i){fr=n,yo=e,xp=t?-2.2:6,Xa.copy(_t.position),ax.copy(_t.quaternion),qa.copy(Ze.position),t&&(qa.z+=.45),mp.copy(Ze.quaternion),gp=Ad(Xa.x+yo*1.44,i+xp*1.48),_p=cw(2*(Xa.y-gp-.25)/3.71);for(let[s,r]of Object.entries(Wt))cx[s]=r.quaternion.clone();fr&&(Ri??=lw(),Ri.node.visible=!0,Ri.disc.visible=fr===1,Ri.lattice.visible=fr===2)}function hx(n,e){let t=fr?n*.63:ow(n,_p),i=fr?0:sx(0,n-_p),s=Wa(n,0,.82),r=1-Fu(-i*8),o=i>0?.34*Fu(-i*4.8)*Math.abs(Ga(13*i)):0,a=xp*1.67*(1-Fu(-t*.61));_t.position.copy(Xa),_t.position.y+=-1.855*t*t+o,_t.position.x+=yo*(1.53*(1-Fu(-t))+.18*r),_t.position.z-=a+.21*r,Ci.setFromEuler(pp.set(-1.21*t,yo*.45*t,yo*.92*t,"YXZ")),_t.quaternion.copy(ax).multiply(Ci),Ci.setFromEuler(pp.set(0,rx/2+yo*.6,rx/2,"YXZ")),_t.quaternion.slerp(Ci,r);for(let c=0;c<2;c++){let u=function(h,f,d,m){let g=h+c;Ci.setFromEuler(pp.set(f,d,m)),Wt[g].quaternion.slerpQuaternions(cx[g],Ci,s)},l=c*2-1;u("Upper",-l*(1.19+.76*Ga(t*3.3+l))*(1-.43*r),l*.12,.63+.61*Ga(l+t*4)),u("Lower",0,0,.69+.31*aw(t*5+l)),u("Thigh",-.13*l,0,.54+.41*Ga(4*t+l)),u("Shin",0,0,-1.04-.54*Ga(4*t+l))}if(e===1)ci.set(.24,.43,0).applyQuaternion(_t.quaternion).add(_t.position),ci.y=sx(ci.y,gp+.14),ox.set(1,-.37,0).applyQuaternion(_t.quaternion).add(ci),Ze.position.copy(ci),Ze.up.set(0,1,0).applyQuaternion(_t.quaternion),Ze.lookAt(ox),Ze.up.set(0,1,0),Ci.copy(Ze.quaternion),Ze.quaternion.slerpQuaternions(mp,Ci,Wa(n,0,.38)),Ze.position.lerpVectors(qa,ci,Wa(n,0,.28));else{let c=Wa(n,0,.94);ci.copy(qa).sub(Xa).add(_t.position),ci.y+=.34*s,Ze.position.lerpVectors(qa,ci,c),Ze.lookAt(_t.position),Ci.copy(Ze.quaternion),Ze.quaternion.slerpQuaternions(mp,Ci,c)}if(fr){let c=Wa(n,0,5);Ze.getWorldDirection(ci),Ri.node.position.copy(e===1?Ze.position:_t.position).addScaledVector(ci,13-12.6*c),Ri.node.quaternion.copy(Ze.quaternion),Ri.disc.material.uniforms.clock.value=n,Ri.lattice.children.forEach((l,u)=>{let h=.36*1.32**((u+5*n)%18);l.scale.setScalar(h),l.rotation.set(.27*n+u*.072,n*.39,.66*n+u*.12)})}return i>0}var{damp:Ou,clamp:yp}=Tt,fx=5,dx=1.58,px={load:"light",launch:"light",land:"soft",hit:"heavy",boost:"medium",clear:"success"};function Yn(n,e){Ha(n,e),px[n]&&Ts(px[n])}var ot=Q1({scene:Bt,cue:Yn,learn:Ym,learned:qm}),mx=[],Ya=n=>mx.push(n);function qn(n){let e=fe.phase;fe.phase=n,ot.release();for(let t of mx)t(n,e)}function ku(){let n=ot.settle();n&&(ke.wallet+=n,Ln())}function vo(){if(Va(),Yn("start"),fe.phase==="pause"){qn("run"),fe.resumeIn=1.65;return}ot.start(ke.difficulty,fe.mode===0?fe.level:0),Object.assign(fe,{resumeIn:0,fallTime:0,launchTime:-1}),Object.assign(Vn,{distance:0,side:or(1),height:0,pace:ot.run.speed/100,steps:0,airborne:!1,jumpAt:0,sinceLanding:10,turn:0,tilt:0,lean:0,crouch:0,drive:0,before:null}),pu(wa()),qn("run")}function Ka(){fe.phase==="run"&&(fe.resumeIn=0,Yn("pause"),qn("pause"))}function gx(){ku(),fe.phase="menu",vo()}function xx(){ku(),qn("menu")}function zu(n){fe.phase==="run"&&fe.resumeIn<=0&&ot.act(n)}function uw(){fe.fallTime=fe.fallKind=0,qn("fall"),Yn("hit"),fe.mode===0&&(ke.falls++,ke.falls>=ke.hole&&(fe.fallKind=ke.falls%100===0?2:1,ke.hole=ke.falls+10+Math.floor(Math.random()*21)),Ln()),ku(),ux(fe.fallKind,ot.fallSide,ot.hitSolid,Vn.distance)}function hw(){fe.launchTime=0,Yn("launch"),qn("extract")}function Bu(n){if(n){let e=ot.result().medals.filter(Boolean).length;ke.medals[fe.level]=Math.max(ke.medals[fe.level]||0,e),ke.launched=1,fe.level=Math.min(1e6,fe.level+1),fe.unlocked=Math.max(fe.unlocked,fe.level),Yn("clear"),Ln()}ku(),lx(),qn(n?"win":"lost")}function vp(){fe.phase==="fall"&&fe.fallTime>.5?Bu(!1):fe.phase==="extract"&&ke.launched&&fe.launchTime>.5&&Bu(!0)}var fw=n=>yp(3+(n-6)*.055,3,3.9);function dw(n){let e=ot.run,t=Vn,i=t.airborne;t.pace=e.speed/100,t.distance=e.x/100,t.side=e.y/100,t.height=e.z/1e4,t.sinceLanding+=n,t.airborne=!!e.air,e.air?t.jumpAt=e.fly?.5:yp(.5-e.vz/1600,.12,.88):(t.jumpAt=0,i&&(t.sinceLanding=0));let s=yp((or(e.lane)*100-e.y)/120,-1,1);s?t.turn=Math.sign(s):e.air||(t.turn=0),t.tilt=Ou(t.tilt,s,18,n),t.lean=Ou(t.lean,.04*Math.sin(t.steps*Math.PI)+.3*t.tilt,14,n),t.crouch=Ou(t.crouch,e.duck>0?1:0,28,n),t.drive=Ou(t.drive,e.air&&e.vz>0?.6:0,12,n);let r=Math.floor(t.steps);t.steps+=n*fw(t.pace),r!==Math.floor(t.steps)&&!e.air&&!e.sled&&t.sinceLanding>.12&&Yn("step",Math.floor(t.steps))}function Mp(n){if(fe.phase==="pause")return;let{distance:e,side:t,height:i,steps:s}=Vn;Vn.before={distance:e,side:t,height:i,steps:s},fe.clock+=n,fe.phase==="run"?(ot.step(),dw(n),ot.run.dead?uw():ot.run.done&&hw()):fe.phase==="extract"?(fe.launchTime<dx&&fe.launchTime+n>=dx&&Yn("boost"),fe.launchTime+=n,fe.launchTime>=fx&&Bu(!0)):fe.phase==="fall"&&(fe.fallTime+=n,fe.fallTime>=(fe.fallKind?fx:2.2)&&Bu(!1))}var{sin:Hu,cos:pw,max:dr,min:vx,abs:mw,PI:bp}=Math,{damp:Gu,clamp:gw,smoothstep:_x}=Tt,Za=1/120,xw=.14,_w=7,sn={held:!1,owed:0,ahead:1,tempo:1},Dt={side:0,floor:0,ground:0,cut:!0},Mo=()=>{Dt.cut=!0};Ya((n,e)=>{n==="run"&&e!=="pause"&&Mo()});function yw(n,e,t){Ze.fov=44,Ze.position.set(n+.92+.44*Hu(fe.clock*.41),e+1.24,t?3.32:4.2),Ze.lookAt(n-(t?1.17:0),e+(t?.94:.39),0)}function vw(n,e,t,i){let{crouch:s,drive:r,lean:o,steps:a}=Vn,c=Hu(a*bp-.41);Ze.fov=i?95:106,Ze.position.set(Dt.side+.04*c+.2*o,Dt.floor+1.33+e-.52*s-.14*t+.026*pw(a*2*bp)-.02*r,dr(-.225-.25*s,ot.wallAhead+.2)),Ze.lookAt(n+o*.53+.07*c,Dt.floor+.14+e*.58+ot.ground*.42-.2*s,-3.83),Ze.rotateZ(o*.69+.014*c+.024*t)}function Mw(n,e,t){let i=ot.ground,s=n-i,r=!!ot.run?.fly;e>0&&(Dt.ground=Gu(Dt.ground,i,6,e)),Ze.fov=(t?60:74)+gw((Vn.pace-11)*.6,0,6)+(r?6:0),r?(Ze.position.set(Dt.side+3.4,Dt.ground+2.4,t?8.4:9.6),Ze.lookAt(Dt.side,Dt.ground+.2,-2.4)):(Ze.position.set(Dt.side*.8,dr(3.6,Dt.ground+3.5)+.3*s,t?5.2:6.6),Ze.lookAt(Dt.side*.7,Dt.ground+.6+.3*s,-6)),Ze.rotateZ(.02*Vn.lean)}function bw(n,{menu:e,eyes:t,side:i,travel:s,lift:r,landing:o,sag:a}){let c=Ze.aspect>1,l=ys(s)-a;(Dt.cut||e)&&(Dt.side=i,Dt.floor=l,Dt.ground=ot.ground,Dt.cut=!1),Dt.side=Gu(Dt.side,i,t?32:8.5,n),Dt.floor=Gu(Dt.floor,l,t?20:8,n),e?yw(i,l,c):t?vw(i,r,o,c):Mw(r,n,c),Ze.updateProjectionMatrix()}var Sw={now:1,seconds:0,frames:0,slowest:0,capped:!1};function Tw(n){let e=Sw;if(e.seconds+=n,e.frames++,e.seconds<=2.5)return;let t=e.frames/e.seconds,i=e.now;e.seconds=e.frames=0,e.capped?e.capped=t<45:t<42?e.slowest&&t<e.slowest*1.08?(e.capped=!0,e.slowest=0,i=1):(e.slowest=t,i=dr(.62,e.now-.14)):(e.slowest=0,t>56&&(i=vx(1,e.now+.05))),i!==e.now&&Ua(e.now=i)}var Vu=!1;function Sp(n){let{phase:e}=fe,t=Vn,i=e==="run",s=["menu","lost","win"].includes(e),r=gs()===1&&!s,o=(1-sn.ahead)*Za,a=fe.clock-o,c=p=>t.before?t.before[p]+(t[p]-t.before[p])*sn.ahead:t[p],l=c("distance"),u=s?0:c("height"),h=s?-a*.81:l,f=s?or(2):c("side"),d=s?0:_x(t.sinceLanding,0,.095)*(1-_x(t.sinceLanding,.095,.335)),m=!s&&t.airborne?Hu(bp*t.jumpAt):0,g=s?xw:0;n>0&&i&&!sn.held&&Tw(n);let x=s||e==="fall"?1/0:ot.remaining(l)+_w;ot.draw(fe.clock,n,!s,i,sn.ahead,Ze.position),i&&ot.run.finish&&za("meter",l*100/ot.run.finish),e==="fall"?hx(dr(0,fe.fallTime-o),gs())&&!Vu&&(Vu=!0,Yn("hit",1)):(Vu=!1,e!=="extract"&&(m1({x:f,travel:h,down:s?0:t.crouch,h:u,lift:m,lean:s?.055*Hu(a*1.8):t.lean,clock:a,load:g,menu:s,impact:d,drive:s?0:t.drive,tilt:s?0:t.tilt,direction:t.turn,stride:s?.56:.72,phase:s?mw(h)/.56:c("steps")}),_t.visible=s||!ot.run?.fly,bw(n,{menu:s,eyes:r,side:f,travel:h,lift:u,landing:d,sag:g}))),h1(x>117),ig({remaining:x,elapsed:fe.launchTime<0?-1:dr(0,fe.launchTime-o),clock:a,body:r,camera:Ze,lane:ot.run?.lane,x:f}),d1(h,f,g,a),ix(i&&!fe.resumeIn?t.pace:0,m,s?0:t.crouch,e==="fall"&&!Vu?fe.fallTime:0,e==="extract"?fe.launchTime-1.58:-1),Qg(a,r,n)}var yx=performance.now();function Tp(n){requestAnimationFrame(Tp);let e=vx(.1,dr(0,(n-yx)/1e3));if(yx=n,fe.resumeIn>0){fe.resumeIn=dr(0,fe.resumeIn-e),Du(fe.resumeIn),sn.owed=0,sn.ahead=1,Sp(e);return}for(sn.tempo=Gu(sn.tempo,fe.phase==="run"&&ot.teaching?.3:1,14,e),sn.owed+=e*sn.tempo;sn.owed>=Za;)Mp(Za),sn.owed-=Za;sn.ahead=fe.phase==="pause"?1:sn.owed/Za,Sp(e)}var ww=18,Ew=300,Kn=null,Wu=0,Aw=(n,e)=>Math.abs(n)>Math.abs(e)?n>0?"right":"left":e<0?"jump":"duck";document.addEventListener("pointerdown",n=>{vp();let e=!!n.target.closest("#sled");fe.phase==="run"&&(e||!n.target.closest("button"))&&(Kn={x:n.clientX,y:n.clientY,id:n.pointerId,used:!1,onSled:e})});document.addEventListener("pointermove",n=>{if(!Kn||Kn.id!==n.pointerId||Kn.used)return;let e=n.clientX-Kn.x,t=n.clientY-Kn.y;Math.max(Math.abs(e),Math.abs(t))<ww||(Kn.used=!0,Wu=0,zu(Aw(e,t)))});document.addEventListener("pointerup",n=>{Kn&&!Kn.used&&fe.phase==="run"&&(Kn.onSled||n.timeStamp-Wu<Ew?(zu("sled"),Wu=0):Wu=n.timeStamp),Kn=null});document.addEventListener("pointercancel",()=>{Kn=null});var Mx={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"jump",KeyW:"jump",Space:"jump",ArrowDown:"duck",KeyS:"duck",KeyE:"sled",ShiftLeft:"sled",ShiftRight:"sled"};window.onkeydown=n=>{if(n.metaKey||n.ctrlKey||n.altKey)return;let{phase:e}=fe;if(n.code==="Escape"||n.code==="KeyP"){if(n.repeat)return;e==="run"?Ka():e==="pause"&&!we("menu").hidden&&vo();return}if(e==="run"){if(n.code==="KeyV"){n.repeat||(ke.cam=1-gs(),Mo(),Ln());return}let t=Mx[n.code];if(!t||(n.preventDefault(),n.repeat))return;t==="duck"&&ot.hold(!0),zu(t);return}if(!(n.code!=="Enter"&&n.code!=="Space"||n.repeat)){if(e==="fall"||e==="extract"){n.preventDefault(),vp();return}fe.ready&&!we("menu").hidden&&!n.target.closest?.("button")&&(n.preventDefault(),vo())}};window.onkeyup=n=>{Mx[n.code]==="duck"&&ot.hold(!1)};var wp=()=>{sn.held||Ka()};document.onvisibilitychange=()=>{document.hidden&&wp()};window.addEventListener("blur",wp);screen.orientation?.addEventListener?.("change",wp);var qu=[0,15,45,90,150],Cw=["#ded8ca","#d24724","#3475ab","#d5aa67","#41454a"],bx=n=>'<span class=stars aria-label="'+n+' of 3 medals">'+[1,2,3].map(e=>_o.star.replace("class=fill",'class="fill'+(e<=n?" won":"")+'"')).join("")+"</span>",ns=(n,e)=>"<div><dd>"+e+"</dd><dt>"+n+"</dt></div>";function Rw(){let{phase:n,mode:e,unlocked:t}=fe;return n==="pause"?"Resume":n==="lost"?"Try again":n==="win"?"Next mission":e===0&&t<2?"Play mission 1":"Play"}function Ep(){let{phase:n,mode:e,level:t,unlocked:i}=fe;we("campaign").setAttribute("aria-pressed",e===0),we("endless").setAttribute("aria-pressed",e===1),pu(wa()),yn("shop","Garage"),we("stage").hidden=n!=="menu"||e!==0||i<2,yn("stageName","Mission "+Pt(t)),we("stageMedals").innerHTML=bx(ke.medals[t]||0),we("backstage").disabled=t<=1,we("forwardstage").disabled=t>=i,fe.ready&&yn("go",Rw())}function Iw(){if(fe.mode===0)return{title:It.title,info:fe.unlocked<2?`Get ${It.robot} to ${It.rocket}.`:It.worlds[wa()]};let n=ot.best(ke.difficulty);return{title:It.title,info:n?"Best "+Pt(n):"Run as far as you can."}}function Pw(n){let e=ot.result();return{title:n?"Paused":Pt(e.score),info:n?"":ot.reason(),badge:n?"":e.promoted?"Goals complete. Every point now counts \xD7"+e.level:e.record?"New best":e.best>e.score?Pt(e.best-e.score)+" short of your best":"",facts:(n?ns("Score",Pt(e.score)):"")+ns("Metres",Pt(e.metres))+ns("Coins",Pt(e.coins))+(n?"":ns("Banked","+"+e.banked)),cheer:!n&&(e.record||e.promoted)}}function Lw(n){let e=ot.result(),[t,i]=e.coinGoals,s=ns("Mission",Pt(e.mission)),r=ns("Coins",Pt(e.coins)),o=n?"":ns("Banked","+"+e.banked);return e.won?{title:"Liftoff",info:e.medals[2]?"All three medals.":"For the next medal, collect "+(e.medals[1]?Pt(i)+" coins without a hit.":Pt(t)+" coins."),badge:bx(e.medals.filter(Boolean).length),facts:s+r+ns("Points",Pt(e.score))+o}:{title:n?"Paused":e.metres<e.length*.75?"Try again":"So close",info:n?"":ot.reason(),facts:s+ns("Metres",Pt(e.metres)+" of "+Pt(e.length))+r+o}}function Dw(n){let e=fe.mode===1?ot.goals(n==="pause"):[];we("goals").hidden=!e.length,we("goals").replaceChildren(...e.map(({text:t,now:i,goal:s})=>{let r=document.createElement("li"),o=document.createElement("b");return r.textContent=t,o.textContent=i>=s?"Done":Pt(i)+" / "+Pt(s),r.style.setProperty("--at",i/s),r.classList.toggle("done",i>=s),r.append(o),r}))}Ya((n,e)=>{let t=["run","fall","extract"].includes(n);if(document.body.dataset.phase=n,document.body.dataset.mode=fe.mode===1?"endless":"missions",we("menu").hidden=t,we("top").hidden=we("pause").hidden=n!=="run",we("modes").hidden=n!=="menu",we("home").hidden=n==="menu",we("shop").hidden=n==="pause",we("restart").hidden=n!=="pause",we("meter").hidden=n!=="run"||fe.mode===1,we("wordmark").hidden=n!=="menu",we("title").hidden=n==="menu",we("skip").hidden=n!=="extract"||!ke.launched,n==="run"?we("go").blur():(Pu(),Iu([]),Z1(),Du(0),we("sled").hidden=!0),!t){let i=n==="pause",{title:s,info:r="",facts:o="",badge:a="",cheer:c=!1}=n==="menu"?Iw():fe.mode===1?Pw(i):Lw(i);yn("title",s),yn("info",r),we("facts").innerHTML=o,we("facts").hidden=!o,we("badge").innerHTML=a,we("badge").hidden=!a,we("badge").classList.toggle("cheer",c),Dw(n),Ep()}(n==="run"&&["menu","lost","win"].includes(e)||n==="lost"||n==="win")&&Lu(),u1(t||n==="pause")});var Yu=(n,e)=>{we("menu").hidden=e,we(n).hidden=!e,document.body.dataset.panel=e?n:""},fn=0;function Ap(){Fa(fn);let n=ke.owned&1<<fn,e=qu[fn]-ke.wallet;[...we("swatches").children].forEach((t,i)=>{t.setAttribute("aria-pressed",i===fn),t.classList.toggle("locked",!(ke.owned&1<<i))}),yn("coat",It.coats[fn]),yn("coins",Pt(ke.wallet)+" coins"),yn("buy",fn===ke.finish?"Wearing this":n?"Wear this":e>0?Pt(e)+" more coins needed":"Buy for "+qu[fn]),we("buy").disabled=fn===ke.finish||!n&&e>0}we("swatches").replaceChildren(...Cw.map((n,e)=>{let t=document.createElement("button");return t.style.setProperty("--paint",n),t.setAttribute("aria-label",It.coats[e]),t.onclick=()=>{fn=e,Ap(),Ts("light"),Ha("step",e)},t}));we("shop").onclick=()=>{Va(),fn=ke.finish,Yu("workshop",!0),Ap()};we("close").onclick=()=>{Yu("workshop",!1),Fa(ke.finish),Ep()};we("buy").onclick=()=>{if(!(ke.owned&1<<fn)){if(ke.wallet<qu[fn])return;ke.wallet-=qu[fn],ke.owned|=1<<fn}ke.finish=fn,Ln(),Ap(),Yn("coin",fn),Ts("success")};function Xu(){let n=fe.phase==="pause"?[0,1,2]:[],e=(t,i)=>s=>{ke[t]=s,i?.(s),Ln(),Xu(),Ts("light")};ur("diff",It.difficulty,ke.difficulty,e("difficulty"),n),ur("quality",["Battery","Balanced","Best"],ke.quality,e("quality",du)),ur("view",["Chase",It.robot],gs(),e("cam",Mo)),ur("region",It.worlds,ke.region,e("region"),n),ur("sound",["On","Off"],ke.sound?0:1,t=>{Va(),ke.sound=!t,Uu(!!t),!t&&fe.phase!=="pause"&&Ha("start"),Ln(),Xu()}),ur("buzz",["On","Off"],ke.haptics?0:1,t=>{ke.haptics=!t,Ru(!t),Ts("medium"),Ln(),Xu()}),we("worldRow").hidden=fe.mode!==1,we("buzzRow").hidden=!q1,Ep()}we("settings").onclick=()=>{Yu("options",!0),Xu()};we("done").onclick=()=>{Yu("options",!1),we("credits").hidden=!0};we("about").onclick=()=>{we("credits").hidden=!we("credits").hidden};var Sx=n=>{fe.level=Math.max(1,Math.min(fe.unlocked,n)),qn("menu")};we("backstage").onclick=()=>Sx(fe.level-1);we("forwardstage").onclick=()=>Sx(fe.level+1);var Tx=n=>{fe.mode=ke.mode=n,Ln(),qn("menu"),Ts("light")};we("campaign").onclick=()=>Tx(0);we("endless").onclick=()=>Tx(1);we("go").onclick=vo;we("pause").innerHTML=_o.pause;we("pause").onclick=Ka;we("restart").onclick=gx;we("home").onclick=xx;var C3=1/120;var Cp=.04;to.onProgress=(n,e,t)=>{Cp=Math.max(Cp,e/Math.max(t,10)),za("loading",Cp)};p1().then(()=>{Fa(ke.finish),Uu(!ke.sound),Ru(ke.haptics),du(ke.quality);for(let n of["go","shop","settings"])we(n).disabled=!1;we("keysHint").hidden=ip,(new URLSearchParams(location.search).get("solo")==="1"||ke.mode===1)&&(fe.mode=1),fe.ready=!0,qn("menu"),requestAnimationFrame(n=>{Tp(n),za("loading",1),document.body.classList.remove("loading"),Lu()})}).catch(n=>{console.error(n),document.body.classList.add("failed"),we("go").disabled=!1,yn("go","Load again"),we("go").onclick=()=>location.reload(),yn("info","The game files did not finish loading. Check your connection.")});if("serviceWorker"in navigator){let n=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener("controllerchange",()=>{n&&fe.phase==="menu"&&!we("menu").hidden&&location.reload()}),navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).catch(()=>{})}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
